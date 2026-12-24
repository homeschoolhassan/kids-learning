"""emit.py PART PARTS  what the speech model hears in each 20 ms of Husary's recitation, as bytes (-10 x log-probability)."""
import subprocess, sys, time
import numpy as np, torch
from transformers import Wav2Vec2ForCTC
SURAHS = [2, 3, 4, 5, 6, 7, 12]
part, parts = int(sys.argv[1]), int(sys.argv[2])
CORE, CTX = 320 * 800, 320 * 100   # 16 s kept, with 2 s of context on each side
torch.set_num_threads(4)
m = Wav2Vec2ForCTC.from_pretrained("jonatasgrosman/wav2vec2-large-xlsr-53-arabic").eval()
audio, jobs = {}, []
for n in SURAHS:
    subprocess.run(["curl", "-sSf", "--retry", "5", "-o", f"{n}.mp3", f"https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/{n}.mp3"], check=True)
    secs = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{n}.mp3"]))
    jobs += [(n, s) for s in range(0, int(secs * 16000), CORE)]
mine = jobs[part * len(jobs) // parts:(part + 1) * len(jobs) // parts]
def load(n):
    if n not in audio:
        audio.clear()
        audio[n] = np.frombuffer(subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", f"{n}.mp3", "-ar", "16000", "-ac", "1", "-f", "s16le", "-"]), np.int16)
    return audio[n]
out, t0 = {}, time.time()
with torch.inference_mode():
    for i, (n, s) in enumerate(mine):
        x = load(n); a = max(0, s - CTX); w = x[a:s + CORE + CTX].astype(np.float32) / 32768
        if len(x) - s < 640: continue
        w = np.pad(w, (0, 400)); w = (w - w.mean()) / np.sqrt(w.var() + 1e-7)
        p = m(torch.from_numpy(w)[None]).logits[0].log_softmax(-1).numpy()
        k = min(CORE, len(x) - s) // 320; o = (s - a) // 320
        out[f"{n}_{s // 320}"] = np.clip(-p[o:o + k] * 10 + .5, 0, 255).astype(np.uint8)
        if i % 20 == 0: print(i, len(mine), round(time.time() - t0), flush=True)
np.savez_compressed(f"part-{part}.npz", **out)
