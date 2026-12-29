"""Muzik asal instrumental yang ceria dan lembut (C major, 120 bpm, tiada vokal). python 3_muzik.py KERJA SOUNDFONT.sf2 -> KERJA/muzik.wav (FluidR3 GM, lesen MIT)"""
import subprocess, sys, mido, numpy as np
K, SF = sys.argv[1:]; N = {n: i for i, n in enumerate("C C# D Eb E F F# G Ab A Bb B".split())}; nt = lambda s: 12*(int(s[-1])+1)+N[s[:-1]]
CH = dict(gitar=(0, 24), marimba=(1, 12), seruling=(2, 73), loceng=(3, 9), bes=(4, 32), gesek=(5, 48), siul=(6, 78), pizi=(7, 45), selesta=(8, 8), ukulele=(10, 24), harpa=(11, 46))
VOL = dict(gitar=74, marimba=78, seruling=66, loceng=58, bes=84, gesek=52, siul=50, pizi=70, selesta=70, ukulele=60, harpa=72); PAN = dict(gitar=44, ukulele=88, marimba=76, seruling=58, loceng=92, pizi=36, siul=62, selesta=80)
E = []; rng = np.random.default_rng(5); B = .5   # satu ketukan
def main(t, ch, n, v, d): E.append((max(0, t+float(rng.normal(0, .004))), 9 if ch == "dram" else CH[ch][0], nt(n) if isinstance(n, str) else n, int(np.clip(v+rng.normal(0, 4), 8, 120)), d))
KORD = {"C": ("C2", "C4 E4 G4"), "Am": ("A1", "C4 E4 A4"), "F": ("F2", "C4 F4 A4"), "G": ("G1", "B3 D4 G4"), "Dm": ("D2", "D4 F4 A4"), "Em": ("E2", "B3 E4 G4")}
JLN = ["C", "G", "Am", "F", "C", "Em", "F", "G"]
# lagu tema 8 bar (nada, ketukan)
TEMA = [[("G4", .5), ("C5", .5), ("E5", 1), ("D5", .5), ("C5", .5), ("E5", 1)], [("D5", .5), ("B4", .5), ("G4", 1), ("B4", .5), ("D5", .5), ("G5", 1)], [("E5", .5), ("C5", .5), ("A4", 1), ("C5", .5), ("E5", .5), ("D5", 1)], [("C5", 1), ("A4", .5), ("C5", .5), ("F5", 1), ("E5", .5), ("D5", .5)],
        [("G4", .5), ("C5", .5), ("E5", 1), ("G5", .5), ("E5", .5), ("C5", 1)], [("B4", .5), ("D5", .5), ("G5", 1), ("E5", 1), ("D5", 1)], [("A4", .5), ("C5", .5), ("F5", 1), ("E5", .5), ("D5", .5), ("C5", 1)], [("D5", 1), ("E5", .5), ("D5", .5), ("G5", 2)]]
def bahagian(a, bar0, n, tema=None, petik=True, bes=True, dram=0, pad=False, mar=False, vt=70, k=1.):
    for b in range(n):
        t = a+b*4*B; i = (bar0+b) % 8; r, tr = KORD[JLN[i]]; tr = [nt(x) for x in tr.split()]; r = nt(r)
        if petik:   # petikan gitar bergilir
            for j, x in enumerate([tr[0], tr[1], tr[2], tr[1], tr[0]+12, tr[2], tr[1], tr[2]]): main(t+j*B/2, "gitar", x, (62 if j % 4 == 0 else 48)*k, .9)
        if dram > 1:
            for j in (1, 3): [main(t+j*B+q*.012, "ukulele", x+12, 58*k, .22) for q, x in enumerate(tr)]
        if bes: [main(t+j*B, "bes", r+12+o, v*k, d) for j, o, v, d in ((0, 0, 76, .8), (2, 7 if JLN[i] != "F" else 0, 64, .7))+(((3.5, 0, 50, .2),) if dram > 1 else ())]
        if pad: [main(t, "gesek", x, 46*k, 4*B*.98) for x in tr]
        if mar: [main(t+j*B/2, "marimba", x+12, 50*k, .3) for j, x in ((0, tr[0]), (3, tr[1]), (6, tr[2]))]
        if dram:
            for j in range(8): main(t+j*B/2, "dram", 70, (34 if j % 2 else 46)*k, .1)          # maracas
            if dram > 1: [main(t+j*B, "dram", 36, 58*k, .1) for j in (0, 2)]; [main(t+j*B, "dram", 39, 34*k, .1) for j in (1, 3)]
            if dram > 2: [main(t+j*B, "dram", 54, 34*k, .1) for j in (1.5, 3.5)]
        if tema:
            q = 0
            for s, d in TEMA[i]: main(t+q*B, tema, nt(s)+(12 if tema in ("loceng", "seruling", "siul") else 0), vt*k, d*B*.92); (main(t+q*B, "loceng", nt(s)+24, 34*k, .5) if dram > 2 and d >= 1 else None); q += d
# lagu kedua yang lebih ringkas, supaya video panjang tidak berulang
TEMA_A, TEMA_B = TEMA, [[("E5", 1), ("G5", .5), ("E5", .5), ("C5", 2)], [("D5", 1), ("G5", .5), ("D5", .5), ("B4", 2)], [("C5", .5), ("D5", .5), ("E5", 1), ("A5", 1), ("G5", 1)], [("F5", 1.5), ("E5", .5), ("D5", 1), ("C5", 1)],
          [("E5", 1), ("G5", .5), ("E5", .5), ("C5", 2)], [("B4", 1), ("E5", .5), ("D5", .5), ("B4", 2)], [("A4", 1), ("C5", .5), ("F5", .5), ("E5", 1), ("C5", 1)], [("D5", 1.5), ("C5", .5), ("B4", 1), ("G4", 1)]]
def kilau(a, n, k=1.):   # ilustrasi: selesta + harpa berkilauan
    for b in range(n):
        t = a+b*2; r, tr = KORD[["F", "G", "C", "Am", "F", "G", "Em", "Am"][b % 8]]; tr = [nt(x) for x in tr.split()]; [main(t, "gesek", x, 50*k, 1.96) for x in tr]; main(t, "bes", nt(r)+12, 62*k, 1.6)
        [main(t+j*.25, "selesta", tr[[0, 1, 2, 1][j % 4]]+12+(12 if j > 3 else 0), 48*k, .5) for j in range(8)]; [main(t+j*.5, "pizi", tr[j % 3], 46*k, .3) for j in range(4)]
# susunan bahagian mengikut babak (satu bar = 2 s)
main(0, "loceng", "G6", 44, 1.2); [main(.12*j, "harpa", x, 60, 1.6) for j, x in enumerate("C4 E4 G4 C5 E5 G5 C6".split())]
bahagian(1, 0, 6, "seruling", dram=3, pad=True, mar=True, vt=78); bahagian(13, 6, 1, None, dram=1, pad=True)
TEMA = TEMA_B
bahagian(15, 7, 1, None, dram=1, mar=True); bahagian(17, 0, 4, None, dram=1, mar=True, k=.92); bahagian(25, 4, 4, "pizi", dram=2, mar=True, vt=60); bahagian(33, 0, 6, None, dram=1, pad=True, mar=True, k=.92)
bahagian(45, 6, 7, None, dram=1, pad=True, k=.9); bahagian(59, 5, 1, None, dram=1, pad=True, k=.9); kilau(61, 9)
bahagian(79, 7, 1, None, dram=1, pad=True); bahagian(81, 0, 6, "marimba", dram=2, pad=True, vt=60, k=.92); bahagian(93, 6, 4, "marimba", dram=2, pad=True, mar=False, vt=64)
TEMA = TEMA_A
main(101.6, "dram", 49, 40, .5); bahagian(102, 0, 4, "seruling", dram=3, pad=True, mar=True, vt=76, k=.95)
bahagian(110, 0, 37, None, bes=True, dram=0, pad=False, mar=False, k=.60)                                             # bacaan: jarang supaya ayat jelas
bahagian(184, 5, 3, None, dram=2, pad=True, mar=True, k=.9)
for a, z in ((190, 198), (202, 210), (216, 224), (228, 236), (246, 256)):                                             # soalan: pizi ringan berdetik
    for q in range(int((z-a)/B)): i = int(q*B/2) % 8; r, tr = KORD[JLN[i]]; tr = tr.split(); main(a+q*B, "pizi", tr[q % 3], 58, .2); (main(a+q*B, "bes", nt(r)+12, 56, .5) if q % 4 == 0 else None); main(a+q*B, "dram", 70, 30, .1)
for a, n in ((198, 2), (210, 3), (224, 2), (236, 5), (256, 2)): bahagian(a, 0, n, None, dram=2, pad=True, mar=True, k=.88)
main(260.8, "dram", 49, 44, .5); bahagian(261, 0, 3, "seruling", dram=3, pad=True, mar=True, vt=80); bahagian(267, 3, 5, "seruling", dram=3, pad=True, mar=True, vt=84); 
[main(277, c, x, v, 3.2) for c, x, v in (("gesek", "C4", 58), ("gesek", "E4", 58), ("gesek", "G4", 58), ("bes", "C2", 84), ("seruling", "C6", 74), ("loceng", "C7", 60), ("gitar", "C4", 70), ("gitar", "E4", 70), ("gitar", "G4", 70))]; [main(277+.07*j, "harpa", x, 66, 2) for j, x in enumerate("C4 E4 G4 C5 E5 G5 C6 E6".split())]; main(277, "dram", 49, 58, 1)
f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
for n, (c, p) in CH.items(): M += [(0, 0, mido.Message("program_change", channel=c, program=p)), (0, 0, mido.Message("control_change", channel=c, control=7, value=VOL[n])), (0, 0, mido.Message("control_change", channel=c, control=10, value=PAN.get(n, 64))), (0, 0, mido.Message("control_change", channel=c, control=91, value=52))]
for t, c, n, v, d in E: M += [(int(t*960), 2, mido.Message("note_on", channel=c, note=int(n), velocity=v)), (int((t+max(.05, d))*960), 1, mido.Message("note_off", channel=c, note=int(n), velocity=0))]
M.sort(key=lambda x: x[:2]); p = 0
for t, _, m in M: tr.append(m.copy(time=t-p)); p = t
f.save(f"{K}/muzik.mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.7", "-r", "48000", "-F", f"{K}/muzik.wav", SF, f"{K}/muzik.mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
