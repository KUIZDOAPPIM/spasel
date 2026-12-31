"""Six animal sounds made by synthesis (no recordings): a voiced source with jitter, moving formants and breath noise.
The numbers below were tuned until a sound-event classifier (YAMNet) named every sound correctly. sound(name) returns the full call at 48 kHz, peak 1."""
import numpy as np
from scipy.signal import butter, sosfilt, stft, istft, fftconvolve
SR = 48000
T = lambda d: np.arange(int(d*SR))/SR
bp = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], "band", fs=SR, output="sos"), x)
P = lambda k, *q: np.interp(k, [a for a, _ in q], [b for _, b in q])
norm = lambda x: x/np.abs(x).max()
def slow(R, n, rate, d): return np.interp(np.arange(n)/SR, np.linspace(0, d, max(2, int(d*rate))), R.normal(size=max(2, int(d*rate))))
CAT = dict(tp=0.281, t2=0.672, wa=150.0, wb=421.0, gb=1.67, wc=535.0, gc=0.129, gd=0.0547, tilt=0.266, jit=0.0109, am=0.267, ar=65.9, sh=0.178, dr=0.182, n0=351.0, n1=7.43, ng=0.112, at=0.226, rl=0.603, su=0.658, d=0.732, f0=640.0, f1=644.0, f2=623.0, f3=502.0, a0=750.0, a1=1110.0, a2=921.0, a3=649.0, b0=2440.0, b1=2930.0, b2=1830.0, b3=1400.0, c1=2920.0, d1=5190.0)
DUCK = dict(tp=0.24, t2=0.791, wa=150.0, wb=415.0, gb=1.66, wc=598.0, gc=0.309, gd=0.254, tilt=0.646, jit=0.0184, am=0.19, ar=60.1, sh=0.0516, dr=0.56, n0=1370.0, n1=2.5, ng=0.271, at=0.129, rl=0.716, su=0.506, d=0.239, f0=199.0, f1=310.0, f2=325.0, f3=143.0, a0=919.0, a1=1480.0, a2=968.0, a3=1140.0, b0=1650.0, b1=2190.0, b2=2070.0, b3=1770.0, c1=3600.0, d1=4750.0)
CHICKEN = dict(tp=0.233, t2=0.809, wa=342.0, wb=253.0, gb=1.3, wc=465.0, gc=0.458, gd=0.349, tilt=0.473, jit=0.0335, am=0.543, ar=57.0, sh=0.167, dr=0.976, n0=856.0, n1=3.32, ng=0.394, at=0.147, rl=0.646, su=0.328, d=0.105, f0=522.0, f1=597.0, f2=638.0, f3=333.0, a0=869.0, a1=1250.0, a2=968.0, a3=759.0, b0=1970.0, b1=2590.0, b2=1940.0, b3=2180.0, c1=3500.0, d1=6000.0, kd=0.28, kf=1.14, gap=0.187)
LION = dict(d=1.43, r0=68.7, r1=167.0, r2=76.3, tau=0.0054, jr=0.128, ja=0.45, ns=0.257, tn=0.375, F0=338.0, F1=717.0, F2=447.0, G0=1190.0, G1=1850.0, G2=902.0, wf=268.0, wg=748.0, gg=0.705, gh=0.159, hh=2960.0, tl=12.5, pk=0.355, hd=0.668, sub=0.696, rv=0.531, rt=0.481, g2=0.342, dr=0.624)
def voice(p, seed, d):   # one voiced call: harmonics weighted by moving formants, then roughness and breath noise
    u = T(d); n = len(u); k = u/d; R = np.random.default_rng(seed); f = P(k, (0, p["f0"]), (p["tp"], p["f1"]), (p["t2"], p["f2"]), (1, p["f3"]))*(1+p["jit"]*slow(R, n, 70, d)); ph = 2*np.pi*np.cumsum(f)/SR
    E = [(P(k, (0, p["a0"]), (p["tp"], p["a1"]), (p["t2"], p["a2"]), (1, p["a3"])), p["wa"], 1.), (P(k, (0, p["b0"]), (p["tp"], p["b1"]), (p["t2"], p["b2"]), (1, p["b3"])), p["wb"], p["gb"]), (p["c1"], p["wc"], p["gc"]), (p["d1"], 1200, p["gd"])]; y = np.zeros(n)
    for m in range(1, 46):
        h = m*f
        if (h < 11000).any(): y += np.where(h < 11000, sum(g/(1+((h-c)/(w/2))**2) for c, w, g in E)*np.sin(m*ph+m*m*.3)/m**p["tilt"], 0)
    y /= np.std(y)+1e-9; R = np.random.default_rng(seed+50); r = 1+p["am"]*np.sin(np.cumsum(2*np.pi*(p["ar"]*(1+.25*slow(R, n, 14, d))))/SR)+p["sh"]*slow(R, n, 90, d); y = np.tanh(p["dr"]*y*r)/np.tanh(p["dr"])
    w = bp(R.normal(size=n), p["n0"], min(15000, p["n0"]*p["n1"])); y += p["ng"]*w/np.std(w)*(1+p["am"]*(r-1)); return norm(y*P(k, (0, 0), (p["at"], 1), (p["rl"], p["su"]), (1, 0)))
def growl(p, s, d):   # one roar: irregular noisy pulses through three moving resonances
    R = np.random.default_rng(s); n = int(d*SR); k = np.arange(n)/n; ph = np.cumsum(P(k, (0, p["r0"]), (p["pk"], p["r1"]), (1, p["r2"]))*(1+p["jr"]*slow(R, n, 30, d)))/SR; i = np.flatnonzero(np.diff(np.floor(ph)) > 0); im = np.zeros(n); im[i] = np.maximum(.05, 1+p["ja"]*R.normal(size=len(i)))
    dc = np.exp(-T(.04)/p["tau"]); w = R.normal(size=n); x = (1-p["tn"])*w*fftconvolve(im, dc)[:n]+p["tn"]*fftconvolve(im, np.gradient(dc)*-40)[:n]*2+p["ns"]*w*.5
    f, t, Z = stft(x, SR, nperseg=1024); q = np.clip(t/d, 0, 1); f = f[:, None]; a = P(q, (0, p["F0"]), (p["pk"], p["F1"]), (1, p["F2"])); b = P(q, (0, p["G0"]), (p["pk"], p["G1"]), (1, p["G2"]))
    W = 1/(1+((f-a)/(p["wf"]/2))**2)+p["gg"]/(1+((f-b)/(p["wg"]/2))**2)+p["gh"]/(1+((f-p["hh"])/600)**2); W = W*(f > 50)*10**(-p["tl"]*np.log2(np.maximum(f, 500)/500)/40); y = istft(Z*W, SR, nperseg=1024)[1][:n]; y /= np.std(y); y = np.tanh(p["dr"]*y) if p["dr"] > .1 else y
    return norm(y*P(k, (0, 0), (p["pk"]*.7, .8), (p["pk"], 1), (p["hd"], p["sub"]), (1, 0)))
def tweet(seed=1):
    R = np.random.default_rng(seed); out = np.zeros(int(1.05*SR)); t = 0.
    for j, (d, a, b, c) in enumerate([(.10, 3300, 4700, 3900), (.10, 3300, 4700, 3900), (.16, 4900, 3200, 4300), (.07, 4000, 5200, 4600), (.07, 4000, 5200, 4600), (.24, 4300, 3500, 5000)]):
        k = T(d)/d; f = P(k, (0, a), (.5, b), (1, c))*(1+.035*np.sin(2*np.pi*38*T(d))*(d > .2)); p = 2*np.pi*np.cumsum(f)/SR; y = (np.sin(p)+.12*np.sin(2*p))*np.sin(np.pi*k)**.7*(1 if j not in (3, 4) else .7); i = int(t*SR); out[i:i+len(y)] += y; t += d+(.05 if j != 2 else .10)
    return norm(out)
def hiss(d=1.6, seed=4):
    R = np.random.default_rng(seed); k = T(d)/d; w = R.normal(size=len(k)); return norm((bp(w, 4200, 9500)+.55*bp(w, 6500, 13000)+.18*bp(w, 2200, 4200))*P(k, (0, 0), (.06, .7), (.25, 1), (.7, .85), (1, 0))*(1+.10*slow(R, len(k), 25, d)))
def roar(s=5):
    p = LION; L = [(0, growl(p, s, p["d"]), 1)]+([(p["d"]-.05, growl(p, s+5, .6), p["g2"])] if p["g2"] > .25 else []); n = max(int(t*SR)+len(x) for t, x, _ in L)+int(.4*SR); y = np.zeros(n)
    for t, x, g in L: j = int(t*SR); y[j:j+len(x)] += x*g
    u = T(.9); ir = bp(np.random.default_rng(9).normal(size=len(u))*np.exp(-u*6.9/p["rt"]), 150, 3000); ir /= np.sqrt((ir**2).sum()); return norm(y+p["rv"]*fftconvolve(y, ir)[:n])
def meow(s=3): return voice(CAT, s, CAT["d"])
def quack(s=3, d=1): return voice(DUCK, s, DUCK["d"]*d)
def cluck(s=3, last=1):   # bok, bok, bok, bok, bokaaak!
    p = CHICKEN; g = p["gap"]; q = dict(p, **{e: p[e]*p["kf"] for e in ("f0", "f1", "f2", "f3")}); L = [(j*g, .8*voice(p, s+j, p["d"])) for j in range(4)]+([(4*g, voice(q, s+9, p["kd"]))] if last else []); y = np.zeros(max(int(t*SR)+len(x) for t, x in L))
    for t, x in L: j = int(t*SR); y[j:j+len(x)] += x
    return norm(y)
def sound(a):   # full call for the animal cards and the guessing game
    L = dict(cat=lambda: [(0, meow(3)), (1.0, voice(CAT, 4, CAT["d"]*1.1))], bird=lambda: [(0, tweet(1)), (1.2, tweet(2))], lion=lambda: [(0, roar())], snake=lambda: [(0, hiss(1.7))], duck=lambda: [(t, quack(3+j, 1.08 if j % 2 else 1)) for j, t in enumerate((0, .36, .95, 1.31))], chicken=lambda: [(0, cluck(3)), (1.35, cluck(7))])[a]()
    n = max(int(t*SR)+len(x) for t, x in L)+int(.25*SR); y = np.zeros(n)
    for t, x in L: i = int(t*SR); y[i:i+len(x)] += x
    if a == "lion": return norm(y)
    r = int(.09*SR); e = y.copy()
    for j in (1, 2): e[j*r:] += y[:-j*r]*.1/j   # a small outdoor echo
    return norm(e)
ALL = ("cat", "bird", "lion", "snake", "duck", "chicken")
if __name__ == "__main__":
    import sys, soundfile as sf
    for a in ALL: sf.write(f"{sys.argv[1]}/h_{a}.wav", sound(a)*.8, SR)
