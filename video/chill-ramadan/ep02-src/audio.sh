#!/usr/bin/env bash
# Campur audio: ./audio.sh <video ceramah asal> -> frames/audio.m4a, kemudian cantum dengan frames/senyap.mp4 jika ada.
# Suara asal (bersama muziknya) mula pada 5.5 s; lofi Episod 1 untuk pembuka dan penutup; bunyi malam di bawah semuanya. Perlu numpy + scipy untuk audio_latar.py.
set -euo pipefail; IN=$(realpath "$1"); cd "$(dirname "$0")"; mkdir -p frames
[ -f frames/lofi.wav ] || (cd frames && python3 ../audio_latar.py)
MIX="[0:a]atrim=0:65.55,highpass=f=65,afade=t=out:st=65.2:d=0.35,aresample=48000,volume=8.5dB,adelay=5500:all=1,apad=whole_dur=77.5[s];
[1:a]aresample=48000,asplit[l0][l1];[l0]atrim=3:10.2,asetpts=PTS-STARTPTS,volume=1dB,afade=t=in:d=0.6,afade=t=out:st=4.9:d=2.1,apad=whole_dur=77.5[a];
[l1]atrim=12:20.5,asetpts=PTS-STARTPTS,afade=t=in:d=2.4,afade=t=out:st=5.4:d=2.6,volume=0dB,adelay=69300:all=1,apad=whole_dur=77.5[b];
[2:a]aresample=48000,aloop=loop=-1:size=2500000:start=96000,atrim=0:77.5,volume=-23dB,afade=t=in:d=1.5,afade=t=out:st=75.3:d=2.1[n];
[s][a][b][n]amix=inputs=4:normalize=0:duration=longest,atrim=0:77.5"
I=$(ffmpeg -hide_banner -i "$IN" -i frames/lofi.wav -i frames/alam.wav -filter_complex "$MIX,ebur128[o]" -map "[o]" -f null - 2>&1 | grep -E '^ +I:' | tail -1 | grep -oE -- '-[0-9.]+')
G=$(awk "BEGIN{print -14-($I)}") # laras tetap ke -14 LUFS, puncak dihadkan
ffmpeg -y -loglevel error -i "$IN" -i frames/lofi.wav -i frames/alam.wav -filter_complex "$MIX,volume=${G}dB,alimiter=limit=0.84:level=0:attack=4:release=80[o]" -map "[o]" -t 77.5 -c:a aac -b:a 192k frames/audio.m4a
if [ -f frames/senyap.mp4 ]; then ffmpeg -y -loglevel error -i frames/senyap.mp4 -i frames/audio.m4a -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 7500k -bufsize 15000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../ep02-manusia-yang-memberi.mp4; fi; echo SIAP
