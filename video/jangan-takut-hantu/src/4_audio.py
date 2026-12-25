"""Runut bunyi 120 s: muzik & SFX disintesis sepenuhnya (tiada sampel berhak cipta), dicampur di bawah suara."""
import json, sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
V, OUT = sys.argv[1:3]; SR = 48000; N = 120*SR; rng = np.random.default_rng(7)
t_all = np.arange(N)/SR; mix = {k: np.zeros((N, 2)) for k in ("muzik", "sfx", "suara")}
def f(x, lo=None, hi=None, o=2):
    if lo: x = sosfilt(butter(o, lo, "hp", fs=SR, output="sos"), x, axis=0)
    if hi: x = sosfilt(butter(o, hi, "lp", fs=SR, output="sos"), x, axis=0)
    return x
def T(d): return np.arange(int(d*SR))/SR
def nz(d): return rng.standard_normal(int(d*SR))
def letak(bas, x, at, g=1., pan=0.):
    x = np.asarray(x); i = int(at*SR)
    if x.ndim == 1: x = np.stack([x*np.cos((pan+1)*np.pi/4), x*np.sin((pan+1)*np.pi/4)], 1)*1.414
    j = max(0, -i); i = max(i, 0); n = min(len(x)-j, N-i)
    if n > 0: mix[bas][i:i+n] += g*x[j:j+n]
def env(pts): p = np.array(pts, float); return np.interp(t_all, p[:, 0], p[:, 1])
def rantai(d, tau, hi, seed):   # gema bilik
    r = np.random.default_rng(seed); n = int(d*SR); e = np.exp(-np.arange(n)/SR/tau)[:, None]
    y = f(r.standard_normal((n, 2))*e, 180, hi); return y/np.sqrt((y**2).sum(0))
BILIK, DEWAN = rantai(.9, .22, 5000, 1), rantai(4.5, 1.3, 3800, 2)
def gema(x, ir, b):
    if x.ndim == 1: x = np.stack([x, x], 1)
    y = np.stack([fftconvolve(x[:, c], ir[:, c]) for c in (0, 1)], 1); y[:len(x)] = y[:len(x)]*b + x; y[len(x):] *= b; return y
norm = lambda x, p=1.: x*p/np.abs(x).max()

# ---------- SFX ----------
def angin():
    n = f(rng.standard_normal((N, 2)), 120, 900)
    lfo = .5+.5*np.sin(2*np.pi*.07*t_all+1.3*np.sin(2*np.pi*.031*t_all)); s = f(rng.standard_normal((N, 2)), 380, 620, 3)
    return norm(n, .5)*(.35+.65*lfo)[:, None] + norm(s, .5)*(lfo**3)[:, None]
def keriut(d=2.4, f0=210, f1=420):  # engsel kayu: letusan stick-slip melalui resonans
    t = T(d); r = np.interp(t, [0, d*.3, d*.6, d], [f0*.18, f1*.22, f0*.25, f1*.3])*(1+.18*np.sin(2*np.pi*2.3*t)+.06*np.cumsum(rng.standard_normal(len(t)))/np.sqrt(len(t)))
    ph = np.cumsum(r)/SR; x = np.diff(np.floor(ph), prepend=0)*(1+.4*rng.standard_normal(len(t))); y = 0
    for fr, q, g in ((430, 14, 1), (910, 18, .8), (1480, 22, .55), (2350, 25, .35), (3300, 25, .15)):
        tt = T(.06); y = y+g*fftconvolve(x, np.sin(2*np.pi*fr*tt)*np.exp(-tt*fr/q*2))[:len(t)]
    return norm(y*np.sin(np.pi*np.clip(t/d, 0, 1))**.5)
def tapak(berat=1.):
    t = T(.5); k = np.sin(2*np.pi*(62*t+9*(1-np.exp(-t*40))))*np.exp(-t*16)
    papan = sum(g*np.sin(2*np.pi*fr*t)*np.exp(-t*dd) for fr, g, dd in ((185, .5, 30), (310, .3, 42), (520, .16, 60)))
    return norm(k*berat+papan+.25*f(nz(.5), 200, 1800)*np.exp(-t*60))
def impak(d=4.):
    t = T(d); s = np.sin(2*np.pi*(30*t+16*(1-np.exp(-t*7))))*np.exp(-t*1.1)
    return norm(np.tanh(1.8*s)+.5*f(nz(d), 40, 400)*np.exp(-t*7)+.16*f(nz(d), 800, 5000)*np.exp(-t*22))
def riser(d):
    t = T(d); u = t/d; x = 0
    for a in (1, 1.06, 1.5, 1.587, 2.12): x = x+np.sin(2*np.pi*np.cumsum(110*a*2**(u*1.6)*(1+.004*np.sin(2*np.pi*6*t)))/SR)
    n = nz(d); return norm((.16*x+.7*f(n, 1200, 7000)*u**2)*u**2.4)
def jeritan(d=1.9):     # jumpscare: gugusan disonan + jeritan bising
    t = T(d); x = 0
    for a in (311, 330, 349, 466, 494, 740, 784, 1245, 1319): x = x+np.sign(np.sin(2*np.pi*np.cumsum(a*(1+.05*np.exp(-t*9)+.012*np.sin(2*np.pi*(7+a%5)*t)))/SR))
    n = f(nz(d), 900, 6500); e = np.minimum(t/.004, 1)*np.exp(-t*2.4)
    return norm(np.tanh((.16*x+.9*n*(1+.6*np.sin(2*np.pi*38*t)))*1.4)*e)
def degup():
    t = T(.7); b = lambda t0, g: g*np.sin(2*np.pi*48*(t-t0))*np.exp(-np.clip(t-t0, 0, None)*17)*(t >= t0); return norm(b(0, 1)+b(.24, .7))
def cengkerik(d):
    t = T(d); g = (np.sin(2*np.pi*t*31) > .1)*(((t*.9) % 1) < .45); return f(np.sin(2*np.pi*4300*t)*g+.6*np.sin(2*np.pi*3850*t)*(np.roll(g, 9000)), 3000, 6000)*.5
def burung(seed):
    r = np.random.default_rng(seed); y = np.zeros(int(1.6*SR)); p = 0
    for _ in range(r.integers(3, 6)):
        d = r.uniform(.07, .16); t = T(d); a, b = r.uniform(2300, 3900, 2); y[p:p+len(t)] += np.sin(2*np.pi*np.cumsum(np.linspace(a, b, len(t)))/SR)*np.sin(np.pi*t/d)**2; p += int((d+r.uniform(.03, .1))*SR)
    return y

mix["sfx"] += angin()*env([(0, .0), (1.2, .34), (18, .30), (42.4, .34), (43.2, .02), (46, .16), (55, .18), (60.5, .50), (63, .34), (68, .14), (71, .08), (98, .05), (120, .03)])[:, None]
letak("sfx", cengkerik(20), 0, .035, -.5); letak("sfx", cengkerik(14), 88, .022, .4)
letak("sfx", gema(keriut(2.6), DEWAN, .5), 6.2, .20, .3)
letak("sfx", gema(keriut(2.2, 170, 350), DEWAN, .5), 24.4, .26, -.4)
letak("sfx", gema(keriut(1.7, 240, 380), BILIK, .5), 63.2, .13, .4)      # "kayu lama"
letak("sfx", impak(), 0.15, .42); letak("sfx", impak(), 8.5, .30); letak("sfx", impak(), 26.9, .34)
# kejutan 1 @15.0  kejutan 2 @41.6
letak("sfx", riser(4.2), 10.8, .34); letak("sfx", gema(jeritan(1.7), DEWAN, .35), 15.0, .62); letak("sfx", impak(5), 15.0, .80); letak("sfx", impak(5), 16.5, .5)
letak("sfx", riser(6.4), 34.7, .32); letak("sfx", gema(jeritan(2.0), DEWAN, .35), 41.6, .78); letak("sfx", impak(5), 41.6, .90)
# tapak kaki: makin dekat, makin laju, makin kuat
w = 29.6; g = .16; s = 1.0; k = 0
while w < 41.0:
    letak("sfx", gema(tapak(.6+g), DEWAN if g < .4 else BILIK, max(.15, .8-g)), w, g, (-1)**k*.25*(1-g)); w += s*(1+.05*rng.standard_normal()); s = max(.42, s*.945); g = min(.72, g*1.10); k += 1
for i, w in enumerate(np.arange(35.5, 41.4, .74)): letak("sfx", degup(), w, .24+.035*i)
def wav(p): return wavfile.read(p)[1].astype(float)
n1, n2 = norm(wav(f"{V}/nama1.wav")), norm(wav(f"{V}/nama2.wav"))
for x, at, g, pan in ((n1, 19.6, .15, -.8), (n1, 24.3, .34, .8), (n2, 25.5, .30, -.7), (n1, 29.4, .22, .9), (n1[::-1], 34.2, .16, -.9), (n2, 38.7, .20, .8), (n1, 40.85, .42, -.95)):
    letak("sfx", gema(x, DEWAN, .55), at, g, pan)
for i in range(9): letak("sfx", burung(i), [98.5, 100.4, 102.9, 104.6, 107.5, 109.7, 112.2, 114.6, 116.9][i], .045, rng.uniform(-.8, .8))

# ---------- MUZIK ----------
def dron():     # dron gelap A1/Bb1 + gesekan disonan
    y = np.zeros((N, 2))
    for i, (fr, g) in enumerate(((55, 1), (55.4, .9), (58.27, .4), (82.4, .4), (110.3, .22), (116.5, .18), (164.8, .06), (174.6, .06))):
        a = g*(.6+.4*np.sin(2*np.pi*(.05+.013*i)*t_all+i)); ph = 2*np.pi*fr*t_all+.8*np.sin(2*np.pi*.11*t_all+i)
        w = np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph); y[:, 0] += a*w*(.5+.4*np.cos(i*2)); y[:, 1] += a*w*(.5-.4*np.cos(i*2))
    return norm(y)
mix["muzik"] += dron()*env([(0, 0), (2, .30), (14.9, .36), (15.4, .42), (20, .26), (34, .32), (41.5, .46), (42.8, .30), (43.4, .0), (45, .20), (50, .26), (60, .26), (67, .18), (72, 0), (120, 0)])[:, None]
def pad(nota, d, g=1.):     # pad tenang, warna lembut
    t = T(d); y = np.zeros((len(t), 2)); e = np.clip(np.minimum(t/2.6, (d-t)/2.6), 0, 1)**1.3
    for m in nota:
        fr = 440*2**((m-69)/12)
        for c, dt in ((0, -.0013), (1, .0013)):
            for h, a in ((1, 1), (2, .28), (3, .10)): y[:, c] += a*np.sin(2*np.pi*fr*h*(1+dt)*t+m+h+.5*np.sin(2*np.pi*.2*t+c))
    return y*e[:, None]*g/len(nota)
def nada(m, d=4.):
    t = T(d); fr = 440*2**((m-69)/12); return (np.sin(2*np.pi*fr*t)+.35*np.sin(4*np.pi*fr*t)*np.exp(-t*2)+.12*np.sin(6*np.pi*fr*t)*np.exp(-t*4))*np.exp(-t*1.1)*np.minimum(t/.012, 1)
AK = [(68.5, (50, 57, 62, 65)), (75, (46, 53, 58, 62)), (81.5, (53, 60, 65, 69)), (88, (48, 55, 60, 64)), (94.5, (50, 57, 62, 65)), (100.5, (46, 58, 62, 65)), (106, (48, 60, 64, 67)), (111.5, (53, 57, 60, 65, 72))]
tenang = np.zeros((N, 2))
for i, (at, no) in enumerate(AK):
    d = (AK[i+1][0]-at if i < 7 else 8.5)+(2.6 if i < 7 else 0); x = pad(no, d); a = int(at*SR); n = min(len(x), N-a); tenang[a:a+n] += x[:n]
for at, m in ((71, 69), (74.2, 65), (77.5, 70), (80.6, 74), (84, 72), (87.3, 69), (90.6, 67), (94.8, 69), (97.9, 74), (100.8, 77), (103.6, 74), (106.3, 76), (109, 79), (111.7, 77), (113.6, 81), (115.4, 84)):
    x = nada(m); a = int(at*SR); n = min(len(x), N-a); tenang[a:a+n, 0] += .22*x[:n]; tenang[a:a+n, 1] += .22*x[:n]
tenang = gema(f(tenang, 60, 3500), DEWAN, .7)[:N]
mix["muzik"] += norm(tenang)*env([(0, 0), (68, 0), (74, .34), (98, .36), (104, .46), (113.5, .60), (117.5, .5), (119.8, 0), (120, 0)])[:, None]
for at, m in ((46.2, 50), (50.4, 57), (53.4, 58), (56.2, 53), (59.6, 52), (62.6, 57), (65.4, 50)): letak('muzik', gema(nada(m+12, 5), DEWAN, .8), at, .16)
letak("sfx", impak(5), 45.6, .22); letak("sfx", impak(5), 109.9, .20)

# ---------- SUARA ----------
J = json.load(open(f"{V}/jadual.json"))
for b in J:
    x = wav(f"{V}/{b['id']}.wav"); x = f(x, 60); x = x+.35*f(x, 3000, 9000)
    letak("suara", gema(x, {"bisik": DEWAN, "seram": DEWAN}.get(b["gaya"], BILIK), {"bisik": .20, "seram": .16, "jelas": .10, "tenang": .13, "tegas": .13}[b["gaya"]]), b["mula"])
# muzik/SFX menunduk di bawah suara
duk = np.ones(N)
for b in J: duk[int((b["mula"]-.15)*SR):int((b["tamat"]+.2)*SR)] = 0
duk = np.convolve(np.pad(duk, 6000, "edge"), np.hanning(12000)/np.hanning(12000).sum(), "same")[6000:6000+N]
M = mix["muzik"]*(.42+.58*duk)[:, None]; F = mix["sfx"]*(.50+.50*duk)[:, None]
akhir = 1.25*mix["suara"]+M*.75+F*.8
akhir *= env([(0, 0), (.02, 1), (119.0, 1), (120, 0)])[:, None]
for n_, x in (("suara", 1.25*mix["suara"]), ("muzik", M*.75), ("sfx", F*.8), ("campuran", akhir)): wavfile.write(f"{OUT}/{n_}.wav", SR, np.clip(x, -4, 4).astype(np.float32))
rms = lambda x: 20*np.log10(np.sqrt((x**2).mean())+1e-9)
for b in J:
    a, z = int(b["mula"]*SR), int(b["tamat"]*SR); print(b["id"], b["gaya"], "suara %.1f dB  latar %.1f dB  beza %.1f"%(rms(1.25*mix["suara"][a:z]), rms((M*.75+F*.8)[a:z]), rms(1.25*mix["suara"][a:z])-rms((M*.75+F*.8)[a:z])))
