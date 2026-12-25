#!/usr/bin/env bash
# Render penuh: ./bina.sh  -> frames/senyap.mp4 (13 segmen, 3 serentak); kemudian ./audio.sh <video asal>
set -euo pipefail; cd "$(dirname "$0")"; mkdir -p frames; TAMAT=77.5; SEG=6
seg(){ local i=$1 n; n=$(printf %02d "$i"); [ -f frames/seg$n.siap ] && return; local z; z=$(awk "BEGIN{z=($i+1)*$SEG;print (z>$TAMAT?$TAMAT:z)}"); node rakam.mjs klip $((i*SEG)) "$z" 30 frames/seg$n.mp4 >frames/seg$n.log 2>&1 && [ -s frames/seg$n.mp4 ] && touch frames/seg$n.siap && echo "segmen $i siap"; }
export -f seg; export TAMAT SEG
seq 0 12 | xargs -P3 -I{} bash -c 'seg {}'
for i in $(seq -w 0 12); do [ -f frames/seg$i.siap ]; echo "file seg$i.mp4"; done > frames/senarai.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i frames/senarai.txt -c copy frames/senyap.mp4; echo SIAP
