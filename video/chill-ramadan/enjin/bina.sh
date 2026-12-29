#!/usr/bin/env bash
# Render penuh satu episod: ./bina.sh 22  -> epNN-src/frames/senyap.mp4 (segmen 6 saat, 3 serentak, boleh disambung); kemudian ./audio.sh 22
set -euo pipefail; cd "$(dirname "$0")"; export EP=$1 F="$(cd .. && pwd)/ep$1-src/frames" SEG=6; mkdir -p "$F"
export TAMAT=$(python3 -c "import json;print(int(json.load(open('../ep$EP-src/kata.json'))['tamat']))"); N=$(( (TAMAT+SEG-1)/SEG ))
seg(){ local i=$1 n z; n=$(printf %02d "$i"); [ -f "$F/seg$n.siap" ] && return; z=$(( (i+1)*SEG )); [ $z -gt $TAMAT ] && z=$TAMAT; for c in 1 2; do node rakam.mjs klip $((i*SEG)) $z 30 "$F/seg$n.mp4" >"$F/seg$n.log" 2>&1 && [ -s "$F/seg$n.mp4" ] && touch "$F/seg$n.siap" && return 0; done; echo "GAGAL segmen $i"; }
export -f seg
seq 0 $((N-1)) | xargs -P${P:-3} -I{} bash -c 'seg {}'
: > "$F/senarai.txt"; for i in $(seq 0 $((N-1))); do n=$(printf %02d $i); [ -f "$F/seg$n.siap" ] || { echo "TIADA seg$n"; exit 1; }; echo "file seg$n.mp4" >> "$F/senarai.txt"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$F/senarai.txt" -c copy "$F/senyap.mp4"; echo "SENYAP $EP"
