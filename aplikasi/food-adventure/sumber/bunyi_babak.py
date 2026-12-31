"""Sound effects for every scene; all of them are synthesised by enjin/audio/bunyi.py."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(49); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def ramai(i, g=.012):   # soft shop murmur; the end joins the start again
        a, z = V[i]; d = z-a; f = int(.6*SR); n = int(d*SR); x = Y.bp(R.normal(size=n+f+9), 300, 1800); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); L.append((y, a, g))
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
    def gunting(t, g=.12):   # two short snips
        for j in (0, .11): n = int(.07*SR); L.append((Y.bp(R.normal(size=n), 3200, 10000)*np.exp(-np.arange(n)/SR*55), t+j, g))
    def pensel(a, z, g=.075): n = int((z-a)*SR); u = np.arange(n)/SR; L.append((Y.bp(R.normal(size=n), 2200, 7600)*(.45+.55*np.abs(np.sin(2*np.pi*2.6*u)))*np.minimum(1, np.minimum(u, (z-a)-u)*8), a, g))
    def kocak(a, z, g=.16):   # basket: wicker rattle with a funny wobble
        for j, t in enumerate(np.arange(a, z, .095)): n = int(.05*SR); L.append((Y.bp(R.normal(size=n), 500, 3200)*np.exp(-np.arange(n)/SR*60), float(t), g*R.uniform(.6, 1), (-.3, .3)[j % 2]))
        for j, t in enumerate(np.arange(a+.05, z-.1, .34)): lompat(float(t), .09, (-.3, .3)[j % 2])
    def patah(t, g=.30): n = int(.09*SR); L.append((Y.bp(R.normal(size=n), 900, 6000)*np.exp(-np.arange(n)/SR*70), t, g)); pop(t+.02, 300, .20)
    for i in V:
        if i not in ("shop", "kitchen", "class", "stage", "joy", "party"): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
    # 1 supermarket
    a, z = V["open"]; ramai("open"); kil(a+.3, 988, .11, 13); [lompat(a+.4+.45*j, .08, (-.6, .6, -.2, .3)[j % 4]) for j in range(16)]; [pop(a+2.7+.7*j, 392+60*j, .15, -.6+.2*j) for j in range(6)]; langkah(B["b1"]-.05, B["b1"]+1.4, .23, .10); [pop(M("b3")+.4+.1*j, 420+60*j, .13, -.7+.23*j) for j in range(7)]; t = B["b5"]; sorak(t, .20); kil(t+.1, 1175, .11, 13); [lompat(t+.6+.52*j, .09, (-.6, .6, -.4, .4)[j % 4]) for j in range(9)]; tepuk(t+.8, 4.0, .09)
    # 2 paper plate meal
    a, z = V["chef"]; kil(a+.3, 1175, .11, 12); pinggan(a+.85, .22); [pop(a+1.2+.15*j, 392+60*j, .13) for j in range(5)]; lompat(B["c1"], .13); kil(B["c1"]+.4, 1175, .08, 7); pinggan(kt("c2", "paper"), .16)
    for j, k in enumerate(("fish", "eggs", "bread", "tomatoes", "oranges")):
        t = B[k+"1"]+(0 if j else 0); pinggan(t+(1.0 if k == "fish" else .55), .20); kil(M(k+"1")-.05, 1175, .09, 9); kil(T(k+"2")+.05, 988, .07, 5)
        if k == "fish": buih(t+.05, t+1.6, .08, .12); desir(t, .12, 1.0)
        elif k == "eggs": [lompat(t+.2+.18*i, .11, (-.4, 0, .4)[i]) for i in range(3)]
        elif k == "bread": desir(t, .10, .5); pop(t+.55, 262, .26)
        elif k == "tomatoes": [pop(t+.12+.13*i, 300+40*i, .13, .7-.17*i) for i in range(7)]
        else: [pop(t+.2+.12*i, 440+80*i, .18, (-.3, .3, 0)[i]) for i in range(3)]
    kertas(M("s1")+.8, .12, .4); pinggan(M("s1")+1.3, .12); [pop(M("s2")+1.0+.25*j, 523+60*j, .13) for j in range(7)]; [gunting(t) for t in np.arange(M("s3")+.7, B["s4"]-1.5, .36)]; kertas(B["s4"]-1.3, .18, .5); kil(B["s4"]-.9, 1175, .09, 7); [(kertas(M("s4")+.75+.95*j, .10, .3), pop(M("s4")+1.22+.95*j, 330+45*j, .22)) for j in range(5)]; pensel(M("s5")+.4, B["s6"]-.3, .05); [pop(M("s5")+.7+.09*j, 523+30*(j % 12), .09, R.uniform(-.5, .5)) for j in range(24)]; kil(M("s5")+1.4, 1175, .10, 12); kil(M("s6"), 988, .08, 7); sorak(B["s7"]+.1, .20); kil(B["s7"]+.3, 1175, .11, 12); tepuk(T("s7"), 2.0, .10)
    kil(M("p1")-.1, 988, .08, 7); [pop(kt("p2", w)-.05, 392+70*j, .14, -.4+.27*j) for j, w in enumerate(("fish", "egg", "bread", "tomato"))]; [lompat(M("p3")+.3*j, .08, (-.3, .3)[j % 2]) for j in range(4)]; tepuk(T("p3")-.1, .9, .08); [kil(T("r"+i)+.05, 988, .07, 5) for i in "123"]
    # 3 basket
    ramai("basket", .008); a, z = V["basket"]; kil(a+.4, 784, .12, 12); langkah(a+1.6, a+3.2, .22, .08); kocak(B["k1"]+.1, M("k1")+.4); kocak(T("k1")-.05, M("k3")-.45, .13); t = M("k3")-.45; pop(t, 262, .30); desir(t, .14, .6); [lompat(t+.1+.1*j, .11, (0, -.4, .4, -.7, .7)[j]) for j in range(5)]; sorak(t+.5, .18)
    ramai("words", .008)
    for j, k in enumerate(("banana", "tomato", "chocolate", "loaf")):
        t = B[k+"0"]; kocak(t, t+.65, .14); pop(t+.5, 330, .26); kil(t+.6, 1175, .10, 9); b = B[k+"1"]; kil(T(k+"3")+.05, 988, .07, 5); pop(M(k+"2")-.05, 523, .16)
        if k == "banana": [lompat(b+.15+.375*i, .09, (-.5, .5)[i % 2]) for i in range(14)]
        elif k == "tomato": [lompat(b+.15+.30*i, .11, (-.5, 0, .5)[i % 3]) for i in range(17)]
        elif k == "chocolate": patah(b+1.55, .34); [patah(b+1.7+.08*i, .12) for i in range(4)]; kil(b+1.8, 1175, .10, 10)
        else: [(pop(b+1.75+.12*i, 330+50*i, .22), lompat(b+1.8+.2*i, .08)) for i in range(4)]
    # 4 matching, two more words
    a, z = V["match"]; [(pop(a+.35+.14*j, 392+60*j, .16, -.6), pop(a+.55+.14*j, 523+60*j, .14, .6)) for j in range(4)]; kil(M("m2"), 1175, .10, 9)
    a, z = V["extra"]; lompat(a+.1, .12, -.5); lompat(a+.3, .12, .5); [(pop(B[i]+.1, 392, .22), kil(B[i]+.4, 1175, .09, 9), [lompat(B[i]+.8+.45*q, .07, .4) for q in range(8)]) for i in ("e1", "e3")]
    # 5 drawing
    a, z = V["draw"]; kil(a+.4, 1175, .10, 10); [pop(B["d2"]+.15+.08*j, 440+50*j, .13, -.5+.2*j) for j in range(6)]; pensel(M("d3")-.1, M("d3")+2.5, .10); kil(M("d3")+2.5, 1175, .08, 6); pensel(M("d4")+.4, M("d4")+2.4, .10); t0 = B["dA"]+.15
    for j in range(6): t = t0+2.05*j; pensel(t, t+1.12, .10); kil(t+1.03, 1175, .05, 4); pensel(t+1.27, t+1.9, .09)
    sorak(t0+12.3, .13); [kil(M("v_"+k)-.1, 988, .06, 4) for k in ("banana", "tomato", "apple", "carrot", "loaf", "chocolate")]; sorak(M("d6"), .16); tepuk(T("d6"), 1.5, .10)
    # 6 quiz, 7 speaking
    a = V["quiz"][0]; sorak(a+.3, .17); kil(a+.4, 1175, .11, 10); tepuk(a+.8, 2.4, .09); ramai("speakall", .008); a = V["speakall"][0]; [lompat(a+.3+.4*j, .07, (-.6, .6, -.2, .3)[j % 4]) for j in range(12)]
    for k in ("banana", "apple", "tomato", "loaf", "chocolate"): t = B["l_"+k]; lompat(t+.05, .12); kil(t+.4, 1175, .08, 7); kil(T("l_"+k)+.05, 988, .07, 5)
    pop(M("l6")-.05, 440, .18); lompat(B["l7"], .11); kil(M("l7"), 1175, .09, 8); kil(T("l8")+.1, 988, .08, 6)
    # 8 finale
    a, z = V["bye"]; ramai("bye"); sorak(a+.1, .19); tepuk(a+.4, 2.6, .10); [pop(B["z2"]+.12*j, 392+60*j, .13, -.6+.2*j) for j in range(7)]; [pop(kt("z3", "match")-.1+.22*j, 440+90*j, .18, (-.4, 0, .4)[j]) for j in range(3)]; pensel(kt("z3", "draw")-.2, kt("z3", "draw")+.7, .09); kil(kt("z3", "talk"), 1175, .09, 8); [(sorak(M(i), .16), kil(M(i), 1175, .10, 10)) for i in ("z5", "z6")]; t = T("z6"); sorak(t-.1, .21); tepuk(t+.1, 3.0, .13); [lompat(t+.3+.48*j, .08, (-.6, .6, -.4, .4)[j % 4]) for j in range(8)]
    a, z = V["joy"]; [lompat(a+.4*j+.05, .09, (-.6, -.2, .2, .6)[j % 4]) for j in range(9)]
    return L
