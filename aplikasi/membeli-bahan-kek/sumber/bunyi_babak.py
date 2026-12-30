"""Kesan bunyi setiap babak: loceng pintu, barang masuk troli, mesin wang. Semua disintesis."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(12); kt = lambda i, w: next(a for q, a, b in K[i]["kata"] if q.lower() == w)
    bising = lambda d, a, b: Y.bp(R.normal(size=int(d*SR)), a, b)
    def bip(f=1650, d=.11): u = Y.T(d); return (np.sin(2*np.pi*f*u)+.25*np.sin(4*np.pi*f*u))*np.minimum(1, np.minimum(u, d-u)*250)
    def pintu(): x = np.zeros(int(1.6*SR)); [np.add.at(x, np.arange(int(q*SR), int(q*SR)+int(1.0*SR)), Y.loceng(f, 1.0, .6)) for q, f in ((0, 1568), (.22, 1175))]; return x
    def dawai(): u = Y.T(.35); return sum(np.sin(2*np.pi*f*u)*a for f, a in ((2150, .5), (3320, .35), (4870, .22)))*np.exp(-u*16)+bising(.35, 1500, 7000)*np.exp(-u*30)
    def kicau(a, b, s=1.8, g=.07):
        for t in np.arange(a+.2, b-.8, s):
            f = R.uniform(3000, 4200); p = R.uniform(-.6, .6); [L.append((Y.cicip(f*R.uniform(.93, 1.07), R.uniform(.07, .13), R.uniform(-.3, .4)), float(t+j*.14), g, p)) for j in range(int(R.integers(2, 5)))]
    def langkah(a, b, s=.36, g=.10): [L.append((Y.langkah(), float(t), g*R.uniform(.6, 1), R.uniform(-.3, .3))) for t in np.arange(a+.2, b-.2, s)]
    a, b = V["buka"]; kicau(a, B["b3"], 1.7, .08); L += [(Y.kilau(8, 1175), a+.2, .12), (Y.boing(), B["b2"]+.35, .12), (Y.boing(), B["b2"]+1.55, .10), (Y.desir(.8, 500, 6000), B["b3"]-.2, .16), (Y.kilau(9, 1175), B["b3"]+.8, .15)]; langkah(B["b3"], b)
    a, b = V["kenal"]; L += [(pintu(), a+.05, .13), (Y.desir(.6), B["k2"]-.15, .11), (Y.kilau(8, 1319), B["k2"]+.7, .12)]
    for i in range(1, 11): a = V[f"o{i}"][0]; L += [(Y.kilau(7, 1175+i*30), a+.25, .07)]
    a = V["o6"][0]; L += [(Y.pop(300, .16), a+1.4, .05), (Y.pop(340, .16), a+3.4, .05)]
    a = V["o10"][0]; L += [(bip(), a+1.6, .03), (bip(), a+3.2, .03)]
    a, b = V["masuk"]; L += [(Y.pop(460), a+.3, .13), (Y.kilau(8, 1175), K["r1"]["tamat"]+.1, .13)]
    a, b = V["a1"]; langkah(a, b); kicau(a, b, 2.1, .05); L += [(pintu(), b-1.5, .07)]
    a, b = V["a2"]; L += [(Y.kilau(7, 1319), kt("a2", "bahan")-.1, .08)]
    for w in ("telur", "mentega", "gula", "esen", "tepung"): L += [(Y.pop(520+40*len(w)), kt("a3", w)-.12, .14)]
    for w in ("belon", "topeng"): L += [(Y.pop(520), kt("a4", w)-.12, .15), (Y.kilau(6, 1319), kt("a4", w)+.2, .06)]
    a, b = V["a5"]
    for i in range(6): m = a+.45+i*.72; L += [(Y.desir(.45, 700, 6000), m, .07, .2), (dawai(), m+.66, .09, .1), (Y.blok(), m+.66, .16, .1)]
    a, b = V["a6"]; L += [(bip(), a+.5+q*.55, .045, -.3) for q in range(3)]+[(bip(1975, .18), kt("a6", "bayaran")+.55, .06, -.2), (Y.loceng(2093, .9, .8), kt("a6", "bayaran")+.85, .10)]
    a, b = V["latih"]; L += [(Y.pop(460), a+.35, .12), (Y.kilau(8, 1175), K["l0"]["tamat"]+.1, .13)]
    a, b = V["teka"]; L += [(Y.boing(), a+t, .10) for t in (.1, 1.0)]+[(Y.desir(.5), K["t1"]["tamat"], .13), (Y.kilau(9, 1175), K["t1"]["tamat"]+.3, .15)]
    a, b = V["cabar"]; L += [(Y.desir(.6, 700, 6000), a+.05, .16), (Y.kilau(9, 1047), a+.6, .15)]
    a, b = V["tutup"]; langkah(a, B["z2"]-1); L += Y.tahniah(a+.1, .20)+[(pintu(), a+.2, .08), (Y.kilau(8), B["z2"]+.2, .10), (Y.desir(.7, 500, 7000), B["z3"]+.1, .14)]; kicau(a, B["z3"], 2.2, .05); z = K["z3"]["tamat"]; L += Y.tahniah(z+.1, .24)+Y.tepukan(z+.2, 3.4, .18)+[(Y.kilau(9, 1175), z+1.4, .15)]
    return L
