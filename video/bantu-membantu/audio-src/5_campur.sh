#!/usr/bin/env bash
# Campur suara + muzik + suasana + kesan -> public/audio/campuran.m4a (-14 LUFS) dan simpan setiap lapisan. ./5_campur.sh KERJA
set -euo pipefail; K=$1; cd "$(dirname "$0")/.."; O=public/audio; mkdir -p $O; D=281
python3 - "$K" <<'P'
import json,sys,wave,numpy as np
K=sys.argv[1]; J=json.load(open('src/jadual.json'))['klip']; o=np.zeros(48000*281)
import subprocess
for i,k in J.items():
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'{K}/{i}.wav','-af','highpass=f=75','-ar','48000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,dtype=np.float32).astype(float)
    r=np.sqrt(np.mean(x[np.abs(x)>.02]**2)); x*=.13/r; a=int(k['mula']*48000); o[a:a+len(x)]+=x; print(i,round(len(x)/48000,2),round(k['tamat']-k['mula'],2),round(abs(x).max(),2))
o=np.tanh(o*1.0)
w=wave.open(f'{K}/suara.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(48000); w.writeframes((o*32000).astype('<i2').tobytes()); w.close()
P
F="[0:a]acompressor=threshold=-20dB:ratio=2:attack=6:release=140,aformat=channel_layouts=stereo,asplit[s][k];[1:a]volume='if(lt(t,13),1.75,if(lt(t,102),1.35,if(lt(t,110),1.6,if(lt(t,185),1.15,if(lt(t,261),1.35,1.75)))))':eval=frame,atrim=0:$D[m];[m][k]sidechaincompress=threshold=0.04:ratio=2.6:attack=25:release=450[md];[2:a]volume=0.85[a];[3:a]volume=0.62[e];[s][md][a][e]amix=inputs=4:normalize=0,atrim=0:$D,afade=t=out:st=279.4:d=1.6"
IN="-i $K/suara.wav -i $K/muzik.wav -i $K/suasana.wav -i $K/kesan.wav"
I=$(ffmpeg -hide_banner $IN -filter_complex "$F,ebur128[o]" -map "[o]" -f null - 2>&1 | grep -E '^ +I:' | tail -1 | grep -oE -- '-[0-9.]+'); G=$(awk "BEGIN{print -13.9-($I)}"); echo "asal $I LUFS, laras $G dB"
ffmpeg -y -loglevel error $IN -filter_complex "$F,volume=${G}dB,alimiter=limit=0.79:level=0:attack=4:release=80[o]" -map "[o]" -t $D -ar 48000 -c:a aac -b:a 192k $O/campuran.m4a
for x in suara muzik suasana kesan; do ffmpeg -y -loglevel error -i $K/$x.wav -t $D -c:a aac -b:a 128k $O/$x.m4a & done; wait
ffmpeg -hide_banner -i $O/campuran.m4a -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|LRA|Peak):'
