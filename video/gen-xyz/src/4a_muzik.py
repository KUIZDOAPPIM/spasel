"""Muzik asal: satu motif 4 bar, tiga zaman. x = disko pop 80-an, y = pop rock 2000-an, z = trap; n = campuran, h = piano. python 4a_muzik.py KERJA SOUNDFONT.sf2 -> muzik.wav (FluidR3 GM, lesen MIT)"""
import subprocess, sys, mido, numpy as np, syot
K, SF = sys.argv[1:]; S, J, T, kw = syot.muat(K); m = lambda i, d=-.10: J[i]["mula"]+d
N = {n: i for i, n in enumerate("C C# D Eb E F F# G Ab A Bb B".split())}; nt = lambda s: 12*(int(s[-1])+1)+N[s[:-1]]
MOTIF = [[("E5", .5), ("E5", .5), ("D5", .5), ("C5", 1), ("A4", .5), ("C5", 1)], [("A4", .5), ("C5", .5), ("D5", 1), ("C5", .5), ("A4", .5), ("G4", 1)], [("G4", .5), ("G4", .5), ("C5", .5), ("D5", 1), ("E5", .5), ("D5", 1)], [("D5", 1), ("B4", .5), ("D5", .5), ("G5", 1), ("E5", .5), ("D5", .5)]]
KORD = [("A2", "A3 C4 E4"), ("F2", "A3 C4 F4"), ("C3", "G3 C4 E4"), ("G2", "G3 B3 D4")]
CH = dict(rhodes=(0, 4), gesek=(1, 48), bes=(2, 38), funk=(3, 28), saksofon=(4, 62), rock=(5, 29), bes2=(6, 34), gergaji=(7, 81), loceng=(8, 10), pad=(10, 89), piano=(11, 0), marimba=(12, 12), petik=(13, 88))
VOL = dict(rhodes=80, gesek=66, bes=94, funk=62, saksofon=74, rock=54, bes2=90, gergaji=66, loceng=84, pad=58, piano=100, marimba=88, petik=60); PAN = dict(rhodes=50, funk=92, rock=40, saksofon=70, loceng=76, marimba=54, gesek=60)
E = []; rng = np.random.default_rng(3)
def main(t, ch, n, v, d): E.append((t+float(rng.normal(0, .003)), 9 if ch == "dram" else CH[ch][0], nt(n) if isinstance(n, str) else n, int(np.clip(v+rng.normal(0, 3), 8, 124)), d))
def dram(t, p, v): main(t, "dram", p, v, .08)
def lagu(a, b, gaya, bpm, bar=0, isi=True):
    n = max(2, round((b-a)*bpm/60)); bt = (b-a)/n                                    # bilangan ketukan bulat supaya bahagian jatuh tepat pada suntingan
    for q in range(n):
        t = a+q*bt; i = bar+q//4; w = q % 4; root, trio = KORD[i % 4]; r = nt(root); trio = [nt(x) for x in trio.split()]; hujung = isi and q >= n-2
        if gaya == "x":
            dram(t, 36, 104); dram(t+.5*bt, 46, 62); [dram(t+h*bt, 42, 40) for h in (.25, .75)]
            if w % 2: dram(t, 38, 86); dram(t, 39, 70)
            for h, o, v in ((0, 0, 96), (.5, 12, 84), (.75, 12, 60)): main(t+h*bt, "bes", r+o, v, bt*.32)
            for h in ((.25, .5) if w % 2 else (.5, .75)): [main(t+h*bt, "funk", x+12, 66, bt*.12) for x in trio]
            if w == 0: [main(t, "gesek", x+12, 58, bt*3.9) for x in trio]; [main(t, "rhodes", x, 62, bt*1.8) for x in trio]
        elif gaya == "y":
            dram(t, 36 if w % 2 == 0 else 38, 108 if w % 2 == 0 else 104); [dram(t+h*bt, 42, 66 if h == 0 else 50) for h in (0, .5)]
            if w == 2: dram(t+.5*bt, 36, 92)
            if w == 0 and i % 4 == 0: dram(t, 49, 74)
            for h in (0, .5): main(t+h*bt, "bes2", r, 92, bt*.45); [main(t+h*bt, "rock", r+z, 74 if h == 0 else 62, bt*.44) for z in (12, 19, 24)]
        elif gaya == "z":
            if w == 0: dram(t, 36, 116); main(t, "bes", r-12 if r > 40 else r, 112, bt*1.6)
            if w == 1: dram(t+.75*bt, 36, 98); main(t+.75*bt, "bes", r-12 if r > 40 else r, 100, bt*.9)
            if w == 2: dram(t, 38, 104); dram(t, 39, 92)
            g = (0, .25, .5, .75) if w != 3 else (0, 1/6, 2/6, .5, .625, .75, .875); [dram(t+h*bt, 42, 46+18*(h == 0)+int(18*h*(w == 3))) for h in g]
            if w == 0: [main(t, "pad", x, 60, bt*3.9) for x in trio]
        elif gaya == "n":
            dram(t, 36, 100); dram(t+.5*bt, 42, 56); dram(t+.25*bt, 70, 40); dram(t+.75*bt, 70, 46)
            if w % 2: dram(t, 39, 88); dram(t, 38, 70)
            for h, o in ((0, 0), (.5, 7), (.75, 12)): main(t+h*bt, "bes", r+o, 90, bt*.3)
            [main(t+.5*bt, "rhodes", x+12, 62, bt*.3) for x in trio]
        elif gaya == "h":
            if w == 0: main(t, "piano", r, 62, bt*3.6); [main(t, "gesek", x+z, 46+q, bt*4) for x in trio for z in (0, 12)]
            for h, z in ((0, w % 3), (.5, (w+1) % 3)): main(t+h*bt, "piano", trio[z]+12*(w == 2), 52+q, bt*1.3)
        if hujung and gaya != "h": [dram(t+h*bt, 38 if q == n-2 else 45-int(h*4), 58+40*h+(q == n-1)*14) for h in ((.5, .75) if q == n-2 else (0, .25, .5, .75))]
    lead = dict(x=(("saksofon", 0, 88), ("rhodes", 12, 60)), y=(("gergaji", 0, 86),), z=(("loceng", 12, 92), ("petik", 0, 50)), n=(("marimba", 0, 98), ("loceng", 12, 50)), h=(("piano", 12, 60),))[gaya]; t = a; i = bar
    while t < b-.05:
        for p, d in MOTIF[i % 4]:
            for ch, o, v in lead:
                if t < b-.05: main(t, ch, nt(p)+o, v, min(d*bt*.86, b-t))
            t += d*bt
        i += 1
x1, y1, z1, b1, s1, c1 = (m(i, -.18) for i in ("x1", "y1", "z1", "b1", "s1", "c1"))
lagu(0, m("h2"), "x", 122, 0, False); lagu(m("h2"), m("h3"), "y", 122, 1, False); lagu(m("h3"), m("h4"), "z", 122, 2, False); lagu(m("h4"), x1, "n", 122, 3)
lagu(x1, y1, "x", 118); lagu(y1, z1, "y", 126); lagu(z1, b1, "z", 124); lagu(b1, s1, "n", 124); lagu(s1, c1, "h", 84, 0); akhir = T-2.0; lagu(c1, akhir, "n", 124); 
for x in "A2 E3 A3 C4 E4 A4".split(): main(akhir, "rhodes", x, 88, 2); main(akhir, "gesek", x, 60, 1.6)
main(akhir, "bes", "A1", 110, 1); dram(akhir, 36, 116); dram(akhir, 49, 96); [main(akhir+i*.09, "loceng", p, 80, 1) for i, p in enumerate("E5 A5 C6 E6".split())]
mid = mido.MidiFile(ticks_per_beat=1000); tr = mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=1000000)); ev = []
for n, (c, p) in CH.items():
    ev.append((0, 0, mido.Message("program_change", channel=c, program=p)))
    for k, v in ((7, VOL[n]), (10, PAN.get(n, 64)), (91, 30 if n != "piano" else 70)): ev.append((0, 0, mido.Message("control_change", channel=c, control=k, value=v)))
for t, c, n, v, d in E: ev += [(max(t, 0), 2, mido.Message("note_on", channel=c, note=int(n), velocity=v)), (max(t, 0)+max(d, .03), 1, mido.Message("note_off", channel=c, note=int(n)))]
ev.sort(key=lambda e: (e[0], e[1])); t = 0
for a, _, x in ev: d = int(round(a*1000))-t; t += d; x.time = d; tr.append(x)
mid.save(f"{K}/muzik.mid"); subprocess.run(["fluidsynth", "-ni", "-q", "-g", ".5", "-r", "48000", "-o", "synth.reverb.room-size=0.35", "-F", f"{K}/muzik.wav", SF, f"{K}/muzik.mid"], check=True); print(len(E), "not")
