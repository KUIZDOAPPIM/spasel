# Pilih petikan suara: python sunting.py <video asal> -> frames/suara_ep3.wav (75 s), mulut.json. Perlu ffmpeg, numpy, scipy, pyrnnoise.
# Susunan ayat asal dikekalkan; hanya ayat di luar SEG dibuang. Muzik latar diturunkan dengan bersih.py.
import numpy as np,wave,json,subprocess,sys,os
from bersih import wien
import pyrnnoise.rnnoise as N
os.makedirs('frames',exist_ok=True);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',sys.argv[1],'-vn','-ar','48000','frames/asal.wav'],check=True)
w=wave.open('frames/asal.wav');x=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2).mean(1);R=48000
m=x.astype(np.int16);st=N.create();b=np.concatenate([np.asarray(N.process_mono_frame(st,m[i:i+480])[0]).reshape(-1) for i in range(0,len(m)-480,480)]).astype(float)
akt=20*np.log10(np.sqrt(((b[:len(b)//480*480].reshape(-1,480)/32768)**2).mean(1))+1e-6)>-45 # bila orang bercakap
y=wien(x[:int(126.8*R)].astype(float),akt[:12680],N=3072,ov=1.2)
# (mula, tamat, senyap selepas)
SEG=[(.30,11.01,.30),(20.27,28.80,0),(28.92,35.40,.0),(38.66,40.54,.35),(59.64,61.38,0),(61.52,66.36,0),(66.46,75.02,0),(75.18,78.62,.12),(83.03,85.60,.30),(104.82,107.45,0),(107.58,113.16,0),(113.30,114.58,.22),(118.06,122.42,0),(122.58,125.00,0)]
V0=3.4;out=[];peta=[];t=V0
for a,b,g in SEG:
    s=y[int(a*R):int(b*R)].copy();n=int(.012*R);s[:n]*=np.linspace(0,1,n);s[-n:]*=np.linspace(1,0,n)
    peta.append((a,b,round(t,3)));out+= [s,np.zeros(int(g*R))];t+=len(s)/R+int(g*R)/R
z=np.concatenate([np.zeros(int(V0*R))]+out);print('tamat suara',round(t,2));z=np.pad(z,(0,int(75*R)-len(z)))
v=wave.open('frames/suara_ep3.wav','wb');v.setnchannels(1);v.setsampwidth(2);v.setframerate(R);v.writeframes(np.clip(z,-32767,32767).astype('<i2').tobytes());v.close()
E=lambda a:20*np.log10(np.sqrt(((a[:len(a)//1600*1600].reshape(-1,1600)/32768)**2).mean(1))+1e-6)
# sampul mulut 30 fps
from scipy.signal import butter,sosfiltfilt
q=sosfiltfilt(butter(4,[250,3500],'band',fs=R,output='sos'),z);e=E(q);m=np.clip((e+34)/22,0,1);m=np.convolve(m,[.2,.6,.2],'same');json.dump([round(float(a),2) for a in m],open('mulut.json','w'));print(len(m),m.mean())
