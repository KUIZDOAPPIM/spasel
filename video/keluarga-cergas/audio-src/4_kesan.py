"""Suasana taman (kicauan burung, angin) dan kesan bunyi, semuanya disintesis. python 4_kesan.py KERJA -> suasana.wav, kesan.wav"""
import sys, json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
K = sys.argv[1]; SR = 48000; D = 145; J = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../src/jadual.json")))["klip"]; R = np.random.default_rng(8); n = SR*D; amb = np.zeros((n, 2)); fx = np.zeros((n, 2)); T = lambda d: np.arange(int(d*SR))/SR
def bp(x, a, b): return sosfilt(butter(2, [a, b], "band", fs=SR, output="sos"), x)
def lt(x, t, g=1., pan=0., bus=None):
    bus = fx if bus is None else bus; a = int(t*SR); x = x[:max(0, n-a)]; th = (pan+1)*np.pi/4; bus[a:a+len(x), 0] += x*g*np.cos(th)*1.2; bus[a:a+len(x), 1] += x*g*np.sin(th)*1.2
# --- suasana ---
w = R.normal(size=(n, 2)); t = np.arange(n)/SR
for c in (0, 1): amb[:, c] += bp(w[:, c], 180, 900)*(.030+.012*np.sin(t*.35+c)+.008*np.sin(t*.9+c*2)) + bp(w[:, c], 2500, 7000)*.006*(1+.6*np.sin(t*.5+c))
def cicip(f, d, naik, k): u = T(d); h = f*(1+naik*(u/d-.5)+k*np.sin(2*np.pi*28*u)); return np.sin(2*np.pi*np.cumsum(h)/SR)*np.sin(np.pi*u/d)**1.5
s = .3
while s < D-2:
    p = R.uniform(-.9, .9); f = R.uniform(2600, 4600); g = R.uniform(.018, .05); j = R.integers(0, 4)
    if j == 0: [lt(cicip(f*(1-.06*q), .09, -.25, 0), s+q*.13, g, p, amb) for q in range(R.integers(3, 6))]
    elif j == 1: lt(cicip(f, .42, .1, .05), s, g*.8, p, amb)
    elif j == 2: lt(cicip(f, .16, .35, 0), s, g, p, amb); lt(cicip(f*1.25, .22, -.3, 0), s+.2, g, p, amb)
    else: [lt(cicip(f*(1+.12*(q % 2)), .07, .15, 0), s+q*.095, g*.8, p, amb) for q in range(6)]
    s += R.exponential(1.15)+.35
# --- kesan ---
def loceng(f, d=1.2, g=1): u = T(d); return g*sum(a*np.sin(2*np.pi*f*m*u)*np.exp(-u*k) for m, a, k in ((1, 1, 4), (2.76, .4, 7), (5.4, .2, 11)))
def pop(f=420, d=.13): u = T(d); return np.sin(2*np.pi*np.cumsum(f*(1+1.4*u/d))/SR)*np.exp(-u*22)*np.minimum(1, u*400)
def desir(d=.5, a=500, b=5000): u = T(d); x = R.normal(size=len(u)); lo, hi = bp(x, a, a*3), bp(x, b*.4, b); k = u/d; return (lo*(1-k)+hi*k)*np.sin(np.pi*k)**2
def tapak(): u = T(.12); return bp(R.normal(size=len(u)), 120, 900)*np.exp(-u*48)
def kilau(k=9, a=1100): x = np.zeros(int(1.8*SR)); [np.add.at(x, np.arange(int(q*.06*SR), int(q*.06*SR)+int(.9*SR)), loceng(a*2**(m/12), .9, .3*(1-.05*q))) for q, m in enumerate([0, 4, 7, 12, 16, 19, 24, 28, 31][:k])]; return x
def tepuk(): u = T(.14); return bp(R.normal(size=len(u)), 700, 4500)*np.exp(-u*42)
def boing(): u = T(.32); return np.sin(2*np.pi*np.cumsum(260+240*np.exp(-u*7)*np.cos(2*np.pi*11*u))/SR)*np.exp(-u*9)
def kt(i, w): return next(k[1] for k in J[i]["kata"] if k[0].lower().startswith(w))
[lt(pop(f), a, .30) for a, f in ((1.1, 420), (1.45, 520), (2.35, 620), (3.0, 700), (3.5, 780))]; lt(kilau(6), 2.4, .20)
[lt(desir(d), a-d*.5, g, p) for a, d, g, p in ((6.8, .7, .16, -.3), (17.3, .6, .12, .3), (41.4, .6, .12, .3), (52.8, .6, .10, 0), (79.2, .5, .10, 0), (89.3, .8, .20, 0), (100.2, .7, .16, 0), (107.2, .6, .13, -.3), (115.9, .7, .14, .3))]
def lari(a, b, sel, g, p0=0, p1=0):
    s = a
    while s < b: lt(tapak(), s, g*R.uniform(.8, 1.1), p0+(p1-p0)*(s-a)/(b-a)); s += sel+R.normal(0, .008)
lari(25.4, 27.2, .165, .30, .5, -.4); lari(36.6, 41.4, .125, .22, -.5, .4); lari(75.7, 79.2, .17, .22); lari(107.2, 115.8, .10, .15); [lari(a, a+.05, .1, .4) for a in np.arange(68.9, 72.3, .46)]
for a in (29.35, 29.62): lt(loceng(2350, .7, .5)*(1+.5*np.sign(np.sin(2*np.pi*24*T(.7))))*.6, a, .16, .1)          # loceng basikal
s = 41.6                                                                                                            # alat senaman berayun
while s < 79:
    if s < 52.6 or 60.8 < s < 68.6: u = T(.5); lt(bp(R.normal(size=len(u)), 300, 1100)*np.sin(np.pi*u/.5)**2, s, .055)
    s += np.pi/2.6
v, tl, ml = kt("y5", "vitamin"), kt("y6", "tulang"), kt("y6", "melawan"); lt(kilau(9), v-.1, .34); lt(kilau(5, 1500), 90.2, .12, -.5); L6, L7 = tl-.55, ml-.25; lt(pop(300, .2), L6+.1, .34, .3); lt(kilau(5, 880), tl, .18); lt(desir(.35, 400, 3500), L7, .2); lt(loceng(660, 1., .5), L7+.18, .22)
[lt(boing(), L7+.35+i*.42, .24, .35) for i in range(5)]; lt(tepuk(), 104.55, .75); lt(kilau(6), 104.6, .2)
lt(pop(480), 116.5, .3); lt(loceng(1047, 1., .4), 116.55, .2)
for i in ("n4", "n5"): lt(pop(620), J[i]["mula"]-.75, .26); [lt(loceng(f, .6, .5), J[i]["tamat"]+.40+q*.11, .15) for q, f in enumerate((784, 1047))]; lt(loceng(1568, .9, .5), (129.1 if i == "n4" else 135.6), .13)
lt(pop(400), 136.75, .32); lt(pop(560), 138.0, .32); lt(desir(.6, 900, 8000), 136.8, .3); lt(kilau(9), 137.0, .22); lt(pop(500), 140.7, .3); lt(kilau(9, 1319), 140.8, .28)
for a in range(4): lari(137.72+a*.95, 137.77+a*.95, .1, .5)
f = np.ones(n); f[:SR] *= np.linspace(0, 1, SR); f[-2*SR:] *= np.linspace(1, 0, 2*SR); sf.write(f"{K}/suasana.wav", amb*f[:, None], SR); sf.write(f"{K}/kesan.wav", fx, SR); print("puncak", abs(amb).max(), abs(fx).max())
