"""python 1_suara.py KERJA : klip edge-tts (ms-MY-OsmanNeural), hangatkan, susun -> suara.wav + jadual.json"""
import asyncio, json, os, subprocess, sys, edge_tts, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
from skrip import BARIS, V0, EKOR, SEBUT, TULIS, PENDEK
if os.environ.get('PENDEK'): BARIS = [(*b[:4], PENDEK[b[0]]) for b in BARIS if b[0] in PENDEK]; V0, EKOR = 1.0, 4.4
K = sys.argv[1]; os.makedirs(K+"/klip", exist_ok=True); SR = 48000; X = .965          # X: nada+forman turun sedikit supaya lebih matang
async def jana(sem, i, t, r, p):
    f = f"{K}/klip/{i}"; kunci = [SEBUT(t), r, p]
    if os.path.exists(f+".json") and json.load(open(f+".json"))["kunci"] == kunci: return
    async with sem:
        for k in range(8):
            try:
                w = []; b = b""
                async for c in edge_tts.Communicate(SEBUT(t), "ms-MY-OsmanNeural", rate=f"{r:+d}%", pitch=f"{p:+d}Hz", proxy=os.environ.get("HTTPS_PROXY"), boundary="WordBoundary").stream():
                    if c["type"] == "audio": b += c["data"]
                    elif c["type"] == "WordBoundary": w.append((c["offset"]/1e7, c["duration"]/1e7, c["text"]))
                assert w and b; open(f+".mp3", "wb").write(b); json.dump(dict(kunci=kunci, kata=w), open(f+".json", "w"), ensure_ascii=False); return
            except Exception as e: print("cuba lagi", i, repr(e)[:80]); await asyncio.sleep(1+k)
        raise SystemExit("gagal "+i)
async def semua():
    sem = asyncio.Semaphore(4); await asyncio.gather(*[jana(sem, i, t, r, p) for i, t, r, p, _ in BARIS])
asyncio.run(semua())
hp = lambda x, f, n=2: sosfilt(butter(n, f, "hp", fs=SR, output="sos"), x); lp = lambda x, f, n=2: sosfilt(butter(n, f, "lp", fs=SR, output="sos"), x)
t = V0; J, L = [], []
for i, teks, r, p, jeda in BARIS:
    af = f"aresample={SR},asetrate={int(SR*X)},aresample={SR},atempo={1/X:.5f}"
    x = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{K}/klip/{i}.mp3","-af",af,"-ac","1","-f","f32le","-"], capture_output=True, check=True).stdout, np.float32).astype(float)
    k = np.where(np.abs(x) > .010)[0]; a = max(0, k[0]-int(.03*SR)); x = x[a:k[-1]+int(.16*SR)].copy()
    n = int(.012*SR); x[:n] *= np.linspace(0, 1, n); n = int(.12*SR); x[-n:] *= np.linspace(1, 0, n)
    x *= .10/np.sqrt((x[np.abs(x) > .01]**2).mean())
    J.append(dict(id=i, mula=round(t, 3), tamat=round(t+len(x)/SR, 3), teks=TULIS(teks), kata=[(round(t+max(0, q-a/SR), 3), round(d, 3), w) for q, d, w in json.load(open(f"{K}/klip/{i}.json"))["kata"]]))
    L.append((t, x)); t += len(x)/SR+jeda
T = round(J[-1]["tamat"]+EKOR, 1); y = np.zeros(int(T*SR)+SR)
for a, x in L: a = int(a*SR); y[a:a+len(x)] += x
y = hp(y, 60); y += .40*lp(y, 180, 1)-.14*hp(y, 7500, 1)                                # dada lebih hangat, desis lembut
rg = np.random.default_rng(5); n = int(.7*SR); q = np.arange(n)/SR; ir = lp(hp(rg.standard_normal(n)*np.exp(-q*9)*(q > .012), 250), 4200); ir /= np.sqrt((ir**2).sum())
y += .07*fftconvolve(y, ir)[:len(y)]; y = np.tanh(y*1.3)/1.3; y = y[:int(T*SR)]
wavfile.write(f"{K}/suara.wav", SR, (y/np.abs(y).max()*.85).astype(np.float32)); json.dump(dict(T=T, baris=J), open(f"{K}/jadual.json", "w"), ensure_ascii=False, indent=0)
print("T", T); [print(b["id"], b["mula"], b["tamat"], b["teks"]) for b in J]
