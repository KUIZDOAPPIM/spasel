#!/usr/bin/env bash
# Dua campuran (lofi dan tanpa muzik) dan dua MP4: ./audio.sh 22. Perlu frames/suara.wav (suara.py), frames/kesan.wav (kesan.py), dan frames/senyap.mp4 (bina.sh).
set -euo pipefail; cd "$(dirname "$0")"; EP=$1; A="$(cd .. && pwd)"; F=$A/ep$EP-src/frames; mkdir -p frames
read -r D K SL < <(python3 -c "import json;k=json.load(open('$A/ep$EP-src/kata.json'));s=json.load(open('$A/ep$EP-src/skrip.json'));print(int(k['tamat']),round(k['akhir']+.2,2),s['slug'])")
[ -f frames/lofi.wav ] || (cd frames && python3 ../audio_latar.py)
SU="[0:a]highpass=f=70,acompressor=threshold=-22dB:ratio=1.6:attack=8:release=160,aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=$D"
AL="[2:a]aresample=48000,aloop=loop=-1:size=2500000:start=96000,atrim=0:$D,afade=t=in:d=1.2,afade=t=out:st=$(python3 -c "print($D-2.2)"):d=2.1"
LO="$SU,asplit[s][k];[1:a]aresample=48000,aloop=loop=-1:size=2304000:start=288000,atrim=3:$((D+3)),asetpts=PTS-STARTPTS,volume='if(lt(t,3),0.40,if(lt(t,4),0.40-0.24*(t-3),if(lt(t,$K),0.16,min(0.26,0.16+0.10*(t-$K)))))':eval=frame,afade=t=in:d=0.5,afade=t=out:st=$(python3 -c "print($D-2.6)"):d=2.5[m];[m][k]sidechaincompress=threshold=0.05:ratio=2.5:attack=30:release=500[md];$AL,volume=-25dB[n];[3:a]aformat=channel_layouts=stereo[e];[s][md][n][e]amix=inputs=4:normalize=0,atrim=0:$D"
NA="$SU[s];$AL,volume='if(lt(t,3.2),0.20,if(lt(t,$K),0.08,min(0.18,0.08+0.08*(t-$K))))':eval=frame[n];[3:a]aformat=channel_layouts=stereo[e];[s][n][e]amix=inputs=3:normalize=0,atrim=0:$D"
IN="-i $F/suara.wav -i frames/lofi.wav -i frames/alam.wav -i $F/kesan.wav"
buat(){ local n=$1 G I; I=$(ffmpeg -hide_banner $IN -filter_complex "$2,ebur128[o]" -map "[o]" -f null - 2>&1 | grep -E '^ +I:' | tail -1 | grep -oE -- '-[0-9.]+'); G=$(awk "BEGIN{print -14-($I)}")
 ffmpeg -y -loglevel error $IN -filter_complex "$2,volume=${G}dB,alimiter=limit=0.79:level=0:attack=4:release=80[o]" -map "[o]" -t $D -c:a aac -b:a 192k "$F/$n.m4a"; }
buat lofi "$LO" & buat alami "$NA" & wait
if [ -f "$F/senyap.mp4" ]; then R=$((90000*8/D-200)); [ $R -gt 5200 ] && R=5200
 [ "$F/akhir.mp4" -nt "$F/senyap.mp4" ] || ffmpeg -y -loglevel error -i "$F/senyap.mp4" -c:v libx264 -preset slow -crf 18 -maxrate ${R}k -bufsize $((R*2))k -pix_fmt yuv420p "$F/akhir.mp4"
 for p in "lofi ep$EP-$SL" "alami ep$EP-$SL-tanpa-muzik"; do set -- $p; ffmpeg -y -loglevel error -i "$F/akhir.mp4" -i "$F/$1.m4a" -map 0:v -map 1:a -c copy -movflags +faststart "$F/$2.mp4"; mv "$F/$2.mp4" "$A/$2.mp4"; done; fi; echo "SIAP $EP"
