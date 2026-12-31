#!/bin/sh
# Mampatkan klip supaya index.html satu fail kekal di bawah 100 MB. Jalankan SELEPAS versi MP4 siap diadun.
# Gambar dibaca terus daripada sumber/frames (kualiti asal); bunyi disalin daripada klip sedia ada. Jumlah kerja serentak: 4.
cd "$(dirname "$0")/../media" || exit 1
ls *.mp4 | grep -v tmp | xargs -P 4 -I{} sh -c 'n=$(basename {} .mp4); ls -v ../sumber/frames/${n}_[0-9]*.mp4 | sed "s#^#file ../sumber/frames/#;s#frames/../sumber/frames/#frames/#" | sed "s#^file \.\./#file $PWD/../#" > "$n.tmp.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$n.tmp.txt" -i {} -map 0:v -map 1:a -c:v libx264 -preset slower -crf 28 -maxrate 1000k -bufsize 2400k -profile:v high -pix_fmt yuv420p -g 60 -c:a copy -movflags +faststart "$n.tmp.mp4" && mv "$n.tmp.mp4" {}; rm -f "$n.tmp.txt"'
