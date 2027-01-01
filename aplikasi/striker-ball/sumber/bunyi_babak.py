"""Bunyi kesan bagi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(60); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def alam(i, g=.018, b=.5):   # angin lembut dan burung; hujung bersambung semula ke awal
        a, z = V[i]; d = z-a; f = int(.6*SR); n = int(d*SR); x = Y.bp(R.normal(size=n+f+9), 700, 4200); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); L.append((y, a, g))
        for t in np.arange(a+.5, z-.9, 2.4/b): f0 = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f0*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .024, p)) for j in range(int(R.integers(2, 4)))]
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
    lantun = lambda t, g=.26, p=0: (L.append((Y.blok(), t, g*.7, p)), pop(t, 150, g, p))   # bola melantun
    tangkap = lambda t, g=.22: (pop(t, 196, g), L.append((Y.blok(), t, g*.5)))
    def tiup(t, d=.55, g=.07):   # wisel
        n = int(d*SR); x = np.arange(n)/SR; y = np.sin(2*np.pi*(2350+70*np.sin(2*np.pi*24*x))*x)*np.minimum(1, np.minimum(x/.02, (d-x)/.06)); L.append((y, t, g))
    a, z = V["buka"]; [lantun(a+.95*j+.02, .24, -.6+.35*j) for j in range(1, 5)]; kil(a+1.2, 988, .07, 12); langkah(a+4.1, a+5.0, .22, .10); kil(M("b2"), 1175, .08, 9); t = B["b3"]+.2; sorak(t, .19); [lompat(t+.3+.5*j, .08, (-.5, .5)[j % 2]) for j in range(6)]
    langkah(M("w1"), B["w3"]-.1, .30, .11); [desir(t, .07, .5) for t in np.arange(M("w3"), V["panas"][1]-.5, 1.18)]
    sorak(kt("s0", "lapan"), .12); langkah(B["s1"]+.3, B["s1"]+2.4, .24, .10); desir(M("s2")+.3, .08, .5); kil(kt("s3", "sebiji"), 1175, .10, 9); tangkap(kt("s3", "sebiji")+.45)
    for i, f in (("c1", 440), ("c2", 523), ("c3", 622)): pop(M(i)-.1, f, .20)
    bal = lambda t: (desir(t-.1, .10, .45), tangkap(t+.85))
    bal(B["c2"]+1.25); bal(M("c3")+.55); kil(M("c3")+1.5, 1319, .11, 12); [bal(float(t)) for t in np.arange(B["c4"]+.15, V["cara"][1]-.9, 1.25)]
    pop(M("r0")-.1, 392, .18); t = kt("r1", "rendah")-.1; bal(t); bal(t+1.75); pop(M("r2")-.3, 262, .18); pop(M("r2")-.14, 220, .18); kil(M("r3"), 1047, .08, 8)
    tiup(V["main"][0]+.15, .75); [(bal(T(f"m{i}")+.42), pop(M(f"m{i}")-.08, 440+22*i, .10)) for i in range(1, 9)]; t = M("m9"); sorak(t, .18); tepuk(t+.5, 2.4, .10)
    t = kt("j0", "undur"); langkah(t, t+1.1, .28, .11); desir(T("j1r")+.35, .11, .6); tangkap(T("j1r")+1.30); kil(T("j1r")+1.4, 1175, .09, 9); t = kt("j2", "dekatkan"); langkah(t, t+1.1, .28, .10)
    L.append((Y.desir(2.2, 300, 2200), kt("t1", "tarik"), .05)); L.append((Y.desir(2.6, 250, 1600), M("t2")+.2, .06))
    a, z = V["cabar"]; sorak(a+.5, .17); [lompat(a+.5+.5*j, .07, (-.5, .5)[j % 2]) for j in range(int((z-a-1)/.5))]
    a = V["tutup"][0]; tepuk(a+.3, 2.6, .10); sorak(a+.5, .15); kil(M("z2"), 988, .08, 9); t = B["z3"]; sorak(t+.3, .20); [lompat(t+.5+.5*j, .08, (-.5, .5)[j % 2]) for j in range(8)]; tepuk(t+2.4, 2.6, .10)
    return L
