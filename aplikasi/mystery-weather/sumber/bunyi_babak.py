"""Sound effects for every clip; all of them are synthesised by enjin/audio/bunyi.py. Nothing scary: no thunder."""
import numpy as np
R = np.random.default_rng(31)
def ting(Y, f=1568, d=.5): u = Y.T(d); return (np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*f*2.76*u))*np.exp(-u*9)
def hujan(Y, d): u = np.arange(int(d*Y.SR))/Y.SR; n = Y.bp(R.normal(size=len(u)), 1200, 8500); return n*np.minimum(1, u*3)*np.minimum(1, (d-u)*3)*(.85+.15*np.sin(2*np.pi*.7*u))
def angin(Y, d): u = np.arange(int(d*Y.SR))/Y.SR; n = Y.bp(R.normal(size=len(u)), 180, 900); return n*np.minimum(1, u*2)*np.minimum(1, (d-u)*2)*(.55+.45*np.sin(2*np.pi*.37*u)**2)
def ombak(Y, d): u = np.arange(int(d*Y.SR))/Y.SR; n = Y.bp(R.normal(size=len(u)), 250, 2600); return n*np.minimum(1, u*2)*np.minimum(1, (d-u)*2)*(.25+.75*np.sin(np.pi*u/3.4)**2)
def kesan(J, Y):
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; L = []; T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def burung(a, b, g=.030, s=2.4):
        for t in np.arange(a+.5, b-1, s): f = R.uniform(2700, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), g, p)) for j in range(int(R.integers(2, 4)))]
    def lompat(a, b, s, g=.10): [L.append((Y.boing(), float(t), g*.7, (-.3, .3)[i % 2])) for i, t in enumerate(np.arange(a, b, s))]
    def langkah(a, b, s=.27, g=.09): [L.append((Y.langkah(), float(t), g, (-.25, .25)[i % 2])) for i, t in enumerate(np.arange(a, b, s))]
    a, b = V["open"]; burung(a, b); L += [(Y.desir(1.2, 400, 5000), a+.2, .12), (Y.kilau(9, 1175), a+.7, .11)]; langkah(a+.4, a+3.4); lompat(a+3.7, B["b1"]-.4, .52)
    L += [(Y.desir(.5), B[q]-.15, .08) for q in ("b2", "b3")]+[(Y.pop(560, .15), K["b1"]["mula"], .14), (Y.pop(660, .15), K["b2"]["mula"], .14), (Y.kilau(10, 1047), B["b4"]+.2, .14), (Y.pop(500, .15), B["b4"]+1.0, .16, -.3), (Y.pop(620, .15), B["b4"]+1.5, .16, .3)]+Y.tahniah(B["b4"]+.35, .16)
    a, b = V["story"]; L += [(Y.kilau(8, 1175), a+.2, .12)]+[(Y.boing(), a+.5+.25*i, .09, (-.6, -.2, .2, .6)[i]) for i in range(4)]+[(ting(Y, 1319), kt("t1", "weather"), .12)]
    for i in ("sunny", "cloudy", "rainy", "windy"):
        a, b = V[i]
        if i in ("sunny", "cloudy"): burung(a, b, .024 if i == "sunny" else .016, 2.8)
        if i == "rainy": L += [(hujan(Y, b-a), a, .045)]+[(Y.pop(float(R.uniform(700, 1300)), .08), float(t), .035, float(R.uniform(-.7, .7))) for t in np.arange(a+.3, b-.3, .55)]
        if i == "windy": L.append((angin(Y, b-a), a, .16))
        L += [(Y.desir(.6), a, .07), (Y.desir(.5), B[i+"B"]-.15, .08), (Y.kilau(8, 1047), B[i+"B"]+.05, .11), (ting(Y, 1175), K[i+"2"]["mula"]-.12, .13), (Y.desir(.5), B[i+"C"]-.1, .07), (Y.kilau(8, 1319), K[i+"5"]["mula"]-.08, .13)]+[(ting(Y, 988), B[i+r]+.08, .10) for r in ("r1", "r2", "r3")]+Y.tepukan(T(i+"5")+.05, 1.1, .08)
    a, b = V["matchV"]; L += [(Y.desir(.5), a, .08), (Y.kilau(8, 1175), a+.3, .12), (ting(Y, 1319), kt("m1", "drag"), .11)]
    a, b = V["exploreV"]; burung(a, b); L += [(Y.kilau(8, 988), a+.2, .12), (Y.desir(.5), B["e2"]-.1, .07)]+[(Y.pop(480+110*i, .15), B["e2"]+.5+.5*i, .18, (-.4, 0, .4)[i]) for i in range(3)]
    a, b = V["sunV"]; L += [(ombak(Y, b-a), a, .06), (Y.boing(), a+.4, .09), (Y.pop(520, .15), kt("d1", "what")-.2, .13)]
    a, b = V["sunZ"]; L += [(ombak(Y, b-a), a, .05)]
    for i in ("d2", "d3", "d4"): L += [(Y.pop(560, .15), K[i]["mula"]-.2, .16, .3), (Y.desir(.45), T(i)+.35, .09, .2), (ting(Y, 1319), T(i)+.85, .14)]
    L += Y.tahniah(B["d5"], .15)+Y.tepukan(B["d5"]+.2, 1.3, .10)
    a, b = V["puzzleV"]; L += [(Y.desir(.5), a, .08)]+[(Y.pop(460+90*i, .15), a+1.5+.85*i, .16, (-.3, .3)[i % 2]) for i in range(4)]+[(Y.kilau(9, 1175), a+4.8, .13)]
    a, b = V["rainV"]; L += [(hujan(Y, b-a), a, .045), (Y.boing(), a+.5, .10), (Y.pop(420, .15), kt("r1", "what")-.2, .13)]
    a, b = V["rainZ"]; L += [(hujan(Y, b-a), a, .040)]
    for i in ("r2", "r3"): L += [(Y.pop(560, .15), K[i]["mula"]-.2, .16, .3), (Y.desir(.45), T(i)+.35, .09, .2), (ting(Y, 1319), T(i)+.85, .14)]
    L += Y.tahniah(B["r4"], .15)+Y.tepukan(B["r4"]+.2, 1.3, .10)
    a, b = V["quizV"]; L += [(Y.kilau(8, 1175), a+.2, .13), (ting(Y, 1568), K["k1"]["mula"], .13)]
    a = V["hooray"][0]; L += [(Y.tepuk(), a+.2+.33*i, .10, (-1)**i*.3) for i in range(8)]
    a, b = V["party"]; L += [x for i in range(4) for x in ((Y.pop(260, .25), a+.5+1.4*i, .12, (-.5, .5)[i % 2]), (Y.kilau(8, 1175+80*i), a+.6+1.4*i, .06, (-.5, .5)[i % 2]))]
    a, b = V["byeV"]; burung(a, b, .02); L += Y.tahniah(a+.1, .14)+[(Y.desir(.5), B[q]-.1, .07) for q in ("z3", "z4", "z5", "z6")]+[(Y.pop(480+90*i, .15), kt("z2", w)-.1, .19, (-.5, -.2, .2, .5)[i]) for i, w in enumerate(("sunny", "cloudy", "rainy", "windy"))]
    t0 = kt("z3", "what")-.3; L += [(Y.pop(520+60*i, .13), t0+.16*i, .12, -.6+.24*i) for i in range(6)]+[(Y.kilau(10, 1047), B["z6"]+.2, .14)]+Y.tepukan(T("z4"), 1.0, .08)+Y.tepukan(T("z7"), 3.0, .11)+Y.tahniah(T("z7")+.2, .15)
    return L
