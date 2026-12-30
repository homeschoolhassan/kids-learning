"""A line that two batches share was recorded in one of them. Copies it to the other. Never matches by file name
alone, because two different lines in different batches can have the same one."""
import json, pathlib, shutil, sys
sys.path.insert(0, "site/voice")
from record import name
work, batches = pathlib.Path(sys.argv[1]), sys.argv[2:]
lines = {b: json.load(open(work / b / "lines.json")) for b in batches}
have, need = {}, []
for b in batches:
    for r in lines[b]:
        text = r["text"].strip()
        for v in ["french"] if r["lang"][:2] == "fr" else ["man", "woman"]:
            f = work / b / "clips" / v / (name(text) + ".mp3")
            if f.exists(): have.setdefault((v, text), f)
            else: need.append((v, text, f))
for v, text, f in need: shutil.copy(have[v, text], f)
print(len(need), "clips shared")
