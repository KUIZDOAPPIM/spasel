#!/usr/bin/env bash
# Render penuh ikut segmen 10 s, 3 serentak, kemudian cantum. Segmen siap tidak dirender semula.
# Guna: ./bina.sh <fail audio lagu>
set -euo pipefail
cd "$(dirname "$0")"; A=${1:?beri fail lagu}; FPS=30; export TAMAT=77.4 F=frames; AKHIR=7; mkdir -p $F
seg(){ i=$1; b=$((i*10+10)); [ "$i" = "$AKHIR" ] && b=$TAMAT; f=$F/seg$(printf %02d "$i"); [ -f "$f.siap" ] && return 0; node rakam.mjs klip $((i*10)) $b "$2" "$f.mp4" >"$f.log" 2>&1 && grep -q SIAP "$f.log" && touch "$f.siap" && echo "segmen $i siap"; }
export AKHIR; export -f seg; seq 0 $AKHIR | xargs -P 3 -I{} bash -c 'seg {} '"$FPS"
for i in $(seq -f %02g 0 $AKHIR); do echo "file 'seg$i.mp4'"; done > $F/senarai.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $F/senarai.txt -i "$A" -map 0:v -map 1:a:0 -c:v libx264 -preset medium -crf 19 -maxrate 7000k -bufsize 14000k -pix_fmt yuv420p -af "loudnorm=I=-16:TP=-1.5,afade=t=out:st=76.4:d=1" -ar 48000 -c:a aac -b:a 192k -movflags +faststart -t $TAMAT ../tubuhku-hebat.mp4
echo "VIDEO SIAP"
