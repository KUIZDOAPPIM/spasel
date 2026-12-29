#!/usr/bin/env bash
# Render penuh: 28 segmen 10 s, 3 serentak. Segmen yang siap tidak dirender semula. Kemudian cantum dengan output/audio.wav.
set -euo pipefail; cd "$(dirname "$0")"; export F=frames TAMAT=281 AKHIR=27; mkdir -p $F output
seg(){ i=$1; b=$((i*10+10)); [ "$i" = "$AKHIR" ] && b=$TAMAT; f=$F/seg$(printf %02d "$i"); [ -f "$f.siap" ] && return 0; node rakam.mjs klip $((i*10)) $b 30 "$f.mp4" >"$f.log" 2>&1 && grep -q SIAP "$f.log" && touch "$f.siap" && echo "segmen $i siap"; }
export -f seg; seq 0 $AKHIR | xargs -P 3 -I{} bash -c 'seg {}'
for i in $(seq -f %02g 0 $AKHIR); do echo "file 'seg$i.mp4'"; done > $F/senarai.txt; echo "BINGKAI SIAP"
[ "${1:-}" = bingkai ] || ./cantum.sh
