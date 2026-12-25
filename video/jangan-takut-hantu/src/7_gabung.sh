#!/bin/bash
# 7_gabung.sh PLAT SUARA FON AUDIO.wav KERJA KELUAR : render 2880 bingkai (4 proses), gabung, kod 4K + 1080p
set -e; P=$1 V=$2 F=$3 A=$4 K=$5 O=$6; mkdir -p "$K"; rm -f "$K"/b*.mp4
seq 0 47 | xargs -P4 -I{} sh -c 'n=$(printf %02d {}); python3 6_video.py "$0" "$1" "$2" "$3/b$n.mp4" $(({}*60)) $(({}*60+60)) && echo siap $n' "$P" "$V" "$F" "$K"
for f in "$K"/b*.mp4; do echo "file '$f'"; done > "$K/senarai.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$K/senarai.txt" -c copy "$K/induk.mp4"
N=jangan-takut-hantu; W="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -pix_fmt yuv420p -movflags +faststart"
ffmpeg -v error -y -i "$K/induk.mp4" -c:v libx264 -preset faster -b:v 5700k -pass 1 -passlogfile "$K/l" -an -f null -
ffmpeg -v error -y -i "$K/induk.mp4" -i "$A" -map 0:v -map 1:a -c:v libx264 -preset faster -profile:v high -b:v 5700k -maxrate 16M -bufsize 24M -pass 2 -passlogfile "$K/l" -c:a aac -b:a 256k $W -t 120 "$O/$N-4k.mp4"
ffmpeg -v error -y -i "$K/induk.mp4" -i "$A" -map 0:v -map 1:a -vf scale=1920:1080:flags=lanczos,hqdn3d=2:1.5:4:4 -c:v libx264 -preset medium -crf 23 -maxrate 3M -bufsize 6M -c:a aac -b:a 192k $W -t 120 "$O/$N-1080p.mp4"
python3 6_video.py "$P" "$V" "$F" "$O/$N.srt"
