#!/bin/bash
# 4b_kuasai.sh campuran.wav keluar.wav : gandaan linear ke ~-15 LUFS + pengehad puncak (dinamik seram kekal), tepat 120 s
I=$(ffmpeg -hide_banner -i "$1" -af ebur128=framelog=quiet -f null - 2>&1 | awk '/ I:/{print $2}')
ffmpeg -v error -y -i "$1" -af "volume=$(python3 -c "print(-14.6-($I))")dB,aresample=192000,alimiter=limit=0.84:attack=4:release=120:level=0,aresample=48000,apad,atrim=0:120" -c:a pcm_s16le "$2"
ffmpeg -hide_banner -i "$2" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|LRA:|Peak:"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$2"
