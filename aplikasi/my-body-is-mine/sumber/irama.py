"""Original backing track for the action rap (120 beats per minute). python irama.py SOUNDFONT.sf2 -> ../media/muzik/rap.mp3, diam.mp3 (silence, so that the rap clip keeps its own music)
One bar to count in, sixteen bars of rap (two bars for each line), two closing bars."""
import os, subprocess, sys, mido
H = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(H, "../media/muzik"); W = sys.argv[2] if len(sys.argv) > 2 else H
KR = {"C": (36, (60, 64, 67)), "F": (41, (60, 65, 69)), "G": (43, (59, 62, 67)), "Am": (45, (60, 64, 69))}
JL = ["C", "C", "F", "G", "C", "C", "F", "G", "Am", "Am", "F", "G", "Am", "F", "G", "G"]; E = []; B = .5
n = lambda t, c, k, v, d: E.append((t, c, k, v, d))
for j in range(4): n(j*B, 9, 37, 92, .1); n(j*B, 9, 42, 60, .1)
for b, q in enumerate(JL):
    t = (1+b)*4*B; r, tr = KR[q]
    for j in (0, 1.5, 2): n(t+j*B, 9, 36, 104 if j != 1.5 else 84, .1)
    for j in (1, 3): n(t+j*B, 9, 38, 92, .1); n(t+j*B, 9, 39, 88, .1)
    for j in range(8): n(t+j*B/2, 9, 42, 62 if j % 2 == 0 else 46, .1)
    if b % 4 == 3: [n(t+(3+j/4)*B, 9, 47-2*j, 84, .1) for j in range(4)]
    for j, o, d in ((0, 0, .7), (1.5, 0, .3), (2, 7, .4), (3, 12, .3), (3.5, 7, .3)): n(t+j*B, 0, r+o, 98, d*B)
    for j in (.5, 1.5, 2.5, 3.5): [n(t+j*B, 1, x, 70, .14) for x in tr]
    for x in tr: n(t, 2, x, 42, 4*B*.97)
    if b % 2: [n(t+(1+j/2)*B, 3, x+12, 88, .22) for j, x in enumerate((tr[2], tr[1], tr[2], tr[0]+12, tr[2], tr[1]))]   # answer after each line
t = 17*4*B
for j, x in enumerate((60, 64, 67, 72)): n(t+j*B/2, 3, x+12, 92, .3)
for j in (0, 1, 2): n(t+j*B, 9, 36, 100, .1); n(t+j*B, 9, 39, 90, .1)
n(t+4*B, 9, 49, 92, 1.5); n(t+4*B, 0, 36, 100, 1.6); [n(t+4*B, c, x, 84, 1.6) for c in (1, 2, 3) for x in (60, 64, 67, 72)]
f = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); f.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=500000)); M = []
for c, p, v, a in ((0, 33, 96, 60), (1, 27, 62, 90), (2, 48, 46, 50), (3, 12, 90, 40)): M += [(0, 0, mido.Message("program_change", channel=c, program=p)), (0, 0, mido.Message("control_change", channel=c, control=7, value=v)), (0, 0, mido.Message("control_change", channel=c, control=10, value=a))]
for a, c, k, v, d in E: M += [(int(a*960), 2, mido.Message("note_on", channel=c, note=k, velocity=v)), (int((a+d)*960), 1, mido.Message("note_off", channel=c, note=k, velocity=0))]
M.sort(key=lambda x: x[:2]); p = 0
for a, _, x in M: tr.append(x.copy(time=a-p)); p = a
w = os.path.join(W, "rap"); f.save(w+".mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.7", "-r", "48000", "-F", w+".wav", sys.argv[1], w+".mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w+".wav", "-t", "38.8", "-af", "loudnorm=I=-20:TP=-2:LRA=9,afade=t=out:st=37.4:d=1.4", "-ar", "48000", "-c:a", "libmp3lame", "-b:a", "128k", f"{O}/rap.mp3"], check=True)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", "8", "-c:a", "libmp3lame", "-b:a", "32k", f"{O}/diam.mp3"], check=True); os.remove(w+".mid"); os.remove(w+".wav")
