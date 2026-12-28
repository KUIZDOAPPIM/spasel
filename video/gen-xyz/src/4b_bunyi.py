"""Semua kesan bunyi disintesis (tiada sampel) -> bunyi.wav. python 4b_bunyi.py KERJA"""
import sys, numpy as np, syot
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
K = sys.argv[1]; S, J, T, kw = syot.muat(K); SR = 48000; N = int(T*SR); r = np.random.default_rng(8); m = lambda i, d=0: J[i]["mula"]+d
fl = lambda x, f, t, n=2: sosfilt(butter(n, f, t, fs=SR, output="sos"), x); bp = lambda x, a, b: fl(x, [a, b], "bp"); lp = lambda x, a: fl(x, a, "lp"); hp = lambda x, a: fl(x, a, "hp")
nz = lambda d: r.standard_normal(int(d*SR)); tt = lambda d: np.arange(int(d*SR))/SR; Y = np.zeros((N+SR*4, 2))
def add(t, x, g=1., pan=0.): i = int(max(t, 0)*SR); x = x[:len(Y)-i]; Y[i:i+len(x), 0] += g*x*np.sqrt(1-pan); Y[i:i+len(x), 1] += g*x*np.sqrt(1+pan)
def tepi(x, a=.05, b=.1): x = x.copy(); i, j = int(a*SR), int(b*SR); x[:i] *= np.linspace(0, 1, i); x[-j:] *= np.linspace(1, 0, j); return x
def gema(x, d=1.2): q = tt(d); ir = bp(r.standard_normal(len(q))*np.exp(-q*6.9/d), 200, 6000); return fftconvolve(x, ir/np.sqrt((ir**2).sum()))
def hanyun(d=.42, a=300, b=4200):                       # desir yang menyapu naik turun
    q = tt(d); x = nz(d); e = np.sin(np.pi*q/d)**2.2; n = 6; y = 0
    for i in range(n): f = a*(b/a)**(i/(n-1)); c = np.exp(-((q/d-(.15+.6*i/(n-1)))/.22)**2); y = y+bp(x, f*.7, min(f*1.5, 20000))*c
    return y*e
def hentam(d=1.1): q = tt(d); x = np.sin(2*np.pi*(38*q+34*(1-np.exp(-q*16))/16*6))*np.exp(-q*5)*1.2+lp(nz(d), 900)*np.exp(-q*24)*2+hp(nz(d), 3000)*np.exp(-q*30)*.25; return np.append(x, np.zeros(SR//2))+.16*np.append(gema(x), np.zeros(SR))[:len(x)+SR//2]
def naik(d=1.0): q = tt(d); return (bp(nz(d), 800, 9000)*(q/d)**3+.25*np.sin(2*np.pi*(200*q+700*q**3/(3*d*d)))*(q/d)**2)
def pop(f=520, d=.09): q = tt(d); return np.sin(2*np.pi*(f*q+f*3*q*q))*np.exp(-q*36)
def ting(fs, j=.07, d=.6):
    y = np.zeros(int((d+j*len(fs))*SR)+10)
    for i, f in enumerate(fs): q = tt(d); a = int(i*j*SR); y[a:a+len(q)] += (np.sin(2*np.pi*f*q)+.3*np.sin(4*np.pi*f*q)+.1*np.sin(6.02*np.pi*f*q))*np.exp(-q*8)*np.clip(q/.002, 0, 1)
    return y
def klik(f=1800, d=.05): q = tt(d); return bp(nz(d), f*.6, min(f*3, 16000))*(np.exp(-q*220)+.5*np.exp(-np.abs(q-.022)*500))
def kaset(): q = tt(.3); return lp(nz(.3), 1500)*(np.exp(-q*70)+.9*np.exp(-np.abs(q-.11)*180))*2.2+klik(900, .3)
def radas(d): return tepi(bp(nz(d), 500, 5000)*(.5+.5*np.sin(2*np.pi*(9*tt(d)+2*tt(d)**2)))**2, .05, .08)            # pensel memusing gelendong
def semut(d): return tepi(bp(nz(d), 900, 9000), .01, .03)
def dering(): q = tt(.8); return (np.sin(2*np.pi*1180*q)+.8*np.sin(2*np.pi*1490*q)+.4*np.sin(2*np.pi*2960*q))*(np.sin(2*np.pi*11*q) > 0)*np.exp(-q*1.2)*np.clip((.75-q)*30, 0, 1)
def modem(d):                                         # sambungan dail: nada dan hingar rekaan
    y = []; 
    for a, b in ((697, 1336), (770, 1209), (852, 1477), (941, 1336), (770, 1477)): q = tt(.055); y += [np.sin(2*np.pi*a*q)+np.sin(2*np.pi*b*q), np.zeros(int(.03*SR))]
    q = tt(.35); y += [np.sin(2*np.pi*(1650+250*np.sign(np.sin(2*np.pi*22*q)))*q), bp(nz(.55), 900, 3200)*1.5]; return tepi(np.concatenate(y)[:int(d*SR)], .01, .1)
def pecah():                                          # jubin retak
    q = tt(.9); y = lp(nz(.9), 500)*np.exp(-q*30)*4+bp(nz(.9), 1500, 9000)*np.exp(-q*22)*1.6
    for _ in range(26): a = int(r.uniform(.02, .5)*SR); f = r.uniform(2200, 6500); p = tt(.12); y[a:a+len(p)] += r.uniform(.1, .5)*np.sin(2*np.pi*f*p)*np.exp(-p*60)
    return y
def glic(d=.3): y = np.zeros(int(d*SR)); [y.__setitem__(slice(a, a+n), np.sign(np.sin(2*np.pi*f*np.arange(n)/SR))*g) for a, n, f, g in ((int(r.uniform(0, d*.9)*SR*.9), int(r.uniform(.01, .035)*SR), r.uniform(180, 3200), r.uniform(.3, 1)) for _ in range(14)) if a+n < len(y)]; return y[:int(d*SR)]
def pena(d):
    y = np.zeros(int(d*SR)+SR); t = 0.
    while t < d-.1: L = r.uniform(.05, .13); q = tt(L); a = int(t*SR); y[a:a+len(q)] += bp(nz(L), 2500, 8000)*np.sin(np.pi*q/L)*r.uniform(.5, 1); t += L*1.25
    return y[:int(d*SR)]
# ---- peralihan ----
for i, s in enumerate(S):
    a, t = s["a"], s["t"]
    if t in ("sebat", "zum", "potong") and a > .3: add(a-.21, hanyun(), .17, (-1)**i*.3)
    if t in ("filem", "piksel", "glic") : add(a-.25, hanyun(.5), .18)
    if "tajuk" in s or s.get("set") == 0 or s.get("akhir"): add(a-.95, naik(.95), .07); add(a, hentam(), .34)
    if t in ("piksel", "glic"): add(a-.04, glic(), .05, .3)
    if "tajuk" in s: add(a+.55, ting([784, 1175]), .05, .3)
    if s["p"] == "jalur": [add(q-.06, pop(420+140*n, .12), .30) or add(q-.02, hentam(.5), .12) for n, q in enumerate(s["tik"])]
    if s["p"] == "kawan": [add(q-.05, ting([660+110*n]), .05) for n, q in enumerate(s["tik"])]
add(0, hentam(), .32); add(kw("h1", "kaset"), kaset(), .16); add(kw("h2", "frenster"), klik(), .16); add(kw("h2", "frenster")+.13, klik(), .16); add(kw("h3", "tiktok"), ting([988, 1319]), .07); add(kw("h4", "lima")-.05, hentam(.6), .26); add(kw("h4", "lima")-.02, ting([1047, 1319, 1568], .05), .05)
add(m("x2", .1), dering(), .06, -.3); add(kw("x3", "pusing")-.1, radas(1.0), .16, .2); add(kw("x3", "tivi")-.05, semut(kw("x3", "ketuk")+.12-kw("x3", "tivi")), .055); g = kw("x3", "ketuk")+.10; add(g, hentam(.4), .30); add(g, klik(500, .1), .5); add(g+.22, ting([880, 1320]), .05)
add(m("x4", 0), pena(1.1), .09, .2); add(m("y2", -.05), modem(1.3), .055, -.2); [add(q-.03, klik(), .20, .2) for q in [s for s in S if s["p"] == "y2"][0]["tik"]]
add(kw("y3", "jatuh")-.05, hanyun(.55, 2500, 300), .16); add(kw("y3", "retak")-.02, pecah(), .30); add(kw("y3", "retak"), hentam(.7), .32); add(kw("y4", "sidi")-.05, tepi(bp(nz(.6), 1500, 7000)*np.linspace(.2, 1, int(.6*SR)), .1, .2), .035)
for n, q in enumerate([s for s in S if s["p"] == "z2"][0]["tik"]): add(q-.05, hanyun(.22), .10); [add(q+.12+k*.13, pop(760+90*k), .10, .4-.4*k) for k in range(3)]
add(kw("z3", "sekejap"), ting([1319, 1568, 2093], .06), .045, .2); add(kw("z3", "juru")+.1, ting([784, 988, 1175], .07), .05, -.2)
add(kw("c1", "anda"), ting([880, 1109, 1319], .06), .05); add(kw("c2", "tahun"), pop(640), .2); add(kw("c2", "komen"), pop(900), .2)
for n, i in enumerate(("laik", "syer", "sabskraib")): add(kw("c3", i)-.03, pop(520+130*n, .11), .30, .2*n-.2)
add(kw("c3", "sabskraib")+.12, ting([1568, 2093], .09, .9), .06)
wavfile.write(f"{K}/bunyi.wav", SR, Y[:N].astype(np.float32)); print("puncak bunyi", np.abs(Y).max().round(3))
