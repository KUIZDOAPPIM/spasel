"""Bunyi kesan bagi setiap babak. Singa, gajah, monyet (cimpanzi) dan tikus menggunakan rakaman sebenar (sumber/bunyi, lihat LESEN.md); yang lain disintesis."""
import os, subprocess, sys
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
    def rakam(n):   # rakaman haiwan sebenar
        x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(os.path.dirname(os.path.abspath(__file__)), "bunyi", n+".ogg"), "-af", f"aresample={SR}", "-f", "f64le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float64).copy()
        a = int(.02*SR); x[:a] *= np.linspace(0, 1, a); x[-4*a:] *= np.linspace(1, 0, 4*a); return x/np.abs(x).max()
    RK = {n: rakam(n) for n in ("singa", "gajah", "cimpanzi", "tikus")}
    ngaum = lambda t, g=.42, p=0: L.append((RK["singa"], t, g, p))
    trompet = lambda t, g=.34, p=0: L.append((RK["gajah"], t, g, p))
    kera = lambda t, g=.28, p=0: L.append((RK["cimpanzi"], t, g, p))
    cit = lambda t, g=.16, p=0: L.append((RK["tikus"], t, g, p))
    dengkur = lambda t, g=.10: L.append((Y.bp(R.normal(size=int(1.1*SR)), 90, 420)*np.sin(np.pi*np.arange(int(1.1*SR))/(1.1*SR))**1.5*(1+.8*np.sin(2*np.pi*27*np.arange(int(1.1*SR))/SR)), t, g, -.2))
    def buaya(t, g=.24): u = Y.T(1.3); L.append((np.tanh((Y.bp(R.normal(size=len(u)), 60, 380)*3+np.sin(2*np.pi*52*u))*(1+.9*np.sin(2*np.pi*21*u)))*np.sin(np.pi*u/1.3)**.7*.6, t, g))
    sorak = lambda t, g=.16: L.extend(Y.tahniah(t, g))
    # 1. pembukaan
    a, z = V["buka"]; alam("buka", .026, 1.5); kicau(a+.5, .13, 5); kicau(a+2.4, .10, 4); kepak(a+.3, a+4.6, .035, .17); langkah(B["b1"]+.05, B["b1"]+1.7, .36, .10); lompat(kt("b2", "jom")-.1, .09); t = B["bt"]; sorak(t, .18); kil(t+.05, 1175, .11, 12); [lompat(t+.2+.22*j, .09, (-.6, .6, -.4, .4)[j]) for j in range(4)]; kera(t+1.0, .09, .4); trompet(t+2.0, .10, .6)
    [(kil(K[i]["mula"]-.05, 988+190*j, .10, 8), pop(K[i]["mula"]-.05, 440+120*j, .16)) for j, i in enumerate(("b4", "b5"))]
    # 2. singa dan tikus
    a, z = V["cerita"]; alam("cerita", .022, .7); [dengkur(float(t)) for t in np.arange(a+1.0, B["c3"]-.4, 3.2)]; h1 = kt("c2", "terpijak")-.05; langkah(B["c2"], h1, .12, .11); lompat(h1, .13, -.2); [L.append((Y.pop(180, .16), h1+q, .30)) for q in (.40, .86)]; lompat(h1+.46, .11); lompat(h1+.9, .11); cit(h1+.5, .13, .1)
    t = B["c3"]+.15; desir(t, .10, .5); ngaum(t+.15, .16, -.2); u = kt("c3", "menangkap")-.15; L.append((berat(), u+.25, .34)); cit(u+.4, .14, .2); t = kt("c4", "melepaskan"); desir(t-.1, .09, .4); kil(t, 1175, .10, 9); langkah(t+.7, t+1.7, .12, .09); cit(t+1.9, .13, .4)
    # 3. jaring
    a, z = V["jaring"]; alam("jaring", .022, .7); kj = kt("c5", "terkena")-.25; tapak(a+.2, kj, .42, .20); desir(kj+.05, .22, .55); L.append((berat(), kj+.55, .5)); [L.append((Y.bp(R.normal(size=int(.12*SR)), 500, 2600)*np.exp(-Y.T(.12)[:int(.12*SR)]*30), kj+.6+.13*j, .10, .2-.1*j)) for j in range(5)]; ngaum(kj+.75, .18)
    [(L.append((Y.bp(R.normal(size=int(.30*SR)), 200, 1400)*np.sin(np.linspace(0, np.pi, int(.30*SR)))**2, float(t), .11, R.uniform(-.4, .4))), L.append((berat(), float(t)+.2, .16))) for t in np.arange(B["c6"]+.3, B["c7"]-.2, .68)]; ngaum(T("c7")-.05, .55)
    cit(B["c8"]+.3, .15, .3); t = kt("c8", "berlari")-.05; langkah(t, B["d3"]-.3, .12, .11); g0 = B["c9"]+.35; g1 = B["c10"]-.15; [gigit(float(t), .11*R.uniform(.7, 1), -.1) for t in np.arange(g0+.2, g1, .21)]; [(pop(g0+(g1-g0)*(j+.8)/5, 330+70*j, .22), L.append((Y.desir(.18, 900, 6000), g0+(g1-g0)*(j+.8)/5, .13))) for j in range(5)]
    desir(g1, .18, .8); L.append((berat(), g1+.7, .30)); kil(g1+.3, 1175, .13, 13); sorak(g1+.4, .19); cit(g1+.9, .13, .4); ngaum(T("d4")+.55, .14); kil(T("d4")+.3, 1319, .09, 9)
    # 4. nilai murni
    a, z = V["nilai"]; alam("nilai", .020, .7); [(kil(B[i]+.1, 988+130*j, .10, 9), pop(B[i]+.15, 440+90*j, .16)) for j, i in enumerate(("n1", "n2", "n3"))]; langkah(B["n2"], B["n2"]+2.6, .36, .08); [dengkur(float(t), .07) for t in np.arange(B["n3"]+.4, B["n4"]-1, 3.0)]; cit(B["n4"]+.2, .08); sorak(B["n5"], .20); L += [*Y.tepukan(T("n5"), 1.9, .10)]; cit(T("n5")+.3, .12, .1)
    # 5. lima haiwan, dengan bunyinya
    a, z = V["haiwan"]; alam("haiwan", .020, .5); desir(a, .10, 1.6); kicau(a+.8, .09, 4)
    for j, i in enumerate(("si", "ga", "zi", "mo", "bu")): t = K["h_"+i]["mula"]; pop(t-.05, 392+70*j, .20); kil(t, 1175, .09, 7)
    tapak(B["h_si"]+.4, B["h_si"]+1.7, .40, .16); ngaum(T("h_si")+.2, .55); tapak(B["h_ga"]+.4, B["h_ga"]+1.9, .44, .32); trompet(T("h_ga")+.2, .50); t = T("h_zi")+.2; [(L.append((Y.desir(.25, 1500, 7000), t+.7*j, .07)), gigit(t+.35+.7*j, .12)) for j in range(4)]; [lompat(B["h_mo"]+.45+.65*j, .10) for j in range(2)]; kera(T("h_mo")+.1, .38); air(B["h_bu"]+.6, 1.2, .10); buaya(T("h_bu")+.55, .30); air(T("h_bu")+1.7, .8, .10); kil(B["h9"], 1175, .10, 10)
    # 6. makanan
    a, z = V["makan"]; alam("makan", .020, .5); [pop(a+.4+.18*j, 392+80*j, .14, -.6+.4*j) for j in range(4)]; mamah(K["m_si"]["mula"], B["m_ga"], .11); t = B["m_ga"]+.1; [(L.append((Y.desir(.25, 1200, 6000), t+.6+2.2*j, .10)), mamah(t+1.5+2.2*j, t+2.2+2.2*j, .10)) for j in range(3)]; mamah(K["m_zi"]["mula"], B["m_mo"], .10); mamah(K["m_mo"]["mula"], B["m_bu"], .10); kera(T("m_mo")+.2, .12); j = kt("m_bu", "ikan")-.3; air(j, .7, .16); desir(j+.05, .09, .8); L.append((Y.pop(200, .15), j+1.05, .34)); mamah(j+1.2, j+2.4, .12)
    t = T("m9")+.4; [(desir(t+1.05*q, .06, .35), pop(t+1.05*q+.35, 440+75*q, .18), kil(t+1.05*q+.35, 1175, .07, 5)) for q in range(5)]
    # 7. habitat
    a, z = V["habitat"]; alam("habitat", .024, .7); kicau(a+1, .10, 5); [(desir(B[i]-.65, .17, 1.4), kil(K[i]["mula"], 1175, .09, 8)) for i in ("g1", "g2", "g3")]; kera(T("g1")+.1, .14, -.2); air_terjun("habitat", B["g2"], B["g3"], .040); air(B["g2"]+3.6, .8, .13); air(B["g2"]+6.1, .8, .12); angin(B["g3"], B["g4"], .040); trompet(T("g3")-.6, .12, .5); sorak(T("g4")-.1, .13)
    # 8. menyayangi haiwan
    a, z = V["sayang"]; alam("sayang", .022, .8); [(pop(K["s"+i]["mula"]-.1, 392+60*int(i), .18), kil(K["s"+i]["mula"]-.05, 1175, .07, 6)) for i in "12345"]; air_terjun("sayang", B["s2"], B["s3"], .028); t = K["s2"]["mula"]+1.1; desir(t, .09, .4); L.append((Y.pop(240, .16), t+.55, .28)); kil(t+.6, 1319, .09, 8); t = B["s3"]+.45; desir(t, .10, 1.0); kil(t+.4, 988, .12, 13); trompet(T("s4")+.2, .10, .5); air_terjun("sayang", B["s5"], B["s6"], .028); air_terjun("sayang", B["s7"], B["s8"], .032); kicau(B["s7"]+1, .11, 5); sorak(T("s8")-.2, .20); L += [*Y.tepukan(T("s8"), 2.0, .10)]
    # 9. lencana
    a, z = V["lencana"]; alam("lencana", .018, .5); desir(a+.3, .14, 1.3); kil(a+1.6, 988, .14, 15); sorak(a+1.6, .17); t = T("p1"); desir(t, .13, 1.2); kil(t+.3, 1175, .14, 16); L += [*Y.tepukan(T("p1")+.2, 1.3, .08)]; kil(B["p2"], 1319, .09, 8)
    # 10. pentas kuiz
    a, z = V["cabar"]; alam("cabar", .018, .4); sorak(a+.3, .18); kil(a+.3, 1175, .11, 10); L += [*Y.tepukan(a+.8, 2.6, .10)]
    # 11. penutup
    a, z = V["tutup"]; alam("tutup", .020, .7); sorak(a+.1, .17); kicau(a+2, .09, 4); cit(B["z2"]+.3, .10, .1); kil(B["z2"], 1175, .08, 8); kil(kt("z2", "menjaga"), 988, .09, 9); [(sorak(K[i]["mula"], .15), kil(K[i]["mula"], 1175, .09, 9)) for i in ("z4", "z5")]; t = T("z6"); sorak(t-.1, .21); L += [*Y.tepukan(t+.1, 2.6, .13)]; kera(t+.4, .10, .4); trompet(t+1.3, .12, .6)
    for i in ("latarC", "latarN", "latarZ", "latarS", "latarP", "pesta"): alam(i, .018, .5)
    return L
