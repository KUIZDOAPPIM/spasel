def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; L = []; R = np.random.default_rng(5); e = lambda i: K[i]["tamat"]
    def at(i, w, n=0): q = [k for k in K[i]["kata"] if k[0].lower().startswith(w)]; return (q[n] if n < len(q) else q[0] if q else K[i]["kata"][0])[1]
    def pop(t, f=480, g=.2): L.append((Y.pop(f), float(t), g))
    def burung(a, b, g=.05): [L.append((Y.cicip(float(R.uniform(2800, 4200))), float(t+R.uniform(0, .8)), g*R.uniform(.5, 1), R.uniform(-.8, .8))) for t in np.arange(a, b-1, 1.7)]
    def ombak(a, b, g=.05): [L.append((Y.ombak(4), float(t), g, R.uniform(-.4, .4))) for t in np.arange(a, b-2.5, 3.1)]
    a, b = V["buka"]; L += [(Y.desir(.9, 300, 4000), a+1.8, .2), (Y.pop(300), a+3.6, .2), (Y.kilau(9, 1100), a+3.8, .15), (Y.desir(1.2, 400, 5000), a+5.0, .10)]; [pop(at("n2", "tempat")+i*.45+.2, 460+80*i, .2) for i in range(3)]; pop(B["b3"]+.5); pop(B["b3"]+.9, 560); L += Y.tahniah(e("n3")+.4, .2)
    a, b = V["karnival"]; L += Y.tepukan(a+.1, 2.2, .10)+[(Y.kilau(8), a+.2, .12), (Y.hon(), a+.9, .10), (Y.hon(), B["a3"]+.2, .09), (Y.ngauman(), B["a4"]+.1, .10), (Y.boing(), e("a5")+.1, .12)]; [pop(at("a3", w, n), 440+50*i) for i, (w, n) in enumerate([("kuala", 0), ("negeri", 0), ("kereta", 0), ("proton", 1)])]; [pop(e("a6")+.3+i*.8, 420+45*i, .22) for i in range(6)]; L += [(Y.kilau(7), e("a6")+5.0, .13)]; [pop(K[i]["mula"]-.12, 520, .15) for i in ("a1", "a2", "a4", "a5")]
    a, b = V["kota"]; burung(a, b); [L.append((Y.langkah(), float(t), .13)) for t in np.arange(a+.3, B["k2"], .46)]; [pop(at("b4", w, n), 420+45*i, .22) for i, (w, n) in enumerate([("kota", 0), ("bukit", 0), ("sungai", 0), ("portugis", 0), ("kota", 1), ("sungai", 1)])]; L += [(Y.kilau(7), e("b4")+.3, .13)]; [pop(K[i]["mula"]-.12, 520, .15) for i in ("b2", "b3")]
    a, b = V["masjid"]; burung(a, b, .045); ombak(B["m3"]-.3, B["m4"], .10); ombak(a, B["m3"], .035); L += [(Y.kilau(8), at("m1", "tahun"), .12)]; pop(at("m2", "sultan")); pop(at("m3", "selat")); pop(at("m3", "selat", 1), 560); pop(at("m6", "masjid"), 420); pop(at("m6", "selat"), 465); [pop(e("m6")+.1+i*.8, 510+45*i, .22) for i in range(4)]; L += [(Y.kilau(7), e("m6")+3.1, .13)]; [pop(K[i]["mula"]-.12, 520, .15) for i in ("m4", "m5")]
    a, b = V["studio"]; L += Y.tepukan(a+.1, 1.6, .12)
    for q in ("c2", "c3"): L += [(Y.desir(.9, 400, 6000), B[q]+.7, .16), (Y.kilau(10, 988), B[q]+1.3, .15)]; [pop(B[q]+1.8+i*.55, 440+50*i, .15) for i in range(4)]
    for i in range(1, 6): t = K[f"e{i}"]["kata"][1][1]-.05; pop(B[f"e{i}"]+.2, 420, .2); L += [(Y.desir(.6, 500, 7000), t-.4, .14), (Y.kilau(8, 1175), t+.05, .15)]; pop(t+.3, 600, .2)
    a, b = V["kuiz0"]; L += [(Y.desir(.6), a+.05, .2), (Y.boing(), a+.45, .13), (Y.kilau(9, 1175), a+1.0, .17)]
    a, b = V["ayat0"]; L += [(Y.desir(.6), a+.05, .2), (Y.boing(), a+.5, .13), (Y.kilau(9, 1175), a+.9, .15)]
    a, b = V["tutup"]; L += Y.tepukan(a+.2, 2.6, .13)+Y.tahniah(a+.15, .15); pop(at("z2", "kata")); pop(at("z2", "manakala"), 560); pop(at("z3", "huruf"), 600); L += [(Y.desir(.7, 500, 7000), B["z4"]+.05, .15), (Y.kilau(9, 1175), e("z4")+.7, .18)]+[(Y.pop(440+60*i), e("z4")+2.0+i*.3, .2) for i in range(3)]
    return L
