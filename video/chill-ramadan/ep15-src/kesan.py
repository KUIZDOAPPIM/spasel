# Kesan bunyi kecil Episod 15 (semua disintesis): loceng jam, "pop" belon kata, perut berkeroncong, loceng kecil. -> frames/kesan.wav (tiada azan)
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
S=48000;D=102;y=np.zeros(S*D);r=np.random.default_rng(15)
def add(t,x,g):
    i=int(t*S);y[i:i+len(x)]+=g*x[:len(y)-i]
def loceng(d):
    n=int(d*S);x=np.zeros(n)
    for k in range(int(d*22)):
        i=int(k/22*S);m=min(n-i,int(.16*S));q=np.arange(m)/S;f=2350 if k%2 else 2790
        x[i:i+m]+=np.exp(-q*26)*sum(a*np.sin(2*np.pi*f*h*q) for h,a in((1,1),(1.51,.45),(2.32,.25)))
    q=np.arange(n)/S;return x*np.clip(q/.02,0,1)*np.clip((d-q)/.08,0,1)
def pop(f=520):
    q=np.arange(int(.11*S))/S;return np.sin(2*np.pi*(f*q+f*3.2*q*q))*np.exp(-q*38)*np.clip(q/.003,0,1)
def ting(f):
    q=np.arange(int(1.3*S))/S;return sum(a*np.sin(2*np.pi*f*h*q)*np.exp(-q*(4+3*h)) for h,a in((1,1),(2.76,.3),(5.4,.12)))*np.clip(q/.002,0,1)
def krukk():
    n=int(.85*S);q=np.arange(n)/S;f=78+26*np.sin(2*np.pi*3.1*q)+12*np.sin(2*np.pi*7.3*q);x=np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/S))*(.55+.45*np.sin(2*np.pi*13*q))+.25*sosfilt(butter(2,[90,420],'band',fs=S,output='sos'),r.standard_normal(n))*4
    return sosfilt(butter(2,620,fs=S,output='sos'),x)*np.sin(np.pi*q/.85)**.6
add(.92,loceng(1.45),.050);add(25.42,loceng(1.98),.030);add(26.95,loceng(.45),.040);add(41.62,loceng(.55),.030)
for t,f in((8.25,480),(14.1,620),(21.2,560),(22.95,480),(28.2,700),(30.8,420),(31.0,460),(74.35,560),(74.8,620),(75.2,700)):add(t,pop(f),.07)
for i,f in enumerate((1047,1319,1568,2093)):add(34.3+i*.12,ting(f),.028)
for i,f in enumerate((784,988,1175)):add(82.0+i*.10,ting(f),.020)
add(48.45,krukk(),.16)
print('puncak',np.abs(y).max());wavfile.write('frames/kesan.wav',S,(np.clip(y,-1,1)*32767).astype(np.int16))
