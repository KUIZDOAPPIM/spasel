"""Bunyi kesan bagi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(51); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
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
    def ketuk(t, g=.30, p=0): L.append((Y.blok(), t, g, p)); pop(t, 170, g*.8, p)   # dadu menyentuh papan
    def goncang(a, z, p=0): [L.append((Y.blok(), float(t), .09*R.uniform(.6, 1), p)) for t in np.arange(a, z, .075)]
    def dadu(t0, d, p=0): [ketuk(t0+d*q, g, p) for q, g in ((.46, .34), (.74, .22), (.90, .13))]; [L.append((Y.blok(), t0+d*q, .07, p)) for q in (.80, .84, .95)]
    for i in V:
        if not i.startswith(("latar", "pesta")): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
    for i in V: alam(i, .016, .4) if i.startswith(("latar", "pesta")) else alam(i, .016, .5)
    # 1. pengenalan dan bahan
    a, z = V["buka"]; kil(a+.3, 988, .11, 12); [pop(a-.1+.07*j, 392+22*j, .10, -.8+.08*j) for j in range(2, 20)]; dadu(a+.3, 1.8, -.4); dadu(a+.65, 1.8, .4); [lompat(a+2.9+.52*j, .08, (-.4, .4)[j % 2]) for j in range(5)]; langkah(B["b1"], B["b1"]+1.0, .25, .10); t = kt("b2", "dadu"); pop(t-.45, 262, .26); kil(t-.3, 1175, .11, 11)
    t = B["b3"]; sorak(t, .18); [lompat(t+.3+.5*j, .08, (-.5, .5)[j % 2]) for j in range(10)]; tepuk(t+2.4, 3.0, .09); kil(t+.9, 1319, .10, 10)
    for j, i in enumerate(("s1", "s2")): t = B[i]; desir(t, .10, .4); ketuk(t+.5, .26); kil(t+.55, 1175+150*j, .09, 8)
    t = B["s3"]; desir(t, .08, 1.3); [pop(t+.10+.055*j, 330+24*j, .15, -.8+.08*j) for j in range(21)]; kil(t+1.5, 1175, .09, 9)
    for i, p in (("s4", -.4), ("s5", .4)): t = kt(i, "ada")+.05; [pop(t+.17*j, 440+44*j, .20, p*(.3+.1*j)) for j in range(10)]; kil(t+1.7, 1319, .08, 7)
    for i, p in (("s6", -.5), ("s7", .5)): sorak(B[i]+.05, .11); [lompat(B[i]+.2+.47*j, .07, p) for j in range(3)]
    t = kt("s8", "tengah")-.35; desir(t-1.2, .09, 1.2); ketuk(t, .30); kil(t+.25, 1175, .12, 11); tepuk(T("s8")+.1, 1.4, .09)
    # 2. titik dadu: satu bunyi setiap titik
    a = V["dadu"][0]; kil(a+.4, 988, .10, 9); pop(a+.35, 262, .24)
    for i in range(1, 7): t = B[f"e{i}"]; desir(t, .09, .4); ketuk(t+.42, .18); [pop(t+.50+.10*j, 523+62*j, .20, -.3+.1*j) for j in range(i)]
    sorak(T("e6")+.1, .16)
    # 3. maju dan undur
    H1 = [kt("g1", "satu"), kt("g1", "dua"), kt("g1", "tiga", 1)]; H2 = [kt("g3", "satu"), kt("g3", "dua", 1)]; kil(V["maju"][0]+.4, 988, .09, 8)
    desir(kt("g1", "maju")-.1, .12, .7); [(lompat(t-.12, .10, -.1+.15*j), pop(t+.2, 440+90*j, .24)) for j, t in enumerate(H1)]; sorak(M("g2")-.05, .13); L.append((Y.desir(.7, 4500, 400), kt("g3", "undur")-.1, .12)); [(lompat(t-.12, .10, .2-.15*j), pop(t+.2, 560-90*j, .24)) for j, t in enumerate(H2)]; sorak(M("g4")-.05, .13)
    # 4. permainan
    a = V["main"][0]; kil(a+.3, 1047, .10, 10); [ketuk(a+.5+1.047*j, .14) for j in range(4)]; tepuk(a+1, 2.4, .08)
    for g, (p, n) in enumerate((("d", 4), ("a", 6), ("d", 5), ("a", 3), ("d", 6), ("a", 2), ("d", 6)), 1):
        t, s = B[f"l{g}"], -.4 if p == "d" else .4; goncang(t-.45 if g in (1, 2, 7) else t-.02, t+.22, s); dadu(t+.25, 1.55, s*.7); kil(t+1.85, 1319, .08, 6); [pop(t+1.85+.1*j, 523+50*j, .13, s*.7) for j in range(n)]
        kk = [q[1] for q in K[f"r{g}b"]["kata"][-n:]]; [(lompat(q-.12, .08, s*(.2+.1*j)), pop(q+.2, 392+48*j, .20, s*.5)) for j, q in enumerate(kk)]
        t = B[f"r{g}c"]; sorak(t, .22 if g == 7 else .12); kil(t+.1, 1175, .08, 7)
        if g == 7: tepuk(t+.4, 3.2, .12)
    a = V["menang"][0]; sorak(a+.1, .22); tepuk(a+.3, 2.4, .12); tepuk(M("w2"), 1.8, .08); [lompat(M("w3")+.2+.5*j, .06, (-.5, .5)[j % 2]) for j in range(4)]; kil(M("w4"), 988, .08, 8); [kil(kt("w4", w)-.1, f, .08, 7) for w, f in (("jujur", 1175), ("ikut", 1319))]
    a = V["giliran"][0]; kil(a+.5, 1175, .11, 11); [ketuk(a+.9+.92*j, .15, .2) for j in range(4)]
    a = V["cabar"][0]; sorak(a+.25, .17); tepuk(a+.9, 1.8, .09); [pop(kt("c0", "ada")-.1+.16*j, 440+70*j, .22, -.5+.25*j) for j in range(5)]
    a, z = V["tutup"]; sorak(a+.1, .19); tepuk(a+.4, 2.4, .10); pop(kt("z2", "dadu")-.5, 262, .22); t = kt("z2", "maju")-.2; desir(t, .11, .7); [lompat(t+.45*j, .08, .15*j) for j in range(3)]; t = kt("z2", "undur")-.2; L.append((Y.desir(.7, 4500, 400), t, .11)); [lompat(t+.45*j, .08, .3-.15*j) for j in range(3)]; kil(M("z3"), 988, .08, 8)
    t = M("z4"); sorak(t-.1, .21); tepuk(t+.3, 3.6, .12); kil(t, 1175, .11, 13); [lompat(t+.3+.3*j, .08, (-.6, .6, -.4, .4)[j % 4]) for j in range(8)]; [ketuk(t+.5+.78*j, .14, (-.5, .5)[j % 2]) for j in range(4)]
    return L
