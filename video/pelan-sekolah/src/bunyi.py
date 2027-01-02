"""python bunyi.py <narator.wav> <masa.json> <keluar.wav>: muzik latar ciptaan sendiri (piano elektrik + pad), kesan bunyi, suara di hadapan."""
import sys,json,subprocess,numpy as np,soundfile as sf
SR=48000;v,_=sf.read(sys.argv[1]);J=json.load(open(sys.argv[2]));T=J["tempoh"];n=int(T*SR);v=np.pad(v,(0,max(0,n-len(v))))[:n];rng=np.random.default_rng(5)
L=np.zeros(n+SR*6);R=L.copy();tt=lambda d:np.arange(int(d*SR))/SR;m=lambda k:440*2**((k-69)/12)
def tam(s,t,g,p=0):
    i=max(0,int(t*SR));j=min(len(L),i+len(s));L[i:j]+=s[:j-i]*g*np.cos((p+1)*np.pi/4)*1.414;R[i:j]+=s[:j-i]*g*np.sin((p+1)*np.pi/4)*1.414
def ep(f,d):t=tt(d+.8);return np.minimum(t/.005,1)*np.exp(-t*1.6)*np.minimum(1,(d+.8-t)/.6)*(np.sin(2*np.pi*f*t+.9*np.exp(-t*5)*np.sin(2*np.pi*f*t))+.18*np.exp(-t*8)*np.sin(8*np.pi*f*t))
def pad(f,d):t=tt(d+1.4);e=np.minimum(t/1.1,1)*np.minimum(1,(d+1.4-t)/1.4);return e*sum(np.sin(2*np.pi*f*q*t+k)*a for k,(q,a) in enumerate(((1,.5),(1.004,.35),(.997,.35),(2,.1))))
def bs(f,d):t=tt(d);return np.minimum(t/.015,1)*np.exp(-t*1.1)*np.minimum(1,(d-t)/.08)*(np.sin(2*np.pi*f*t)+.2*np.sin(4*np.pi*f*t))
def lulus(s,a,b):S=np.fft.rfft(s);f=np.fft.rfftfreq(len(s),1/SR);return np.fft.irfft(S*((f>a)&(f<b)),len(s))
AK=[([62,66,69],38),([61,64,69],33),([62,66,71],35),([62,67,71],31),([62,66,69],38),([64,67,71],40),([62,67,71],31),([61,64,69],33)]
POLA=[0,2,1,2,0,2,1,2];B=60/84;b=0;cq=lulus(rng.standard_normal(int(.06*SR)),7000,14000)*np.exp(-tt(.06)*80)
while b*4*B<T-1:
    t=b*4*B;k,g=AK[b%8]
    for i,q in enumerate(k):tam(pad(m(q-12),4*B),t,.035,(-.5,0,.5)[i])
    tam(bs(m(g),3.6*B),t,.13)
    for i,q in enumerate(POLA):
        if b>0:tam(ep(m(k[q]+(12 if i%4==3 else 0)),B*.6),t+i*B/2+rng.uniform(0,.008),.045 if i%2 else .06,(-.35,.1,.4)[q])
    if b>2:
        for i in range(8):tam(cq,t+i*B/2,.03 if i%2 else .016,.3)
    b+=1
mz=np.stack([L[:n],R[:n]]);e=np.sqrt(np.convolve(v**2,np.ones(4800)/4800,'same'));x=np.arange(0,n,480);h=np.hanning(70);e=np.interp(np.arange(n),x,np.convolve((e[x]>.01).astype(float),h/h.sum(),'same'))
t=np.arange(n)/SR;mz*=(1-.58*np.clip(e*1.2,0,1))*np.minimum(1,t/1.2)*np.clip((T-t)/2.6,0,1);L=np.zeros(n+SR*6);R=L.copy()
wh=lambda d:lulus(rng.standard_normal(int(d*SR)),350,3800)*np.sin(np.pi*tt(d)/d)**2.2
def loceng(f):t=tt(1.5);return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6))*np.exp(-t*3.8)*np.minimum(1,t/.003)
def pop(f):t=tt(.16);return np.sin(2*np.pi*(f*t+700*t*t))*np.exp(-t*30)*np.minimum(1,t/.002)
a=J["L"];n0=a[1]["a"]+1
for i in range(12):tam(pop(300+35*i),n0+.1+.2*i,.06,(-.5,.5,0)[i%3])
tam(wh(1.6),n0-1.2,.05)
for i,l in enumerate(a[3:]):
    p=a[i+2]
    if l["f"]!=p["f"]:tam(wh(1.3),l["a"]-1.0,.045,(-.3,.3)[i%2])
    if i<len(a)-5:tam(loceng(1174.7),l["a"]-.16,.016);tam(loceng(1760),l["a"]-.08,.012)
for i,f in enumerate((587.3,740,880,1174.7)):tam(loceng(f),a[-1]["z"]+.35+.12*i,.05,(-.4,-.1,.1,.4)[i])
o=mz*.62+np.stack([L[:n],R[:n]])+v*.95
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-af","loudnorm=I=-14.5:TP=-1.5:LRA=8:linear=false,aresample=48000",sys.argv[3]],input=o.T.astype(np.float32).tobytes(),check=True)
print("nisbah suara:muzik dB",round(20*np.log10(np.sqrt((v[e>.9]**2).mean())/np.sqrt((mz[:,e>.9]**2*.62**2).mean())),1))
