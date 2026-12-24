#!/usr/bin/env bash
# Pratonton: ./lihat.sh nama 3,10,18,25  -> pratonton/nama.jpg (grid 2x2)
cd "$(dirname "$0")"; node rakam.mjs gambar $2 || exit 1; cd pratonton; IFS=, read -r a b c d <<<"$2"
ffmpeg -loglevel error -y -i p_$a.jpg -i p_$b.jpg -i p_$c.jpg -i p_$d.jpg -filter_complex "[0]scale=960:-1[a];[1]scale=960:-1[b];[2]scale=960:-1[c];[3]scale=960:-1[d];[a][b]hstack[x];[c][d]hstack[y];[x][y]vstack" $1.jpg
