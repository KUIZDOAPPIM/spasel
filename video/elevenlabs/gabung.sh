#!/usr/bin/env bash
# Gabungkan klip ElevenLabs (audio/01.mp3 … audio/24.mp3) dengan video mengikut masa dalam masa.csv.
set -euo pipefail
cd "$(dirname "$0")"
VID=../berkhatan-2-minit.mp4
OUT=../berkhatan-2-minit-suara.mp4
inputs=(-i "$VID"); filt=""; mix=""; n=0
while IFS=, read -r fail mula tamat _; do
  [[ "$fail" == "fail" ]] && continue
  f="audio/$fail"; [[ -f "$f" ]] || f="audio/${fail%.mp3}.wav"
  [[ -f "$f" ]] || { echo "Tiada fail: audio/$fail"; exit 1; }
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  slot=$(awk "BEGIN{print $tamat-$mula}")
  awk "BEGIN{exit !($dur>$slot+0.3)}" && echo "AMARAN: $fail ${dur}s melebihi slot ${slot}s"
  n=$((n+1)); inputs+=(-i "$f")
  ms=$(awk "BEGIN{printf \"%d\", $mula*1000}")
  filt+="[$n:a]aresample=44100,aformat=channel_layouts=stereo,adelay=${ms}|${ms}[v$n];"
  mix+="[v$n]"
done < masa.csv
filt+="${mix}amix=inputs=$n:normalize=0,volume=1.0[nar];[0:a]volume=0.35[m];[m][nar]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]"
ffmpeg -y -loglevel error "${inputs[@]}" -filter_complex "$filt" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart "$OUT"
echo "Siap: $OUT"
