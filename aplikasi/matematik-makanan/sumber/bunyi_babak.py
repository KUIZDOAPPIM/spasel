"""Bunyi kesan bagi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(50); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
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
    def potong(t, g=.12): n = int(.5*SR); L.append((Y.bp(R.normal(size=n), 900, 5200)*(.5+.5*np.sin(2*np.pi*7*np.arange(n)/SR))*np.sin(np.linspace(0, np.pi, n)), t, g)); pop(t+.55, 240, .20)
    def duit(t, g=.13, p=0): kertas(t, g, .22); L.append((Y.loceng(2093, .35, .6), t+.05, g*.45, p))
    def mesin(t, g=.20): L.append((Y.loceng(1568, .9, .9), t, g)); L.append((Y.loceng(2093, 1.0, .9), t+.12, g)); pinggan(t+.18, g*.5)   # bunyi mesin wang
    for i in V:
        if not i.startswith(("latar", "pesta")): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
    for i in ("buka", "bentuk", "kumpul", "banding", "cabar", "tutup"): alam(i, .020, .7)
    for i in ("pasar", "wang", "beli", "bayar"): alam(i, .012, .4)
    HG = ("epal", "oren", "donut", "roti", "coklat")
    # 1. pengenalan
    a, z = V["buka"]; kil(a+.3, 988, .11, 13); [lompat(a+.5+.48*j, .08, -.6+.1*j) for j in range(11)]; langkah(B["b1"], B["b1"]+1.1, .25, .10); langkah(B["b2"], B["b2"]+.9, .24, .08); t = kt("b2", "melalui"); [pop(t-.25+.12*j, 392+45*j, .15, -.7+.17*j) for j in range(9)]; kil(t, 1175, .10, 10)
    [pop(M("b3")+.15+.28*j, 440+90*j, .20, -.4+.4*j) for j in range(3)]; [(kil(B[i], 1047, .10, 9), pop(B[i]+.1, 392+80*j, .22)) for j, i in enumerate(("b4", "b5", "b6"))]; [pop(B["b4"]+.45+.25*j, 440+60*j, .14) for j in range(4)]; [pop(B["b5"]+.4+.16*j, 392+50*j, .13) for j in range(5)]; [pop(B["b5"]+1.3+.16*j, 330+50*j, .13) for j in range(3)]; [duit(B["b6"]+1.1+.2*j) for j in range(3)]
    t = B["b7"]; sorak(t, .20); kil(t+.1, 1175, .11, 13); [lompat(t+.3+.26*j, .09, (-.6, .6, -.4, .4)[j % 4]) for j in range(12)]; tepuk(t+.6, 3.4, .09)
    # 2. bentuk dan doh
    a = V["bentuk"][0]; kil(a+.3, 988, .10, 10); [pop(a+.6+.22*j, 392+60*j, .18, -.6+.4*j) for j in range(4)]
    for j, i in enumerate("1357"): t = B["s"+i]; desir(t+.05, .10, .45); pop(t+.42, 262, .28); kil(t+.5, 1175, .09, 8); kil(kt("s"+i, "berbentuk"), 1319, .09, 8)
    for i in "2468": desir(B["s"+i]+.05, .08, 1.0); kil(B["s"+i]+1.0, 1568, .08, 7)
    desir(kt("s2", "roda")-.1, .10, 1.4); [pop(kt("s4", w, n)-.05, 440+90*j, .26) for j, (w, n) in enumerate((("satu", 0), ("dua", 0), ("tiga", 1)))]; [pop(M("s6")+q, f, .20) for q, f in ((.1, 440), (.35, 523))]; [pop(kt("s6", "pendek")-.4+q, f, .20) for q, f in ((0, 587), (.25, 659))]; potong(kt("s7", "dipotong")-.2, .18); kil(kt("s7", "dipotong")+.5, 1175, .12, 12); [pop(kt("s8", w, n)-.05, 440+80*j, .26) for j, (w, n) in enumerate((("satu", 0), ("dua", 0), ("tiga", 0), ("empat", 0), ("lima", 1)))]
    a = V["doh"][0]; [pop(a+.35+.15*j, 300+50*j, .20) for j in range(4)]; [lompat(a+1.1+.46*j, .05) for j in range(5)]; [desir(t, .055, .45) for t in np.arange(M("d1")+.1, kt("d1", "cantumkan")-.5, .52)]; desir(kt("d1", "cantumkan"), .09, 1.9); pop(kt("d1", "cantumkan")+1.9, 262, .24); sorak(B["d2"]+.05, .17); tepuk(B["d2"]+.6, 1.6, .09)
    for j, (w, n) in enumerate((("segi", 0), ("segi", 1), ("bintang", 0))): t = kt("d3", w, n)-.25; pop(t, 200, .30, -.4+.4*j); kil(t+.3, 1175+150*j, .08, 7)
    sorak(M("d4"), .17); tepuk(T("d4"), 1.6, .10)
    # 3. kumpul dan banding
    for j, i in enumerate(("epal", "oren", "lobak", "coklat", "pizza", "telur", "donut", "biskut", "blueberry")): t = B["n"+i]-.05; pop(t, 392+45*(j % 5), .24, -.4+.2*(j % 5)); kil(t+.1, 1319, .06, 5)
    [pop(B["k1"]+.2+.12*j, 300+50*j, .14) for j in range(4)]; [(lompat(t, .10, p), pop(t+.55, f, .22, p)) for t, p, f in ((kt("k1", "epal")-.1, -.6, 440), (kt("k1", "oren")-.1, -.2, 523), (kt("k1", "lobak")-.1, -.1, 587), (T("k1")-.6, .2, 494), (T("k1")-.4, .6, 659))]
    t = kt("k2", "pizza"); pop(t-.2, 165, .36, -.4); pop(kt("k2", "blueberry")-.2, 880, .18, .4); pop(kt("k2", "besar"), 196, .28, -.4); pop(kt("k2", "kecil"), 988, .16, .4); [pop(kt("k3", w)-.1, f, .24, p) for w, f, p in (("donut", 440, -.5), ("biskut", 494, -.2), ("pizza", 587, .4))]; kil(kt("k3", "bulat"), 1319, .09, 8); kil(kt("k3", "segi"), 1568, .09, 8)
    [pop(kt("k4", w)-.15, 440+90*j, .28, -.4+.4*j) for j, w in enumerate(("satu", "dua", "tiga"))]; kil(kt("k4", "ada"), 1175, .10, 9); [lompat(kt("k4", "ada")+.3*j, .07, -.4+.4*(j % 3)) for j in range(6)]
    a = V["banding"][0]; kil(a+.4, 988, .10, 9); [pop(M("m1")-.0+.34*j, 392+45*j, .22, -.5+.25*j) for j in range(5)]; [pop(kt("m1", "epal")+.2+.5*j, 330+60*j, .24, -.5+.25*j) for j in range(2)]; [kil(M("m2")+.4+.9*j, 1319, .10, 7) for j in range(2)]; kil(kt("m3", "banyak")-.3, 1175, .10, 9); [lompat(kt("m3", "banyak")-.2+.55*j, .06) for j in range(3)]; pop(kt("m3", "sedikit")-.3, 294, .20)
    [pop(M("m4")+.1+.4*j, 440+60*j, .22, -.5+.25*j) for j in range(3)]; [pop(kt("m4", "telur")+.1+.45*j, 330+60*j, .22, -.5+.25*j) for j in range(3)]; [kil(B["m5"]+.2+.5*j, 1319, .10, 7) for j in range(3)]; t = kt("m5", "sama"); sorak(t-.1, .20); tepuk(t+.6, 1.8, .10)
    # 4. jual beli
    a = V["pasar"][0]; kil(a+.4, 988, .11, 12); mesin(a+.9, .12); [lompat(a+1.6+.5*j, .07, (-.5, .5)[j % 2]) for j in range(8)]; [(kil(kt("p1", w)-.3, 1175, .09, 7), pop(kt("p1", w)-.3, 440, .2)) for w in ("penjual", "pembeli")]; [pop(kt("p2", "susun")-.1+.18*j, 330+50*j, .24, -.6+.3*j) for j in range(5)]; [(pop(kt("p2", "letakkan")-.3+.28*j, 523+50*j, .18, -.6+.3*j), L.append((Y.blok(), kt("p2", "letakkan")-.25+.28*j, .14))) for j in range(5)]; [duit(kt("p3", "wang")-.7+.12*j) for j in range(5)]
    [(lompat(B["h"+i]+.1, .08), mesin(T("h"+i)-.55, .10)) for i in HG]
    desir(kt("w1", "ini")-.2, .12, .5); duit(kt("w1", "ini"), .22); kil(kt("w1", "ini")+.3, 1175, .10, 9); duit(M("w2")-.1, .22); kil(M("w2")+.2, 1319, .10, 10); [(duit(kt("w3", w)-.2, .18, -.5+.25*j), pop(kt("w3", w)-.05, 440+70*j, .18)) for j, w in enumerate(("satu", "dua", "tiga", "empat", "lima"))]; desir(kt("w3", "sama")-.9, .10, .7); mesin(kt("w3", "sama")+.4, .16); [pop(kt("w4", w)-.2, f, .22) for w, f in (("donut", 330), ("epal", 494))]; kil(kt("w4", "mahal"), 1175, .09, 8); kil(kt("w4", "murah"), 1568, .09, 8); [pop(t-.2, f, .22) for t, f in ((M("w5"), 392), (kt("w5", "roti"), 392))]; sorak(kt("w5", "sama")-.1, .15)
    [duit(kt("j1", "lima")-.35+.11*j) for j in range(5)]; [(pop(kt("j2", w)-.15, f, .24), mesin(kt("j2", w)+.6, .09)) for w, f in (("epal", 440), ("donut", 523))]; [pop(M("j3")+.3+.2*j, 392-30*j, .15) for j in range(3)]; [pop(V["bayar"][0]+.55+.2*j, 440+60*j, .18) for j in range(2)]; duit(kt("j4", "satu")-.1, .2); pop(kt("j4", "tambah")-.1, 659, .2); [duit(kt("j4", "tiga")-.15+.22*j, .2) for j in range(3)]; t = kt("j4", "sama"); desir(t-.3, .10, .7); [pop(t+.3+.16*j, 440+70*j, .22) for j in range(4)]; sorak(t+.95, .17)
    duit(M("j5")+.9, .2); mesin(B["j6"]-.15, .22); kertas(M("j6")+.1, .14, .7); duit(kt("j7", "satu")-.3, .2); kil(kt("j7", "satu")-.1, 1175, .10, 9); sorak(T("j7")-.1, .17); tepuk(T("j7"), 1.6, .10)
    # 5. cabaran, 6. penutup
    a = V["cabar"][0]; sorak(a+.25, .18); kil(a+.4, 1175, .11, 12); tepuk(a+.9, 2.0, .09); [pop(kt("c0", "ada")+.05+.16*j, 440+70*j, .22, -.5+.25*j) for j in range(5)]
    a, z = V["tutup"]; sorak(a+.1, .19); tepuk(a+.4, 2.8, .10); [kil(kt("z2", w)-.1, f, .10, 9) for w, f in (("bentuk", 1047), ("membandingkan", 1175), ("bermain", 1319))]; duit(kt("z2", "bermain")+.1, .18); kil(M("z3"), 988, .08, 8); t = M("z4"); sorak(t-.1, .21); tepuk(t+.3, 4.0, .12); kil(t, 1175, .11, 13); [lompat(t+.3+.3*j, .08, (-.6, .6, -.4, .4)[j % 4]) for j in range(9)]
    for i in ("latarB", "latarK", "latarP", "latarG", "pesta"): alam(i, .016, .4)
    return L
