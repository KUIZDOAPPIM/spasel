"""python bunyi.py <video asal> <keluar.wav>: suara asal + gitar petik dan piano ciptaan sendiri."""
import sys,subprocess,numpy as np
SR=48000;T=48.2;n=int(SR*T);rng=np.random.default_rng(5)
raw=subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-vn","-af","highpass=f=85,afftdn=nr=10:nf=-48,equalizer=f=260:t=q:w=1:g=-2,equalizer=f=3400:t=q:w=1:g=2,deesser=i=0.25,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=160:makeup=2,loudnorm=I=-15:TP=-2:LRA=7","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout
x=np.frombuffer(raw,np.float32);v=np.zeros(n)
for a,z,o in((.25,11.74,1.5),(11.76,33.4,7.4)):
    s=x[int(a*SR):int(z*SR)].copy();f=720;s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f);i=int((a+o)*SR);v[i:i+len(s)]+=s
L=np.zeros(n+SR*6);R=L.copy();RL=L.copy();RR=L.copy()
def tam(s,t,g,p=0,rv=.35):
    i=max(0,int(t*SR));j=min(len(L),i+len(s));l=np.cos((p+1)*np.pi/4)*1.414*g;r=np.sin((p+1)*np.pi/4)*1.414*g
    L[i:j]+=s[:j-i]*l;R[i:j]+=s[:j-i]*r;RL[i:j]+=s[:j-i]*l*rv;RR[i:j]+=s[:j-i]*r*rv
m=lambda k:440*2**((k-69)/12);C={}
def gitar(k,d=2.6): # Karplus-Strong, petikan lembut
    if k in C:return C[k]
    N=int(d*SR);per=SR/m(k);P=int(per);fr=per-P;b=rng.standard_normal(P);b=np.convolve(np.r_[b,b,b],np.hanning(15)/np.hanning(15).sum(),'same')[P:2*P];b-=b.mean();y=np.zeros(N);y[:P]=b
    # blok demi blok supaya laju
    for i in range(P+1,N,P-1):
        e=min(N,i+P-1);a=y[i-P:e-P];c=y[i-P-1:e-P-1];y[i:e]=.9965*((1-.5-fr*.4)*a+(.5+fr*.4)*c)
    y*=np.minimum(1,(N-np.arange(N))/(.3*SR));y/=np.abs(y).max();C[k]=y;return y
def piano(k,d=3.5):
    t=np.arange(int(d*SR))/SR;f=m(k);y=sum(a*np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*np.exp(-t*(1.1+.6*h)) for h,a in((1,1),(2,.42),(3,.18),(4,.08)));return y*np.minimum(t/.006,1)*np.minimum(1,(d-t)/.4)
def tali(ks,d):
    t=np.arange(int(d*SR))/SR;y=sum(np.sin(2*np.pi*m(k)*q*t+.5*np.sin(2*np.pi*5*t+k))/h for k in ks for q,h in((1,1),(1.003,1),(2,3.4)));return y*np.sin(np.pi*np.minimum(t/d,1))**.8/len(ks)
B=60/76;bar=4*B
# G  D/F#  Em7  Cadd9 : bas + petikan
AK=[(43,[55,59,62,67]),(42,[57,62,66,69]),(40,[55,59,62,67]),(48,[55,62,64,67])]
POLA=[0,2,1,3,2,1,3,2];MEL=[[74,71],[69,74],[71,67],[67,64]]
t0=.15;i=0
while t0+i*bar<T-1.5:
    b=t0+i*bar;bs,ks=AK[i%4];sepi=14.2<b<18.6;besar=b>=18.6
    if b>T-5.5:break
    tam(gitar(bs),b,.30,-.1)
    if not sepi:
        for j,q in enumerate(POLA):
            if j==0 or (j%2 and i<1 and j>5):continue
            tam(gitar(ks[q]),b+j*B/2+rng.normal(0,.006),.17+.03*(j%4==0),.35 if j%2 else -.3)
        tam(gitar(bs+12 if bs<46 else bs),b+2*B,.17,-.1)
    else:
        for j,q in((2,2),(5,3)):tam(gitar(ks[q]),b+j*B/2,.13,.2)
    if besar or sepi:
        for j,q in enumerate(MEL[i%4]):tam(piano(q+(12 if besar and i%8>3 else 0)),b+j*2*B,.10 if besar else .075,.25,.6)
    if besar:tam(tali([bs+12,ks[1],ks[2]],bar*1.25),b-.2,.055,0,.5)
    i+=1
e=t0+i*bar # akor penutup
for j,q in enumerate((43,50,55,59,62,67)):tam(gitar(q),e+j*.055,.24,-.3+.12*j)
for q in(67,71,74):tam(piano(q,4.5),e+.35,.07,.2,.6)
tam(tali([55,59,62],min(5,T-e+.5)),e-.3,.06,0,.5)
# gema bilik
N=int(1.8*SR);tt=np.arange(N)/SR
def gema(s):
    ir=rng.standard_normal(N)*np.exp(-tt*3.6);ir=np.convolve(ir,np.ones(9)/9,'same');ir/=np.sqrt((ir**2).sum());z=1<<int(np.ceil(np.log2(len(s)+N)));return np.fft.irfft(np.fft.rfft(s,z)*np.fft.rfft(ir,z),z)[:len(s)]
mz=np.stack([L+gema(RL)*.8,R+gema(RR)*.8])[:,:n]
en=np.sqrt(np.convolve(v**2,np.ones(9600)/9600,'same'));h=np.hanning(24000);en=np.convolve((en>.012).astype(float),h/h.sum(),'same');g=1.0-.58*np.clip(en*1.2,0,1)
mz*=g*np.minimum(1,np.arange(n)/(.1*SR))*np.minimum(1,(n-np.arange(n))/(1.3*SR))
mz*=.15/np.sqrt((mz[:,int(41.5*SR):int(45*SR)]**2).mean())
# bunyi kertas halus
K=np.zeros(n)
def kertas(t,d,a):
    w=rng.standard_normal(int(d*SR));S=np.fft.rfft(w);f=np.fft.rfftfreq(len(w),1/SR);w=np.fft.irfft(S*((f>900)&(f<6500)),len(w));w*=np.sin(np.pi*np.arange(len(w))/len(w))**2*(.6+.4*np.sin(2*np.pi*11*np.arange(len(w))/SR));i=int(t*SR);K[i:i+len(w)]+=w*a
for t,d,a in((4.85,.8,.05),(6.9,1.0,.05),(10.7,.7,.05),(15.4,1.6,.08),(40.8,1.2,.06)):kertas(t,d,a)
o=mz+K+v*.95
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-af","volume=-1.1dB,alimiter=limit=0.84:level=0",sys.argv[2]],input=o.T.astype(np.float32).tobytes(),check=True)
mm=mz.mean(0);print("muzik/suara dB:",[(round(20*np.log10(np.sqrt((mm[i*2*SR:(i*2+2)*SR]**2).mean())+1e-6)),round(20*np.log10(np.sqrt((v[i*2*SR:(i*2+2)*SR]**2).mean())+1e-6))) for i in range(24)])
