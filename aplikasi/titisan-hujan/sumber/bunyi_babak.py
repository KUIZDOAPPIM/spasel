"""Kesan bunyi setiap klip; semuanya disintesis oleh enjin/audio/bunyi.py. Tiada bunyi guruh supaya murid tidak takut."""
import numpy as np
R = np.random.default_rng(32)
def ting(Y, f=1568, d=.5): u = Y.T(d); return (np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*f*2.76*u))*np.exp(-u*9)
def titik(Y, f): d = .16; u = Y.T(d); return np.sin(2*np.pi*(f*u+f*2.2*u*u))*np.exp(-u*24)   # titisan air
NADA = [523, 587, 659, 698, 784, 880, 988, 1047, 1175, 1319]
def kesan(J, Y):
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; L = []; T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def air(a, b, g=.05, s=.5): [L.append((titik(Y, float(R.uniform(520, 1100))), float(t+R.uniform(0, .2)), g, float(R.uniform(-.7, .7)))) for t in np.arange(a+.2, b-.3, s)]
    def lompat(a, b, s, g=.10): [L.append((Y.boing(), float(t), g*.7, (-.3, .3)[i % 2])) for i, t in enumerate(np.arange(a, b, s))]
    a, b = V["buka"]; air(a, b, .05, .45); L += [(Y.desir(1.2, 400, 5000), a+.2, .12), (Y.kilau(9, 1175), a+1.0, .12)]+[(Y.langkah(), float(t), .08) for t in np.arange(a+.6, a+3.1, .27)]
    L += [(Y.desir(.5), B[q]-.15, .08) for q in ("b2", "b3", "b4")]+[(Y.pop(560, .15), K["b1"]["mula"], .14), (Y.pop(660, .15), K["b2"]["mula"], .14)]
    t1, t2 = kt("b4", "satu"), kt("b4", "sepuluh")+.15; L += [(ting(Y, NADA[i]), t1-.1+(t2-t1)*i/9, .10, -.6+.13*i) for i in range(10)]
    L += [(Y.kilau(10, 1047), K["b5"]["mula"]-.1, .14), (Y.pop(500, .15), B["b5"]+1.5, .16)]+Y.tahniah(B["b5"]+.35, .16)
    a, b = V["kenal"]; L += [(ting(Y, NADA[i]), a+.3+.11*i, .10, -.6+.13*i) for i in range(10)]
    for n in range(1, 11):
        i = f"n{n}"; a, b = V[i]; L += [(Y.desir(.5), a, .07), (Y.boing(), a+.15, .10), (Y.desir(.45), kt(i+"a", "mari")-.3, .07, -.3)]
        for j, q in enumerate(K[i+"b"]["kata"]): L += [(titik(Y, NADA[j]*.9), q[1]+.16, .20, -.2+.09*j), (Y.pop(420+45*j, .12), q[1]-.04, .08, -.2+.09*j)]
        L += [(Y.kilau(8, 1175), K[i+"c"]["mula"]-.05, .12), (ting(Y, 1319), B[i+"u"]+.1, .10)]+[(titik(Y, NADA[j % 10]*.8), B[i+"u"]+.55+.1*j, .05, -.4+.09*j) for j in range(n)]+Y.tepukan(B[i+"u"]+.1, 1.0, .06)
    a, b = V["kiraV"]; air(a, b); L += [(Y.kilau(8, 988), a+.2, .12)]+[(titik(Y, NADA[i]), a+.4+.15*i, .14, -.5+.25*i) for i in range(5)]
    a, b = V["padanV"]; L += [(Y.pop(420+50*i, .12), a+.2+.09*i, .10, -.6+.13*i) for i in range(10)]+[(Y.desir(.5), kt("p1", "gantungkan"), .09), (Y.pop(700, .1), kt("p1", "gantungkan")+.95, .18), (ting(Y, 1319), kt("p1", "gantungkan")+1.0, .12)]
    a, b = V["susunV"]; L += [(Y.boing(), a+.3+.35*i, .09, (-.5, .5)[i % 2]) for i in range(4)]+[(Y.desir(1.0), B["s2"]+.9, .12)]+[(Y.pop(400+60*i, .12), B["s2"]+1.5+.05*i, .10, -.6+.13*i) for i in range(10)]+Y.tahniah(B["s2"]+2.2, .15)
    a, b = V["tekaV"]; L += [(Y.boing(), a+.4, .09), (Y.kilau(8, 880), kt("t1", "siapakah")-.3, .12), (Y.pop(380, .2), kt("t1", "siapakah")-.25, .16)]
    a, b = V["kuizV"]; L += [(ting(Y, NADA[i]), a+.2+.12*i, .12, -.4+.2*i) for i in range(5)]+[(Y.kilau(8, 1175), K["q0"]["mula"], .12)]
    a = V["sorak"][0]; L += [(Y.tepuk(), a+.2+.33*i, .10, (-1)**i*.3) for i in range(8)]
    a, b = V["pesta"]; L += [x for i in range(4) for x in ((Y.pop(260, .25), a+.5+1.4*i, .12, (-.5, .5)[i % 2]), (Y.kilau(8, 1175+80*i), a+.6+1.4*i, .06, (-.5, .5)[i % 2]))]
    a, b = V["tutup"]; air(a, b, .03, .8); L += Y.tahniah(a+.1, .15)+Y.tepukan(a+.3, 1.6, .10)+[(Y.desir(.5), B[q]-.1, .07) for q in ("z2", "z3", "z4", "z5", "z6", "z7")]
    t1, t2 = kt("z2", "satu"), kt("z2", "sepuluh")+.2; L += [(ting(Y, NADA[i]), t1+(t2-t1)*i/9+.1, .08, -.6+.13*i) for i in range(10)]
    L += [(Y.pop(700, .1), kt("z3", "memadankan"), .16), (Y.kilau(9, 1175), K["z5"]["mula"]-.1, .12), (Y.kilau(9, 1319), K["z6"]["mula"]-.1, .12), (Y.kilau(10, 1047), B["z7"]+.2, .14)]+Y.tepukan(T("z7")+.05, 2.8, .10)+Y.tahniah(T("z7")+.2, .15)
    return L
