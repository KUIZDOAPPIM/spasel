#!/usr/bin/env bash
# Pratonton banyak bingkai serentak: ./grid.sh nama t1,t2,... [lajur] -> pratonton/nama.jpg
cd "$(dirname "$0")"; mkdir -p pratonton; IFS=, read -ra A <<<"$2"; n=${#A[@]}; L=${3:-6}; h=$(((n+2)/3)); for k in 0 1 2; do S=("${A[@]:k*h:h}"); [ ${#S[@]} -gt 0 ] && (node rakam.mjs gambar "$(IFS=,; echo "${S[*]}")" >pratonton/g$k.log 2>&1) & done; wait; grep -hv '[0-9]ms' pratonton/g?.log | head -8
cd pratonton; ffmpeg -loglevel error -y $(for t in ${A[@]}; do echo -i p_$t.jpg; done) -filter_complex "$(for((i=0;i<n;i++));do echo -n "[$i]scale=${4:-330}:-2,setsar=1[v$i];";done)$(for((i=0;i<n;i++));do echo -n "[v$i]";done)xstack=inputs=$n:grid=${L}x$(((n+L-1)/L)):fill=white" $1.jpg
