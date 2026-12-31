"""Animal Talk!: place every spoken word of the chant on the beat (100 beats per minute) and render the original backing music.
python irama.py WORK APP SOUNDFONT.sf2 (after gabung.py, before 2_jadual.py) -> WORK/so1..so8.wav, WORK/kata.json, WORK/lagu.wav"""
import asyncio, json, os, subprocess, sys, mido, numpy as np, edge_tts, soundfile as sf
from importlib.util import spec_from_file_location as sf_, module_from_spec as mo
K, APP, SF = sys.argv[1:4]; p = sf_("naskhah", f"{APP}/sumber/naskhah.py"); N = mo(p); p.loader.exec_module(N); PX = os.environ.get("HTTPS_PROXY"); SR = 48000; B = N.BAR/4; J = json.load(open(f"{K}/kata.json")); os.makedirs(f"{K}/irama", exist_ok=True)
# [first beat, beats available] of every word
BT = {**{f"so{i}": [(0, 1), (1, 1), (2, .5), (2.5, .5), (3, .95)] for i in range(1, 7)}, "so7": [(0, 1), (1, .9), (2, 1.8)], "so8": [(0, .95), (1, .75), (1.75, 1.9)]}
async def tts(i, t, w):
    f = f"{K}/irama/{i}_{w}"; a, r, q, _ = N.SUARA[w]
    if os.path.exists(f+".json"): return
    for c in range(8):
        try:
            async with asyncio.timeout(25):
                b, kt = b"", []
                async for m in edge_tts.Communicate(t, a, rate=f"{r+8:+d}%", pitch=f"{q:+d}Hz", proxy=PX, boundary="WordBoundary").stream():
                    if m["type"] == "audio": b += m["data"]
                    elif m["type"] == "WordBoundary": kt.append([m["text"], m["offset"]/1e7, m["duration"]/1e7])
            assert b and kt; open(f+".mp3", "wb").write(b); json.dump(kt, open(f+".json", "w")); return
        except Exception as e: err = e; await asyncio.sleep(1.5*(c+1))
    raise err
async def main():
    for i, t in N.SONG: await asyncio.gather(*[tts(i, t, w) for w in ("max", "lily", "cater")])
asyncio.run(main())
def ff(x, af): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f64le", "-ar", "48000", "-ac", "1", "-i", "-", "-af", af, "-f", "f64le", "-ac", "1", "-"], input=x.tobytes(), capture_output=True, check=True).stdout, np.float64).copy()
rms = lambda x: x*.1/np.sqrt((x**2).mean())
for i, t in N.SONG:
    n = int((N.BAR+.35)*SR); y = np.zeros(n); W = t.replace("!", "").split()
    for w, gn in (("max", 1), ("lily", 1.05), ("cater", .85)):
        k = N.SUARA[w][3]; x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{K}/irama/{i}_{w}.mp3", "-af", f"asetrate={round(24000*k)},aresample=48000", "-f", "f64le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float64).copy(); kt = json.load(open(f"{K}/irama/{i}_{w}.json")); assert len(kt) == len(BT[i]), (i, w, kt); z = np.zeros(n); th = .02*np.abs(x).max()
        for (q, s, d), (b, m) in zip(kt, BT[i]):
            a = int((s/k-.02)*SR); e = int(((s+d)/k+.03)*SR); c = x[max(0, a):e]; o = np.abs(c) > th; a0, e0 = np.argmax(o), len(c)-np.argmax(o[::-1]); c = c[max(0, a0-120):e0+240]; L = m*B*SR; r = float(np.clip(len(c)/L, .80 if m >= .9 else .92, 1.75)) if len(c) > L or len(c) < .8*L else 1
            c = ff(c, f"atempo={r:.4f}") if abs(r-1) > .01 else c; f = min(500, len(c)//5); c[:f//2] *= np.linspace(0, 1, f//2); c[-f:] *= np.linspace(1, 0, f); at = int(b*B*SR); c = c[:n-at]; z[at:at+len(c)] += c/np.sqrt((c**2).mean())*.1*(.8 if q.lower() in ("the", "says", "are") else 1)
        y += rms(z)*gn
    o = np.abs(y) > .01*np.abs(y).max(); y = y[:len(y)-np.argmax(o[::-1])+400]; y = rms(y)*1.05; y *= min(1, .95/np.abs(y).max()); y[-600:] *= np.linspace(1, 0, 600); sf.write(f"{K}/{i}.wav", y.astype(np.float32), SR)
    J[i] = dict(w="bersama", teks=t, tempoh=len(y)/SR, kata=[[q, b*B, m*B] for q, (b, m) in zip(W, BT[i])]); print(i, round(len(y)/SR, 2))
json.dump(J, open(f"{K}/kata.json", "w"), ensure_ascii=False, indent=0)
# ---------- backing music: 2 bars in, 8 lines of 2 bars, 2 bars out ----------
NN = {n: i for i, n in enumerate("C C# D Eb E F F# G Ab A Bb B".split())}; nt = lambda s: 12*(int(s[-1])+1)+NN[s[:-1]]; CH = dict(uke=(0, 24, 80, 40), bes=(1, 32, 96, 64), marimba=(2, 12, 88, 82), glock=(3, 9, 62, 96), klar=(4, 71, 60, 52), akor=(5, 21, 48, 58))
KD = dict(C=("C2", "C4 E4 G4"), F=("F2", "C4 F4 A4"), G=("G2", "B3 D4 G4"), Am=("A2", "C4 E4 A4"), D7=("D2", "C4 D4 F#4"))
JL = "C G | C C F F G G C C F F G G F G C G | C C".replace("|", "").split(); JL = JL[:2]+["C", "G", "F", "C", "G", "C", "C", "F", "F", "C", "G", "C", "F", "G", "G", "C"]+["C", "C"]
JAWAB = {2: "G4:1 G4:1 E4:1 G4:1", 3: "D5:.5 B4:.5 D5:.5 B4:.5 G4:1 z:1"}   # sung tune (bar 1) and answer (bar 2)
TUNE = ["E5:1 E5:1 G5:.5 E5:.5 C5:1", "F5:1 F5:1 A5:.5 F5:.5 C5:1", "G5:1 G5:1 E5:.5 C5:.5 E5:1", "D5:1 D5:1 F5:.5 D5:.5 B4:1"]; ANS = ["z:.5 G5:.5 B5:.5 G5:.5 D5:1 z:1", "z:.5 G5:.5 E5:.5 G5:.5 C6:1 z:1", "z:.5 E5:.5 G5:.5 E5:.5 C5:1 z:1", "z:.5 G5:.5 B5:.5 D6:.5 C6:1 z:1"]
R = np.random.default_rng(3); E = []
def m(b, ch, n, v, d): E.append((max(0, b*B+float(R.normal(0, .002))), 9 if ch == "dr" else CH[ch][0], nt(n) if isinstance(n, str) else n, int(np.clip(v+R.normal(0, 4), 8, 122)), d*B))
def tune(b, ch, s, v, up=0):
    for q in s.split():
        n, d = q.split(":"); d = float(d)
        if n != "z": m(b, ch, nt(n)+up, v, d*.9)
        b += d
for k, c in enumerate(JL):
    b = 4*k; r, tr = KD[c]; tr = [nt(x) for x in tr.split()]; r = nt(r); s = (k-2)//2; bar2 = k%2 == 1; dalam = 2 <= k < 18; akhir = k == 19
    if akhir: [m(b, "uke", x, 86, 3) for x in tr]; m(b, "bes", r, 96, 3); m(b, "dr", 49, 70, 1); m(b, "dr", 36, 90, 1); m(b, "glock", "C6", 80, 2); m(b, "marimba", "C5", 90, 2); continue
    m(b, "bes", r, 92, .9); m(b+2, "bes", r+7 if c != "F" else r+7, 82, .9)
    for j in (1, 3): [m(b+j+z*.02, "uke", x, 74, .35) for z, x in enumerate(tr)]
    for j in (.5, 1.5, 2.5, 3.5): [m(b+j, "akor", x, 44, .3) for x in tr]
    for j in range(8): m(b+j/2, "dr", 70, 52 if j % 2 == 0 else 36, .1)
    m(b, "dr", 36, 84, .1); m(b+2, "dr", 36, 74, .1); m(b+1, "dr", 39, 56, .1); m(b+3, "dr", 39, 60, .1)
    if dalam and not bar2: tune(b, "marimba", TUNE[s % 4], 62)
    if dalam and bar2: tune(b, "glock", ANS[s % 4], 66); m(b+3.5, "dr", 76, 60, .1); m(b+3.75, "dr", 77, 56, .1)
    if not dalam: tune(b, "klar", ["E5:.5 G5:.5 C6:1 G5:1 E5:1", "D5:.5 G5:.5 B5:1 G5:.5 F5:.5 D5:1", "C5:.5 E5:.5 G5:.5 E5:.5 C6:1 G5:1"][min(k, 2)], 82); tune(b, "marimba", ["E4:.5 G4:.5 C5:1 G4:1 E4:1", "D4:.5 G4:.5 B4:1 G4:.5 F4:.5 D4:1", "C4:.5 E4:.5 G4:.5 E4:.5 C5:1 G4:1"][min(k, 2)], 66)
f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
for c, pr, v, pn in CH.values(): M += [(0, 0, mido.Message("program_change", channel=c, program=pr))]+[(0, 0, mido.Message("control_change", channel=c, control=a, value=q)) for a, q in ((7, v), (10, pn), (91, 46))]
for t, c, n, v, d in E: M += [(int(t*960), 2, mido.Message("note_on", channel=c, note=int(n), velocity=v)), (int((t+max(.05, d))*960), 1, mido.Message("note_off", channel=c, note=int(n), velocity=0))]
M.sort(key=lambda x: x[:2]); q = 0
for t, _, x in M: tr.append(x.copy(time=t-q)); q = t
f.save(f"{K}/lagu.mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.7", "-r", "48000", "-F", f"{K}/lagu.wav", SF, f"{K}/lagu.mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); print("lagu", round(sf.info(f"{K}/lagu.wav").duration, 1), "s")
