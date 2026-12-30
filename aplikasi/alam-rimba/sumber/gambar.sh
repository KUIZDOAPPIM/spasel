#!/bin/sh
# 21 gambar pilihan (media/gambar) daripada klip "kad", dua bingkai setiap gambar (diambil bingkai kedua). Jalankan selepas rakam.mjs.
cd "$(dirname "$0")/.." && mkdir -p media/gambar; i=0
for n in tapak_beruang tapak_kambing tapak_ayam tapak_itik tapak_kuda beruang kambing ayam itik kuda kucing jantan anjing anak arnab burung daun bunga cawan batu buku; do ffmpeg -y -v error -i sumber/frames/kad_0.mp4 -vf "select=eq(n\,$((i*2+1))),scale=800:-2:flags=lanczos" -frames:v 1 -q:v 3 media/gambar/$n.jpg; i=$((i+1)); done
