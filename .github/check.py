import json, pathlib, re, subprocess, sys
import numpy as np, sherpa_onnx
sys.path.insert(0, "site/voice")
from record import name
model, clips, part, parts = sys.argv[1], pathlib.Path(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
hear = sherpa_onnx.OfflineRecognizer.from_transducer(*[f"{model}/{f}" for f in ("encoder.int8.onnx", "decoder.int8.onnx", "joiner.int8.onnx", "tokens.txt")], num_threads=4, model_type="nemo_transducer")
text = {name(x["text"]): x["text"] for x in json.load(open(".github/voice-lines.json")) if x["lang"] == "en-CA"}
quiet = np.zeros(8000, np.float32)
words = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ")).split()
n = 0
for i, p in enumerate(sorted(q for v in ("woman", "man") for q in (clips / v).glob("*.mp3"))):
    if i % parts != part or p.stem not in text:
        continue
    a = np.frombuffer(subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", p, "-f", "f32le", "-ar", "16000", "-ac", "1", "-"]), np.float32)
    s = hear.create_stream(); s.accept_waveform(16000, np.concatenate([quiet, a, quiet])); hear.decode_stream(s); n += 1
    if words(s.result.text) != words(text[p.stem]):
        print(p.parent.name, p.stem, round(len(a) / 16000, 1), text[p.stem], s.result.text.strip(), sep="\t")
print("CHECKED", n, sep="\t")
