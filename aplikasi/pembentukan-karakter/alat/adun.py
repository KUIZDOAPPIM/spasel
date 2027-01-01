"""Muzik ceria asal + kesan bunyi + suara, kemudian kod MP4.
python adun.py <video> <kerja> bunyi | kod <keluaran.mp4>   (FluidR3 GM, lesen MIT; kesan bunyi disintesis)"""
import json, subprocess, sys, os, mido, numpy as np, soundfile as sf
V, K, MOD = sys.argv[1:4]; J = json.load(open(f"{K}/m/{V}.json")); D = J["tempoh"]; BB = J["babak"]; SR = 48000; SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"; G = f"{K}/b_{V}"; n = round(D*SR)
TR, BPM, GAYA = dict(terima_kasih=(0, 108, 0), disiplin_masa=(2, 120, 1), kata_kata=(-3, 100, 2), diri_bersih=(5, 126, 3),
    inilah_saya=(-2, 112, 0), saya_boleh=(3, 124, 1), amanah=(0, 104, 2), suara_hati=(-4, 96, 2), betulkan=(0, 116, 1), kita_kongsi=(4, 110, 0), jimat_tenaga=(2, 122, 3),
    tubuhku=(0, 118, 3), deriaku=(5, 106, 0), bijak_ria=(2, 120, 1), saya_membesar=(-3, 104, 2), kita_berbeza=(4, 114, 0), keluargaku=(-2, 98, 2))[V]; B = 60/BPM; BAR = 4*B
AK = dict(C=(48, (60, 64, 67)), F=(53, (60, 65, 69)), G=(43, (59, 62, 67)), Am=(45, (60, 64, 69)), Dm=(50, (62, 65, 69)), Em=(52, (59, 64, 67)))
JL = [["C", "G", "Am", "F", "C", "F", "G", "C"], ["C", "F", "C", "G", "Am", "F", "G", "C"], ["F", "C", "Dm", "G", "Em", "Am", "G", "C"], ["C", "Am", "F", "G", "C", "Am", "Dm", "G"]][GAYA]
RT = [[(0, 1), (1, .5), (1.5, .5), (2, 1), (3, 1)], [(0, .5), (.5, .5), (1, 1), (2, .5), (2.5, .5), (3, 1)], [(0, 1.5), (1.5, .5), (2, 2)], [(0, .5), (.5, .5), (1, .5), (1.5, .5), (2, 1), (3, .5), (3.5, .5)]][GAYA]
def lufs(f): e = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; return float(e[e.rindex("I:")+2:].split()[0])
def muzik():
    r = np.random.default_rng(5+GAYA); E = []
    def m(t, c, k, v, d): E.append((max(0, t+float(r.normal(0, .003))), c, int(k+(0 if c == 9 else TR)), int(np.clip(v+r.normal(0, 4), 8, 118)), d))
    def jenis(t): return next((b["id"] for b in BB if t < b["z"]), "tutup")
    motif = {}
    for b in range(int(D/BAR)+1):
        t = b*BAR; j = jenis(t+.1); bs, ch = AK[JL[b % 8]]; penuh = j in ("buka", "ulang", "tutup"); sepi = j == "kuiz"
        for x, d in ((0, 1.4), (2, 1.4)): m(t+x*B, 1, bs-12 if bs > 47 else bs, 70, d*B*.8)
        for q, x in enumerate((0, 1, 1.5, 2.5, 3, 3.5)):                                     # ukulele (gitar nilon tinggi), pukulan
            for i, k in enumerate(ch if q % 2 == 0 else ch[::-1]): m(t+x*B+i*.011, 0, k+12 if GAYA != 2 else k+5-5, 52 if x in (0, 2.5) else 40, B*.45)
        if sepi: [m(t+i*B, 2, ch[i % 3]+12, 46, .15) for i in range(4)]; continue
        for i in range(8): m(t+i*B/2, 9, 70, 34 if i % 2 else 24, .05)
        m(t, 9, 36, 48, .1); m(t+2*B, 9, 36, 44, .1); [m(t+x*B, 9, 39 if penuh else 37, 36, .1) for x in (1, 3)]
        h = (b % 4, JL[b % 8])
        if h not in motif:
            sk = [60, 62, 64, 67, 69, 72]; o = []; p = int(r.integers(1, 5))
            for i, (x, d) in enumerate(RT):
                if x in (0, 2): p = min(range(6), key=lambda z: (min(abs(sk[z]-k) % 12 for k in ch), abs(z-p), z))
                else: p = int(np.clip(p+r.choice([-1, 1, 1, -1, 2]), 0, 5))
                o.append((x, sk[p], d))
            motif[h] = o
        for x, k, d in motif[h]:
            if penuh: m(t+x*B, 3, k+12, 62, d*B*.9); m(t+x*B, 4, k+12, 40, d*B*.8)
            elif b % 4 in (2, 3): m(t+x*B, 2, k+12, 44, d*B*.6)
    f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
    for c, p, vol, pan, rv in ((0, 24, 84, 52, 45), (1, 32, 88, 64, 20), (2, 12, 80, 84, 60), (3, [9, 11, 9, 13][GAYA], 74, 74, 70), (4, [78, 73, 73, 78][GAYA], 58, 46, 70), (9, 0, 70, 64, 30)):
        if c != 9: M.append((0, 0, mido.Message("program_change", channel=c, program=p)))
        M += [(0, 0, mido.Message("control_change", channel=c, control=a, value=v)) for a, v in ((7, vol), (10, pan), (91, rv))]
    for t, c, k, v, d in E: M += [(int(t*960), 2, mido.Message("note_on", channel=c, note=k, velocity=v)), (int((t+max(.05, d))*960), 1, mido.Message("note_off", channel=c, note=k, velocity=0))]
    M.sort(key=lambda x: x[:2]); p = 0
    for t, _, x in M: tr.append(x.copy(time=t-p)); p = t
    f.save(G+".mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.6", "-r", str(SR), "-F", G+"_mz.wav", SF2, G+".mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
# kesan bunyi
T = lambda d: np.arange(int(d*SR))/SR
def nada(f, d, h=((1, 1),), r=6): t = T(d); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-r*t*k**.5) for k, a in h)
def pop(f=420): t = T(.16); return np.sin(2*np.pi*np.cumsum(f*(1+2.2*t/.16))/SR)*np.exp(-26*t)*np.minimum(1, t*400)
LOC = ((1, 1), (2.0, .5), (2.76, .35), (5.4, .12))
def ding(f=1046): return nada(f, 1.1, LOC, 5)
def urut(F, s, d=.9): o = np.zeros(int((s*len(F)+d)*SR)); [o.__setitem__(slice(i0 := int(i*s*SR), i0+int(d*SR)), o[i0:i0+int(d*SR)]+nada(f, d, LOC, 6)) for i, f in enumerate(F)]; return o
def desir(d=.55, c=1200, sd=3): N = int(d*SR); x = np.fft.rfft(np.random.default_rng(sd).normal(size=N)); f = np.fft.rfftfreq(N, 1/SR); u = np.linspace(0, 1, N); y = np.fft.irfft(x*np.exp(-(np.log((f+1)/c)/.6)**2), N)*np.sin(np.pi*u)**2; return y/np.abs(y).max()
def tik(f=1900): return nada(f, .07, ((1, 1), (2.7, .5)), 70)
def loceng(): t = T(1.6); return sum(a*np.sin(2*np.pi*f*t) for f, a in ((1320, 1), (1980, .6), (3150, .4)))*(.55+.45*np.sign(np.sin(2*np.pi*14*t)))*np.minimum(1, (1.6-t)/.5)*np.minimum(1, t*80)/2
def kesan():
    o = np.zeros(n+4*SR)
    def s(t, x, g): i = max(0, round(t*SR)); o[i:i+len(x)] += x[:max(0, len(o)-i)]*g
    def cta(l):
        for q, f in zip(("laik", "syer", "sabs"), (420, 540, 660)):
            a = next(k[1] for k in l["kata"] if k[0].lower().startswith(q)); s(a-.1, pop(f), .15); s(a+(.5 if q == "sabs" else 0), tik(2100), .16)
        s(a+.56, ding(1568), .05)
    for q, b in enumerate(BB):
        a, L, I = b["a"], b["L"], b["id"]
        if q: s(a-.35, desir(), .11)
        for l in L:
            if l.get("besar"): s(l["a"]+.1, pop(), .17); s(l["a"]+.14, urut([1047, 1319, 1568], .06, .6), .035)
            if I[0] == "s" and l["w"] in ("kiki", "deta"): s(l["a"]-.28, pop(300), .14); s(l["a"]+.35, pop(620), .09)
        if I == "buka": s(L[2]["a"]-.1, urut([784, 988, 1175, 1568, 1976], .07), .06)
        if I == "kuiz":
            for i in (0, 1): s(L[0]["a"]+1.2+i*.5, pop(380+i*120), .17)
            for i in range(3): s(L[0]["z"]+.1+i*1.08, tik(1300), .2); s(L[0]["z"]+.64+i*1.08, tik(950), .11)
            s(L[1]["a"]-.12, urut([1047, 1319, 1568, 2093], .08), .075)
        if I == "ulang":
            for i in range(len(L)-1): s(a+.5+i*.2, pop(330+i*40), .08); s(L[i+1]["a"]-.1, pop(420+i*(110 if len(L) < 5 else 60)), .17); s(L[i+1]["a"]-.05, ding([1047, 1319, 1568, 1760, 2093][i]), .04)
        if I == "tutup": s(a+.5, pop(), .14); s(L[-1]["a"]-.05, urut([1047, 1319, 1568, 2093, 2637], .07), .06); cta(L[1]) if len(L) > 2 else 0
    b = {x["id"]: x for x in BB}; A = lambda i, j: b[i]["L"][j]["a"]
    if V == "terima_kasih": [s(A("s2", 0)+.45+i*.07, tik(2300-i*300), .22) for i in range(4)]; s(A("s4", 1)+3.0, pop(260), .08)
    if V == "disiplin_masa":
        for i in range(13): s(.5+i*.5, tik(1700 if i % 2 else 1300), .16)
        s(A("s2", 1)+3.9, loceng(), .05); s(A("s4", 0)+1.6, ding(880), .05)
    if V == "kata_kata": s(A("s2", 1)+1.8, desir(.35, 2400), .08); s(A("s2", 1)+1.95, urut([1319, 1760], .1, .6), .05); s(A("s2", 2)+.3, urut([1760, 1319], .1, .6), .05)
    if V == "diri_bersih":
        for i in range(7): s(A("s2", 0)+.1+i*.7, desir(.5, 3200, i), .05)
        s(A("s1", 0)+1.9, pop(500), .12); [s(A("s4", 1)+.9+i*.3, pop(240), .11) for i in range(4)]; [s(A("s3", 2)+.4+i*.39, desir(.35, 2600, i), .04) for i in range(5)]; s(A("s3", 2)+2.4, urut([1568, 2093], .08, .7), .04)
    for p, j, d, f, g in ADEGAN.get(V, ()): s(A(p, j)+d, f(), g)
    return o[:n]
titis = lambda f=900: pop(f)[:int(.09*SR)]
sapu = lambda c=2800: np.concatenate([desir(.3, c, i) for i in range(4)])
tepuk = lambda: np.concatenate([desir(.11, 1800, i)*(.7+.3*(i % 2)) for i in range(12)])
degup = lambda: np.concatenate([nada(62, .22, ((1, 1), (2, .4)), 16), nada(54, .48, ((1, 1), (2, .4)), 14)])
guruh = lambda: np.concatenate([tik(700-i*90) for i in range(6)])
ria = lambda: urut([1047, 1319, 1568], .07, .7)
TT = lambda p, j, d0, k, f, g, sela=.45: [(p, j, d0+i*sela, f, g) for i in range(k)]
ADEGAN = dict(
    inilah_saya=TT("buka", 1, .05, 4, lambda: pop(300), .1, .63)+TT("s2", 0, .6, 8, lambda: pop(230), .08, .52)+[("s2", 2, .1, ria, .06), ("s2", 2, .3, tepuk, .06), ("s1", 1, .1, ria, .04), ("s4", 2, .1, tepuk, .08)],
    saya_boleh=[("buka", 0, .05, lambda: pop(300), .13), ("buka", 1, 1.0, lambda: pop(330), .13), ("buka", 2, .1, ria, .07), ("s1", 2, .1, sapu, .04), ("s1", 2, 1.4, ria, .05), ("s2", 0, .8, sapu, .05), ("s2", 2, .3, sapu, .05), ("s2", 3, .1, ria, .05), ("s3", 0, -.2, guruh, .22), ("s3", 1, 1.7, lambda: tik(600), .2), ("s3", 1, 2.2, lambda: tik(650), .2), ("s3", 2, .1, lambda: tik(700), .2), ("s3", 2, 1.9, ria, .06), ("s4", 2, .1, tepuk, .08)],
    amanah=[("s1", 0, -.1, lambda: tik(2300), .15), ("s1", 0, .05, lambda: desir(.5, 2600), .08), ("s1", 3, .7, sapu, .05), ("s2", 0, 2.4, lambda: urut([2093, 2637], .06, .4), .04), ("s3", 0, .1, sapu, .05), ("s3", 1, 2.0, lambda: nada(2100, .4, LOC, 14), .07), ("s4", 1, .1, ria, .05)],
    suara_hati=TT("buka", 0, .0, 4, degup, .3, .9)+[("s1", 1, .1, lambda: desir(1.8, 500), .1), ("s1", 1, 2.0, ria, .06), ("s2", 0, .3, sapu, .04), ("s2", 1, .5, lambda: nada(2100, .4, LOC, 14), .05), ("s2", 2, .1, ria, .05), ("s4", 0, .2, tepuk, .07), ("s4", 1, .1, ria, .06)],
    betulkan=[("buka", 1, .6, lambda: nada(180, .35, ((1, 1), (3, .5), (5, .3)), 5), .07), ("s1", 1, .1, lambda: pop(420), .1), ("s1", 1, 1.9, lambda: pop(500), .1), ("s1", 1, 3.3, lambda: pop(580), .1), ("s3", 2, .1, ria, .05), ("s4", 2, .1, tepuk, .09)],
    kita_kongsi=TT("buka", 1, .6, 4, lambda: pop(420), .1, .2)+[("s1", 1, .6, lambda: pop(520), .1), ("s1", 2, .1, sapu, .04), ("s2", 2, .6, tepuk, .09), ("s3", 1, .1, ria, .05), ("s4", 0, .0, lambda: desir(3.5, 260), .05), ("s4", 1, .1, ria, .05)],
    jimat_tenaga=[("buka", 1, 1.9, lambda: tik(1200), .25), ("s1", 0, 2.3, lambda: tik(1200), .25), ("s1", 0, 3.5, lambda: tik(1100), .25), ("s2", 0, .0, lambda: desir(3.2, 3400), .05), ("s2", 1, 1.3, lambda: nada(700, .25, ((1, 1), (1.5, .4)), 14), .07), ("s3", 1, 2.2, lambda: nada(110, .3, ((1, 1), (2, .6)), 16), .2), ("s3", 1, 2.5, lambda: tik(500), .2)]+TT("s4", 0, .0, 9, titis, .09, .83)+[("s4", 2, 1.2+i*.625, titis, .07) for i in range(8)])
bip = lambda: np.concatenate([nada(1480, .11, ((1, 1), (3, .15)), 12), nada(1976, .2, ((1, 1), (3, .15)), 12)])
for q in ("tubuhku", "deriaku", "bijak_ria", "saya_membesar", "kita_berbeza", "keluargaku"): ADEGAN[q] = [("buka", 0, -.3, bip, .06)]
ADEGAN["tubuhku"] += TT("s3", 1, .0, 5, lambda: pop(480), .1, .62)+TT("s3", 3, 1.9, 4, lambda: pop(260), .1, .5)+[("s2", 1, .1, lambda: nada(95, .9, ((1, 1), (1.5, .6)), 3)*(1+np.sin(T(.9)*60))/2, .14), ("s4", 1, 2.9, tepuk, .09), ("s4", 2, .1, tepuk, .07)]
ADEGAN["deriaku"] += [("s1", 1, .0, ria, .05), ("s2", 1, -.1, loceng, .06), ("s2", 2, .2, lambda: degup(), .16), ("s2", 2, 1.0, lambda: degup(), .16), ("s3", 1, .1, ria, .04)]
ADEGAN["bijak_ria"] += [("s1", 1, .1, sapu, .05), ("s1", 2, .2, sapu, .05), ("s2", 0, .9, sapu, .05), ("s2", 0, 2.3, sapu, .05), ("s2", 1, .1, ria, .06)]
ADEGAN["saya_membesar"] += [("s1", 1, .1, lambda: pop(300), .1), ("s1", 2, .1, lambda: pop(380), .1), ("s2", 0, .1, lambda: pop(460), .1), ("s2", 1, .1, ria, .06), ("s3", 1, .1, ria, .06), ("s4", 2, .5, lambda: np.concatenate([tik(2600), desir(.16, 4200), tik(2400), desir(.16, 4200)]), .09), ("s4", 3, .2, tepuk, .09)]
ADEGAN["kita_berbeza"] += [("s1", 1, .1, ria, .05), ("s3", 0, -.1, lambda: desir(.1, 1800), .2), ("s4", 1, .2, tepuk, .08)]
ADEGAN["keluargaku"] += TT("s1", 1, .2, 3, lambda: pop(420), .1, .9)+[("s1", 3, .2, ria, .05), ("s2", 0, 2.2, ria, .04), ("s2", 1, 1.2, ria, .04), ("s3", 0, .6, lambda: desir(1.8, 3600), .05), ("s4", 2, .1, ria, .05)]
def bunyi():
    muzik(); s, r = sf.read(f"{K}/{V}.wav"); s = s if s.ndim == 1 else s.mean(1)
    if r != SR: s = np.interp(np.arange(int(len(s)*SR/r))*r/SR, np.arange(len(s)), s)
    v = np.zeros(n); v[:min(n, len(s))] = s[:n]; sf.write(G+"_s1.wav", v, SR); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", G+"_s1.wav", "-af", "highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140", "-ar", str(SR), G+"_s2.wav"], check=True)
    v, _ = sf.read(G+"_s2.wav"); v = np.resize(v, n)*10**((-16-lufs(G+"_s2.wav"))/20); mz, _ = sf.read(G+"_mz.wav"); mz = mz[:n]; mz = np.pad(mz, ((0, n-len(mz)), (0, 0)))*10**((-22-lufs(G+"_mz.wav"))/20); duk = np.ones(n)
    for b in BB:
        for l in b["L"]: duk[max(0, round((l["a"]-.2)*SR)):round((l["z"]+.2)*SR)] = .33
    h = SR//200; d = duk[::h].copy(); g = 1.; k = 1-np.exp(-.005/.18)
    for i in range(len(d)): g += (d[i]-g)*k; d[i] = g
    mix = mz*np.interp(np.arange(n), np.arange(len(d))*h, d)[:, None]+(v+kesan())[:, None]; f = round(1.2*SR); mix[-f:] *= (np.linspace(1, 0, f)**1.3)[:, None]
    w = G+"_mix.wav"; sf.write(w, mix, SR, subtype="FLOAT"); L = lufs(w); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w, "-af", f"volume={-14-L:.2f}dB,aresample=192000,alimiter=limit=0.80:level=0:attack=2:release=60,aresample=48000", "-c:a", "aac", "-b:a", "192k", G+".m4a"], check=True); print(V, "LUFS", lufs(G+".m4a"), "suara", lufs(G+"_s2.wav"), flush=True)
def kod():
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{K}/klip/{V}/senarai.txt", "-i", G+".m4a", "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "5000k", "-bufsize", "10000k", "-tune", "animation", "-g", "60", "-profile:v", "high", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "copy", "-movflags", "+faststart", sys.argv[4]], check=True); print("SIAP", sys.argv[4], round(os.path.getsize(sys.argv[4])/1e6, 1), "MB", flush=True)
dict(bunyi=bunyi, kod=kod)[MOD]()
