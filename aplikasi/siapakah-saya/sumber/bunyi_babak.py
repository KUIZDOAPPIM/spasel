"""Kesan bunyi setiap babak: suasana hutan (daun, unggas, cengkerik), langkah, ngauman, bunyi gajah, kicauan, alat kraf dan ganjaran. Semua disintesis."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(38); T = lambda i: K[i]["tamat"]; kt = lambda i, w: next(a for q, a, b in K[i]["kata"] if q.lower().startswith(w))
    def gelung(x, d): f = int(.6*SR); n = int(d*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def hutan(i, g=.034, b=1., c=.010):   # desir daun, unggas jauh dan cengkerik; hujung klip bersambung semula
        a, z = V[i]; d = z-a; n = int((d+.7)*SR); u = np.arange(n)/SR; L.append((gelung(Y.bp(R.normal(size=n), 700, 4200)*(.6+.4*np.sin(2*np.pi*u*max(1, round(d/5))/d)), d), a, g))
        s = np.sin(2*np.pi*4350*u)*np.clip(np.sin(2*np.pi*u*round(d*13)/d), 0, 1)**2*(np.sin(2*np.pi*u*round(d*.75)/d) > .1); L.append((gelung(s, d), a, c, .5))
        for t in np.arange(a+.5, z-.9, 2.4/max(b, .01)) if b else []: f = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .034, p)) for j in range(int(R.integers(2, 5)))]
    langkah = lambda a, b, s, g=.10, p=0: [L.append((Y.langkah(), float(t), g, p+(-.15, .15)[i % 2])) for i, t in enumerate(np.arange(a, b, s))]
    def berat(): u = Y.T(.34); return np.sin(2*np.pi*np.cumsum(78-60*u)/SR)*np.exp(-u*11)+Y.bp(R.normal(size=len(u)), 60, 400)*np.exp(-u*20)*.5
    def gajah(d=1.15):   # tiupan belalai: nada berdengung, naik kemudian turun, dengan getaran kasar
        u = Y.T(d); k = u/d; f = 330+260*np.sin(np.pi*np.clip(k*1.15, 0, 1))**.8+16*np.sin(2*np.pi*9*u); p = np.cumsum(f*(1+.02*np.interp(u, np.linspace(0, d, 60), R.normal(size=60))))/SR
        y = sum(np.sin(2*np.pi*m*p)*g for m, g in ((1, .5), (2, 1), (3, .8), (4, .55), (5, .35), (6, .2)))*(1+.35*np.sin(2*np.pi*34*u)); y = np.tanh(y*.9)+Y.bp(R.normal(size=len(u)), 900, 3800)*.35; return y*np.minimum(1, u*22)*np.minimum(1, (d-u)*6)*.6
    def ngaum(d=1.0): u = Y.T(d); k = np.sin(np.pi*u/d); return np.tanh(2.2*np.sin(2*np.pi*np.cumsum(88+52*k)/SR)*(1+.6*np.sin(2*np.pi*25*u)))*k**.8*.6+Y.bp(R.normal(size=len(u)), 180, 1100)*k**2*.5
    def kunyah(a, z, g=.10): [L.append((Y.bp(R.normal(size=int(.09*SR)), 500, 3600)*np.exp(-Y.T(.09)[:int(.09*SR)]*45), float(t), g*R.uniform(.7, 1), .1)) for t in np.arange(a, z, .29)]
    kicau = lambda t, g=.13, n=4: [L.append((Y.cicip(3200+350*(j % 2), .13, .3-.5*(j % 2)), t+j*.17, g, .2)) for j in range(n)]
    kepak = lambda a, z, g=.12: [L.append((Y.bp(R.normal(size=int(.15*SR)), 180, 1500)*np.sin(np.linspace(0, np.pi, int(.15*SR)))**2, float(t), g, .2)) for t in np.arange(a, z, .22)]
    kil = lambda t, a=1175, g=.11, n=8: L.append((Y.kilau(n, a), t, g))
    # pembukaan
    hutan("buka", .046, 1.2, .012); a, b = V["buka"]; kepak(a+.3, a+2.1); kicau(a+1.0, .12, 5); L += [(Y.desir(1.2, 300, 3500), a+2.2, .10), (Y.boing(), B["b1"], .08), (Y.desir(.7), B["b3"], .10)]; kil(B["b3"]+.4, 1319); kil(kt("b5", "bersembunyi"), 988, .08, 6); L += [(Y.desir(.6), B["b6"]-.05, .12), *Y.tahniah(B["b6"]+.3, .22), *Y.tahniah(T("b6")+.1, .20), *Y.tepukan(T("b6")+.1, 2.0, .13)]
    # enam misi: kemasukan haiwan
    for i, x in enumerate(("ze", "ha", "ga", "ar", "ku", "bu")):
        hutan("m_"+x); hutan("l_"+x, .03, 0, .008); hutan("n_"+x, .03, .6); a, b = V["m_"+x]; M = B[x+"M"]; kil(a+.1, 988, .08, 6); L += [(Y.pop(420+90*j, .14), B[f"{x}{j+1}"]+.05, .13) for j in range(3)]+[(Y.boing(), B[x+"4"]+.1, .09)]
        l = V["l_"+x][0]; L += [(Y.blok(), l+j, .10+.05*(j % 2)) for j in range(4)]
        if x == "ze": langkah(M+.05, M+1.9, .17, .16, .2)
        if x == "ha": L += [(Y.desir(.35, 500, 4500), t, .09, .3) for t in (M-3.2, M-2.1, M-.9, M+.05)]+[(Y.desir(.6, 300, 3500), M+.35, .14), (Y.langkah(), M+1.15, .34), (ngaum(.9), M+1.25, .20)]
        if x == "ga": [L.append((berat(), float(t), .42, .2)) for t in np.arange(a+.7, B["ga1"]+.6, .62)]; L.append((gajah(1.1), a+2.6, .11, .4)); L.append((gajah(.9), kt("ga2", "belalai")+1.5, .05, .2))
        if x == "ar": T0 = M-a+1.2; [L.append((Y.boing(), a+.4+T0*(j+.2)/5, .11, .3-.05*j)) for j in range(5)]
        if x == "ku": langkah(a+.3, B["ku3"]+.3, .74, .11, .2)
        if x == "bu": kepak(a+.2, M+.9); kicau(a+.2, .13, 5); kicau(T("bu0")+.1, .15, 5); kepak(kt("bu2", "terbang")-.2, B["bu3"]-.2)
        a = V["n_"+x][0]; L += [*Y.tahniah(a+.05, .24), *Y.tepukan(T(x+"6")-.2, 1.6, .15)]; k = [q for q in K[x+"6"]["kata"]]; L += [(Y.loceng(784*2**(j/6), .5), q[1]-.02, .10) for j, q in enumerate(k[:-1])]; kil(k[-1][1]-.05, 1319, .12)
        if x == "ha": L.append((ngaum(.8), a+.1, .14))
        if x == "ga": L.append((gajah(1.0), a+.1, .10))
        if x == "bu": kicau(a+.15, .12, 4)
        # ciri-ciri dan makanan
        hutan("c_"+x, .026, .5, .006); L += [(Y.pop(440+80*j, .15), B[f"{x}t{j+1}"]+.02, .16) for j in range(3)]; kil(B[x+"a"]+.1, 1175, .09); kunyah(B[x+"t3"]+.1, B[x+"a"]-.2, .06)
        hutan("e_"+x, .026, .5, .006); a, b = V["e_"+x]; kunyah(a+.05, K[x+"m"]["mula"]-.3); kunyah(T(x+"m")+.35, b-.15)
    hutan("mkn", .036); kil(B["f1"]+.1); L += [(Y.boing(), B["f2"]+.1, .09)]; hutan("mknT", .034); kunyah(kt("f3", "perlu"), kt("f3", "supaya")-.3, .05); kil(kt("f3", "supaya"), 988, .09)
    # kraf ikan kertas
    for i in ("kraf", "kr1", "kr2", "kr3", "kr4", "kr5", "kr6", "krafT"): hutan(i, .020, .4, .004)
    kil(kt("k0", "kraf")-.1, 1175, .13); L += [(Y.pop(440+90*j, .15), kt("k1", w)-.06, .20, (-.5, 0, .3, .5)[j]) for j, w in enumerate(("kertas", "gunting", "gam", "pensel"))]
    guris = lambda a, z, g=.05: [L.append((Y.desir(.20, 1800, 6500), float(t), g*R.uniform(.7, 1), .1)) for t in np.arange(a, z, .24)]
    guris(B["k2"]+.9, V["kr2"][1]-.8); [L.append((Y.klik(R.uniform(2400, 3200), .06), float(t), .13, .1)) for t in np.arange(B["k3"]+.8, B["kg"]-1.0, .45)]; L += [(Y.desir(.6, 800, 5000), B["kg"]-.75, .08), (Y.loceng(880, .9), B["kg"]+.1, .13), (Y.loceng(880, .9), B["kg"]+.45, .13)]
    guris(B["k4"]+.8, V["kr4"][1]-1.1, .045); kil(V["kr4"][1]-1.0, 1319, .12); L += [(Y.desir(.35, 700, 5000), t, .09) for t in np.arange(kt("k5", "dibuka")-.1, V["kr5"][1]-.4, 1.2)]; guris(kt("k6", "lukiskan")+.1, V["kr6"][1]-1.6, .045); kil(V["kr6"][1]-1.4, 1175, .12)
    L += [(Y.desir(.6, 700, 5000), V["krafT"][0]+.3, .10), (Y.boing(), V["krafT"][0]+1.2, .10), *Y.tahniah(B["k8"]+.05, .24), *Y.tahniah(T("k8"), .24), *Y.tepukan(T("k8"), 1.6, .16)]
    for i in ("teka", "taman", "hos", "cuba", "pesta"): hutan(i, .030, .8, .008)
    # penutup
    hutan("tutup", .036, .9); kil(B["z1"]-.9, 1047, .12); kil(B["z4"]+.2, 988, .09); L += [*Y.tahniah(B["z5"]+.1, .18), *Y.tahniah(T("z5"), .20), *Y.tahniah(T("z6"), .24), *Y.tepukan(T("z6"), 1.5, .16), *Y.tepukan(T("z7"), 2.6, .15)]; kil(T("z7")+.3, 1175, .14); L.append((gajah(1.1), T("z7")+.9, .06, -.5)); kicau(T("z7")+1.6, .10, 5)
    return L
