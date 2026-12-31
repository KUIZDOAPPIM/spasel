"""Bunyi kesan bagi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(48); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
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
    def pinggan(t, g=.24, p=0): u = Y.T(.32); L.append((sum(a*np.sin(2*np.pi*f*u)*np.exp(-u*k) for f, a, k in ((1870, .5, 26), (2910, .35, 34), (4230, .2, 44), (240, .8, 48))), t, g, p))
    def kertas(t, g=.13, d=.35): n = int(d*SR); L.append((Y.bp(R.normal(size=n), 1800, 9000)*np.sin(np.linspace(0, np.pi, n))**1.5*(.5+.5*np.abs(np.sin(np.arange(n)/SR*70))), t, g))
    def buih(a, z, s=.13, g=.07): [L.append((Y.pop(R.uniform(500, 1100), .08), float(t), g*R.uniform(.5, 1), R.uniform(-.5, .5))) for t in np.arange(a, z, s)]
    def air(a, z, g=.05): n = int((z-a)*SR); u = np.arange(n)/SR; L.append((Y.bp(R.normal(size=n), 500, 6500)*(.6+.4*np.sin(2*np.pi*1.15*u))*np.minimum(1, np.minimum(u, (z-a)-u)*2.5), a, g)); buih(a, z, .11, .06)
    def potong(t, g=.12): n = int(.5*SR); L.append((Y.bp(R.normal(size=n), 900, 5200)*(.5+.5*np.sin(2*np.pi*7*np.arange(n)/SR))*np.sin(np.linspace(0, np.pi, n)), t, g)); pop(t+.55, 240, .20)
    for i in V:
        if not i.startswith(("latar", "pesta", "riang", "hs", "hn")): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
    # 1. dunia makanan
    a, z = V["buka"]; alam("buka", .024, 1.2); kil(a+.3, 988, .11, 13); [lompat(a+.5+.95*j, .08, -.5) for j in range(6)]; [pop(a+2.6+.55*j, 392+60*j, .13, -.6+.2*j) for j in range(6)]; buih(a+4.2, B["b1"], .16, .07); langkah(B["b1"]-.05, B["b1"]+1.4, .23, .10)
    [pop(M("b2")+.4+.14*j, 420+60*j, .13, -.7+.23*j) for j in range(7)]; t = kt("b2", "tetapi"); [pop(t+.1+.16*j, 330-20*j, .14, (-.5, 0, .5)[j]) for j in range(3)]; kil(t+.4, 740, .08, 5); t = kt("b3", "mencipta"); pinggan(t+.15, .20); kil(t+.2, 1175, .11, 10); t = B["bt"]; sorak(t, .20); kil(t+.1, 1175, .11, 13); [lompat(t+.3+.26*j, .09, (-.6, .6, -.4, .4, 0)[j]) for j in range(5)]; tepuk(t+.6, 3.0, .09)
    # 2. kumpulan makanan
    for i in ("pasar", "pasar2"): alam(i, .018, .5)
    for k in "bspkm": kil(M("K"+k)-.1, 1047, .11, 10); desir(M("K"+k)-.5, .07, .5)
    for j, i in enumerate(q for q in K if q[0] == "N" and q in B): t = M(i)-.18; pop(t, 392+45*(j % 5), .20, -.4+.2*(j % 5)); kil(t+.1, 1319, .055, 5)
    for i in ("g1", "g2", "g3", "g4"): kil(M(i)-.1, 1175, .08, 7)
    langkah(M("g3"), T("g3")+.4, .16, .06); sorak(M("g5"), .18); tepuk(T("g5"), 2.0, .10)
    # 3. hidangan dan pinggan sihat
    alam("hidang", .014, .4); [(pinggan(B["h"+i]+.30, .28), kil(B["h"+i]+.5, 1175, .08, 8)) for i in "12345"]; pop(M("h6"), 523, .16); kil(kt("h7", "tetapi"), 988, .09, 8); alam("pinggan", .012, .3); pinggan(V["pinggan"][0]+.42, .28); [(pop(M(i)+q, 392+70*j, .20), pinggan(M(i)+q+.06, .13)) for j, (i, q) in enumerate((("h8", .6), ("h9", .6), ("ha", .45)))]; sorak(M("hb"), .20); tepuk(T("hb"), 1.6, .10)
    # 4. ya atau tidak
    alam("yatidak", .016, .4); kil(M("y0"), 1175, .10, 9); pop(kt("y0", "tidak")-.1, 330, .18); lompat(kt("y0", "jom"), .10); sorak(T("y0")-.1, .15)
    # 5. buku skrap
    a, z = V["skrap"]; alam("skrap", .016, .4); desir(a+.3, .13, 1.2); kil(a+.8, 784, .14, 16); [(kertas(B["s1"]+.6+.34*j), pop(B["s1"]+.7+.34*j, 440+50*j, .13)) for j in range(5)]; [pop(M("s2")+1.0+.26*j, 523+60*j, .15) for j in range(5)]; [desir(M("s3")+.7+.12*j, .06, .5) for j in range(5)]; kil(M("s3")+1.3, 1175, .09, 8); [(kertas(M("s4")+.8+.30*j, .12, .25), pop(M("s4")+1.1+.30*j, 330+30*j, .16)) for j in range(8)]; [kertas(M("s5")+.9+.36*j, .09, .33) for j in range(8)]
    [(kertas(kt("s6", w)-.75, .22, .8), kil(kt("s6", w), 1175, .08, 7)) for w in ("protein", "minuman")]; sorak(M("s7"), .18); tepuk(T("s7"), 1.5, .10)
    # 6. dapur mini
    alam("chef", .008, .2); alam("masak", .008, .2); a = V["chef"][0]; [lompat(a+q, .12, p) for q, p in ((.15, -.3), (1.4, .3))]; kil(kt("c0", "chef")-.2, 1175, .11, 9); kil(kt("c1", "sedap"), 988, .10, 9); sorak(M("c2")-.1, .15); pinggan(B["c2"]+.3, .26); [(pop(kt("c3", w)-.15, 392+60*j, .20, -.5+.25*j), pinggan(kt("c3", w)+.05, .07)) for j, w in enumerate(("roti", "telur", "timun", "tomato", "salad"))]
    for j, i in enumerate("456789"): pop(M("c"+i)-.1, 392+50*j, .17); kil(M("c"+i)-.05, 1175, .06, 5)
    air(B["c5"]+.2, B["c6"]-.2); langkah(B["c6"]+.1, B["c6"]+1.5, .27, .10); pinggan(B["c6"]+2.0, .26); [(desir(kt("c7", w)-.25, .06, .35), pop(kt("c7", w)+.45, 330+45*j, .22)) for j, w in enumerate(("telur", "timun", "tomato", "salad"))]; pop(M("c8")+1.35, 262, .28); kil(M("c8")+1.4, 1175, .11, 10); lompat(M("c8")+1.6, .09); potong(M("c9")+1.2); kil(M("c9")+2.2, 1175, .10, 10); pop(M("ca"), 294, .16); sorak(M("cb"), .21); kil(M("cb"), 988, .11, 12); tepuk(T("cb"), 2.4, .11)
    # 7. cabaran, 8. uji minda
    alam("cabar", .008, .2); a = V["cabar"][0]; [pop(a+.7+.13*j, 392+50*j, .16, -.6+.2*j) for j in range(7)]; kil(a+1.7, 1175, .11, 11); kil(M("d1"), 988, .09, 9); a = V["minda"][0]; alam("minda", .016, .4); sorak(a+.3, .17); kil(a+.4, 1175, .11, 10); tepuk(a+.8, 2.4, .09)
    # 9. penutup
    a, z = V["tutup"]; alam("tutup", .020, .8); sorak(a+.1, .19); tepuk(a+.4, 2.6, .10); kil(kt("z2", "memilih"), 1175, .09, 8); kertas(kt("z2", "memilih"), .10, .5); pinggan(kt("z2", "mencipta"), .18); pinggan(M("z3")+.6, .16); buih(kt("z3", "minum"), kt("z3", "minum")+1.0, .13, .08); air(kt("z3", "sentiasa")-.2, B["z4"]-.2, .035); [(sorak(M(i), .16), kil(M(i), 1175, .10, 10)) for i in ("z4", "z5")]; t = T("z6"); sorak(t-.1, .21); tepuk(t+.1, 2.8, .13); [lompat(t+.3+.3*j, .08, (-.6, .6, -.4, .4)[j % 4]) for j in range(6)]
    for i in ("latarP", "latarS", "latarG", "pesta", "riang"): alam(i, .016, .4)
    a, z = V["riang"]; [lompat(a+.4*j+.05, .10, (-.6, -.2, .2, .6)[j % 4]) for j in range(9)]
    return L
