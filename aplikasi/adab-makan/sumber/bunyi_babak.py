"""Bunyi kesan bagi setiap babak (air sinki, gosokan, pinggan, langkah, kunyahan dan ganjaran); semuanya disintesis oleh enjin/audio/bunyi.py. Babak doa sengaja dibiarkan tenang."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(52); T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def alam(i, g=.016, b=.45):   # angin lembut dan burung di luar tingkap; hujung bersambung semula ke awal
        a, z = V[i]; d = z-a; f = int(.6*SR); n = int(d*SR); x = Y.bp(R.normal(size=n+f+9), 700, 4200); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); L.append((y, a, g))
        for t in np.arange(a+.5, z-.9, 2.4/b): f0 = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f0*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .020, p)) for j in range(int(R.integers(2, 4)))]
    kil = lambda t, a=1175, g=.10, n=8: L.append((Y.kilau(n, a), t, g))
    lompat = lambda t, g=.09, p=0: L.append((Y.boing(), t, g, p))
    pop = lambda t, f=440, g=.18, p=0: L.append((Y.pop(f, .16), t, g, p))
    desir = lambda t, g=.10, d=.55: L.append((Y.desir(d, 400, 4500), t, g))
    sorak = lambda t, g=.16: L.extend(Y.tahniah(t, g))
    tepuk = lambda t, d=1.8, g=.10: L.extend(Y.tepukan(t, d, g))
    langkah = lambda a, z, s=.24, g=.10: [L.append((Y.langkah(), float(t), g, .1)) for t in np.arange(a, z, s)]
    mamah = lambda a, z, g=.07, s=.36: [L.append((Y.bp(R.normal(size=int(.08*SR)), 400, 2400)*np.exp(-np.arange(int(.08*SR))/SR*45), float(t), g*R.uniform(.7, 1), .1)) for t in np.arange(a, z, s)]
    def air(a, z, g=.035): n = int((z-a)*SR); u = np.arange(n)/SR; L.append((Y.bp(R.normal(size=n), 500, 6800)*(.8+.2*np.sin(2*np.pi*u*3.1))*np.minimum(1, np.minimum(u, (z-a)-u)*4), a, g, -.15)); [L.append((Y.pop(R.uniform(420, 900), .08), float(t), .035, R.uniform(-.4, .2))) for t in np.arange(a+.2, z-.1, .21)]
    def gosok(a, z, g=.05): [L.append((Y.bp(R.normal(size=int(.16*SR)), 1400, 5200)*np.sin(np.linspace(0, np.pi, int(.16*SR))), float(t), g*R.uniform(.7, 1), -.1)) for t in np.arange(a, z, .24)]
    def seramik(t, g=.10, p=0): u = Y.T(.5); L.append((sum(np.sin(2*np.pi*f*u)*np.exp(-u*d)*q for f, d, q in ((1870, 11, 1), (2950, 15, .6), (4410, 20, .35))), t, g, p))
    for i in V:
        if not i.startswith(("latar", "pesta")): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
        alam(i, .012 if i == "doa" else .015)
    # 1. pengenalan
    a, z = V["buka"]; kil(a+.3, 988, .11, 12); [lompat(a+.5+.5*j, .08, (-.5, 0, .5)[j % 3]) for j in range(7)]; langkah(B["b1"], B["b1"]+1.0, .27, .10); kil(kt("b2", "adab"), 1175, .09, 9); langkah(B["b3"], B["b3"]+.75, .15, .13); lompat(B["b3"]+.85, .12); desir(B["b4"], .12, .4); pop(B["b4"]+.55, 262, .24); pop(B["b5"]+.1, 523, .14); kil(B["b6"]+.3, 1175, .07)
    t = B["b7"]; sorak(t, .18); kil(t+.6, 1319, .11, 10); [lompat(t+.3+.52*j, .07, (-.4, .4)[j % 2]) for j in range(9)]; tepuk(t+2.2, 3.0, .09)
    # 2. basuh tangan
    a, z = V["basuh"]; air(a+.1, B["t4"]-.05); gosok(a+.6, B["t4"]-.3); pop(kt("t2", "sabun")-.1, 660, .20); kil(kt("t2", "sabun"), 1319, .07, 7); t = B["t4"]; kil(t+.1, 1319, .13, 12); sorak(T("t4")-.1, .14)
    # 3. duduk
    a, z = V["duduk"]; pop(a+.5, 196, .16, -.3); pop(a+.75, 220, .16, .3); langkah(B["d2"], B["d3"]-.1, .40, .12); t = kt("d2", "berdiri")-.3; pop(t, 165, .30); pop(t+.14, 131, .28); kil(T("d3")-.2, 1175, .10, 9)
    # 4. doa: tenang
    kil(B["o1"]+.3, 988, .06, 8); kil(T("o4")+.2, 1175, .05, 9)
    # 5. makan
    a, z = V["makan"]; sorak(B["m1"]+.1, .14); [(seramik(t, .05, R.uniform(-.4, .4)), mamah(t+1.0, t+2.2, .06)) for t in np.arange(B["m2"]+.9, B["m4"]-1.5, 3.0)]; mamah(B["m4"]+.1, B["m5"]-.1, .07, .42); t = B["m5"]; seramik(t+.1, .09); kil(t+.25, 1319, .12, 11); lompat(kt("m5", "jangan"), .08)
    # 6. selepas makan
    a, z = V["selepas"]; kil(B["s2"], 1175, .10, 12); sorak(T("s2")-.05, .10); air(B["s3"]+.02, z-.35); gosok(B["s3"]+.1, B["s4"]-.1); [seramik(t, .04, -.1) for t in np.arange(B["s3"]+.5, B["s4"]-.3, 1.1)]; seramik(B["s4"]+.1, .09); kil(B["s4"]+.2, 1319, .13, 12); tepuk(T("s4"), 1.4, .08)
    # 7. urutan
    for j in range(1, 6): t = B[f"u{j}"]; desir(t-.05, .08, .4); pop(t+.12, (392, 440, 494, 587, 659)[j-1], .26)
    air(B["u1"], B["u2"]-.05, .03); gosok(B["u1"]+.1, B["u2"]-.2, .04); mamah(B["u4"]+1.2, B["u5"]-.2, .06); air(B["u5"], V["urutan"][1]-.3, .03); gosok(B["u5"]+.1, V["urutan"][1]-.5, .04); sorak(T("u5"), .15)
    # 8. kepentingan
    pop(B["p0"]+.4, 330, .14); [(kil(B[i]+.1, a, .09, 9), lompat(B[i]+.5, .07, p)) for i, a, p in (("p1", 988, -.3), ("p2", 1175, 0), ("p3", 1319, .3))]; tepuk(T("p3")-.1, 1.5, .09)
    # 9. cabaran dan penutup
    t = B["c0"]; sorak(t, .17); [lompat(t+.3+.5*j, .07, (-.4, .4)[j % 2]) for j in range(9)]; a, z = V["tutup"]; sorak(a+.3, .16); tepuk(a+.5, B["z2"]-a-.6, .09); kil(B["z2"]+.3, 1175, .07, 9); seramik(B["z3"]+.5, .05); mamah(B["z3"]+1.5, B["z4"]-.3, .05)
    t = B["z4"]; sorak(t+.1, .19); tepuk(t+1.0, 4.2, .11); [lompat(t+.3+.52*j, .06, (-.4, .4)[j % 2]) for j in range(8)]; kil(t+1.8, 1319, .11, 12); sorak(t+3.1, .12)
    return L
