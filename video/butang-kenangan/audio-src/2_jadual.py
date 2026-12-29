"""Susun garis masa seluruh video daripada panjang sebenar setiap klip suara + gerak bibir. python 2_jadual.py KERJA -> ../src/jadual.json
klip: masa mula/tamat, kata, lengkung mulut 60 Hz. babak: had setiap babak. huruf: masa pen bagi 52 huruf. kuiz, latihan, demo: acara."""
import json, sys, numpy as np, soundfile as sf
from scipy.ndimage import gaussian_filter1d
K = sys.argv[1]; J = json.load(open(f"{K}/kata.json")); H = json.load(open("src/huruf.json")); D = lambda i: J[i]["tempoh"]
MULA = {}; BB = {}; t = 0.
def cakap(i, sela=.35):
    global t; t += sela; MULA[i] = round(t, 3); t += D(i); return MULA[i]
def tunggu(s): global t; t = float(round(t+s, 3))
def babak(n): BB[n] = float(round(t, 3))
def panjang(c): return sum(sum(np.hypot(*np.diff(np.array(k["p"]), axis=0).T)) for k in H[c] if "p" in k)/100
def pen(c, laju, mn=.8): return max(mn, panjang(c)/laju)+.22*(len(H[c])-1)      # masa pensel menulis satu huruf
# 1 intro
babak("intro"); cakap("n1", 1.6); cakap("n2", .9); cakap("n3", .55); tunggu(1.5)
# 2 cerita
babak("cerita"); cakap("n4", .5); tunggu(.5); babak("c_jual"); cakap("d0", .35); tunggu(.45); babak("c_nabila"); cakap("d1", .4); tunggu(1.0); babak("c_ibu"); cakap("d2", .35); tunggu(.6); babak("c_pilih"); tunggu(1.3); cakap("d3", .2); tunggu(1.5)
# 3 mengenali tulisan berangkai
babak("kenal"); cakap("c1", .6); tunggu(.3); babak("kenal2"); cakap("c2", .5); cakap("c3", .5); tunggu(.2); ibu = [round(t, 3), 4.6]; tunggu(5.2); babak("kenal3"); cakap("c4", .3); tunggu(.7)
# 4 dan 5 misi huruf
HR = {}
def misi(n, buka, S, senyum, tutup, laju, awal):
    babak(n); cakap(buka, awal); tunggu(.5)
    for q, c in enumerate(S):
        a = t; d = pen(c, laju); MULA[f"{n}_{c}"] = round(a+.12, 3); HR[c] = [round(a, 3), round(a+.42, 3), round(a+.42+d, 3), round(a+.42+d+.55, 3)]; tunggu(.42+d+.55)
        if q in senyum: babak(f"{n}_{senyum[q]}"); cakap(senyum[q], .2); tunggu(.35)
    babak(f"{n}_semua"); cakap(tutup, .7); tunggu(1.5)
misi("kecil", "k0", "abcdefghijklmnopqrstuvwxyz", {9: "k1", 18: "k2"}, "k9", 5.0, .9)
misi("besar", "b0", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", {9: "b1", 18: "b2"}, "b9", 6.0, .9)
# 6 demonstrasi dekat
babak("demo"); cakap("e1", .8); tunggu(.2); babak("demo_garis"); cakap("e2", .4); cakap("e3", .4); tunggu(.3); DM = []
for i, c, v in (("e4", "a", 2.6), ("e5", "b", 3.2), ("e6", "g", 3.2), ("e7", "A", 3.4)):
    a = t; babak(f"demo_{c}"); cakap(i, .35); s = round(max(t-1.0, a+1.2), 3); d = pen(c, v); DM.append([c, round(a, 3), s, round(s+d, 3)]); t = max(t, s+d); tunggu(1.1)
# 7 permainan
babak("main"); cakap("g0", .8); tunggu(.6); KZ = []
for q, (i, r) in enumerate((("q1", "r1"), ("q2", "r2"), ("q3", "r3"), ("q4", "r4"))):
    a = t; cakap(i, .4); tunggu(.35); k = round(t, 3); tunggu(4.6); o = dict(mula=round(a, 3), kira=[k, round(t, 3)])
    if q == 1: o["salah"] = round(t+.35, 3); cakap("r0", .75); tunggu(.7)
    o["betul"] = round(t+.35, 3); cakap(r, .75); tunggu(1.25); o["tamat"] = round(t, 3); KZ.append(o)
# 8 cabaran menulis
babak("cuba"); cakap("t0", .8); tunggu(.5); LT = []
for i, S, masa in (("t1", "abcde", 12.), ("t2", "ABCDE", 13.5)):
    a = t; cakap(i, .4); tunggu(-D(i)+.5); c = round(t, 3); tl = []
    for h in S: d = pen(h, 5.4, .62); tl.append([h, round(t, 3), round(t+d, 3)]); tunggu(d+.16)
    t = max(t, MULA[i]+D(i)); tunggu(.5); LT.append(dict(mula=round(a, 3), contoh=tl, masa=[round(t, 3), round(t+masa, 3)])); tunggu(masa+.3)
    LT[-1]["tamat"] = round(t, 3)
cakap("t3", .3); tunggu(.6)
# 9 penutup
babak("tutup"); cakap("z1", .9); cakap("z2", .5); tunggu(.5); babak("tutup2"); cakap("z3", .3); tunggu(5.8); TAMAT = round(np.ceil(t*30)/30, 4); babak("tamat")
VI = {"a": (.95, .10), "e": (.52, .55), "i": (.34, .90), "o": (.62, -.75), "u": (.34, -1.0), "m": (0, 0), "b": (0, 0), "p": (0, 0), "f": (.10, .2), "v": (.10, .2), "w": (.22, -.8), "y": (.25, .6), "l": (.34, .25), "n": (.24, .25), "t": (.22, .3), "d": (.24, .3), "s": (.18, .45), "j": (.24, .1), "c": (.22, .1), "r": (.32, .1), "h": (.40, .1), "k": (.30, .1), "g": (.30, .1), "z": (.18, .4), "q": (.3, 0)}
PJ = {**{c: 1.0 for c in "aeiou"}, **{c: .55 for c in "mbp"}}; out = {}
for i, m in MULA.items():
    f = f"h_{i[-1].lower()}" if i[:6] in ("kecil_", "besar_") else i; d = J[f]; x, fs = sf.read(f"{K}/{f}.wav"); n = int(d["tempoh"]*60)+1; q0 = fs//60; e = np.array([np.sqrt((x[max(0, q*q0-q0//2):q*q0+q0]**2).mean()+1e-12) for q in range(n)]); e = np.clip(e/np.percentile(e, 88), 0, 1.15)**.55; e[e < .12] = 0
    A = np.zeros(n); L = np.zeros(n)
    for w, s, u in d["kata"]:
        h = [c for c in w.lower().replace("ng", "g").replace("ny", "n").replace("sy", "s") if c in VI] or ["a"]; b = np.array([PJ.get(c, .5) for c in h]); q = np.concatenate([[0], np.cumsum(b)/b.sum()])*u+s
        for c, a, z in zip(h, q, q[1:]): r = slice(max(0, round((a-.03)*60)), max(0, round((z-.03)*60))+1); A[r] = VI[c][0]; L[r] = VI[c][1]
    A = gaussian_filter1d(A, 1.25)*np.clip(e*1.1, 0, 1); A = gaussian_filter1d(A, .7); L = gaussian_filter1d(L, 2.2)
    out[i] = dict(w=d["w"], fail=f, teks=d["teks"], mula=m, tamat=round(m+d["tempoh"], 3), kata=[[w, round(m+s, 3), round(m+s+u, 3)] for w, s, u in d["kata"]], mulut=[[round(float(a), 2), round(float(b), 2)] for a, b in zip(A, L)])
q = sorted(out.items(), key=lambda v: v[1]["mula"])
for (a, x), (b, y) in zip(q, q[1:]): assert x["tamat"] < y["mula"]+.02, ("bertindih", a, b, x["tamat"], y["mula"])
json.dump(dict(tamat=TAMAT, babak=BB, klip=out, huruf=HR, ibu=ibu, demo=DM, kuiz=KZ, latihan=LT), open("src/jadual.json", "w"), ensure_ascii=False, separators=(",", ":")); print(BB); print("TAMAT", TAMAT, int(TAMAT//60), "min", round(TAMAT % 60, 1), "s")
