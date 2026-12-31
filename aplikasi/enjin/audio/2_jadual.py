"""Susun garis masa aplikasi daripada panjang sebenar klip suara + gerak bibir. python 2_jadual.py KERJA APLIKASI -> APLIKASI/sumber/jadual.json
klip: masa, kata, lengkung mulut 60 Hz (hanya baris dalam video). babak: had syot. video: [id, mula, tamat] setiap fail MP4 (tepat pada bingkai 30 fps)."""
import json, os, sys, numpy as np, soundfile as sf
from types import SimpleNamespace as NS
from scipy.ndimage import gaussian_filter1d
from importlib.util import spec_from_file_location as sf_, module_from_spec as mo
K, APP = sys.argv[1:3]; J = json.load(open(f"{K}/kata.json")); p = sf_("naskhah", f"{APP}/sumber/naskhah.py"); N = mo(p); p.loader.exec_module(N); D = lambda i: J[i]["tempoh"]
MULA = {}; BB = {}; VD = []; t = 0.; X = {}
def cakap(i, sela=.35):
    global t; t += sela; MULA[i] = round(t, 3); t += D(i); return MULA[i]
def pada(i, m):   # letak klip suara tepat pada saat m (kiraan berirama)
    global t; MULA[i] = round(m, 3); t = m+D(i); return m
def tunggu(s): global t; t = float(round(t+s, 3)); return t
def babak(n): BB[n] = float(round(t, 4)); return BB[n]
def video(n):
    global t; t = float(np.ceil(t*30-1e-6)/30)
    if VD: VD[-1].append(round(t, 4))
    VD.append([n, round(t, 4)])
N.susun(NS(pada=pada, B=BB, cakap=cakap, tunggu=tunggu, babak=babak, video=video, D=D, X=X, kini=lambda: t)); t = float(np.ceil(t*30-1e-6)/30); VD[-1].append(round(t, 4)); TAMAT = round(t, 4); BB["tamat"] = TAMAT
VI = {"a": (.95, .10), "e": (.52, .55), "i": (.34, .90), "o": (.62, -.75), "u": (.34, -1.0), "m": (0, 0), "b": (0, 0), "p": (0, 0), "f": (.10, .2), "v": (.10, .2), "w": (.22, -.8), "y": (.25, .6), "l": (.34, .25), "n": (.24, .25), "t": (.22, .3), "d": (.24, .3), "s": (.18, .45), "j": (.24, .1), "c": (.22, .1), "r": (.32, .1), "h": (.40, .1), "k": (.30, .1), "g": (.30, .1), "z": (.18, .4), "q": (.3, 0)}
PJ = {**{c: 1.0 for c in "aeiou"}, **{c: .55 for c in "mbp"}}; out = {}
for i, m in MULA.items():
    f = i; d = J[f]; x, fs = sf.read(f"{K}/{f}.wav"); n = int(d["tempoh"]*60)+1; q0 = fs//60; e = np.array([np.sqrt((x[max(0, q*q0-q0//2):q*q0+q0]**2).mean()+1e-12) for q in range(n)]); e = np.clip(e/np.percentile(e, 88), 0, 1.15)**.55; e[e < .12] = 0
    A = np.zeros(n); L = np.zeros(n)
    for w, s, u in d["kata"]:
        h = [c for c in w.lower().replace("ng", "g").replace("ny", "n").replace("sy", "s") if c in VI] or ["a"]; b = np.array([PJ.get(c, .5) for c in h]); q = np.concatenate([[0], np.cumsum(b)/b.sum()])*u+s
        for c, a, z in zip(h, q, q[1:]): r = slice(max(0, round((a-.03)*60)), max(0, round((z-.03)*60))+1); A[r] = VI[c][0]; L[r] = VI[c][1]
    A = gaussian_filter1d(A, 1.25)*np.clip(e*1.1, 0, 1); A = gaussian_filter1d(A, .7); L = gaussian_filter1d(L, 2.2)
    out[i] = dict(w=d["w"], fail=f, teks=d["teks"], mula=m, tamat=round(m+d["tempoh"], 3), kata=[[w, round(m+s, 3), round(m+s+u, 3)] for w, s, u in d["kata"]], mulut=[[round(float(a), 2), round(float(b), 2)] for a, b in zip(A, L)])
q = sorted(out.items(), key=lambda v: v[1]["mula"])
for (a, x), (b, y) in zip(q, q[1:]): assert x["tamat"] < y["mula"]+.02, ("bertindih", a, b, x["tamat"], y["mula"])
json.dump(dict(tamat=TAMAT, babak=BB, video=VD, klip=out, teks={i[0]: J[i[0]]["teks"] for i in N.LEPAS}, **X), open(f"{APP}/sumber/jadual.json", "w"), ensure_ascii=False, separators=(",", ":")); print(BB); print([(a, round(z-m, 1)) for a, m, z in VD]); print("TAMAT", TAMAT, int(TAMAT//60), "min", round(TAMAT % 60, 1), "s")
