#!/bin/sh
# Gambar 10 objek untuk kad (media/gambar/o1..o10.jpg) daripada klip 3D. Jalankan selepas rakam.mjs.
cd "$(dirname "$0")/.." && mkdir -p media/gambar
for n in 1 2 3 4 5 6 7 8 9 10; do ffmpeg -y -v error -ss 2.45 -i sumber/frames/o${n}_0.mp4 -frames:v 1 -vf "crop=iw*.56:ih*.80:iw*.22:ih*.06,scale=560:-2:flags=lanczos" -q:v 3 media/gambar/o$n.jpg; done
