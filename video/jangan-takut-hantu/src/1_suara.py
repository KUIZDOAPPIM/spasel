"""Jana klip suara (edge-tts, ms-MY-OsmanNeural), dalamkan dan proses mengikut gaya."""
import asyncio, json, os, subprocess, sys
import edge_tts, numpy as np
from scipy.io import wavfile
from scipy.signal import lfilter, butter, sosfilt
from skrip import BARIS
K = sys.argv[1]; os.makedirs(K, exist_ok=True); SR = 48000
LAIN = [("nama1", "Aiman.", "-40%", "+0Hz"), ("nama2", "Aiman, mari sini.", "-35%", "+0Hz")]

async def jana(sem, id_, t, r, p, v):
    f = f"{K}/{id_}.mp3"
    async with sem:
        for k in range(8):
            try:
                w = []
                with open(f, "wb") as o:
                    async for c in edge_tts.Communicate(t, v, rate=r, pitch=p, proxy=os.environ.get("HTTPS_PROXY"), boundary="WordBoundary").stream():
                        if c["type"] == "audio": o.write(c["data"])
                        elif c["type"] == "WordBoundary": w.append((c["offset"]/1e7, c["duration"]/1e7, c["text"]))
                json.dump(w, open(f"{K}/{id_}.json", "w"), ensure_ascii=False); return
            except Exception as e: print("cuba lagi", id_, repr(e)[:80]); await asyncio.sleep(1+k)
        raise SystemExit("gagal "+id_)

def muat(f, x=1.0):
    # turunkan nada DAN forman sekali (dada lebih besar), kemudian pulihkan tempo
    af = f"aresample={SR},asetrate={int(SR*x)},aresample={SR},atempo={1/x:.5f}" if x != 1 else f"aresample={SR}"
    b = subprocess.run(["ffmpeg","-v","error","-i",f,"-af",af,"-ac","1","-f","f32le","-"],capture_output=True,check=True).stdout
    return np.frombuffer(b, np.float32).astype(float)

def bisikkan(x, n=1536, order=36):
    """Suara berbisik: kekalkan sampul spektrum (LPC), ganti pita suara dengan nafas."""
    rng = np.random.default_rng(3); h = n//4; win = np.hanning(n); y = np.zeros(len(x)+n); nz = np.zeros(len(x)+n)
    x = np.append(x, np.zeros(n)); x = np.append(x[0], x[1:]-.9*x[:-1])
    from scipy.linalg import solve_toeplitz
    for i in range(0, len(x)-n, h):
        s = x[i:i+n]*win; r = np.correlate(s, s, "full")[n-1:n+order]
        if r[0] < 1e-6: continue
        r[0] *= 1.0005; a = solve_toeplitz(r[:-1], r[1:]); e = max(r[0]-a@r[1:], 0)
        y[i:i+n] += lfilter([np.sqrt(e/n)*1.6], np.append(1, -a), rng.standard_normal(n))*win
    return y[:len(x)-n]

def hp(x, f): return sosfilt(butter(2, f, "hp", fs=SR, output="sos"), x)
def lp(x, f): return sosfilt(butter(2, f, "lp", fs=SR, output="sos"), x)

def main():
    sem = asyncio.Semaphore(4)
    async def semua():
        await asyncio.gather(*[jana(sem,i,t,r,p,"ms-MY-OsmanNeural") for i,_,t,r,p,_ in BARIS],
                             *[jana(sem,i,t,r,p,"ms-MY-YasminNeural") for i,t,r,p in LAIN])
    asyncio.run(semua())
    jadual = []
    for id_, mula, teks, *_, gaya in BARIS:
        x = muat(f"{K}/{id_}.mp3", .90)
        k = np.where(np.abs(x) > .012)[0]; potong = max(0, k[0]-int(.03*SR)); x = x[potong:k[-1]+int(.12*SR)]
        x = hp(x, 55); x = x + .55*lp(x, 170) + .10*np.tanh(6*lp(hp(x, 90), 900))      # dada + sedikit garau
        rms = lambda v: np.sqrt((v[np.abs(v) > .01]**2).mean())
        x *= .13/rms(x)
        if gaya == "bisik":
            b = hp(bisikkan(x), 500); b *= .13/np.sqrt((b**2).mean()+1e-9)*.55
            x = .72*x + .42*b
        x = np.tanh(x*1.7)/1.7; x *= .13/rms(x)
        wavfile.write(f"{K}/{id_}.wav", SR, x.astype(np.float32))
        kata = [(mula+max(0, a-potong/SR), d, w) for a, d, w in json.load(open(f"{K}/{id_}.json"))]
        jadual.append(dict(id=id_, mula=mula, tamat=mula+len(x)/SR, teks=teks, gaya=gaya, kata=kata))
    for i, *_ in LAIN:
        b = bisikkan(muat(f"{K}/{i}.mp3", .94)); wavfile.write(f"{K}/{i}.wav", SR, (b*.2/np.abs(b).max()*3).astype(np.float32))
    json.dump(jadual, open(f"{K}/jadual.json", "w"), ensure_ascii=False, indent=1)
    for a, b in zip(jadual, jadual[1:]+[dict(mula=120)]):
        s = b["mula"]-a["tamat"]; print(f"{a['id']} {a['mula']:6.1f}-{a['tamat']:6.1f} senyap {s:4.1f}{'  <<< TINDIH' if s<.25 else ''}  {a['teks']}")
main()
