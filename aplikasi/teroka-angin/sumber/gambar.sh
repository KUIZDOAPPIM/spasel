#!/bin/sh
# Enam gambar pilihan kuiz (media/gambar) daripada klip "kad". Jalankan selepas rakam.mjs.
cd "$(dirname "$0")/.." && mkdir -p media/gambar; i=0
for n in ya tidak kulit mata daun batu; do ffmpeg -y -v error -i sumber/frames/kad_0.mp4 -vf "select=eq(n\,$((i*6+3))),scale=880:-2:flags=lanczos" -frames:v 1 -q:v 3 media/gambar/$n.jpg; i=$((i+1)); done
