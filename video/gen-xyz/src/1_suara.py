"""python 1_suara.py KERJA : klip edge-tts (ms-MY-OsmanNeural), hangatkan, susun -> suara.wav + jadual.json"""
import asyncio, json, os, subprocess, sys, edge_tts, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
from skrip import BARIS, V0, EKOR, SEBUT, TULIS
K = sys.argv[1]; os.makedirs(K+"/klip", exist_ok=True); SR = 48000; X = .985          # nada+forman turun sedikit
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
def padat(x, had=.20):
    # pendekkan senyap di dalam klip supaya tempo rapat; pulangkan peta masa lama -> baharu
    h = int(.01*SR); e = np.sqrt(np.convolve(x**2, np.ones(2*h)/(2*h), 'same')) < .006; d = np.diff(np.r_[0, e.astype(int), 0]); buang = np.zeros(len(x), bool)
    for a, b in zip(np.where(d == 1)[0], np.where(d == -1)[0]):
        if b-a > had*SR: m = a+int(had*SR*.6); buang[m:m+(b-a)-int(had*SR)] = True
    peta = np.cumsum(~buang)/SR; y = x.copy(); n = int(.006*SR)
    for a in np.where(np.diff(buang.astype(int)) == 1)[0]: y[a-n:a+1] *= np.linspace(1, 0, n+1)
    for a in np.where(np.diff(buang.astype(int)) == -1)[0]: y[a+1:a+1+n] *= np.linspace(0, 1, n)
    return y[~buang], lambda q: float(peta[min(max(int(q*SR), 0), len(x)-1)])
for i, teks, r, p, jeda in BARIS:
    af = f"aresample={SR},asetrate={int(SR*X)},aresample={SR},atempo={1/X:.5f}"
    x = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{K}/klip/{i}.mp3","-af",af,"-ac","1","-f","f32le","-"], capture_output=True, check=True).stdout, np.float32).astype(float)
    k = np.where(np.abs(x) > .010)[0]; a = max(0, k[0]-int(.03*SR)); x, pm = padat(x[a:k[-1]+int(.16*SR)].copy(), .36 if i in ("b2", "b3") else .20)
    n = int(.012*SR); x[:n] *= np.linspace(0, 1, n); n = int(.12*SR); x[-n:] *= np.linspace(1, 0, n)
    x *= .10/np.sqrt((x[np.abs(x) > .01]**2).mean())
    J.append(dict(id=i, mula=round(t, 3), tamat=round(t+len(x)/SR, 3), teks=TULIS(teks), kata=[(round(t+pm(q-a/SR), 3), round(pm(q-a/SR+d)-pm(q-a/SR), 3), w) for q, d, w in json.load(open(f"{K}/klip/{i}.json"))["kata"]]))
    L.append((t, x)); t += len(x)/SR+jeda
T = round(J[-1]["tamat"]+EKOR, 1); y = np.zeros(int(T*SR)+SR)
for a, x in L: a = int(a*SR); y[a:a+len(x)] += x
y = hp(y, 60); y += .22*lp(y, 180, 1)+.10*hp(y, 3500, 1)                                # hangat tetapi terang
rg = np.random.default_rng(5); n = int(.7*SR); q = np.arange(n)/SR; ir = lp(hp(rg.standard_normal(n)*np.exp(-q*9)*(q > .012), 250), 4200); ir /= np.sqrt((ir**2).sum())
y += .03*fftconvolve(y, ir)[:len(y)]; y = np.tanh(y*1.9)/1.9; y = y[:int(T*SR)]
wavfile.write(f"{K}/suara.wav", SR, (y/np.abs(y).max()*.85).astype(np.float32)); json.dump(dict(T=T, baris=J), open(f"{K}/jadual.json", "w"), ensure_ascii=False, indent=0)
print("T", T); [print(b["id"], b["mula"], b["tamat"], b["teks"]) for b in J]
