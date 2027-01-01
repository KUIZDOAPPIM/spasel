"""Bunyi kesan bagi setiap babak (wisel, langkah larian, kad, bakul, sorakan); semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(53); T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def alam(i, g=.018, b=.6):   # angin padang dan burung; hujung bersambung semula ke awal
        a, z = V[i]; d = z-a; f = int(.6*SR); n = int(d*SR); x = Y.bp(R.normal(size=n+f+9), 600, 4200); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); L.append((y, a, g))
        for t in np.arange(a+.5, z-.9, 2.4/b): f0 = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f0*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .024, p)) for j in range(int(R.integers(2, 4)))]
    kil = lambda t, a=1175, g=.10, n=8: L.append((Y.kilau(n, a), t, g))
    lompat = lambda t, g=.09, p=0: L.append((Y.boing(), t, g, p))
    pop = lambda t, f=440, g=.18, p=0: L.append((Y.pop(f, .16), t, g, p))
    desir = lambda t, g=.10, d=.55: L.append((Y.desir(d, 400, 4500), t, g))
    sorak = lambda t, g=.16: L.extend(Y.tahniah(t, g))
    tepuk = lambda t, d=1.8, g=.10: L.extend(Y.tepukan(t, d, g))
    langkah = lambda a, z, s=.19, g=.11, p0=0, p1=0: [L.append((Y.langkah(), float(t), g*R.uniform(.8, 1), p0+(p1-p0)*(t-a)/(z-a))) for t in np.arange(a, z, s)]
    def wisel(t, d=.55, g=.13): u = Y.T(d); n = len(u); f = 2850+90*np.sign(np.sin(2*np.pi*31*u)); y = np.sin(2*np.pi*np.cumsum(f)/SR)+.35*np.sin(4*np.pi*np.cumsum(f)/SR)+.25*Y.bp(R.normal(size=n), 2000, 6000); L.append((y*np.minimum(1, u*60)*np.minimum(1, (d-u)*22), t, g, .1))
    kad = lambda t, g=.13: (L.append((Y.desir(.16, 1800, 7800), t, g)), pop(t+.10, 620, g))
    bakul = lambda t, g=.22, p=-.3: (L.append((Y.blok(), t, g*.5, p)), pop(t, 196, g, p), L.append((Y.desir(.22, 900, 5200), t, g*.35, p)))
    tampar = lambda t, g=.22: L.append((Y.bp(R.normal(size=int(.09*SR)), 700, 5200)*np.exp(-np.arange(int(.09*SR))/SR*55), t, g))
    for i in V:
        if not i.startswith(("latar", "pesta")): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
        alam(i)
    # 1. pengenalan
    a, z = V["buka"]; kil(a+.3, 988, .11, 12); [lompat(a+.3+.37*j, .08, -.6+.12*j) for j in range(10)]; langkah(B["b1"], B["b1"]+1.0, .24, .11, -.5, 0); kad(B["b2"]+.3); t = B["b3"]; sorak(t, .18); tepuk(t+1.6, 3.2, .10); [lompat(t+.3+.5*j, .07, (-.4, .4)[j % 2]) for j in range(10)]; kil(t+.5, 1319, .10, 10)
    # 2. memanaskan badan
    wisel(B["w1"]-.45, .4, .09); langkah(B["w1"], B["w3"]-.1, .30, .10); [pop(K["w2"]["kata"][j][1]-.02, (392, 440, 494, 587)[j], .16) for j in range(4)]
    for t in np.arange(B["w3"]+.2, V["panas"][1]-.5, .909): desir(t, .06, .35); L.append((Y.langkah(), t+.5, .14))
    [pop(K["w4"]["kata"][j][1]-.02, (392, 440, 494, 587)[j], .16) for j in range(4)]
    # 3. pasukan dan bahan
    for i, p in (("s1", -.4), ("s2", 0), ("s3", .4)): sorak(B[i]+.05, .13); [lompat(B[i]+.25+.47*j, .07, p) for j in range(4)]
    [(bakul(B["s4"]+.18*j+.25, .16, p), kil(B["s4"]+.18*j+.3, 988+150*j, .06, 6)) for j, p in enumerate((-.4, 0, .4))]; [pop(B["s5"]+.25+.078*j, 392+24*j, .12, -.7+.08*j) for j in range(18)]; kil(B["s5"]+1.8, 1175, .09, 9)
    # 4. cara bermain
    langkah(B["c1"], B["c2"]-.1, .19, .12, -.4, .4); kad(B["c2"]+1.0); kil(B["c2"]+1.9, 1319, .10, 9); langkah(B["c3"], B["c4"]-.1, .19, .12, .4, -.4); t = B["c4"]+1.42; bakul(t, .30, -.1); kil(t+.1, 1175, .10, 9); t = kt("c5", "tangan")-.1; tampar(t, .30); kil(t+.05, 1319, .10, 9); langkah(B["c6"], B["c7"]-.1, .13, .08, -.4, .4); tepuk(B["c6"]+.3, 3.0, .07); pop(B["c7"]+.35, 262, .22)
    # 5. makanan berkhasiat
    kad(B["k0"]+.2)
    for i, w in (("k1", "buah"), ("k1", "sayur"), ("k2", "ikan"), ("k2", "telur"), ("k2", "susu"), ("k3", "air"), ("k4", "burger"), ("k4", "kentang"), ("k4", "kek")): t = kt(i, w)-.25; pop(t, 523, .22); kil(t+.1, 1175, .05, 6) if i != "k4" else None
    pop(kt("k1", "buah")+.1, 587, .18); pop(kt("k1", "sayur")+.1, 587, .18)
    # 6. perlumbaan
    t = kt("m0", "mula"); wisel(t-.06, .6, .15); langkah(t+.1, B["m1"]+.15, .10, .12, -.3, .3); [(kad(B[i]+(.6 if j else .8), .14), kil(B[i]+1.3, 1175+80*j, .09, 8)) for j, i in enumerate(("m1", "m2", "m3"))]
    t = K["m4"]["mula"]+.15; tampar(t, .30); kil(t+.05, 1319, .09, 8); a = B["m5"]; langkah(a, B["m6"]-.1, .10, .12, -.3, .3); tepuk(a+.2, 6.0, .08); [lompat(a+.4+.6*j, .05, (-.5, .5)[j % 2]) for j in range(9)]; t = B["m6"]; wisel(t+.05, .9, .10); [bakul(t+.25+.15*j, .18, p) for j, p in enumerate((-.4, 0, .4))]; sorak(t+.5, .17); tepuk(t+1.2, 3.6, .11)
    # 7. kira: satu bunyi bagi setiap makanan berkhasiat
    for sq, bq, n in (("n1", "n1b", 3), ("n2", "n2b", 2), ("n3", "n3b", 4)): [desir(B[sq]+.12*j, .06, .3) for j in range(4)]; [pop(K[bq]["kata"][j][1]-.05, (440, 494, 587, 659)[j], .28) for j in range(n)]; kil(T(bq)-.3, 1319, .11, 9)
    t = B["n4"]; sorak(t+.1, .20); tepuk(t+.9, 4.4, .12); [lompat(t+.3+.45*j, .07, (-.3, .3)[j % 2]) for j in range(11)]; tepuk(B["n5"]+.1, 4.2, .10)
    # 8. nafas
    for t, d, g in ((kt("t1", "tarik")+.6, 2.6, .07), (kt("t2", "hembus")+.3, 2.8, .08)): u = Y.T(d); L.append((Y.bp(R.normal(size=len(u)), 300, 2600)*np.sin(np.pi*np.clip(u/d, 0, 1))**1.2, t, g))
    kil(T("t2")+1.6, 988, .07, 9)
    # 9. cabaran dan penutup
    t = B["q0"]; sorak(t, .17); [lompat(t+.3+.5*j, .07, (-.4, .4)[j % 2]) for j in range(9)]; a = V["tutup"][0]; sorak(a+.3, .15); tepuk(a+.5, 4.5, .09); pop(B["z2"]+.3, 523, .2); pop(B["z2"]+.6, 587, .2); kil(B["z2"]+.5, 1175, .08, 9)
    t = B["z3"]; sorak(t+.1, .19); tepuk(t+1.0, 4.2, .11); [lompat(t+.3+.5*j, .06, (-.4, .4)[j % 2]) for j in range(8)]; kil(t+1.6, 1319, .11, 12); sorak(t+3.1, .12)
    return L
