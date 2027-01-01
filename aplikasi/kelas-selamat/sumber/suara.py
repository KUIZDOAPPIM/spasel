"""python suara.py <kerja>: jana semua klip suara (suara komputer ms-MY) -> <kerja>/<id>.mp3"""
import asyncio, json, os, subprocess, sys, edge_tts
K = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "kandungan.json"))); D = sys.argv[1]; os.makedirs(D, exist_ok=True)
W = dict(ck=("ms-MY-YasminNeural", "-4%", "+12Hz"), gb=("ms-MY-OsmanNeural", "-4%", "+0Hz"), rk=("ms-MY-OsmanNeural", "-8%", "-22Hz"))
T = {i: (w, t.replace(", {nama}", "").replace(" {nama}", "")) for i, (w, t) in K["dialog"].items()}
T |= {f"teka{i}": ("ck", g["teka"]) for i, g in enumerate(K["guru"])}
T |= {f"buat{i}": ("ck", g["buat"]) for i, g in enumerate(K["lawan"])} | {f"patuh{i}": ("ck", g["betul"]) for i, g in enumerate(K["lawan"])}
T |= {f"ikrar{i}": ("ck", x[0]) for i, x in enumerate(K["ikrar"])} | {f"akt{i}": ("ck", x[1]) for i, x in enumerate(K["aktiviti"])} | {f"nilai{i}": ("ck", x) for i, x in enumerate(K["nilai"])}
G = asyncio.Semaphore(5)
async def satu(i, w, t):
    f, c = f"{D}/{i}.mp3", f"{D}/{i}.txt"; tanda = w + "|" + t
    if os.path.exists(f) and os.path.exists(c) and open(c).read() == tanda: return
    v, r, p = W[w]
    for n in range(6):
        try:
            async with G, asyncio.timeout(25):
                a = b"".join([m["data"] async for m in edge_tts.Communicate(t, v, rate=r, pitch=p, proxy=os.environ.get("HTTPS_PROXY")).stream() if m["type"] == "audio"])
            assert a; break
        except Exception as e: err = e; await asyncio.sleep(1.5*(n+1))
    else: raise err
    open(f+".asal", "wb").write(a); s = "silenceremove=start_periods=1:start_threshold=-45dB"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f+".asal", "-af", f"{s},areverse,{s},areverse,apad=pad_dur=0.08,loudnorm=I=-17:TP=-1.5", "-ar", "24000", "-ac", "1", "-b:a", "48k", f], check=True); os.remove(f+".asal"); open(c, "w").write(tanda)
async def main():
    await asyncio.gather(*[satu(i, *x) for i, x in T.items()]); print(len(T), "klip", sum(os.path.getsize(f"{D}/{i}.mp3") for i in T)//1024, "KB")
asyncio.run(main())
