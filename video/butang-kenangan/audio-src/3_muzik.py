"""Muzik asal instrumental yang ceria dan lembut (C major, 120 bpm, tiada vokal). python 3_muzik.py KERJA SOUNDFONT.sf2 -> KERJA/muzik.wav (FluidR3 GM, lesen MIT)"""
import json, subprocess, sys, mido, numpy as np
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
# susunan mengikut babak dalam src/jadual.json (satu bar = 2 s); nada selepas had babak dibuang supaya peralihan bersih
J = json.load(open("src/jadual.json")); BB = J["babak"]; TEMA = TEMA_A
def seksyen(a, z, f):
    n0 = len(E); f(a, int(np.ceil((z-a)/2))); E[n0:] = [e if e[0]+e[4] <= z+.6 else (*e[:4], max(.1, z+.3-e[0])) for e in E[n0:] if e[0] < z-.08]
def tema(x):
    global TEMA; TEMA = x
main(0, "loceng", "G6", 44, 1.2); [main(.12*j, "harpa", x, 60, 1.6) for j, x in enumerate("C4 E4 G4 C5 E5 G5 C6".split())]
seksyen(1, BB["cerita"], lambda a, n: bahagian(a, 0, n, "seruling", dram=3, pad=True, mar=True, vt=78)); tema(TEMA_B)
seksyen(BB["cerita"], BB["kenal"], lambda a, n: bahagian(a, 0, n, "pizi", dram=1, pad=True, mar=True, vt=52, k=.88))
main(BB["kenal"], "dram", 49, 40, .5); seksyen(BB["kenal"], BB["kenal2"], lambda a, n: bahagian(a, 0, n, None, dram=2, pad=True, mar=True, k=.9)); seksyen(BB["kenal2"], BB["kenal3"], lambda a, n: kilau(a, n, .95)); seksyen(BB["kenal3"], BB["kecil"], lambda a, n: bahagian(a, 4, n, "marimba", dram=3, pad=True, vt=66)); tema(TEMA_A)
def misi(a, z, alat, alat2, mula):   # tiga baris huruf = tiga warna alat, makin meriah
    seksyen(a, mula[0], lambda x, n: bahagian(x, 0, n, None, dram=1, pad=True, mar=True, k=.85)); had = [*mula, z]
    for q, (x, y) in enumerate(zip(had, had[1:])): tema([TEMA_A, TEMA_B, TEMA_A][q]); main(x, "dram", 49, 34, .5); seksyen(x, y, lambda p, n: bahagian(p, 0, n, [alat, alat2, alat][q], dram=[1, 2, 2][q], pad=q > 0, mar=q != 1, vt=50, k=.80))
H = J["huruf"]; misi(BB["kecil"], BB["kecil_semua"], "pizi", "selesta", [H["a"][0], H["k"][0], H["t"][0]]); tema(TEMA_A)
seksyen(BB["kecil_semua"], BB["besar"], lambda a, n: bahagian(a, 0, n, "seruling", dram=3, pad=True, mar=True, vt=74)); misi(BB["besar"], BB["besar_semua"], "marimba", "pizi", [H["A"][0], H["K"][0], H["T"][0]]); tema(TEMA_A)
seksyen(BB["besar_semua"], BB["demo"], lambda a, n: bahagian(a, 4, n, "seruling", dram=3, pad=True, mar=True, vt=74)); seksyen(BB["demo"], BB["main"], lambda a, n: kilau(a, n, .85)); tema(TEMA_B)
main(BB["main"], "dram", 49, 46, .5); seksyen(BB["main"], J["kuiz"][0]["mula"], lambda a, n: bahagian(a, 0, n, "seruling", dram=3, pad=True, mar=True, vt=70, k=.9))
for k in J["kuiz"]:
    seksyen(k["mula"], k["kira"][0], lambda a, n: bahagian(a, 0, n, None, dram=1, mar=True, k=.7)); a, z = k["kira"][0], k.get("salah", k["betul"])
    for q in range(int((z-a)/B)): r, tr = KORD[JLN[int(q*B/2) % 8]]; tr = tr.split(); main(a+q*B, "pizi", tr[q % 3], 60, .2); (main(a+q*B, "bes", nt(r)+12, 58, .5) if q % 4 == 0 else None); main(a+q*B, "dram", 70, 32, .1)
    if "salah" in k: seksyen(k["salah"]+.5, k["betul"], lambda a, n: bahagian(a, 2, n, None, dram=1, pad=True, k=.7))
    seksyen(k["betul"], k["tamat"], lambda a, n: bahagian(a, 0, n, None, dram=3, pad=True, mar=True, k=.88))
tema(TEMA_A); main(BB["cuba"], "dram", 49, 46, .5); seksyen(BB["cuba"], J["latihan"][0]["mula"], lambda a, n: bahagian(a, 0, n, "seruling", dram=3, pad=True, mar=True, vt=70, k=.9))
for q, l in enumerate(J["latihan"]): seksyen(l["mula"], l["masa"][0], lambda a, n: bahagian(a, 0, n, None, dram=1, mar=True, k=.75)); tema([TEMA_B, TEMA_A][q]); seksyen(l["masa"][0], l["tamat"], lambda a, n: bahagian(a, 0, n, ["selesta", "marimba"][q], dram=2, pad=True, mar=True, vt=60, k=.9))
seksyen(J["latihan"][1]["tamat"], BB["tutup"], lambda a, n: bahagian(a, 6, n, None, dram=2, pad=True, mar=True, k=.85)); tema(TEMA_A); T9 = J["tamat"]-4.4
main(BB["tutup"], "dram", 49, 44, .5); seksyen(BB["tutup"], BB["tutup2"], lambda a, n: bahagian(a, 0, n, None, dram=2, pad=True, mar=True, k=.88)); main(BB["tutup2"], "dram", 49, 56, .5); seksyen(BB["tutup2"], T9, lambda a, n: bahagian(a, 0, n, "seruling", dram=3, pad=True, mar=True, vt=84))
[main(T9, c, x, v, 3.2) for c, x, v in (("gesek", "C4", 58), ("gesek", "E4", 58), ("gesek", "G4", 58), ("bes", "C2", 84), ("seruling", "C6", 74), ("loceng", "C7", 60), ("gitar", "C4", 70), ("gitar", "E4", 70), ("gitar", "G4", 70))]; [main(T9+.07*j, "harpa", x, 66, 2) for j, x in enumerate("C4 E4 G4 C5 E5 G5 C6 E6".split())]; main(T9, "dram", 49, 58, 1)
f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
for n, (c, p) in CH.items(): M += [(0, 0, mido.Message("program_change", channel=c, program=p)), (0, 0, mido.Message("control_change", channel=c, control=7, value=VOL[n])), (0, 0, mido.Message("control_change", channel=c, control=10, value=PAN.get(n, 64))), (0, 0, mido.Message("control_change", channel=c, control=91, value=52))]
for t, c, n, v, d in E: M += [(int(t*960), 2, mido.Message("note_on", channel=c, note=int(n), velocity=v)), (int((t+max(.05, d))*960), 1, mido.Message("note_off", channel=c, note=int(n), velocity=0))]
M.sort(key=lambda x: x[:2]); p = 0
for t, _, m in M: tr.append(m.copy(time=t-p)); p = t
f.save(f"{K}/muzik.mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.7", "-r", "48000", "-F", f"{K}/muzik.wav", SF, f"{K}/muzik.mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
