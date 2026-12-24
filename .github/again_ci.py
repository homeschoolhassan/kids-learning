"""Temporary: records misheard lines again with small changes until speech recognition hears the right words.
again_ci.py LINES.json REPORT.tsv CLIPS WORKER WORKERS   (REPORT rows: voice, file, seconds, text, heard)
Replaces a clip only when the new one is heard correctly. Prints the lines that were never heard correctly."""
import io, json, pathlib, re, subprocess, sys
import numpy as np, sherpa_onnx, soundfile as sf, onnxruntime as ort
sys.path.insert(0, "site/voice"); import record
from kokoro_onnx import Kokoro
from misaki import en, espeak
lines, report, out, i, n = sys.argv[1], sys.argv[2], pathlib.Path(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
src = pathlib.Path(".github/report.py").read_text(); exec(src.split("R=[")[0].replace("import re,sys,glob", "import glob"))
X = {(x["lang"][:2], record.name(x["text"].strip())): x for x in json.load(open(lines))}
J = []
for l in open(report):
    r = l.rstrip("\n").split("\t")
    if r[0] == "CHECKED" or len(r) < 4: continue
    if w(r[3]) != w(r[4] if len(r) > 4 else ""): J.append((r[0], X[("fr" if r[0] == "french" else "en", r[1])], r[4] if len(r) > 4 else ""))
o = ort.SessionOptions(); o.intra_op_num_threads = 1
k = Kokoro.from_session(ort.InferenceSession("model/kokoro-v1.0.onnx", o), "model/voices-v1.0.bin")
ge = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False)); gf = espeak.EspeakG2P(language="fr-fr")
P, W = "sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8", "sherpa-onnx-whisper-small/small"
E = sherpa_onnx.OfflineRecognizer.from_transducer(*[f"{P}/{f}" for f in ("encoder.int8.onnx", "decoder.int8.onnx", "joiner.int8.onnx", "tokens.txt")], num_threads=1, model_type="nemo_transducer")
F = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W + "-encoder.int8.onnx", decoder=W + "-decoder.int8.onnx", tokens=W + "-tokens.txt", language="fr", num_threads=1)
def hear(r, a):
    a = np.interp(np.arange(0, len(a), 1.5), np.arange(len(a)), a).astype(np.float32); z = np.zeros(8000, np.float32)
    s = r.create_stream(); s.accept_waveform(16000, np.concatenate([z, a, z])); r.decode_stream(s); return s.result.text.strip()
def sound(t):
    p = ge(t)[0] or ""
    return re.sub(r"[^a-zæɑɔəɛɜɹɪʃʒʤʧʊʌθðŋɡAIOWY]", "", p.replace("ɑ", "ɔ").replace("ə", "ʌ").replace("ɐ", "ʌ").replace("ᵻ", "ʌ").replace("ɪ", "i").replace("ᵊ", "").replace("T", "t"))
for v, x, first in J[i::n]:
    t = x["text"].strip(); L = "fr" if v == "french" else "en"
    same = lambda h: w(h) == w(t) or (L == "fr" and w(h).rstrip("s") == w(t).rstrip("s")) or (L == "en" and h and sound(h) == sound(t))
    if same(first): continue
    p = x.get("ipa") or (gf if L == "fr" else ge)(t); p = (p[0] if isinstance(p, tuple) else p).strip()
    if t == "a": p = "ˈA"
    elif L == "en" and " " not in t: p = record.full(p)
    long = L == "en" and len(t.split()) > 3; base = re.sub(r"[.,?!”]+$", "", p); ends = [p[len(base):] or ".", ".", ",", "!"]; h = ""; ok = False
    for end, speed in ((ends[0], .94), (ends[0], 1.08), (".", 1), (",", 1), ("!", 1)):
        try:
            a = k.create(("" if long else record.LEAD[L]) + base + end, voice=record.VOICES[v][0], speed=record.SPEED[L] * speed, is_phonemes=True)[0]
            a = record.level(a if long else record.cut_lead(a))
        except Exception: continue
        h = hear(F if L == "fr" else E, a)
        if same(h): ok = True; break
    if not ok: print(v, record.name(t), "KEEP", t, h, sep="\t", flush=True); continue
    b = io.BytesIO(); sf.write(b, a, record.RATE, format="WAV"); (out / v).mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", "-", "-b:a", "32k", "-write_xing", "0", "-id3v2_version", "0", "-f", "mp3", str(out / v / (record.name(t) + ".mp3"))], input=b.getvalue(), check=True)
print("TRIED", len(J[i::n]), sep="\t")
