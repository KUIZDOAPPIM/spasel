"""Muzik asal: satu melodi raya, dua pakaian. DULU = akordion, gitar nilon, rebana; KINI = dram, bes, gitar elektrik; PENUTUP = piano dan gesekan.
python 4a_muzik.py KERJA SOUNDFONT.sf2 -> muzik.wav (FluidR3 GM, lesen MIT)"""
import json, subprocess, sys, mido, numpy as np
K, SF = sys.argv[1:]; J = {b["id"]: b for b in json.load(open(f"{K}/jadual.json"))["baris"]}; T = json.load(open(f"{K}/jadual.json"))["T"]
m = lambda i, d=0: J[i]["mula"]+d
N = {n: i for i, n in enumerate("C C# D Eb E F F# G Ab A Bb B".split())}
def nt(s): return 12*(int(s[-1])+1)+N[s[:-1]]
# melodi: (not, ketukan); "-" senyap
A = "A4 1 C5 .5 A4 .5 G4 .5 F4 .5 G4 1|A4 1.5 G4 .5 F4 1 D4 1|Bb4 1 D5 .5 Bb4 .5 A4 .5 G4 .5 A4 1|G4 3 C5 .5 Bb4 .5|A4 1 C5 .5 D5 .5 C5 1 A4 1|F5 1.5 E5 .5 D5 1 C5 1|Bb4 .5 C5 .5 D5 .5 Bb4 .5 G4 .5 A4 .5 Bb4 .5 E4 .5|F4 3 - 1"
B = "D5 1 F5 .5 E5 .5 D5 1 A4 1|Bb4 1 D5 .5 C5 .5 Bb4 1 G4 1|A4 .5 Bb4 .5 C#5 .5 D5 .5 E5 1 C#5 1|D5 3 A4 1|F5 1 D5 .5 F5 .5 Bb4 1 D5 1|C5 1.5 Bb4 .5 A4 1 F4 1|G4 .5 A4 .5 Bb4 .5 D5 .5 C#5 1 E5 1|D5 3 - 1"
KA = "F Dm Gm C7 F Dm Gm/C7 F".split(); KB = "Dm Gm A7 Dm Bb F Gm/A7 Dm".split()
KORD = {"F": ("F2", "A3 C4 F4"), "Dm": ("D2", "A3 D4 F4"), "Gm": ("G2", "Bb3 D4 G4"), "C7": ("C2", "Bb3 C4 E4"), "A7": ("A2", "G3 C#4 E4"), "Bb": ("Bb2", "Bb3 D4 F4")}
baca = lambda s: [[(p[i], float(p[i+1])) for i in range(0, len(p), 2)] for p in (b.split() for b in s.split("|"))]
TEMA = [(x, k) for x, k in zip(baca(A), KA)]+[(x, k) for x, k in zip(baca(B), KB)]
E = []; rng = np.random.default_rng(3)                    # (masa, saluran, not, kuat, lama)
CH = dict(akordion=(0, 21), gitar=(1, 24), bes=(2, 32), suling=(3, 73), gesek=(4, 48), piano=(5, 0), elektrik=(6, 27), bes2=(7, 33), celo=(8, 42), pad=(10, 89), locing=(11, 10))
def main(t, ch, n, v, d): E.append((t+float(rng.normal(0, .006)), CH[ch][0] if ch != "dram" else 9, nt(n) if isinstance(n, str) else n, int(np.clip(v+rng.normal(0, 4), 8, 120)), d))
def melodi(t0, bt, bar, ch, v, okt=0, hias=False, lama=.95):
    t = t0
    for n, d in bar:
        if n != "-":
            p = nt(n)+12*okt
            if hias and d >= 1 and rng.random() < .55: main(t-.07, ch, p+(2 if p % 12 not in (4, 9) else 1), v-14, .06)       # grenek
            main(t, ch, p, v, d*bt*lama)
        t += d*bt
def bahagian(a, b, gaya, mulabar, bpm, naik=0):
    n = max(1, round((b-a)*bpm/240)); bt = (b-a)/n/4
    for i in range(n):
        bar, k = TEMA[(mulabar+i) % 16]; t = a+i*4*bt; ks = k.split("/"); akhir = i == n-1
        for q in range(4):
            root, trio = KORD[ks[min(q//2, len(ks)-1)]]; tq = t+q*bt; trio = [nt(x) for x in trio.split()]; r = nt(root)
            if gaya in ("dulu", "malam"):
                if q in (0, 2): main(tq, "bes", r+12 if q == 0 else r+7, 74, bt*1.6)
                for h, o in ((0, (0,)), (.5, (1, 2))):                                        # petikan inang
                    for z in o: main(tq+h*bt, "gitar", trio[z]+12*(h > 0 and z == 1), 58 if h else 66, bt*.8)
                for h, p, v in ((0, 64, 78), (.5, 62, 44), (.75, 63, 50)) if q % 2 == 0 else ((0, 63, 62), (.5, 64, 58)): main(tq+h*bt, "dram", p, v if gaya == "dulu" else v*.62, .2)     # rebana
                if gaya == "dulu": main(tq+.5*bt, "dram", 54, 34, .1)
            elif gaya == "kini":
                main(tq, "bes2", r+12, 78, bt*.45); main(tq+.5*bt, "bes2", r+(24 if q % 2 else 19), 62, bt*.4)
                main(tq, "dram", 36 if q % 2 == 0 else 38, 84 if q % 2 == 0 else 62, .1); [main(tq+h*bt, "dram", 42, 46 if h else 58, .05) for h in (0, .5)]
                if q % 2: main(tq, "dram", 39, 48, .1)
                for h, z in ((0, 0), (.25, 1), (.5, 2), (.75, 1)): main(tq+h*bt, "elektrik", trio[z]+12, 52, bt*.4)
            elif gaya == "subuh":
                for h, z in ((0, 0), (.5, 1+(q % 2))): main(tq+h*bt, "gitar", trio[z], 46, bt*1.4)
            elif gaya in ("piano", "piano2"):
                if q in (0, 2): main(tq, "piano", r+12, 46+naik*i/n*14, bt*1.9)
                for h, z in ((0, None), (.5, q % 3)): 
                    if z is not None: main(tq+h*bt, "piano", trio[z], 36+naik*i/n*14, bt*1.2)
        root, trio = KORD[ks[0]]
        if gaya in ("subuh", "malam", "kini"): [main(t, "pad" if gaya == "kini" else "gesek", x, 34, 4*bt) for x in trio.split()]
        if gaya == "piano2": [main(t, "gesek", nt(x)+z, 38+26*i/n, 4*bt*1.02) for x in trio.split() for z in (0, 12)]; main(t, "celo", nt(root)+12, 44+20*i/n, 4*bt)
        if gaya == "dulu": melodi(t, bt, bar, "akordion", 70, 0, True)
        elif gaya == "malam": melodi(t, bt, bar, "akordion", 56, 0, True); 
        elif gaya == "kini": melodi(t, bt, bar, "locing", 58, 1, False, .5); melodi(t, bt, bar, "elektrik", 60, 0)
        elif gaya == "subuh": melodi(t, bt, bar, "suling", 62, 0, True)
        elif gaya in ("piano", "piano2"):
            melodi(t, bt, bar, "piano", 58+naik*10*i/n, 0, False, 1.15)
            if gaya == "piano2": melodi(t, bt, bar, "suling" if i % 16 >= 8 else "celo", 44, 0 if i % 16 >= 8 else -1)
    return mulabar+n
# (baris mula, anjakan, gaya, bar tema, bpm, naik); setiap bahagian tamat apabila bahagian seterusnya bermula
SUSUN = [("a1", -.8, "subuh", 0, 66, 0), ("b1", -.35, "dulu", 0, 98, 0), ("b5", -.45, "kini", None, 104, 0), ("c1", -.55, "malam", 8, 84, 0), ("c5", -.55, "kini", 0, 104, 0), ("d1", -.55, "dulu", 0, 90, 0), ("d4", -.45, "kini", None, 104, 0),
         ("e1", -.55, "dulu", 0, 100, 0), ("e3", -.45, "kini", 4, 104, 0), ("f1", -.7, "piano", 0, 60, 0), ("f4", -.6, "piano2", 8, 62, 1)]
if "a2" not in J: SUSUN = [("a1", -.7, "subuh", 0, 70, 0), ("b1", -.35, "dulu", 0, 98, 0), ("b5", -.4, "kini", None, 104, 0), ("c4", -.4, "malam", 8, 90, 0), ("c5", -.4, "kini", 0, 104, 0), ("d3", -.4, "dulu", 0, 94, 0), ("d4", -.4, "kini", None, 104, 0), ("e1", -.4, "dulu", 0, 100, 0), ("e4", -.4, "kini", 4, 104, 0), ("f6", -.6, "piano2", 12, 66, 1)]
q = 0
for i, (id_, d, gaya, bar, bpm, naik) in enumerate(SUSUN):
    a = m(id_, d); b = m(*SUSUN[i+1][:2]) if i+1 < len(SUSUN) else m("f7", -.7); q = bahagian(a, b, gaya, q if bar is None else bar, bpm, naik)
z = m("f7", -.7)                                          # kord akhir, akordion mengingat semula tema
for x in "F2 C3 F3 A3 C4 F4 A4".split(): main(z, "piano", x, 58, 7); main(z, "gesek", nt(x)+(12 if nt(x) < 48 else 0), 50, T-z-1)
melodi(z+.4, .92, baca(A)[4], "akordion", 40, 0, True); melodi(z+.4+3.68, .98, [("F4", 4)], "akordion", 36)
mid = mido.MidiFile(ticks_per_beat=1000); tr = mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=1000000)); ev = []
for c, p in CH.values(): ev.append((0, 0, mido.Message("program_change", channel=c, program=p)))
for n, v in dict(akordion=84, gitar=88, bes=88, suling=84, gesek=80, piano=104, elektrik=62, bes2=84, celo=86, pad=54, locing=52).items(): ev.append((0, 0, mido.Message("control_change", channel=CH[n][0], control=7, value=v)))
for n, v in dict(akordion=54, gitar=82, elektrik=88, suling=74, locing=40, gesek=60).items(): ev.append((0, 0, mido.Message("control_change", channel=CH[n][0], control=10, value=v)))
for c in list(range(12)): ev.append((0, 0, mido.Message("control_change", channel=c, control=91, value=70)))
for t, c, n, v, d in E:
    if t < T-.2: ev += [(max(t, 0), 2, mido.Message("note_on", channel=c, note=int(n), velocity=v)), (max(t, 0)+max(d, .03), 1, mido.Message("note_off", channel=c, note=int(n)))]
ev.sort(key=lambda e: (e[0], e[1])); t = 0
for a, _, x in ev: d = int(round(a*1000))-t; t += d; x.time = d; tr.append(x)
mid.save(f"{K}/muzik.mid"); subprocess.run(["fluidsynth", "-ni", "-q", "-g", ".6", "-r", "48000", "-o", "synth.reverb.room-size=0.6", "-o", "synth.reverb.level=0.5", "-F", f"{K}/muzik.wav", SF, f"{K}/muzik.mid"], check=True)
print(len(E), "not")
