"""Adunan akhir: muzik merendah di bawah suara, -14 LUFS. python 4c_campur.py KERJA"""
import json, re, subprocess, sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfiltfilt, sosfilt
K = sys.argv[1]; J0 = json.load(open(f"{K}/jadual.json")); J = {b["id"]: b for b in J0["baris"]}; T = J0["T"]; SR = 48000; N = int(T*SR); t = np.arange(N)/SR
def baca(f):
    x = wavfile.read(f)[1]; x = x.astype(np.float64)/(32768 if x.dtype == np.int16 else 1); x = np.column_stack([x, x]) if x.ndim == 1 else x; return np.vstack([x, np.zeros((max(0, N-len(x)), 2))])[:N]
su, mu, bu = (baca(f"{K}/{n}.wav") for n in ("suara", "muzik", "bunyi")); L = lambda a, b: np.clip((t-a)/(b-a), 0, 1)
e = np.sqrt(sosfiltfilt(butter(1, 4, "lp", fs=SR, output="sos"), su[:, 0]**2).clip(0)); d = np.clip(e/.045, 0, 1)**.7
rms = lambda x: np.sqrt((x[np.abs(x) > .004]**2).mean())
# samakan kekuatan antara bahagian muzik, kemudian lekukkan 1-4 kHz di bawah suara
b = [0]+[J[i]["mula"]-.18 for i in ("x1", "y1", "z1", "b1", "s1", "c1")]+[T]; g = np.ones(N); 
for i in range(len(b)-1): a, z = int(b[i]*SR), int(b[i+1]*SR); g[a:z] = {5: .72}.get(i, 1.)/max(rms(mu[a:z]), 1e-4)
n = int(.03*SR); g = np.convolve(np.pad(g, n, mode="edge"), np.ones(n)/n, "same")[n:-n]; mu *= g[:, None]; tengah = sosfilt(butter(2, [900, 4200], "bp", fs=SR, output="sos"), mu, axis=0); mu -= tengah*(.42*d)[:, None]
su *= .10/rms(su); mu *= .050*((1-.34*d)*(1+.5*L(J["c3"]["tamat"], J["c3"]["tamat"]+.4))*(1-L(T-.8, T-.02)))[:, None]; bu *= (.95*(1-.22*d)*(1-L(T-.8, T-.02)))[:, None]
for n, x in (("suara", su), ("muzik", mu), ("bunyi", bu)): wavfile.write(f"{K}/s_{n}.wav", SR, x.astype(np.float32))
wavfile.write(f"{K}/campur0.wav", SR, (su+mu+bu).astype(np.float32))
ff = lambda *a: subprocess.run(["ffmpeg", "-hide_banner", "-y", *a], capture_output=True, text=True).stderr; I = lambda f: float(re.findall(r"I:\s+(-?[\d.]+) LUFS", ff("-i", f, "-af", "ebur128", "-f", "null", "-"))[-1]); g = -14-I(f"{K}/campur0.wav")
for _ in range(3): ff("-i", f"{K}/campur0.wav", "-af", f"volume={g:.2f}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=80:level=0,aresample=48000", "-c:a", "pcm_s16le", f"{K}/campur.wav"); g += -14-I(f"{K}/campur.wav")
print("gandaan", round(g, 1), re.findall(r"(?:I|LRA|Peak):\s+-?[\d.]+", ff("-i", f"{K}/campur.wav", "-af", "ebur128=peak=true", "-f", "null", "-"))[-3:])
db = lambda x, a, b: round(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9), 1)
for k, q in J.items(): print(k, *(db(x, q["mula"], q["tamat"]) for x in (su, mu, bu)), end=" | ")
