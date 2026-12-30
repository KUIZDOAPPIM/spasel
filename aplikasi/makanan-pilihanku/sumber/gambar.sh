#!/bin/sh
# 18 gambar pilihan (media/gambar) daripada klip "kad", dua bingkai setiap gambar (diambil bingkai kedua). Jalankan selepas rakam.mjs.
cd "$(dirname "$0")/.." && mkdir -p media/gambar; i=0
for n in lemak canai sandwic mi kuih ayam ikan sayur sup kuiz_rt kuiz_ayam kuiz_sup kuiz_lemak kuiz_mlm kuiz_smb waktu_0 waktu_1 waktu_2; do ffmpeg -y -v error -i sumber/frames/kad_0.mp4 -vf "select=eq(n\,$((i*2+1))),scale=800:-2:flags=lanczos" -frames:v 1 -q:v 3 media/gambar/$n.jpg; i=$((i+1)); done
