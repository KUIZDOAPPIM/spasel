#!/bin/sh
# Mampatkan klip supaya index.html satu fail kekal di bawah 100 MB. Jalankan SELEPAS versi MP4 siap diadun.
cd "$(dirname "$0")/../media" || exit 1
for f in *.mp4; do
  ffmpeg -y -v error -i "$f" -c:v libx264 -preset slow -crf 27 -maxrate 1700k -bufsize 3400k -pix_fmt yuv420p -g 60 -c:a copy -movflags +faststart "ringan.tmp.mp4" && mv ringan.tmp.mp4 "$f"
done
