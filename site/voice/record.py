"""Record lines for site/voice.js, in every voice. Needed only after adding or changing text that is read aloud.

  python record.py MODEL_FOLDER LINES.json CLIPS_FOLDER [worker number] [number of workers]
  python record.py pack LINES.json CLIPS_FOLDER
  python record.py topics LINES.json CLIPS_FOLDER OUT_FOLDER

The first makes one mp3 for each line and can be stopped and started again. Run several workers side by side to go
faster. The second puts the clips in packs and adds them to the site. Lines the site already has are skipped, so
LINES.json can hold only the new ones: [{"text": "...", "lang": "en-CA" or "fr-CA", "kind": "word" or "sentence"}].
The third is for spelling topics, whose recordings are in Cloudflare storage and not on the site. Each of their lines
also has "topics": ["topic-id"]. It makes one file for each topic and voice in OUT_FOLDER and lists the topics in
topics.txt. Upload OUT_FOLDER to the bucket kids-learning-voices before topics.txt goes on the site.

An optional "ipa" says how to pronounce a line, and "again": true records a line the site already has once more.

Uses Kokoro (https://github.com/hexgrad/kokoro, Apache 2.0), which runs on your own computer. Needs Python 3.12
and ffmpeg: pip install kokoro-onnx soundfile "misaki[en]". Download kokoro-v1.0.onnx and voices-v1.0.bin from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 into MODEL_FOLDER.
"""
import hashlib
import io
import json
import pathlib
import re
import struct
import subprocess
import sys

SITE = pathlib.Path(__file__).parent
RATE = 24000
# Folder in site/voice: (Kokoro voice, language). voice.js lists the same folders.
VOICES = {"woman": ("af_heart", "en"), "man": ("am_michael", "en"), "french": ("ff_siwis", "fr")}
PER_PACK = 16
# The model puts a stray "uh" before a very short phrase, and before any French one. So those are recorded after a lead-in
# ("Here is the next word in the list." or "Voici le mot suivant."), and cut out at the pause.
LEAD = {"en": "hˈɪɹ ɪz ðə nˈɛkst wˈɜɹd ɪn ðə lˈɪst. ", "fr": "vwasˈi lə mˈo sɥivˈɑ̃. "}
SPEED = {"en": 0.82, "fr": 0.82}


def name(text):
    """Six letters and digits made from the text. voice.js makes the same ones."""
    h = 5381
    units = text.encode("utf-16-le")
    for i in range(0, len(units), 2):
        h = (h * 33 ^ (units[i] | units[i + 1] << 8)) & 0xFFFFFFFF
    h %= 36**6
    out = ""
    for _ in range(6):
        out = "0123456789abcdefghijklmnopqrstuvwxyz"[h % 36] + out
        h //= 36
    return out


def load(path):
    lines = {}
    for line in json.loads(pathlib.Path(path).read_text("utf-8")):
        key = (line["lang"][:2], name(line["text"].strip()))
        if lines.setdefault(key, line)["text"].strip() != line["text"].strip():
            raise SystemExit(f"Two lines share a name: {line['text']!r} and {lines[key]['text']!r}")
    return lines


def index(lang):
    file = SITE / f"index-{lang}.txt"
    return file.read_text().split("\n") if file.exists() else []


def full(sounds):
    """The clear form of a word said by itself, such as "and" or "to" with a full vowel."""
    sounds = sounds.replace("T", "t")
    if "ˈ" in sounds:
        return sounds
    if "ˌ" in sounds:
        return sounds.replace("ˌ", "ˈ", 1)
    return re.sub(r"([aæɑɐəɛɪiʊuʌɔɜAIOWY])", r"ˈ\1", sounds, count=1)


def cut_lead(audio):
    """What follows the first real pause (90 ms or more) after the lead-in starts."""
    import numpy as np

    step = RATE // 100
    level = [np.sqrt(np.mean(audio[i : i + step] ** 2)) for i in range(0, len(audio), step)]
    for quiet in (0.006, 0.012, 0.02):  # some pauses have a breath in them
        loud = [x > quiet for x in level]
        for i in range(loud.index(True), len(loud) - 9):
            if not any(loud[i : i + 9]) and True in loud[i:]:
                return audio[max(0, loud.index(True, i) - 1) * step :]
    raise ValueError("No pause after the lead-in")


def level(audio):
    """Same loudness for every clip, with a short quiet edge so nothing clicks."""
    import numpy as np

    loud = np.abs(audio) > 0.02
    edge = RATE // 25
    first, last = np.argmax(loud), len(audio) - np.argmax(loud[::-1])
    audio = audio * min(0.13 / np.sqrt(np.mean(audio[loud] ** 2)), 0.95 / np.abs(audio).max())
    audio = audio[max(0, first - 2 * edge) : last + 4 * edge].copy()
    audio[:edge] *= np.linspace(0, 1, edge)
    audio[-edge:] *= np.linspace(1, 0, edge)
    return np.concatenate([audio, np.zeros(edge, audio.dtype)])


def record(model, lines_file, clips, worker=0, workers=1):
    import onnxruntime
    import soundfile as sf
    from kokoro_onnx import Kokoro
    from misaki import en, espeak

    options = onnxruntime.SessionOptions()
    if workers > 1:
        options.intra_op_num_threads = 1
    session = onnxruntime.InferenceSession(
        str(model / "kokoro-v1.0.onnx"), options, providers=["CPUExecutionProvider"])
    kokoro = Kokoro.from_session(session, str(model / "voices-v1.0.bin"))
    english = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))
    french = espeak.EspeakG2P(language="fr-fr")
    have = {lang: set(re.findall("." * 6, "".join(index(lang)))) for lang in LEAD}
    jobs = [(key, line, voice) for key, line in load(lines_file).items() if line.get("again") or line.get("topics") or key[1] not in have[key[0]]
            for voice, (_, lang) in VOICES.items() if lang == key[0]]
    for i, ((lang, file), line, voice) in enumerate(jobs):
        out = clips / voice / f"{file}.mp3"
        if i % workers != worker or out.exists():
            continue
        out.parent.mkdir(parents=True, exist_ok=True)
        text = line["text"].strip()
        few = len(text.split())
        try:
            said = line.get("ipa") or (english if lang == "en" else french)(text)
            said = said[0] if isinstance(said, tuple) else said
            if few == 1 and lang == "en" and text != "a":
                said = full(said)
            if text == "a":
                said = "ˈA"
            say = lambda s: kokoro.create(s, voice=VOICES[voice][0], speed=SPEED[lang], is_phonemes=True)[0]
            if few <= 3 or lang == "fr":
                try:
                    audio = cut_lead(say(LEAD[lang] + said + ("" if said[-1] in ".?!," else ".")))
                except ValueError:
                    audio = say(said)
            else:
                audio = say(said)
            wav = io.BytesIO()
            sf.write(wav, level(audio), RATE, format="WAV")
        except Exception as error:
            print("FAILED", voice, text, repr(error), flush=True)
            continue
        part = out.with_suffix(".part")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", "-", "-b:a", "32k", "-write_xing", "0",
                        "-id3v2_version", "0", "-f", "mp3", part], input=wav.getvalue(), check=True)
        part.rename(out)


def pack(lines_file, clips):
    """A pack is the number of clips, the length of each, then the clips. index-LANG.txt has one row of names per pack."""
    lines = load(lines_file)
    for lang in LEAD:
        rows = index(lang)
        have = set(re.findall("." * 6, "".join(rows)))
        voices = [v for v, (_, l) in VOICES.items() if l == lang]
        ready = [file for l, file in lines if l == lang and (file not in have or lines[l, file].get("again"))
                 and all((clips / v / f"{file}.mp3").exists() for v in voices)]
        for i in range(0, len(ready), PER_PACK):
            some = ready[i : i + PER_PACK]
            for v in voices:
                (SITE / v).mkdir(exist_ok=True)
                sound = [(clips / v / f"{file}.mp3").read_bytes() for file in some]
                (SITE / v / f"{len(rows)}.bin").write_bytes(
                    struct.pack(f"<{len(some) + 1}I", len(some), *map(len, sound)) + b"".join(sound))
            rows.append("".join(some))
        if rows:
            (SITE / f"index-{lang}.txt").write_text("\n".join(rows))
        print(lang, len(ready), "lines added,", len(rows), "packs")


def pack_topics(lines_file, clips, out):
    """A file is the number of clips, the length of each, their names, then the clips. Stored files are kept by browsers
    for a year, so the folder is named after what is in it and a changed topic gets a new one."""
    topics = {}
    for (lang, file), line in load(lines_file).items():
        for topic in line["topics"]:
            for voice in (v for v, (_, l) in VOICES.items() if l == lang):
                topics.setdefault(topic, {}).setdefault(voice, []).append(file)
    listed = SITE / "topics.txt"
    versions = dict(row.split(" ", 1) for row in listed.read_text().split("\n") if row) if listed.exists() else {}
    for topic, voices in topics.items():
        made = {}
        for voice, files in voices.items():
            sound = [(clips / voice / f"{file}.mp3").read_bytes() for file in files]
            made[voice] = (struct.pack(f"<{len(files) + 1}I", len(files), *map(len, sound))
                           + "".join(files).encode() + b"".join(sound))
        version = hashlib.sha256(b"".join(made[v] for v in sorted(made))).hexdigest()[:10]
        versions[topic] = " ".join([version, *sorted(made)])
        folder = out / "topics" / topic / version
        folder.mkdir(parents=True, exist_ok=True)
        for voice, data in made.items():
            (folder / f"{voice}.bin").write_bytes(data)
    listed.write_text("".join(f"{t} {v}\n" for t, v in sorted(versions.items())))
    print(len(topics), "topics packed,", len(versions), "listed")


if __name__ == "__main__":
    if sys.argv[1] == "pack":
        pack(sys.argv[2], pathlib.Path(sys.argv[3]))
    elif sys.argv[1] == "topics":
        pack_topics(sys.argv[2], pathlib.Path(sys.argv[3]), pathlib.Path(sys.argv[4]))
    else:
        record(pathlib.Path(sys.argv[1]), sys.argv[2], pathlib.Path(sys.argv[3]), *map(int, sys.argv[4:6]))
