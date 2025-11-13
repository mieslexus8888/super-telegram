#!/usr/bin/env bash
set -euo pipefail

INPUT_DIR="dataset/wavs"
OUT_DIR="dataset/processed"
mkdir -p "$OUT_DIR"

for f in "$INPUT_DIR"/*.wav; do
  [ -e "$f" ] || continue
  base=$(basename "$f")
  out="$OUT_DIR/$base"
  echo "Processing $f -> $out"
  # Template: use sox to normalize, trim silence, set rate
  if command -v sox >/dev/null 2>&1; then
    sox "$f" -b 16 "$out" norm -3 silence 1 0.1 1% reverse silence 1 0.1 1% reverse rate 22050
  else
    cp "$f" "$out"
  fi
done

echo "Processing complete. Output -> $OUT_DIR"
