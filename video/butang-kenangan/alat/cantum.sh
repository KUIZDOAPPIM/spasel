#!/usr/bin/env bash
# Cantum segmen + audio -> output/butang_kenangan.mp4 (H.264 dua laluan supaya < 100 MB, AAC, 1920x1080, 30 fps)
set -euo pipefail; cd "$(dirname "$0")/.."; X="-c:v libx264 -preset medium -b:v 1720k -maxrate 4200k -bufsize 8400k -profile:v high -pix_fmt yuv420p -r 30"; I="-y -loglevel error -f concat -safe 0 -i frames/senarai.txt"
ffmpeg $I -an $X -pass 1 -passlogfile frames/log2 -f null /dev/null; ffmpeg $I -i public/audio/campuran.m4a -map 0:v -map 1:a $X -pass 2 -passlogfile frames/log2 -c:a copy -movflags +faststart -shortest output/butang_kenangan.mp4; echo "VIDEO SIAP"
