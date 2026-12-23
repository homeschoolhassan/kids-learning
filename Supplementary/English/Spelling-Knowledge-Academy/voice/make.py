"""Record the phrases that have no mp3 yet. Needed only after changing lesson text.

Uses Kokoro (https://github.com/hexgrad/kokoro, Apache 2.0), which runs on your own computer.
Needs Python 3.12, node and ffmpeg:
  pip install kokoro-onnx soundfile "misaki[en]"
Download kokoro-v1.0.onnx and voices-v1.0.bin from
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
Then: python make.py FOLDER_WITH_THOSE_TWO_FILES [worker number] [number of workers]
Run several workers side by side to go faster. To change a voice, edit VOICES, delete its mp3 files and run it again.
"""
import io
import json
import pathlib
import re
import subprocess
import sys

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from misaki import en, espeak

# Folder: Kokoro voice. app.mjs uses the same folders.
VOICES = {".": "af_heart", "man": "am_michael"}
RATE = 24000
# A little under normal pace, for a child. "Say it slowly" gets its own recording.
SENTENCE, WORD, SLOW = 0.82, 0.85, 0.6
# The model puts a stray "uh" before a very short phrase. So a word is recorded after this lead-in,
# "Here is the next word in the list.", and cut out at the pause.
LEAD = "hˈɪɹ ɪz ðə nˈɛkst wˈɜɹd ɪn ðə lˈɪst. "
# Said alone, these need their full vowel.
ALONE = {"a": "ˈA", "evaporation": "ivˌæpəɹˈAʃən"}

# Names the model would say wrongly.
NAMES = {"Tunde": "tˈundA", "Hadiza": "hɑdˈizə"}


def full(word, sounds):
    """The clear form of a word said by itself, such as "and" or "to" with a full vowel."""
    if word.lower() in ALONE:
        return ALONE[word.lower()]
    sounds = sounds.replace("T", "t")
    if "ˈ" in sounds:
        return sounds
    if "ˌ" in sounds:
        return sounds.replace("ˌ", "ˈ", 1)
    return re.sub(r"([aæɑɐəɛɪiʊuʌɔɜAIOWY])", r"ˈ\1", sounds, count=1)


def sounds(g2p, phrase):
    text = phrase["text"]
    for name, sound in NAMES.items():
        text = text.replace(name, f"[{name}](/{sound}/)")
    said = g2p(text)[0]
    text = phrase["text"]
    if phrase["word"] and " " not in text:
        return full(text, said) + "."
    return said


def cut_lead(audio):
    """What follows the first real pause (90 ms or more) after the lead-in starts."""
    step = int(RATE * 0.01)
    level = [np.sqrt(np.mean(audio[i : i + step] ** 2)) for i in range(0, len(audio), step)]
    for quiet in (0.006, 0.012, 0.02):  # some pauses have a breath in them
        loud = [x > quiet for x in level]
        for i in range(loud.index(True), len(loud) - 9):
            if not any(loud[i : i + 9]) and True in loud[i:]:
                return audio[loud.index(True, i) * step - step :]
    raise ValueError("No pause after the lead-in")


def record(kokoro, g2p, p, voice, lead=LEAD):
    speed = SLOW if p["slow"] else WORD if p["word"] else SENTENCE
    say = lambda s: kokoro.create(s, voice=voice, speed=speed, is_phonemes=True)[0]
    if not p["word"] and len(p["text"].split()) > 3:
        return level(say(sounds(g2p, p)))
    return level(cut_lead(say(lead + sounds(g2p, p))))


def level(audio):
    """Same loudness for every clip, with a short quiet edge so nothing clicks."""
    loud = np.abs(audio) > 0.02
    edge = int(RATE * 0.04)
    first, last = np.argmax(loud), len(audio) - np.argmax(loud[::-1])
    voiced = audio[loud]
    audio = audio * min(0.13 / np.sqrt(np.mean(voiced**2)), 0.95 / np.abs(audio).max())
    audio = audio[max(0, first - 2 * edge) : last + 4 * edge].copy()
    audio[:edge] *= np.linspace(0, 1, edge)
    audio[-edge:] *= np.linspace(1, 0, edge)
    return np.concatenate([audio, np.zeros(edge, audio.dtype)])


def main():
    here = pathlib.Path(__file__).parent
    model = pathlib.Path(sys.argv[1])
    phrases = json.loads(subprocess.check_output(["node", here / "phrases.mjs"]))
    wanted = {p["file"] for p in phrases}
    worker, workers = map(int, sys.argv[2:4] or (0, 1))
    for folder in VOICES:
        (here / folder).mkdir(exist_ok=True)
        for old in (here / folder).glob("*.mp3"):
            if old.name not in wanted:
                old.unlink(missing_ok=True)
    kokoro = Kokoro(str(model / "kokoro-v1.0.onnx"), str(model / "voices-v1.0.bin"))
    g2p = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))
    for i, (folder, p) in enumerate((folder, p) for p in phrases for folder in VOICES):
        out = here / folder / p["file"]
        if i // len(VOICES) % workers != worker or out.exists():
            continue
        wav = io.BytesIO()
        sf.write(wav, record(kokoro, g2p, p, VOICES[folder]), RATE, format="WAV")
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-i", "-", "-b:a", "56k", out],
            input=wav.getvalue(),
            check=True,
        )
        print(folder, p["file"], flush=True)


if __name__ == "__main__":
    main()
