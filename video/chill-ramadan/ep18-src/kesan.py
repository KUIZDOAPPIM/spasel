# Kesan bunyi kecil Episod 18 (semua disintesis): tapak kaki, kalendar koyak, labah-labah, tiupan, bersin, titisan air, manik tasbih, loceng kecil. -> frames/kesan.wav
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
S=48000;D=144;y=np.zeros(S*D);r=np.random.default_rng(18)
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
tap(np.arange(8.3,10.7,.314),.10)                       # berlari ke surau
for m in(14.62,15.12):add(m,luncur(.45,170,110),.030)     # dengkur halus
for i in range(4):add(15.62+i*.15,tik(1500),.05)
add(15.8,pop(420),.09);add(18.45,pop(520),.07)
add(20.72,koyak(),.075)
tap(np.arange(22.2,24.7,.483),.055);tap(np.arange(27.3,30.1,.683),.055)
add(31.9,luncur(1.05,1250,520),.030);add(33.0,boing(),.08);add(33.05,pop(700,.08),.05)
for i in range(6):add(37.6+i*.17,tik(1900+90*(i%3)),.035)
tap(np.arange(49.3,51.8,.748),.060)
for i in range(3):add(59.6+i*.85,tik(1300),.035)
for i in range(10):add(82.55+i*.36,ting(880+44*i),.012)
add(95.4,tiup(1.3),.05)
tap(np.arange(97.7,99.3,.524),.06);add(98.1,pop(560),.08)
for i in range(9):add(99.5+i*.17,titik(700+60*((i*5)%7)),.040)
add(102.85,tiup(1.05),.13)
add(104.45,bersin(),.17);add(104.95,luncur(.8,500,1500),.035)
tap(np.arange(106.0,108.3,.13),.018);add(106.3,pop(620),.05)
add(118.03,titik(620),.12)
for m,F in((69.0,(784,)),(74.5,(659,988)),(118.1,(784,1175,1568)),(119.5,(988,1319)),(126.2,(784,988,1319)),(134.4,(784,988,1175)),(137.4,(784,988,1175,1568))):
    for i,f in enumerate(F):add(m+i*.13,ting(f),.026)
print('puncak',np.abs(y).max());wavfile.write('frames/kesan.wav',S,(np.clip(y,-1,1)*32767).astype(np.int16))
