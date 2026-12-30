#!/bin/sh
# Gambar kad cuaca dan aktiviti (media/gambar) serta bunyi cuaca (media/kesan) daripada klip 3D. Jalankan selepas rakam.mjs dan 4_klip.py.
cd "$(dirname "$0")/.." && mkdir -p media/gambar media/kesan
g() { ffmpeg -y -v error -ss "$2" -i "sumber/frames/$1_0.mp4" -frames:v 1 -vf "crop=$3,scale=720:-2:flags=lanczos" -q:v 3 "media/gambar/$1.jpg"; }
g ribut 2.4 "iw*.86:ih*.86:iw*.06:ih*.03"; g hujan 1.6 "iw:ih:0:0"; g panas 0.75 "iw:ih:0:0"; g layang 1.5 "iw*.82:ih*.82:iw*.08:ih*.16"; g buih 2 "iw:ih:0:0"
for n in ribut hujan panas; do ffmpeg -y -v error -t 3 -i media/$n.mp4 -vn -af "afade=t=in:d=0.1,afade=t=out:st=2:d=1,volume=6dB,alimiter=limit=0.8" -c:a libmp3lame -b:a 96k media/kesan/$n.mp3; done
