# Sediakan suara: python sunting.py <video asal> -> frames/suara_ep4.wav (59 s), mulut.json. Perlu ffmpeg, numpy, scipy, pyrnnoise.
# Ucapan digunakan penuh (0-43.75 s) tanpa potong; muzik latar diturunkan dengan bersih.py dan ayat perlahan dinaikkan sedikit.
import numpy as np,wave,json,subprocess,sys,os
from bersih import wien
import pyrnnoise.rnnoise as N
from scipy.signal import butter,sosfiltfilt
from scipy.ndimage import gaussian_filter1d
os.makedirs('frames',exist_ok=True);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',sys.argv[1],'-vn','-ar','48000','frames/asal.wav'],check=True)
V0,TAMAT,HAD=3.4,59,43.75;R=48000
w=wave.open('frames/asal.wav');x=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2).mean(1)[:int(HAD*R)]
m=x.astype(np.int16);st=N.create();b=np.concatenate([np.asarray(N.process_mono_frame(st,m[i:i+480])[0]).reshape(-1) for i in range(0,len(m)-479,480)]).astype(float)
D=lambda a:20*np.log10(np.sqrt(((a[:len(a)//480*480].reshape(-1,480)/32768)**2).mean(1))+1e-6)
eb=D(b);akt=eb>-45;y=wien(x.astype(float),akt,N=3072,ov=1.2)
# imbang kuat: purata tenaga ucapan (sigma 1 s), betulkan 60% beza daripada median, had +/-6 dB
e=D(y);q=e>-38;P=gaussian_filter1d(np.where(q,10**(e/10),0),100)/(gaussian_filter1d(q*1.,100)+1e-3);L=10*np.log10(P+1e-9);med=np.median(L[q]);G=np.clip(.6*(med-L),-6,6);G=gaussian_filter1d(G,40)
y=y*10**(np.interp(np.arange(len(y))/480,np.arange(len(G)),G)/20)
n=int(.02*R);y[:n]*=np.linspace(0,1,n);n=int(.12*R);y[-n:]*=np.linspace(1,0,n)
z=np.concatenate([np.zeros(int(V0*R)),y]);z=np.pad(z,(0,TAMAT*R-len(z)))
v=wave.open('frames/suara_ep4.wav','wb');v.setnchannels(1);v.setsampwidth(2);v.setframerate(R);v.writeframes(np.clip(z,-32767,32767).astype('<i2').tobytes());v.close()
j=~akt;print('jeda asal/bersih dB',round(np.median(D(x)[j]),1),round(np.median(D(y)[j]),1),'ucapan',round(np.median(D(y)[e>-30]),1),'gandaan',G.min().round(1),G.max().round(1),'puncak',abs(z).max())
q=sosfiltfilt(butter(4,[250,3500],'band',fs=R,output='sos'),z);E=20*np.log10(np.sqrt(((q[:len(q)//1600*1600].reshape(-1,1600)/32768)**2).mean(1))+1e-6);p=np.percentile(E[E>-40],85);m=np.clip((E-p+16)/20,0,1);m=np.convolve(m,[.2,.6,.2],'same');json.dump([round(float(a),2) for a in m],open('mulut.json','w'));print(len(m),m[102:1400].mean().round(2),p.round(1))
