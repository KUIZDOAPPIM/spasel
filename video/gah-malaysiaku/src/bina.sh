#!/usr/bin/env bash
# Render penuh ikut segmen 10 s, 3 serentak, kemudian cantum. Segmen siap tidak dirender semula.
# Guna: ./bina.sh <fail audio lagu> [asal|perlahan]
set -euo pipefail
cd "$(dirname "$0")"; A=${1:?beri fail lagu}; V=${2:-asal}; FPS=30
case $V in asal) export HAL=index.html TAMAT=142.52 F=frames; O=gah-malaysiaku; K=(-crf 20 -maxrate 4800k -bufsize 9600k);; perlahan) export HAL=perlahan.html TAMAT=174.08 F=frames/perlahan; O=gah-malaysiaku-perlahan; K=(-crf 20 -maxrate 3900k -bufsize 7800k);; *) echo 'versi: asal | perlahan'; exit 1;; esac
AKHIR=$(( ${TAMAT%.*}/10 )); mkdir -p $F; [ -f langit/malam.jpg ] || HAL=langit.html node rakam.mjs langit fajar,pagi,petang,kabut,senja,malam
seg(){ i=$1; b=$((i*10+10)); [ "$i" = "$AKHIR" ] && b=$TAMAT; f=$F/seg$(printf %02d "$i"); [ -f "$f.siap" ] && return 0; node rakam.mjs klip $((i*10)) $b "$2" "$f.mp4" >"$f.log" 2>&1 && grep -q SIAP "$f.log" && touch "$f.siap" && echo "segmen $i siap"; }
export AKHIR; export -f seg; seq 0 $AKHIR | xargs -P 3 -I{} bash -c 'seg {} '"$FPS"
for i in $(seq -f %02g 0 $AKHIR); do echo "file 'seg$i.mp4'"; done > $F/senarai.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $F/senarai.txt -i "$A" -map 0:v -map 1:a:0 -c:v libx264 -preset medium "${K[@]}" -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -t $TAMAT ../$O.mp4
echo "VIDEO SIAP"
