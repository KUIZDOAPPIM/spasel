"""Sound effects for every shot: jungle ambience, animal calls, food bounces, munching, magic chimes and the song backing track. All synthesised; no recordings."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
FD = ("apple", "banana", "orange", "strawberry", "grapes", "carrot", "leaf"); XX = ("cat", "bird", "lion", "snake", "duck", "chicken")
KUAT = dict(cat=.62, bird=.44, lion=.95, snake=.50, duck=.60, chicken=.66)   # so that every animal sounds about as loud as the voices
def kesan(J, Y):
    import numpy as np, soundfile as sf, haiwan_bunyi as H
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(39); T = lambda i: K[i]["tamat"]; kt = lambda i, w: next(a for q, a, b in K[i]["kata"] if q.lower().startswith(w))
    def gelung(x, d): f = int(.6*SR); n = int(d*SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
    def hutan(i, g=.030, b=1., c=.008):   # leaves, far birds and crickets; the end joins the start again
        a, z = V[i]; d = z-a; n = int((d+.7)*SR); u = np.arange(n)/SR; L.append((gelung(Y.bp(R.normal(size=n), 700, 4200)*(.6+.4*np.sin(2*np.pi*u*max(1, round(d/5))/d)), d), a, g))
        s = np.sin(2*np.pi*4350*u)*np.clip(np.sin(2*np.pi*u*round(d*13)/d), 0, 1)**2*(np.sin(2*np.pi*u*round(d*.75)/d) > .1); L.append((gelung(s, d), a, c, .5))
        for t in np.arange(a+.5, z-.9, 2.4/max(b, .01)) if b else []: f = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .032, p)) for j in range(int(R.integers(2, 5)))]
    kunyah = lambda a, z, g=.16: [L.append((Y.bp(R.normal(size=int(.09*SR)), 500, 3600)*np.exp(-Y.T(.09)[:int(.09*SR)]*45), float(t), g*R.uniform(.7, 1), -.1)) for t in np.arange(a, z, .30)]
    kicau = lambda t, g=.12, n=4: [L.append((Y.cicip(3200+350*(j % 2), .13, .3-.5*(j % 2)), t+j*.17, g, .2)) for j in range(n)]
    kepak = lambda a, z, g=.12: [L.append((Y.bp(R.normal(size=int(.15*SR)), 180, 1500)*np.sin(np.linspace(0, np.pi, int(.15*SR)))**2, float(t), g, .2)) for t in np.arange(a, z, .22)]
    kil = lambda t, a=1175, g=.11, n=8: L.append((Y.kilau(n, a), t, g))
    lompat = lambda t, g=.13, p=0: L.append((Y.boing(), t, g, p))
    panggil = lambda x, t, g=1.: L.append((H.sound(x), t, KUAT[x]*g))
    # 1. welcome: birds sing, a bird flies past and the rabbit hops across
    hutan("open", .040, 1.6, .010); a, b = V["open"]; kicau(a+.3, .16, 5); kicau(a+1.3, .15, 5); kicau(a+3.4, .12, 4); kepak(a+.2, a+3.2, .09); [lompat(a+1.9+2.6*j/6, .13, -.6+.22*j) for j in range(6)]; kil(a+.1, 988, .10)
    L += [(Y.desir(.6), B["b3"]-.05, .14), (Y.pop(520, .18), B["b3"]+.12, .22)]; kil(B["b3"]+.3, 1319, .12); L += [(Y.pop(440+90*j, .15), kt("b4", "favourite")+j*.10, .16) for j in range(4)]
    L += [*Y.tahniah(B["b5"]+.05, .20), *Y.tepukan(T("b5")-.1, 2.4, .15)]; kil(B["b5"]+.2, 1319, .13, 10); kil(T("b5")+.1, 1175, .12)
    # 2. the storybook, Cater and the seven foods
    hutan("book"); a = V["book"][0]; L.append((Y.desir(.9, 400, 5000), a+.05, .14)); kil(a+.55, 1175, .14, 10); kil(B["k2"]+.05, 988, .08); kil(kt("k3", "meet"), 1319, .09)
    hutan("meet"); a = V["meet"][0]; [lompat(a+.15+.45*j, .07, -.4+.12*j) for j in range(3)]
    def perut(t): u = Y.T(.7); L.append((np.sin(2*np.pi*np.cumsum(95+45*np.sin(2*np.pi*4.2*u))/SR)*np.sin(np.pi*u/.7)*(.6+.4*np.sin(2*np.pi*17*u)), t, .26))
    perut(T("c2")+.02); L.append((Y.pop(420, .15), B["c3"]+.05, .12))
    for i, x in enumerate(FD):
        hutan("f_"+x, .024, .5, .006); a, z = V["f_"+x]; L += [(Y.desir(.45, 600, 4500), a+.10, .10), (Y.pop(330, .2), a+.70, .26), (Y.pop(400, .15), a+1.1, .10)]
        [lompat(K[x+j]["mula"]+.02, .12) for j in "12"]; lompat(kt(x+"3", x[:4]), .10); e = T(x+"3")+.12; kunyah(e+.12, e+.95); kil(e+.98, 1175+60*i, .10, 6)
    hutan("yummy"); a = V["yummy"][0]; L += [(Y.pop(440+80*j, .15), a+.17+.09*j, .16) for j in range(5)]; L += [*Y.tahniah(T("y1")-.1, .20)]
    hutan("story", .022, .5, .006); a, z = V["story"]; kil(a+.1, 988, .12, 10); kicau(B["t1"]+.6, .07, 4); kil(kt("t1", "woke"), 1319, .10); perut(T("t2")+.02); lompat(kt("t3", "apple"), .10); L += [(Y.desir(.5, 600, 4500), kt("t4", "yellow")-.35, .10), (Y.pop(330, .2), kt("t4", "yellow")+.45, .22)]; kunyah(T("t5")+.05, B["t6"]-.2); L += [*Y.tahniah(T("t6"), .22), *Y.tepukan(T("t6")+.1, 2.2, .14)]
    hutan("fav", .024, .5, .006); a = V["fav"][0]; L += [(Y.pop(440+60*j, .14), a+.1+.08*j, .13) for j in range(7)]; L += [(Y.pop(560, .16), B["f2"]+.05, .16), (Y.pop(620, .16), B["f3"]+.05, .16)]
    hutan("draw", .018, .4, .005); a = V["draw"][0]; kil(a+.1, 1175, .12); guris = lambda a, z, g=.06: [L.append((Y.desir(.20, 1800, 6500), float(t), g*R.uniform(.7, 1), .1)) for t in np.arange(a, z, .24)]; guris(T("d0")+.05, B["d1"]-.1)
    kil(kt("d1", "rabbit"), 1175, .10); kil(kt("d3", "cat"), 1319, .10); L += [(Y.pop(520, .16), kt("d2", "carrots"), .15), (Y.pop(520, .16), kt("d4", "fish"), .15), (Y.desir(.5, 700, 5000), B["d5"], .12), *Y.tahniah(T("d6")+.1, .18)]; kil(B["d5"]+.3, 988, .11, 10)
    # 3. six animal sounds
    hutan("listen", .030, .8); a = V["listen"][0]; kil(a+.1, 988, .13, 10); L.append((Y.desir(.6), a, .12)); kil(B["h3"]+.1, 1319, .09)
    for x in XX:
        hutan("m_"+x, .022, 0 if x == "bird" else .4, .005); hutan("l_"+x, .022, 0, .005); hutan("n_"+x, .022, 0 if x == "bird" else .4, .005); m, S0 = B[x+"0"], B[x+"S"]
        L.append((Y.desir(.6, 400, 4500), m+.05, .11)); panggil(x, m+1.45); panggil(x, S0+.1); kil(S0+.02, 1319, .08, 6); L += [*Y.tahniah(T(x+"4")-.1, .14)]; lompat(K[x+"1"]["mula"], .07)
        if x == "cat": [lompat(m+.15+.35*j, .08, -.5+.2*j) for j in range(3)]
        if x == "bird": kepak(m+.05, m+1.25, .16)
        if x == "lion": L += [(Y.desir(.5, 500, 5000), m+.40, .20), (Y.langkah(), m+1.05, .30)]
        if x == "snake": L.append((Y.desir(1.2, 1500, 6000), m+.1, .10))
        if x == "duck": L += [(Y.bp(R.normal(size=int(.35*SR)), 500, 2600)*np.exp(-Y.T(.35)*9), m+.2+.55*j, .10, -.3+.2*j) for j in range(3)]
        if x == "chicken": [L.append((Y.langkah(), m+.1+.20*j, .10, -.4+.1*j)) for j in range(6)]
        l = V["l_"+x][0]; L += [(Y.blok(), l+j, .08+.04*(j % 2)) for j in range(4)]
    # 4. the song: backing track, claps and animal answers on the beat
    hutan("song", .014, .2, .003); t0 = B["songS"]+.05; BAR = 2.4; x, _ = sf.read(os.environ.get("LAGU", sys.argv[1]+"/lagu.wav")); L += [(x[:, 0], t0, .95, -.35), (x[:, 1], t0, .95, .35)]
    SHORT = dict(cat=H.meow(), bird=H.tweet(), lion=H.sound("lion")[:int(1.55*SR)]*np.minimum(1, np.linspace(8, 0, int(1.55*SR)))[:len(H.sound("lion"))], snake=H.hiss(.95), duck=H.quack(), chicken=H.cluck())
    for i, x in enumerate(XX):
        t = t0+(3+2*i)*BAR
        for u in (0,) if x == "lion" else (0, 1.2): L.append((SHORT[x], t+u, KUAT[x]*.85))
        if x == "duck": L += [(H.quack(5), t+u+.36, KUAT[x]*.8) for u in (0, 1.2)]
    L += [(Y.tepuk(), t0+(14+j)*BAR+k*.6, .22, (-.4, .4)[k % 2]) for j in range(4) for k in (1, 3)] if hasattr(Y, "tepuk") else []
    L += [*Y.tahniah(B["songE"]+.3, .20), *Y.tepukan(B["songE"]+1.2, 3.0, .20)]
    for i in ("garden", "think", "party"): hutan(i, .028, .8, .007)
    # 7. goodbye
    hutan("bye", .032, .9); a, z = V["bye"]; kil(a+.2, 1047, .13, 10); kicau(a+.5, .12, 5); kil(B["z3"]+.1, 988, .09); L += [*Y.tahniah(B["z4"]+.1, .16), *Y.tepukan(T("z4"), 1.2, .13), *Y.tahniah(T("z5"), .18), *Y.tahniah(B["z6"]+.05, .18), *Y.tepukan(T("z6")-.1, 2.8, .16)]; kil(T("z6"), 1175, .14, 10); kicau(T("z6")+1.4, .11, 5)
    return L
if __name__ == "__main__":   # python bunyi_babak.py OUT  -> h_cat.mp3 ... (sounds for the app)
    import subprocess, numpy as np, soundfile as sf, haiwan_bunyi as H
    for x in XX:
        y = np.asarray(H.sound(x)); y = np.concatenate([y, np.zeros(2400)]); r = np.sqrt(np.mean(y[np.abs(y) > .02*np.abs(y).max()]**2)); y = np.tanh(y/r*.17*1.1)/1.1; f = f"{sys.argv[1]}/h_{x}"; sf.write(f+".wav", y, 48000); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f+".wav", "-c:a", "libmp3lame", "-b:a", "96k", f+".mp3"], check=True); os.remove(f+".wav"); print(x, round(len(y)/48000, 2), "s", round(float(np.abs(y).max()), 2))
