"""Sebutan perlahan ikut suku kata (s1..s10): sela pendek disisipkan pada titik paling senyap di antara suku kata, dan masa setiap perkataan disimpan.
python sukukata.py KERJA APLIKASI   (selepas 1_suara.py dan 2_jadual.py) -> KERJA/s*.wav + APLIKASI/sumber/baca.json"""
import json, os, sys, shutil, hashlib, numpy as np, soundfile as sf
K, A = sys.argv[1:3]; J = json.load(open(f"{K}/kata.json")); JD = json.load(open(f"{A}/sumber/jadual.json")); O = f"{A}/sumber/baca.json"; lama = json.load(open(O)).get("tanda", {}) if os.path.exists(O) else {}
SUKU = ["te-lur", "men-te-ga", "gu-la", "e-sen va-ni-la", "te-pung gan-dum", "be-lon", "to-peng", "kek", "tro-li", "kaun-ter"]; SELA = .20; SR = 48000
BR = {**{c: 1.0 for c in "aeiou"}}; berat = lambda s: sum(BR.get(c, .55) for c in s.replace("ng", "g")); md = lambda f: hashlib.md5(open(f, "rb").read()).hexdigest(); S = []; T = {}
for i, w in enumerate(SUKU, 1):
    f, a = f"{K}/s{i}.wav", f"{K}/asal_s{i}.wav"
    if not os.path.exists(a) or md(f) != lama.get(f"s{i}"): shutil.copy(f, a)
    x, _ = sf.read(a); h = 240; e = np.sqrt(np.convolve(x**2, np.ones(h*4)/h/4, "same"))[::h]; potong = [0]; L = w.split()
    kt = [0]
    for _, m, u in J[f"s{i}"]["kata"][1:]: g = slice(int((m-.10)*200), int((m+.45)*200)); kt.append(g.start+int(np.argmin(e[g])))
    kt.append(len(e))
    for q, kata in enumerate(L):
        on = np.flatnonzero(e[kt[q]:kt[q+1]] > .16*e.max()); m, u = (kt[q]+on[0])/200, (on[-1]-on[0])/200
        if q: potong.append(kt[q]*h)
        sk = kata.split("-"); b = np.cumsum([berat(s) for s in sk]); b = b/b[-1]
        for c in b[:-1]: p = m+c*u; g = slice(int((p-.14)*200), int((p+.14)*200)); wt = e[g]*(1+.5*np.abs(np.linspace(-1, 1, len(e[g])))); potong.append((g.start+int(np.argmin(wt)))*h)
    potong.append(len(x)); y = []; t = []; n = 0
    for p, q in zip(potong, potong[1:]):
        z = x[p:q].copy(); r = min(720, len(z)//4); z[:r] *= np.linspace(0, 1, r); z[-r:] *= np.linspace(1, 0, r); t.append([round(n/SR, 3), round((n+len(z))/SR, 3)]); y += [z, np.zeros(int(SELA*SR))]; n += len(z)+int(SELA*SR)
    y = np.concatenate(y[:-1]); sf.write(f, y.astype(np.float32), SR); T[f"s{i}"] = md(f); S.append(t); print(w, [round(b-a, 2) for a, b in t], round(len(y)/SR, 2))
V = {q[0]: q[1] for q in JD["video"]}; bul = lambda k, o=0: [[w, round(a-o, 2), round(b-o, 2)] for w, a, b in k]; g = lambda i: [[w, s, s+u] for w, s, u in J[i]["kata"]]
json.dump(dict(tanda=T, sukuKata=[[k.split("-") for k in w.split()] for w in SUKU], suku=S, a=[bul(JD["klip"][f"a{i}"]["kata"], V[f"a{i}"]) for i in range(1, 7)], d=[bul(g(f"d{i}")) for i in range(1, 7)], p=[bul(g(f"p{i}")) for i in range(1, 7)], teks={i: q["teks"] for i, q in J.items()}), open(O, "w"), ensure_ascii=False, separators=(",", ":"))
