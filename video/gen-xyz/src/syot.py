"""Senarai syot. Setiap syot: a/b masa, p plat, e era (x, y, z, n), z zum mula-akhir, f fokus mula-akhir, k dolly kedalaman, t peralihan masuk."""
import json
def muat(K):
    J0 = json.load(open(f"{K}/jadual.json")); J = {b["id"]: b for b in J0["baris"]}; T = J0["T"]
    def kw(i, awal, n=0): return [a for a, d, k in J[i]["kata"] if k.lower().startswith(awal)][n]
    m = lambda i, d=-.10: J[i]["mula"]+d; S = []
    def s(a, p, e, z=(1.0, 1.10), f=((.5, .5), (.5, .5)), k=.22, t="potong", **q): S.append(dict(a=a, p=p, e=e, z=z, f=f, k=k, t=t, **q))
    s(0, "hx", "x", (1.02, 1.12), t="mula"); s(m("h2"), "hy", "y", (1.12, 1.02), t="sebat"); s(m("h3"), "hz", "z", (1.02, 1.14), t="sebat"); s(m("h4"), "tiga", "n", t="zum")
    s(m("x1", -.18), "x1", "x", (1.28, 1.06), ((.5, .55), (.5, .5)), .30, "filem", tajuk=("1", "GEN X", "1965 – 1980")); s(m("x2"), "x2", "x", (1.02, 1.14), ((.5, .45), (.5, .42)))
    s(m("x3"), "x3", "x", (1.18, 1.04), t="zum"); s(kw("x3", "tivi")-.10, "x4", "x", (1.02, 1.12), t="sebat", gegar=kw("x3", "ketuk")+.10)
    s(m("x4"), "x6", "x", (1.02, 1.12), t="sebat"); s(kw("x4", "nak")-.10, "x5", "x", (1.14, 1.02), k=.30, t="zum")
    s(m("y1", -.18), "y1", "y", (1.25, 1.05), k=.30, t="piksel", tajuk=("2", "GEN Y", "1981 – 1996"))
    s(m("y2"), "y2", "y", (1.0, 1.10), t="zum", ui="web", tik=[kw("y2", "frenster"), kw("y2", "maispes"), kw("y2", "fesbuk")]); s(m("y3"), "y3", "y", (1.0, 1.10), ((.5, .5), (.5, .52)), t="sebat", gegar=kw("y3", "retak")); s(m("y4"), "y4", "y", (1.14, 1.02), t="zum")
    s(m("z1", -.18), "z1", "z", (1.25, 1.05), k=.30, t="glic", tajuk=("3", "GEN Z", "1997 – 2012")); s(m("z2"), "z2", "z", (1.0, 1.08), t="zum", ui="suap", tik=[kw("z2", "tiktok"), kw("z2", "instagram"), kw("z2", "yutiub")]); s(kw("z2", "memang")-.10, "z3", "z", (1.12, 1.02), t="sebat")
    s(m("z3"), "z5", "z", (1.02, 1.12), t="glic"); s(kw("z3", "juru")-.10, "z4", "z", (1.12, 1.02), t="sebat")
    s(m("b1", -.18), "jalur", "n", t="zum", set=0, tik=[kw("b2", "jen", 0), kw("b2", "jen", 1), kw("b2", "jen", 2)]); s(m("b3", -.05), "jalur", "n", t="sebat", set=1, tik=[kw("b3", "kaset"), kw("b3", "sidi"), kw("b3", "spotifai")])
    s(m("s1", -.18), "s1", "h", (1.16, 1.02), k=.26, t="lembut"); s(m("s2", .05), "kawan", "h", t="lembut", tik=[kw("s2", "nostalgia"), kw("s2", "pengalaman"), kw("s2", "cara")])
    s(m("c1", -.18), "s2", "n", (1.10, 1.13), ((.51, .57), (.51, .57)), .12, "zum", akhir=True)
    for i, q in enumerate(S): q["b"] = S[i+1]["a"] if i+1 < len(S) else T
    return S, J, T, kw
