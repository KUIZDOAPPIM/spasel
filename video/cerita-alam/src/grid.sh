#!/usr/bin/env bash
# Pratonton banyak bingkai serentak: ./grid.sh nama t1,t2,... -> pratonton/nama.jpg (3 lajur)
cd "$(dirname "$0")"; IFS=, read -ra A <<<"$2"; n=${#A[@]}; h=$(((n+2)/3)); for k in 0 1 2; do (node rakam.mjs gambar "$(IFS=,; echo "${A[*]:k*h:h}")" >pratonton/g$k.log 2>&1) & done; wait; grep -hv ms pratonton/g?.log | head -5
cd pratonton; ffmpeg -loglevel error -y $(for t in ${A[@]}; do echo -i p_$t.jpg; done) -filter_complex "$(for((i=0;i<n;i++));do echo -n "[$i]scale=640:-1,setsar=1[v$i];";done)$(for((i=0;i<n;i++));do echo -n "[v$i]";done)xstack=inputs=$n:grid=3x$h:fill=white" $1.jpg
