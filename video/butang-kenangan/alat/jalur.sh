#!/usr/bin/env bash
# Helaian pratonton: alat/jalur.sh nama t1,t2,... [lajur]
cd "$(dirname "$0")/.."; node alat/gambar.mjs ButangKenangan "$2" "$1" </dev/null 2>&1 | grep -v emory | grep -vE '^[0-9.]+ [0-9]+ms|bundel' | head -20; IFS=, read -ra A <<<"$2"; C=${3:-3}; while [ $((${#A[@]}%C)) -ne 0 ]; do A+=("${A[-1]}"); done; n=${#A[@]}
cd pratonton; ffmpeg -loglevel error -y $(for t in ${A[@]}; do echo -i $1_$t.jpg; done) -filter_complex "$(for((i=0;i<n;i++));do echo -n "[$i]scale=${4:-640}:-1,setsar=1[v$i];";done)$(for((i=0;i<n;i++));do echo -n "[v$i]";done)xstack=inputs=$n:grid=${C}x$((n/C)):fill=white" $1.jpg
