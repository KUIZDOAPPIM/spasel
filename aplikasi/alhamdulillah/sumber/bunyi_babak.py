"""Kesan bunyi setiap klip; semuanya disintesis oleh enjin/audio/bunyi.py. Hujan lembut sahaja, tiada bunyi guruh. Semasa bacaan doa hanya bunyi hujan yang sangat perlahan."""
import numpy as np
R = np.random.default_rng(34)
def ting(Y, f=1568, d=.5): u = Y.T(d); return (np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*f*2.76*u))*np.exp(-u*9)
def hujan(Y, d): u = np.arange(int(d*Y.SR))/Y.SR; n = Y.bp(R.normal(size=len(u)), 1200, 8500); return n*np.minimum(1, u*3)*np.minimum(1, (d-u)*3)*(.85+.15*np.sin(2*np.pi*.7*u))
def air(Y, d, a=300, b=3200): u = np.arange(int(d*Y.SR))/Y.SR; n = Y.bp(R.normal(size=len(u)), a, b); return n*np.minimum(1, u*3)*np.minimum(1, (d-u)*3)*(.7+.3*np.sin(2*np.pi*1.9*u+np.sin(2*np.pi*.6*u)*2))
def luncur(Y, a, b, d=.9): u = Y.T(d); f = a+(b-a)*u/d; return np.sin(2*np.pi*np.cumsum(f)/Y.SR)*np.minimum(1, u*20)*np.minimum(1, (d-u)*8)*.6
def marker(Y, d): u = np.arange(int(d*Y.SR))/Y.SR; n = Y.bp(R.normal(size=len(u)), 1800, 5200); return n*np.minimum(1, u*15)*np.minimum(1, (d-u)*15)*(.55+.45*np.abs(np.sin(2*np.pi*2.3*u)))
def kesan(J, Y):
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; L = []; T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def burung(a, b, g=.026, s=2.6):
        for t in np.arange(a+.5, b-1, s): f = R.uniform(2700, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), g, p)) for j in range(int(R.integers(2, 4)))]
    a, b = V["buka"]; burung(a, b); L += [(Y.kilau(9, 1175), a+.6, .11)]+[(Y.langkah(), float(t), .07) for t in np.arange(a+.3, a+2.5, .26)]
    L += [(Y.desir(.5), B[q]-.15, .07) for q in ("b2", "b3", "b4", "b5")]+[(Y.pop(560, .15), K["b1"]["mula"], .12), (Y.pop(660, .15), K["b2"]["mula"], .12), (Y.pop(480, .2), kt("b3", "hujan")-.3, .15), (Y.kilau(8, 988), kt("b4", "nikmat")-.1, .09)]
    L += [(Y.kilau(10, 1047), B["b6"]+.1, .14), (Y.pop(500, .15), B["b6"]+1.1, .15)]+Y.tepukan(B["b6"]+.4, 2.4, .08)
    a, b = V["cerita"]; L += [(Y.desir(1.6, 300, 2600), a+.2, .10), (hujan(Y, B["h1"]-a-1.6), a+1.6, .034), (hujan(Y, B["h3"]-B["h1"]), B["h1"], .020), (hujan(Y, b-B["h3"]), B["h3"], .034), (Y.pop(640, .15), K["h2"]["mula"]-.1, .12), (Y.kilau(8, 1047), kt("h4", "nikmat")-.2, .10)]
    a, b = V["nampak"]; L += [(hujan(Y, b-a), a, .026)]+[(Y.pop(600, .1), B["q0u"]+.05+i, .13) for i in range(5)]+[(Y.pop(480+110*i, .15), kt("q0j", w)-.1, .15, (-.5, 0, .5)[i]) for i, w in enumerate(("titisan", "lopak", "daun"))]+[(ting(Y, 1319), B["q0j"], .12)]
    for i in range(1, 6): a, b = V[f"m{i}"]; L += [(Y.desir(.5), a, .06), (Y.pop(440+60*i, .15), K[f"m{i}t"]["mula"]-.15, .16, -.5), (ting(Y, 988+90*i), K[f"m{i}t"]["mula"]-.05, .09)]
    a, b = V["m1"]; L += [(hujan(Y, B["m1b"]-a+.4), a, .030), (luncur(Y, 320, 900, 2.6), a+.9, .05), (Y.kilau(9, 1175), B["m1b"]+.9, .12)]; burung(B["m1b"], b, .022)
    a, b = V["m2"]; c = min(b-2.2, kt("m2", "kegunaan")-.2); L += [(air(Y, c-a, 180, 2600), a, .040), (air(Y, b-c, 500, 4200), c, .030, .1), (Y.desir(.5), c-.1, .06)]
    a, b = V["m3"]; L += [(hujan(Y, b-a), a, .020), (luncur(Y, 300, 760, 2.4), a+1.2, .04), (Y.kilau(8, 988), B["m3b"]+.9, .09)]; burung(a, b, .016)
    a, b = V["m4"]; burung(a, b, .030, 1.9); L += [(Y.pop(720, .08), float(t), .05, float(R.uniform(-.6, .6))) for t in np.arange(a+.6, b-.5, .55)]
    a, b = V["m5"]; burung(a, b, .030, 1.9); L += [(Y.kilau(10, 1319), a+.4, .13)]
    a, b = V["syukur"]; burung(a, B["s2"], .018); L += [(Y.pop(600, .1), B["s1u"]+.05+i, .13) for i in range(3)]+[(Y.kilau(10, 1047), K["s2"]["mula"]-.2, .12), (Y.kilau(11, 1319), K["s3"]["mula"]-.15, .13)]
    for i in ("doaV", "doaB", "doaL"): a, b = V[i]; L.append((hujan(Y, b-a), a, .012))
    L += [(Y.kilau(8, 988), B["d3"]+.1, .07), (Y.desir(.5), B["d2"]-.15, .05)]+[(ting(Y, 880+110*i, .4), B[f"e{i}u"]+.1, .06) for i in (1, 2, 3)]+[(ting(Y, 988, .4), K[q]["mula"]-.3, .06) for q in ("f1", "f2", "f3")]+[(Y.pop(600, .1), B["f3u"]+.2+i, .07) for i in range(6)]+Y.tepukan(T("f4")-.1, 1.5, .08)
    a, b = V["kelasV"]; L += [(Y.kilau(8, 1175), a+.2, .10)]+[(Y.pop(480+90*i, .15), B[f"k{i+2}"]+.05, .16, (.5, 0, -.5)[i]) for i in range(3)]+[(ting(Y, 1047+130*i), B[f"k{i+2}"]+.35, .09) for i in range(3)]
    import importlib.util, os; p = importlib.util.spec_from_file_location("n", os.path.dirname(os.path.abspath(__file__))+"/naskhah.py"); N = importlib.util.module_from_spec(p); p.loader.exec_module(N)
    for q, i, nt in (("panas", "p", 4), ("hujan", "u", 2), ("mendung", "n", 4)):
        a, b = V["tulis_"+q]; L += [(Y.pop(520, .18), a+.15, .14, -.5), (Y.desir(.5), B[i+"2"]-.1, .06)]; t = B[i+"w"]
        for d in N.TL[q]: L.append((marker(Y, d), t, .030, .3)); t += d+.5
        t += -.1; L += [(Y.pop(760, .07), t+j*.45+.10, .12, .3) for j in range(nt)]+[(ting(Y, 1319), t+nt*.45+.2, .11)]
        L += [(Y.pop(520+70*j, .12), B[f"{i}h{j}"]+.35, .12) for j in range(len(N.HR[q]))]+[(Y.kilau(9, 1175), K[i+"3"]["mula"]-.1, .12)]+Y.tepukan(T(i+"3")+.1, 1.2, .08)
    a, b = V["tekaV"]; burung(a, b, .018); L += [(Y.kilau(9, 1175), a+.2, .13), (Y.boing(), a+.5, .08)]
    a, b = V["kuizV"]; burung(a, b, .018); L += [(Y.kilau(10, 1047), a+.2, .13)]+Y.tepukan(b-2.2, 1.9, .07)
    a, b = V["g_hujan"]; L.append((hujan(Y, b-a), a, .024)); a, b = V["doaG"]; L.append((hujan(Y, b-a), a, .010))
    a = V["sorak"][0]; L += [(Y.tepuk(), a+.2+.33*i, .10, (-1)**i*.3) for i in range(8)]
    a, b = V["pesta"]; L += [x for i in range(4) for x in ((Y.pop(260, .25), a+.5+1.4*i, .10, (-.5, .5)[i % 2]), (Y.kilau(8, 1175+80*i), a+.6+1.4*i, .06, (-.5, .5)[i % 2]))]
    a, b = V["tutup"]; burung(a, b, .02); L += [(Y.desir(.5), B[q]-.1, .06) for q in ("z2", "z3", "z4", "z5")]+[(Y.kilau(10, 1319), K["z4"]["mula"]-.15, .13), (Y.kilau(10, 1047), K["z5"]["mula"]-.1, .13), (Y.pop(500, .15), kt("z5", "bersyukur")-.1, .14)]+Y.tepukan(T("z6")+.05, 2.8, .10)
    return L
