"""Takbir (suara AI berbahasa Arab, berlapis seperti jemaah dari jauh) dan semua kesan bunyi disintesis -> takbir.wav, bunyi.wav. python 4b_bunyi.py KERJA"""
import asyncio, json, os, subprocess, sys, edge_tts, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
K = sys.argv[1]; J0 = json.load(open(f"{K}/jadual.json")); J = {b["id"]: b for b in J0["baris"]}; T = J0["T"]; SR = 48000; N = int(T*SR); r = np.random.default_rng(8)
m = lambda i, d=0: J[i]["mula"]+d; e_ = lambda i, d=0: J[i]["tamat"]+d
def bp(x, a, b, n=2): return sosfilt(butter(n, [a, b], "bp", fs=SR, output="sos"), x)
def lp(x, a, n=2): return sosfilt(butter(n, a, "lp", fs=SR, output="sos"), x)
def hp(x, a, n=2): return sosfilt(butter(n, a, "hp", fs=SR, output="sos"), x)
nz = lambda d: r.standard_normal(int(d*SR)); tt = lambda d: np.arange(int(d*SR))/SR
def tepi(x, a=.4, b=.6): x = x.copy(); i, j = int(a*SR), int(b*SR); x[:i] *= np.linspace(0, 1, i); x[-j:] *= np.linspace(1, 0, j); return x
Y = np.zeros((N+SR*8, 2))
def add(t, x, g=1., pan=0.):
    i = int(max(t, 0)*SR); x = x[:len(Y)-i]; Y[i:i+len(x), 0] += g*x*np.sqrt((1-pan)/2)*1.414; Y[i:i+len(x), 1] += g*x*np.sqrt((1+pan)/2)*1.414
def gema(x, d=2.2, a=.02, lo=250, hi=3500):
    q = tt(d); ir = bp(r.standard_normal(len(q))*np.exp(-q*6.9/d)*(q > a), lo, hi); return fftconvolve(x, ir/np.sqrt((ir**2).sum()))

# ---------- takbir ----------
AYAT = "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ. لَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ. اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ."
SUARA = ["ar-SA-HamedNeural", "ar-EG-ShakirNeural", "ar-JO-TaimNeural", "ar-KW-FahedNeural"]
async def tts(v, p):
    f = f"{K}/klip/tak_{v}.mp3"
    if os.path.exists(f): return
    for k in range(6):
        try: await edge_tts.Communicate(AYAT, v, rate="-32%", pitch=f"{p:+d}Hz", proxy=os.environ.get("HTTPS_PROXY")).save(f); return
        except Exception as x: print("ulang", v, repr(x)[:60]); await asyncio.sleep(1+k)
async def semua(): await asyncio.gather(*[tts(v, p) for v, p in zip(SUARA, (-6, 0, -10, 4))])
asyncio.run(semua()); TK = []
for v in SUARA:
    f = f"{K}/klip/tak_{v}.mp3"
    if os.path.exists(f):
        x = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ar",str(SR),"-ac","1","-f","f32le","-"], capture_output=True, check=True).stdout, np.float32).astype(float); k = np.where(abs(x) > .01)[0]; TK.append(x[k[0]:k[-1]+4000])
L = max(map(len, TK)); C = np.zeros(int(L*1.12)+SR)
from scipy.signal import resample
D0 = len(TK[0])
for i, x in enumerate(TK):
    f = f"{K}/klip/_t.wav"; wavfile.write(f, SR, x.astype(np.float32))                    # samakan tempo dengan suara pertama
    x = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-af",f"atempo={np.clip(len(x)/D0, .6, 1.8):.4f}","-ac","1","-f","f32le","-"], capture_output=True, check=True).stdout, np.float32).astype(float)
    o = int([0, .05, .09, .13][i]*SR); C[o:o+len(x)] += x*[1, .7, .6, .6][i]
kering = bp(C, 320, 3000); kering = np.append(kering, np.zeros(int(3.2*SR))); TAK = .55*kering+.9*gema(kering, 3.2)[:len(kering)]; TAK /= np.abs(TAK).max()
Y[:] = 0; add(.4, tepi(TAK, .6, 1), .34, -.2); wavfile.write(f"{K}/takbir_1.wav", SR, Y[:N].astype(np.float32)); X = Y.copy(); print("takbir", round(len(TAK)/SR, 1), "s", len(TK), "suara")
t0 = m("d2", -.1); Y[:] = 0; add(t0, tepi(TAK[:int(9*SR)], .8, 3), .15, .3); X += Y; Y[:] = 0; add(m("f7", .2), tepi(TAK, 1.5, 2), .13, 0); X += Y; wavfile.write(f"{K}/takbir.wav", SR, X[:N].astype(np.float32)); Y[:] = 0

# ---------- blok bunyi ----------
def cengkerik(d):
    q = tt(d); y = np.zeros(len(q))
    for f, p, w in ((4300, 2.1, 38), (4750, 1.63, 33), (3900, 2.7, 29)): y += np.sin(2*np.pi*f*q)*np.clip(np.sin(2*np.pi*w*q), 0, 1)*(np.sin(2*np.pi*q/p+f) > .1)
    return lp(y, 7000)*.3+bp(nz(d), 200, 900)*.10
def burung(d, n):
    y = np.zeros(int(d*SR)+SR)
    for _ in range(n):
        t = r.uniform(0, d-1); f0 = r.uniform(2100, 4200); k = r.integers(2, 6); g = r.uniform(.2, 1); u = r.uniform(.07, .16); s = r.uniform(-1, 1)
        for i in range(k):
            q = tt(u*.8); x = np.sin(2*np.pi*np.cumsum(f0*(1+s*.22*q/u+.05*np.sin(2*np.pi*34*q)))/SR)*np.sin(np.pi*q/(u*.8))**2; a = int((t+i*u)*SR); y[a:a+len(x)] += g*x
    return (y+.25*gema(y, 1.0, hi=6000)[:len(y)])[:int(d*SR)]
def ayam():
    y = []
    for d, a, b in ((.16, 520, 640), (.14, 600, 720), (.22, 700, 860), (.75, 900, 560)):
        q = tt(d); f = np.interp(q, [0, d*.3, d], [a, b if d < .5 else 930, b]); w = 2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*21*q)))/SR; y += [sum(c*np.sin(h*w) for h, c in ((1, .6), (2, 1), (3, .7), (4, .4), (5, .2)))*np.sin(np.pi*np.clip(q/d, 0, 1))**.5, np.zeros(int(.035*SR))]
    y = np.concatenate(y); return .3*np.append(y, np.zeros(SR))+.8*gema(y, 1.6)[:len(y)+SR]
def api(d, kuat=1.):
    y = .5*lp(bp(nz(d), 60, 700), 420)
    for _ in range(int(d*9*kuat)): a = r.integers(0, len(y)-1500); y[a:a+1500] += r.uniform(.3, 2.2)*bp(r.standard_normal(1500), 900, 6500)*np.exp(-np.arange(1500)/SR*r.uniform(180, 700))
    return y
def bungaapi(d): 
    y = .5*hp(nz(d), 3200)*(1+.4*lp(nz(d), 18)*20)
    for _ in range(int(d*42)): a = r.integers(0, len(y)-700); y[a:a+700] += r.uniform(.4, 2)*hp(r.standard_normal(700), 2500)*np.exp(-np.arange(700)/SR*900)
    return y
def letup(): q = tt(.5); y = np.sin(2*np.pi*(140*q-90*q*q))*np.exp(-q*26)+.9*bp(nz(.5), 300, 5000)*np.exp(-q*60); return .5*np.append(y, np.zeros(SR))+.5*gema(y, 1.3)[:len(y)+SR]
def jahit(d):
    y = np.zeros(int(d*SR)); t = 0.
    while t < d-.1: q = tt(.05); x = bp(nz(.05), 700, 3800)*np.exp(-q*120)+.5*np.sin(2*np.pi*210*q)*np.exp(-q*70); a = int(t*SR); y[a:a+len(x)] += x*r.uniform(.7, 1); t += .085*(1+.25*np.sin(t*2.2))
    return y
def riuh(d):          # orang ramai dari jauh: hingar berbentuk forman
    y = np.zeros(int(d*SR))
    for _ in range(16): f = r.uniform(300, 1700); y += bp(nz(d), f, f*1.35)*np.clip(lp(nz(d), 4)*60*r.uniform(.6, 1.2)+.3, 0, 1.6)
    return .3*y
def pasir(d, tempo=2.1):
    y = np.zeros(int(d*SR)+SR); t = .1
    while t < d-.3: q = tt(.17); a = int(t*SR); y[a:a+len(q)] += bp(nz(.17), 500, 3600)*np.sin(np.pi*q/.17)**2*r.uniform(.5, 1); t += 1/tempo/2*r.uniform(.8, 1.15)
    return y[:int(d*SR)]
def klik_lama(): q = tt(.42); y = np.zeros(len(q)); [y.__setitem__(slice(int(a*SR), int(a*SR)+2400), y[int(a*SR):int(a*SR)+2400]+g*(bp(r.standard_normal(2400), f, f*4)*np.exp(-np.arange(2400)/SR*150))) for a, g, f in ((0, 1.4, 700), (.07, 1, 1200), (.11, .8, 500), (.24, .5, 900))]; return y
def klik_fon(): q = tt(.12); return bp(nz(.12), 1800, 7000)*(np.exp(-q*160)+.7*np.exp(-np.abs(q-.05)*260))
def ting(fs, j=.09, d=.7):
    y = np.zeros(int((d+j*len(fs))*SR)+10)
    for i, f in enumerate(fs): q = tt(d); a = int(i*j*SR); y[a:a+len(q)] += (np.sin(2*np.pi*f*q)+.25*np.sin(4*np.pi*f*q))*np.exp(-q*8)*np.clip(q/.003, 0, 1)
    return y
def syiling(): y = np.zeros(int(.6*SR)); q = tt(.5); f = r.uniform(3800, 5200); y[:len(q)] = sum(c*np.sin(2*np.pi*f*h*q) for h, c in ((1, 1), (1.47, .7), (2.09, .5)))*np.exp(-q*14); return y
def hanyun(d=.7): q = tt(d); x = nz(d); f = .5-.5*np.cos(2*np.pi*q/d); return bp(x, 250, 2600)*f**2
def kereta(d): q = tt(d); return (lp(nz(d), 160)*3+bp(nz(d), 200, 1400)*.35+.12*np.sin(2*np.pi*78*q))
def mancis(): q = tt(1.1); return hp(nz(1.1), 1500)*(np.exp(-q*30)+.9*np.clip(q/.12, 0, 1)*np.exp(-np.clip(q-.12, 0, 9)*5))

# ---------- susunan ----------
add(0, tepi(cengkerik(m("a2")+2), 1.2, 4), .055, .2); add(0, tepi(burung(m("b1")+1, 70), 2, 2), .05, -.3); add(1.5, ayam(), .055, -.6); add(m("a2", 1.0), ayam(), .035, .7)
add(e_("a2", .35), hanyun(1.0), .16); add(e_("a2", .75), ting([523, 784, 1047], .12, 1.6), .045)
add(m("b1", -.4), tepi(cengkerik(10.5), .6, 1), .040, .3); add(m("b1", -.1), tepi(jahit(3.6), .2, .5), .085, .15)
add(m("b3", -.3), tepi(burung(6.6, 26), .5, .8), .045, .4); add(m("b4", 0), tepi(lp(nz(2.6), 600)*np.sin(np.pi*tt(2.6)/2.6)**2, .3, .5), .10, -.2)
add(m("b5", .1), ting([880, 1175], .11, .6), .055, .3); add(m("b5", -.25), hanyun(), .13); add(m("b6", -.3), tepi(riuh(3.4), .4, .6), .10); add(m("b7", 1.5), ting([1319], .1, .4), .035, .3)
add(m("c1", -.5), tepi(cengkerik(e_("c4")-m("c1")+2.2), .8, 1), .050, -.2); add(m("c1", .15), mancis(), .10, .1); add(m("c1", .5), tepi(api(2.6, .4), .3, .5), .08); add(m("c2", -.3), tepi(api(3.6, 1.4), .3, .5), .20, .1)
q = tt(3.4); add(m("c3", -.45), tepi((hp(nz(3.4), 1800)*.35+(r.random(len(q)) > .9996)*4*r.standard_normal(len(q))), .2, .4), .035)          # desis radio lama
add(m("c4", -.5), tepi(bungaapi(e_("c4")-m("c4")+1.8), .4, .8), .055, .2)
for t, p in ((.5, -.7), (1.6, .6), (2.7, -.3), (3.9, .8)): add(m("c4", t), letup(), .045, p)
add(m("c5", -.3), hanyun(), .13); add(m("c5", 1.6), klik_fon(), .12, .2); add(m("c5", 3.0), klik_fon(), .10, .2); add(m("c6", .3), ting([988, 1319], .08, .4), .035, -.3)
for i in range(9): add(m("c7", .1+i*.36*(1-.03*i)), ting([1047+60*(i % 3), 1568], .06, .35), .030+.002*i, (-1)**i*.5)
add(m("d1", -.5), tepi(burung(m("d3")-m("d1")+5.8, 60), .8, 1), .042, -.3); add(m("d2", -.2), pasir(2.6), .06, 0); add(e_("d3", -2.55), klik_lama(), .24, .1); add(e_("d3", -2.5), hanyun(.5), .06)
add(m("d4", -.25), hanyun(), .13)
for i in range(11): add(m("d4", .25+i*.17), klik_fon(), .085, r.uniform(-.5, .5))
add(m("d5", -.35), tepi(kereta(3.1), .5, .7), .16); add(m("d6", -.35), ting([784, 988, 1175, 988], .13, .5), .045, .2)
add(m("e1", -.4), tepi(burung(e_("e2")-m("e1")+1, 44), .5, .8), .040, .4)
for i in range(7): add(m("e2", .2+i*.33), syiling(), .022, r.uniform(-.4, .4))
add(m("e3", -.25), hanyun(), .13); add(m("e4", 1.55), ting([1568], .1, .25), .05); add(m("e4", 2.35), ting([1047, 1319, 1568], .08, .8), .055)
add(m("f1", -.8), tepi(burung(m("f3")-m("f1")+.6, 34), 1, 2), .028, -.4); add(m("f4", -.3), tepi(burung(T-m("f4"), 80), 2, 3), .026, .3)
wavfile.write(f"{K}/bunyi.wav", SR, Y[:N].astype(np.float32)); print("puncak bunyi", np.abs(Y).max().round(3))
