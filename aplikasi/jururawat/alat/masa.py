"""python masa.py <pesakit|luka> <kerja> : garis masa -> jururawat/<v>/masa.json, <kerja>/suara.wav dan sari kata .srt"""
import json, sys, os, numpy as np, soundfile as sf
V, K = sys.argv[1:3]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", V); os.makedirs(D, exist_ok=True); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from naskhah import VIDEO
Q = json.load(open(K+"/kata.json")); AWAL = dict(pesakit=5.2, luka=5.2)[V]; EKOR = 1.15; JEDA = .42; KEPALA = .9; AKHIR = 8.0
LAMBAT = {"s4_2": .8, "s1_1": .6, "w0_3": .7}; t = AWAL; sk = {}; ay = {}; sub = []
for n, (s, L) in enumerate(VIDEO[V]):
    a = 0 if n == 0 else t; t = t if n == 0 else t+KEPALA
    for i in range(len(L)):
        k = f"{s}_{i}"; q = Q[k]; d = q["tempoh"]; ay[k] = dict(a=round(t, 3), z=round(t+d, 3), en=q["en"], kata=[[w, round(t+x, 3), round(t+y, 3)] for w, x, y in q["kata"]]); e = q["en"]
        # sari kata: paling banyak ~88 aksara setiap paparan
        P = [e]
        while any(len(p) > 88 for p in P):
            N = []
            for p in P:
                if len(p) <= 88: N.append(p); continue
                m = len(p)/2; C = [j+1 for j, c in enumerate(p[:-1]) if c in ",:;" and p[j+1] == " " and abs(j-m) < len(p)*.28] or [j for j in range(len(p)) if p[j] == " " and p[j+1:].split(" ")[0] in ("and", "but", "that", "to", "because", "than", "such", "in", "of", "even", "about") and abs(j-m) < len(p)*.22] or [j for j, c in enumerate(p) if c == " "]; c = min(C, key=lambda j: abs(j-m)); N += [p[:c].strip(), p[c:].strip()]
            P = N
        tot = sum(len(p) for p in P); x = t
        for p in P: y = x+d*len(p)/tot; sub.append([round(x-.05, 3), round(y+(.25 if p is P[-1] else -.0), 3), p]); x = y
        t += d+LAMBAT.get(k, JEDA)
    t += EKOR-JEDA; sk[s] = [round(a, 3), round(t, 3)]
T = round((t+AKHIR)*30)/30; sk["tamat"] = [round(t, 3), T]; json.dump(dict(tempoh=T, sk=sk, ay=ay, sub=sub), open(D+"/masa.json", "w"), ensure_ascii=False)
x = np.zeros(round(T*48000), np.float32)
for k, q in ay.items(): w, _ = sf.read(f"{K}/{k}.wav", dtype="float32"); o = round(q["a"]*48000); x[o:o+len(w)] += w
sf.write(K+"/suara.wav", x, 48000); f = lambda s: f"{int(s//3600):02d}:{int(s//60%60):02d}:{int(s%60):02d},{int(s*1000%1000):03d}"; open(f"{D}/sarikata_en.srt", "w").write("\n".join(f"{i+1}\n{f(a)} --> {f(z)}\n{s}\n" for i, (a, z, s) in enumerate(sub)))
print(V, T, "s", T/60, sk)
