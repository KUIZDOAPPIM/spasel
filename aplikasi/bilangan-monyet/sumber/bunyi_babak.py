"""Bunyi kesan bagi setiap babak: suasana hutan, lompatan, pop kiraan, kepulan awan kartun, sungai dan muzik iringan lagu. Semuanya disintesis; tiada rakaman."""
import os, sys
def kesan(J, Y):
    import numpy as np, soundfile as sf
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(51); T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def gelung(x, d): f = int(.6*SR); n = int(d*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def hutan(i, g=.028, b=.8, c=.006):   # daun, burung jauh dan cengkerik; hujung bersambung semula ke awal
        a, z = V[i]; d = z-a; n = int((d+.7)*SR); u = np.arange(n)/SR; L.append((gelung(Y.bp(R.normal(size=n), 700, 4200)*(.6+.4*np.sin(2*np.pi*u*max(1, round(d/5))/d)), d), a, g))
        s = np.sin(2*np.pi*4350*u)*np.clip(np.sin(2*np.pi*u*round(d*13)/d), 0, 1)**2*(np.sin(2*np.pi*u*round(d*.75)/d) > .1); L.append((gelung(s, d), a, c, .5))
        for t in np.arange(a+.5, z-.9, 2.4/max(b, .01)) if b else []: f = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .030, p)) for j in range(int(R.integers(2, 5)))]
    kicau = lambda t, g=.12, n=4: [L.append((Y.cicip(3200+350*(j % 2), .13, .3-.5*(j % 2)), t+j*.17, g, .2)) for j in range(n)]
    kepak = lambda a, z, g=.10: [L.append((Y.bp(R.normal(size=int(.15*SR)), 180, 1500)*np.sin(np.linspace(0, np.pi, int(.15*SR)))**2, float(t), g, .2)) for t in np.arange(a, z, .22)]
    kil = lambda t, a=1175, g=.11, n=8: L.append((Y.kilau(n, a), t, g))
    lompat = lambda t, g=.13, p=0: L.append((Y.boing(), t, g, p))
    pop = lambda t, f=440, g=.20, p=0: L.append((Y.pop(f, .16), t, g, p))
    awan = lambda t, g=.22, p=0: L.extend([(Y.desir(.45, 300, 3500), t-.12, g, p), (Y.pop(300, .22), t+.05, g, p)])   # kepulan awan kartun
    gigit = lambda t, g=.14, p=0: L.append((Y.bp(R.normal(size=int(.09*SR)), 400, 2600)*np.exp(-Y.T(.09)[:int(.09*SR)]*45), t, g, p))
    air = lambda t, d=1.1, g=.16: L.extend([(Y.ombak(d), t, g, .3), *[(Y.pop(R.uniform(260, 420), .12), t+.15+.13*j, .08, .3) for j in range(4)]])
    tapak = lambda a, z, g=.09, p=.2: [L.append((Y.langkah(), float(t), g, p)) for t in np.arange(a, z, .21)]
    kira = lambda t, i, g=.24: pop(t, (392, 494, 587, 698, 784)[i], g)
    # masa babak buaya (sama seperti adegan.js): monyet turun, buaya timbul, kepulan awan
    M = dict(cerita=(kt("c1", "turun")-.35, T("c1")+.25, kt("c2", "dimakan")+.55), lagu=(B["s3"]+1.0, B["s4"]+.10, B["s5"]+.35), cabaran=kt("q2", "turun")-.4)
    # 1. pembukaan
    hutan("buka", .038, 1.5, .009); a, z = V["buka"]; kicau(a+.3, .16, 5); kicau(a+1.5, .14, 4); kepak(a+.3, a+3.2); L.append((Y.desir(.6, 400, 4500), a+2.3, .12)); pop(a+2.45, 520, .20)
    lompat(B["b1"]-.02, .16); kil(B["b1"]+.35, 1175, .10); t = kt("b2", "matematik"); [kira(t-.05+.22*j, j, .20) for j in range(3)]; L += [(Y.desir(.6), B["b3"]+.25, .15)]; kil(B["b3"]+.55, 1319, .13, 10); L += [*Y.tahniah(T("b3")-.1, .20), *Y.tepukan(T("b3")+.2, 1.9, .13)]
    # 2. kenal monyet
    hutan("kenal"); a = V["kenal"][0]; L.append((Y.desir(.6), a, .12)); [lompat(B["n2"]+.62*j, .11, -.3) for j in range(int((B["n3"]-B["n2"])/.62))]; [L.append((Y.desir(.55, 300, 2600), B["n3"]+.1+1.01*j, .09, (-.3, .3)[j % 2])) for j in range(2)]; kil(B["n4"]+.1, 1319, .11)
    for j in range(3): kira(K[f"n{j+2}"]["mula"]-.05, j); kira(kt("n5", "satu", j)-.06, j)
    L += [*Y.tahniah(kt("n5", "tiga")-.05, .20)]; kil(B["n6"]+.1, 1175, .12, 10); L += [*Y.tepukan(T("n6")-.1, 1.4, .14)]
    # 3. cerita monyet dan buaya (kepulan awan kartun sahaja)
    hutan("cerita", .024, .5); cer = lambda td, tb, tk: (lompat(td, .16, .1), lompat(td+.45, .16, .3), [L.append((Y.langkah(), td+x, .20, .2)) for x in (.75, 1.2)], air(tb), tapak(td+1.4, tb+.6, .06), awan(tk+.02, .24, .3))
    cer(*M["cerita"]); [gigit(kt("c3", "nyam", j), .12, .3) for j in range(3)]; [pop(kt("c3", "kenyang")+.15+.12*j, 620+90*j, .10, .3) for j in range(3)]; pop(kt("c4", "berapakah"), 330, .18)
    hutan("fikir", .022, .5); f = V["fikir"][0]; [L.append((Y.blok(), f+j, .06+.03*(j % 2))) for j in range(4)]
    # 4. jom kira bersama
    hutan("kira"); a = V["kira"][0]; awan(a+.42, .24); lompat(a+.60, .16, -.3); lompat(a+.60, .14, .3); tapak(a+.2, a+1.2, .07, -.5); L += [*Y.tahniah(a+1.3, .14)]; tapak(B["k2"], B["k2"]+1.4, .06, 0)
    for j, i in enumerate(("k3", "k4", "k5")): kira(K[i]["mula"]-.05, j); lompat(B[i]+.35, .08, (-.3, 0, .3)[j])
    t = kt("k6", "pergi")-.45; tapak(t, t+2.4, .08, .5); pop(t+.05, 330, .14, .3); pop(t+.35, 294, .14, .3); pop(K["k7"]["mula"], 392, .18); t = kt("k8", "bersamaan"); [pop(kt("k8", w)-.04, x, .18) for w, x in (("tiga", 587), ("tolak", 440), ("dua", 494))]; L += [*Y.tahniah(t, .22), *Y.tepukan(t+.6, 2.2, .14)]; kil(t+.2, 1319, .12, 10)
    [pop(B["k9"]+.2+.18*j, 440+70*j, .12) for j in range(3)]; awan(kt("k9", "semakin")-.03, .16); awan(kt("k9", "sedikit")+.02, .16)
    # lagu: muzik iringan, tepukan dan kesan mengikut rentak
    hutan("lagu", .012, .2, .002); t0 = B["lagu0"]+.05; BAR = 2.4; x, _ = sf.read(os.environ.get("LAGU", sys.argv[1]+"/lagu.wav")); L += [(x[:, 0], t0, .82, -.35), (x[:, 1], t0, .82, .35)]
    [kira(B["s1"]+.25+.3*j, j, .16) for j in range(3)]; [lompat(B["s2"]+j*BAR+q*.6, .09) for j in range(2) for q in range(2)]; cer(*M["lagu"]); [gigit(B["s5"]+q*.6+j*BAR, .12) for j in (0, 1) for q in range(3)]; kira(B["s6"]+.1, 0, .16)
    [awan(B["s7"]+j*BAR+1.2+.05, .12, 0) for j in range(2)]; L += [*Y.tahniah(B["s8"]+.05, .16), *Y.tepukan(B["laguZ"], 3.4, .17)]
    # 5. boneka
    hutan("boneka"); a = V["boneka"][0]; L.append((Y.desir(.8, 400, 4500), a+.10, .13)); kil(a+.9, 1175, .12, 10); [kira(K[f"p{j+3}"]["mula"]-.05, j) for j in range(3)]; t = B["p6"]+1.15; [L.append((Y.desir(.5, 300, 2600), t+q, .13)) for q in (0, .75)]; pop(t+.55, 330, .18); pop(t+1.30, 294, .18)
    t = kt("p7", "bersamaan"); pop(kt("p7", "satu"), 392, .16); L += [*Y.tahniah(t, .20)]; kil(B["p8"]+.5, 1175, .12, 10); L += [*Y.tepukan(T("p8")-.2, 1.5, .13)]
    # 6. cabaran
    hutan("cabaran"); a = V["cabaran"][0]; [pop(a+.1+.1*j, 392+80*j, .16) for j in range(5)]; kil(K["q0"]["mula"], 1319, .13, 10); L += [*Y.tahniah(K["q0"]["mula"]+.1, .16)]; t = kt("q1", "lima"); [kira(t+.16*j, j, .20) for j in range(5)]
    t = M["cabaran"]; lompat(t, .15, .1); lompat(t+.45, .15, .3); [L.append((Y.langkah(), t+x, .18, .3)) for x in (.8, 1.25)]; pop(t+2.05, 262, .12, .3); hutan("kuiz", .024, .5)
    hutan("semak", .024, .5); [kira(K[f"r{j+1}"]["mula"]-.05, j) for j in range(3)]; L += [*Y.tahniah(T("r3")+.1, .16)]; hutan("pesta", .028, .9)
    # 7. penutup
    hutan("tutup", .030, .9); a = V["tutup"][0]; kil(a+.2, 1047, .13, 10); kicau(a+.5, .12, 5); L += [*Y.tepukan(T("z1")-.2, 1.1, .12)]; [kira(K[f"z{j+2}"]["mula"]-.05, j, .22) for j in range(3)]; [pop(B["z3"]+.35+.32*j, 440+70*j, .10) for j in range(3)]; L += [*Y.tahniah(B["z5"]+.1, .22), *Y.tepukan(T("z5")-.2, 1.5, .18)]; kil(T("z6"), 1175, .14, 10); L += [*Y.tahniah(T("z6")+.1, .18), *Y.tepukan(T("z6"), 2.6, .15)]; kicau(T("z6")+1.4, .11, 5)
    hutan("pokok", .024, .5)
    return L
