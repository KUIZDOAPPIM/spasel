"""Bunyi kesan bagi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(57); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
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
    for i in V:
        if i in ("latarG", "bila"): alam(i, .016, .5)
    BT = dict(p2=4, p3=5, p4=3, p5=2); ANG = ("satu", "dua", "tiga", "empat", "lima")
    # 1. peta dan peti harta karun
    a, z = V["buka"]; langkah(a+.4, a+1.5, .25, .10); kil(a+.5, 988, .11, 12); [ketuk(a+1.6+1.25*j, .12) for j in range(3)]; kil(M("b1")-.2, 1175, .08, 8); desir(M("b2")-.3, .11, .5); [pop(M("b2")+.9+.6*j, 392+60*j, .12, -.4+.4*j) for j in range(3)]
    t = M("b3")+.2; L.append((Y.desir(.9, 300, 2200), t, .12)); t = kt("b3", "ialah"); kil(t, 1175, .14, 14); sorak(t+.2, .13); [pop(t+.45+.12*j, 440+80*j, .18, -.6+.4*j) for j in range(4)]
    t = B["b4"]; sorak(t, .20); [lompat(t+.3+.48*j, .08, (-.5, .5)[j % 2]) for j in range(9)]; tepuk(t+1.6, 2.8, .10); kil(t+1.6, 1319, .10, 10)
    # 2. kenali alat
    a = V["alat"][0]; [pop(a+.5+.22*j, 392+60*j, .20, -.6+.3*j) for j in range(5)]; kil(a+1.7, 988, .09, 8)
    for j, w in enumerate(("melindungi", "melindungi", "melindungi", "untuk", "membantu"), 1): t = B[f"a{j}"]; desir(t, .11, .6); ketuk(t+.75, .24); kil(t+.85, 1047+75*j, .10, 9); q = kt(f"a{j}", w); pop(q, 523, .22, .3); kil(q+.1, 1319, .07, 6)
    [L.append((Y.percik(.5), M("a5")+1.6+.8*j, .08, .3)) for j in range(3)] if hasattr(Y, "percik") else None
    # 3. bila kita perlukannya
    a = V["bila"][0]; pop(a+.5, 330, .20); kil(a+.7, 988, .07, 6); t = B["r1"]; desir(t, .10, 1.2); [pop(t+.5+k, 1760, .10, .2) for k in (0, .16)]; kil(kt("r1", "pakai"), 1175, .10, 9)
    t = B["r2"]; langkah(t, B["r3"], .47, .10); kil(kt("r2", "pakai"), 1175, .09, 8); t = kt("r3", "peti"); desir(t-.5, .10, .5); kil(t, 1319, .10, 9); sorak(T("r3")+.1, .12)
    t = B["r4"]; [(L.append((Y.desir(.45, 700, 3800), t+.3+.62*j, .09, (-.3, .3)[j % 2])), pop(t+.45+.62*j, 620+40*(j % 3), .06, (-.3, .3)[j % 2])) for j in range(11)]; kil(kt("r4", "mesti")-.1, 1175, .09, 8)
    # 4. cari dan kira
    a = V["cari"][0]; kil(a+.4, 988, .09, 9); pop(a+.9, 392, .14)
    for j in range(1, 5):
        t = B[f"n{j}"]; desir(t, .11, .4); kil(t+.35, 1175+70*j, .12, 10); n = len(K[f"m{j}"]["kata"]); [ketuk(B[f"m{j}"]+.28+.10*k, .13, -.5+.25*k) for k in range(n)]; [pop(q[1]-.04, 440+66*k, .24, -.5+.25*k) for k, q in enumerate(K[f"m{j}"]["kata"])]; sorak(M(f"t{j}")+.1, .13); tepuk(M(f"t{j}")+.5, 1.1, .07)
    t = M("n5"); [lompat(t+.1+.5*j, .05, (-.3, .3)[j % 2]) for j in range(3)]; t = M("t5")+.45; pop(t, 262, .26); kil(t+.05, 880, .09, 7)
    # 5. piktograf: satu bunyi setiap bintang
    a = V["pikto"][0]; [pop(a+1.2+.25*j, 392+55*j, .18, -.3) for j in range(5)]; t = B["p1"]; desir(t, .09, .7); kil(t+.5, 1175, .13, 12); pop(kt("p1", "satu", 1), 523, .22, .3)
    for i, n in BT.items(): t = [q for w, q, _ in K[i]["kata"] if w.lower().strip(".,") in ANG][0]-.15; [(pop(t+.30*k+.4, 523+62*k, .24, -.3+.15*k), L.append((Y.kilau(4, 1319+60*k), t+.30*k+.42, .07, -.3+.15*k))) for k in range(n)]; t += .30*n+.35; ketuk(t, .16, .5); kil(t+.05, 1047, .07, 6)
    t = kt("p6", "sifar"); pop(t, 262, .26, .5); sorak(T("p6")+.15, .15)
    # 6. kongsi dapatan
    a = V["kongsi"][0]; sorak(a+.3, .15); tepuk(a+.8, 1.6, .08); [(pop(B[i]+.15, f, .22), kil(B[i]+.25, 2*f, .08, 7)) for i, f in (("k1", 523), ("k2", 440))]; tepuk(M("k1")+.9, 1.5, .07); tepuk(M("k2")+1.4, 1.5, .07); t = M("k3")+.5; [pop(t+.1*j, 392+24*j, .13, -.5+.07*j) for j in range(14)]; t = kt("k3", "empat"); kil(t, 1175, .14, 13); sorak(t+.5, .19); tepuk(t+.6, 1.9, .10); [lompat(M("k4")+.2+1.2*j, .05, (-.4, .4)[j % 2]) for j in range(4)]; kil(kt("k4", "cari")-.1, 1047, .09, 8)
    # 7. cabaran dan penutup
    a = V["cabar"][0]; sorak(a+.25, .17); tepuk(a+.9, 1.8, .09); [pop(kt("c0", "ada")-.1+.16*j, 440+70*j, .22, -.5+.25*j) for j in range(5)]
    a, z = V["tutup"]; sorak(a+.1, .19); tepuk(a+.4, 2.4, .10); [(pop(kt("z2", w)-.05, f, .20), kil(kt("z2", w), 2*f, .07, 6)) for w, f in (("mencari", 440), ("mengira", 523), ("menghasilkan", 587))]; kil(M("z3"), 988, .09, 9)
    t = M("z4"); sorak(t-.1, .21); tepuk(t+.3, 3.6, .12); kil(t, 1175, .11, 13); [lompat(t+.3+.3*j, .08, (-.6, .6, -.4, .4)[j % 4]) for j in range(10)]
    return L
