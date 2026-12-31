"""Adun audio penuh (klip + suara kuiz + kesan + muzik) dan cantum MP4 versi tayangan. python 5_video.py APLIKASI KERJA KELUARAN.mp4 [bunyi]
KERJA/rancang.json, KERJA/senarai.txt dan KERJA/b/*.mp4 dihasilkan oleh video.mjs"""
import json, shutil, subprocess, sys, numpy as np, os
A, K, O = sys.argv[1:4]; R = json.load(open(f"{K}/rancang.json")); SR = 48000; FP = R["fps"]; n = round(R["n"]/FP*SR)
def muat(f): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(np.float64)
v = np.zeros((n, 2)); duk = np.ones(n); mz = np.zeros((n, 2)); lagu = {}; kes = {}
def letak(x, t, g=1.0): a = round(t*SR); e = min(n, a+len(x)); v[a:e] += x[:e-a]*g
muzik = []   # [nama, mula, tamat] bersambung
for s in R["seg"]:
    t = s["f0"]/FP; e = t+s["n"]/FP
    if s.get("klip"): x = muat(f"{A}/media/{s['klip']}.mp4")[:round(s["asal"]/FP*SR)]; f = 480; x[-f:] *= np.linspace(1, 0, f)[:, None]; letak(x, t)
    c = 0
    for k, m, g in s.get("rantai", []):   # klip bergelung sebagai latar: [klip, bilangan bingkai, kuat]
        x = muat(f"{A}/media/{k}.mp4"); m2 = round(m/FP*SR); y = np.tile(x[:len(x)//1600*1600], (m2//max(1, len(x)//1600*1600)+1, 1))[:m2].copy(); f = 960; y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]; letak(y, t+c/FP, g); c += m
    for i, d in s["suara"]: letak(muat(f"{A}/media/suara/{i}.mp3"), t+d, 2**.5)   # mono -> stereo dalam ffmpeg turun 3 dB
    for i, d, g in s["kesan"]:
        if i not in kes: kes[i] = muat(f"{A}/media/kesan/{i}.mp3")
        letak(kes[i], t+d, g*.8)
    for a, z in s["cakap"]: duk[round((t+a-.35)*SR):round((t+z+.25)*SR)] = .45
    if muzik and muzik[-1][0] == s["muzik"]: muzik[-1][2] = e
    else: muzik.append([s["muzik"], t, e])
for i, a, z in muzik:
    x = muat(f"{K}/{i}.mp3" if os.path.exists(f"{K}/{i}.mp3") else f"{A}/media/muzik/{i}.mp3"); m = round((z-a)*SR); y = np.resize(x, (m, 2)) if m <= len(x) else np.tile(x, (m//len(x)+1, 1))[:m]
    y = y.copy(); f = round(.6*SR); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]; p = round(a*SR); q = min(n, p+m); mz[p:q] += y[:q-p]
h = SR//200; d = duk[::h].copy(); g = 1.0; k = 1-np.exp(-.005/.22)
for i in range(len(d)): g += (d[i]-g)*k; d[i] = g
duk = np.interp(np.arange(n), np.arange(len(d))*h, d); mix = v+mz*(.9*duk)[:, None]; f = round(.8*SR); mix[-f:] *= np.linspace(1, 0, f)[:, None]
w = f"{K}/adun.wav"; subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "2", "-i", "-", w], input=mix.tobytes(), check=True)
e = subprocess.run(["ffmpeg", "-hide_banner", "-i", w, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; L = float(e[e.rindex("I:")+2:].split()[0])
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w, "-af", f"volume={-14-L:.2f}dB,aresample=192000,alimiter=limit=0.80:level=0:attack=2:release=60,aresample=48000", "-c:a", "aac", "-b:a", "160k", f"{K}/adun.m4a"], check=True); print("adun", round(n/SR, 2), "s dari", L, "LUFS")
if len(sys.argv) > 4: sys.exit()
os.makedirs(os.path.dirname(O), exist_ok=True); kb = min(3200, int(95e6*8/1000/(R["n"]/FP))-170); X = ["-f", "concat", "-safe", "0", "-i", f"{K}/senarai.txt"]; C = ["-c:v", "libx264", "-preset", "medium", "-b:v", f"{kb}k", "-maxrate", f"{int(kb*2.2)}k", "-bufsize", f"{kb*4}k", "-g", "60", "-profile:v", "high", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-passlogfile", f"{K}/lulus"]
subprocess.run(["ffmpeg", "-y", "-v", "error", *X, *C, "-pass", "1", "-an", "-f", "null", "-"], check=True); print("lulus 1", kb, "kbps", flush=True)
subprocess.run(["ffmpeg", "-y", "-v", "error", *X, "-i", f"{K}/adun.m4a", "-map", "0:v", "-map", "1:a", *C, "-pass", "2", "-c:a", "copy", "-movflags", "+faststart", f"{K}/siap.mp4"], check=True); shutil.move(f"{K}/siap.mp4", O); print("SIAP", O, os.path.getsize(O))
f = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", O], capture_output=True, text=True).stdout.strip().strip(","))
if f != R["n"]: print(f"AMARAN: {f} bingkai, sepatutnya {R['n']}; gambar tidak segerak dengan bunyi")
