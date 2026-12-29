#!/usr/bin/env bash
# Pratonton: ./grid.sh 22 nama t1,t2,... [lajur] [lebar]  -> ep22-src/pratonton/nama.jpg ; masa "semua" = tengah setiap babak
cd "$(dirname "$0")"; export EP=$1; P=../ep$EP-src/pratonton; mkdir -p $P; T=$3; if [ "$T" = semua ]; then node rakam.mjs syot > $P/syot.json || { cat $P/syot.json; exit 1; }; T=$(python3 -c "import json;print(','.join('%.2f'%(a+(min(z,a+7)-a)*.62) for a,z,_ in json.load(open('$P/syot.json'))['s']))"); fi
IFS=, read -ra A <<<"$T"; n=${#A[@]}; L=${4:-6}; h=$(((n+2)/3)); for k in 0 1 2; do S=("${A[@]:k*h:h}"); [ ${#S[@]} -gt 0 ] && (node rakam.mjs gambar "$(IFS=,; echo "${S[*]}")" >$P/g$k.log 2>&1) & done; wait; grep -hv '[0-9]ms' $P/g?.log | head -8
cd $P; for t in "${A[@]}"; do cat p_$t.jpg; done | ffmpeg -loglevel error -y -f image2pipe -c:v mjpeg -i - -vf "scale=${5:-330}:-2,tile=${L}x$(((n+L-1)/L)):color=white" -frames:v 1 -update 1 $2.jpg
