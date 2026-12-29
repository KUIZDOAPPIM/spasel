#!/usr/bin/env bash
# Susun bingkai yang sudah ada: ./susun.sh nama t1,t2,...
cd "$(dirname "$0")/pratonton"; IFS=, read -ra A <<<"$2"; while [ $((${#A[@]}%3)) -ne 0 ]; do A+=("${A[-1]}"); done; n=${#A[@]}; h=$((n/3))
ffmpeg -loglevel error -y $(for t in ${A[@]}; do echo -i p_$t.jpg; done) -filter_complex "$(for((i=0;i<n;i++));do echo -n "[$i]scale=640:-1,setsar=1[v$i];";done)$(for((i=0;i<n;i++));do echo -n "[v$i]";done)xstack=inputs=$n:grid=3x$h" $1.jpg
