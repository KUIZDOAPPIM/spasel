"""Muzik latar gelung (asal, instrumental) + kesan bunyi aplikasi. python 3_muzik.py KERJA SOUNDFONT.sf2 APLIKASI [ceria|kembara|cuaca|makanan]
-> APLIKASI/media/muzik/{cerita,kuiz}.mp3, APLIKASI/media/kesan/*.mp3 (FluidR3 GM, lesen MIT)"""
import subprocess, sys, os, mido, numpy as np, soundfile as sf
import bunyi as Y
K, SF, APP, GAYA = sys.argv[1:5]; os.makedirs(f"{APP}/media/muzik", exist_ok=True); os.makedirs(f"{APP}/media/kesan", exist_ok=True)
N = {n: i for i, n in enumerate("C C# D Eb E F F# G Ab A Bb B".split())}; nt = lambda s: 12*(int(s[-1])+1)+N[s[:-1]]
CH = dict(gitar=(0, 24), marimba=(1, 12), seruling=(2, 73), loceng=(3, 9), bes=(4, 32), gesek=(5, 48), siul=(6, 78), pizi=(7, 45), selesta=(8, 8), ukulele=(10, 24), akordion=(11, 21))
VOL = dict(gitar=74, marimba=78, seruling=62, loceng=54, bes=84, gesek=50, siul=48, pizi=72, selesta=70, ukulele=62, akordion=46); PAN = dict(gitar=44, ukulele=88, marimba=76, seruling=58, loceng=92, pizi=36, siul=62, selesta=80, akordion=52)
KORD = {"C": ("C2", "C4 E4 G4"), "Am": ("A1", "C4 E4 A4"), "F": ("F2", "C4 F4 A4"), "G": ("G1", "B3 D4 G4"), "Dm": ("D2", "D4 F4 A4"), "Em": ("E2", "B3 E4 G4")}
# lagu: jalan kord, dua tema (nada:ketukan)
L = dict(ceria=(["C", "Am", "F", "G", "C", "Em", "F", "G"], ["G5:.5 E5:.5 G5:.5 A5:.5 G5:1 E5:1", "A5:.5 G5:.5 E5:.5 C5:.5 E5:2", "F5:.5 F5:.5 A5:.5 F5:.5 C5:1 F5:1", "E5:.5 D5:.5 B4:.5 D5:.5 G5:2", "G5:.5 E5:.5 G5:.5 A5:.5 C6:1 G5:1", "B5:.5 G5:.5 E5:.5 G5:.5 B4:2", "A5:.5 G5:.5 F5:.5 E5:.5 D5:1 A4:1", "B4:.5 D5:.5 G5:1 C5:2"],
             ["C5:1 E5:1 G5:1.5 E5:.5", "E5:1 C5:1 A4:2", "A4:1 C5:1 F5:1.5 E5:.5", "D5:1 B4:1 G4:2", "C5:1 E5:1 G5:1.5 A5:.5", "G5:1 E5:1 B4:2", "A4:.5 C5:.5 F5:1 E5:1 D5:1", "D5:1 B4:1 C5:2"], .5),
  kembara=(["C", "F", "G", "C", "Am", "Dm", "G", "C"], ["E5:1 G5:.5 E5:.5 C5:1 G4:1", "A4:.5 C5:.5 F5:1 A5:1.5 G5:.5", "F5:.5 E5:.5 D5:1 B4:1 D5:1", "E5:1.5 D5:.5 C5:2", "A5:1 G5:.5 E5:.5 C5:1 E5:1", "F5:.5 E5:.5 D5:1 A4:1 D5:1", "G5:1 F5:.5 D5:.5 B4:1 D5:1", "C5:1 E5:1 C5:2"],
             ["G5:1.5 E5:.5 G5:1 C6:1", "A5:1.5 F5:.5 C5:2", "B4:1 D5:1 G5:1.5 F5:.5", "E5:1 G5:1 E5:2", "C6:1.5 A5:.5 E5:1 A5:1", "F5:1 A5:1 D5:2", "D5:.5 E5:.5 F5:1 G5:1 B5:1", "C6:1 G5:1 C5:2"], .52),
  makanan=(["C", "F", "C", "G", "Am", "F", "G", "C"], ["C5:.5 E5:.5 G5:.5 E5:.5 C6:1 G5:1", "A5:.5 F5:.5 A5:.5 C6:.5 A5:1 F5:1", "G5:.5 G5:.5 E5:.5 C5:.5 E5:1 G5:1", "D5:.5 E5:.5 D5:.5 B4:.5 G4:1 D5:1", "C6:.5 A5:.5 E5:.5 A5:.5 C6:1 A5:1", "F5:.5 A5:.5 C6:.5 A5:.5 F5:1 A5:1", "G5:.5 F5:.5 E5:.5 D5:.5 B4:1 G5:1", "E5:.5 G5:.5 C6:1 C5:2"],
             ["G4:.5 C5:.5 E5:1 G5:1 E5:1", "A5:1 G5:.5 F5:.5 C5:2", "E5:1 C5:.5 E5:.5 G5:2", "B4:.5 D5:.5 G5:1 D5:2", "E5:1 A5:1 C6:1.5 B5:.5", "A5:1 F5:.5 A5:.5 C5:2", "D5:1 G5:.5 F5:.5 D5:1 B4:1", "C5:1 G5:.5 E5:.5 C5:2"], .5),
  cuaca=(["C", "G", "Am", "Em", "F", "C", "Dm", "G"], ["E5:.5 G5:.5 C6:1 G5:.5 E5:.5 C5:1", "D5:.5 G5:.5 B5:1 G5:1 D5:1", "C5:.5 E5:.5 A5:1 E5:.5 C5:.5 A4:1", "B4:.5 E5:.5 G5:1 E5:2", "A5:.5 G5:.5 F5:.5 E5:.5 F5:1 A5:1", "G5:.5 F5:.5 E5:.5 D5:.5 E5:1 G5:1", "F5:.5 E5:.5 D5:.5 C5:.5 D5:1 F5:1", "G5:1 B5:.5 A5:.5 G5:2"],
             ["E5:1.5 D5:.5 C5:1 G4:1", "D5:1.5 C5:.5 B4:2", "C5:1.5 B4:.5 A4:1 E4:1", "G4:1 B4:1 E5:2", "F5:1.5 E5:.5 C5:1 A4:1", "E5:1 G5:1 E5:2", "F5:1 D5:1 A4:1 D5:1", "B4:1 D5:1 G5:2"], .5))[GAYA]
JLN, TA, TB, B = L; rng = np.random.default_rng(5)
def lagu(nama, bahagian, bar=8):   # dimainkan dua kali; pusingan kedua dipotong supaya gelung bersambung
    E = []; tot = len(bahagian)*bar*4*B
    def m(t, ch, n, v, d): E.append((max(0, t+float(rng.normal(0, .003))), 9 if ch == "dram" else CH[ch][0], nt(n) if isinstance(n, str) else n, int(np.clip(v+rng.normal(0, 4), 8, 120)), d))
    for P in (0, tot):
        for q, (alat, tema, dram, petik, kk) in enumerate(bahagian):
            for b in range(bar):
                t = P+(q*bar+b)*4*B; r, tr = KORD[JLN[b]]; tr = [nt(x) for x in tr.split()]; r = nt(r)
                if petik == "gitar": [m(t+j*B/2, "gitar", x, (62 if j % 4 == 0 else 48)*kk, .9) for j, x in enumerate([tr[0], tr[1], tr[2], tr[1], tr[0]+12, tr[2], tr[1], tr[2]])]
                if petik == "pizi": [m(t+j*B/2, "pizi", x, 58*kk, .25) for j, x in enumerate([tr[0], tr[2], tr[1], tr[2], tr[0], tr[2], tr[1], tr[2]])]
                if petik == "pizi": [m(t+j*B, "marimba", x+12, 52*kk, .3) for j, x in ((0, tr[0]), (1.5, tr[1]), (3, tr[2]))]
                if dram > 1 or GAYA != "kembara": [m(t+j*B+z*.012, "ukulele", x+12, 54*kk, .2) for j in (1, 3) for z, x in enumerate(tr)]
                [m(t+j*B, "bes", r+12+o, v*kk, d) for j, o, v, d in ((0, 0, 76, .8), (2, 7 if JLN[b] != "F" else 0, 64, .7))]; [m(t, "gesek", x, 42*kk, 4*B*.98) for x in tr]
                if GAYA == "kembara" and dram: [m(t+j*B, "akordion", x, 44*kk, .35) for j in (.5, 1.5, 2.5, 3.5) for x in tr]
                for j in range(8 if dram else 0): m(t+j*B/2, "dram", 70, (34 if j % 2 else 46)*kk, .1)
                if dram > 1: [m(t+j*B, "dram", 36, 56*kk, .1) for j in (0, 2)]; [m(t+j*B, "dram", 39, 32*kk, .1) for j in (1, 3)]
                if alat:
                    z = 0
                    for s in tema[b].split(): n, d = s.split(":"); d = float(d); m(t+z*B, alat, nt(n)+(12 if alat in ("siul", "loceng") else 0), 66*kk, d*B*.92); z += d
    f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
    for n, (c, p) in CH.items(): M += [(0, 0, mido.Message("program_change", channel=c, program=p))]+[(0, 0, mido.Message("control_change", channel=c, control=a, value=v)) for a, v in ((7, VOL[n]), (10, PAN.get(n, 64)), (91, 52))]
    for t, c, n, v, d in E: M += [(int(t*960), 2, mido.Message("note_on", channel=c, note=int(n), velocity=v)), (int((t+max(.05, d))*960), 1, mido.Message("note_off", channel=c, note=int(n), velocity=0))]
    M.sort(key=lambda x: x[:2]); p = 0
    for t, _, x in M: tr.append(x.copy(time=t-p)); p = t
    w = f"{K}/{nama}"; f.save(w+".mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.7", "-r", "48000", "-F", w+".wav", SF, w+".mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    x, fs = sf.read(w+".wav"); a = int(tot*fs); x = x[a:a*2]; sf.write(w+"_g.wav", x, fs); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w+"_g.wav", "-af", f"volume={-24-lufs(w+'_g.wav'):.2f}dB", "-c:a", "libmp3lame", "-b:a", "112k", f"{APP}/media/muzik/{nama}.mp3"], check=True); print(nama, round(len(x)/fs, 1), "s")
def lufs(f): e = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; return float(e[e.rindex("I:")+2:].split()[0])
lagu("cerita", [("seruling", TA, 2, "gitar", 1), ("marimba", TB, 1, "gitar", .9), ("siul", TA, 2, "gitar", .95), ("selesta", TB, 1, "gitar", .9)]); lagu("kuiz", [(None, TA, 1, "pizi", .95), ("pizi", TB, 2, "pizi", 1), (None, TA, 2, "pizi", 1), ("marimba", TA, 2, "pizi", .95)])
if os.environ.get("RANCAK"): lagu("rancak", [("marimba", TA, 2, "gitar", 1), ("seruling", TB, 2, "pizi", 1), ("selesta", TA, 2, "gitar", 1), ("siul", TB, 2, "pizi", 1)])   # muzik bergerak; pemain mempercepatnya
if GAYA == "cuaca": lagu("tari", [("marimba", TA, 2, "gitar", 1), ("seruling", TB, 2, "pizi", 1), ("siul", TA, 2, "pizi", 1), ("selesta", TA, 2, "gitar", 1)])   # muzik iringan untuk menari
def simpan(n, L, d, kuat=.7):
    x = Y.campur(int(d*Y.SR), L); x[-480:] *= np.linspace(1, 0, 480)[:, None]; x *= kuat/np.abs(x).max(); sf.write(f"{K}/k_{n}.wav", x, Y.SR); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{K}/k_{n}.wav", "-c:a", "libmp3lame", "-b:a", "112k", f"{APP}/media/kesan/{n}.mp3"], check=True)
simpan("klik", [(Y.klik(), 0, 1), (Y.pop(520, .09), .01, .8)], .16, .45); simpan("betul", Y.tahniah(0, .3)+Y.tepukan(.35, 2.1, .30), 2.8); simpan("salah", [(Y.salah(), 0, .6), (Y.boing(), .5, .35)], 1.0, .42)
simpan("tepuk", Y.tepukan(0, 3.6, .3)+Y.tahniah(.1, .2), 3.9, .75); simpan("bintang", [(Y.kilau(9, 1175), 0, 1)], 1.8, .5); simpan("pop", [(Y.pop(460), 0, 1)], .16, .5)
if GAYA == "cuaca":   # bunyi guruh pendek untuk aktiviti "berhenti apabila mendengar guruh"
    import numpy as _n; u = _n.arange(int(2.4*Y.SR))/Y.SR; R_ = _n.random.default_rng(5); b = lambda a, z: Y.bp(R_.normal(size=len(u)), a, z)
    simpan("guruh", [((b(40, 190)*3.2+b(190, 700)*1.4*_n.exp(-u*5)+b(60, 130)*1.5)*_n.exp(-u*1.6)*_n.minimum(1, u*60)*(1+.5*_n.sin(u*17)), 0, 1)], 2.4, .95)
