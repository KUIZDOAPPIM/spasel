"""Kesan bunyi yang disintesis (tiada rakaman luar). Dipakai oleh 3_muzik.py dan 4_klip.py"""
import numpy as np
from scipy.signal import butter, sosfilt
SR = 48000; R = np.random.default_rng(8); T = lambda d: np.arange(int(d*SR))/SR
def bp(x, a, b): return sosfilt(butter(2, [a, b], "band", fs=SR, output="sos"), x)
def loceng(f, d=1.2, g=1): u = T(d); return g*sum(a*np.sin(2*np.pi*f*m*u)*np.exp(-u*k) for m, a, k in ((1, 1, 4), (2.76, .4, 7), (5.4, .2, 11)))*np.minimum(1, (d-u)*40)
def pop(f=420, d=.13): u = T(d); return np.sin(2*np.pi*np.cumsum(f*(1+1.4*u/d))/SR)*np.exp(-u*22)*np.minimum(1, u*400)
def desir(d=.5, a=500, b=5000): u = T(d); x = R.normal(size=len(u)); lo, hi = bp(x, a, a*3), bp(x, b*.4, b); k = u/d; return (lo*(1-k)+hi*k)*np.sin(np.pi*k)**2
def kilau(k=9, a=1100): x = np.zeros(int(1.8*SR)); [np.add.at(x, np.arange(int(q*.06*SR), int(q*.06*SR)+int(.9*SR)), loceng(a*2**(m/12), .9, .3*(1-.05*q))) for q, m in enumerate([0, 4, 7, 12, 16, 19, 24, 28, 31][:k])]; return x
def tepuk(): u = T(.14); return bp(R.normal(size=len(u)), 700, 4500)*np.exp(-u*42)
def boing(): u = T(.32); return np.sin(2*np.pi*np.cumsum(260+240*np.exp(-u*7)*np.cos(2*np.pi*11*u))/SR)*np.exp(-u*9)
def klik(f=2100, d=.05): u = T(d); return (np.sin(2*np.pi*f*u)+.5*np.sin(2*np.pi*f*1.5*u))*np.exp(-u*90)
def blok(): u = T(.10); f = R.uniform(900, 1300); return (np.sin(2*np.pi*f*u)*.7+np.sin(2*np.pi*f*2.3*u)*.35+bp(R.normal(size=len(u)), 1500, 6000)*.5)*np.exp(-u*70)   # plastik berlaga
def salah(): u = T(.55); p = np.cumsum(330-110*(u > .22))/SR; return (np.sin(2*np.pi*p)+.4*np.sin(4*np.pi*p))*np.exp(-((u % .22)*7))*.6*np.minimum(1, (.55-u)*30)
def langkah(): u = T(.12); return bp(R.normal(size=len(u)), 120, 900)*np.exp(-u*48)
def cicip(f=3400, d=.16, naik=.3): u = T(d); return np.sin(2*np.pi*np.cumsum(f*(1+naik*(u/d-.5)))/SR)*np.sin(np.pi*u/d)**1.5
def ombak(d=4): u = T(d); return bp(R.normal(size=len(u)), 150, 1400)*np.sin(np.pi*u/d)**2
def hon(): u = T(.32); return sum(np.sign(np.sin(2*np.pi*f*u))*.22 for f in (415, 523))*np.minimum(1, np.minimum(u, .32-u)*60)
def ngauman(): u = T(.7); return np.tanh(2*np.sin(2*np.pi*np.cumsum(95+60*np.sin(np.pi*u/.7))/SR)*(1+.6*np.sin(2*np.pi*27*u)))*np.sin(np.pi*u/.7)*.6
def campur(n, L):   # L = [(isyarat, masa, kuat, kiri-kanan)]
    b = np.zeros((n, 2))
    for x, t, g, *p in L:
        a = int(t*SR); x = x[max(0, -a):]; a = max(0, a); x = x[:max(0, n-a)]; th = ((p[0] if p else 0)+1)*np.pi/4; b[a:a+len(x), 0] += x*g*np.cos(th)*1.2; b[a:a+len(x), 1] += x*g*np.sin(th)*1.2
    return b
def tepukan(a, d, g=.15): return [(tepuk(), x+R.normal(0, .02), g*R.uniform(.5, 1)*min(1, (x-a)*3+.1, (a+d-x)*1.5), R.uniform(-.8, .8)) for x in np.arange(a, a+d, .06)]
def tahniah(a, g=.26): return [(loceng(f, .9, .8), a+q*.09, g, (q-1.5)*.25) for q, f in enumerate((1047, 1319, 1568, 2093))]+[(kilau(9, 1319), a+.3, .16)]
