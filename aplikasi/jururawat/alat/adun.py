"""Muzik latar dokumentari (asal, instrumental) + adunan suara + pengekodan MP4.
python adun.py <v> <kerja> muzik|adun|kod [folder_klip] [keluaran.mp4]   (FluidR3 GM, lesen MIT)"""
import json, subprocess, sys, os, mido, numpy as np, soundfile as sf
V, K, MOD = sys.argv[1:4]; AP = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); J = json.load(open(f"{AP}/{V}/masa.json")); D = J["tempoh"]; SR = 48000; SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"
SUAI = dict(pesakit=(0, 84), luka=(-2, 88))[V]; TR, BPM = SUAI; B = 60/BPM; BAR = 4*B
# akord: (bes, suara tengah) dalam D major
A_ = [(38, (57, 62, 66)), (37, (57, 61, 64)), (35, (54, 59, 62)), (43, (55, 59, 62)), (38, (57, 62, 66)), (42, (57, 62, 66)), (40, (55, 59, 64)), (45, (57, 62, 64))]
B_ = [(43, (59, 62, 66)), (45, (57, 61, 64)), (42, (57, 62, 66)), (35, (54, 59, 62)), (43, (59, 62, 66)), (40, (55, 59, 64)), (45, (57, 62, 64)), (45, (57, 61, 64))]
MA = [[(0, 78, 1.5), (1.5, 76, .5), (2, 74, 2)], [(0, 73, 1), (1, 76, 2.5)], [(0, 74, 1.5), (1.5, 73, .5), (2, 71, 2)], [(1, 71, 1), (2, 74, 2)], [(0, 78, 1.5), (1.5, 81, .5), (2, 78, 2)], [(0, 74, 1), (1, 78, 2.5)], [(0, 76, 1.5), (1.5, 74, .5), (2, 71, 2)], [(0, 74, 1.5), (2, 76, 2)]]
def muzik():
    rng = np.random.default_rng(7); E = []; n = int(np.ceil(D/BAR))+1; BT = [a for a, _ in J["sk"].values()]
    def m(t, ch, k, v, d): E.append((max(0, t+float(rng.normal(0, .004))), ch, int(k+(TR if ch != 9 else 0)), int(np.clip(v+rng.normal(0, 3), 6, 118)), d))
    for b in range(n):
        t = b*BAR; s = sum(t >= x-.5 for x in BT)-1; q = (b//8) % 4; buka = t < J["ay"][next(iter(J["ay"]))]["a"]-.5; tutup = t > D-9; bs, ch = (A_ if q % 2 == 0 or buka or tutup else B_)[b % 8]; kuat = 1.15 if buka or tutup else .92; rap = (s % 3)
        [m(t, 1, x, 46*kuat, BAR*1.02) for x in ch]; m(t, 1, ch[0]-12, 40*kuat, BAR*1.02)          # gesek
        m(t, 2, bs, 62*kuat, B*2.6); m(t+2.5*B, 2, bs+(7 if bs < 42 else 0), 44*kuat, B*1.3)        # bes
        arp = [ch[0]-12, ch[1], ch[2], ch[1]+12, ch[2], ch[1], ch[2], ch[0]+12] if rap != 1 else [ch[0], ch[2], ch[1]+12, ch[2], ch[0]+12, ch[2], ch[1]+12, ch[2]]
        [m(t+j*B/2, 0, x, (54 if j % 4 == 0 else 40)*kuat, B*1.6) for j, x in enumerate(arp)]        # piano
        if rap == 2: [m(t+j*B/2, 3, ch[j % 3]+12, 36, .25) for j in range(8)]                          # pizzicato
        if q in (1, 3) and not tutup: [m(t+j*B, 9, 70, 26 if j % 1 else 34, .1) for j in np.arange(0, 4, .5)]; [m(t+j*B, 9, 36, 34, .1) for j in (0, 2)]; [m(t+j*B, 9, 37, 22, .1) for j in (1, 3)]
        if buka or tutup or q == 2: [m(t+x*B, 4, k, 50*kuat, d*B) for x, k, d in MA[b % 8]]           # selesta
    f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
    for c, p, vol, pan, rv in ((0, 0, 80, 56, 70), (1, 48, 62, 70, 90), (2, 32, 84, 64, 30), (3, 45, 60, 88, 70), (4, 8, 66, 42, 90), (9, 0, 62, 64, 50)):
        if c != 9: M.append((0, 0, mido.Message("program_change", channel=c, program=p)))
        M += [(0, 0, mido.Message("control_change", channel=c, control=a, value=v)) for a, v in ((7, vol), (10, pan), (91, rv))]
    for t, c, k, v, d in E: M += [(int(t*960), 2, mido.Message("note_on", channel=c, note=k, velocity=v)), (int((t+max(.05, d))*960), 1, mido.Message("note_off", channel=c, note=k, velocity=0))]
    M.sort(key=lambda x: x[:2]); p = 0
    for t, _, x in M: tr.append(x.copy(time=t-p)); p = t
    f.save(f"{K}/muzik.mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.6", "-r", str(SR), "-F", f"{K}/muzik.wav", SF2, f"{K}/muzik.mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); print("muzik", sf.info(f"{K}/muzik.wav").duration, lufs(f"{K}/muzik.wav"), "LUFS")
def lufs(f): e = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; return float(e[e.rindex("I:")+2:].split()[0])
def desir(d=.9):   # peralihan babak: desiran lembut
    n = int(d*SR); r = np.random.default_rng(3); x = np.fft.rfft(r.normal(size=(2, n))); f = np.fft.rfftfreq(n, 1/SR); u = np.linspace(0, 1, n); o = 0
    for c, a in ((350, .25), (900, .5), (2200, .8)): o = o+np.fft.irfft(x*np.exp(-(np.log((f+1)/c)/.55)**2), n)*np.exp(-((u-a*.6-.1)/.18)**2)
    return (o/np.abs(o).max()).T
def adun():
    n = round(D*SR); s, r = sf.read(f"{K}/suara.wav"); assert r == SR or True
    if r != SR: s = np.interp(np.arange(n)/SR, np.arange(len(s))/r, s if s.ndim == 1 else s.mean(1))
    s = s if s.ndim == 1 else s.mean(1); v = np.zeros(n); v[:min(n, len(s))] = s[:n]; sf.write(f"{K}/s1.wav", v, SR); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{K}/s1.wav", "-af", f"highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140,volume=1", "-ar", str(SR), f"{K}/s2.wav"], check=True)
    v, _ = sf.read(f"{K}/s2.wav"); v = np.resize(v, n)*10**((-16-lufs(f"{K}/s2.wav"))/20); mz, _ = sf.read(f"{K}/muzik.wav"); mz = mz[:n]; mz = np.pad(mz, ((0, n-len(mz)), (0, 0)))*10**((-23-lufs(f"{K}/muzik.wav"))/20)
    duk = np.ones(n)
    for a in J["ay"].values(): duk[max(0, round((a["a"]-.35)*SR)):round((a["z"]+.3)*SR)] = .36
    h = SR//200; d = duk[::h].copy(); g = 1.0; k = 1-np.exp(-.005/.28)
    for i in range(len(d)): g += (d[i]-g)*k; d[i] = g
    duk = np.interp(np.arange(n), np.arange(len(d))*h, d); mix = mz*(1.05*duk)[:, None]+v[:, None]; w = desir()
    for a, _ in list(J["sk"].values())[1:]: i = round((a-.45)*SR); e = min(n, i+len(w)); mix[i:e] += w[:e-i]*.035
    f = round(1.6*SR); mix[-f:] *= (np.linspace(1, 0, f)**1.3)[:, None]; f = round(.3*SR); mix[:f] *= np.linspace(0, 1, f)[:, None]; w = f"{K}/adun.wav"; sf.write(w, mix, SR, subtype="FLOAT"); L = lufs(w)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w, "-af", f"volume={-14-L:.2f}dB,aresample=192000,alimiter=limit=0.80:level=0:attack=2:release=60,aresample=48000", "-c:a", "aac", "-b:a", "192k", f"{K}/adun.m4a"], check=True); print("adun", L, "->", lufs(f"{K}/adun.m4a"), "suara", lufs(f"{K}/s2.wav"))
def kod():
    X = ["-f", "concat", "-safe", "0", "-i", f"{sys.argv[4]}/senarai.txt"]; kb = min(3200, int(93e6*8/1000/D)-200); C = ["-c:v", "libx264", "-preset", "medium", "-b:v", f"{kb}k", "-maxrate", f"{int(kb*2.2)}k", "-bufsize", f"{kb*4}k", "-g", "60", "-profile:v", "high", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-passlogfile", f"{K}/lulus"]
    subprocess.run(["ffmpeg", "-y", "-v", "error", *X, *C, "-pass", "1", "-an", "-f", "null", "-"], check=True); print("lulus 1", kb, flush=True); subprocess.run(["ffmpeg", "-y", "-v", "error", *X, "-i", f"{K}/adun.m4a", "-map", "0:v", "-map", "1:a", *C, "-pass", "2", "-c:a", "copy", "-movflags", "+faststart", sys.argv[5]], check=True); print("SIAP", os.path.getsize(sys.argv[5]))
dict(muzik=muzik, adun=adun, kod=kod)[MOD]()
