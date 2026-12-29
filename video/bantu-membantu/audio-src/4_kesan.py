"""Suasana pagi (kicauan burung; perlahan apabila di dalam rumah) dan kesan bunyi, semuanya disintesis. python 4_kesan.py KERJA -> suasana.wav, kesan.wav"""
import sys, json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
K = sys.argv[1]; SR = 48000; D = 281; J = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../src/jadual.json")))["klip"]; R = np.random.default_rng(8); n = SR*D; amb = np.zeros((n, 2)); fx = np.zeros((n, 2)); T = lambda d: np.arange(int(d*SR))/SR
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
def klik(f=2100, d=.05): u = T(d); return (np.sin(2*np.pi*f*u)+.5*np.sin(2*np.pi*f*1.5*u))*np.exp(-u*90)
def tup(): u = T(.16); return (bp(R.normal(size=len(u)), 90, 700)*1.4+.5*np.sin(2*np.pi*150*u))*np.exp(-u*34)            # barang diletak
def tin(): u = T(.3); return tup_(u)+.25*sum(np.sin(2*np.pi*f*u) for f in (830, 1370, 2210))*np.exp(-u*26)
def tup_(u): return bp(R.normal(size=len(u)), 120, 900)*np.exp(-u*40)
def pintu(): u = T(.35); return bp(R.normal(size=len(u)), 80, 500)*np.exp(-((u-.05)/.05)**2)*1.2+.12*bp(R.normal(size=len(u)), 1500, 4000)*np.exp(-u*14)
def lari(a, b, sel, g, p0=0, p1=0):
    s = a
    while s < b: lt(tapak(), s, g*R.uniform(.8, 1.1), p0+(p1-p0)*(s-a)/(b-a)); s += sel+R.normal(0, .008)
def air(a, b, g=.10):                                                                                                 # air paip mengalir + percikan
    u = T(b-a); x = bp(R.normal(size=len(u)), 900, 6500)*(.75+.18*np.sin(u*9.1)+.1*np.sin(u*23)); e = np.minimum(1, np.minimum(u, (b-a)-u)/.18); lt(x*e, a, g)
    s = a+.1
    while s < b-.15: f = R.uniform(700, 1900); d = R.uniform(.03, .07); v = T(d); lt(np.sin(2*np.pi*(f*v+f*3*v*v))*np.sin(np.pi*v/d), s, g*R.uniform(.25, .7), R.uniform(-.3, .3)); s += R.exponential(.07)+.02
# tajuk
[lt(pop(f), a, .28) for a, f in ((.9, 420), (4.45, 520), (7.0, 620), (11.0, 480))]; lt(kilau(7), 11.0, .20); lt(desir(.8), 13.6, .16)
# babak 2-3
lari(14.1, 17.0, .27, .30, -.4, -.1); lari(17.4, 18.9, .27, .24, -.4, 0); [air(a, b) for a, b in ((17.3, 24.6),)]; lari(24.7, 28.6, .36, .36, -.4, 0); lari(29.3, 31.4, .27, .30, -.4, -.1)
[lt(tup(), a, .42, -.2) for a in (31.5, 32.9, 33.3)]; lt(kilau(6), 36.6, .20)
# babak 4-5
[lt(tup(), a, .40, -.1) for a in (59.3, 61.4)]; [lt(desir(.5), a, .16) for a in (61.3, 66.6, 73.1, 78.1)]; lt(kilau(8), 62.1, .22); lari(61.8, 66.8, .19, .15); lt(pop(480), 69.1, .28); lt(kilau(6, 880), 69.2, .18)
for a in np.arange(67.3, 73.2, 2*np.pi/5.2): [lt(np.sin(2*np.pi*62*T(.16))*np.exp(-T(.16)*22), a+q, .30) for q in (0, .2)]                 # denyut jantung
lt(loceng(1568, 1.2, .6), 75.35, .28); lt(kilau(9, 1319), 75.4, .24)
# babak 6
lt(pintu(), 83.3, .5, -.1); lari(84.3, 86.6, .3, .2); lt(tup(), 86.75, .45); lt(tup(), 91.0-.9, .4); lt(pintu(), 91.5, .55); lt(kilau(5), 91.6, .14); [lt(tepuk(), a, .22, .2) for a in np.arange(90.9, 92.2, .35)]; lt(pintu(), 92.4, .4, -.2)
[lt(tin(), a, .42, -.1) for a in (94.25, 96.0, 98.3)]; lt(tup(), 101.8, .5); lt(kilau(5), 100.0, .14)
# bacaan
lt(pop(400), 102.9, .32); lt(kilau(9), 103.0, .22); lt(pop(560), 105.5, .26); lt(pop(640), 106.2, .26); [lt(pop(480), a, .28) for a in (110.0, 132.1)]
for i in ("t1", "t2", "t3", "m1", "m2", "m3"): lt(pop(620), J[i]["mula"]-.8, .24); [lt(loceng(f, .6, .5), J[i]["tamat"]+.22+q*.11, .15) for q, f in enumerate((784, 1047))]
for z in (118.0, 125.0, 131.4, 149.4, 160.9, 184.2): lt(loceng(1568, .9, .5), z, .13)
air(131.9, 149.9, .05); air(161.4, 172.4, .05); lari(118.4-6, 118.4-3, .27, .16)
# soalan: detik lima saat, kemudian bunyi betul
lt(pop(440), 185.5, .3); lt(kilau(6), 185.6, .18)
for i in range(1, 6):
    s, w = J[f"s{i}"], J[f"w{i}"]; lt(pop(520), s["mula"]-.55, .28); c0, c1 = s["tamat"]+.35, w["mula"]-.45
    for q in range(5): lt(klik(1500 if q % 2 else 1900), c0+(c1-c0)*q/5, .20)
    [lt(loceng(f, .9, .5), w["mula"]-.38+q*.10, .20) for q, f in enumerate((784, 988, 1319))]
air(198.2, 201.7, .06)
# penutup
lt(pop(400), 261.9, .32); lt(pop(520), 263.4, .32); lt(desir(.6, 900, 8000), 261.9, .3); lt(kilau(9), 262.0, .22); [lt(tepuk(), a+R.normal(0, .01), .18, R.uniform(-.6, .6)) for a in np.arange(261, 266.6, .175)]
lt(pop(460), 267.4, .32); lt(desir(.6, 900, 8000), 267.4, .3); lt(kilau(9, 1319), 267.6, .26); [lt(pop(500+i*90), 273.8+i*.35, .3) for i in range(4)]; [lt(klik(), 277+i*.5, .22) for i in range(3)]; lt(loceng(2093, 1.2, .5), 278.05, .2)
f = np.ones(n); f[:SR] *= np.linspace(0, 1, SR); f[-2*SR:] *= np.linspace(1, 0, 2*SR); L = lambda a, b, d=.6: np.clip((t-a)/d, 0, 1)*np.clip((b-t)/d, 0, 1); luar = np.maximum(L(-1, 14.2), L(266.6, 283)); amb *= (.22+.78*luar)[:, None]
sf.write(f"{K}/suasana.wav", amb*f[:, None], SR); sf.write(f"{K}/kesan.wav", fx, SR); print("puncak", abs(amb).max(), abs(fx).max())
