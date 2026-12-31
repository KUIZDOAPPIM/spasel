"""Bunyi kesan bagi setiap babak: burung, daun, langkah kecil, lompatan arnab, kepak sayap, cicit tikus, cahaya ajaib dan ganjaran. Semuanya disintesis; tiada rakaman."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
def kesan(J, Y):
    import numpy as np, haiwan_bunyi as H
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(61); T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def gelung(x, d): f = int(.6*SR); n = int(d*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def alam(i, g=.022, b=.8):   # daun dan burung jauh; hujung bersambung semula ke awal
        a, z = V[i]; d = z-a; n = int((d+.7)*SR); u = np.arange(n)/SR; L.append((gelung(Y.bp(R.normal(size=n), 700, 4200)*(.6+.4*np.sin(2*np.pi*u*max(1, round(d/5))/d)), d), a, g))
        for t in np.arange(a+.5, z-.9, 2.4/max(b, .01)) if b else []: f = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .028, p)) for j in range(int(R.integers(2, 5)))]
    kicau = lambda t, g=.12, n=4: [L.append((Y.cicip(3200+350*(j % 2), .13, .3-.5*(j % 2)), t+j*.17, g, .2)) for j in range(n)]
    kepak = lambda a, z, g=.12, s=.16: [L.append((Y.bp(R.normal(size=int(.13*SR)), 180, 1500)*np.sin(np.linspace(0, np.pi, int(.13*SR)))**2, float(t), g, .1)) for t in np.arange(a, z, s)]
    kil = lambda t, a=1175, g=.11, n=8: L.append((Y.kilau(n, a), t, g))
    lompat = lambda t, g=.13, p=0: L.append((Y.boing(), t, g, p))
    pop = lambda t, f=440, g=.20, p=0: L.append((Y.pop(f, .16), t, g, p))
    desir = lambda t, g=.13, d=.55: L.append((Y.desir(d, 400, 4500), t, g))
    air = lambda t, d=.9, g=.20: L.extend([(Y.ombak(d)*np.linspace(1, .4, int(d*SR))[:len(Y.T(d))], t-.12, g), (Y.bp(R.normal(size=int(.35*SR)), 900, 6500)*np.exp(-np.arange(int(.35*SR))/SR*11), t, g*.55), *[(Y.pop(R.uniform(420, 760), .10), t+.18+.10*j, .07, R.uniform(-.4, .4)) for j in range(5)]])
    gigit = lambda t, g=.12, p=0: L.append((Y.bp(R.normal(size=int(.09*SR)), 400, 2600)*np.exp(-Y.T(.09)[:int(.09*SR)]*45), t, g, p))
    kira = lambda t, i, g=.24: pop(t, (392, 440, 494, 587, 659, 784)[i], g)
    def berat(): u = Y.T(.34); return np.sin(2*np.pi*np.cumsum(78-60*u)/SR)*np.exp(-u*11)+Y.bp(R.normal(size=len(u)), 60, 400)*np.exp(-u*20)*.5
    def gajah(d=1.15):   # tiupan belalai
        u = Y.T(d); k = u/d; f = 330+260*np.sin(np.pi*np.clip(k*1.15, 0, 1))**.8+16*np.sin(2*np.pi*9*u); p = np.cumsum(f*(1+.02*np.interp(u, np.linspace(0, d, 60), R.normal(size=60))))/SR
        y = sum(np.sin(2*np.pi*m*p)*g for m, g in ((1, .5), (2, 1), (3, .8), (4, .55), (5, .35), (6, .2)))*(1+.35*np.sin(2*np.pi*34*u)); y = np.tanh(y*.9)+Y.bp(R.normal(size=len(u)), 900, 3800)*.35; return y*np.minimum(1, u*22)*np.minimum(1, (d-u)*6)*.6
    def suku(d, f0, f1, f2, form, q=.25, kasar=0., hz=30):   # satu suku kata haiwan: nada melengkung, dua forman dan nafas
        u = Y.T(d); k = u/d; f = np.interp(k, (0, .4, 1), (f0, f1, f2)); p = 2*np.pi*np.cumsum(f)/SR; y = np.zeros(len(u))
        for m in range(1, 24): h = m*f; y += np.where(h < 11000, sum(g/(1+((h-c)/(w/2))**2) for c, w, g in form)*np.sin(m*p+m*m*.3)/m**.3, 0)
        y /= np.std(y)+1e-9; w = Y.bp(R.normal(size=len(u)), form[0][0]*.7, 6000); y = np.tanh(.8*y*(1+kasar*np.sin(2*np.pi*hz*u)))+q*w/np.std(w); y *= np.sin(np.pi*k**.7)**.8; return y/np.abs(y).max()
    def monyet(t, g=.13, n=4, p=0): [L.append((suku(.13+.03*(j % 2), 420+60*j, 760+70*j, 560+50*j, ((900, 350, 1), (1900, 500, .8)), .22, .25, 38), t+.20*j, g, p)) for j in range(n)]
    def zebra(t, g=.13):   # ringkik: rentetan bunyi pendek yang menurun
        for j in range(7): L.append((suku(.10, 900-62*j, 1080-70*j, 760-55*j, ((1100, 400, 1), (2600, 700, .7)), .35, .5, 45), t+.125*j, g*(1-.07*j), .1))
    def itik(t, g=.16, n=2, p=0): [L.append((H.quack(3+j, 1), t+.34*j, g, p)) for j in range(n)]
    def anak(t, g=.12, n=4, p=0): [L.append((Y.cicip(3000+260*(j % 2), .10, .55), t+.19*j, g, p)) for j in range(n)]
    ngaum = lambda t, g=.30, s=5: L.append((H.roar(s), t, g))
    mamah = lambda a, z, g=.10: [gigit(float(t), g*R.uniform(.7, 1)) for t in np.arange(a, z, .35)]
    tirai = lambda i: (desir(V[i][0], .07, .5), desir(V[i][1]-.5, .07, .5))
    for i in V: tirai(i) if not i.startswith(("latar", "pesta")) else None
    def air_terjun(i, a, z, g=.030): n = int((z-a)*SR); u = np.arange(n)/SR; L.append((Y.bp(R.normal(size=n), 300, 5200)*np.minimum(1, np.minimum(u, (z-a)-u)*1.6), a, g))
    def angin(a, z, g=.030): n = int((z-a)*SR); u = np.arange(n)/SR; L.append((Y.bp(R.normal(size=n), 160, 900)*(.55+.45*np.sin(2*np.pi*u/5.3+1))*np.minimum(1, np.minimum(u, (z-a)-u)*1.6), a, g))
    def tapak(a, z, s=.34, g=.26): [L.append((berat(), float(t+R.uniform(-.05, .05)), g*R.uniform(.7, 1), R.uniform(-.5, .5))) for t in np.arange(a, z, s)]
    def kawanan(a, z, g=.05): n = int((z-a)*SR); u = np.arange(n)/SR; L.append((Y.bp(R.normal(size=n), 260, 2600)*(.5+.5*np.sin(2*np.pi*8.5*u))**2*np.minimum(1, np.minimum(u, (z-a)-u)*1.5), a, g)); [L.append((Y.cicip(R.uniform(2300, 3500), .08, .35), float(t), g*.75, R.uniform(-.8, .8))) for t in np.arange(a+.1, z-.2, .13)]
    def batu(a, z, g=.10): [L.append((Y.pop(R.uniform(260, 420), .07), float(t), g*R.uniform(.4, 1), R.uniform(-.7, .7))) for t in np.arange(a, z, .055)]
    cicit = lambda t, g=.10, n=3, p=0: [L.append((suku(.09, 1900+160*(j % 2), 2500, 2100, ((2400, 700, 1), (4300, 900, .6)), .12), t+.13*j, g, p)) for j in range(n)]
    kakak = lambda t, g=.14, n=2, p=.2: [L.append((suku(.20, 760, 1080+60*j, 620, ((1300, 420, 1), (2700, 700, .8)), .30, .55, 52), t+.27*j, g, p)) for j in range(n)]
    langkah = lambda a, z, s=.15, g=.08: [L.append((Y.langkah(), float(t), g, .1)) for t in np.arange(a, z, s)]
    huruf = lambda t, g=.13: (L.append((Y.kilau(11, 1319), t, g)), pop(t, 659, .16))
    detik = lambda t: [L.append((Y.pop(880, .06), t+.55+1.0*j, .16)) for j in range(3)]
    # 1. dunia huruf
    a, z = V["buka"]; alam("buka", .026, 1.4); kicau(a+.6, .13, 5); kicau(a+2.7, .10, 4); kepak(a+.4, a+4.2, .04, .17); kil(a+.7, 1175, .10, 9); langkah(B["b1"]+.1, B["b1"]+1.7, .40, .10)
    t = B["bk"]-.15; desir(t+.05, .12, .8); kil(t+.7, 988, .13, 12); desir(t+.75, .14, .8); [huruf(t+1.5+.42*j, .11) for j in range(3)]; t = B["bt"]; L += [*Y.tahniah(t, .17)]; kepak(t, t+2.6, .035, .17)
    # 2. Alif: huruf jatuh dan melantun, arnab melompat
    a, z = V["alif"]; alam("alif", .022, .9); desir(a+.45, .10, .4); L.append((berat(), a+.87, .30)); lompat(a+.90, .15); kil(a+.95, 1175, .13, 11); lompat(B["a1"]+.2, .08); lompat(K["a1g"]["mula"], .08); t = B["a2h"]-.1+.35
    [(lompat(t+.8*j+.12, .13, .3-.1*j), L.append((Y.langkah(), t+.8*j+.66, .16))) for j in range(3)]; [lompat(B["a3"]+.8*j, .09) for j in range(2)]; kil(K["a4g"]["mula"]-.05, 1319, .08, 6); t = kt("a5", "ialah")-.1; desir(t, .10, .8); kil(t+.1, 1175, .13, 12); lompat(T("a5"), .11); L += [*Y.tahniah(T("a5")+.1, .14)]
    # 3. Ba: kakak tua
    a, z = V["ba"]; alam("ba", .022, .8); kepak(a+.1, a+2.6, .13, .15); kakak(a+.9, .10); huruf(B["e1"]); t = T("e1g"); [pop(t+.25+.75*j, 392, .18) for j in range(2)]; t = B["e2h"]; kepak(t, t+1.75, .14, .15); kakak(t+.3, .11); L.append((Y.langkah(), t+1.68, .16)); kepak(T("e2")-.1, T("e2")+.4, .07, .15); kil(K["e6g"]["mula"]-.05, 1319, .08, 6)
    t = B["ez"]; desir(t, .10, .7); kil(t+.1, 1175, .13, 12); kepak(t+.95, t+2.1, .14, .13); L.append((Y.langkah(), t+2.1, .15)); kakak(t+2.2, .13); L += [*Y.tahniah(t+.9, .13)]
    # 4. Ta: tikus
    a, z = V["ta"]; alam("ta", .022, .9); desir(a+.1, .08, 1.0); langkah(a+1.2, a+3.3, .155, .09); cicit(a+3.55, .11, 4, .3); huruf(kt("t1", "huruf")-.1); t = T("t1g"); [[pop(t+.25+.75*j+.14*q, 523+90*q, .15) for q in range(2)] for j in range(2)]; cicit(T("t2")-.0, .05, 2, .3); kil(K["t4g"]["mula"]-.05, 1319, .08, 6)
    t = B["tz"]; desir(t, .10, .7); kil(t+.1, 1175, .13, 12); langkah(t+.65, t+1.65, .10, .11); cicit(t+1.8, .13, 5, .1); L += [*Y.tahniah(t+.7, .13)]
    # 5. ulang kaji
    a, z = V["ulang"]; alam("ulang", .020, .8); [huruf(a+.25+.28*j, .09) for j in range(3)]
    for j, i in enumerate(("u1", "u2", "u3")): t = K[i]["mula"]; pop(t-.3, 440+80*j, .16); lompat(t, .12, (-.4, 0, .4)[j]); kil(t, 1175, .08, 6)
    kepak(K["u2"]["mula"], K["u2"]["mula"]+.7, .08, .14); cicit(T("u3")-.05, .09, 3, .4); L += [*Y.tahniah(B["uz"]-.1, .17)]
    # 6. cari pasangan
    a, z = V["main"]; alam("main", .020, .8); [pop(a+.5+.25*j, 392+80*j, .15, -.4+.4*j) for j in range(3)]; kil(a+.6, 1175, .12, 10); [(desir(B["m1"]+.25+.22*j, .08, .3), pop(B["m1"]+.45+.22*j, 523+70*j, .16, -.4+.4*j)) for j in range(3)]; cicit(T("m1")+.1, .07, 3, -.4)
    # 7. cabaran akhir: tiga detik, kemudian jawapan
    a, z = V["cabar"]; alam("cabar", .018, .5); [(lompat(a+.5+.4*j, .10, -.5)) for j in range(2)]; langkah(a+.75, a+1.55, .13, .08); kepak(a+1.0, a+1.8, .09, .14); kil(a+.4, 1175, .13, 12); lompat(B["c0"]+.2, .08)
    for i in ("h2", "h3", "h4", "h6", "h7", "h8"): t = B[i]; desir(t-.05, .09, .35); pop(t+.2, 587, .18); detik(t); u = K["c"+i[1]]["mula"]; kil(u-.02, 1319, .11, 8); L += [*Y.tahniah(T("c"+i[1])-.2, .13)]
    kepak(B["h6"], B["h6"]+.6, .10, .14); kakak(T("c6")+.2, .10); cicit(T("c7")+.2, .11, 4); lompat(T("c8"), .12)
    # 8. penutup
    a, z = V["tutup"]; alam("tutup", .020, .8); L += [*Y.tahniah(a+.1, .18), *Y.tepukan(a+.4, 2.2, .09)]; [huruf(kt("z2", q)-.1, .08) for q in ("alif", "ba", "ta")]; [lompat(kt("z3", q), .10, p) for q, p in (("arnab", -.5), ("tikus", .5))]; kepak(kt("z3", "burung"), kt("z3", "burung")+.8, .09, .14)
    t = K["z5"]["mula"]; kil(t, 1175, .12, 12); L += [*Y.tahniah(t, .18)]; lompat(K["z6"]["mula"], .09); t = T("z7"); L += [*Y.tahniah(t-.1, .20), *Y.tepukan(t+.1, 2.6, .12)]; kakak(t+1.0, .08); cicit(t+1.6, .07, 4, .4); kicau(t+1.8, .10, 5)
    for i in ("latarA", "latarB", "latarT", "latarP", "pesta"): alam(i, .018, .5)
    return L
