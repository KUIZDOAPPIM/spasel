"""Suara Angin dan Matahari serentak. python gabung.py KERJA APLIKASI (selepas enjin/audio/1_suara.py). Tempo semuanya disamakan, kemudian dicampur kiri-kanan ke satu fail."""
import asyncio, json, os, subprocess, sys, numpy as np, edge_tts, soundfile as sf
from importlib.util import spec_from_file_location as sf_, module_from_spec as mo
K, APP = sys.argv[1:3]; p = sf_("naskhah", f"{APP}/sumber/naskhah.py"); N = mo(p); p.loader.exec_module(N); PX = os.environ.get("HTTPS_PROXY"); J = json.load(open(f"{K}/kata.json")); os.makedirs(f"{K}/gab", exist_ok=True)
V = lambda t: [N.SUARA[w] for w in (("ravi", "mei") if t.startswith("Saya") else ("angin", "matahari"))]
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
asyncio.run(semua())
def baca(f, k, tempo=1):
    fl = f"asetrate={round(24000*k)},aresample=48000"+(f",atempo={tempo:.4f}" if tempo != 1 else ""); x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", fl, "-f", "f64le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float64).copy()
    q = np.abs(x) > .012*np.abs(x).max(); a, b = np.argmax(q), len(q)-np.argmax(q[::-1]); return x[max(0, a-480):min(len(x), b+2400)]
rms = lambda x: x*.1/np.sqrt((x**2).mean())
for i, t in N.GAB.items():
    v = V(t); X = [baca(f"{K}/gab/{i}_{n}.mp3", q[3]) for n, q in enumerate(v)]; L = float(np.exp(np.mean([np.log(len(x)) for x in X]))); tp = [float(np.clip(len(x)/L, .72, 1.38)) for x in X]
    X = [baca(f"{K}/gab/{i}_{n}.mp3", q[3], tp[n]) for n, q in enumerate(v)]; n = max(map(len, X)); x = np.zeros(n)
    for q, g in zip(X, (1, 1.05, .8)): x[:len(q)] += rms(q)*g
    x = rms(x); x *= min(1, .95/np.abs(x).max()); f = 1200; x[-f:] *= np.linspace(1, 0, f); sf.write(f"{K}/{i}.wav", x.astype(np.float32), 48000); w = t.replace("!", "").split(); L = np.array([len(q)+1 for q in w]); e = np.concatenate([[0], np.cumsum(L)/L.sum()])*(n/48000)
    J[i] = dict(w="bersama", teks=t, tempoh=n/48000, kata=[[q, float(s), float(z-s)] for q, s, z in zip(w, e, e[1:])]); print(i, round(n/48000, 2), "tempo", [round(q, 2) for q in tp])
json.dump(J, open(f"{K}/kata.json", "w"), ensure_ascii=False, indent=0)
