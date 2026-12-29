# Kesan bunyi kecil Episod 19 (semua disintesis): perut berkeroncong, sendawa, syiling, gerai memasak, plastik masuk tong, sapuan penyapu, cengkerik, loceng kecil. -> frames/kesan.wav
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
S=48000;D=148;y=np.zeros(S*D);r=np.random.default_rng(19)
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
add(5.3,kruk(),.10);add(5.75,kruk(.6),.08)
add(8.36,sendawa(),.10)
tap(np.arange(12.5,14.75,.51),.055)
add(15.2,kruk(.9),.13)
for i in range(4):add(16.65+i*.10,pop(460+80*i,.09),.05)
add(18.1,desis(6.4),.030)                               # gerai memasak
for m in(19.32,20.83):syiling(m,.045)
for m in(22.95,23.25,23.62,23.98):add(m,pop(520+60*(m%1),.1),.07)
syiling(24.15,.045)
for m in(27.1,27.65):add(m,boing(),.055)
add(31.3,titik(700),.04)
for m in(30.05,32.2,32.62):add(m,pop(380,.08),.05)
add(36.6,luncur(.45,170,110),.030);add(37.2,luncur(.45,170,110),.030)
tap(np.arange(38.1,41.6,.56),.075)
for m,g in((42.95,.12),(44.38,.14),(46.58,.19)):add(m,tup(),g);add(m,tutup(),g*.45);add(m-.40,luncur(.36,520,240),.035)
add(47.5,luncur(.9,240,120),.035)
tap(np.arange(50.7,53.0,.785),.050)
for i in range(4):add(53.25+i*.714,sapu(),.050)
add(59.62,klink(520),.045);add(60.3,tutup(),.05)
tap((73.4,74.0),.045);add(76.9,desis(.5)[:int(.4*S)],.05)
for m in(36.3,46.9,59,65.1,73.2):add(m,cengkerik(3.4),.0060)
tap(np.arange(98.6,101.7,.56),.055)
for m in(103.15,103.5,103.85):add(m,tik(1500),.055)
for i in range(4):add(105.0+i*.32,pop(700,.07),.03)
tap(np.arange(106.9,108.3,.45),.050);add(107.2,luncur(.6,620,330),.030)
syiling(109.2,.045)
add(115.5,desis(.6)[:int(.5*S)],.045);add(117.1,tup(),.07)
for i in range(3):add(121.0+i*1.7,tiup(1.4),.022)
add(120.8,cengkerik(5),.0075);add(122.3,klink(480),.025)
add(126.1,kruk(1.0),.10)
add(129.87,pop(440),.10)
add(135.55,boing(),.05)
for i in range(3):add(138.45+i*.35,tup(),.045)
for i in range(6):add(141.4+i*.683,pop(330+40*(i%2),.08),.022)
for m,F in((62.6,(784,1175)),(79.2,(659,988)),(90.4,(784,988,1319)),(97.3,(784,988)),(112.6,(784,1175)),(119.8,(988,1319)),(130.0,(784,988,1175,1568)),(141.5,(784,988,1175,1568))):
    for i,f in enumerate(F):add(m+i*.13,ting(f),.026)
print('puncak',np.abs(y).max());wavfile.write('frames/kesan.wav',S,(np.clip(y,-1,1)*32767).astype(np.int16))
