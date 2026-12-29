# Kesan bunyi kecil Episod 20 (semua disintesis): kerusi berkeriut, dengkur, detik jam, kaki kerusi patah, pinggan, seretan kerusi, air paip, kucing, cengkerik, loceng kecil. -> frames/kesan.wav
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
S=48000;D=158;y=np.zeros(S*D);r=np.random.default_rng(20)
def add(t,x,g):
    i=int(t*S);y[i:i+len(x)]+=g*x[:len(y)-i]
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
    for m in d:add(m,tup(),v)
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
    for m in(.05,.09,.16):x[int(m*S):]+=.6*bp(700,5000,r.standard_normal(n))[:n-int(m*S)]*np.exp(-q[:n-int(m*S)]*50)
    return x+.8*np.sin(2*np.pi*95*q)*np.exp(-q*18)
def seret(d):
    n=int(d*S);q=np.arange(n)/n;return (bp(180,1400,r.standard_normal(n))+.5*kriuk(d,210))*np.sin(np.pi*q)**.6
def air(d):
    n=int(d*S);q=np.arange(n)/S;x=.35*bp(700,5000,r.standard_normal(n))
    for _ in range(int(d*22)):
        k=r.integers(0,n-3600);z=np.arange(3600)/S;x[k:k+3600]+=r.uniform(.2,.8)*np.sin(2*np.pi*(r.uniform(420,980)*z+2600*z*z))*np.exp(-z*70)
    return x*np.clip(q/.2,0,1)*np.clip((d-q)/.3,0,1)
def detik(a,b,g,lang=1.0):
    for i,m in enumerate(np.arange(a,b,lang)):add(m,tik(1500 if i%2 else 1850),g)
add(7.95,kriuk(),.16);add(7.93,tup(),.10)
add(3.6,cengkerik(1.6),.006)
for i in range(4):add(9.95+i*.39,pop(300,.07),.04)
detik(14.0,15.95,.045)
for m in np.arange(16.1,18.0,.35):add(m,tup(),.035)
for i in range(3):add(18.3+i*.95,luncur(.16,300,520),.03);add(18.85+i*.95,luncur(.16,520,300),.02)
detik(22.8,24.95,.05,.5);add(23.45,luncur(.5,700,420),.030)
for i in range(3):add(25.45+i*.62,klink(900+90*i),.018)
for i in range(6):add(27.5+i*.142,pop(480+50*i,.08),.06)
for i in range(4):add(28.6+i*.57,klink(950+80*(i%3)),.018)
add(35.5,dengkur(.9),.16);add(36.55,dengkur(.9),.19);add(37.5,dengkur(1.25),.26)
add(37.75,meong(),.035)
add(40.90,krak(),.20);add(40.98,tup(),.16)
for i in range(5):add(43.0+i*.34,luncur(.22,900,1500),.012);add(43.05+i*.34,sapu(.2),.018)
for i in range(3):add(45.45+i*.39,tup(),.045)
add(47.3,cengkerik(2.6),.007)
for i,m in enumerate((55.0,55.55,56.1,56.65,57.2)):add(m,klink(1250+70*i),.030)
add(60.55,klink(1180),.016)
for m in(65.35,65.6,66.4,66.65,66.9):add(m,pop(260,.06),.020)
detik(67.6,73.1,.060)
for i in range(3):add(75.75+i*.12,ting(1175),.014)
tap(np.arange(80.1,82.9,.507),.045)
add(103.7,air(1.8),.10)
add(112.9,cengkerik(2.7),.006)
add(118.1,seret(.85),.11)
add(120.26,kriuk(.8,300),.13);add(120.22,tup(),.07)
add(121.6,meong()[::1],.018)
detik(122.9,124.5,.045)
add(135.3,pop(360,.08),.04)
tap(np.arange(142.7,144.8,.49),.040);add(141.1,cengkerik(3.6),.006)
for i in range(5):add(148.8+i*.24,ting(784*[1,1.125,1.25,1.5,1.6875][i]),.012)
for m,F in((9.3,(659,988)),(47.4,(784,988,1175)),(86.5,(659,988)),(102.6,(784,988,1319)),(107.7,(784,1175)),(113.2,(784,988,1175,1568)),(127.5,(988,1319)),(133.5,(659,784,988)),(139.4,(784,1175)),(152.1,(784,988,1175,1568))):
    for i,f in enumerate(F):add(m+i*.13,ting(f),.026)
print('puncak',np.abs(y).max());wavfile.write('frames/kesan.wav',S,(np.clip(y,-1,1)*32767).astype(np.int16))
