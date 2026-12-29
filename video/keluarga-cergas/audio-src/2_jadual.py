"""Jadual dialog + gerak bibir. python 2_jadual.py FOLDER_KERJA -> ../src/jadual.json (masa mula, kata, lengkung mulut 60 Hz: [bukaan, lebar])"""
import json, sys, numpy as np, soundfile as sf
from scipy.ndimage import gaussian_filter1d
K = sys.argv[1]; J = json.load(open(f"{K}/kata.json"))
MULA = dict(n1=8.0, a1=19.0, a2=22.6, a3=25.8, i1=33.4, y1=48.2, y2=54.0, y3=57.6, y4=62.6, l1=81.0, y5=87.2, y6=94.0, n2=109.6, n3=117.6, n4=124.0, n5=130.2, n6=137.0); TAMAT = 145.0
# bentuk mulut: (bukaan, lebar)
VI = {"a": (.95, .10), "e": (.52, .55), "i": (.34, .90), "o": (.62, -.75), "u": (.34, -1.0), "m": (0, 0), "b": (0, 0), "p": (0, 0), "f": (.10, .2), "v": (.10, .2), "w": (.22, -.8), "y": (.25, .6), "l": (.34, .25), "n": (.24, .25), "t": (.22, .3), "d": (.24, .3), "s": (.18, .45), "j": (.24, .1), "c": (.22, .1), "r": (.32, .1), "h": (.40, .1), "k": (.30, .1), "g": (.30, .1), "z": (.18, .4), "q": (.3, 0)}
PJ = {**{c: 1.0 for c in "aeiou"}, **{c: .55 for c in "mbp"}}
out = {}
for i, d in J.items():
    x, fs = sf.read(f"{K}/{i}.wav"); n = int(d["tempoh"]*60)+1; H = fs//60; e = np.array([np.sqrt((x[max(0, q*H-H//2):q*H+H]**2).mean()+1e-12) for q in range(n)]); e = np.clip(e/np.percentile(e, 88), 0, 1.15)**.55; e[e < .12] = 0
    A = np.zeros(n); L = np.zeros(n)
    for w, s, t in d["kata"]:
        h = [c for c in w.lower().replace("ng", "g").replace("ny", "n").replace("sy", "s") if c in VI]; h = {"d.": ["d", "i"]}.get(w.lower(), h) or ["a"]; b = np.array([PJ.get(c, .5) for c in h]); q = np.concatenate([[0], np.cumsum(b)/b.sum()])*t+s
        for c, a, z in zip(h, q, q[1:]):
            r = slice(max(0, round((a-.03)*60)), max(0, round((z-.03)*60))+1); A[r] = VI[c][0]; L[r] = VI[c][1]
    A = gaussian_filter1d(A, 1.25)*np.clip(e*1.1, 0, 1); A = gaussian_filter1d(A, .7); L = gaussian_filter1d(L, 2.2); m = MULA[i]; out[i] = dict(w=d["w"], teks=d["teks"], mula=m, tamat=round(m+d["tempoh"], 3), kata=[[w, round(m+s, 3), round(m+s+t, 3)] for w, s, t in d["kata"]], mulut=[[round(float(a), 2), round(float(b), 2)] for a, b in zip(A, L)]); print(i, d["w"], m, out[i]["tamat"])
q = sorted(out.values(), key=lambda v: v["mula"]); assert all(a["tamat"] < b["mula"] for a, b in zip(q, q[1:])), "dialog bertindih"
json.dump(dict(tamat=TAMAT, klip=out), open("src/jadual.json", "w"), ensure_ascii=False, separators=(",", ":"))
