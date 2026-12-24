#!/usr/bin/env bash
# Render penuh: 12 segmen x 10 s, 3 serentak, kemudian cantum dengan audio.
# Segmen yang sudah siap tidak dirender semula. Guna: ./bina.sh [fps]
set -euo pipefail
cd "$(dirname "$0")"; FPS=${1:-30}; mkdir -p frames
seg(){ i=$1; f=frames/seg$(printf %02d "$i"); [ -f "$f.siap" ] && return 0; node rakam.mjs klip $((i*10)) $((i*10+10)) "$2" "$f.mp4" >"$f.log" 2>&1 && grep -q SIAP "$f.log" && touch "$f.siap" && echo "segmen $i siap"; }
export -f seg; seq 0 11 | xargs -P 3 -I{} bash -c 'seg {} '"$FPS"
./gabung.sh
