# Kesan bunyi kecil Episod 21 (semua disintesis): lompatan ketupat, butang tercabut, detik jam, telefon, seruput dan pinggan, kucing, cengkerik, loceng kecil. -> frames/kesan.wav
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
S=48000;D=142;y=np.zeros(S*D);r=np.random.default_rng(21)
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
# jejak ketupat: dua bunyi kayu lembut melompat
def ketu(m,g=.05,n=2):
    for i in range(n):add(m+i*.13,pop(430+170*i,.09),g)
add(1.2,boing(),.05);ketu(1.7,.04,3)
add(3.6,cengkerik(1.6),.006);ketu(4.9,.04,3)
add(6.6,luncur(.25,400,900),.03);add(6.8,ting(1319),.02)
for i in range(6):add(13.52+i*.2,ting(659*2**(i*2/12)),.018)
for i in range(3):add(15.3+i*.14,ting([784,988,1319][i]),.022)
add(19.62,kriuk(.45,360),.05)
add(21.45,luncur(.8,140,330),.05);add(22.05,boing(),.10)
for m in(24.0,28.0,31.9):
    for i in range(3):add(m+i*.35,klink(980+90*i),.016)
    ketu(m+.55,.04,3)
for a,b in((26.0,27.4),(29.9,31.3),(33.95,34.85)):
    for m in np.arange(a,b,.36):add(m,pop(240,.06),.045)
add(34.45,sendawa(),.05)
add(35.6,meong(),.05);add(38.2,meong(),.03)
add(39.4,luncur(1.1,900,420),.022);add(40.55,titik(700),.03)
add(42.2,kriuk(.65,260),.09);add(42.9,pop(300,.16),.22);add(42.92,luncur(.7,700,1700),.05);add(43.65,klink(1500),.07);add(43.68,boing(),.07)
add(44.2,koyak(),.05)
for m in np.arange(45.7,46.9,.17):add(m,tup(),.03)
tap(np.arange(47.3,51.2,.56),.045);ketu(49.3,.05,3)
for m in(49.75,50.05):ketu(m,.035)
add(50.4,luncur(.15,300,700),.04)
for m in np.arange(52.15,53.7,.48):ketu(m,.035)
add(51.6,cengkerik(2.0),.006)
add(54.2,desis(2.6),.022);add(55.6,luncur(1.2,330,620),.04);add(55.95,kruk(),.12)
for m in(57.95,59.0):add(m,sapu(.18),.05);add(m+.1,ting(1175),.022)
for i in range(4):add(59.7+i*.3,kriuk(.24,420),.04)
add(63.1,ting(1319),.02)
detik(64.7,66.0,.08)
add(66.0,dering(),.05);add(66.6,dering()[:int(.5*S)],.05)
ketu(72.4,.045,3);add(73.3,boing(),.04)
detik(76.6,79.6,.045)
tap(np.arange(83.6,85.2,.49),.035)
for i in range(4):add(88.5+i*.69,boing(),.045);ketu(88.75+i*.69,.03)
tap(np.arange(92.4,94.9,.349),.04);add(94.7,luncur(.6,420,250),.025)
for i in range(4):add(96.2+i*.65,sapu(.3),.018)
detik(99.0,102.3,.055)
for i in range(3):add(105.2+i*.12,ting([988,1175,1568][i]),.018)
add(108.3,luncur(.25,400,900),.025);add(108.5,ting(1319),.02)
detik(110.2,113.0,.06,.35)
detik(114.0,117.0,.045);add(113.2,tup(),.05)
for m in(118.55,118.7):add(m,pop(360,.08),.035)
for i in range(4):add(119.7+i*.55,klink(1000+80*(i%3)),.018)
add(123.75,sapu(.18),.05);add(123.85,ting(1175),.024)
for i in range(4):add(123.95+i*.11,ting([784,988,1175,1568][i]),.02)
for i in range(3):ketu(125.7+i*.45,.04)
for i in range(5):add(128.6+i*.3,sapu(.14),.03);add(128.68+i*.3,ting(784*2**(i*2/12)),.016)
tap(np.arange(132.0,135.4,.63),.035);add(132.0,cengkerik(3.4),.006);add(133.9,kriuk(.6,220),.05)
for m,F in((8.2,(659,988)),(80.2,(659,988)),(87.1,(784,988,1319)),(106.2,(784,1175)),(117.2,(659,784,988)),(126.0,(988,1319)),(136.3,(784,988,1175,1568))):
    for i,f in enumerate(F):add(m+i*.13,ting(f),.026)
ketu(137.0,.04,3)
print('puncak',np.abs(y).max());wavfile.write('frames/kesan.wav',S,(np.clip(y,-1,1)*32767).astype(np.int16))
