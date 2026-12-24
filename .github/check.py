import json, pathlib, re, subprocess, sys
import numpy as np, sherpa_onnx
sys.path.insert(0, "site/voice")
from record import name
clips = pathlib.Path("clips")
P, W = "sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8", "sherpa-onnx-whisper-small/small"
en = sherpa_onnx.OfflineRecognizer.from_transducer(*[f"{P}/{f}" for f in ("encoder.int8.onnx", "decoder.int8.onnx", "joiner.int8.onnx", "tokens.txt")], num_threads=4, model_type="nemo_transducer")
fr = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W + "-encoder.int8.onnx", decoder=W + "-decoder.int8.onnx", tokens=W + "-tokens.txt", language="fr", num_threads=4)
text = {name(x["text"].strip()): x["text"].strip() for x in json.load(open(sys.argv[1] if len(sys.argv) > 1 else ".github/voice-lines.json"))}
quiet = np.zeros(8000, np.float32)
words = lambda s: re.sub(r"[^\w ]", "", s.lower().replace("-", " ")).split()
n = 0
for p in sorted(clips.glob("*/*.mp3")):
    a = np.frombuffer(subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", p, "-f", "f32le", "-ar", "16000", "-ac", "1", "-"]), np.float32)
    r = fr if p.parent.name == "french" else en
    s = r.create_stream(); s.accept_waveform(16000, np.concatenate([quiet, a, quiet])); r.decode_stream(s); n += 1
    if words(s.result.text) != words(text[p.stem]):
        print(p.parent.name, p.stem, round(len(a) / 16000, 1), text[p.stem], s.result.text.strip(), sep="\t")
print("CHECKED", n, sep="\t")
