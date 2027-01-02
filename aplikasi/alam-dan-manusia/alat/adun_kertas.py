"""Muzik kalimba + ukulele asal, kesan bunyi kertas (disintesis) dan suara; kemudian kod MP4 dan sari kata.
python adun_kertas.py <kerja> bunyi | kod <keluaran.mp4>   (FluidR3 GM, lesen MIT)"""
import json, subprocess, sys, os, mido, numpy as np, soundfile as sf
K, MOD = sys.argv[1:3]; VID = os.environ.get("VID", "sayang"); J = json.load(open(f"{K}/m/{VID}.json")); D = J["tempoh"]; BB = J["babak"]; SR = 48000; G = f"{K}/b_{VID}"; n = round(D*SR); B = 60/100; BAR = 4*B
def lufs(f): e = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; return float(e[e.rindex("I:")+2:].split()[0])
AK = [(43, (59, 62, 67)), (40, (59, 64, 67)), (36, (60, 64, 67)), (38, (60, 62, 66)), (43, (59, 62, 67)), (47, (59, 62, 66)), (36, (60, 64, 67)), (38, (57, 62, 66))]  # G Em C D7 | G Bm C D
BENIH, PENUH, SEPI = 21, ("buka", "ulang", "tutup"), ("kuiz", "s5")
def muzik():
    r = np.random.default_rng(BENIH); E = []; SK = [67, 69, 71, 74, 76, 79, 81]; mot = {}
    def m(t, c, k, v, d): E.append((max(0, t+float(r.normal(0, .005))), c, int(k), int(np.clip(v+r.normal(0, 4), 8, 110)), d))
    for b in range(int(D/BAR)+1):
        t = b*BAR; j = next((q["id"] for q in BB if t+.1 < q["z"]), "tutup"); bs, ch = AK[b % 8]; penuh = j in PENUH; sepi = j in SEPI
        m(t, 1, bs, 66, B*1.5); m(t+2*B, 1, bs+(7 if b % 2 else 0), 56, B*1.2)
        for q, x in enumerate((0, 1, 1.5, 2.5, 3, 3.5)):
            for i, k in enumerate(ch if q % 2 == 0 else ch[::-1]): m(t+x*B+i*.012, 0, k+12, 46 if x in (0, 2.5) else 34, B*.45)
        if not sepi:
            for i in range(8): m(t+i*B/2, 9, 70, 28 if i % 2 else 18, .05)
            m(t, 9, 36, 40, .1); m(t+2*B, 9, 36, 34, .1); [m(t+x*B, 9, 37, 26, .1) for x in (1, 3)]
        h = b % 8
        if h not in mot:
            p = int(r.integers(1, 5)); o = []
            for x, d in ([(0, 1), (1, .5), (1.5, .5), (2, 2)], [(0, .5), (.5, .5), (1, 1), (2.5, .5), (3, 1)])[h % 2]: p = int(np.clip(p+r.choice([-1, 1, 1, -2, 2]), 0, 6)); o.append((x, min(SK, key=lambda z: abs(z-SK[p])+(2*min(abs((z-k) % 12) for k in ch) if x in (0, 2) else 0)), d))
            mot[h] = o
        if penuh or b % 4 in (2, 3):
            for x, k, d in mot[h]:
                m(t+x*B, 2, k, 62 if penuh else 42, d*B)
                if penuh: m(t+x*B, 3, k+12, 30, d*B)
    f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
    for c, p, vol, pan, rv in ((0, 24, 78, 50, 45), (1, 32, 88, 64, 20), (2, 108, 104, 76, 65), (3, 9, 60, 84, 75), (9, 0, 64, 64, 30)):
        M += [(0, 0, mido.Message("program_change", channel=c, program=p))]+[(0, 0, mido.Message("control_change", channel=c, control=a, value=v)) for a, v in ((7, vol), (10, pan), (91, rv))]
    for t, c, k, v, d in E: M += [(int(t*960), 2, mido.Message("note_on", channel=c, note=k, velocity=v)), (int((t+max(.05, d))*960), 1, mido.Message("note_off", channel=c, note=k, velocity=0))]
    M.sort(key=lambda x: x[:2]); p = 0
    for t, _, x in M: tr.append(x.copy(time=t-p)); p = t
    f.save(G+".mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.6", "-r", str(SR), "-F", G+"_mz.wav", "/usr/share/sounds/sf2/FluidR3_GM.sf2", G+".mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
T = lambda d: np.arange(int(d*SR))/SR
LOC = ((1, 1), (2.0, .4), (3.0, .12))
def nada(f, d, h=LOC, r=6): t = T(d); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-r*t*k**.5) for k, a in h)
def urut(F, s=.07, d=.9): o = np.zeros(int((s*len(F)+d)*SR)); [o.__setitem__(slice(i0 := int(i*s*SR), i0+int(d*SR)), o[i0:i0+int(d*SR)]+nada(f, d)) for i, f in enumerate(F)]; return o
def bising(d, c, lb, sd): N = int(d*SR); x = np.fft.rfft(np.random.default_rng(sd).normal(size=N)); f = np.fft.rfftfreq(N, 1/SR); y = np.fft.irfft(x*np.exp(-(np.log((f+1)/c)/lb)**2), N); return y/np.abs(y).max()
def kertas(d=.5, sd=1, c=3800):                                                                # desir kertas: gelombang lembut + gemersik halus
    r = np.random.default_rng(sd); N = int(d*SR); e = .25*np.sin(np.pi*np.linspace(0, 1, N))**1.5
    for _ in range(int(26*d)+3): i = int(r.uniform(.05, .85)*N); w = int(r.uniform(.004, .03)*SR); k = min(w*4, N-i); e[i:i+k] += r.uniform(.2, 1)*np.exp(-np.arange(k)/w)*np.minimum(1, np.arange(k)/60)
    return bising(d, c, .75, sd+50)*np.clip(e, 0, 1.2)
ketuk = lambda sd=1: np.concatenate([bising(.07, 1500, .8, sd)*np.exp(-np.arange(int(.07*SR))/(.012*SR)), np.zeros(400)])+nada(210, .07+400/SR, ((1, .8),), 45)[:int(.07*SR)+400]   # kad diletak
def kesan():
    o = np.zeros(n+4*SR); A = {b["id"]: b for b in BB}; a = lambda i, j: A[i]["L"][j]["a"]; w = lambda i, j, p, m=0: [k[1] for k in A[i]["L"][j]["kata"] if k[0].lower().startswith(p)][m]
    def s(t, x, g): i = max(0, round(t*SR)); o[i:i+len(x)] += x[:max(0, len(o)-i)]*g
    for q, b in enumerate(BB):
        if q: s(b["a"]-.62, kertas(.7, q, 3000), .2); s(b["a"]+.02, kertas(.6, q+20, 3600), .15)
        if b["id"][0] == "s": s(b["a"]+.38, ketuk(q), .2)
    bip = np.concatenate([nada(1480, .11, ((1, 1), (3, .15)), 12), nada(1976, .2, ((1, 1), (3, .15)), 12)]); s(.28, bip, .06); s(.1, kertas(.5, 9), .12); s(.25, kertas(.4, 8), .1)
    for i, p in enumerate(("rumah", "pokok", "keluarga")): s(w("buka", 1, p)-.25, kertas(.55, i+30), .2); s(w("buka", 1, p)+.1, ketuk(i), .2)
    [s(a("buka", 2)-.15+i*.1, ketuk(i), .1) for i in range(7)]; s(a("buka", 2)+.6, urut([784, 988, 1175, 1568]), .05)
    [s(w("s1", 0, p)-.15, ketuk(i), .22) for i, p in enumerate(("ibu", "bapa", "nenek", "datuk"))]; s(w("s1", 1, "album")-.65, kertas(.5, 41), .18); s(a("s1", 2)-.55, kertas(.7, 42, 2600), .24)
    for j in (2, 3, 4, 5): j > 2 and s(a("s1", j)-.5, kertas(.35, 43+j), .2); s(w("s1", j, "seperti")-.05, urut([1175, 1568]), .05)
    [s(w("s1", 6, p)-.2, ketuk(i), .24) for i, p in enumerate(("rupa", "suara", "kita"))]
    s(w("s2", 1, "gambar")-.1, kertas(.3, 51), .16); s(a("s2", 2)+.3, kertas(.35, 52), .16); s(a("s2", 3)+.2, kertas(.35, 53), .16); [s(a("s2", 3)+1.9+i*.22, nada(f, .5), .035) for i, f in enumerate((784, 988, 1175, 988))]; s(w("s2", 4, "dengar")-.2, ketuk(5), .2)
    for j in (1, 3): s(a("s3", j)-.15, ketuk(j), .2); s(a("s3", j)+.5, urut([988, 1175, 1568], .09), .04)
    for i in range(int((A["s3"]["z"]-a("s3", 2)-4)/1.96)+1): t = a("s3", 3)-1+i*1.96; t < A["s3"]["z"]-1 and s(t, kertas(.6, 60+i, 4400), .07)                # sapu daun
    [s(a("s4", j)-d, kertas(.8, 70+j, 2600), .2) for j, d in ((1, .9), (3, .95), (6, .95))]; s(a("s4", 0)-.6, np.concatenate([ketuk(i)*.8 for i in range(18)]), .1)
    [s(a("s4", j)+.1, ketuk(j), .24) for j in (1, 5, 7)]; [s(a("s4", 2)+.5+i*.26, nada(700+i*90, .25, ((1, 1),), 14), .05) for i in range(5)]; s(a("s4", 4)-.1, urut([1175, 1480, 1760]), .045); s(a("s4", 6)+.1, urut([784, 988, 1175], .12, 1.2), .045)
    z = A["s5"]["L"][0]["z"]; s(a("s5", 0)+.2, kertas(.4, 81), .16); [s(z+.35+i*.92, nada([784, 880, 988, 1175, 1318][i], .8), .05) for i in range(5)]; [s(w("s5", 1, p)-.25, ketuk(i), .24) for i, p in enumerate(("salam", "kemas", "dengar"))]
    t = w("kuiz", 0, "patut"); [s(t+i*.35-.2, ketuk(i), .24) for i in (0, 1)]; z = A["kuiz"]["L"][0]["z"]; [s(z+.3+i*1.1, nada([784, 880, 988][i], .6), .06) for i in range(3)]; s(a("kuiz", 1)-.15, urut([1175, 1480, 1760, 2349]), .06); s(a("kuiz", 1)-.1, kertas(.5, 88), .14)
    s(A["ulang"]["a"]+.1, kertas(.8, 90, 2600), .16); [(s(a("ulang", j)-.15, ketuk(j), .2), s(a("ulang", j)-.1, nada([784, 880, 988, 1175, 1318][j-1], .9), .05)) for j in range(1, 6)]
    s(w("tutup", 0, "kad")-.35, kertas(.8, 95, 2800), .24); s(w("tutup", 0, "kad")+.35, urut([1175, 1480, 1760]), .05); s(a("tutup", 1)-.5, kertas(.6, 96), .16)
    for i, p in enumerate(("laik", "syer", "sabs")): s(w("tutup", 1, p)-.05, ketuk(i), .24); s(w("tutup", 1, p), nada([784, 988, 1175][i], .5), .045)
    s(a("tutup", 2)-.1, urut([784, 988, 1175, 1568, 1976], .08, 1.3), .05); return o[:n]
def bunyi():
    muzik(); v, _ = sf.read(f"{K}/{VID}.wav"); v = np.pad(v[:n], (0, max(0, n-len(v)))); sf.write(G+"_s1.wav", v, SR); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", G+"_s1.wav", "-af", "highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140", "-ar", str(SR), G+"_s2.wav"], check=True)
    v, _ = sf.read(G+"_s2.wav"); v = np.resize(v, n)*10**((-16-lufs(G+"_s2.wav"))/20); mz, _ = sf.read(G+"_mz.wav"); mz = mz[:n]; mz = np.pad(mz, ((0, n-len(mz)), (0, 0)))*10**((-22-lufs(G+"_mz.wav"))/20); duk = np.ones(n)
    for b in BB:
        for l in b["L"]: duk[max(0, round((l["a"]-.2)*SR)):round((l["z"]+.25)*SR)] = .34
    h = SR//200; d = duk[::h].copy(); g = 1.; k = 1-np.exp(-.005/.2)
    for i in range(len(d)): g += (d[i]-g)*k; d[i] = g
    mix = mz*np.interp(np.arange(n), np.arange(len(d))*h, d)[:, None]+(v+kesan())[:, None]; f = round(1.3*SR); mix[-f:] *= (np.linspace(1, 0, f)**1.3)[:, None]
    w = G+"_mix.wav"; sf.write(w, mix, SR, subtype="FLOAT"); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w, "-af", f"volume={-14-lufs(w):.2f}dB,aresample=192000,alimiter=limit=0.80:level=0:attack=2:release=60,aresample=48000", "-c:a", "aac", "-b:a", "192k", G+".m4a"], check=True); print("LUFS", lufs(G+".m4a"), flush=True); [os.remove(G+x) for x in ("_s1.wav", "_s2.wav", "_mz.wav", "_mix.wav")]
def kod():
    kb = int(min(4000, 92e6*8/D/1000-200)); A = ["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{K}/klip/{VID}/senarai.txt"]; V = ["-c:v", "libx264", "-preset", "medium", "-b:v", f"{kb}k", "-maxrate", f"{kb*2}k", "-bufsize", f"{kb*4}k", "-g", "90", "-profile:v", "high", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-passlogfile", G+"_2p"]
    subprocess.run([*A, *V, "-pass", "1", "-an", "-f", "null", "-"], check=True)  # dua laluan supaya fail kekal bawah 100 MB
    subprocess.run([*A, "-i", G+".m4a", "-map", "0:v", "-map", "1:a", *V, "-pass", "2", "-c:a", "copy", "-movflags", "+faststart", sys.argv[3]], check=True); print("SIAP", round(os.path.getsize(sys.argv[3])/1e6, 1), "MB", flush=True)
if __name__ == "__main__": dict(bunyi=bunyi, kod=kod)[MOD]()
