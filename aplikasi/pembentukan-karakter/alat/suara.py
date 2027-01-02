"""python suara.py <kerja> [naskhah|naskhah2]: jana suara (edge-tts ms-MY) + masa.json bagi setiap video (masa babak, baris, perkataan, gerak mulut)."""
import asyncio, json, os, subprocess, sys, numpy as np, edge_tts, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import importlib; NM = sys.argv[2] if len(sys.argv) > 2 else "naskhah"; sys.path.insert(0, os.path.dirname(os.path.abspath(NM))) if "/" in NM else 0; V = importlib.import_module(os.path.basename(NM).removesuffix(".py")).V
K = sys.argv[1]; os.makedirs(K, exist_ok=True); PX = os.environ.get("HTTPS_PROXY"); Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"; SR, FPS = 48000, 30
# suara, kadar %, nada Hz, nisbah sampel semula (>1 = lebih muda)
W = dict(kiki=(Y, -17, 22, 1.11), ibu=(Y, -8, -2, .96), cikgu=(Y, -8, 6, 1), makcik=(Y, -6, -14, .92), aina=(Y, -25, 14, 1.17), mei=(Y, -24, 26, 1.2), adam=(O, -24, 16, 1.24), kavi=(O, -24, 4, 1.21), ayah=(O, -10, -4, .97), pakcik=(O, -8, 6, 1), jiran=(O, -12, -10, .94), kuman=(O, -14, 30, 1.34),
 abang=(O, -14, 6, 1.07), adik=(Y, -22, 32, 1.28), hana=(Y, -24, 4, 1.18), nenek=(Y, -20, -20, .88), mentol=(O, -14, 26, 1.28),
 deta=(Y, -16, 12, 1.1), emir=(O, -24, 20, 1.22), liwei=(O, -24, 8, 1.27), danial=(O, -24, 24, 1.28), datuk=(O, -18, -16, .9),
 aina_j=(Y, -6, 0, 1), farmasi=(O, -7, 4, 1.03), pendidik=(Y, -6, -12, .95), biomed=(O, -8, -8, .94), luka=(Y, -7, 14, 1.06), infeksi=(O, -8, 12, 1.08), terapi=(Y, -6, 24, 1.09), pengurus=(Y, -7, -20, .91), wad=(O, -7, 0, .99))
FX = dict(deta="aecho=0.9:0.85:8|15:0.34|0.2,")  # sedikit gema logam untuk robot
G = asyncio.Semaphore(5)
async def satu(i, w, t):
    v, r, p, _ = W[w]; ck = f"{K}/{i}.kata"; tanda = [v, r, p, t]
    if os.path.exists(ck) and (q := json.load(open(ck)))[0] == tanda: return
    for c in range(7):
        try:
            a, kt = b"", []
            async with G, asyncio.timeout(25):
                async for m in edge_tts.Communicate(t, v, rate=f"{r:+d}%", pitch=f"{p:+d}Hz", proxy=PX, boundary="WordBoundary").stream():
                    if m["type"] == "audio": a += m["data"]
                    elif m["type"] == "WordBoundary": kt.append([m["text"], m["offset"]/1e7, m["duration"]/1e7])
            assert a and kt; open(f"{K}/{i}.mp3", "wb").write(a); json.dump([tanda, kt], open(ck, "w")); return
        except Exception as e: err = e; await asyncio.sleep(1.5*(c+1))
    raise err
def proses(i, w):
    k = W[w][3]; x = np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", f"{K}/{i}.mp3", "-af", (f"asetrate={round(24000*k)}," if k != 1 else "")+FX.get(w, "")+f"aresample={SR}", "-f", "f64le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float64).copy()
    q = np.abs(x) > .012*np.abs(x).max(); a = max(0, np.argmax(q)-900); b = min(len(x), len(q)-np.argmax(q[::-1])+2600); x = x[a:b]; x *= .1/np.sqrt((x**2).mean()); x *= min(1, .95/np.abs(x).max()); x[:240] *= np.linspace(0, 1, 240); x[-960:] *= np.linspace(1, 0, 960)
    return x, [[c, round(s/k-a/SR, 3), round((s+d)/k-a/SR, 3)] for c, s, d in json.load(open(f"{K}/{i}.kata"))[1]]
SEMUA = ("adam", "aina", "mei", "kavi")
async def main():
    J = []
    for v, d in V.items():
        for b in d["babak"]:
            for n, l in enumerate(b[2]):
                t = (l[2] if len(l) > 2 else {}).get("sebut", l[1]); J += [(f"{v}_{b[0]}_{n}_{w}", w, t) for w in (SEMUA if l[0] == "semua" else (l[0],))]
    await asyncio.gather(*[satu(*j) for j in J])
    for v, d in V.items():
        T, bb, trek = 0.0, [], []
        for b in d["babak"]:
            t = T+(.9 if b[0][0] == "s" else .6); L = []
            for n, l in enumerate(b[2]):
                o = l[2] if len(l) > 2 else {}; ws = SEMUA if l[0] == "semua" else (l[0],); R = [proses(f"{v}_{b[0]}_{n}_{w}", w) for w in ws]; x = np.zeros(max(len(r[0]) for r in R)+1500*(len(R)-1))
                for j, r in enumerate(R): x[j*500:j*500+len(r[0])] += r[0]*(.5 if len(R) > 1 else 1)
                dur = len(x)/SR; e = np.array([np.sqrt((x[int(f*SR/FPS):int((f+1)*SR/FPS)+1]**2).mean()) for f in range(int(dur*FPS)+1)]); e = np.clip(np.convolve(np.nan_to_num(e), [.25, .5, .25], "same")/.16, 0, 1)
                L.append(dict(w=l[0], teks=l[1], a=round(t, 3), z=round(t+dur, 3), kata=[[c, round(t+p, 3), round(t+q, 3)] for c, p, q in R[0][1]], mulut=[round(float(q), 2) for q in e], **({"besar": o["besar"]} if "besar" in o else {}))); trek.append((t, x)); t += dur+o.get("jeda", .38)
            Z = t+.35; bb.append(dict(id=b[0], nama=b[1], a=round(T, 3), z=round(Z, 3), L=L, **(b[3] if len(b) > 3 else {}))); T = Z
        D = np.ceil(T*FPS)/FPS; x = np.zeros(int(D*SR)+SR)
        for t, y in trek: i = int(t*SR); x[i:i+len(y)] += y
        sf.write(f"{K}/{v}.wav", x[:int(D*SR)].astype(np.float32), SR); os.makedirs(f"{K}/m", exist_ok=True); json.dump(dict(id=v, tajuk=d["tajuk"], nilai=d["nilai"], warna=d["warna"], tempoh=D, babak=bb, **{q: d[q] for q in ("baris", "label", "ulangT", "nilaiT", "narator", "cip", "sumber", "pelakon") if q in d}), open(f"{K}/m/{v}.json", "w"), ensure_ascii=False); print(v, round(D, 1), "s", len(trek), "baris")
asyncio.run(main())
