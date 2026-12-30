"""Kesan bunyi setiap babak: tiupan angin perlahan dan kuat, desir daun, kicau burung, celup air, cap jari. Semua disintesis."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(37); kt = lambda i, w: next(a for q, a, b in K[i]["kata"] if q.lower().startswith(w))
    bising = lambda n, a, b: Y.bp(R.normal(size=n), a, b)
    # hujung disilang dengan permulaan supaya klip bergelung bersambung
    def gelung(x, d): f = int(.7*SR); n = int(d*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def angin(d, k=.4, pusing=2):   # k = 0 perlahan ... 1 kuat; angka atau fungsi masa
        n = int((d+.8)*SR); u = np.arange(n)/SR; k = np.interp(u, np.arange(0, d+1, .1), [k(q) for q in np.arange(0, d+1, .1)]) if callable(k) else k; g = .60+.40*np.sin(2*np.pi*u*pusing/d+.6)
        return gelung(bising(n, 160, 480)*g*(.5+1.7*k)+bising(n, 480, 1250)*g**2*(.10+1.3*k)+bising(n, 2600, 7000)*g**3*(.10+.22*k), d)   # jalur tinggi = desir daun
    def tiup(i, g, k=.4, p=2, a=None, z=None): a = V[i][0] if a is None else a; z = V[i][1] if z is None else z; L.append((angin(z-a, k, p), a, g, 0))
    def kicau(a, b, s=1.8, g=.06):
        for t in np.arange(a+.2, b-.8, s): f = R.uniform(3000, 4200); p = R.uniform(-.6, .6); [L.append((Y.cicip(f*R.uniform(.93, 1.07), R.uniform(.07, .13), R.uniform(-.3, .4)), float(t+j*.14), g, p)) for j in range(int(R.integers(2, 5)))]
    percik = lambda: Y.pop(R.uniform(500, 900), .09)
    a, b = V["buka"]; kicau(a, B["b3"], 1.6, .07); tiup("buka", .16, lambda t: .12+.5*min(1, max(0, t-(K["b3"]["tamat"]-a))/1.2), 4); L += [(Y.desir(.7, 400, 5000), a+.3, .13), (Y.kilau(9, 1175), a+.8, .13), (Y.kilau(8, 1319), kt("b1", "saintis"), .08), (Y.desir(.5), B["b2"]-.1, .10), (Y.pop(460, .15), K["b3"]["tamat"]+.35, .15)]
    a, b = V["luar"]; kicau(a, b, 2.2, .05); tiup("luar", .10, .15); L += [(Y.desir(.6), a+.35, .12), (Y.kilau(8, 1175), K["l1"]["tamat"], .10), (Y.pop(520, .14), B["l2"]+.15, .14)]
    a, b = V["perhati"]; tiup("perhati", .34, lambda t: .35 if t < 17 else .35-.27*min(1, t-17) if t < 23.8 else .08+.92*min(1, (t-23.8)/1.4), 9); kicau(a+18, a+23.5, 1.4, .08); L += [(Y.pop(480+60*i, .14), a+6*i+.15, .15) for i in range(5)]
    for i, k, g in ((1, .4, .14), (2, .4, .14), (3, .08, .12), (4, .95, .26)): tiup(f"T{i}", g, k, 1); tiup(f"J{i}", g*1.1, k, 1); L.append((Y.pop(560, .13), V[f"T{i}"][0]+.1, .13))
    tiup("fikir", .14, .4, 2); tiup("lembut", .20, .06, 2); kicau(*V["lembut"], 1.7, .07); tiup("kuat", .46, 1, 3)
    a, b = V["eks"]; tiup("eks", .14, lambda t: .15 if t < B["x3"]-a else .45 if t < K["x5"]["tamat"]-a else .75, 5); L += [(Y.kilau(8, 1175), K["x1"]["tamat"]-.2, .11), (Y.pop(520, .14), kt("x2", "basahkan")-.15, .14), (Y.pop(620, .14), kt("x2", "angkat")-.05, .14)]+[(percik(), kt("x2", "basahkan")+.45+.17*i, .13, -.2) for i in range(6)]+[(Y.kilau(6, 1568), kt("x4", "sejuk"), .10)]
    tiup("cubaL", .16, .45, 2)
    a, b = V["seni"]; L += [(Y.desir(.6), a+.4, .12), (Y.kilau(9, 1047), kt("s1", "hasilkan"), .11)]
    a, b = V["pelangi"]; m0, m1 = a+.7, b-.9; L += [(Y.pop(440*2**(2*int(w)/12)*R.uniform(.98, 1.02), .07), m0+(m1-m0)*w/6, .09, (w % 1-.5)*.8) for w in np.arange(0, 6, 1/7) if w % 1 > .1]+[(Y.kilau(9, 1175), m1, .14)]
    a, b = V["kapas"]; T1 = (b-1.1-a-.8)/8; L += [(bising(int(.10*SR), 300, 1500)*np.hanning(int(.10*SR)), a+.8+(i//3+.50+.10*(i % 3))*T1, .26, (-.4, .4)[i % 2]) for i in range(24)]+[(Y.kilau(8, 1319), b-1.1, .13)]
    a, b = V["titis"]; T1 = (b-1.0-a-.7)/4; L += [(q, a+.7+(i+.44)*T1, g, (-.4, -.2, .3, .5)[i]) for i in range(4) for q, g in ((Y.tepuk()*.6, .12), (Y.pop(300+40*i, .16), .20))]+[(Y.kilau(8, 1319), b-.9, .12)]
    a, b = V["cantum"]; L += [(Y.pop(700+30*i, .07), a+.35+.2*i, .08) for i in range(7)]+Y.tahniah(a+2.3, .18)+[(Y.kilau(9, 1175), a+2.7, .12)]
    a, b = V["galeri"]; L += [(Y.desir(.8, 500, 6000), a+.05, .11), (Y.kilau(9, 1175), a+.5, .11), (Y.kilau(7, 1319), a+5.7, .08)]
    a, b = V["kuizV"]; L += [(Y.boing(), a+t, .10) for t in (.2, 1.0)]+[(Y.desir(.6, 700, 6000), a+.1, .12), (Y.kilau(9, 1047), K["k1"]["tamat"]+.1, .13)]
    a, b = V["betul"]; L += [(Y.tepuk(), a+.2+.33*i, .10, (-1)**i*.3) for i in range(8)]
    a, b = V["tutup"]; tiup("tutup", .10, .25, 4); L += Y.tahniah(a+.2, .20)+Y.tepukan(a+.3, 1.8, .12)+[(Y.kilau(8), B["z3"]+.1, .10), (Y.desir(.7, 500, 7000), B["z4"]+.1, .13)]; kicau(B["z2"], B["z3"], 2.4, .04); z = K["z4"]["tamat"]; L += Y.tahniah(z+.1, .22)+Y.tepukan(z+.2, 3.2, .16)+[(Y.kilau(9, 1175), z+1.4, .14)]
    return L
