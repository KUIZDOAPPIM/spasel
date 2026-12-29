#!/usr/bin/env bash
# Cantum segmen + audio -> output/bantu_membantu_di_dapur.mp4 (H.264 + AAC, 1920x1080, 30 fps)
set -euo pipefail; cd "$(dirname "$0")"; mkdir -p output
ffmpeg -y -loglevel error -f concat -safe 0 -i frames/senarai.txt -i public/audio/campuran.m4a -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 2600k -bufsize 7800k -profile:v high -pix_fmt yuv420p -r 30 -c:a copy -movflags +faststart -t 281 output/bantu_membantu_di_dapur.mp4; echo "VIDEO SIAP"
