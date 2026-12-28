#!/usr/bin/env bash
# Dua campuran: lofi dan tanpa muzik. ./audio.sh -> frames/lofi.m4a, frames/alami.m4a; dicantum dengan frames/senyap.mp4 jika ada.
# Perlu frames/suara_ep16.wav daripada suara.py dan frames/kesan.wav daripada kesan.py; frames/lofi.wav dan alam.wav daripada audio_latar.py.
set -euo pipefail; cd "$(dirname "$0")"; D=128
[ -f frames/lofi.wav ] || (cd frames && python3 ../audio_latar.py)
SU="[0:a]highpass=f=70,acompressor=threshold=-22dB:ratio=1.6:attack=8:release=160,aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=$D"
AL="[2:a]aresample=48000,aloop=loop=-1:size=2500000:start=96000,atrim=0:$D,afade=t=in:d=1.2,afade=t=out:st=125.8:d=2.1"
LO="$SU,asplit[s][k];[1:a]aresample=48000,aloop=loop=-1:size=2304000:start=288000,atrim=3:131,asetpts=PTS-STARTPTS,volume='if(lt(t,3),0.40,if(lt(t,4),0.40-0.24*(t-3),if(lt(t,121.0),0.16,min(0.26,0.16+0.10*(t-121.0)))))':eval=frame,afade=t=in:d=0.5,afade=t=out:st=125.4:d=2.5[m];[m][k]sidechaincompress=threshold=0.05:ratio=2.5:attack=30:release=500[md];$AL,volume=-25dB[n];[3:a]aformat=channel_layouts=stereo[e];[s][md][n][e]amix=inputs=4:normalize=0,atrim=0:$D"
NA="$SU[s];$AL,volume='if(lt(t,3.2),0.20,if(lt(t,121.0),0.08,min(0.18,0.08+0.08*(t-121.0))))':eval=frame[n];[3:a]aformat=channel_layouts=stereo[e];[s][n][e]amix=inputs=3:normalize=0,atrim=0:$D"
buat(){ local n=$1 F=$2 I G; I=$(ffmpeg -hide_banner -i frames/suara_ep16.wav -i frames/lofi.wav -i frames/alam.wav -i frames/kesan.wav -filter_complex "$F,ebur128[o]" -map "[o]" -f null - 2>&1 | grep -E '^ +I:' | tail -1 | grep -oE -- '-[0-9.]+'); G=$(awk "BEGIN{print -14-($I)}")
 ffmpeg -y -loglevel error -i frames/suara_ep16.wav -i frames/lofi.wav -i frames/alam.wav -i frames/kesan.wav -filter_complex "$F,volume=${G}dB,alimiter=limit=0.79:level=0:attack=4:release=80[o]" -map "[o]" -t $D -c:a aac -b:a 192k frames/$n.m4a; }
buat lofi "$LO" & buat alami "$NA" & wait
if [ -f frames/senyap.mp4 ]; then
 [ frames/akhir.mp4 -nt frames/senyap.mp4 ] || ffmpeg -y -loglevel error -i frames/senyap.mp4 -c:v libx264 -preset slow -crf 18 -maxrate 5300k -bufsize 10600k -pix_fmt yuv420p frames/akhir.mp4
 for p in "lofi ep16-puasa-mulut-puasa-jari" "alami ep16-puasa-mulut-puasa-jari-tanpa-muzik"; do set -- $p; ffmpeg -y -loglevel error -i frames/akhir.mp4 -i frames/$1.m4a -map 0:v -map 1:a -c copy -movflags +faststart ../$2.mp4; done; fi; echo SIAP
