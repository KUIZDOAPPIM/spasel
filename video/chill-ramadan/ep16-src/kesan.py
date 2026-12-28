# Kesan bunyi kecil Episod 16 (semua disintesis): ketikan, hantar, cili jatuh, padam, loceng kecil, perut berkeroncong. -> frames/kesan.wav
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
S=48000;D=128;y=np.zeros(S*D);r=np.random.default_rng(16)
def add(t,x,g):
    i=int(t*S);y[i:i+len(x)]+=g*x[:len(y)-i]
bp=lambda a,b,x:sosfilt(butter(2,[a,b],'band',fs=S,output='sos'),x)
def tik():
    q=np.arange(int(.035*S))/S;return bp(1500,5200,r.standard_normal(len(q)))*np.exp(-q*170)+.35*np.sin(2*np.pi*(900+300*r.random())*q)*np.exp(-q*200)
def pop(f=520,d=.11):
    q=np.arange(int(d*S))/S;return np.sin(2*np.pi*(f*q+f*3.2*q*q))*np.exp(-q*38)*np.clip(q/.003,0,1)
def hantar():
    n=int(.30*S);q=np.arange(n)/S;f=420+1500*(q/.3)**1.5;return .6*np.sin(2*np.pi*np.cumsum(f)/S)*np.sin(np.pi*q/.3)**1.5+.5*bp(900,3800,r.standard_normal(n))*np.sin(np.pi*q/.3)**2
def tup():
    q=np.arange(int(.20*S))/S;return np.sin(2*np.pi*(150*q-160*q*q))*np.exp(-q*24)+.25*bp(300,1400,r.standard_normal(len(q)))*np.exp(-q*70)
def ting(f):
    q=np.arange(int(1.3*S))/S;return sum(a*np.sin(2*np.pi*f*h*q)*np.exp(-q*(4+3*h)) for h,a in((1,1),(2.76,.3),(5.4,.12)))*np.clip(q/.002,0,1)
def krukk():
    n=int(.85*S);q=np.arange(n)/S;f=78+26*np.sin(2*np.pi*3.1*q)+12*np.sin(2*np.pi*7.3*q);x=np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/S))*(.55+.45*np.sin(2*np.pi*13*q))+bp(90,420,r.standard_normal(n))
    return sosfilt(butter(2,620,fs=S,output='sos'),x)*np.sin(np.pi*q/.85)**.6
add(4.95,krukk(),.13)
for a,b,n in((18.7,20.9,16),(25.6,27.0,14),(30.7,32.2,14),(91.3,93.0,14)):
    for i in range(n):add(a+(b-a)*(i+.35*r.random())/n,tik(),.045)
for m in(21.05,27.1,32.4):add(m-.05,hantar(),.045)
for m in(21.08,21.22,21.34,27.12,27.24,27.36,32.42,32.54):add(m+.5,tup(),.16)
for m,f in((51.1,300),(51.7,260),(80.35,300)):add(m,pop(f),.06)
for m,f in((86.25,620),(88.05,700),(89.72,790)):add(m,pop(f,.14),.10)
for m,F in((94.35,(784,988)),(96.2,(988,1319)),(100.9,(784,988,1175)),(102.8,(1047,)),(113.1,(1047,1319,1568,2093))):
    for i,f in enumerate(F):add(m+i*.11,ting(f),.026)
print('puncak',np.abs(y).max());wavfile.write('frames/kesan.wav',S,(np.clip(y,-1,1)*32767).astype(np.int16))
