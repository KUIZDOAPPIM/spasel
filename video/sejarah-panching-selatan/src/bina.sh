#!/usr/bin/env bash
# Render penuh: 12 segmen x 10 s, 3 serentak, kemudian cantum dengan audio.
# Segmen yang sudah siap tidak dirender semula. Guna: ./bina.sh [fps]
set -euo pipefail
cd "$(dirname "$0")"; FPS=${1:-30}; mkdir -p frames
seg(){ i=$1; f=frames/seg$(printf %02d "$i"); [ -f "$f.siap" ] && return 0; node rakam.mjs klip $((i*10)) $((i*10+10)) "$2" "$f.mp4" >"$f.log" 2>&1 && grep -q SIAP "$f.log" && touch "$f.siap" && echo "segmen $i siap"; }
export -f seg; seq 0 11 | xargs -P 3 -I{} bash -c 'seg {} '"$FPS"
for i in $(seq -w 0 11); do echo "file 'seg$i.mp4'"; done > frames/senarai.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i frames/senarai.txt -i campuran.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 23 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -t 120 ../sejarah-panching-selatan.mp4
echo "VIDEO SIAP"
