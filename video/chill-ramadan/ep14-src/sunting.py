# Sediakan suara: python sunting.py <video asal> <folder model spleeter 2stems> -> frames/suara_ep14.wav (TAMAT s), mulut.json, jeda.json.
# Semua perkataan digunakan (0-176.95 s; selepas itu cuma penutup TikTok). Hanya jeda kosong diketatkan; jeda.json menyimpan [mula, tamat, panjang baharu] ikut masa klip.
# Suara digabung daripada dua topeng (Spleeter + Wiener): semasa bercakap ambil yang lebih besar, semasa jeda ambil yang lebih kecil. Perlu ffmpeg, numpy, scipy, tensorflow-cpu, pyrnnoise.
import numpy as np,wave,json,subprocess,sys,os
from pisah import pisah,muat
from bersih import wien
import pyrnnoise.rnnoise as N
from scipy.signal import butter,sosfiltfilt,resample_poly,stft,istft
from scipy.ndimage import gaussian_filter1d,maximum_filter1d
os.makedirs('frames',exist_ok=True);V0,TAMAT,HAD,JD=3.4,178,176.95,.40;R=48000
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',sys.argv[1],'-vn','-ac','2','-ar',str(R),'frames/asal.wav'],check=True)
w=wave.open('frames/asal.wav');X=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2)[:int(HAD*R)].astype(float);x=X.mean(1)
g=resample_poly(X/32768,147,160,axis=0);V=muat(sys.argv[2]);S=[]
for sh in(0,1,2): # purata tiga anjakan; hujung dipantul supaya tiada segmen kosong
    p=int(4.1*sh*44100);q=np.pad(g,((p+44100,12*44100),(0,0)),'reflect');S.append(pisah(q*.5,V)[0][p+44100:p+44100+len(g)]*2)
s=resample_poly(np.mean(S,0).mean(1),160,147)[:len(x)]*32768;s=np.pad(s,(0,len(x)-len(s)))
m=np.clip(x,-32768,32767).astype(np.int16);st=N.create();b=np.concatenate([np.asarray(N.process_mono_frame(st,m[i:i+480])[0]).reshape(-1) for i in range(0,len(m)-479,480)]).astype(float)
D=lambda a:20*np.log10(np.sqrt(((a[:len(a)//480*480].reshape(-1,480)/32768)**2).mean(1))+1e-6)
eb=D(b);akt=eb>-45;y=wien(x,akt,N=3072,ov=1.3)
n,h=2048,512;F=lambda a:stft(a,R,'hann',n,n-h)[2];Xf=F(x);A=abs(Xf)+1e-6;Ms,Mw=np.minimum(abs(F(s))/A,1),np.minimum(abs(F(y))/A,1)
k=np.interp(np.arange(A.shape[1])*h/480,np.arange(len(akt)),gaussian_filter1d(maximum_filter1d(akt*1.,9),2));f=np.arange(A.shape[0])*R/n
Mt=k*np.maximum(Ms,Mw)+(1-k)*np.minimum(Ms,Mw)*.7;y=istft(Xf*Mt,R,'hann',n,n-h)[1][:len(x)];y=np.pad(y,(0,len(x)-len(y)))
e=D(y);q=e>-40;P=gaussian_filter1d(np.where(q,10**(e/10),0),90)/(gaussian_filter1d(q*1.,90)+1e-3);L=10*np.log10(P+1e-9);med=np.median(L[q]);G=gaussian_filter1d(np.clip(.7*(med-L),-6,7),40)
y=y*10**(np.interp(np.arange(len(y))/480,np.arange(len(G)),G)/20);d=int(.02*R);y[:d]*=np.linspace(0,1,d);d=int(.15*R);y[-d:]*=np.linspace(1,0,d)
# ketatkan jeda: bahagian senyap (selepas muzik dibuang) yang melebihi JD dipotong di tengah dengan silang 24 ms
ey=D(y);sp=maximum_filter1d((ey>-43)&akt,5)|(ey>-36);J=[];a0=None
for i,c in enumerate(np.append(sp,True)):
    if not c and a0 is None:a0=i
    if c and a0 is not None:
        if (i-a0)/100>JD+.06 and a0>0 and i<len(sp):J.append((a0/100,i/100))
        a0=None
y0=y;kel,ps,f=[],0,int(.024*R);out=np.zeros(0)
for a,b in J+[(len(y)/R,None)]:
    if b is None:e=len(y);nx=None
    else:c=(b-a-JD)/2;m0=(a+b)/2;e=int((m0-c)*R);nx=int((m0+c)*R);kel.append((round(a,2),round(b,2),JD))
    q=y[ps:e+(f if nx else 0)].copy()
    if len(out):q[:f]=q[:f]*np.linspace(0,1,f)+out[-f:]*np.linspace(1,0,f);out=out[:-f]
    out=np.concatenate([out,q]);ps=nx
print('jeda diketatkan',len(kel),'buang',round((len(y)-len(out))/R,2),'baki',round(len(out)/R,2));json.dump(kel,open('jeda.json','w'));y=out
z=np.concatenate([np.zeros(int(V0*R)),y]);z=np.pad(z,(0,TAMAT*R-len(z)));z*=min(1.6,30000/abs(z).max())
v=wave.open('frames/suara_ep14.wav','wb');v.setnchannels(1);v.setsampwidth(2);v.setframerate(R);v.writeframes(np.clip(z,-32767,32767).astype('<i2').tobytes());v.close()
o=D(x);j=~maximum_filter1d(akt,7);u=lambda a:[round(float(np.median((D(a)-o)[i:i+300][o[i:i+300]>np.percentile(o[i:i+300],50)])),1) for i in range(0,len(o),300)]
print('beza suara',u(istft(Xf*Mt,R,'hann',n,n-h)[1][:len(x)]));print('jeda asal',np.median(o[j]).round(1),'spleeter',np.median(D(s)[j]).round(1),'akhir',np.median(D(y0)[j]).round(1),'ucapan akhir',np.median(D(y0)[o>-24]).round(1),'gandaan',G.min().round(1),G.max().round(1),'puncak',abs(z).max().round(0))
r=[];a0=None
for i,c in enumerate(akt):
    if not c and a0 is None:a0=i
    if c and a0 is not None:
        if i-a0>=14:r.append((a0/100,i/100))
        a0=None
print('jeda',r)
q=sosfiltfilt(butter(4,[250,3500],'band',fs=R,output='sos'),z);E=20*np.log10(np.sqrt(((q[:len(q)//1600*1600].reshape(-1,1600)/32768)**2).mean(1))+1e-6);p=np.percentile(E[E>-40],85);m=np.clip((E-p+16)/20,0,1);m=np.convolve(m,[.2,.6,.2],'same');json.dump([round(float(a),2) for a in m],open('mulut.json','w'));print(len(m),m[102:4990].mean().round(2),p.round(1))
