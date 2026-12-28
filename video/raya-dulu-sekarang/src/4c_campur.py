"""Adunan akhir: muzik dan bunyi merendah apabila suara bercakap; muzik jadi "radio lama" pada baris c3; -14 LUFS. python 4c_campur.py KERJA [KERJA_PANJANG untuk versi pendek]"""
import json, re, subprocess, sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, sosfiltfilt
K = sys.argv[1]; J0 = json.load(open(f"{K}/jadual.json")); J = {b["id"]: b for b in J0["baris"]}; T = J0["T"]; SR = 48000; N = int(T*SR)
def baca(f):
    x = wavfile.read(f)[1]; x = x.astype(np.float64)/(32768 if x.dtype == np.int16 else 1); x = np.column_stack([x, x]) if x.ndim == 1 else x; return np.vstack([x, np.zeros((max(0, N-len(x)), 2))])[:N]
su, mu = baca(f"{K}/suara.wav"), baca(f"{K}/muzik.wav"); L = lambda a, b, t: np.clip((t-a)/(b-a), 0, 1); t = np.arange(N)/SR
if len(sys.argv) > 2:                               # versi pendek: ambil potongan bunyi yang sama dari versi panjang
    P = sys.argv[2]; Jp = {b["id"]: b for b in json.load(open(f"{P}/jadual.json"))["baris"]}; bu0 = wavfile.read(f"{P}/bunyi.wav")[1].astype(float); bu = np.zeros((N, 2)); I = list(J)
    for i, k in enumerate(I):
        a = max(0, J[k]["mula"]-.4) if i else 0; b = J[I[i+1]]["mula"]-.15 if i+1 < len(I) else T; s = int((Jp[k]["mula"]-(J[k]["mula"]-a))*SR); n = int(min(b-a, T-a)*SR); x = bu0[max(s, 0):max(s, 0)+n].copy(); e = min(int(.25*SR), len(x)//3); x[:e] *= np.linspace(0, 1, e)[:, None]; x[-e:] *= np.linspace(1, 0, e)[:, None]; o = int(a*SR); x = x[:N-o]; bu[o:o+len(x)] += x
    tk1 = wavfile.read(f"{P}/takbir_1.wav")[1].astype(float); tk = np.zeros((N, 2)); n = min(int(7*SR), N); x = tk1[int(.6*SR):int(.6*SR)+n].copy(); x[-2*SR:] *= np.linspace(1, 0, 2*SR)[:, None]; tk[:n] += x; o = int(J["f7"]["mula"]*SR); x = tk1[int(.6*SR):int(.6*SR)+N-o]*.5; tk[o:o+len(x)] += x
else: bu, tk = baca(f"{K}/bunyi.wav"), baca(f"{K}/takbir.wav")
if "c3" in J:                                       # radio lama
    a, b = J["c3"]["mula"], J["c4"]["mula"]-.3; q = (L(a-.5, a, t)*(1-L(b-.4, b+.1, t)))[:, None]; r = np.tanh(sosfilt(butter(3, [420, 2900], "bp", fs=SR, output="sos"), mu.mean(1))*9)/4.2; mu = mu*(1-q)+np.column_stack([r, r])*q
e = np.sqrt(sosfiltfilt(butter(1, 3.2, "lp", fs=SR, output="sos"), su[:, 0]**2).clip(0)); d = np.clip(e/.045, 0, 1)**.7
sek = [(J["a1"]["mula"]-1, 1.25)]+([("b1", 1.)] if "b1" in J else [])+([("f1", 2.1), ("f4", 1.35)] if "f4" in J else [("f6", 1.3)])+[("f7", 1.35)]       # bahagian piano dan suling yang perlahan dinaikkan
gt = np.interp(t, *zip(*[p for i, (k, v) in enumerate(sek) for x in [k if not isinstance(k, str) else J[k]["mula"]-.6] for p in ((x-.3, sek[max(i-1, 0)][1]), (x+.3, v))])); mu *= gt[:, None]
rms = lambda x: np.sqrt((x[np.abs(x) > .004]**2).mean()); su *= .10/rms(su); mu *= .050/rms(mu); f7 = J["f7"]["tamat"]
naik = 1+.75*(1-L(0, J["a1"]["mula"], t))+.9*L(f7, f7+1.2, t); mu *= (naik*(1-.50*d)*(1-L(T-2.6, T-.1, t)))[:, None]; bu *= ((1-.35*d)*1.15*(1-L(T-2.6, T-.1, t)))[:, None]; tk *= ((1-.45*d)*(1-L(T-2.6, T-.1, t)))[:, None]
for n, x in (("suara", su), ("muzik", mu), ("bunyi", bu), ("takbir", tk)): wavfile.write(f"{K}/s_{n}.wav", SR, x.astype(np.float32))
wavfile.write(f"{K}/campur0.wav", SR, (su+mu+bu+tk).astype(np.float32))
ff = lambda *a: subprocess.run(["ffmpeg", "-hide_banner", "-y", *a], capture_output=True, text=True).stderr; I = lambda f: float(re.findall(r"I:\s+(-?[\d.]+) LUFS", ff("-i", f, "-af", "ebur128", "-f", "null", "-"))[-1])
g = -14-I(f"{K}/campur0.wav")
for _ in range(2):
    ff("-i", f"{K}/campur0.wav", "-af", f"volume={g:.2f}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=90:level=0,aresample=48000", "-c:a", "pcm_s16le", f"{K}/campur.wav"); g += -14-I(f"{K}/campur.wav")
print("gandaan", round(g, 1), re.findall(r"(?:I|LRA|Peak):\s+-?[\d.]+", ff("-i", f"{K}/campur.wav", "-af", "ebur128=peak=true", "-f", "null", "-"))[-3:])
db = lambda x, a, b: round(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9), 1)
for k, b in J.items(): print(k, "suara", db(su, b["mula"], b["tamat"]), "muzik", db(mu, b["mula"], b["tamat"]), "bunyi", db(bu+tk, b["mula"], b["tamat"]), end=" | ")
