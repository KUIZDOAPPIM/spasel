#!/usr/bin/env bash
# Cantum segmen + audio -> MP4 akhir. Had kadar bit memastikan fail bawah 100 MB (had GitHub).
set -euo pipefail
cd "$(dirname "$0")"
for i in $(seq -w 0 11); do [ -f "frames/seg$i.siap" ] || { echo "segmen $i belum siap"; exit 1; }; echo "file 'seg$i.mp4'"; done > frames/senarai.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i frames/senarai.txt -i campuran.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 22 -maxrate 5M -bufsize 10M -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -t 120 ../sejarah-panching-selatan.mp4
echo "VIDEO SIAP"
