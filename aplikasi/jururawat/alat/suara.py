"""python suara.py <pesakit|luka> <kerja>  -> <kerja>/<id>.wav (48 kHz) + kata.json  (suara komputer ms-MY Yasmin)"""
import asyncio, json, os, subprocess, sys, numpy as np, edge_tts, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from naskhah import VIDEO
V, K = sys.argv[1:3]; os.makedirs(K, exist_ok=True); PX = os.environ.get("HTTPS_PROXY"); G = asyncio.Semaphore(4); SUARA, R, P = "ms-MY-YasminNeural", -6, 0
SEBUT = {"Maslow’s Hierarchy of Needs": "Maslow’s Haierarki of Nids", "Self-Actualisation": "Self ek-chual-lai-zation", "Patient Behaviour": "Peshent Bihevyer", "Ineffective Adaptation": "Ini-fektif Adapteisyen", "Surgical Wound Classification": "Surjikel Wuun Klassifikeisyen", "dirty": "derti", "Generalised": "Jenerelaist"}   # ejaan bunyi untuk istilah Inggeris
def sebut(t):
    for a, b in SEBUT.items(): t = t.replace(a, b)
    return t
B = [(f"{s}_{i}", sebut(b[2] if len(b) > 2 else b[0]), b[0], b[1]) for s, L in VIDEO[V] for i, b in enumerate(L)]
async def satu(i, t):
    ck = f"{K}/{i}.kata"; tanda = [SUARA, R, P, t]
    if os.path.exists(ck) and (q := json.load(open(ck)))[0] == tanda: return i, q[1]
    for c in range(7):
        try:
            a, kt = b"", []
            async with G, asyncio.timeout(25):
                async for m in edge_tts.Communicate(t, SUARA, rate=f"{R:+d}%", pitch=f"{P:+d}Hz", proxy=PX, boundary="WordBoundary").stream():
                    if m["type"] == "audio": a += m["data"]
                    elif m["type"] == "WordBoundary": kt.append([m["text"], m["offset"]/1e7, m["duration"]/1e7])
            assert a and kt; open(f"{K}/{i}.mp3", "wb").write(a); json.dump([tanda, kt], open(ck, "w")); return i, kt
        except Exception as e: await asyncio.sleep(1.5*(c+1)); err = e
    raise err
async def main():
    h = dict(await asyncio.gather(*[satu(i, t) for i, t, *_ in B])); out = {}; J = 0
    for i, t, ms, en in B:
        x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{K}/{i}.mp3", "-ar", "48000", "-f", "f64le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float64).copy(); q = np.abs(x) > .012*np.abs(x).max(); a, b = np.argmax(q), len(q)-np.argmax(q[::-1]); a = max(0, a-1200); b = min(len(x), b+3600); x = x[a:b]; x *= .1/np.sqrt((x**2).mean()); x *= min(1, .95/np.abs(x).max()); f = min(len(x), 960); x[:240] *= np.linspace(0, 1, 240); x[-f:] *= np.linspace(1, 0, f); sf.write(f"{K}/{i}.wav", x.astype(np.float32), 48000); out[i] = dict(ms=ms, en=en, tempoh=len(x)/48000, kata=[[c, round(s-a/48000, 3), round(s-a/48000+d, 3)] for c, s, d in h[i]]); J += len(x)/48000
    json.dump(out, open(f"{K}/kata.json", "w"), ensure_ascii=False, indent=0); print(V, len(B), "ayat", round(J, 1), "s")
asyncio.run(main())
