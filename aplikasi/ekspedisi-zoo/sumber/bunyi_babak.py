"""Bunyi kesan bagi setiap babak zoo: suasana, bunyi haiwan (ngauman singa, tiupan gajah, monyet, itik, anak itik, zebra), langkah, percikan air, pop kiraan dan ganjaran. Semuanya disintesis; tiada rakaman."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
def kesan(J, Y):
    import numpy as np, haiwan_bunyi as H
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(61); T = lambda i: K[i]["tamat"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def gelung(x, d): f = int(.6*SR); n = int(d*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def zoo(i, g=.022, b=.8):   # daun dan burung jauh; hujung bersambung semula ke awal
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
    panggil = dict(si=lambda t, g=1: ngaum(t, .17*g, 9), zi=lambda t, g=1: mamah(t, t+1, .11*g), ga=lambda t, g=1: L.append((gajah(.9), t, .08*g)), mo=lambda t, g=1: monyet(t, .10*g), it=lambda t, g=1: itik(t, .12*g), an=lambda t, g=1: anak(t, .10*g), ze=lambda t, g=1: zebra(t, .10*g))
    HW = dict(si=3, zi=3, ga=4, mo=5, it=5, an=6, ze=6)
    for i in V: tirai(i) if not i.startswith(("latar", "pesta")) else None
    # 1. pembukaan
    zoo("buka", .032, 1.5); a = V["buka"][0]; kicau(a+.8, .15, 5); kicau(a+2.2, .12, 4); kil(B["b0"]+1.2, 1175, .12, 10); monyet(a+3.9, .05, 4, .6); itik(a+4.8, .06, 2, -.5)
    [L.append((Y.langkah(), B["b1"]-.05+.19*j, .12, -.4+.1*j)) for j in range(4)]; lompat(B["b1"]+.05, .12, -.3); pop(B["b1"]+.8, 520, .16); desir(B["b3"]-.1, .13, 1.0); L.append((gajah(.9), B["b3"]+1.7, .06, .3)); monyet(B["b3"]+2.6, .06, 4, .6); desir(B["b4"]-.5, .10, .9)
    t = kt("b4", "belajar"); [kira(t-.02+.22*j, j, .20) for j in range(3)]; [lompat(t+.8*j, .08) for j in (0, 1)]
    # 2. misi 1
    for k in HW: zoo("kenal"+k, .020, .6)
    pop(B["m1"]+.45, 520, .20); kil(B["m1"]+.7, 1319, .12, 10)
    a = B["hsi"]; [L.append((Y.langkah(), a+.35+.13*j, .16)) for j in range(7)]; lompat(a+1.30, .13); L.append((berat(), a+1.80, .34)); ngaum(T("hsi")+.08, .55); L.append((berat(), T("hsi")+.4, .14))
    a = V["kenalzi"][0]; pop(a+.38, 349, .20, .3); lompat(a+.45, .08); mamah(a+1.95, T("hzi")+2.2, .13); kicau(a+3.4, .08, 4)
    a = V["kenalga"][0]; [L.append((berat(), a+.55+.62*j, .42)) for j in range(3)]; t = T("hga")+.10; L.append((gajah(1.35), t, .22)); air(t+.35, 1.0, .16); air(t+1.0, .8, .11)
    a = V["kenalmo"][0]; monyet(a+.15, .20, 4); lompat(a+1.0, .17); desir(a+1.05, .14, .6); L.append((Y.langkah(), a+1.75, .24)); [L.append((Y.langkah(), a+2.1+.7*j+.7, .10)) for j in range(4)]; monyet(T("hmo")+.05, .24, 5)
    a = V["kenalit"][0]; kepak(a+.1, a+1.3, .15, .115); itik(a+.35, .10, 1, -.4); air(a+1.38, 1.1, .26); itik(T("hit"), .30, 2); itik(T("hit")+.95, .26, 2); kepak(T("hit"), T("hit")+1.6, .06)
    a = V["kenalan"][0]; [lompat(a+.15+.42*j, .10, -.5+.2*j) for j in range(3)]; anak(a+.2, .10, 5, -.4); air(a+1.41, 1.0, .24); [L.append((Y.pop(500+90*j, .09), a+1.62+.09*j, .10)) for j in range(4)]; air(a+1.98, .7, .16); anak(T("han"), .22, 5); anak(T("han")+1.15, .18, 4)
    a = V["kenalze"][0]; [L.append((Y.blok(), a+.05+.17*j+q, .13*(.5+.5*j/8), .6-.07*j)) for j in range(8) for q in (0, .055)]; L.append((Y.bp(R.normal(size=int(.5*SR)), 500, 3800)*np.linspace(1, 0, int(.5*SR))**1.5, a+1.35, .16)); zebra(T("hze")-.12, .28); L.append((berat(), T("hze")+1.05, .22))
    for k in HW: kil(K["h"+k]["mula"]+.65, 1319, .07, 6)
    # 3. misi 2: pop meninggi bagi setiap nombor
    pop(B["m2"]+.45, 520, .20); kil(B["m2"]+.7, 1319, .12, 10)
    for k, n in HW.items():
        zoo("kira"+k, .018, .5); lompat(B["g"+k]+.05, .07); [kira(K[f"{k}{j+1}"]["mula"]-.06, j) for j in range(n)]; t = K["j"+k]["mula"]; L += [*Y.tahniah(t-.1, .13)]; panggil[k](T("j"+k)+.10); L += [*Y.tepukan(T("j"+k)+.2, 1.3, .09)]
    # 4. misi 3
    zoo("cabar", .020, .8); pop(B["m3"]+.45, 520, .20); kil(B["m3"]+.7, 1319, .12, 10); t = kt("c1", "jom"); lompat(t-.05, .15); L += [*Y.tahniah(t+.05, .16)]
    # 5. misi 4
    zoo("jumlah", .020, .9); pop(B["m4"]+.45, 520, .20); kil(B["m4"]+.7, 1319, .12, 10)
    q = [kt("t1", "tiga"), kt("t1", "tiga", 1), kt("t1", "empat"), kt("t1", "lima"), kt("t1", "lima", 1), kt("t1", "enam"), kt("t1", "enam", 1)]; [pop(x-.06, 392*2**(s/12), .22) for x, s in zip(q, (0, 2, 4, 5, 7, 9, 11))]; t = kt("t2", "tiga"); pop(t-.05, 784, .24); L += [*Y.tahniah(t, .24), *Y.tepukan(t+.4, 1.6, .14)]
    t = B["t3"]; [lompat(t+.05+.8*j, .10) for j in range(3)]; desir(t+2.25, .12, .5); ngaum(t+2.7, .13, 9); L.append((gajah(1.0), t+3.1, .09, .3)); monyet(t+3.0, .08, 5, .5); itik(t+3.3, .09, 2, -.5); zebra(t+3.6, .08); L += [*Y.tahniah(t+2.4, .16), *Y.tepukan(t+2.5, 3.6, .18)]
    # 6. penutup
    zoo("tutup", .028, 1.1); L += [*Y.tahniah(K["z1"]["mula"], .18), *Y.tepukan(T("z1")-.3, 1.4, .15)]; [pop(kt("z2", w)-.08, f, .20) for w, f in (("mengenali", 440), ("menyebut", 523), ("membilang", 659))]; [kira(kt("z2", "membilang")+.05+.26*j, j, .13) for j in range(5)]
    pop(B["z3"]+.6, 520, .13); kil(B["z4"]+.1, 1319, .13, 10); t = T("z4"); L += [*Y.tahniah(t-.2, .20), *Y.tepukan(t, 3.0, .17)]; monyet(t+.7, .07, 5, .3); itik(t+1.3, .08, 2, -.2); kicau(t+2.0, .10, 5)
    for k in HW: zoo("latar"+k, .018, .5)
    zoo("pesta", .022, .9); return L
