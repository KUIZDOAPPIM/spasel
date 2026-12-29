#!/usr/bin/env bash
# Pratonton banyak bingkai serentak: ./grid.sh nama t1,t2,... -> pratonton/nama.jpg (3 lajur)
cd "$(dirname "$0")"; mkdir -p pratonton; IFS=, read -ra A <<<"$2"; n=${#A[@]}; h=$(((n+2)/3)); for k in 0 1 2; do s="$(IFS=,; echo "${A[*]:k*h:h}")"; [ -n "$s" ] && (node rakam.mjs gambar "$s" >pratonton/g$k.log 2>&1) & done; wait; grep -hvE '^[0-9.]+ [0-9]+ms' pratonton/g?.log | head -8
cd pratonton; while [ $((${#A[@]}%3)) -ne 0 ]; do A+=("${A[-1]}"); done; n=${#A[@]}; ffmpeg -loglevel error -y $(for t in ${A[@]}; do echo -i p_$t.jpg; done) -filter_complex "$(for((i=0;i<n;i++));do echo -n "[$i]scale=${3:-640}:-1,setsar=1[v$i];";done)$(for((i=0;i<n;i++));do echo -n "[v$i]";done)xstack=inputs=$n:grid=3x$h:fill=white" $1.jpg
