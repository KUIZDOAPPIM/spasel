"""Kesan bunyi setiap klip; semuanya disintesis oleh enjin/audio/bunyi.py. Hujan lembut sahaja, tiada bunyi guruh."""
import numpy as np
R = np.random.default_rng(33)
def ting(Y, f=1568, d=.5): u = Y.T(d); return (np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*f*2.76*u))*np.exp(-u*9)
def hujan(Y, d): u = np.arange(int(d*Y.SR))/Y.SR; n = Y.bp(R.normal(size=len(u)), 1200, 8500); return n*np.minimum(1, u*3)*np.minimum(1, (d-u)*3)*(.85+.15*np.sin(2*np.pi*.7*u))
def luncur(Y, a, b, d=.9): u = Y.T(d); f = a+(b-a)*u/d; return np.sin(2*np.pi*np.cumsum(f)/Y.SR)*np.minimum(1, u*20)*np.minimum(1, (d-u)*8)*.6   # cecair naik atau turun
def kesan(J, Y):
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; L = []; T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def burung(a, b, g=.028, s=2.6):
        for t in np.arange(a+.5, b-1, s): f = R.uniform(2700, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), g, p)) for j in range(int(R.integers(2, 4)))]
    a, b = V["buka"]; burung(a, b); L += [(Y.desir(1.2, 400, 5000), a+.2, .12), (Y.kilau(9, 1175), a+.9, .12)]+[(Y.langkah(), float(t), .08) for t in np.arange(a+.5, a+3.1, .27)]
    L += [(Y.desir(.5), B[q]-.15, .08) for q in ("b2", "b3", "b4")]+[(Y.pop(560, .15), K["b1"]["mula"], .14), (Y.pop(660, .15), K["b2"]["mula"], .14), (Y.pop(480, .2), kt("b3", "suhu")-.2, .16, .4), (luncur(Y, 420, 900), kt("b3", "suhu")+.1, .05, .4)]
    L += [(Y.kilau(10, 1047), K["b4"]["mula"]-.1, .14), (Y.pop(500, .15), B["b4"]+1.5, .16)]+Y.tahniah(B["b4"]+.35, .16)
    for i, q in (("mendung", "m"), ("hujan", "h"), ("panas", "p")):
        a, b = V[i]
        if i == "hujan": L.append((hujan(Y, b-a), a, .040))
        else: burung(a, b, .024 if i == "panas" else .014, 3)
        L += [(Y.desir(.6), a, .07), (Y.kilau(8, 1047), a+.4, .11), (Y.desir(.5), B[q+"2"]-.25, .08), (ting(Y, 1175), K[q+"2"]["mula"]-.1, .13), (ting(Y, 988), B[q+"u"]-.3, .10)]+Y.tepukan(b-1.2, 1.0, .06)
    a, b = V["termo"]; L += [(Y.kilau(8, 1175), a+.35, .13), (Y.boing(), a+.6, .10), (Y.desir(.5), B["t2"]-.15, .08), (Y.kilau(9, 1319), K["t2"]["mula"]-.1, .13), (Y.desir(.5), B["t3"]-.1, .07), (luncur(Y, 420, 980, 1.1), kt("t4", "tinggi")-.9, .06), (luncur(Y, 980, 340, 1.1), kt("t4", "rendah")-.75, .06)]
    a, b = V["bahagian"]; L += [(Y.desir(.5), a, .07)]+[(Y.pop(460+90*i, .15), K[f"a{i+1}"]["mula"]-.1, .18, (.5, -.5, -.5, .5)[i]) for i in range(4)]+[(ting(Y, 1175+110*i), K[f"a{i+1}"]["mula"], .08) for i in range(4)]
    a, b = V["naikturun"]; L += [(luncur(Y, 380, 1000, 2.6), B["n1"]+1.3, .06), (Y.kilau(8, 1319), kt("n1", "lebih")+.5, .10), (Y.desir(.9), B["n2"]+.2, .09), (luncur(Y, 1000, 320, 2.6), B["n2"]+1.1, .06), (ting(Y, 784), kt("n2", "lebih")+.6, .10)]
    a, b = V["baca"]; L += [(Y.desir(.5), a, .07), (luncur(Y, 480, 820, 1.2), B["s2"]+.6, .06), (ting(Y, 1175), kt("s2", "berhenti")+.4, .13)]
    for i, n in enumerate((20, 25, 30, 35, 40)): L += [(luncur(Y, 500+60*i, 580+60*i, .7), B[f"s{n}"]+.02, .05), (ting(Y, 880+110*i), B[f"s{n}"]+.78, .13), (Y.pop(520, .12), B[f"s{n}u"]+.05, .10)]
    a, b = V["tanya"]; L += [(luncur(Y, 340, 580, 1.3), a+.5, .05)]+[(Y.pop(600, .1), B["s4u"]+.1+i, .14) for i in range(5)]+Y.tahniah(B["s5"], .16)+Y.tepukan(B["s5"]+.2, 1.6, .10)
    a, b = V["tekaV"]; L += [(Y.kilau(9, 1175), a+.2, .13), (Y.boing(), a+.5, .09), (luncur(Y, 400, 900), a+.4, .05), (luncur(Y, 900, 400), a+1.8, .05)]
    a, b = V["catatV"]; burung(a, b, .018); L += [(Y.desir(.5), B[q]-.1, .07) for q in ("c2", "c3", "c4")]+[(Y.pop(480+100*i, .15), B["c2"]+.2+.3*i, .16, .5) for i in range(3)]+[(luncur(Y, 380, 820, 1.4), kt("c3", "bacaan")-.6, .06, .3), (ting(Y, 1319), kt("c3", "bacaan")+.9, .12), (Y.kilau(8, 1047), K["c4"]["mula"]-.1, .13)]
    a, b = V["bandingV"]; L += [(Y.kilau(8, 988), a+.2, .12), (luncur(Y, 600, 880, 1.4), a+1.0, .06, .2)]
    a, b = V["misiV"]; burung(a, b, .018); t = kt("q1", "selesaikan"); L += [(Y.kilau(9, 1175), a+.2, .13)]+[(Y.pop(480+110*i, .15), t+.35*i, .18, (-.4, 0, .4)[i]) for i in range(3)]+[(ting(Y, 1568), kt("q1", "bintang")-.1, .13)]
    for h, *_ in (("rabu",),): a, b = V["g"+h]; L.append((hujan(Y, b-a), a, .030))
    a = V["sorak"][0]; L += [(Y.tepuk(), a+.2+.33*i, .10, (-1)**i*.3) for i in range(8)]
    a, b = V["pesta"]; L += [x for i in range(4) for x in ((Y.pop(260, .25), a+.5+1.4*i, .12, (-.5, .5)[i % 2]), (Y.kilau(8, 1175+80*i), a+.6+1.4*i, .06, (-.5, .5)[i % 2]))]
    a, b = V["tutup"]; burung(a, b, .02); L += [(Y.desir(.5), B[q]-.1, .07) for q in ("z2", "z3", "z4", "z5", "z6")]+[(Y.pop(480+100*i, .15), kt("z1", w)-.1, .16, (-.5, 0, .5)[i]) for i, w in enumerate(("mendung", "hujan", "panas"))]
    L += [(luncur(Y, 420, 860, 2.0), B["z2"]+.8, .05), (Y.kilau(9, 1175), K["z4"]["mula"]-.1, .12), (Y.kilau(9, 1319), K["z5"]["mula"]-.1, .12), (Y.kilau(10, 1047), B["z6"]+.2, .14)]+Y.tepukan(T("z7")+.05, 2.8, .10)+Y.tahniah(T("z7")+.2, .15)
    return L
