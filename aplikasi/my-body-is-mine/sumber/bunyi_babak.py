"""Sound effects for every scene, synthesised by enjin/audio/bunyi.py; the rap clip also carries its own original backing track (media/muzik/rap.mp3). Positive tone, nothing frightening."""
import os, subprocess
def kesan(J, Y):
    import numpy as np
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; R = np.random.default_rng(56); T = lambda i: K[i]["tamat"]; M = lambda i: K[i]["mula"]; kt = lambda i, w, n=0: [a for q, a, b in K[i]["kata"] if q.lower().startswith(w)][n]
    def alam(i, g=.014, b=.45):   # soft wind and birds; the end joins the start again
        a, z = V[i]; d = z-a; f = int(.6*SR); n = int(d*SR); x = Y.bp(R.normal(size=n+f+9), 500, 3600); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); L.append((y, a, g))
        for t in np.arange(a+.5, z-.9, 2.4/b): f0 = R.uniform(2600, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f0*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .020, p)) for j in range(int(R.integers(2, 4)))]
    kil = lambda t, a=1175, g=.10, n=8: L.append((Y.kilau(n, a), t, g))
    lompat = lambda t, g=.08, p=0: L.append((Y.boing(), t, g, p))
    pop = lambda t, f=440, g=.18, p=0: L.append((Y.pop(f, .16), t, g, p))
    desir = lambda t, g=.10, d=.55: L.append((Y.desir(d, 400, 4500), t, g))
    sorak = lambda t, g=.16: L.extend(Y.tahniah(t, g))
    tepuk = lambda t, d=1.8, g=.10: L.extend(Y.tepukan(t, d, g))
    langkah = lambda a, z, s=.19, g=.11, p0=0, p1=0: [L.append((Y.langkah(), float(t), g*R.uniform(.8, 1), p0+(p1-p0)*(t-a)/(z-a))) for t in np.arange(a, z, s)]
    def nada(t, f, d=.5, g=.10): u = Y.T(d); L.append((np.sin(2*np.pi*f*u)*np.exp(-u*7)+.4*np.sin(4*np.pi*f*u)*np.exp(-u*10), t, g))
    ya = lambda t: (nada(t, 659), nada(t+.12, 880)); tak = lambda t: (nada(t, 440), nada(t+.14, 330))
    def buih(t, g=.10): u = Y.T(.6); L.append((np.sin(2*np.pi*(300*u+500*u*u))*np.sin(np.pi*np.clip(u/.6, 0, 1)), t, g)); kil(t+.25, 1319, .05, 7)
    def pensel(a, z, g=.10): n = int((z-a)*SR); u = np.arange(n)/SR; L.append((Y.bp(R.normal(size=n), 2200, 7600)*(.45+.55*np.abs(np.sin(2*np.pi*2.6*u)))*np.minimum(1, np.minimum(u, (z-a)-u)*8), a, g))
    for i in V:
        if i not in ("stage", "class", "party") and not i.startswith("f_"): desir(V[i][0], .07, .5); desir(V[i][1]-.5, .07, .5)
        if i not in ("rap", "cards", "quiz", "class", "stage", "f_hand", "f_doctor"): alam(i)
    a = V["open"][0]; kil(a+.3, 988, .11, 12); [lompat(a+2.1+.5*j, .06, (-.3, .3)[j % 2]) for j in range(3)]; buih(kt("b2", "keep")); t = B["b3"]; sorak(t, .17); tepuk(t+1.6, 3.0, .09); [lompat(t+.3+.52*j, .06, (-.4, .4)[j % 2]) for j in range(10)]
    ya(kt("s0", "safe")-.2); t = kt("s1", "high")+.15; L.append((Y.tepuk(), t, .55)); kil(t+.05, 1319, .10, 10); kil(M("s2")+.6, 988, .08, 9); [lompat(B["s3"]+.1+.5*j, .07, (-.3, .3)[j % 2]) for j in range(7)]; kil(M("s3"), 1175, .09, 10)
    tak(kt("u0", "not")-.1); [L.append((Y.blok(), B["u1"]+.15+.26*j, .05, .4)) for j in range(5)]; buih(M("u3")); desir(M("u3")+.35, .07, .9); tepuk(T("u3")+.1, 1.2, .07)
    for j in range(1, 7): pop(M(f"a{j}")-.05, 392+50*j, .2); kil(T(f"a{j}")+.1, 988+60*j, .06, 6)
    langkah(B["a5"]+.3, B["a6"]-.15, .22, .11); [lompat(B["a6"]+.5+.5*j, .07, (-.3, .3)[j % 2]) for j in range(9)]; L.append((Y.hon(), M("a4")+.2, .05))
    # the rap: own music, locked to the same clock as the dance
    f = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../media/muzik/rap.mp3"); x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).astype(float); L.append((x, J["rap"], .80)); a = V["rap"][0]; sorak(a+.4, .15); tepuk(B["r9"]+1.0, 2.8, .12); sorak(B["r9"]+1.0, .15)
    a = V["cards"][0]; pop(kt("k0", "yes")-.2, 440, .2, -.5); pop(kt("k0", "no")-.2, 392, .2, .5)
    for q, n in (("k1", "k2"), ("k2", "k3")): pop(B[q]+.1, 349, .2); pensel(kt(q, "draw")-.3, B[n]-.5); kil(B[n]-.45, 1175, .08, 8)
    ya(M("k3")+.1); pop(B["k3"]+.3, 523, .2, -.3); tak(M("k4")+.1); pop(B["k4"]+.3, 392, .2, .3); kil(kt("k5", "raise"), 988, .08, 9)
    a = V["tell"][0]; [pop(a+.55+.35*j, 440+60*j, .2) for j in range(3)]; pop(B["t1"]+.15, 440, .2); pop(B["t2"]+.1, 494, .2); langkah(B["t2"]+.1, B["t3"]-.1, .16, .13, .5, -.5); pop(B["t3"]+.1, 587, .2); [pop(B["t3"]+.35+.3*j, 440+70*j, .18, -.4+.4*j) for j in range(3)]; kil(kt("t5", "brave"), 1175, .09, 10)
    t = V["quiz"][0]; sorak(t+.3, .17); [lompat(t+.4+.52*j, .07, (-.4, .4)[j % 2]) for j in range(8)]; a = V["bye"][0]; sorak(a+.3, .15); tepuk(a+.5, 2.8, .09); buih(B["z2"]+.1); kil(M("z3"), 784, .07, 8); t = B["z4"]; [lompat(t+.2+.5*j, .06, (-.3, .3)[j % 2]) for j in range(5)]; kil(t+.2, 1319, .09, 10); t = B["z5"]; sorak(t+.1, .18); tepuk(t+1.0, 4.0, .10)
    return L
