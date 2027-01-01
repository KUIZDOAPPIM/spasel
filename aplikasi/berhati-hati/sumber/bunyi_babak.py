"""Bunyi kesan bagi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(62); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def alam(i, g=.018, b=.5):   # angin lembut dan burung; hujung bersambung semula ke awal
        a, z = V[i]; d = z-a; f = int(.6*SR); n = int(d*SR); x = Y.bp(R.normal(size=n+f+9), 700, 4200); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); L.append((y, a, g))
        for t in np.arange(a+.5, z-.9, 2.4/b): f0 = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f0*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .024, p)) for j in range(int(R.integers(2, 4)))]
    Z = T
    kil = lambda t, a=1175, g=.10, n=8: L.append((Y.kilau(n, a), t, g))
    lompat = lambda t, g=.10, p=0: L.append((Y.boing(), t, g, p))
    pop = lambda t, f=440, g=.18, p=0: L.append((Y.pop(f, .16), t, g, p))
    desir = lambda t, g=.12, d=.55: L.append((Y.desir(d, 400, 4500), t, g))
    sorak = lambda t, g=.17: L.extend(Y.tahniah(t, g))
    tepuk = lambda t, d=1.8, g=.10: L.extend(Y.tepukan(t, d, g))
    langkah = lambda a, z, s=.24, g=.09: [L.append((Y.langkah(), float(t), g, .1)) for t in np.arange(a, z, s)]
    def ketuk(t, g=.30, p=0): L.append((Y.blok(), t, g, p)); pop(t, 170, g*.8, p)
    def awas(t, g=.15): pop(t, 330, g); pop(t+.16, 262, g)   # nada amaran lembut, tidak menakutkan
    for i in V:
        if not i.startswith(("latar", "pesta")): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
        if i in (*V,): alam(i, .016, .55)
    a, z = V["buka"]; langkah(a+.3, B["b1"]-.2, .30, .07); kil(a+1.0, 988, .07, 12); langkah(B["b1"], B["b1"]+.9, .22, .10); t = B["b2"]; sorak(t+.2, .15); [lompat(t+.3+.48*j, .08, (-.5, .5)[j % 2]) for j in range(4)]; t = M("b3"); pop(t-.1, 523, .18); t = Z("b3")+.2; sorak(t, .19); kil(t, 1175, .11, 14); [lompat(t+.3+.5*j, .08, (-.5, .5)[j % 2]) for j in range(6)]
    langkah(B["k1"], M("k1")+.3, .17, .13); pop(M("k1")+.25, 262, .20); pop(kt("k1n", "tidak"), 220, .20); pop(M("k2")-.1, 330, .18); pop(kt("k2n", "tidak"), 220, .20); [lompat(B["k3"]+.3+.5*j, .08, (-.5, .5)[j % 2]) for j in range(3)]; desir(Z("k3")+.1, .10, .5); langkah(B["k3n"], B["k3n"]+1.5, .28, .11); pop(B["k3n"]+1.72, 147, .26); kil(B["k3n"]+1.9, 1175, .11, 12)
    for i, f in enumerate((440, 494, 554, 622), 1): pop(M(f"n{i}")-.1, f, .20)
    kil(M("n0")-.3, 988, .08, 10); langkah(B["n1"]+.2, B["n2"]-.3, .32, .11); pop(kt("n2", "ikut"), 659, .12); [pop(B["n3"]+1.0+1.1*j, 1250, .05, (-.4, .4)[j % 2]) for j in range(7)]; t = kt("n4", "buang"); desir(t, .10, .5); [pop(t+.45+.09*j, 330-20*j, .10) for j in range(4)]; t = kt("n4", "letak"); pop(t+.85, 196, .20); L.append((Y.desir(.7, 500, 2600), t+.9, .07)); kil(t+1.1, 1319, .11, 14)
    pop(M("n5")-.1, 698, .20); pop(M("t1")-.1, 523, .14); t = kt("t2", "letak"); desir(t-.1, .10, .5); pop(t+.3, 160, .28); kil(t+.5, 1175, .10, 10); pop(M("t3")-.1, 262, .18); t = kt("t3", "jauhi"); langkah(t, t+1.2, .30, .11)
    a = V["gaya"][0]; tepuk(a+.4, 3.8, .10)
    for q in "lm":
        for i, f in enumerate((523, 587, 659, 698, 784), 1): t = M(f"{q}{i}"); pop(t-.08, f, .22); tepuk(t+.55, .5, .09)
        langkah(M(q+"1"), B[q+"2"], .28, .10)
    t = M("l6"); sorak(t, .17); [lompat(t+.3+.5*j, .08, (-.5, .5)[j % 2]) for j in range(5)]; sorak(Z("m5")+.1, .20); kil(Z("m5")+.1, 1319, .12, 16)
    kil(M("p0"), 988, .08, 10); [desir(float(t), .05, .28) for t in np.arange(B["p1"]+.2, B["p2"]-1.3, .36)]; kil(B["p2"]-1.1, 1175, .11, 12); t = M("p2"); desir(t+.6, .12, .9); pop(t+2.0, 330, .22, -.3); pop(t+2.2, 370, .22, .3); sorak(M("p3"), .15); kil(M("p3")+.1, 1175, .10, 12)
    a, z = V["cabar"]; sorak(a+.5, .17); [lompat(a+.5+.5*j, .07, (-.5, .5)[j % 2]) for j in range(int((z-a-1)/.5))]
    a = V["tutup"][0]; tepuk(a+.3, 2.6, .10); sorak(a+.5, .15); kil(M("z2"), 988, .08, 9); t = B["z3"]; sorak(t+.3, .20); [lompat(t+.5+.5*j, .08, (-.5, .5)[j % 2]) for j in range(8)]; tepuk(t+2.4, 2.6, .10)
    return L
