"""Suara Amir dan Aisyah serentak. python gabung.py KERJA APLIKASI (selepas enjin/audio/1_suara.py). Tempo kedua-duanya disamakan, kemudian dicampur kiri-kanan ke satu fail."""
import asyncio, json, os, subprocess, sys, numpy as np, edge_tts, soundfile as sf
from importlib.util import spec_from_file_location as sf_, module_from_spec as mo
K, APP = sys.argv[1:3]; p = sf_("naskhah", f"{APP}/sumber/naskhah.py"); N = mo(p); p.loader.exec_module(N); PX = os.environ.get("HTTPS_PROXY"); J = json.load(open(f"{K}/kata.json")); os.makedirs(f"{K}/gab", exist_ok=True)
arab = lambda t: any("\u0600" <= c <= "\u06ff" for c in t)
V = lambda t: ((N.AH, -46, 14, 1.22), (N.AZ, -46, 12, 1.15)) if arab(t) else (N.SUARA["amir"], N.SUARA["aisyah"])
async def tts(f, t, v):
    a, r, q, _ = v
    if os.path.exists(f) and os.path.getsize(f): return
    for c in range(8):
        try:
            async with asyncio.timeout(20):
                b = b""
                async for m in edge_tts.Communicate(t, a, rate=f"{r:+d}%", pitch=f"{q:+d}Hz", proxy=PX).stream():
                    if m["type"] == "audio": b += m["data"]
            assert b; open(f, "wb").write(b); return
        except Exception as e: err = e; await asyncio.sleep(1.5*(c+1))
    raise err
async def semua(): await asyncio.gather(*[tts(f"{K}/gab/{i}_{n}.mp3", t, v) for i, t in N.GAB.items() for n, v in enumerate(V(t))])

LB = [(a, -48, q, k) for a, _, q, k in (N.SUARA["amir"], N.SUARA["aisyah"])]
V0 = V; pil = lambda i, t: LB if i in N.LAMBAT else V0(t)
async def semua(): await asyncio.gather(*[tts(f"{K}/gab/{i}{'L' if i in N.LAMBAT else ''}_{n}.mp3", t, v) for i, t in N.GAB.items() for n, v in enumerate(pil(i, t))])
asyncio.run(semua())
def baca(f, k, tempo=1):
    fl = f"asetrate={round(24000*k)},aresample=48000"+(f",atempo={tempo:.4f}" if tempo != 1 else ""); x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", fl, "-f", "f64le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float64).copy()
    q = np.abs(x) > .012*np.abs(x).max(); a, b = np.argmax(q), len(q)-np.argmax(q[::-1]); return x[max(0, a-480):min(len(x), b+2400)]
rms = lambda x: x*.1/np.sqrt((x**2).mean())
for i, t in N.GAB.items():
    if i in N.SUKU: continue
    va, vb = pil(i, t); I = i+("L" if i in N.LAMBAT else ""); a = baca(f"{K}/gab/{I}_0.mp3", va[3]); b = baca(f"{K}/gab/{I}_1.mp3", vb[3]); L = (len(a)*len(b))**.5; ta, tb = (float(np.clip(q/L, .72, 1.38)) for q in (len(a), len(b))); a = baca(f"{K}/gab/{I}_0.mp3", va[3], ta); b = baca(f"{K}/gab/{I}_1.mp3", vb[3], tb); n = max(len(a), len(b)); x = np.zeros(n); x[:len(a)] += rms(a); x[:len(b)] += rms(b)*1.05
    x = rms(x); x *= min(1, .95/np.abs(x).max()); f = 1200; x[-f:] *= np.linspace(1, 0, f); sf.write(f"{K}/{i}.wav", x.astype(np.float32), 48000); w = t.replace("!", "").split(); L = np.array([len(q)+1 for q in w]); e = np.concatenate([[0], np.cumsum(L)/L.sum()])*(n/48000)
    d = next((s for s in N.B+N.LEPAS if s[0] == i)); J[i] = dict(w="bersama", teks=d[3] if len(d) > 3 else t, tempoh=n/48000, kata=[[q, float(s), float(z-s)] for q, s, z in zip(w, e, e[1:])]); print(i, round(n/48000, 2), "tempo %.2f %.2f" % (ta, tb))
# suku kata: "Bu ... rung ... Burung!" daripada sebutan perlahan kedua-dua suara
def tenaga(x, w=480): return np.array([np.sqrt((x[a:a+2*w]**2).mean()) for a in range(0, len(x)-2*w, w)])
def tempo(x, r): return x if abs(r-1) < .01 else np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f64le", "-ar", "48000", "-ac", "1", "-i", "-", "-af", f"atempo={float(np.clip(r, .6, 1.8)):.4f}", "-f", "f64le", "-"], input=x.tobytes(), capture_output=True, check=True).stdout, np.float64).copy()
def pudar(x, a=240, b=960): x = x.copy(); x[:a] *= np.linspace(0, 1, a); x[-b:] *= np.linspace(1, 0, b); return x
async def suku(): await asyncio.gather(*[tts(f"{K}/gab/{i}_s{n}.mp3", N.GAB[i], v) for i in N.SUKU for n, v in enumerate(LB)])
asyncio.run(suku())
for i, (p, q) in N.SUKU.items():
    bh = []
    for n, v in enumerate(LB):
        x = baca(f"{K}/gab/{i}_s{n}.mp3", v[3]); e = tenaga(x); m = len(e); u = np.where(e > .25*e.max())[0]; a, z = u[0], u[-1]; r = range(a+int((z-a)*.22), a+int((z-a)*.62)); c = min(r, key=lambda j: e[j]); c = (c+1)*480; bh.append((pudar(x[:c]), pudar(x[c:]), pudar(x))); print(i, n, "belah %.2f / %.2f s" % (c/48000, len(x)/48000))
    out = []; w = []; t0 = 0
    for j, (nm, jeda, reg) in enumerate(((p, .30, .82), (q, .42, .86), (p+q, .10, .95))):
        a, b = bh[0][j], bh[1][j]; L = (len(a)*len(b))**.5/reg; a, b = tempo(a, len(a)/L), tempo(b, len(b)/L); n = max(len(a), len(b)); y = np.zeros(n); y[:len(a)] += rms(a); y[:len(b)] += rms(b); out += [rms(y), np.zeros(int(jeda*48000))]; w.append([nm, t0, n/48000]); t0 += n/48000+jeda
    x = np.concatenate(out); x *= min(1, .95/np.abs(x).max()); sf.write(f"{K}/{i}.wav", x.astype(np.float32), 48000); d = next(s for s in N.B if s[0] == i); J[i] = dict(w="bersama", teks=d[3], tempoh=len(x)/48000, kata=w); print(i, round(t0, 2), w)
# huruf Ba dan Ta: ambil satu suku kata bersih, kemudian panjangkan
for i in N.PENDEK:
    x = baca(f"{K}/{i}.mp3", 1); e = tenaga(x); h = range(int(.20/.01), min(len(e)-2, int(.46/.01))); c = min(h, key=lambda j: e[j]) if e[h.start:h.stop].min() < .55*e.max() else h.stop; x = pudar(x[:(c+1)*480], 240, 2400); x = tempo(x, .62); x = rms(x); x *= min(1, .95/np.abs(x).max()); sf.write(f"{K}/{i}.wav", x.astype(np.float32), 48000); J[i].update(tempoh=len(x)/48000, kata=[[J[i]["kata"][0][0], 0., len(x)/48000]]); print(i, "huruf", round(len(x)/48000, 2))
json.dump(J, open(f"{K}/kata.json", "w"), ensure_ascii=False, indent=0)
