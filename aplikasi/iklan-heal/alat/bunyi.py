"""python bunyi.py <video asal> <keluar.wav>: suara asal dibersihkan + muzik lofi ciptaan sendiri + kesan bunyi."""
import sys,subprocess,numpy as np
SR=48000;T=31.2;n=int(SR*T);rng=np.random.default_rng(11)
raw=subprocess.run(["ffmpeg","-v","error","-ss","0.30","-i",sys.argv[1],"-vn","-af","highpass=f=85,afftdn=nr=10:nf=-48,equalizer=f=260:t=q:w=1:g=-2,equalizer=f=3400:t=q:w=1:g=2.5,deesser=i=0.25,acompressor=threshold=-22dB:ratio=3:attack=8:release=140:makeup=2,loudnorm=I=-15:TP=-2:LRA=7","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout
v=np.zeros(n);x=np.frombuffer(raw,np.float32);x=x[:int(26.75*SR)].copy();x[-2400:]*=np.linspace(1,0,2400);v[:len(x)]=x
L=np.zeros(n+SR*4);R=L.copy()
def tam(s,t,g=1,p=0):
    i=int(t*SR);j=min(len(L),i+len(s));L[i:j]+=s[:j-i]*g*np.cos((p+1)*np.pi/4)*1.414;R[i:j]+=s[:j-i]*g*np.sin((p+1)*np.pi/4)*1.414
tt=lambda d:np.arange(int(d*SR))/SR
def rhodes(f,d):
    t=tt(d+.6);e=np.minimum(t/.006,1)*np.exp(-t*1.5)*np.minimum(1,np.maximum(0,(d+.6-t)/.5));return e*(np.sin(2*np.pi*f*t+1.1*np.exp(-t*4)*np.sin(2*np.pi*f*t))+.25*np.exp(-t*7)*np.sin(2*np.pi*f*4*t))
def bass(f,d):
    t=tt(d);return np.minimum(t/.01,1)*np.exp(-t*1.8)*np.minimum(1,(d-t)/.04)*(np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t))
def kick():
    t=tt(.3);return np.sin(2*np.pi*(48*t+5.5*(1-np.exp(-t*26))))*np.exp(-t*13)
def lulus(s,a,b):
    S=np.fft.rfft(s);f=np.fft.rfftfreq(len(s),1/SR);return np.fft.irfft(S*((f>a)&(f<b)),len(s))
sn=lulus(rng.standard_normal(int(.22*SR)),900,6500)*np.exp(-tt(.22)*24);hh=lulus(rng.standard_normal(int(.07*SR)),6500,14000)*np.exp(-tt(.07)*70)
B=60/92;m=lambda k:440*2**((k-69)/12)
AK=[([53,57,60,64],41),([52,55,59,62],40),([50,53,57,60],38),([48,52,55,59],36)] # Fmaj7 Em7 Dm7 Cmaj7
MEL=[72,76,79,76,74,71,74,67,69,72,77,76,76,74,72,67];b=0
while b*B<T+.1:
    t=b*B;bar=b//4;k,bs=AK[bar%4]
    if b%4==0:
        for i,q in enumerate(k):tam(rhodes(m(q),B*2.3),t+i*.012,.085,(-.4,-.1,.2,.45)[i])
        tam(bass(m(bs),B*1.4),t,.2)
    if b%4==2:
        for i,q in enumerate(k[1:]):tam(rhodes(m(q),B*1.2),t+B*.5+i*.01,.06,(-.3,.1,.4)[i])
        tam(bass(m(bs+7 if bar%2 else bs+12),B*.8),t+B*.5,.13)
    if t>2.0:
        if b%4 in(0,2):tam(kick(),t,.34)
        if b%4==2:tam(kick(),t-B*.5+.02,.16)
        if b%2==1:tam(sn,t,.2,.05)
        for h in(0,.56):tam(hh,t+h*B,.1 if h else .07,.35)
    if bar%2:tam(rhodes(m(MEL[b%16]),B*.9),t+B*.5*(b%2),.05,.3)
    b+=1
mz=np.stack([L[:n],R[:n]])
# muzik mengecil bila ada suara, naik di kad akhir
e=np.sqrt(np.convolve(v**2,np.ones(9600)/9600,'same'));e=np.convolve((e>.012).astype(float),np.hanning(14400)/np.hanning(14400).sum(),'same');g=.95-.62*np.clip(e*1.3,0,1)
g=g*(1+.6*np.clip((np.arange(n)/SR-26.5)/.8,0,1))
mz=mz*g*np.minimum(1,np.arange(n)/(.15*SR))*np.minimum(1,(n-np.arange(n))/(1.1*SR))
L=np.zeros(n+SR*4);R=L.copy()
def whoosh(d=.42):
    t=tt(d);return lulus(rng.standard_normal(len(t)),500,5200)*np.sin(np.pi*t/d)**2.4
def pop(f=520):
    t=tt(.12);return np.sin(2*np.pi*(f*t+40*t*t*18))*np.exp(-t*38)
def loceng(f):
    t=tt(1.3);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6))*np.exp(-t*4.2)
for t in(2.05,23.4):tam(whoosh(.55),t,.10)
for t in(4.9,6.9,8.9,11.35,14.1,17.25,18.65,20.65,22.7):tam(whoosh(.32),t-.04,.045)
for t in(.15,2.3,4.05,7.0,9.0,11.5,14.2,17.35,18.8):tam(pop(),t,.10)
tam(whoosh(.9),26.25,.16);tam(loceng(1046.5),23.97,.07);tam(loceng(1568),24.05,.05)
for i in range(4):tam(pop(560+70*i),27.25+.16*i,.13)
for i,f in enumerate((1046.5,1318.5,1568)):tam(loceng(f),28.05+.07*i,.06,(-.3,0,.3)[i])
o=mz*.9+np.stack([L[:n],R[:n]])+v*.92
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-af","alimiter=limit=0.84:level=0,volume=0dB",sys.argv[2]],input=o.T.astype(np.float32).tobytes(),check=True)
