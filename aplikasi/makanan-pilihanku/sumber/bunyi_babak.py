"""Kesan bunyi setiap babak; semuanya disintesis oleh enjin/audio/bunyi.py."""
import numpy as np
R = np.random.default_rng(54)
def cengkerik(Y, d):   # malam: cengkerik perlahan
    u = np.arange(int(d*Y.SR))/Y.SR; e = (np.mod(u, .9) < .42)*np.abs(np.sin(2*np.pi*13*u))**1.5; e *= np.minimum(1, u*3)*np.minimum(1, (d-u)*3); return np.sin(2*np.pi*4100*u)*e
def desis(Y, d): u = np.arange(int(d*Y.SR))/Y.SR; return Y.bp(R.normal(size=len(u)), 2500, 9000)*np.minimum(1, u*8)*np.minimum(1, (d-u)*2.5)*(.6+.4*np.sin(2*np.pi*3*u))
def letak(Y):   # pinggan diletakkan di atas meja
    d = .32; u = Y.T(d); return sum(a*np.sin(2*np.pi*f*u)*np.exp(-u*k) for f, a, k in ((1870, .5, 26), (2910, .35, 34), (4230, .2, 44), (240, .8, 48)))
def kesan(J, Y):
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; L = []; T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def burung(i, g=.030, s=2.4):
        a, b = V[i]
        for t in np.arange(a+.5, b-1, s): f = R.uniform(2700, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), g, p)) for j in range(int(R.integers(2, 4)))]
    def lompat(a, b, s, g=.10): [L.append((Y.boing(), float(t), g*.7, (-.3, .3)[i % 2])) for i, t in enumerate(np.arange(a, b, s))]
    a, b = V["buka"]; burung("buka"); L += [(Y.desir(1.2, 400, 5000), a+.2, .13), (Y.kilau(9, 1175), a+.7, .12)]+[(Y.pop(420+60*i, .13), a+.35+.16*i, .13, -.8+.2*i) for i in range(9)]+[(Y.langkah(), t, .09, (-.2, .2)[i % 2]) for i, t in enumerate(np.arange(a+2.8, B["b1"], .26))]
    L += [(Y.desir(.5), B[q]-.15, .08) for q in ("b1", "b2", "b3", "b4")]+[(Y.pop(560, .15), B["b1"]+.3, .14), (Y.pop(660, .15), B["b2"]+.2, .14), (Y.boing(), B["b3"]+.05, .16), (Y.kilau(9, 1047), T("b4")-.3, .13), (Y.desir(.6), B["b5"]-.1, .10)]+[(Y.pop(480+110*i, .15), B["b5"]+.5+.9*i, .18, (-.4, 0, .4)[i]) for i in range(3)]+Y.tahniah(B["b5"]+3.1, .14)
    a, b = V["waktu"]; L += [(Y.kilau(7, 1175), a+.3, .10)]; w = [kt("w2", "sarapan")-.15, kt("w2", "tengah")-.4, kt("w2", "malam")-.4]; L += [x for i, t in enumerate(w) for x in ((Y.desir(.45), t-.25, .09), (letak(Y), t+.12, .22), (Y.kilau(5, 1047+150*i), t+.15, .09))]
    a, b = V["sarapan"]; burung("sarapan", .045, 1.7); L += [(Y.kilau(8, 1319), a+.2, .11), (letak(Y), B["s2"]+.9, .10, -.4), (Y.desir(.5), kt("s3", "belajar")-.4, .09), (Y.pop(620, .14), kt("s3", "belajar")-.2, .15, .3), (Y.pop(720, .14), kt("s3", "bermain")-.2, .15, -.3)]; lompat(kt("s3", "bermain"), b-.3, .475)
    def hidang(i, panas=0):
        t = B[i]; L.extend([(Y.desir(.35), t-.05, .09), (letak(Y), t+.34, .30), (Y.pop(600, .14), K[i]["mula"]-.05, .15)]); 
        if panas: L.append((desis(Y, 1.4), t+.5, .045))
    a, b = V["menuS"]; L.append((Y.kilau(8, 1047), a+.2, .10)); lompat(a+.3, B["sa"]-.3, .6); [hidang(i, i == "sc") for i in ("sa", "sb", "sc", "sd")]; L += [(letak(Y), kt("se", w)-.1, .26, p) for w, p in (("nasi", -.5), ("roti", 0), ("kuih", .5))]+[(Y.kilau(8, 1175), T("se")+.1, .11)]
    a, b = V["tengah"]; L += [(Y.kilau(8, 1175), a+.2, .11), (letak(Y), a+1.4, .10, .3), (Y.desir(.5), kt("t1", "makanan")-.4, .08), (Y.kilau(7, 988), kt("t1", "bertenaga")-.1, .10)]
    [hidang(i, i == "tb") for i in ("ta", "tb", "tc")]; hidang("td"); L += [(Y.pop(460+80*i, .14), kt("td", w)-.05, .18, (-.5, -.5, .5, .5)[i]) for i, w in enumerate(("nasi", "lauk", "sayur", "buah"))]
    for i, g in (("malam", .035), ("menuM", .018)): a, b = V[i]; L.append((cengkerik(Y, b-a), a, g))
    a, b = V["malam"]; L += [(Y.kilau(8, 880), a+.2, .10), (letak(Y), a+2.2, .10, -.3), (letak(Y), a+3.6, .08, .4), (Y.kilau(6, 1175), T("m2")+.1, .10)]; [hidang(i, i == "mb") for i in ("ma", "mb", "mc")]; L += [(Y.desir(.4), B["md"]-.05, .08), (letak(Y), B["md"]+.1, .22), (Y.kilau(7, 784), kt("md", "tidur"), .08)]
    a, b = V["pilih"]; L += [(Y.desir(.6), a+.05, .10), (Y.kilau(9, 1047), T("p1")-.2, .12), (Y.desir(.5), B["p2"]-.1, .08), (Y.desir(.5), kt("p2", "lengkapkan")-.4, .08)]+[(letak(Y), kt("p2", "lengkapkan")+.30+.4*i, .20, (-.4, 0, .4)[i]) for i in range(3)]
    a, b = V["kuizV"]; L += [(Y.boing(), a+t, .10) for t in (.5, .7, .9)]+[(Y.kilau(9, 1175), T("k1")-.1, .13)]+[(Y.pop(520+90*i, .15), B["k2"]+.05+i*(b-B["k2"])/3, .17) for i in range(3)]
    a = V["betul"][0]; L += [(Y.tepuk(), a+.2+.33*i, .10, (-1)**i*.3) for i in range(8)]
    a, b = V["fikirV"]; L += [(Y.kilau(7, 1047), a+.2, .11), (Y.pop(560, .15), T("f1"), .14)]
    a, b = V["tutup"]; burung("tutup", .025, 3); L += Y.tahniah(a+.3, .20)+Y.tepukan(a+.4, 2.0, .12); t = kt("z1", "tiga"); L += [(letak(Y), t+q, .18, p) for q, p in ((.1, -.4), (.35, 0), (.6, .4))]+[(Y.pop(480+90*i, .15), x, .17, (-.4, 0, .4)[i]) for i, x in enumerate((kt("z1", "sarapan")-.1, kt("z1", "tengah")-.45, kt("z1", "malam")-.45))]
    L += [(Y.desir(.5), B["z2"]-.1, .08), (Y.kilau(8, 988), kt("z2", "badan")-.2, .11)]+Y.tahniah(B["z3"]+.1, .22)+Y.tepukan(B["z3"]+.2, 3.0, .15); z = B["z4"]; L += [(Y.desir(.8, 500, 7000), z, .11), (Y.kilau(9, 1175), T("z4"), .14)]+Y.tepukan(T("z4")+.2, 3.0, .12)
    return L
