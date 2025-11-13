#!/usr/bin/env bash
set -euo pipefail

# Simple interactive recorder stub — lists sentences and prompts user to record.
# This script is a template: replace 'record_command' with your recording utility (arecord, ffmpeg, sox).

OUT_DIR="dataset/wavs"
mkdir -p "$OUT_DIR"

SENTENCES=(
  "Goedemiddag, u spreekt met Michael van de klantenservice."
  "Kan ik uw naam en klantnummer krijgen, alstublieft?"
  "Laat me even kijken wat ik voor u kan doen."
  "Oké, prima. Dat ga ik direct regelen."
  "Kunt u dat nogmaals herhalen?"
  "Dank u wel voor uw geduld."
  "Het spijt me dat u dit probleem ondervindt."
  "Ik zie hier een nota in uw dossier."
  "Heeft u nog andere vragen voor mij?"
  "Fijn dat ik u heb kunnen helpen vandaag."
)

echo "Recording script — interactive. Press Ctrl+C to stop."
idx=1
for s in "${SENTENCES[@]}"; do
  echo
  echo "Sentence #$idx: $s"
  read -p "Press Enter to record (or type skip): " resp
  if [[ "$resp" == "skip" ]]; then
    echo "Skipped."
    idx=$((idx+1))
    continue
  fi
  out="$OUT_DIR/sample_$(printf "%03d" $idx).wav"
  echo "(This script is a template) Creating placeholder file: $out"
  mkdir -p "$(dirname "$out")"
  # Replace the next line with your recording command, eg: arecord -f cd "$out"
  echo "$s" > "$out"
  echo "$s" > "$out.txt"
  echo "Saved $out"
  idx=$((idx+1))
done

echo "Done. Recorded $((idx-1)) samples into $OUT_DIR"
