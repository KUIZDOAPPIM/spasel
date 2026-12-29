def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; k = lambda i: K[i]["mula"]; z = lambda i: K[i]["tamat"]; L = []; R = np.random.default_rng(3)
    def susun(a, b, s=.42, g=.13): [L.append((Y.blok(), float(t+R.uniform(0, .12)), g*R.uniform(.6, 1), R.uniform(-.6, .6))) for t in np.arange(a, b, s)]
    a, b = V["buka"]; L += [(Y.desir(.7, 500, 7000), a+.1, .2), (Y.boing(), a+.75, .14), (Y.kilau(9, 1175), a+1.05, .16), (Y.pop(420), a+1.9, .2)]; susun(a+.3, b-1.8, .5, .10); L += [(Y.pop(520), k("n2")+1.6, .16), (Y.kilau(7), B["b3"]+3.1, .14)]
    a, b = V["kisah"]; susun(a+.2, B["d1"], .36); L += [(Y.pop(520), k(i)-.12, .2) for i in ("d1", "d2", "d3", "d4")]; L += [(Y.kilau(6, 1319), B["c2"]+.6, .13)]; susun(B["c3"], B["siap"], .22, .15); L += Y.tahniah(B["siap"]+.1, .22)+Y.tepukan(B["siap"]+.3, 3.8, .22)
    a, b = V["jom"]; L += [(Y.desir(.6), a+.1, .18), (Y.boing(), a+.6, .13), (Y.kilau(9), a+1.6, .16)]
    for i in range(1, 8): a = B[f"s{i}"]; L += [(Y.desir(.5), a+.02, .13), (Y.pop(440), a+.55, .22), (Y.pop(520), k(f"s{i}b")-.12, .2), (Y.pop(600), k(f"s{i}c")-.12, .2), (Y.kilau(5, 1319), k(f"s{i}a")+1.8, .08)]
    L += [(Y.kilau(9, 1175), k("s1b")-.1, .16)]; susun(B["s1"]+.2, k("s1b")-.3, .34); L += [(Y.kilau(8), k("s2b"), .12)]; L += [(Y.kilau(8, 988), k("s3b")+.6, .12)]; susun(k("s3c")-.3, V["s3"][1]-.6, .4)
    for a in (B["s4"]+.5, B["s4"]+3.0): L += [(Y.blok(), float(a+t), .30*R.uniform(.5, 1), R.uniform(-.7, .7)) for t in np.sort(R.uniform(.05, 1.05, 26))]
    L += [(Y.desir(.6, 700, 6000), B["s4"]+1.9, .14)]; susun(k("s4c")-.4, V["s4"][1]-1.0, .24, .15); L += [(Y.kilau(9), V["s4"][1]-1.1, .15)]
    L += Y.tepukan(B["s5"]+.2, 3.2, .12); L += [(Y.kilau(8, 1047), k("s5b")-.1, .12), (Y.boing(), k("s6b")-.1, .16), (Y.kilau(9, 880), k("s7b")-.4, .15)]
    a, b = V["kuiz0"]; L += [(Y.desir(.6), a+.05, .2), (Y.boing(), a+.45, .13), (Y.kilau(9, 1175), a+1.0, .17)]
    a, b = V["tutup"]; L += Y.tepukan(a+.2, 2.6, .14)+Y.tahniah(a+.15, .16)+[(Y.pop(460), B["z2"]+.3, .16), (Y.desir(.7, 500, 7000), B["z4"]+.05, .16), (Y.kilau(9, 1175), B["z4"]+1.6, .18), (Y.pop(440), B["z4"]+2.4, .2), (Y.pop(500), B["z4"]+2.65, .2), (Y.pop(560), B["z4"]+2.9, .2), (Y.kilau(7), B["z4"]+3.6, .12)]
    return L
