"""Bunyi kesan bagi setiap babak: burung, air terjun, angin gurun, langkah gajah, kepak burung Ababil, batu kecil, suara haiwan dan ganjaran. Semuanya disintesis; tiada rakaman. Babak selawat sengaja dibiarkan tenang."""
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
    # 1. pembukaan
    alam("buka", .024, 1.2); a = B["b0"]; air_terjun("buka", a, B["b4"], .028); kicau(a+.6, .14, 5); kicau(a+2.5, .10, 4); kil(a+.75, 1175, .11, 10); lompat(B["b3"]+.05, .10); kil(B["b3"]+.7, 1319, .10, 9)
    for w in ("b4", "b5"): desir(B[w]-.25, .10); kil(B[w]+.10, 1175, .11, 10)
    angin(B["b4"], B["b5"], .030); kicau(B["b5"]+1.2, .10, 4)
    # 2. Makkah
    a, z = V["makkah"]; angin(a, B["k4"], .034); [L.append((Y.cicip(R.uniform(2700, 3300), .09, .3), a+.8+.5*j+R.uniform(0, .2), .035, .5)) for j in range(6)]; kil(K["k1"]["tamat"]-1.0, 988, .08, 9); kil(K["k2"]["mula"]+.2, 1175, .12, 12); kil(K["k2"]["mula"]+2.4, 1319, .07, 10)
    t = K["k3"]["mula"]; tapak(t-.1, B["k4"], .52, .30); L.append((gajah(1.2), T("k3")+.15, .11)); air_terjun("makkah", B["k4"], z, .024); kicau(B["k4"]+.6, .08, 4); lompat(B["k5"]+.3, .08)
    # 3. tentera bergajah: langkah berat, kepak sayap, batu kecil, debu; tiada bunyi kesakitan
    a, z = V["gajah"]; angin(a, z, .034); tapak(a+.5, B["g2"]-.1, .30, .28); L.append((gajah(1.1), a+1.5, .10, -.2)); L.append((gajah(.9), T("g1")+.35, .09, .3)); kil(B["g2"]+.6, 988, .11, 10)
    t = kt("g3", "ababil")-1.0; kawanan(max(B["g3"], t-.4), K["g3"]["tamat"]+3.6, .055); b3 = kt("g3", "menggagalkan")-.30; batu(b3+.1, b3+3.0, .10); [L.append((berat(), b3+.9+.31*j, .20, R.uniform(-.5, .5))) for j in range(7)]; L.append((gajah(.8), b3+1.2, .07, .2)); L.append((gajah(.9), b3+2.4, .06, -.3)); tapak(b3+2.6, B["g4"]+1.4, .22, .24); tapak(B["g4"]+1.4, B["g5"], .3, .09)
    t = B["g5"]; kil(t+.5, 1175, .13, 12); L += [*Y.tahniah(K["g5"]["tamat"]-.3, .15)]; kawanan(t+.6, z-.3, .016)
    # 4. selawat: tenang
    alam("selawat", .016, .35); kil(B["s0"]+.3, 1175, .09, 10); kil(B["s4"]+.1, 1319, .07, 8); L += [*Y.tahniah(B["s5"]-.1, .17)]; kil(B["s5"]+.4, 1319, .11, 12)
    # 5. rimba
    alam("rimba", .030, 1.6); a, z = V["rimba"]; air_terjun("rimba", a, B["r2"]+.3, .034); kicau(a+.7, .14, 5); kicau(a+2.6, .11, 4); kepak(a+.4, a+4.2, .06, .17); t = B["r2"]+.5; monyet(t, .10, 4, -.3); lompat(t+1.0, .07); monyet(t+2.6, .09, 5, .4); air_terjun("rimba", B["r3"]+.2, z, .030); kil(K["r3"]["mula"], 1175, .12, 12); L += [*Y.tahniah(T("r3")-.2, .14)]
    # 6. lima haiwan
    for i in ("hsi", "hzi", "hga", "hze", "hmo", "ramai"): alam(i, .020, .7)
    for k in ("si", "zi", "ga", "ze", "mo"): kil(K["n"+k]["mula"]-.05, 1319, .10, 9); pop(K["u"+k]["mula"]-.05, 523, .15)
    a = B["nsi"]+.6; [L.append((Y.langkah(), a+.2+.27*j, .16)) for j in range(9)]; ngaum(T("usi")+.05, .50)
    a = V["hzi"][0]; mamah(a+1.0, K["nzi"]["mula"]-.2, .12); mamah(T("uzi")+.1, V["hzi"][1]-.3, .13); kicau(a+3.2, .06, 4)
    a = V["hga"][0]; air(a+.9, 1.0, .10); air(a+1.6, .8, .08); L.append((gajah(1.4), T("uga")+.02, .20)); air(T("uga")+.55, 1.1, .16); air(T("uga")+1.3, .9, .12)
    a, z = V["hze"]; [L.append((Y.blok(), float(t+q), .075*R.uniform(.6, 1), R.uniform(-.5, .5))) for t in np.arange(a+.1, z-.4, .24) for q in (0, .06, .13)]; zebra(T("uze")+.10, .20)
    a, z = V["hmo"]; monyet(a+.25, .15, 4); [(desir(a+.3+1.55*(j+.62), .11, .5), L.append((Y.langkah(), a+.3+1.55*(j+1), .16))) for j in range(3)]; monyet(T("umo")+.05, .20, 6)
    t = kt("h9", "ciptaan"); L += [*Y.tahniah(t+.2, .15)]; [lompat(T("h9")-.4+.62*j, .07) for j in range(4)]
    # 7. keindahan ciptaan
    a, z = V["indah"]; alam("indah", .022, .9); kepak(a+.1, a+2.1, .05, .15); kil(a+2.1, 1319, .10, 8); t = B["i1"]+3.45; kicau(t, .13, 5); kepak(t, t+2.4, .07, .18); u = B["i2"]+.2; m1 = (u+B["i3"])/2; air(u+.05, 1.1, .16); [L.append((Y.pop(R.uniform(380, 720), .09), float(x), .06, R.uniform(-.6, .6))) for x in np.arange(u+.3, m1-.2, .22)]
    tapak(m1+.2, B["i3"], .55, .22); L.append((gajah(.8), m1+.9, .05)); L.append((H.roar(9)[:int(.9*SR)]*np.linspace(1, 0, int(.9*SR)), B["i3"]+.9, .07)); t = K["i4"]["mula"]; kil(t, 1175, .13, 12); L += [*Y.tahniah(T("i4")-.4, .20)]; kicau(T("i4")+.6, .10, 5)
    # 8. kuiz
    alam("cabar", .020, .8); t = kt("c1", "jom"); lompat(t-.05, .14); L += [*Y.tahniah(t+.05, .16)]
    # 9. penutup
    a, z = V["tutup"]; alam("tutup", .022, .7); k1, k2, k3 = kt("z1", "kelahiran")-.4, kt("z1", "kisah")-.35, kt("z1", "keindahan")-.35; angin(k1, k3, .026); kil(k1+.5, 1175, .08, 10); tapak(k2+.2, k3, .34, .16); kawanan(k2+.3, k3, .030); kil(k3+.3, 1319, .10, 10); t = kt("z2", "menyayangi")-.2; [lompat(t+.5*j, .05) for j in range(2)]; kil(t+.4, 1319, .07, 8)
    t = K["z3"]["mula"]; lompat(t, .09); L += [*Y.tahniah(t+.1, .16)]; t = T("z4"); L += [*Y.tahniah(t-.1, .20), *Y.tepukan(t+.1, 2.6, .12)]; monyet(t+.6, .06, 5, .2); kicau(t+1.4, .11, 5); L.append((gajah(.9), t+1.0, .05, .4))
    # latar bergelung
    for i in ("latarM", "latarB", "latarR", "latarZ", "latarT", "pesta"): alam(i, .018, .0 if i in ("latarM", "latarB") else .5)
    return L
