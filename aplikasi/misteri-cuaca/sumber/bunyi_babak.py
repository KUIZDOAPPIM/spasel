"""Kesan bunyi setiap babak: angin, hujan, guruh perlahan, kicau burung, buih. Semua disintesis."""
def kesan(J, Y):
    import numpy as np
    from scipy.ndimage import gaussian_filter1d as hal
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(21); kt = lambda i, w: next(a for q, a, b in K[i]["kata"] if q.lower().startswith(w))
    bising = lambda n, a, b: Y.bp(R.normal(size=n), a, b)
    # gelung(d): hujung disilang dengan permulaan supaya bersambung
    def gelung(x, d): n = int(d*SR); f = int(.7*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def angin(d, kuat=1., pusing=3): n = int((d+.8)*SR); u = np.arange(n)/SR; g = .55+.45*np.sin(2*np.pi*u*pusing/d); return gelung(bising(n, 180, 520)*g*2.2*kuat+bising(n, 520, 1300)*g**2.4*1.3*kuat, d)
    def hujan(d, titik=60): n = int((d+.8)*SR); x = bising(n, 900, 7500)*.42+bising(n, 250, 900)*.20; [np.add.at(x, np.arange(a, min(n, a+int(.05*SR))), Y.pop(R.uniform(700, 1700), .05)[:max(0, min(n, a+int(.05*SR))-a)]*R.uniform(.05, .28)) for a in R.integers(0, n, int(d*titik/6))]; return gelung(x, d)
    def guruh(): n = int(2.6*SR); u = np.arange(n)/SR; return bising(n, 40, 190)*np.exp(-u*1.5)*np.minimum(1, u*8)*(1+.5*np.sin(u*17))*3.2
    def kicau(a, b, s=1.8, g=.07):
        for t in np.arange(a+.2, b-.8, s):
            f = R.uniform(3000, 4200); p = R.uniform(-.6, .6); [L.append((Y.cicip(f*R.uniform(.93, 1.07), R.uniform(.07, .13), R.uniform(-.3, .4)), float(t+j*.14), g, p)) for j in range(int(R.integers(2, 5)))]
    a, b = V["buka"]; L += [(Y.desir(.7, 400, 5000), a+.2, .14), (Y.kilau(9, 1175), a+.8, .14), (Y.boing(), a+1.1, .10, -.5), (Y.pop(380, .16), a+1.9, .16, .5)]+[(Y.pop(700+60*(i % 4), .10), a+2.3+i*.29, .07, .5) for i in range(10)]
    L += [(Y.desir(.8, 500, 6000), B["b1"]-.4, .14)]; kicau(B["b1"], B["b3"], 1.7, .06); L += [(Y.kilau(7, 1319), kt("b2", "detektif")-.1, .09)]+[(Y.pop(420+90*i, .15), kt("b3", w)-.2, .17, p) for i, (w, p) in enumerate((("panas", -.5), ("hujan", 0), ("ribut", .5)))]+[(Y.desir(.7), B["b5"]-.2, .14), *Y.tahniah(B["b5"]+.3, .16), (Y.kilau(9, 1175), B["b5"]+1.0, .13)]
    a, b = V["kenal"]; L += [(Y.desir(.5), a+.05, .11), (Y.kilau(8, 1319), K["k1"]["tamat"]+.1, .12)]
    a, b = V["ribut"]; L += [(angin(6), a, .30, 0), (hujan(6)*.5, a, .16, 0), (guruh(), a+3.3, .16, .3)]
    a, b = V["hujan"]; L += [(hujan(6, 150), a, .30, 0)]
    a, b = V["panas"]; kicau(a, b, 1.1, .11); L += [(Y.boing(), a+t, .11, p) for t, p in ((.22, -.4), (1.72, .4), (3.22, -.4), (4.72, .4))]
    a, b = V["logV"]; kicau(a, b, 2.4, .04); L += [(Y.pop(460), a+.3, .12)]+[(Y.pop(520+70*i, .14), K[f"g{i+2}"]["mula"]-.15, .14) for i in range(3)]+[(Y.bp(R.normal(size=int(.13*SR)), 2500, 7000)*np.hanning(int(.13*SR)), K["g4"]["mula"]+.2+j*.21, .10, .3) for j in range(12)]
    a, b = V["padang"]; kicau(a, b, 1.5, .05)
    a, b = V["laguV"]; L += [(Y.boing(), a+t, .08, p) for t, p in ((.5, -.5), (1.5, .5))]+[(Y.kilau(9, 1175), K["l2"]["tamat"], .15)]
    for i in ("tariS", "tariP", "tariH", "tariR"): a, b = V[i]; L += [(Y.tepuk(), a+.5+q, .16, (-1)**q*.3) for q in range(4)]
    a, b = V["tariH"]; L += [(hujan(4)*.5, a, .12, 0)]; a, b = V["tariR"]; L += [(angin(4, 1, 2), a, .10, 0)]
    a, b = V["padanV"]; L += [(Y.pop(460), a+.4, .12), (Y.desir(.6, 700, 6000), kt("p1", "kepada"), .10), (Y.kilau(8, 1175), K["p1"]["tamat"]+.1, .12)]
    for i, g in (("anginV", .15), ("layang", .13), ("buih", .06)): a, b = V[i]; d = b-a; L += [(angin(d, 1, 2), a, g, 0)]
    a, b = V["layang"]; kicau(a, b, 2.2, .04); a, b = V["buih"]; L += [(Y.pop(R.uniform(800, 1500), .07), a+.3+q*.42, .05, R.uniform(-.4, .7)) for q in range(13)]
    a, b = V["cabarV"]; L += [(Y.boing(), a+t, .10) for t in (.1, 1.0)]+[(Y.desir(.6, 700, 6000), a+.05, .12), (Y.kilau(9, 1047), K["d1"]["tamat"]+.1, .15)]
    a, b = V["tutup"]; L += Y.tahniah(a+.1, .20)+Y.tepukan(a+.2, 1.6, .12)+[(Y.kilau(8), K["z3"]["mula"], .08), (Y.desir(.7, 500, 7000), B["z4"]+.1, .14)]; kicau(K["z2"]["mula"], K["z3"]["tamat"], 2.6, .04); z = K["z4"]["tamat"]; L += Y.tahniah(z+.1, .24)+Y.tepukan(z+.2, 3.4, .18)+[(Y.kilau(9, 1175), z+1.4, .15)]
    return L
