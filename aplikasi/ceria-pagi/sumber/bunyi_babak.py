"""Kesan bunyi setiap babak: kicauan burung, air, mesin rumput, kucing. Semua disintesis; bunyi latar klip bergelung bersambung tanpa jurang."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; k = lambda i: K[i]["mula"]; SR = Y.SR; L = []; R = np.random.default_rng(11)
    def putar(f, d, x=.4): n, m = int(d*SR), int(x*SR); s = f(d+x); s = s[:n+m].copy(); u = np.linspace(0, 1, m); s[:m] = s[:m]*np.sqrt(u)+s[n:n+m]*np.sqrt(1-u); return s[:n]
    bising = lambda d, a, b: Y.bp(R.normal(size=int(d*SR)), a, b)
    def air(d): return bising(d, 500, 3800)*(1+.25*np.sin(2*np.pi*7.3*Y.T(d)))*.7+bising(d, 220, 700)*.8
    def sembur(d): return bising(d, 2200, 9000)*(1+.15*np.sin(2*np.pi*11*Y.T(d)))
    def enjin(d): u = Y.T(d); p = 2*np.pi*np.cumsum(58+1.6*np.sin(2*np.pi*.5*u)+.8*np.sin(2*np.pi*1.5*u))/SR; s = sum(np.sin(p*h+h)*a for h, a in ((1, .7), (2, 1), (3, .7), (4, .55), (6, .35), (8, .2))); return np.tanh(s*.9)*.5+bising(d, 700, 3200)*(.35+.25*np.sin(p))
    def angin(d): return bising(d, 200, 900)
    def meow(f=560, d=.62): u = Y.T(d); q = u/d; p = 2*np.pi*np.cumsum(f*(1+.42*np.sin(np.pi*q**.7)))/SR; return (np.sin(p)+.5*np.sin(2*p)+.28*np.sin(3*p)*np.sin(np.pi*q))*np.sin(np.pi*q)**.8
    def cip(t, g=.12, p=0): f = R.uniform(3000, 4300); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .13), R.uniform(-.35, .4)), t+j*R.uniform(.12, .17), g*R.uniform(.7, 1), p)) for j in range(int(R.integers(2, 5)))]
    def kicau(a, b, s=1.3, g=.10): [cip(float(t+R.uniform(0, s*.5)), g, R.uniform(-.7, .7)) for t in np.arange(a+.15, b-.9, s)]
    def titis(a, b, g=.06): [L.append((Y.pop(R.uniform(500, 1100), .05), float(t), g*R.uniform(.4, 1), R.uniform(-.4, .4))) for t in np.sort(R.uniform(a, b-.1, int((b-a)*7)))]
    a, b = V["buka"]; kicau(a, b, 1.5, .10); L += [(putar(angin, b-a), a, .025), (Y.desir(.7, 500, 7000), a+.1, .16), (Y.kilau(9, 1175), a+.6, .14), (Y.pop(440), a+2.0, .16)]
    a, b = V["kenal"]; L += [(Y.kilau(7), a+.3, .08)]+[(Y.pop(480+30*i), k(f"k{i}")-.12, .18) for i in range(1, 6)]; L += [(Y.blok(), float(t), .09*R.uniform(.5, 1), R.uniform(-.4, .4)) for t in np.arange(B["k0"]+.3, B["k1"]-.2, .42)]; L += Y.tahniah(B["k5"]+.4, .12)
    a, b = V["tamu"]; L += [(Y.blok(), float(t+R.uniform(0, .1)), .07*R.uniform(.5, 1), R.uniform(-.4, .4)) for t in np.arange(a+.2, b-.3, .62)]+[(meow(), a+3.4, .035, .2)]
    a, b = V["pagi"]; kicau(a, b, .9, .13); L += [(putar(angin, b-a), a, .025), (Y.kilau(9, 1175), a+.5, .13), (Y.desir(.5), B["g2"]-.1, .10)]
    a, b = V["f1"]; [cip(a+i*2+t, .20, p) for i in range(3) for t, p in ((.30, -.5), (.95, .1), (1.5, .5))]
    for i in ("f2", "f3", "f6", "f7", "f9"): a, b = V[i]; kicau(a, b, 1.7, .08); L += [(putar(angin, b-a), a, .02)]
    a = V["f2"][0]; L += [(Y.kilau(6, 1319), a+.4, .07)]
    a = V["f3"][0]; L += [(Y.langkah(), a+2.5, .55), (Y.blok(), a+2.53, .10), (Y.kilau(6, 1319), a+2.8, .08)]
    a, b = V["f4"]; L += [(putar(air, b-a), a, .16)]; titis(a, b, .07)
    a, b = V["f5"]; L += [(putar(sembur, b-a), a, .10), (putar(air, b-a), a, .05)]; titis(a, b, .05); kicau(a, b, 2.4, .05)
    a, b = V["f6"]; L += [(putar(sembur, b-a), a, .035)]; titis(a, b, .06)
    a = V["f7"][0]; [cip(a+t, .14, .4) for t in (.3, 1.8, 3.3, 4.8)]
    a, b = V["f8"]; L += [(putar(enjin, b-a), a, .15), (putar(sembur, b-a), a, .015)]
    a = V["f9"][0]; L += [(meow(600), a+1.2, .10, -.2), (meow(660, .5), a+4.2, .08, .2)]
    a, b = V["jom"]; kicau(a, b, 2.2, .05); L += [(Y.pop(460), B["j1"]+.55, .16), (Y.pop(520), B["j2"]+.25, .16), (Y.desir(.5), B["j3"]+.1, .13), (Y.kilau(9, 1175), B["j3"]+.7, .14)]
    for i in ("dgrK", "dgrA"): a, b = V[i]; kicau(a, b, 1.8, .035)
    a, b = V["teka"]; L += [(Y.boing(), a+t, .10) for t in (.1, 1.0)]+[(Y.desir(.5), B["t1"]+.9, .14), (Y.kilau(9, 1175), B["t1"]+1.5, .15)]
    a, b = V["cabar"]; L += [(Y.desir(.6, 700, 6000), a+.05, .16), (Y.kilau(9, 1047), a+.6, .15), (Y.boing(), B["c1"]+1.3, .10)]
    a, b = V["tutup"]; L += Y.tahniah(a+.1, .22)+Y.tepukan(a+.3, 3.4, .16)+[(Y.kilau(8), B["z2"]+.2, .10), (Y.desir(.7, 500, 7000), B["z3"]+.1, .15)]; kicau(a+4, B["z3"], 2.0, .05); z = K["z3"]["tamat"]; L += Y.tahniah(z+.1, .24)+Y.tepukan(z+.2, 3.2, .18)+[(Y.kilau(9, 1175), z+1.4, .15)]
    return L
