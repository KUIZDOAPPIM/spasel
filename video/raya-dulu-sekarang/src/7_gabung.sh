#!/bin/bash
# bash 7_gabung.sh PYTHON PLAT KERJA FON KELUAR.mp4 [KADAR=3900k] : render selari, kod dua laluan, campur bunyi. SAIZ=1080x1920 untuk versi pendek
set -e; PY=$1; P=$2; K=$3; F=$4; O=$5; BR=${6:-3900k}; S=$K/seg; mkdir -p $S
N=$($PY -c "import json;print(round(json.load(open('$K/jadual.json'))['T']*24))"); n=8
seq 0 $((n-1)) | xargs -P 4 -I{} bash -c "a=\$(( {}*$N/$n )); b=\$(( ({}+1)*$N/$n )); [ -f $S/{}.ok ] || { $PY 6_video.py $P $K $F $S/{}.mp4 \$a \$b && touch $S/{}.ok; }"
for i in $(seq 0 $((n-1))); do echo "file $i.mp4"; done > $S/senarai.txt
V="-c:v libx264 -preset medium -profile:v high -pix_fmt yuv420p -b:v $BR -maxrate 9M -bufsize 18M -g 48 -x264-params aq-mode=3 -colorspace bt709 -color_primaries bt709 -color_trc bt709"
(cd $S; ffmpeg -v error -y -f concat -i senarai.txt $V -pass 1 -an -f null -; ffmpeg -v error -y -f concat -i senarai.txt -i ../campur.wav $V -pass 2 -c:a aac -b:a 256k -shortest -movflags +faststart out.mp4)
mv $S/out.mp4 "$O"; echo "siap $O $(stat -c %s "$O")"
