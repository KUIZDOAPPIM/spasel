"""Runut bunyi asli (disintesis) + kesan bunyi + suara latar. Hasil: campuran.wav dan ../sejarah-panching-selatan.srt"""
import os, wave, numpy as np
from scipy.signal import butter, sosfilt
from scipy.ndimage import maximum_filter1d, uniform_filter1d
import suara
from jana_suara import LINES
HERE=os.path.dirname(os.path.abspath(__file__)); SR=44100; DUR=120.0; N=int(SR*DUR); T=np.arange(N)/SR
rng=np.random.default_rng(1969)
MULA={'01':2.4,'02':11.6,'03':20.6,'04':33.4,'05':41.9,'06':48.7,'07':60.3,'08':71.2,'09':78.4,'10':90.1,'11':97.3,'12':105.7,'13':113.8}
f0=lambda m:440*2**((m-69)/12)
def flt(x,k,a,b=None,o=2): return sosfilt(butter(o,[a,b] if b else a,k,fs=SR,output='sos'),x)
def put(buf,s,t,g=1.0):
    i=int(t*SR)
    if i<0: s=s[-i:]; i=0
    j=min(N,i+len(s))
    if j>i: buf[i:j]+=s[:j-i]*g
def env(pts): return np.interp(T,[p[0] for p in pts],[p[1] for p in pts])
# ---- alat muzik ----
def petik(m,d=2.2,v=1.):   # petikan ala gambus (Karplus-Strong)
    f=f0(m);p=int(SR/f);n=int(SR*d);y=np.zeros(n);b=flt(rng.uniform(-1,1,p),'low',5200);y[:p]=b
    for k in range(p,n,p-1):
        e=min(n,k+p-1);seg=y[k-p:k-p+(e-k)];s2=y[k-p+1:k-p+1+(e-k)];y[k:e]=.4975*(seg+s2)
    return y*v*np.minimum(1,(n-np.arange(n))/(SR*.2))
def tali(ms,d,v):
    n=int(SR*d);t=np.arange(n)/SR;s=np.zeros(n)
    for m in ms:
        for dt in(-.06,.05):
            f=f0(m+dt);ph=2*np.pi*f*t+.25*np.sin(2*np.pi*4.7*t+m)
            s+=sum(np.sin(h*ph)/h**1.55 for h in range(1,7))
    return s*v*np.minimum(1,t/1.1)*np.minimum(1,(d-t)/1.2)
def seruling(m,d,v):
    n=int(SR*d);t=np.arange(n)/SR;vib=.18*np.clip((t-.3)/.4,0,1)*np.sin(2*np.pi*5.1*t);f=f0(m)*2**((vib-.5*np.exp(-t*22))/12);ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph)+.22*np.sin(2*ph)+.08*np.sin(3*ph)+.05*flt(rng.normal(0,1,n),'band',1500,5000);return s*v*np.minimum(1,t/.09)*np.minimum(1,(d-t)/.18)
def dung(v):
    n=int(SR*.5);t=np.arange(n)/SR;return(np.sin(2*np.pi*np.cumsum(72+70*np.exp(-t*34))/SR)*np.exp(-t*8)+.12*flt(rng.normal(0,1,n),'band',300,1500)*np.exp(-t*45))*v
def tak(v):
    n=int(SR*.2);t=np.arange(n)/SR;return(flt(rng.normal(0,1,n),'band',1300,5200)*np.exp(-t*38)+.35*np.sin(2*np.pi*430*t)*np.exp(-t*45))*v
def bass(m,d,v):
    n=int(SR*d);t=np.arange(n)/SR;return(np.sin(2*np.pi*f0(m)*t)+.25*np.sin(4*np.pi*f0(m)*t))*np.minimum(1,t/.02)*np.exp(-t*.9)*np.minimum(1,(d-t)/.1)*v
def muzik():
    pad=np.zeros(N);pk=np.zeros(N);fl=np.zeros(N);dr=np.zeros(N);bs=np.zeros(N);B=.75;BAR=3.
    D=([50,57,62,66],38);A=([49,57,61,64],45);Bm=([47,54,62,66],35);G=([43,55,59,62],43);Em=([52,55,59,64],40);Fm=([49,54,57,61],42)
    seq=[D,A,Bm,G]*3+[D,G]+[Bm,G]+[Bm,G,Em,A]+[D,A,G,A,Bm,G]+[D,Fm,G,A]+[D,A,Bm,G,Em]+[D,A,Bm,G,D]
    sc=[62,64,66,69,71,74,76,78]
    for b in range(40):
        t=b*BAR;ch,r=seq[b];calm=14<=b<20;full=30<=b<39;big=6<=b<14 or full
        put(pad,tali(ch,BAR+1.3,.05 if calm else .045),t-.1)
        if full or 7<=b<13:put(pad,tali([ch[1]+12,ch[3]+12],BAR+1.2,.026),t-.1)
        if not calm:put(bs,bass(r,BAR*.95,.55 if big else .38),t)
        up=[ch[0]+12,ch[1]+12,ch[2]+12,ch[3]+12]
        if not calm or b%2==0:
            pat=[0,2,1,3,2,3,1,2]if b%2==0 else[1,3,2,0,3,2,1,3]
            for e,q in enumerate(pat):
                if calm and e%2:continue
                put(pk,petik(up[q],2.,.34 if e%4==0 else .24),t+e*B/2+rng.uniform(0,.008))
        if big or 20<=b<30:
            v=.75 if big else .42
            for q,k in[(0,'d'),(.75,'t'),(1.5,'d'),(2,'t'),(2.5,'d'),(3,'t'),(3.5,'t')]:put(dr,dung(v)if k=='d'else tak(v*.6),t+q*B)
    # melodi seruling
    for t,m,d in[(6,74,1.4),(7.5,71,.7),(8.25,69,2),(16.5,69,.7),(17.25,71,.7),(18,74,2.6),(27,78,1.4),(28.5,76,.7),(29.25,74,1.4),(30.75,71,.7),(31.5,74,2),(39,74,1.4),(40.4,76,1.2),(47,66,1.3),(54,71,1.4),(59,69,1.2),(70,74,1),(77,71,1.),(89,69,.8),(96,78,1.2),(104.3,74,1.2),(112.4,76,1),(116.7,78,.9),(117.6,74,2.2)]:put(fl,seruling(m,d,.17),t)
    put(pad,tali([50,57,62,66,74],5,.05),116)
    dry=pad+pk*.8+fl+bs*.5+flt(dr,'low',7000)*.62
    # gema ringkas
    ir=rng.normal(0,1,int(SR*2.2))*np.exp(-np.arange(int(SR*2.2))/SR*2.8);ir=flt(ir,'low',4200);n=len(ir)+N;F=1<<int(np.ceil(np.log2(n)));wet=np.fft.irfft(np.fft.rfft(pk*.5+fl+pad*.5+dr*.12,F)*np.fft.rfft(ir,F),F)[:N];return dry+wet/np.abs(wet).max()*.35
def kesan():
    x=rng.normal(0,1,N);s=np.zeros(N)
    wind=flt(x,'band',180,700)*(.6+.4*np.sin(T*.7))
    s+=wind*env([(0,.0),(1,.22),(10,.3),(18,.34),(24,.12),(31,.4),(36,.2),(41,.12),(48,.05),(108,.05),(114,.16),(120,0)])
    mot=sum(np.sin(2*np.pi*f*T+1.5*np.sin(T*1.3+k))for k,f in enumerate((172,176,344,349)))
    s+=flt(mot,'low',900)*env([(0,.0),(1,.02),(38,.02),(42,0)])
    air=flt(rng.normal(0,1,N),'band',250,6500)+1.3*flt(rng.normal(0,1,N),'low',260);s+=air*env([(17.5,0),(21,.1),(25,.36),(28,.42),(29.5,.2),(32,0)])
    # burung hutan & serangga
    ins=flt(rng.normal(0,1,N),'band',5200,6800)*(.55+.45*np.sin(2*np.pi*11*T))*(.6+.4*np.sin(T*1.9));s+=ins*env([(30,0),(34,.03),(41,.03),(45,.09),(59,.09),(63,0),(105,0),(108,.03),(118,.02)])
    for _ in range(46):
        t=rng.choice([rng.uniform(45.5,61),rng.uniform(33,41),rng.uniform(71,78),rng.uniform(105,113)],p=[.6,.15,.1,.15]);k=rng.integers(2,6);b=rng.uniform(1900,3600);g=rng.uniform(.02,.06)
        for i in range(k):
            n=int(SR*rng.uniform(.06,.14));q=np.arange(n)/n;put(s,np.sin(2*np.pi*np.cumsum(b*(1+.25*np.sin(np.pi*q*rng.uniform(.6,1.6))))/SR)*np.sin(np.pi*q)**2,t+i*.16,g)
    # putaran masa
    n=int(SR*5.4);q=np.arange(n)/n;w=np.zeros(n);z=rng.normal(0,1,n)
    for i in range(24):a,b=i*n//24,(i+1)*n//24;c=300*2**(4*np.sin(np.pi*i/24));w[a:b]=flt(z,'band',c,c*1.8)[a:b]
    put(s,w*np.sin(np.pi*q)**1.4*(.6+.4*np.sin(2*np.pi*q*q*40)),41.8,.34)
    # jentolak
    r=flt(np.sign(np.sin(2*np.pi*31*T+np.sin(T*2)))+.5*rng.normal(0,1,N),'low',420);s+=r*env([(60.2,0),(62.5,.085),(69,.085),(71,0)])
    # pertukangan
    def ketuk(v):
        n=int(SR*.12);t=np.arange(n)/SR;return(np.sin(2*np.pi*820*t)*np.exp(-t*60)+flt(rng.normal(0,1,n),'high',2500)*np.exp(-t*90)*.6)*v
    for a,b,k in[(65,70.5,9),(71,75.5,14),(90,96.2,30)]:
        for t in np.sort(rng.uniform(a,b,k)):put(s,ketuk(rng.uniform(.07,.16)),t);put(s,ketuk(.06),t+.24)
    # loceng sekolah
    n=int(SR*1.6);t=np.arange(n)/SR;bell=sum(np.sin(2*np.pi*f*t)*np.exp(-t*d)*a for f,d,a in[(1180,2.6,1),(2410,3.6,.6),(3320,5,.4),(4705,7,.25)])
    for t0 in(77.6,78.0,105.1,105.5):put(s,bell,t0,.075)
    # sorakan & wisel
    c=flt(rng.normal(0,1,N),'band',500,2600)*(.6+.4*np.interp(T,np.arange(0,121,.25),rng.uniform(0,1,484)[:484]));s+=c*env([(96,0),(97.3,.15),(100,.11),(103.6,.2),(105.4,0)])
    n=int(SR*.7);t=np.arange(n)/SR;put(s,np.sin(2*np.pi*2850*t+6*np.sin(2*np.pi*34*t))*np.minimum(1,(.7-t)/.1)*np.minimum(1,t/.02),96.7,.07)
    return s
def ts(t):ms=int(round(t*1000));h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000);return f'{h:02}:{m:02}:{s:02},{ms:03}'
if __name__=='__main__':
    vo=np.zeros(N);srt=[]
    ks=[l[0]for l in LINES]
    for i,(k,_,sub)in enumerate(LINES):
        x=suara.load(k);put(vo,x/np.abs(x).max()*.9,MULA[k]);e=MULA[k]+suara.dur(k);nx=MULA[ks[i+1]]if i+1<len(ks)else DUR
        assert e<nx,(k,e,nx);srt.append(f'{i+1}\n{ts(MULA[k])} --> {ts(min(e+.4,nx-.05))}\n{sub}\n')
    a=np.sqrt(np.maximum(uniform_filter1d(vo**2,int(.03*SR)),0));a=(a>.02).astype(float);a=uniform_filter1d(maximum_filter1d(a,int(.8*SR)),int(.35*SR))
    m=muzik();m/=np.abs(m).max();s=kesan();s/=np.abs(s).max()
    fade=np.clip(T/1.2,0,1)*np.clip((DUR-T)/2.2,0,1);bed=(m*.62*(1-.6*a)+s*.5*(1-.5*a))*fade
    d=int(.011*SR);L=vo*.95+bed;Rr=vo*.95+m*.62*(1-.6*a)*fade*.75+np.concatenate([np.zeros(d),bed[:-d]])*.25*0+np.concatenate([np.zeros(d),(s*.5*(1-.5*a)*fade)[:-d]])
    st=np.stack([L,Rr],1);st=np.tanh(st*1.05);st/=np.abs(st).max()/.93
    with wave.open(os.path.join(HERE,'campuran.wav'),'wb')as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes())
    open(os.path.join(HERE,'..','sejarah-panching-selatan.srt'),'w').write('\n'.join(srt));rms=lambda q:round(float(20*np.log10(np.sqrt((q**2).mean())+1e-9)),1);act=a>.8
    print('vo',rms(vo[act]),'latar semasa suara',rms(bed[act]),'latar tanpa suara',rms(bed[a<.1]))
