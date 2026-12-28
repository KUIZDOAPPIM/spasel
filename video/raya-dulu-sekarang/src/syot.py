"""Senarai syot. Masa dikira daripada jadual suara. era: d=dulu, k=kini, a=antara (kampung hari ini).
z=zum(mula,tamat) f=fokus(mula,tamat) dalam pecahan plat; k=kekuatan dolly 3D; belah=(plat dulu, fokus, zum) -> skrin bercerai pada permulaan syot."""
import json
def muat(K, pendek=False):
    J0 = json.load(open(f"{K}/jadual.json")); J = {b["id"]: b for b in J0["baris"]}; T = J0["T"]; m = lambda i, d=0: J[i]["mula"]+d; e = lambda i, d=0: J[i]["tamat"]+d
    S = []
    def s(p, a, era, z=(1.03, 1.13), f=((.5, .5), (.5, .5)), k=.12, x=.6, **q): S.append(dict(p=p, a=a, era=era, z=z, f=f, k=k, x=x, **q))      # x = larut silang masuk
    if pendek:
        s("a2", 0, "d", (1.0, 1.10), kabus=.3, kelip=.35, x=0, pudar=.8); s("b1", m("b1", -.35), "d", kelip=.3, debu=.3); s("g1", m("b5", -.3), "k", belah=("b1", .5, 1.0)); s("c5", m("c4", -.3), "d", (1.0, 1.06), kelip=.2); s("h1", m("c5", -.3), "k", belah=("c4", (.52, .70), 1.35)); s("d3", m("d3", -.35), "d"); s("d4", e("d3", -2.5), "d", (1.0, 1.05), x=0, kilat=1)
        s("i1", m("d4", -.3), "k", belah=("d3", .5, 1.0), kilat2=1); s("e1", m("e1", -.3), "d"); s("j2", m("e4", -.3), "k", belah=("e1", .5, 1.0)); s("z2", m("f6", -.5), "a", x=.8); s("z1", m("f6", 3.0), "a", x=.8); s("z6", m("f6", 5.6), "a", (1.0, 1.08), x=.9)
        S[-1]["b"] = T; [a.__setitem__("b", b["a"]+b["x"]) for a, b in zip(S, S[1:])]; return S, J, T
    s("a1", 0, "d", (1.0, 1.12), ((.5, .5), (.5, .55)), .10, 0, kabus=.6, debu=.2, pudar=2.2)
    s("a2", m("a2", -.5), "d", (1.02, 1.16), ((.5, .5), (.42, .52)), .10, 1.0, kabus=.35, kelip=.35, debu=.3)
    s("b1", m("b1", -.55), "d", kelip=.3, debu=.3, x=.9); s("b2", m("b2", -.35), "d", (1.50, 1.04), ((.42, .74), (.55, .46)), kelip=.25); s("b3", m("b3", -.35), "d", debu=1); s("b4", m("b4", -.3), "d", debu=.8)
    s("g1", m("b5", -.3), "k", belah=("b1", .5, 1.1)); s("g2", m("b6", -.3), "k"); s("g3", m("b7", -.3), "k", kelip=.12)
    s("c1", m("c1", -.55), "d", (1.02, 1.42), ((.5, .5), (.62, .70)), kelip=.35, kabus=.12, x=.8); s("c2", m("c2", -.35), "d", (1.30, 1.08), ((.66, .72), (.52, .42)), kelip=.4); s("c3", m("c3", -.4), "d", kelip=.3); s("c4", m("c4", -.4), "d", kelip=.3); s("c5", e("c4", .1), "d", kelip=.2, x=.4)
    s("h1", m("c5", -.3), "k", belah=("c5", (.60, .45), 1.05), kelip=.08); s("h2", m("c6", -.3), "k", kelip=.08); s("h3", m("c6", 2.35), "k", kelip=.05); s("h4", m("c7", -.3), "k", (1.04, 1.36), ((.5, .5), (.485, .47)))
    s("d1", m("d1", -.6), "d", debu=1, x=.8); s("d2", m("d2", -.35), "d", (1.02, 1.16), ((.5, .5), (.49, .46))); s("d5", m("d2", 2.45), "d"); s("d3", m("d3", -.35), "d"); s("d4", e("d3", -2.5), "d", (1.0, 1.05), x=0, kilat=1, cetak=1)
    s("i1", m("d4", -.3), "k", belah=("d3", .68, 1.05), kilat2=1); s("i2", m("d5", -.3), "k", (1.16, 1.03), ((.5, .45), (.5, .5))); s("i3", m("d6", -.3), "k")
    s("e2", m("e1", -.5), "d", x=.8); s("e1", m("e2", -.3), "d", (1.45, 1.04), ((.50, .74), (.52, .46)), debu=.6)
    s("j1", m("e3", -.3), "k", belah=("e1", .52, 1.1)); s("j2", m("e4", -.25), "k", (1.02, 1.24), ((.5, .5), (.505, .48)))
    s("z2", m("f1", -1.0), "a", debu=1, x=1.1); s("z3", m("f2", -.4), "a", (1.0, 1.5), k=.05, x=.8); s("d1", m("f2", 4.0), "d", (1.12, 1.2), debu=.8, x=1.0, ingat=1); s("b3", m("f2", 6.2), "d", (1.15, 1.25), debu=.8, x=.9, ingat=1)
    s("h3", m("f3", -.45), "k", (1.05, 1.2), x=.9, sejuk=1); s("z5", m("f4", -.5), "a", (1.70, 1.03), ((.55, .82), (.5, .46)), x=.9); s("z4", m("f4", 3.6), "a", x=.9, debu=.8)
    s("z1", m("f5", -.5), "a", (1.28, 1.02), ((.40, .42), (.5, .5)), x=.9, kelip=.12, debu=.4); s("d4", m("f6", -.5), "d", (1.02, 1.08), x=.9); s("z6", m("f6", 3.3), "a", (1.02, 1.10), x=1.6); s("a2", m("f7", 1.6), "a", (1.16, 1.02), ((.42, .52), (.5, .5)), .08, 1.8, kelip=.35, kabus=.2, gelap=1)
    S.sort(key=lambda q: q["a"])
    for a, b in zip(S, S[1:]+[dict(a=T, x=0)]): a["b"] = b["a"]+b["x"]
    return S, J, T
