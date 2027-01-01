"""Bunyi kesan bagi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(58); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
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
    def ketuk(t, g=.30, p=0): L.append((Y.blok(), t, g, p)); pop(t, 170, g*.8, p)   # benda menyentuh meja atau lantai
    for i in V:
        if not i.startswith(("latar", "pesta")): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
        if i in ("latarT", "latarL", "pesta", "buka", "cerita", "tutup"): alam(i, .016, .55)
    # 1. pengenalan
    a, z = V["buka"]; desir(a+.3, .10, 2.6); kil(a+1.2, 988, .08, 12); langkah(a+4.1, a+5.0, .22, .10); kil(M("b1")-.1, 1175, .07, 8); pop(M("b4"), 523, .14); kil(T("b4")+.2, 880, .06, 6); t = T("b5")+.3; sorak(t, .19); [lompat(t+.3+.5*j, .08, (-.5, .5)[j % 2]) for j in range(6)]; kil(t+.1, 1319, .10, 12)
    # 2. cerita ciptaan
    kil(M("c1"), 988, .07, 8); t = B["c2"]; desir(t, .11, 3.2); kil(t+1.4, 784, .09, 14); t = B["c3"]; [lompat(t+.2+1.1*j, .06, -.4+.2*j) for j in range(5)]; kil(t, 1047, .07, 8); t = B["c4"]; kil(kt("c4", "manusia")-.2, 1175, .11, 12); [pop(t+.3+.14*j, 392+40*j, .10, -.7+.2*j) for j in range(8)]; kil(kt("c5", "hamba")-.1, 1319, .11, 12); kil(M("c6")-.1, 660, .05, 8)
    for i in ("c7", "c8"): kil(T(i)+.05, 1175, .09, 8)
    # 3. anggota badan
    a = V["anggota"][0]; [lompat(a+.3+.5*j, .05, (-.4, .4)[j % 2]) for j in range(4)]
    for j, w in enumerate(("mata", "telinga", "mulut", "tangan", "kaki"), 1): t = kt(f"a{j}", w)-.1; desir(B[f"a{j}"], .08, .45); pop(t, 523, .20); kil(t+.08, 1047+70*j, .11, 9)
    [L.append((Y.cicip(3100+300*(j % 3), .16, .35), B["a2"]+.5+.42*j, .05, -.5)) for j in range(11)]; t = B["a4"]; [L.append((Y.desir(.14, 1800, 5200), t+.6+.25*j, .05, .2)) for j in range(18)]; langkah(B["a5"], B["a6"]-.1, .46, .13); t = kt("a6", "setiap"); sorak(t, .17); [lompat(t+.3+.3*j, .07, -.6+.3*(j % 5)) for j in range(6)]
    # 4. saya boleh
    pop(M("k0"), 440, .14); t = B["k1"]; L.append((Y.desir(.4, 900, 4200), t+.5, .09)); kil(t+.3, 1047, .08, 8); t = kt("k2", "bermain")-.25; ketuk(t, .34); desir(t, .10, .6); sorak(t+.95, .15); t = B["k3"]; [L.append((Y.desir(.5, 1200, 4200), t+.3+.55*j, .05, .3)) for j in range(6)]; kil(kt("k3", "melukis"), 1175, .10, 10); t = kt("k4", "menolong"); pop(t+.2, 392, .18); kil(t+.3, 1319, .11, 10)
    # 5. bersyukur
    pop(M("s0"), 440, .14); kil(M("s1d")-.05, 1175, .11, 14); kil(B["s2"]+.1, 660, .05, 8); t = B["s3"]; [L.append((Y.desir(.45, 900, 5200), t+.1+.42*j, .07, -.1)) for j in range(10)]; kil(T("s3"), 1568, .10, 10); t = kt("s4", "berbuat"); desir(t, .08, .4); ketuk(t+.55, .26, .2); kil(t+.7, 1175, .11, 10); tepuk(t+.9, 1.2, .07)
    # 6. lukis gambar diri
    a = V["lukis"][0]; [L.append((Y.desir(.32, 1400, 5200), a+1.0+.4*j, .05, (-.4, .4)[j % 2])) for j in range(11)]
    for i in ("l1", "l2"): kil(B[i]+.3, 1175, .11, 12); sorak(B[i]+1.2, .11)
    kil(kt("l3", "ceritakan"), 1047, .09, 8)
    # 7. cabaran dan 8. penutup
    a, z = V["cabar"]; sorak(a+.5, .17); [lompat(a+.5+.5*j, .07, (-.5, .5)[j % 2]) for j in range(int((z-a-1)/.5))]
    a = V["tutup"][0]; tepuk(a+.3, 2.6, .10); sorak(a+.5, .15); desir(B["z2"], .09, 2.4); kil(kt("z2", "sebaik"), 1175, .10, 12); kil(M("z3"), 988, .07, 8); t = B["z4"]; sorak(t+.3, .20); [lompat(t+.5+.5*j, .08, (-.5, .5)[j % 2]) for j in range(8)]; kil(t+.2, 1319, .11, 14); tepuk(t+2.4, 2.6, .10)
    return L
