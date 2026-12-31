"""Kesan bunyi setiap babak: hembusan Angin (fuuush), daun, kicau burung, kilauan cahaya Matahari, kain jaket dan ganjaran. Semua disintesis."""
def kesan(J, Y):
    import numpy as np
    from scipy.signal import butter, sosfilt
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(35); kt = lambda i, w: next(a for q, a, b in K[i]["kata"] if q.lower().startswith(w))
    def bising(n, a, b): return sosfilt(butter(2, [a, b], "band", fs=SR, output="sos"), R.normal(size=n))
    def angin(d, k=1., p=3): n = int(d*SR); u = np.arange(n)/SR; g = .6+.4*np.sin(2*np.pi*u*p/d-1); return (bising(n, 180, 520)*g*2.0+bising(n, 520, 1300)*g**2.2*1.1)*k*np.minimum(1, np.minimum(u*2.5, (d-u)*2.5))
    # hembusan mulut: tarik nafas pendek, kemudian "fuuu" (formant rendah) yang berakhir dengan "syy"
    def fuuh(d):
        n = int(d*SR); u = np.arange(n)/SR; a = np.clip((u-.58)*5, 0, 1)*np.clip((d-u)*2.4, 0, 1); s = np.clip((u-d*.62)/(d*.3), 0, 1); t = np.sin(np.pi*np.clip(u/.55, 0, 1))**2*(u < .55)
        return (bising(n, 260, 760)*3.0*(1-.45*s)+bising(n, 900, 1900)*.8+bising(n, 2600, 6500)*(.22+.9*s))*a*(1+.14*np.sin(2*np.pi*7*u))+bising(n, 1200, 4200)*t*.35
    def kicau(a, b, s=1.9, g=.06):
        for t in np.arange(a+.2, b-.8, s):
            f = R.uniform(3000, 4200); p = R.uniform(-.6, .6); [L.append((Y.cicip(f*R.uniform(.93, 1.07), R.uniform(.07, .13), R.uniform(-.3, .4)), float(t+j*.14), g, p)) for j in range(int(R.integers(2, 5)))]
    langkah = lambda a, b, s, g=.09: [(Y.langkah(), t, g, .15*(-1)**i) for i, t in enumerate(np.arange(a, b-.05, s))]
    def cahaya(t, g=.15): return [(Y.kilau(10, 784), t, g), (Y.kilau(9, 1175), t+.45, g*.7), (Y.loceng(523, 2.2), t+.05, g*.6)]
    def tiup(t, d, g=.34): return [(fuuh(d), t, g, -.25), (angin(max(1.2, d-.5), 1, 2), t+.6, g*.45, .3)]
    a, b = V["buka"]; kicau(a, B["b5"], 2.1); L += [(Y.desir(1.6, 400, 4500), a+.4, .16, -.5), (Y.boing(), a+2.0, .08), *tiup(B["fu0"]-.15, 2.4, .30), (Y.kilau(9, 988), B["b2"]-.9, .12), *cahaya(B["si0"]), (Y.boing(), B["b4"]+.1, .07), (Y.desir(.6, 500, 6000), B["b6"]+.05, .12), *Y.tahniah(B["b6"]+.5, .2)]
    a, b = V["tanding"]; kicau(a, B["t1"], 2, .05); L += langkah(a+.1, a+4.8, .42)+[(Y.pop(460), a+.3, .12), (Y.boing(), B["t4"], .08), (Y.desir(.6), B["t5"], .10), *[(Y.pop(440+i*120, .13), B["t6"]+.2+q, .15) for i, q in enumerate((0, .35, .6))], (Y.loceng(784, 1.4), B["t6"]+.9, .16)]
    a, b = V["tiup"]; L += [(angin(b-a-4, .7, 7), a+.6, .09), *tiup(B["fu1"]-.55, 3.1), *tiup(B["fu2"]-.55, 5.8, .36), *tiup(B["fu3"]-.55, 3.6, .36)]+[(Y.desir(.28, 300, 2200), t, .10, R.uniform(-.3, .3)) for t in np.arange(B["fu1"]+.5, B["fu3"]+2.8, .52)]+[(Y.boing(), B["topi"]+.2, .12), (Y.pop(380), B["topi"]+1.4, .12), (Y.salah()*.8, B["a3"]-.1, .06), (Y.kilau(7, 1319), B["sengih"]+.2, .10)]
    a, b = V["suria"]; kicau(B["si1"], B["m7"], 2.7, .045); L += [*cahaya(B["si1"]+.2, .17), (Y.kilau(9, 880), B["si2"]+.2, .10), (Y.pop(520), B["lap"]+.3, .08), (Y.desir(.4, 400, 3000), B["tangT"]+.5, .13), (Y.pop(560), B["tangT"]+1.2, .10), (Y.desir(.9, 300, 2600), B["tangJ"]+.8, .17), (Y.desir(.5, 300, 2600), B["tangJ"]+2.0, .14), (Y.kilau(9, 1175), B["tangJ"]+2.6, .15), *Y.tahniah(B["m4"]+.05, .18), (Y.boing(), B["m5"], .07), *Y.tahniah(B["m7"]+.1, .22), *Y.tepukan(B["m7"]+.4, 2.6, .13)]
    a, b = V["ujiD"]; L += [(Y.cicip(3300, .1), a+.8, .04, -.4), (Y.cicip(3600, .1), a+.95, .04, -.4), (Y.cicip(3900, .09), a+2.3, .035, .5)]
    a, b = V["ujiAng"]; L += tiup(a+.1, 5.0, .34); a, b = V["ujiMat"]; L += cahaya(a+.25, .16)+[(Y.desir(.4, 400, 3000), a+3.1, .12), (Y.desir(.9, 300, 2600), a+5.0, .16), (Y.kilau(9, 1175), a+6.7, .14)]
    a, b = V["ajar"]; kicau(a, b, 2, .05); L += [(Y.kilau(9, 1047), a+.6, .14)]
    for i in range(1, 5): a, b = V[f"n{i}"]; kicau(a, b, 3, .035); L += [(Y.pop(420+50*i), a+.45, .12), (Y.kilau(8, (988, 1047, 1175, 1319)[i-1]), a+.55, .12)]
    a, b = V["slogan"]; L += Y.tahniah(K["p5"]["mula"]-.05, .18)+Y.tahniah(K["p6"]["tamat"]+.05, .22)+Y.tepukan(K["p6"]["tamat"]+.1, 2.0, .15)
    a, b = V["kuizV"]; L += [(Y.boing(), a+.1, .10), (Y.kilau(8, 1175), K["q0"]["tamat"]+.05, .13)]; a, b = V["refV"]; L += [(Y.kilau(8, 880), a+.2, .12)]; a, b = V["mainV"]; L += [(Y.boing(), a+.1, .09), (Y.kilau(9, 1175), K["g0"]["tamat"]+.05, .13)]
    a, b = V["s1"]; L += langkah(a+.05, a+.9, .19, .12)+[(Y.langkah(), a+.98, .32), (Y.salah()*.7, a+1.15, .07)]+langkah(a+1.4, b-.8, .22, .06); a, b = V["s1B"]; L += [(Y.desir(.5), a+.9, .10), (Y.kilau(9, 1175), a+2.3, .15)]
    a, b = V["s2"]; L += [(Y.desir(.3, 1500, 6500), a+.95, .10), (Y.pop(300), a+1.5, .12), (Y.salah()*.7, a+1.8, .06)]; a, b = V["s2B"]; L += [(Y.desir(.3, 1500, 6500), a+3.2, .10)]+langkah(a+3.8, a+5.1, .3, .07)+[(Y.pop(260), a+6.0, .16), (Y.kilau(9, 1175), a+6.2, .15)]
    derit = lambda f=620: np.sin(2*np.pi*np.cumsum(f+90*np.sin(np.linspace(0, np.pi, int(.28*SR))))/SR)*np.sin(np.linspace(0, np.pi, int(.28*SR)))**2
    a, b = V["s3"]; L += [(derit(620+60*(i % 2)), t, .025, .3) for i, t in enumerate(np.arange(a+.3, b-.3, 1.0))]+langkah(a+.05, a+1.2, .2, .08)+[(Y.salah()*.7, a+1.9, .05)]
    a, b = V["s3L"]; L += [(derit(620+60*(i % 2)), a+.5+i, .022, .3) for i in range(4)]; a, b = V["s3B"]; L += [(derit(620+60*(i % 2)), t, .022, .2) for i, t in enumerate(np.arange(a+.4, b-.3, 1.0))]+[(Y.kilau(8, 988), a+.8, .11), (Y.kilau(9, 1319), a+3.7, .15)]
    a, b = V["anak"]; L += [(Y.kilau(9, 1047), a+.3, .12), *Y.tahniah(K["y2"]["tamat"], .22), *Y.tepukan(K["y2"]["tamat"]+.1, 2.0, .16)]
    a, b = V["tutup"]; kicau(a, B["z6"], 2.6, .05); L += [(Y.kilau(8, 1175), B["salam"]+.1, .15), (Y.boing(), B["salam"]+.2, .06), *Y.tahniah(K["z6"]["mula"]-.05, .18), *Y.tahniah(K["z7"]["tamat"], .22), *Y.tepukan(K["z7"]["tamat"]+.1, 1.8, .15), *Y.tahniah(K["z8"]["tamat"]+.1, .22), *Y.tepukan(K["z8"]["tamat"]+.2, 2.8, .16), (Y.kilau(9, 1175), K["z8"]["tamat"]+1.2, .14)]
    return L
