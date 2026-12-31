"""Bunyi kesan bagi setiap babak. Semua bunyi (termasuk haiwan dan wisel) disintesis."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
def kesan(J, Y):
    import numpy as np, haiwan_bunyi as H
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(45); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]; HOP = .92
    def gelung(x, d): f = int(.6*SR); n = int(d*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def alam(i, g=.020, b=.8):   # daun dan burung jauh; hujung bersambung semula ke awal
        a, z = V[i]; d = z-a; n = int((d+.7)*SR); u = np.arange(n)/SR; L.append((gelung(Y.bp(R.normal(size=n), 700, 4200)*(.6+.4*np.sin(2*np.pi*u*max(1, round(d/5))/d)), d), a, g))
        for t in np.arange(a+.5, z-.9, 2.4/max(b, .01)) if b else []: f = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .024, p)) for j in range(int(R.integers(2, 5)))]
    kicau = lambda t, g=.12, n=4: [L.append((Y.cicip(3200+350*(j % 2), .13, .3-.5*(j % 2)), t+j*.17, g, .2)) for j in range(n)]
    kepak = lambda a, z, g=.10, s=.17: [L.append((Y.bp(R.normal(size=int(.13*SR)), 180, 1500)*np.sin(np.linspace(0, np.pi, int(.13*SR)))**2, float(t), g, .1)) for t in np.arange(a, z, s)]
    kil = lambda t, a=1175, g=.11, n=8: L.append((Y.kilau(n, a), t, g))
    boing = lambda t, g=.12, p=0: L.append((Y.boing(), t, g, p))
    pop = lambda t, f=440, g=.20, p=0: L.append((Y.pop(f, .16), t, g, p))
    desir = lambda t, g=.13, d=.55: L.append((Y.desir(d, 400, 4500), t, g))
    sorak = lambda t, g=.18: L.extend(Y.tahniah(t, g))
    langkah = lambda a, z, s=.18, g=.10, p=.0: [L.append((Y.langkah(), float(t), g*R.uniform(.8, 1), p+R.uniform(-.2, .2))) for t in np.arange(a, z, s)]
    def berat(): u = Y.T(.30); return np.sin(2*np.pi*np.cumsum(84-60*u)/SR)*np.exp(-u*13)+Y.bp(R.normal(size=len(u)), 60, 400)*np.exp(-u*22)*.5
    def kuku(): u = Y.T(.13); return np.sin(2*np.pi*R.uniform(150, 185)*u)*np.exp(-u*34)+Y.bp(R.normal(size=len(u)), 300, 1500)*np.exp(-u*60)*.55
    def derap(a, z, s=.42, g=.24): [L.append((kuku(), float(t)+q, g*w, R.uniform(-.25, .25))) for t in np.arange(a, z, s) for q, w in ((0, .7), (.10, .85), (.20, 1))]   # tiga hentakan kuku
    def ringkik(t, g=.20):   # ringkikan kuda: nada tinggi bergetar yang menurun
        d = 1.35; u = Y.T(d); k = u/d; f = np.interp(k, (0, .12, .35, 1), (760, 1280, 1120, 470))*(1+.055*np.sin(2*np.pi*np.cumsum(np.interp(k, (0, 1), (9, 15)))/SR)); p = 2*np.pi*np.cumsum(f)/SR
        y = sum(np.sin(m*p+m*.7)*w for m, w in ((1, 1), (2, .75), (3, .42), (4, .22), (5, .12)))*(1+.35*np.sin(2*np.pi*13*u)); y = np.tanh(y*.8)+Y.bp(R.normal(size=len(u)), 900, 4200)*(.12+.3*k); L.append((y*np.minimum(1, u*18)*np.minimum(1, (d-u)*5)*.6, t, g, .1))
    def wisel(t, g=.13, d=.75): u = Y.T(d); f = 2350+130*np.sin(2*np.pi*26*u); y = np.sin(2*np.pi*np.cumsum(f)/SR)*(.72+.28*np.sin(2*np.pi*26*u+1))+.22*np.sin(4*np.pi*np.cumsum(f)/SR)+Y.bp(R.normal(size=len(u)), 1900, 5200)*.5; L.append((y*np.minimum(1, u*45)*np.minimum(1, (d-u)*28), t, g))
    ngaum = lambda t, g=.26, s=5: L.append((H.roar(s), t, g))
    def lompatA(t0, z, h=HOP, g=.12):   # boing ketika melompat, hentakan ketika mendarat
        for t in np.arange(t0, z, h): boing(float(t)+h*.34, g); L.append((berat(), float(t)+h*.80, g*1.3))
    for i in V:
        if not i.startswith(("latar", "pesta", "t")) or i == "tutup": desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
    # 1. pembukaan
    a, z = V["buka"]; alam("buka", .024, 1.4); kicau(a+.5, .13, 5); kicau(a+2.2, .10, 4); kepak(a+.3, a+3.2, .04); m1 = B["b1"]-1.3; langkah(m1, m1+1.35, .15, .13); boing(m1+1.4, .10); t = kt("b3", "kita", 1); boing(t+.1, .10, -.4); kicau(t+.3, .08, 3); t = kt("b3", "dan"); langkah(t, B["bt"], .16, .09); sorak(B["bt"], .18); kil(B["bt"]+.05, 1175, .11, 12); [(kil(B["bt"]+1.9*j, 988+190*j, .10, 8), pop(B["bt"]+1.9*j, 440+120*j, .18)) for j in (1, 2)]; [boing(B["bt"]+.35+.9*j, .07) for j in range(5)]
    # 2. arnab
    a, z = V["arnab"]; alam("arnab"); lompatA(a, T("a0")+.1, HOP, .13); [pop(M(i)-.05, 392+70*j, .18) for j, i in enumerate(("a1", "a2", "a3", "a4"))]; desir(M("a3")+.95, .10, .4); boing(M("a3")+1.0, .18); L.append((berat(), M("a3")+2.02, .30)); L.append((berat(), M("a4")+.15, .18))
    [pop(kt("a5", w), 494+80*j, .22) for j, w in enumerate(("satu", "dua", "tiga"))]; g1 = kt("a5", "lompat", 1)-.12; kil(g1, 1175, .12, 10); lompatA(g1-.26, z-.8, HOP, .15)
    # 3. burung
    a, z = V["burung"]; alam("burung", .020, 1.2); kepak(a+.1, T("u0"), .10, .28); kicau(a+.6, .14, 5); [pop(M(i)-.05, 392+80*j, .18) for j, i in enumerate(("u1", "u2", "u3"))]; [desir(kt("u2", w)-.1, .07, .4) for w in ("atas", "bawah")]; [desir(kt("u3", w)-.1, .08, .5) for w in ("kiri", "kanan")]; kepak(B["u4"], z-.6, .06, .33); kil(B["u4"], 1175, .11, 10); [kicau(t, .09, 4) for t in (B["u5"]+1.2, B["u6"]+1.3, B["u6"]+2.6)]
    # 4. harimau
    a, z = V["harimau"]; alam("harimau", .020, .6); [L.append((berat(), float(t), .22, R.uniform(-.2, .2))) for t in np.arange(a+.1, T("h0")+.1, .23)]; ngaum(a+.35, .24); [pop(M(i)-.05, 392+70*j, .18) for j, i in enumerate(("h1", "h2", "h3", "h4"))]; e = T("h0")+.15; f6, f7 = M("h6")-.1, M("h7")-.1; langkah(e, f6, .27, .10); langkah(f6, f7, .17, .13); langkah(f7, z-.5, .40, .08); kil(B["h5"], 1175, .11, 9); ngaum(T("h5")+.1, .16, 4); ngaum(T("h7")+.6, .16, 6)
    # 5. kuda
    a, z = V["kuda"]; alam("kuda", .020, .6); derap(a+.1, T("k0"), .44, .26); ringkik(a+.25, .19); e = T("k0")+.15; [pop(M(i)-.05, 440+110*j, .18) for j, i in enumerate(("k1", "k2"))]; [L.append((Y.langkah(), float(t)+q, .12*w, .1)) for t in np.arange(e, z-.6, .6) for q, w in ((.24, 1), (.432, .75))]; derap(B["k3"], z-.6, .6, .11); kil(B["k3"], 1175, .11, 10); ringkik(T("k3")+1.2, .15)
    # 6. sedia
    a, z = V["cabaran"]; alam("cabaran"); kil(a+.4, 1175, .11, 9); t = kt("i0", "dengar"); pop(t, 587, .16); kil(B["i1"], 1319, .11, 9); L += [*Y.tepukan(T("i1"), 1.0, .10)]
    # 7. kumpulan dan kawasan
    a, z = V["aturan"]; alam("aturan"); sorak(T("g0")+.1, .20); kil(T("g0")+.1, 988, .11, 12); [(pop(kt("g1", w)-.1, f, .22), kil(kt("g1", w)-.1, f*2, .09, 7)) for w, f in (("pemburu", 440), ("haiwan", 587))]; [(pop(M(i)-.1, 392+98*j, .22), desir(M(i)-.1, .11, .6), kil(M(i), 988+130*j, .09, 7)) for j, i in enumerate(("g2", "g3", "g4"))]
    # 8. lima langkah dan keselamatan
    a, z = V["langkah"]; alam("langkah"); [pop(M(f"l{j}")-.05, 392+66*j, .20) for j in range(1, 6)]; w1 = kt("l1", "dibahagikan"); langkah(w1, w1+2.4, .15, .10); t = kt("l2", "sambil"); langkah(t-1.5, B["l3"], .20, .07); boing(t+.5, .07, -.3); kicau(t+1.2, .06, 3); ck = kt("l3", "kumpulan"); wisel(kt("l3", "guru")+.45, .12, .7); st = kt("l3", "menyentuh")-.15; langkah(ck, st, .15, .11); pop(st+.05, 523, .16); kil(st+.1, 1319, .08, 6); langkah(M("l4")+.7, T("l4")+.7, .30, .10, .3); kil(T("l4")+.7, 988, .08, 7)
    t = kt("l5", "peranan"); desir(t-.25, .14, .9); kil(t+.25, 1175, .13, 12); sorak(t+.3, .12); pop(M("r0")-.05, 440, .20); [(pop(M(f"r{j}")-.05, (0, 587, 330, 330, 587, 659)[j], .18), kil(M(f"r{j}"), 1319, .07, 6) if j in (1, 4, 5) else L.append((Y.salah(), M(f"r{j}")-.05, .06))) for j in range(1, 6)]
    # 9. jom bermain
    a, z = V["main"]; alam("main"); sorak(M("m0"), .20); mk = B["mk"]; wisel(mk+.35, .14, .85); langkah(mk+1.3, mk+3.75, .11, .10); Tq = [mk+15*i/4 for i in range(5)]
    for i, b in ((1, Tq[2]-1.15), (2, Tq[3]-1.1)): langkah(Tq[i], b, .15, .11); pop(b+.05, 523, .16); kil(b+.1, 1319, .09, 7)
    [boing(float(t), .09) for t in np.arange(Tq[2]+.3, Tq[3]-1.2, .9)]; langkah(Tq[3], Tq[3]+2.2, .15, .10, .3); kil(Tq[3]+2.3, 988, .10, 8); L += [*Y.tepukan(Tq[3]+2.3, 1.4, .10)]
    wisel(B["m1"]+.05, .11, .5); t = T("m1")+.1; desir(t-.4, .14, .9); kil(t, 1175, .13, 12); mt = B["mt"]; langkah(mt, BM := B["m2"]-1.2, .13, .10); [boing(float(t), .07, .3) for t in np.arange(mt+.3, mt+4, 1.1)]; kicau(mt+1.5, .06, 3); pop(BM+.05, 523, .16); kil(BM+.1, 1319, .09, 7); L += [*Y.tepukan(B["m2"], 1.6, .10)]; pop(kt("m3", "menjaga")-.1, 494, .14); pop(kt("m3", "dan")-.05, 587, .14); [(sorak(M(i)-.05, .20), kil(M(i)-.05, 1175, .11, 12)) for i in ("m4", "m5")]; L += [*Y.tepukan(T("m5"), 1.8, .12)]
    # 10-11. kuiz dan penutup
    a, z = V["cabar"]; alam("cabar", .018, .5); sorak(a+.3, .18); kil(a+.3, 1175, .11, 10)
    a, z = V["tutup"]; alam("tutup", .022, 1.0); sorak(M("z1")-.1, .20); L += [*Y.tepukan(T("z1"), 1.4, .11)]; t = kt("z2", "melompat")-.08; lompatA(t-.14, kt("z2", "terbang")-.5, HOP, .09); t = kt("z2", "terbang")-.08; kepak(t, t+1.6, .05, .3); kicau(t+.3, .07, 3); t = kt("z2", "berlari")-.08; langkah(t, t+1.7, .27, .09); t = kt("z2", "mencongklang")-.08; derap(t, t+2.0, .6, .09); langkah(B["z3"], B["z4"], .17, .06); [desir(float(t), .04, .8) for t in np.arange(B["z4"], B["z5"], 1.43)]
    [(sorak(M(i)-.05, .20), kil(M(i)-.05, 988+130*j, .11, 12)) for j, i in enumerate(("z5", "z6", "z7"))]; L += [*Y.tepukan(T("z7"), 2.6, .13)]
    # latar bergelung: bunyi mengikut haiwan
    a, z = V["tA"]; alam("tA", .016, 0); [(boing(a+.96*j+.33, .15), L.append((berat(), a+.96*j+.77, .18))) for j in range(5)]
    a, z = V["tB"]; alam("tB", .016, 0); [kepak(a+.8*j+.1, a+.8*j+.15, .10) for j in range(6)]; [kicau(a+t, .10, 4) for t in (.4, 2.8)]
    a, z = V["tH"]; alam("tH", .016, 0); langkah(a+.05, z-.1, .30, .11); ngaum(a+.9, .15)
    a, z = V["tK"]; alam("tK", .016, 0); derap(a+.02, z-.25, .60, .20); ringkik(a+1.6, .10)
    for i in ("latarP", "latarQ"): alam(i, .016, .6)
    a, z = V["pesta"]; alam("pesta", .016, 0); L += [*Y.tepukan(a+.1, 4.4, .12)]; [boing(a+.96*j+.2, .06) for j in range(5)]
    return L
