#!/usr/bin/env bash
# Cantum segmen + audio -> output/keluarga_cergas_suria_pagi.mp4 (H.264 + AAC, 1920x1080, 30 fps)
set -euo pipefail; cd "$(dirname "$0")"; mkdir -p output
ffmpeg -y -loglevel error -f concat -safe 0 -i frames/senarai.txt -i public/audio/campuran.m4a -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -maxrate 4800k -bufsize 9600k -profile:v high -pix_fmt yuv420p -r 30 -c:a copy -movflags +faststart -t 145 output/keluarga_cergas_suria_pagi.mp4; echo "VIDEO SIAP"
