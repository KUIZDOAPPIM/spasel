#!/usr/bin/env bash
# Render penuh: 15 segmen, 3 serentak, kemudian cantum. Segmen siap tidak dirender semula. Guna: ./bina.sh <fail audio lagu> [fps]
set -euo pipefail
cd "$(dirname "$0")"; A=${1:?beri fail lagu}; FPS=${2:-30}; mkdir -p frames; [ -f langit/malam.jpg ] || HAL=langit.html node rakam.mjs langit fajar,pagi,petang,kabut,senja,malam
seg(){ i=$1; b=$((i*10+10)); [ "$i" = 14 ] && b=142.52; f=frames/seg$(printf %02d "$i"); [ -f "$f.siap" ] && return 0; node rakam.mjs klip $((i*10)) $b "$2" "$f.mp4" >"$f.log" 2>&1 && grep -q SIAP "$f.log" && touch "$f.siap" && echo "segmen $i siap"; }
export -f seg; seq 0 14 | xargs -P 3 -I{} bash -c 'seg {} '"$FPS"
for i in $(seq -w 0 14); do echo "file 'seg$i.mp4'"; done > frames/senarai.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i frames/senarai.txt -i "$A" -map 0:v -map 1:a:0 -c:v libx264 -preset medium -crf 20 -maxrate 4800k -bufsize 9600k -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -t 142.52 ../gah-malaysiaku.mp4
echo "VIDEO SIAP"
