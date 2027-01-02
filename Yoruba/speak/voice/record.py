"""Makes the Yoruba recordings in this folder. Needed only after adding or changing a line of the course.

  node lines.cjs > lines.json
  python record.py MODEL_FOLDER lines.json CLIPS_FOLDER [worker number] [number of workers]
  python record.py pack lines.json CLIPS_FOLDER

The first makes an mp3 for each line and skips those already made. The second writes one file for each unit, index.txt,
and check.txt: the lines whose tune is most likely wrong, which a Yoruba speaker should listen to first.

Uses facebook/mms-tts-yor by Meta (https://huggingface.co/facebook/mms-tts-yor, CC BY-NC 4.0, so never for commercial
use). Needs ffmpeg and: pip install torch transformers librosa. Download config.json, vocab.json and model.safetensors
into MODEL_FOLDER.

Yoruba depends on tone, and the model says a line a little differently each time. So every line is made up to TRIES times.
The pitch of each syllable is measured and compared with the accents in the text, and the best one is kept.
"""
import json
import pathlib
import re
import struct
import subprocess
import sys
import unicodedata

SITE = pathlib.Path(__file__).parent
RATE, HOP, TRIES, SPEED = 16000, 256, 10, 0.74
# The model has one voice, a man's. Raising it a little gives the women and children of the conversations their own.
RAISE = {"man": 1.0, "woman": 1.13, "child": 1.2}


def key(text):
    """The same as key() in voice.js: capitals and stops don't change how a line sounds."""
    text = re.sub(r"[.,!?“”\"’‘'…:;()]", "", unicodedata.normalize("NFC", text).lower())
    return re.sub(r"\s+", " ", text).strip()


def name(text):
    h = 2166136261
    for c in key(text):
        h = ((h ^ ord(c)) * 16777619) & 0xFFFFFFFF
    h %= 36**6
    out = ""
    for _ in range(6):
        out = "0123456789abcdefghijklmnopqrstuvwxyz"[h % 36] + out
        h //= 36
    return out


class Speaker:
    def __init__(self, folder):
        import torch
        from transformers import VitsModel

        torch.set_num_threads(1)
        self.torch, self.model = torch, VitsModel.from_pretrained(folder).eval()
        self.letters = json.loads((folder / "vocab.json").read_text("utf-8"))
        self.model.duration_predictor.register_forward_hook(lambda a, b, out: setattr(self, "took", out))

    def say(self, text, seed, speed):
        """The sound, the letters said, and where each token ends."""
        import numpy as np

        letters = [c for c in text if c in self.letters]
        tokens = [0] + [t for c in letters for t in (self.letters[c], 0)]
        self.torch.manual_seed(seed)
        self.model.speaking_rate, self.model.noise_scale, self.model.noise_scale_duration = speed, 0.5, 0.5
        with self.torch.no_grad():
            sound = self.model(input_ids=self.torch.tensor([tokens])).waveform[0].numpy()
        length = self.torch.ceil(self.torch.exp(self.took[0, 0]) / speed).numpy()
        return sound, letters, np.cumsum(length) * HOP


def syllables(sound, letters, ends):
    """[(tone in the text, pitch in semitones or None)] for each vowel, and each n or m with an accent."""
    import librosa
    import numpy as np

    pitch = librosa.yin(sound, fmin=70, fmax=350, sr=RATE, frame_length=1024, hop_length=160)
    loud = librosa.feature.rms(y=sound, frame_length=1024, hop_length=160)[0][: len(pitch)]
    pitch[: len(loud)][loud < 0.15 * loud.max()] = np.nan
    out, i = [], 0
    while i < len(letters):
        parts = unicodedata.normalize("NFD", letters[i])
        j, marks = i, parts[1:]
        if parts[0] in "aeiou" or (parts[0] in "mn" and len(parts) > 1):
            while j + 1 < len(letters) and unicodedata.combining(letters[j + 1]):
                j += 1
                marks += letters[j]
            tone = 2 if "\u0301" in marks else 0 if "\u0300" in marks else 1
            part = pitch[int(ends[2 * i] / 160) : int(ends[min(2 * j + 2, len(ends) - 1)] / 160) + 1]
            part = part[~np.isnan(part)]
            out.append((tone, 12 * np.log2(np.median(part) / 100) if len(part) > 1 else None))
        i = j + 1
    return out


def steps(found):
    """For neighbours with different tones: does the pitch go the right way? [True, False, ...]"""
    return [bool(b is not None and a is not None and (b - a) * (q - p) > 0.3 * abs(q - p))
            for (p, a), (q, b) in zip(found, found[1:]) if p != q]


def best(speaker, clause, raised):
    """The try with the most tone steps going the right way; then the one of the most usual length."""
    import numpy as np

    tries = []
    for seed in range(TRIES):
        sound, letters, ends = speaker.say(clause, seed, SPEED * (1.0 / raised))
        good = steps(syllables(sound, letters, ends))
        tries.append((sum(good) / len(good) if good else 1.0, sound, good))
        usual = np.median([len(t[1]) for t in tries])
        found = max(tries, key=lambda t: t[0] - abs(len(t[1]) / usual - 1) * 0.5)
        if seed >= 2 and found[0] == 1:
            break
    return found + (tries[0][2],)


def trim(sound):
    import numpy as np

    loud = np.flatnonzero(np.abs(sound) > 0.02 * np.abs(sound).max())
    return sound[max(0, loud[0] - 400) : loud[-1] + 1200]


def record(model, lines, clips, worker=0, workers=1):
    import numpy as np

    speaker = Speaker(model)
    for i, line in enumerate(json.loads(lines.read_text("utf-8"))):
        out = clips / f"{name(line['text'])}.mp3"
        if i % workers != worker or out.exists():
            continue
        raised, parts, good, first = RAISE[line["who"]], [], [], []
        # The model knows no commas, so each part is said alone and a pause is put between them.
        for clause in re.split(r"[.,!?…:;“”]+", unicodedata.normalize("NFC", line["text"]).lower()):
            if clause.strip():
                _, sound, went, before = best(speaker, clause.strip(), raised)
                parts += [trim(sound), np.zeros(int(0.28 * RATE * raised))]
                good += went
                first += before
        sound = np.concatenate(parts[:-1])
        loud = np.abs(sound) > 0.02
        sound = np.clip(sound * min(0.14 / np.sqrt(np.mean(sound[loud] ** 2)), 0.95 / np.abs(sound).max()), -1, 1)
        sound = np.concatenate([np.zeros(500), sound, np.zeros(1000)])
        part = out.with_suffix(".part")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(int(RATE * raised)), "-ac", "1", "-i", "-", "-ar", "24000",
                        "-b:a", "40k", "-map_metadata", "-1", "-write_xing", "0", "-f", "mp3", str(part)],
                       input=(sound * 32767).astype("<i2").tobytes(), check=True)
        out.with_suffix(".json").write_text(json.dumps([sum(good), len(good), sum(first)]))
        part.rename(out)


def pack(lines, clips):
    files, names, check, total = {}, {}, [], [0, 0, 0]
    for line in json.loads(lines.read_text("utf-8")):
        n = name(line["text"])
        if names.setdefault(n, key(line["text"])) != key(line["text"]):
            raise SystemExit(f"Two lines share a name: {line['text']} and {names[n]}")
        files.setdefault(line["file"], []).append(n)
        good = json.loads((clips / f"{n}.json").read_text())
        total = [a + b for a, b in zip(total, good)]
        if good[1] - good[0] >= 2 or (good[1] and good[0] / good[1] < 0.7):
            check.append(n)
    for old in SITE.glob("*.bin"):
        old.unlink()
    for file, all_names in files.items():
        data = [(clips / f"{n}.mp3").read_bytes() for n in all_names]
        (SITE / f"{file}.bin").write_bytes(struct.pack(f"<{len(data) + 1}I", len(data), *map(len, data)) + b"".join(data))
    (SITE / "index.txt").write_text("".join(f"{f} {''.join(n)}\n" for f, n in files.items()))
    (SITE / "check.txt").write_text("".join(check))
    print(f"{len(names)} lines. The pitch goes the right way in {total[0]} of {total[1]} tone steps "
          f"({total[2]} without choosing). {len(check)} lines to check first")


if __name__ == "__main__":
    if sys.argv[1] == "pack":
        pack(pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3]))
    else:
        clips = pathlib.Path(sys.argv[3])
        clips.mkdir(parents=True, exist_ok=True)
        record(pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), clips, *map(int, sys.argv[4:6]))
