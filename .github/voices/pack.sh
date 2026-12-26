#!/bin/bash
# Temporary. Packs the recordings of 382 Grade 4 and 5 spelling topics into OUT: pack.sh WORK_FOLDER OUT
# The four batches are in the history of the branch claude/project-thread-8qb2ry. Don't delete that branch before this has run.
set -euo pipefail
W=$1; OUT=$2; mkdir -p "$W"
S=(af35926 571e890 5a2582e aa77744); L=(abf7684 afb6113 7d2c380 8e9df18)
for i in 0 1 2 3; do
  mkdir -p "$W/${S[$i]}"; gunzip -c ".github/voices/lines-${L[$i]}.json.gz" > "$W/${S[$i]}/lines.json"
  for p in $(git ls-tree --name-only "${S[$i]}" .voice/); do git show "${S[$i]}:$p"; done | { tar x -C "$W/${S[$i]}"; cat > /dev/null; }
done
python3 .github/voices/share.py "$W" "${S[@]}"
git show origin/main:site/voice/topics.txt > site/voice/topics.txt
for s in "${S[@]}"; do python3 site/voice/record.py topics "$W/$s/lines.json" "$W/$s/clips" "$OUT"; done
git diff --exit-code --stat -- site/voice/topics.txt   # the same versions as the ones listed on this branch
