"""Muzik lo-fi asal + kesan bunyi lembut + suara, kemudian kod MP4.
python adun.py <kerja> bunyi | kod <keluaran.mp4>   (FluidR3 GM, lesen MIT; kesan bunyi disintesis)"""
import json, subprocess, sys, os, mido, numpy as np, soundfile as sf
K, MOD = sys.argv[1:3]; J = json.load(open(f"{K}/m/panel.json")); D = J["tempoh"]; BB = J["babak"]; SR = 48000; SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"; G = f"{K}/b_panel"; n = round(D*SR); B = 60/80; BAR = 4*B
def lufs(f): e = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; return float(e[e.rindex("I:")+2:].split()[0])
# Dmaj9 - Bm7 - Gmaj7 - A13 dan kitar jambatan
AK = [(38, (61, 64, 66, 69)), (35, (57, 62, 66, 69)), (43, (59, 62, 66, 69)), (33, (55, 61, 66, 71)), (42, (57, 61, 64, 69)), (35, (57, 62, 66, 73)), (40, (55, 59, 62, 66)), (33, (55, 61, 64, 71))]
def muzik():
    r = np.random.default_rng(13); E = []
    def m(t, c, k, v, d): E.append((max(0, t+float(r.normal(0, .007))), c, int(k), int(np.clip(v+r.normal(0, 4), 8, 110)), d))
    SK = [74, 76, 78, 81, 83, 86]; mot = {}
    for b in range(int(D/BAR)+1):
        t = b*BAR; j = next((q["id"] for q in BB if t+.1 < q["z"]), "tutup"); bs, ch = AK[b % 8]; lapang = j[0] == "k"; ceria = j in ("buka", "ringkas", "ingat", "tutup")
        m(t, 1, bs, 74, B*1.6); m(t+2.5*B, 1, bs, 62, B*.9); b % 2 and m(t+3.5*B, 1, bs+7, 50, B*.4)
        for i, k in enumerate(ch): m(t+i*.022, 0, k, 54, B*2.3); m(t+(2.5+i*.02)*B, 0, k, 42, B*1.2)
        for i in range(8): m(t+(i*.5+(.07 if i % 2 else 0))*B, 9, 42, 34 if i % 2 == 0 else 22, .05)
        if not lapang:
            m(t, 9, 36, 60, .1); m(t+2.5*B, 9, 36, 48, .1); [m(t+x*B, 9, 38, 40, .1) for x in (1, 3)]
        h = b % 8
        if h not in mot:
            p = int(r.integers(1, 4)); o = []
            for x, d in ([(0, 1.5), (1.5, .5), (2, 1.8)], [(.5, .5), (1, 1), (2.5, 1.2)])[h % 2]: p = int(np.clip(p+r.choice([-1, 1, 2, -2]), 0, 5)); o.append((x, min(SK, key=lambda z: (abs(z-SK[p])+2*min(abs((z-k) % 12) for k in ch))), d))
            mot[h] = o
        if ceria or b % 4 == 3:
            for x, k, d in mot[h]: m(t+x*B, 2, k, 50 if ceria else 38, d*B)
    f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
    for c, p, vol, pan, rv in ((0, 4, 92, 56, 55), (1, 33, 90, 64, 15), (2, 11, 72, 78, 80), (9, 40, 74, 64, 30)):
        M += [(0, 0, mido.Message("program_change", channel=c, program=p))]+[(0, 0, mido.Message("control_change", channel=c, control=a, value=v)) for a, v in ((7, vol), (10, pan), (91, rv), (93, 30 if c == 0 else 0))]
    for t, c, k, v, d in E: M += [(int(t*960), 2, mido.Message("note_on", channel=c, note=k, velocity=v)), (int((t+max(.05, d))*960), 1, mido.Message("note_off", channel=c, note=k, velocity=0))]
    M.sort(key=lambda x: x[:2]); p = 0
    for t, _, x in M: tr.append(x.copy(time=t-p)); p = t
    f.save(G+".mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.6", "-r", str(SR), "-F", G+"_mz0.wav", SF2, G+".mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", G+"_mz0.wav", "-af", "lowpass=f=5200,equalizer=f=2600:t=q:w=1:g=-3,vibrato=f=.6:d=.05", "-ar", str(SR), G+"_mz.wav"], check=True); os.remove(G+"_mz0.wav")
T = lambda d: np.arange(int(d*SR))/SR
def nada(f, d, h=((1, 1),), r=6): t = T(d); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-r*t*k**.5) for k, a in h)
def pop(f=420): t = T(.16); return np.sin(2*np.pi*np.cumsum(f*(1+2.2*t/.16))/SR)*np.exp(-26*t)*np.minimum(1, t*400)
LOC = ((1, 1), (2.0, .4), (3.0, .12))
def urut(F, s, d=.9): o = np.zeros(int((s*len(F)+d)*SR)); [o.__setitem__(slice(i0 := int(i*s*SR), i0+int(d*SR)), o[i0:i0+int(d*SR)]+nada(f, d, LOC, 6)) for i, f in enumerate(F)]; return o
def desir(d=.55, c=1200, sd=3): N = int(d*SR); x = np.fft.rfft(np.random.default_rng(sd).normal(size=N)); f = np.fft.rfftfreq(N, 1/SR); u = np.linspace(0, 1, N); y = np.fft.irfft(x*np.exp(-(np.log((f+1)/c)/.6)**2), N)*np.sin(np.pi*u)**2; return y/np.abs(y).max()
def tik(f=1900): return nada(f, .07, ((1, 1), (2.7, .5)), 70)
def kesan():
    o = np.zeros(n+4*SR)
    def s(t, x, g): i = max(0, round(t*SR)); o[i:i+len(x)] += x[:max(0, len(o)-i)]*g
    for q, b in enumerate(BB):
        a, L, I = b["a"], b["L"], b["id"]
        if q: s(a-.25, desir(.6, 2600), .09)
        if I == "buka": [s(t, pop(f), .12) for t, f in ((.2, 300), (L[0]["a"]+2.1, 420))]; [s(L[1]["a"]-.2+i*.13, pop(360+i*40), .1) for i in range(8)]; [s(L[3]["a"]+.35+i*.14, pop(360+i*40), .09) for i in range(8)]; s(L[2]["a"]-.2, desir(.5, 3200), .08)
        if I[0] == "s":
            for i, l in enumerate(L[1:-1]): s(l["a"]-.2, pop(360+i*90), .13); s(l["z"], tik(1500), .1)
            s(L[-1]["a"]-.05, urut([1175, 1480, 1760], .07, .9), .035)
        if I == "ringkas": [s(l["a"]-.2, pop(330+i*35), .12) for i, l in enumerate(L[1:])]
        if I == "ingat": [s(k[1]-.05, pop(330+i*45), .1) for i, k in enumerate(L[1]["kata"][:8])]
        if I[0] == "k":
            for i in range(3): s(L[0]["a"]+.3+i*.2, pop(340+i*80), .1); s(L[0]["z"]+.25+i*1.15, tik(1300), .16); s(L[0]["z"]+.82+i*1.15, tik(950), .08)
            s(L[1]["a"]-.15, urut([1175, 1480, 1760, 2349], .08), .055)
        if I == "tutup": s(L[1]["a"]-.2, urut([1175, 1480, 1760, 2349, 2960], .08, 1.2), .045)
    return o[:n]
def bunyi():
    muzik(); v, _ = sf.read(f"{K}/panel.wav"); v = np.pad(v[:n], (0, max(0, n-len(v)))); sf.write(G+"_s1.wav", v, SR); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", G+"_s1.wav", "-af", "highpass=f=80,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140", "-ar", str(SR), G+"_s2.wav"], check=True)
    v, _ = sf.read(G+"_s2.wav"); v = np.resize(v, n)*10**((-16-lufs(G+"_s2.wav"))/20); mz, _ = sf.read(G+"_mz.wav"); mz = mz[:n]; mz = np.pad(mz, ((0, n-len(mz)), (0, 0)))*10**((-23-lufs(G+"_mz.wav"))/20); duk = np.ones(n)
    for b in BB:
        for l in b["L"]: duk[max(0, round((l["a"]-.2)*SR)):round((l["z"]+.3)*SR)] = .36
    h = SR//200; d = duk[::h].copy(); g = 1.; k = 1-np.exp(-.005/.3)
    for i in range(len(d)): g += (d[i]-g)*k; d[i] = g
    mix = mz*np.interp(np.arange(n), np.arange(len(d))*h, d)[:, None]+(v+kesan())[:, None]; f = round(1.6*SR); mix[-f:] *= (np.linspace(1, 0, f)**1.3)[:, None]
    w = G+"_mix.wav"; sf.write(w, mix, SR, subtype="FLOAT"); L = lufs(w); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w, "-af", f"volume={-14-L:.2f}dB,aresample=192000,alimiter=limit=0.80:level=0:attack=2:release=60,aresample=48000", "-c:a", "aac", "-b:a", "192k", G+".m4a"], check=True); print("LUFS", lufs(G+".m4a"), flush=True); [os.remove(G+x) for x in ("_s1.wav", "_s2.wav", "_mz.wav", "_mix.wav")]
def sarikata(o):
    jam = lambda t: f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"; L = [l for b in BB for l in b["L"]]
    open(o, "w").write("\n".join(f"{i}\n{jam(l['a'])} --> {jam(l['z']+.2)}\n{l['teks']}\n" for i, l in enumerate(L, 1)))
def kod():
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{K}/klip/panel/senarai.txt", "-i", G+".m4a", "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-maxrate", "2600k", "-bufsize", "8000k", "-tune", "animation", "-g", "60", "-profile:v", "high", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "copy", "-movflags", "+faststart", sys.argv[3]], check=True); sarikata(os.path.join(os.path.dirname(sys.argv[3]), "sarikata_ms.srt")); print("SIAP", round(os.path.getsize(sys.argv[3])/1e6, 1), "MB", flush=True)
dict(bunyi=bunyi, kod=kod)[MOD]()
