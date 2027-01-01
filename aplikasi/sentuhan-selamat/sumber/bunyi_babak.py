"""Bunyi kesan bagi setiap babak (butang, buih pelindung, pangkah, larian, kilauan); semuanya disintesis oleh enjin/audio/bunyi.py. Nada positif, tiada bunyi menakutkan."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(55); T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def alam(i, g=.014, b=.45):   # angin lembut dan burung; hujung bersambung semula ke awal
        a, z = V[i]; d = z-a; f = int(.6*SR); n = int(d*SR); x = Y.bp(R.normal(size=n+f+9), 500, 3600); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); L.append((y, a, g))
        for t in np.arange(a+.5, z-.9, 2.4/b): f0 = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f0*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .020, p)) for j in range(int(R.integers(2, 4)))]
    kil = lambda t, a=1175, g=.10, n=8: L.append((Y.kilau(n, a), t, g))
    lompat = lambda t, g=.09, p=0: L.append((Y.boing(), t, g, p))
    pop = lambda t, f=440, g=.18, p=0: L.append((Y.pop(f, .16), t, g, p))
    desir = lambda t, g=.10, d=.55: L.append((Y.desir(d, 400, 4500), t, g))
    sorak = lambda t, g=.16: L.extend(Y.tahniah(t, g))
    tepuk = lambda t, d=1.8, g=.10: L.extend(Y.tepukan(t, d, g))
    langkah = lambda a, z, s=.19, g=.11, p0=0, p1=0: [L.append((Y.langkah(), float(t), g*R.uniform(.8, 1), p0+(p1-p0)*(t-a)/(z-a))) for t in np.arange(a, z, s)]
    butang = lambda t, f=392, g=.22, p=0: (L.append((Y.blok(), t, g*.7, p)), pop(t, f, g, p))
    def nada(t, f, d=.5, g=.10):   # loceng lembut: hijau menaik, merah menurun
        u = Y.T(d); L.append((np.sin(2*np.pi*f*u)*np.exp(-u*7)+.4*np.sin(4*np.pi*f*u)*np.exp(-u*10), t, g))
    hijau = lambda t: (nada(t, 659), nada(t+.12, 880)); merah = lambda t: (nada(t, 440), nada(t+.14, 330))
    def buih(t, g=.10): u = Y.T(.6); L.append((np.sin(2*np.pi*(300*u+500*u*u))*np.sin(np.pi*np.clip(u/.6, 0, 1)), t, g)); kil(t+.25, 1319, .05, 7)
    for i in V:
        if not i.startswith(("latar", "pesta")): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
        alam(i)
    a = V["buka"][0]; kil(a+.3, 988, .11, 12); [lompat(a+2.1+.5*j, .06, (-.3, .3)[j % 2]) for j in range(3)]; buih(kt("b2", "menjaga")); t = B["b3"]; sorak(t, .17); tepuk(t+1.6, 3.2, .09); [lompat(t+.3+.52*j, .07, (-.4, .4)[j % 2]) for j in range(12)]; [pop(t+.3+.15*j, 440+60*j, .2) for j in range(4)]
    t = kt("u1", "dua"); butang(t, 440, .2, -.3); butang(t+.16, 392, .2, .3); pop(B["u2"]+.2, 494, .2); hijau(kt("u2", "disentuh")-.45); pop(B["u3"]+.2, 392, .2); merah(kt("u3", "disentuh")-.45)
    a = V["letak"][0]; [pop(a+.5+.15*j, 392+50*j, .18, -.5) for j in range(4)]
    for i in range(1, 6): t = kt(f"g{i}", "butang")+.18; pop(B[f"g{i}"]+.35, 700, .10); butang(t, 440 if i < 4 else 330, .28); (hijau if i < 4 else merah)(t+.15)
    pop(B["g6"]+.35, 523, .2); t = kt("g7", "tidak"); butang(t, 330, .28); merah(t+.15)
    pop(V["jadual"][0]+.4, 262, .22); [butang(kt("j1", w)-.15, 440+50*n, .22) for n, w in enumerate(("rambut", "tangan", "pipi"))]; [butang(kt("j2", w)-.15, 349-30*n, .22) for n, w in enumerate(("dada", "perut"))]; kil(T("j2")+.3, 1175, .08, 8); buih(kt("j3", "tidak", 1))
    t = kt("e0", "enam")-.5; [pop(t+.14*j, 392+45*j, .18, -.6+.24*j) for j in range(6)]
    for i in range(1, 7):
        t = B[f"e{i}"]; p = .4 if i % 2 else -.4; [L.append((Y.blok(), t+.3+.28*j, .05, p)) for j in range(5)]; pop(t+1.4, 349, .18, p); t = B[f"r{i}"]; buih(t+.05); butang(t+.35, 294, .2, p); desir(t+.5, .07, .9)
    a = V["tindak"][0]; [pop(a+.55+.35*j, 440+60*j, .2) for j in range(3)]; pop(B["t1"]+.15, 440, .2); t = B["t1a"]; buih(t+.1, .06); pop(B["t2"]+.1, 494, .2); langkah(B["t2"]+.1, B["t3"]-.1, .16, .13, .5, -.5); pop(B["t3"]+.1, 587, .2); langkah(B["t3"], B["t3"]+1.0, .17, .11, .5, .2); kil(kt("t3b", "berani"), 1175, .09, 10)
    [(pop(kt("t4", w)-.2, 440+70*n, .2, -.4+.4*n), kil(kt("t4", w)-.1, 1175+100*n, .05, 6)) for n, w in enumerate(("ibu", "ayah", "guru"))]; kil(kt("t5", "bukan"), 988, .09, 10)
    t = V["cabar"][0]; sorak(t+.3, .17); [lompat(t+.4+.52*j, .07, (-.4, .4)[j % 2]) for j in range(10)]; a = V["tutup"][0]; sorak(a+.3, .15); tepuk(a+.5, 4.6, .09); buih(B["z2"]+.1); buih(kt("z3", "tidak")); t = B["z4"]; sorak(t+.1, .18); tepuk(t+2.2, 4.0, .10); [lompat(t+.3+.52*j, .06, (-.4, .4)[j % 2]) for j in range(12)]; kil(t+2.6, 1319, .10, 12)
    return L
