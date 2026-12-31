"""Adun suara watak + kesan bunyi bagi setiap klip dan gabung dengan bingkai. python 4_klip.py KERJA APLIKASI [senarai id]
sumber/bunyi_babak.py: def kesan(J, Y) -> [(isyarat, masa mutlak, kuat, kiri-kanan)] -> APLIKASI/media/<id>.mp4 + media/suara/*.mp3"""
import json, os, subprocess, sys, glob, numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from importlib.util import spec_from_file_location as sf_, module_from_spec as mo
import bunyi as Y
K, APP = sys.argv[1:3]; PIL = sys.argv[3].split(",") if len(sys.argv) > 3 else None; J = json.load(open(f"{APP}/sumber/jadual.json")); S = f"{APP}/sumber"; SR = 48000
muat = lambda n: (lambda p: (lambda m: (p.loader.exec_module(m), m)[1])(mo(p)))(sf_(n, f"{S}/{n}.py"))
def lufs(f): e = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; i = e.rindex("Integrated"); return float(e[i:].split("I:")[1].split()[0])
def purata(x, w): c = np.concatenate(([0.], np.cumsum(np.pad(x, (w//2, w-1-w//2))))); return (c[w:]-c[:-w])/w   # purata bergerak (sama seperti np.convolve "same", jauh lebih pantas)
os.makedirs(f"{APP}/media/suara", exist_ok=True); n = int(np.ceil(J["tamat"]*SR)); v = np.zeros(n)
for i, k in J["klip"].items(): x, _ = sf.read(f"{K}/{i}.wav"); a = int(k["mula"]*SR); v[a:a+len(x)] += x[:max(0, n-a)]
fx = Y.campur(n, muat("bunyi_babak").kesan(J, Y)); e = np.abs(v); w = int(.05*SR); e = purata(e, w); g = 1-.45*np.clip(e/.03, 0, 1); g = purata(g, w*3); mix = v[:, None]*1.0+fx*g[:, None]*1.1
G = 10**((-16-(lambda f: (sf.write(f, v, SR), lufs(f))[1])(f"{K}/v.wav"))/20); mix *= G; mix = np.tanh(mix*1.05)/1.05
def klip(q):
    i, a, z = q; w = f"{K}/klip_{i}.wav"; x = mix[int(a*SR):int(z*SR)].copy(); f = int(.02*SR); x[:f] *= np.linspace(0, 1, f)[:, None]; x[-f:] *= np.linspace(1, 0, f)[:, None]; sf.write(w, x, SR)
    L = sorted(glob.glob(f"{S}/frames/{i}_[0-9]*.mp4"), key=lambda s: int(s[:-4].rsplit("_", 1)[1])); L = [s for s in L if s[:-4].rsplit("_", 1)[0].endswith("/"+i) and ".tmp" not in s]; open(f"{K}/{i}.txt", "w").write("".join(f"file '{os.path.abspath(s)}'\n" for s in L)); os.makedirs(f"{APP}/media", exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{K}/{i}.txt", "-i", w, "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", os.environ.get("PRESET", "slow"), "-crf", "23", "-maxrate", "2600k", "-bufsize", "5200k", "-g", "60", "-profile:v", "high", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", f"{APP}/media/{i}.tmp.mp4"], check=True); os.replace(f"{APP}/media/{i}.tmp.mp4", f"{APP}/media/{i}.mp4"); return i, round(z-a, 2), round(os.path.getsize(f"{APP}/media/{i}.mp4")/1e6, 2)
with ThreadPoolExecutor(2) as p: [print(*r) for r in p.map(klip, [q for q in J["video"] if not PIL or q[0] in PIL])]
if not PIL or "suara" in PIL:   # suara kuiz (mp3 berasingan)
    N = muat("naskhah")
    for i in [q[0] for q in N.LEPAS]+list(getattr(N, "TAMBAH", [])): x, _ = sf.read(f"{K}/{i}.wav"); sf.write(f"{K}/l_{i}.wav", np.tanh(x*G*1.05)/1.05, SR); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{K}/l_{i}.wav", "-c:a", "libmp3lame", "-b:a", "80k", f"{APP}/media/suara/{i}.mp3"], check=True)
    print("suara", len(N.LEPAS))
