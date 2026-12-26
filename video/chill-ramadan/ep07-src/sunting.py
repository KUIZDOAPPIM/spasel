# Sediakan suara: python sunting.py <video asal> -> frames/suara_ep7.wav (94 s), mulut.json.
# Ucapan digunakan penuh (0-82.8 s, sebelum bunyi penutup TikTok). Rakaman asal bersih, jadi hanya kelantangan disamakan
# dan bunyi latar semasa jeda diturunkan perlahan-lahan. Perlu ffmpeg, numpy, scipy, pyrnnoise.
import numpy as np,wave,json,subprocess,sys,os
import pyrnnoise.rnnoise as N
from scipy.signal import butter,sosfiltfilt
from scipy.ndimage import gaussian_filter1d,maximum_filter1d
os.makedirs('frames',exist_ok=True);V0,TAMAT,HAD=3.4,94,82.8;R=48000
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',sys.argv[1],'-vn','-ac','1','-ar',str(R),'frames/asal.wav'],check=True)
w=wave.open('frames/asal.wav');x=np.frombuffer(w.readframes(-1),'<i2')[:int(HAD*R)].astype(float)
m=np.clip(x*2.5,-32768,32767).astype(np.int16);st=N.create();b=np.concatenate([np.asarray(N.process_mono_frame(st,m[i:i+480])[0]).reshape(-1) for i in range(0,len(m)-479,480)]).astype(float)
D=lambda a:20*np.log10(np.sqrt(((a[:len(a)//480*480].reshape(-1,480)/32768)**2).mean(1))+1e-6)
eb=D(b);akt=eb>-45;k=gaussian_filter1d(maximum_filter1d(akt*1.,17),3)
e=D(x);q=akt&(e>-45);P=gaussian_filter1d(np.where(q,10**(e/10),0),90)/(gaussian_filter1d(q*1.,90)+1e-3);L=10*np.log10(P+1e-9);med=np.median(L[q]);G=gaussian_filter1d(np.clip(.7*(med-L),-6,7),40)
G=G-14*(1-k);y=x*10**(np.interp(np.arange(len(x))/480,np.arange(len(G)),G)/20);d=int(.02*R);y[:d]*=np.linspace(0,1,d);d=int(.12*R);y[-d:]*=np.linspace(1,0,d)
z=np.concatenate([np.zeros(int(V0*R)),y]);z=np.pad(z,(0,TAMAT*R-len(z)));z*=30000/abs(z).max()
v=wave.open('frames/suara_ep7.wav','wb');v.setnchannels(1);v.setsampwidth(2);v.setframerate(R);v.writeframes(np.clip(z,-32767,32767).astype('<i2').tobytes());v.close()
j=~maximum_filter1d(akt,7);T=np.arange(len(e))/100
for a,c in((0,33),(33,83)):
    n=j[:len(e)]&(T>=a)&(T<c);print('jeda',a,c,int(n.sum()),'asal',np.median(e[n]).round(1),'akhir',np.median(D(y)[n]).round(1),'ucapan',np.median(e[q&(T>=a)&(T<c)]).round(1))
print('gandaan',(G+14*(1-k)).min().round(1),(G+14*(1-k)).max().round(1))
r=[];a0=None
for i,c in enumerate(akt):
    if not c and a0 is None:a0=i
    if c and a0 is not None:
        if i-a0>=12:r.append((round(a0/100+V0,2),round(i/100+V0,2)))
        a0=None
print('jeda (masa video)',r)
q=sosfiltfilt(butter(4,[250,3500],'band',fs=R,output='sos'),z);E=20*np.log10(np.sqrt(((q[:len(q)//1600*1600].reshape(-1,1600)/32768)**2).mean(1))+1e-6);p=np.percentile(E[E>-45],85);m=np.clip((E-p+16)/20,0,1);m=np.convolve(m,[.2,.6,.2],'same');json.dump([round(float(a),2) for a in m],open('mulut.json','w'));print(len(m),m[102:2580].mean().round(2),p.round(1))
