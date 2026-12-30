"""Kesan bunyi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py. Tiada bunyi yang menakutkan."""
import numpy as np
R = np.random.default_rng(61)
def air(Y, d):   # air paip mengalir
    u = np.arange(int(d*Y.SR))/Y.SR; n = Y.bp(R.normal(size=len(u)), 900, 6500); return n*np.minimum(1, u*5)*np.minimum(1, (d-u)*4)*(.75+.25*np.sin(2*np.pi*5.3*u)*np.sin(2*np.pi*1.7*u))
def ting(Y, f=1568, d=.5): u = Y.T(d); return (np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*f*2.76*u))*np.exp(-u*9)
def tup(Y, f=300, d=.16): u = Y.T(d); return np.sin(2*np.pi*(f*np.exp(-u*9)+80)*u)*np.exp(-u*22)
def kesan(J, Y):
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; L = []; T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def burung(i, g=.030, s=2.4):
        a, b = V[i]
        for t in np.arange(a+.5, b-1, s): f = R.uniform(2700, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), g, p)) for j in range(int(R.integers(2, 4)))]
    def lompat(a, b, s, g=.10): [L.append((Y.boing(), float(t), g*.7, (-.3, .3)[i % 2])) for i, t in enumerate(np.arange(a, b, s))]
    def langkah(a, b, s=.27, g=.09): [L.append((Y.langkah(), float(t), g, (-.25, .25)[i % 2])) for i, t in enumerate(np.arange(a, b, s))]
    a, b = V["buka"]; burung("buka"); L += [(Y.desir(1.2, 400, 5000), a+.2, .12), (Y.kilau(9, 1175), a+.8, .11)]; langkah(a+.1, a+3.3); lompat(a+3.7, B["b1"]-.4, .52)
    L += [(Y.desir(.5), B[q]-.15, .08) for q in ("b1", "b2", "b3")]+[(Y.pop(560, .15), K["b1"]["mula"], .14), (Y.pop(660, .15), K["b2"]["mula"], .14), (Y.kilau(10, 1047), K["b3"]["mula"]-.1, .13)]+[(Y.pop(480+110*i, .15), B["b4"]+.3+.9*i, .18, (-.4, 0, .4)[i]) for i in range(3)]+Y.tahniah(B["b4"]+3.0, .14)
    a, b = V["badan"]; L += [(Y.kilau(8, 1175), a+.2, .11)]+[(Y.pop(500+70*i, .14), kt("n2", w)-.3, .15) for i, w in enumerate(("melihat", "mendengar", "bercakap", "berjalan", "melakukan"))]; langkah(kt("n2", "berjalan"), kt("n2", "melakukan")-.2, .36); lompat(kt("n2", "melakukan"), b-.3, .475)
    for i, q in enumerate(("kepala", "mata", "hidung", "mulut", "telinga", "tangan", "jari", "perut", "kaki")): t = B["g_"+q]; L += [(Y.desir(.35), t+.02, .07), (ting(Y, 784*2**(i/12*1.3)), t+.42, .13), (Y.kilau(5, 1175+60*i), t+.6, .06)]
    for i in ("c1", "c2", "c3"): L += [(Y.boing(), B[i]+.15, .10), (Y.pop(700, .14), K[i]["mula"]-.05, .14)]+[(ting(Y, 1047), B[i+"t"]+j, .16) for j in range(3)]+[(Y.kilau(8, 1319), B[i+"j"]+.05, .13), (Y.pop(620, .15), B[i+"j"]+.3, .15)]+[(Y.tepuk(), B[i+"j"]+.6+.35*j, .07, .3) for j in range(4)]
    a, b = V["hak"]; L += [(Y.kilau(9, 1047), a+.2, .12), (Y.desir(.5), B["h2"]-.1, .08), (Y.desir(.8, 500, 7000), B["h2"]+.1, .10), (ting(Y, 1175), kt("h2", "menjaga")-.2, .15)]
    a, b = V["peribadi"]; L += [(Y.boing(), a+.2, .11, -.4), (Y.boing(), a+.35, .11, .4), (Y.kilau(6, 988), kt("h3", "pakaian", 1)-.2, .10), (Y.desir(.4), kt("h4", "dijaga")-.4, .09), (ting(Y, 1175), kt("h4", "dijaga"), .16, -.4), (ting(Y, 1319), kt("h4", "dijaga")+.12, .16, .4), (Y.desir(.8, 500, 7000), B["h5"]+.05, .10), (tup(Y), B["h5"]+2.0, .20, -.3), (tup(Y, 240), B["h5"]+2.2, .12, -.3), (ting(Y, 988), kt("h5", "sulit")-.3, .13), (Y.pop(420, .15), B["h6"]+.3, .15, -.3), (Y.pop(330, .2), kt("h6", "atau")-.2, .20, -.3), (Y.desir(.5), B["h7"]-.1, .08), (Y.kilau(8, 1047), kt("h7", "cikgu")-.2, .11)]
    a, b = V["siapa"]; L += [(Y.boing(), a+.4+.2*i, .10, (-.4, .4, 0)[i]) for i in range(3)]+[(Y.desir(.5), B["s1"]-.1, .08), (air(Y, b-B["s1"]), B["s1"], .030, -.2)]+[(Y.pop(700+60*(i % 5), .10), float(t), .04, -.3) for i, t in enumerate(np.arange(B["s1"]+.6, b-.4, .8))]+[(Y.kilau(7, 1175), T("s1a")-.1, .11), (ting(Y, 1319), K["s1a"]["mula"], .12)]
    a, b = V["doktor"]; L += [(Y.desir(.5), a, .08), (Y.pop(560, .14), a+.3, .13), (Y.desir(.4), B["s2d"]-.1, .06), (ting(Y, 1319), T("s2a")+.3, .14), (Y.pop(620, .14), kt("s3", "tujuan")-.2, .15, -.4), (Y.pop(720, .14), kt("s3", "dewasa")-.45, .15, .4), (Y.kilau(8, 1047), T("s3"), .11)]
    a, b = V["tidak"]; L += [(Y.desir(.6), a+.2, .07, .4), (tup(Y), a+1.6, .15, .3), (Y.pop(420, .15), kt("s4", "meminta")-.05, .15, .3), (Y.pop(330, .2), B["s4a"]+.4, .22), (Y.desir(.5), B["s5"]-.1, .08), (Y.desir(.8, 500, 7000), kt("s5", "boleh")-.3, .10), (ting(Y, 1175), kt("s5", "tidak", 1), .15)]
    a, b = V["langkah"]; L += [x for i in range(3) for x in ((Y.boing(), a+.5+.42*i, .11, (-.4, 0, .4)[i]), (ting(Y, (784, 988, 1175)[i]), a+.75+.42*i, .13))]+[(Y.boing(), B["l1"]+.15, .11, -.4), (Y.pop(330, .2), B["l1a"], .15), (Y.boing(), B["l2"]+.15, .11), (Y.boing(), B["l3"]+.15, .11)]; go = kt("l2", "jauhkan")-.2; langkah(go, go+3.2, .23, .11); langkah(B["l3"]+.4, B["l3"]+1.9, .21, .10)
    L += [x for i, w in enumerate(("ibu", "ayah", "guru", "penjaga")) for x in ((Y.pop(500+80*i, .15), kt("l3b", w)-.15, .18, (-.5, -.2, .2, .5)[i]), (ting(Y, 784*2**(i*2/12)), kt("l3b", w), .10))]+Y.tepukan(T("l3b"), 1.2, .09)
    a, b = V["cerita"]; L += [(Y.desir(.6), a, .06), (Y.kilau(7, 880), kt("l4", "beritahulah")-.1, .07), (Y.kilau(10, 1047), B["l5"]+.1, .13), (ting(Y, 1319), T("l5"), .12)]
    a, b = V["kuizV"]; L += [(Y.kilau(8, 1175), a+.2, .12), (ting(Y, 1319), kt("k1", "selamat"), .17, -.4), (Y.pop(360, .2), kt("k1", "selamat", 1)-.1, .18, .4)]
    a = V["betul"][0]; L += [(Y.tepuk(), a+.2+.33*i, .10, (-1)**i*.3) for i in range(8)]
    a, b = V["tanyaV"]; L += [(Y.boing(), a+.3+.2*i, .10) for i in range(3)]+[(Y.kilau(7, 1047), T("t1")-.1, .11)]
    a, b = V["tutup"]; L += Y.tahniah(a+.1, .14)+[(Y.desir(.5), B[q]-.1, .07) for q in ("z2", "z3", "z4", "z5")]+[(ting(Y, 1175), B["z2"]+.4, .13), (Y.pop(560, .15), kt("z3", "tidak")-.2, .13), (Y.kilau(9, 1047), K["z5"]["mula"]-.1, .13)]+[(Y.pop(480+110*i, .15), kt("z5", w)-.15, .19, (-.4, 0, .4)[i]) for i, w in enumerate(("berani", "bijak", "selamat"))]+Y.tahniah(kt("z5", "selamat")+.3, .18)+Y.tepukan(T("z5"), 2.2, .12)+[(Y.desir(.8, 500, 7000), B["z6"], .10), (Y.kilau(9, 1175), T("z6"), .13)]+Y.tepukan(T("z6")+.2, 3.0, .11)
    return L
