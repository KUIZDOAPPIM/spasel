"""Kesan bunyi setiap babak: angin, hujan, guruh, percikan air, langkah, kicau burung dan ganjaran. Semua disintesis."""
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(36); kt = lambda i, w: next(a for q, a, b in K[i]["kata"] if q.lower().startswith(w)); bising = lambda n, a, b: Y.bp(R.normal(size=n), a, b)
    def gelung(x, d): n = int(d*SR); f = int(.7*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def angin(d, kuat=1., pusing=3): n = int((d+.8)*SR); u = np.arange(n)/SR; g = .55+.45*np.sin(2*np.pi*u*pusing/d); return gelung(bising(n, 180, 520)*g*2.2*kuat+bising(n, 520, 1300)*g**2.4*1.3*kuat, d)
    def hujan(d, titik=60): n = int((d+.8)*SR); x = bising(n, 900, 7500)*.42+bising(n, 250, 900)*.20; [np.add.at(x, np.arange(a, min(n, a+int(.05*SR))), Y.pop(R.uniform(700, 1700), .05)[:max(0, min(n, a+int(.05*SR))-a)]*R.uniform(.05, .28)) for a in R.integers(0, n, int(d*titik/6))]; return gelung(x, d)
    def guruh(k=1.): n = int(2.6*SR); u = np.arange(n)/SR; return (bising(n, 40, 190)*3.2+bising(n, 190, 600)*.8*np.exp(-u*5))*np.exp(-u*1.5)*np.minimum(1, u*25)*(1+.5*np.sin(u*17))*k
    def cebur(t, g=.34, p=0): n = int(.55*SR); u = np.arange(n)/SR; x = bising(n, 500, 5200)*np.exp(-u*8)*np.minimum(1, u*90)*1.5+bising(n, 160, 600)*np.exp(-u*12)*1.3; return [(x, t, g, p)]+[(Y.pop(R.uniform(600, 1400), .08), t+.12+.07*i, g*.30, p+R.uniform(-.3, .3)) for i in range(5)]
    def kicau(a, b, s=1.8, g=.07):
        for t in np.arange(a+.2, b-.8, s):
            f = R.uniform(3000, 4200); p = R.uniform(-.6, .6); [L.append((Y.cicip(f*R.uniform(.93, 1.07), R.uniform(.07, .13), R.uniform(-.3, .4)), float(t+j*.14), g, p)) for j in range(int(R.integers(2, 5)))]
    lari = lambda a, b, s, g=.10: [(Y.langkah(), t, g, .15*(-1)**i) for i, t in enumerate(np.arange(a, b-.05, s))]
    a, b = V["buka"]; L += lari(a+.1, B["b1"]-.5, .19, .12); kicau(a, B["b6"], 2.3, .06); t = B["aw"]; L += [(Y.desir(1.1, 400, 5000), t+.05, .15), (Y.kilau(9, 1175), t+.7, .15), (Y.boing(), t+1.0, .09), (Y.kilau(8, 1319), kt("b5", "peneroka")-.1, .10), (Y.boing(), kt("b5x", "melompat")-.1, .08), (Y.desir(.7), B["b6"]+.1, .13), *Y.tahniah(B["b6"]+.2, .17), (Y.kilau(9, 1175), K["b6"]["tamat"]+.2, .13)]
    a, b = V["lopak"]; kicau(a, b, 2.2, .05); L += [(Y.pop(R.uniform(900, 1500), .06), a+.4+.31*i, .09, R.uniform(-.6, .6)) for i in range(7)]+[(Y.kilau(8, 1175), a+.5, .10)]
    a, b = V["selamatV"]; L += [q for i in ("s1", "s2", "s3") for q in ((Y.pop(520), B[i]-.02, .13), (Y.loceng(1319, .7), K[i]["tamat"]+.05, .12))]
    a, b = V["demo"]; T0 = B["d4u"]+.10; J1 = B["d6u"]+.10; D = 1.35; L += [(Y.pop(460+45*i, .12), B[q]+.02, .12) for i, q in enumerate(("d1", "d2", "d3", "d4", "d5", "d6"))]+[(Y.boing(), T0, .13), *cebur(B["d5"]+.30, .30), (Y.boing(), J1+.40*D, .13), *cebur(J1+.74*D, .32), (Y.boing(), J1+1.55+.40*D, .13), *cebur(J1+1.55+.74*D, .32, .2), *Y.tepukan(J1+3.0, .9, .10)]
    for i in range(1, 6): a, b = V[f"lo{i}"]; p = (i-3)*.18; L += [(Y.boing(), a+.12+.40*1.3, .15, p), *cebur(a+.12+.74*1.3, .36, p), (Y.loceng((1047, 1175, 1319, 1397, 1568)[i-1], .8), a+1.28, .14, p)]
    a, b = V["giliranV"]; L += [(Y.pop(460), a+.3, .12), (Y.desir(.5), B["g2"]+.05, .10), (Y.kilau(8, 1319), kt("g3", "lopak")-.1, .11)]
    t = K["n4"]["mula"]+.08; L += [(Y.pop(480+60*i), K[f"n{i+1}"]["mula"]-.02, .12) for i in range(3)]+[(Y.boing(), t, .15), *cebur(t+.34*1.35, .32, -.25), *cebur(t+.34*1.35+.02, .28, .25), *Y.tahniah(t+.9, .13)]
    a, b = V["rehat"]; L += [(angin(4, .5, 2), a, .035)]
    a, b = V["kadV"]; L += [(Y.desir(.5, 700, 6000), a+.4+i*.13, .10, (i-1.5)*.3) for i in range(4)]+[(Y.kilau(9, 1047), a+1.0, .13), (Y.boing(), kt("k2", "jom")-.05, .09)]
    a, b = V["panasV"]; kicau(a, b, 2.6, .05); L += [(Y.kilau(9, 988), a+.1, .11), (Y.boing(), B["p4"]+.1, .07)]+lari(B["p2"], b-.2, .5, .06); a, b = V["panasG"]; L += lari(a, b, .5, .07)
    a, b = V["hujanV"]; L += [(hujan(b-a, 90), a, .20)]+lari(B["h1"]+.9, B["h2"], .18, .10)+lari(B["h3"], b-.2, .4, .06)+[(Y.kilau(8, 1319), kt("h2", "berteduh")-.1, .10)]; a, b = V["hujanG"]; L += [(hujan(4, 90), a, .20)]+lari(a, b, .4, .07)
    a, b = V["anginV"]; L += [(angin(b-a, 1, 9), a, .15), (Y.desir(.8, 400, 4000), B["a1"]-.3, .12)]+[(Y.desir(.6, 500, 4000), K[i]["mula"]+.5, .10, p) for i, p in (("a4", -.6), ("a5", .6))]; a, b = V["anginG"]; L += [(angin(4, 1, 2), a, .15)]
    a, b = V["ributV"]; d = B["r1"]-a; L += [(angin(d, 1, 2), a, .20), (hujan(d, 120), a, .20), (guruh(), a+1.0, .24, .3), (Y.desir(.6), B["r1"]-.1, .10), (Y.pop(460), B["r2"]+1.1, .10)]+lari(B["r3"], B["bum"], .25, .10)+[(guruh(1.2), B["bum"]-.02, .55), (Y.loceng(1319, .8), K["r5"]["tamat"]+.2, .13)]; a, b = V["ributG"]; L += lari(a, b, .25, .10)+[(angin(4, .8, 2), a, .06)]
    a, b = V["gameV"]; L += [(Y.desir(.6, 700, 6000), a+.05, .12), (Y.kilau(9, 1047), K["t0"]["tamat"]+.1, .15)]+[(Y.pop(520+70*i, .12), a+.3+i*.1, .10) for i in range(4)]
    a, b = V["cabarV"]; L += [(Y.boing(), a+.1, .10), (Y.kilau(9, 1175), K["c2"]["tamat"]+.1, .14), *Y.tepukan(K["c2"]["tamat"]+.1, .9, .10)]
    a, b = V["c_panas"]; L += lari(a, b, .25, .06); a, b = V["c_hujan"]; L += [(hujan(4, 90), a, .20)]+lari(a, b, .2, .05); a, b = V["c_angin"]; L += [(angin(4, 1, 2), a, .15)]; a, b = V["c_ribut"]; L += lari(a, b, .125, .07)+[(angin(4, .8, 2), a, .06)]
    a, b = V["wiraV"]; L += Y.tahniah(a+.05, .24)+Y.tepukan(K["w1"]["tamat"], 3.6, .17)+[(Y.kilau(9, 1175), K["w2"]["tamat"], .15), *Y.tahniah(K["w2"]["tamat"]+.4, .18)]
    a, b = V["kuizV"]; L += [(Y.pop(460), a+.4, .12), (Y.kilau(8, 1175), K["q0"]["tamat"]+.05, .12)]
    a, b = V["tutup"]; kicau(a, b, 2.6, .05); L += [(Y.boing(), kt("z1", "melompat")-.1, .09), (Y.desir(.6), kt("z2", "bergerak")-.1, .10), (Y.desir(.7, 500, 7000), B["z4"]+.1, .12), *Y.tahniah(K["z4"]["tamat"]+.05, .18), *Y.tahniah(K["z6"]["tamat"]+.1, .24), *Y.tepukan(K["z6"]["tamat"]+.2, 3.2, .17), (Y.kilau(9, 1175), K["z6"]["tamat"]+1.2, .15)]
    return L
