# Sediakan suara: python sunting.py <video asal> <folder model spleeter 2stems> -> frames/suara_ep5.wav (96 s), mulut.json.
# Ucapan digunakan penuh (0-86.15 s). Muzik latar diturunkan oleh pisah.py. Perlu ffmpeg, numpy, scipy, tensorflow-cpu.
# Model: model.index + model.data-00000-of-00001 daripada imej rasmi Docker Hub deezer/spleeter:3.8-2stems (/model/2stems).
import numpy as np,wave,json,subprocess,sys,os
from pisah import pisah,muat
from scipy.signal import butter,sosfiltfilt
os.makedirs('frames',exist_ok=True);V0,TAMAT,HAD=3.4,96,86.15;R=44100
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',sys.argv[1],'-vn','-ac','2','-ar',str(R),'frames/asal.wav'],check=True)
w=wave.open('frames/asal.wav');x=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2)[:int((HAD+1)*R)]/32768
y,_=pisah(x,muat(sys.argv[2]));y=y.mean(1)[:int(HAD*R)]*.8
n=int(.01*R);y[:n]*=np.linspace(0,1,n);n=int(.10*R);y[-n:]*=np.linspace(1,0,n)
z=np.concatenate([np.zeros(int(V0*R)),y]);z=np.pad(z,(0,TAMAT*R-len(z)))
v=wave.open('frames/suara_ep5.wav','wb');v.setnchannels(1);v.setsampwidth(2);v.setframerate(R);v.writeframes((np.clip(z,-1,1)*32767).astype('<i2').tobytes());v.close()
q=sosfiltfilt(butter(4,[250,3500],'band',fs=R,output='sos'),z);H=R//30;E=20*np.log10(np.sqrt((q[:len(q)//H*H].reshape(-1,H)**2).mean(1))+1e-6);p=np.percentile(E[E>-40],85);m=np.clip((E-p+16)/20,0,1);m=np.convolve(m,[.2,.6,.2],'same');json.dump([round(float(a),2) for a in m],open('mulut.json','w'));print(len(m),m[102:2680].mean().round(2),p.round(1),abs(z).max().round(2))
