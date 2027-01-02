"""python bunyi.py <suara.wav> <masa.json> <keluar.wav>: muzik ceria (marimba + ukulele ciptaan sendiri), kesan bunyi ikut babak."""
import sys,json,subprocess,numpy as np,soundfile as sf
SR=48000;v,_=sf.read(sys.argv[1]);J=json.load(open(sys.argv[2]));T=J["tempoh"];n=int(T*SR);v=np.pad(v,(0,max(0,n-len(v))))[:n];rng=np.random.default_rng(9);B={b["id"]:b for b in J["babak"]};Lr=lambda b,i:B[b]["L"][i]
L=np.zeros(n+SR*4);R=L.copy();tt=lambda d:np.arange(int(d*SR))/SR;m=lambda k:440*2**((k-69)/12);lp=lambda s,a,b:(lambda S,f:np.fft.irfft(S*((f>a)&(f<b)),len(s)))(np.fft.rfft(s),np.fft.rfftfreq(len(s),1/SR))
def tam(s,t,g,p=0):
    i=max(0,int(t*SR));j=min(len(L),i+len(s))
    if j>i:L[i:j]+=s[:j-i]*g*np.cos((p+1)*np.pi/4)*1.414;R[i:j]+=s[:j-i]*g*np.sin((p+1)*np.pi/4)*1.414
def mar(f,d=.7):t=tt(d);return np.minimum(t/.002,1)*(np.sin(2*np.pi*f*t)*np.exp(-t*6)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22)+.08*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))
UK={}
def uk(k):
    if k not in UK:
        f=m(k);N=int(SR/f);b=lp(rng.standard_normal(N),0,5500);b/=np.abs(b).max();x=np.zeros(int(.9*SR));x[:N]=b
        for i in range(N,len(x),N):
            q=x[i-N:i];q=.5*(q+np.roll(q,1))*.994;x[i:i+N]=q[:len(x)-i]
        UK[k]=x*np.minimum(1,np.arange(len(x))[::-1]/2400)
    return UK[k]
def bs(f,d):t=tt(d);return np.minimum(t/.008,1)*np.exp(-t*3)*np.minimum(1,(d-t)/.04)*(np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t))
sh=lp(rng.standard_normal(int(.07*SR)),5500,14000)*np.exp(-tt(.07)*60);tp=lp(rng.standard_normal(int(.12*SR)),900,5000)*np.exp(-tt(.12)*42)
AK=[([60,64,67,72],48),([57,60,64,69],45),([60,65,69,72],41),([59,62,67,71],43)];A2=[([60,64,67,72],48),([59,64,67,71],40),([60,65,69,72],41),([59,62,67,74],43)]
M1=[72,None,76,79,None,76,74,None, 69,None,72,76,None,74,72,None, 69,None,72,77,None,76,74,None, 71,None,74,79,None,77,74,None];M2=[79,None,76,72,76,None,79,None, 76,None,74,71,74,None,76,None, 81,None,77,72,77,None,81,None, 79,77,74,None,71,None,74,None]
Q=60/112;bar=0
while bar*4*Q<T-1.2:
    t=bar*4*Q;s=(bar//8)%2;k,g=(A2 if s else AK)[bar%4];ml=(M2 if s else M1)[bar%4*8:bar%4*8+8]
    for b in(0,2):tam(bs(m(g+(7 if b and bar%2 else 0)),Q*1.6),t+b*Q,.2)
    for e in(1,3,4.0-.5+.0,2.5):
        for i,q in enumerate(k):tam(uk(q),t+e*Q+i*.011,.055,-.35)
    if bar>0:
        for i,q in enumerate(ml):
            if q:tam(mar(m(q)),t+i*Q/2,.085,.3)
    if bar>1:
        for i in range(8):tam(sh,t+i*Q/2,.07 if i%2 else .035,.45)
        for b in(1,3):tam(tp,t+b*Q,.09,-.1)
    bar+=1
mz=np.stack([L[:n],R[:n]]);e=np.sqrt(np.convolve(v**2,np.ones(4800)/4800,'same'));x=np.arange(0,n,480);h=np.hanning(50);e=np.interp(np.arange(n),x,np.convolve((e[x]>.01).astype(float),h/h.sum(),'same'));t=np.arange(n)/SR
mz*=(1-.66*np.clip(e*1.2,0,1))*np.minimum(1,t/.4)*np.clip((T-t)/2,0,1);L=np.zeros(n+SR*4);R=L.copy()
wh=lambda d:lp(rng.standard_normal(int(d*SR)),400,4500)*np.sin(np.pi*tt(d)/d)**2.2
def pop(f,d=.14):t=tt(d);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*26)*np.minimum(1,t/.002)
def boing():t=tt(.28);return np.sin(2*np.pi*(190*t+520*t*t))*np.exp(-t*11)*np.minimum(1,t/.004)
def lc(f,d=1.1):t=tt(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*7))*np.exp(-t*4.5)*np.minimum(1,t/.002)
def hon(f):t=tt(.17);return (np.sign(np.sin(2*np.pi*f*t))*.5+np.sin(2*np.pi*f*1.26*t))*np.minimum(1,t/.01)*np.minimum(1,(.17-t)/.03)
def enjin(d):t=tt(d);return lp(np.sign(np.sin(2*np.pi*(46*t+2*np.sin(3*t)))),40,420)*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.4)
def rang():t=tt(.05);return lp(rng.standard_normal(len(t)),1800,8000)*np.exp(-t*70)
def hops(a,d,k,g=.05):
    for i in range(k):tam(boing()*(1+.0*i),a+d*i/k,g,(-.4,.4)[i%2])
for i in range(3):tam(pop(420+110*i),.55+.1*i,.12)
for b,i in(("cara",0),("kelas",0)):
    for j,f in enumerate((1046.5,1318.5,1568)):tam(lc(f),Lr(b,i)["a"]-.2+.08*j,.05)
hops(Lr("cara",1)["a"]+.5,2.6,9)
for r,w in(("kereta",0),("roti",0),("basikal",0)):
    q=B[r]["L"];a=q[0]["z"]+.2;z=q[-1]["z"];tam(lc(1568),q[0]["a"]-.1,.03);hops(a,1.7,7);hops(z-1.3,1.7,7)
    for i in range(3):tam(pop(500+120*i),a+1.5+.14*i,.13)
    if r=="kereta":tam(enjin(z-1.3-a-1.5),a+1.5,.05);[tam(hon(392),q[2]["z"]+.12+.24*i,.07) for i in range(2)]
    if r=="basikal":[tam(lc(2093,.5),q[2]["z"]+.1+.11*i+(.35 if i>3 else 0),.055,.2) for i in range(8)]
    if r=="roti":[tam(rang(),q[2]["z"]+.25+.2*i,.13) for i in range(5)]
s=B["semua"]["L"];hops(s[1]["z"]-.4,1.0,5)
for i in range(9):tam(boing(),s[1]["z"]+.7+i/1.65,.07,(-.4,.4)[i%2])
def sorak(d):x=sum(lp(rng.standard_normal(int(d*SR)),f,f*1.25)*(.6+.4*np.sin(2*np.pi*rng.uniform(3,7)*tt(d)+rng.uniform(0,6))) for f in(700,1100,1700,2600));return x/np.abs(x).max()*np.sin(np.pi*tt(d)/d)**.8
def tepuk(a,d,g):
    for i in range(int(d*34)):tam(tp,a+rng.uniform(0,d),g*rng.uniform(.4,1),rng.uniform(-.7,.7))
tepuk(s[2]["a"],2.8,.07);tam(wh(1.1),B["kelas"]["a"]-.55,.12)
for i in range(7):tam(pop(460+60*i),Lr("kelas",1)["a"]+.5+.2*i,.09,(-.3,.3)[i%2])
for k in("s1","s2","s3","s4"):
    q=B[k]["L"];j=2 if k=="s3" else 1;p=q[j-1]["z"]+.15;a=p+(1.1 if k=="s3" else .35);d=3.3 if k=="s3" else 3.9;tam(lc(1568),q[0]["a"]-.1,.03)
    for i in range(3):tam(mar(m(84),.3),a+d*i/3,.16);tam(mar(m(79),.3),a+d*(i+.5)/3,.07)
    for i,f in enumerate((783.99,1046.5,1318.5,1568)):tam(lc(f),q[j]["a"]-.25+.07*i,.05,(-.3,-.1,.1,.3)[i])
    tepuk(q[j+1]["z"]-1.2,1.6,.035);tam(wh(.9),q[j]["a"]-.5,.04)
a=Lr("tutup",2)["a"];tepuk(a+.3,2.8,.06)
for i,f in enumerate((523.25,659.25,783.99,1046.5,1318.5)):tam(lc(f,1.6),a+1.5+.1*i,.05)
o=mz*.8+np.stack([L[:n],R[:n]])+v*.95
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-af","loudnorm=I=-14.5:TP=-1.5:LRA=8:linear=false,aresample=48000",sys.argv[3]],input=o.T.astype(np.float32).tobytes(),check=True);w=e>.9
print("nisbah suara:muzik dB",round(20*np.log10(np.sqrt((v[w]**2).mean())/np.sqrt((mz[:,w]**2*.64).mean())),1))
