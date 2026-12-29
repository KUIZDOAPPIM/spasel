# Perpustakaan kesan bunyi siri Chill Ramadan (semua disintesis). Dalam epNN-src/kesan.py: from kesan_asas import * ; add(m(5,'ketupat'),pop(),.05) ; tulis()
import numpy as np,json,os,re,sys
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
KT=json.load(open('kata.json'));SKR=json.load(open('skrip.json'));D=KT['tamat'];AK=KT['akhir']+.38
S=48000;y=np.zeros(S*D);r=np.random.default_rng(int(SKR.get('no',1)))
_n=lambda q:re.sub(r'[^0-9a-z]','',q.lower())
def _k(i,j):
    w=KT['L'][i]
    if isinstance(j,str):
        q,_,n=j.partition('#');return [e for e in w if _n(e[2])==_n(q)][int(n or 1)-1]
    return w[j]
m=lambda i,j=0:_k(i,j)[0]
me=lambda i,j=-1:_k(i,j)[1]
def add(t,x,g):
    i=int(max(0,t)*S);y[i:i+len(x)]+=g*x[:len(y)-i]
bp=lambda a,b,x:sosfilt(butter(2,[a,b],'band',fs=S,output='sos'),x)
def pop(f=520,d=.11):
    q=np.arange(int(d*S))/S;return np.sin(2*np.pi*(f*q+f*3.2*q*q))*np.exp(-q*38)*np.clip(q/.003,0,1)
def tup():
    q=np.arange(int(.20*S))/S;return np.sin(2*np.pi*(150*q-160*q*q))*np.exp(-q*24)+.25*bp(300,1400,r.standard_normal(len(q)))*np.exp(-q*70)
def ting(f):
    q=np.arange(int(1.3*S))/S;return sum(a*np.sin(2*np.pi*f*h*q)*np.exp(-q*(4+3*h)) for h,a in((1,1),(2.76,.3),(5.4,.12)))*np.clip(q/.002,0,1)
def meong():
    n=int(.62*S);q=np.arange(n)/n;f=np.interp(q,[0,.25,.6,1],[560,860,760,480]);w=2*np.pi*np.cumsum(f)/S;x=sum(a*np.sin(h*w) for h,a in((1,1),(2,.55),(3,.35),(4,.15)))
    return x*np.sin(np.pi*q)**.8*(.8+.2*np.sin(2*np.pi*q*9))
def boing():
    n=int(.5*S);q=np.arange(n)/S;return np.sin(2*np.pi*np.cumsum(210+90*np.sin(2*np.pi*9*q)*np.exp(-q*5))/S)*np.exp(-q*7)*np.clip(q/.004,0,1)
def klink(f):
    q=np.arange(int(.7*S))/S;return sum(a*np.sin(2*np.pi*f*h*q)*np.exp(-q*(9+5*h)) for h,a in((1,1),(1.58,.6),(2.41,.45),(3.3,.2)))*np.clip(q/.001,0,1)+.3*bp(2500,7000,r.standard_normal(len(q)))*np.exp(-q*140)
def dering():
    n=int(.42*S);q=np.arange(n)/S;f=np.where((q*16).astype(int)%2,1175,988);return np.sin(2*np.pi*np.cumsum(f)/S)*np.sin(np.pi*q/.42)**.35
def desis(d):
    n=int(d*S);q=np.arange(n)/S;x=.5*bp(3000,9000,r.standard_normal(n))
    for _ in range(int(d*26)):
        k=r.integers(0,n-2400);z=np.arange(2400)/S;x[k:k+2400]+=r.uniform(.2,1)*np.sin(2*np.pi*r.uniform(300,900)*z)*np.exp(-z*140)
    return x*np.clip(q/.8,0,1)*np.clip((d-q)/1.0,0,1)
def tik(f=2100):
    q=np.arange(int(.06*S))/S;return (np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*1.7*q))*np.exp(-q*90)
def koyak():
    n=int(.55*S);q=np.arange(n)/S;return bp(1500,8000,r.standard_normal(n))*(.35+.65*(r.random(n//240+1).repeat(240)[:n]>.45))*np.sin(np.pi*q/.55)**.6
def luncur(d,a,b):
    n=int(d*S);q=np.arange(n)/n;return np.sin(2*np.pi*np.cumsum(np.interp(q,[0,1],[a,b]))/S)*np.sin(np.pi*q)**.7
def tiup(d):
    n=int(d*S);q=np.arange(n)/n;return bp(500,3800,r.standard_normal(n))*np.sin(np.pi*q**.6)**1.2
def bersin():
    n=int(.42*S);a=tiup(.42)*.45;m=int(.5*S);q=np.arange(m)/S;f=np.interp(q,[0,.08,.5],[430,620,240]);b=bp(900,7000,r.standard_normal(m))*np.exp(-q*11)*1.1+.55*np.sin(2*np.pi*np.cumsum(f)/S)*np.exp(-q*8);return np.r_[a,b*np.clip(q/.004,0,1)]
def titik(f=900):
    q=np.arange(int(.5*S))/S;return np.sin(2*np.pi*(f*q+f*2.6*q*q*np.exp(-q*3)))*np.exp(-q*15)*np.clip(q/.002,0,1)
def tap(d,v=1):
    for q in d:add(q,tup(),v)
def sendawa(d=.6,f=95):
    n=int(d*S);q=np.arange(n)/S;w=np.cumsum(np.interp(q/d,[0,.25,1],[f*.9,f*1.25,f*.7])*(1+.10*np.sin(2*np.pi*23*q)))/S
    return (2*(w%1)-1+.4*bp(200,900,r.standard_normal(n)))*np.sin(np.pi*q/d)**.6*(.7+.3*np.sin(2*np.pi*23*q))
def kruk(d=.75):
    n=int(d*S);q=np.arange(n)/S;f=75+30*np.sin(2*np.pi*3.1*q)+18*np.sin(2*np.pi*7.7*q);return bp(60,700,np.sign(np.sin(2*np.pi*np.cumsum(f)/S))*(.5+.5*np.sin(2*np.pi*13*q)))*np.sin(np.pi*q/d)
def syiling(t,g):
    add(t,klink(2300),g);add(t+.09,klink(3100),g*.8)
def tutup():return klink(410)[:int(.5*S)]+.5*np.r_[tup(),np.zeros(int(.3*S))]
def sapu(d=.42):
    n=int(d*S);q=np.arange(n)/n;return bp(1200,6000,r.standard_normal(n))*np.sin(np.pi*q**.7)**1.4
def cengkerik(d):
    n=int(d*S);q=np.arange(n)/S;return np.sin(2*np.pi*4300*q)*(np.sin(2*np.pi*31*q)>.2)*((q%1.35)<.42)*np.clip(q/.6,0,1)*np.clip((d-q)/.6,0,1)
def kriuk(d=.75,f=330):
    # kayu berkeriut: geseran lekat-lepas, nada naik turun
    n=int(d*S);q=np.arange(n)/S;w=np.cumsum(np.interp(q/d,[0,.3,.65,1],[f*.62,f*1.25,f*1.05,f*.80]))/S;b=np.cumsum(np.interp(q/d,[0,.4,1],[26,58,34]))/S
    return (np.sin(2*np.pi*w)+.6*np.sin(4*np.pi*w)+.4*np.sin(6.1*np.pi*w)+.25*bp(900,3500,r.standard_normal(n)))*(.25+.75*np.exp(-6*(b%1)))*np.sin(np.pi*q/d)**.5
def dengkur(d=1.0,k=1):
    n=int(d*S);q=np.arange(n)/S;f=np.interp(q/d,[0,.5,1],[34,46,30]);p=np.exp(-7*(np.cumsum(f)/S%1));return (bp(110,900,r.standard_normal(n))*2.2*p+.5*np.sin(2*np.pi*np.cumsum(f*3)/S)*p)*np.sin(np.pi*q/d)**.8*k
def krak():
    n=int(.35*S);q=np.arange(n)/S;x=bp(500,6000,r.standard_normal(n))*np.exp(-q*32)
    for w in(.05,.09,.16):x[int(w*S):]+=.6*bp(700,5000,r.standard_normal(n))[:n-int(w*S)]*np.exp(-q[:n-int(w*S)]*50)
    return x+.8*np.sin(2*np.pi*95*q)*np.exp(-q*18)
def seret(d):
    n=int(d*S);q=np.arange(n)/n;return (bp(180,1400,r.standard_normal(n))+.5*kriuk(d,210))*np.sin(np.pi*q)**.6
def air(d):
    n=int(d*S);q=np.arange(n)/S;x=.35*bp(700,5000,r.standard_normal(n))
    for _ in range(int(d*22)):
        k=r.integers(0,n-3600);z=np.arange(3600)/S;x[k:k+3600]+=r.uniform(.2,.8)*np.sin(2*np.pi*(r.uniform(420,980)*z+2600*z*z))*np.exp(-z*70)
    return x*np.clip(q/.2,0,1)*np.clip((d-q)/.3,0,1)
def detik(a,b,g,lang=1.0):
    for i,q in enumerate(np.arange(a,b,lang)):add(q,tik(1500 if i%2 else 1850),g)
# jejak ketupat: dua bunyi kayu lembut melompat
def ketu(q,g=.05,n=2):
    for i in range(n):add(q+i*.13,pop(430+170*i,.09),g)
def lagu(t,F,g=.024,d=.13):
    for i,f in enumerate(F):add(t+i*d,ting(f),g)
def pesan(q):lagu(q,(659,988),.026)
def langkah(a,b,d=.5,g=.035):tap(np.arange(a,b,d),g)
def debar(a,b,d=.8,g=.16):
    for q in np.arange(a,b,d):
        for w,k in((0,1),(.17,.7)):add(q+w,tup(),g*k)
def notif(q,g=.04):
    for i,f in enumerate((1047,1397)):add(q+i*.09,ting(f)[:int(.5*S)],g)
def ngiau(q,g=.05):add(q,meong(),g)
def tulis():
    for i,b in enumerate(SKR['baris']):
        if b.get('r'):pesan(m(i)+.1)
    lagu(AK+.6,(784,988,1175,1568),.026)
    print('puncak',round(float(np.abs(y).max()),3));wavfile.write('frames/kesan.wav',S,(np.clip(y,-1,1)*32767).astype(np.int16))
