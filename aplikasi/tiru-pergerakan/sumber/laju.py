"""Muzik yang semakin laju bagi segmen 'arah' versi MP4. python laju.py APLIKASI KERJA  (selepas video.mjs, sebelum 5_video.py) -> KERJA/laju.mp3"""
import json, subprocess, sys
A, K = sys.argv[1:3]; R = json.load(open(f"{K}/rancang.json")); s = next(q for q in R["seg"] if q["id"] == "arah"); d = s["n"]/R["fps"]; L = s["laju"]+[[d+.5, 1]]; f, o, p = [], [], 0.
for i, ((a, r), (z, _)) in enumerate(zip(L, L[1:])): e = p+(z-a)*r; f.append(f"[0:a]atrim={p:.4f}:{e:.4f},asetpts=PTS-STARTPTS,atempo={r:.3f}[x{i}]"); o.append(f"[x{i}]"); p = e
subprocess.run(["ffmpeg", "-y", "-v", "error", "-stream_loop", "3", "-i", f"{A}/media/muzik/rancak.mp3", "-filter_complex", ";".join(f)+";"+"".join(o)+f"concat=n={len(o)}:v=0:a=1[y]", "-map", "[y]", "-c:a", "libmp3lame", "-b:a", "160k", f"{K}/laju.mp3"], check=True); print("laju", round(d, 1), "s")
