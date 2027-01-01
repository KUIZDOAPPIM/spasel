"""Bunyi kesan bagi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(59); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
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
        if i in ("latarP", "pesta", "buka", "simbol", "bahaya", "wajar", "bantu", "tutup"): alam(i, .016, .55)
    a, z = V["buka"]; desir(a+.3, .10, 2.6); kil(a+1.2, 988, .08, 12); kil(M("b1")-.1, 1175, .07, 8)
    for i in ("b3", "b4"): desir(B[i], .09, .45); pop(M(i)-.1, 523, .20); kil(M(i), 1319, .11, 10)
    t = T("b5")+.2; sorak(t, .19); [lompat(t+.3+.5*j, .08, (-.5, .5)[j % 2]) for j in range(6)]
    for j in range(1, 5): t = M(f"s{j}"); pop(t-.1, 440+60*j, .20); kil(t, 1047+70*j, .10, 9)
    langkah(B["s1"]+.2, B["s2"]-.3, .42, .09)
    for i in ("h1", "h2", "h3", "h4"): awas(M(i)-.35)
    awas(kt("h1", "jangan")-.3, .12); pop(M("h2j")-.1, 294, .22)
    t = kt("n1", "berhenti"); pop(t-.1, 440, .18); pop(kt("n1", "pandang")-.1, 494, .16); pop(kt("n1", "dan")-.1, 554, .16); langkah(kt("n1", "melintas"), T("n1n"), .44, .09)
    for i in ("n1n", "n2n", "n3n"): kil(M(i)-.1, 1319, .11, 12)
    langkah(B["n2"]+.3, T("n2"), .52, .08)
    for i, f in (("t1", 440), ("t2", 523), ("t3", 622)): pop(M(i)-.1, f, .22); kil(M(i), 1047, .08, 7)
    langkah(B["t1"]+.3, B["t2"]-.2, .38, .09)
    for i in ("p1", "p2"): desir(B[i], .08, .45); kil(M(i)+.1, 1175, .11, 12); sorak(T(i)-.1, .10)
    a, z = V["cabar"]; sorak(a+.5, .17); [lompat(a+.5+.5*j, .07, (-.5, .5)[j % 2]) for j in range(int((z-a-1)/.5))]
    a = V["tutup"][0]; tepuk(a+.3, 2.6, .10); sorak(a+.5, .15); kil(M("z2"), 988, .08, 9); kil(M("z3"), 1047, .08, 9); t = B["z4"]; sorak(t+.3, .20); [lompat(t+.5+.5*j, .08, (-.5, .5)[j % 2]) for j in range(8)]; tepuk(t+2.4, 2.6, .10)
    return L
