"""Muzik latar asli (dijana) + kesan bunyi + suara, dengan muzik direndahkan semasa suara.
Baca jadual.json (daripada bina.py). Guna: python3 audio.py <fail-wav-keluaran>"""
import json, os, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.ndimage import maximum_filter1d, uniform_filter1d
import suara

HERE = os.path.dirname(os.path.abspath(__file__))
J = json.load(open(os.path.join(HERE, 'jadual.json')))
SR = 44100; T = J['T']; N = int(SR * T)
BPM = 112; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(2026)
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def place(buf, s, t):
    i = int(t * SR)
    if i < 0: s = s[-i:]; i = 0
    if i >= len(buf): return
    j = min(len(buf), i + len(s)); buf[i:j] += s[:j - i]

def saw(f, t, n=12): return sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, n))
def pluck(f, v=1.0, dur=0.45):
    n = int(SR * dur); t = np.arange(n) / SR
    s = saw(f, t, 10) + 0.6 * saw(f * 1.006, t, 10)
    return lp(s * np.exp(-t * 7) * np.minimum(1, t / 0.003), 3800) * v * 0.25
def pad(freqs, dur, v=1.0):
    n = int(SR * dur); t = np.arange(n) / SR
    s = sum(saw(f, t, 6) + saw(f * 1.004, t, 6) for f in freqs)
    env = np.minimum(1, t / 0.5) * np.minimum(1, (dur - t) / 0.4)
    return lp(s * env, 1800) * v * 0.05
def sub(f, dur):
    n = int(SR * dur); t = np.arange(n) / SR
    return np.sin(2 * np.pi * f * t) * np.minimum(1, t / 0.01) * np.minimum(1, (dur - t) / 0.03)
def kick():
    n = int(SR * 0.45); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(48 + 110 * np.exp(-t * 32)) / SR) * np.exp(-t * 8)
def clap():
    n = int(SR * 0.3); t = np.arange(n) / SR
    e = sum(np.exp(-np.clip(t - d, 0, None) * 30) * (t >= d) for d in (0, 0.011, 0.023))
    return bp(rng.normal(0, 1, n), 1000, 5000) * e * 0.6
def hat(open_=False):
    n = int(SR * (0.25 if open_ else 0.06)); t = np.arange(n) / SR
    return hp(rng.normal(0, 1, n), 7500) * np.exp(-t * (14 if open_ else 70)) * 0.18
def whoosh(d=0.75):
    n = int(SR * d); t = np.arange(n) / SR
    x = rng.normal(0, 1, n); env = np.sin(np.pi * t / d) ** 2
    out = np.zeros(n); K = 8
    for k in range(K):
        sl = slice(k * n // K, (k + 1) * n // K)
        out[sl] = bp(x, 300 + k * 600, 800 + k * 900)[sl]
    return out * env * 0.5
def pop():
    n = int(SR * 0.16); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(500 + 1100 * np.exp(-t * 28)) / SR) * np.exp(-t * 24) * 0.6
def click():
    n = int(SR * 0.05); t = np.arange(n) / SR
    return hp(rng.normal(0, 1, n), 2500) * np.exp(-t * 120) * 0.8
def impact():
    n = int(SR * 1.6); t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * np.cumsum(35 + 90 * np.exp(-t * 10)) / SR) * np.exp(-t * 2.5)
    hit = lp(rng.normal(0, 1, n), 3000) * np.exp(-t * 9) * 0.5
    return boom + hit
def riser(d):
    n = int(SR * d); t = np.arange(n) / SR
    x = rng.normal(0, 1, n); out = np.zeros(n); K = 10
    for k in range(K):
        sl = slice(k * n // K, (k + 1) * n // K)
        out[sl] = bp(x, 400 + k * 500, 900 + k * 800)[sl]
    return out * (t / d) ** 2 * 0.5
def tick():
    n = int(SR * 0.03); t = np.arange(n) / SR
    return bp(rng.normal(0, 1, n), 2000, 6000) * np.exp(-t * 200) * 0.35

CH = [([57, 60, 64, 67], 45), ([53, 57, 60, 64], 41), ([48, 52, 55, 59], 48), ([55, 59, 62, 66 - 1], 43)]
ARP = [0, 2, 1, 3, 2, 1, 3, 1]

def music():
    mus = np.zeros(N); bass = np.zeros(N); drm = np.zeros(N)
    K, C = kick(), clap()
    nb = int(T / BAR) + 1
    last = T - 4.5          # muzik reda menjelang akhir
    for b in range(nb):
        t0 = b * BAR
        notes, root = CH[b % 4]
        place(mus, pad([midi(m) for m in notes], BAR), t0)
        if t0 < last:
            for e, pi in enumerate(ARP * 1):
                place(mus, pluck(midi(notes[pi] + 12), 0.9 if e % 2 == 0 else 0.6), t0 + e * BEAT / 2)
        if 1 <= b and t0 < last:
            for q in range(8):
                place(bass, sub(midi(root - 12), BEAT / 2 * 0.9), t0 + q * BEAT / 2)
        if 2 <= b and t0 < last:
            for q in range(4):
                place(drm, K * 0.9, t0 + q * BEAT)
                if q in (1, 3): place(drm, C, t0 + q * BEAT)
                place(drm, hat(), t0 + q * BEAT)
                place(drm, hat(q == 3) * 0.8, t0 + q * BEAT + BEAT / 2)
    # sidechain dari kick
    duck = np.ones(N)
    for b in range(2, nb):
        for q in range(4):
            i = int((b * BAR + q * BEAT) * SR); n = int(0.3 * SR)
            if i < N: duck[i:i + n] = np.minimum(duck[i:i + n], 1 - 0.55 * np.exp(-np.arange(min(n, N - i)) / SR * 12))
    return (mus * duck + bass * 0.35 * duck + lp(drm, 9000) * 0.55)

def sfx():
    s = np.zeros(N)
    for w in J['wipes']: place(s, whoosh(), w - 0.45)
    for p in J['pops']: place(s, pop(), p)
    for c in J['clicks']: place(s, click(), c)
    for i in J['impacts']: place(s, impact() * 0.8, i + 0.05)
    place(s, riser(1.4), J['impacts'][0] - 1.35)
    place(s, impact() * 0.5, J['stamp'])
    for a, b, n in J['typing']:
        for k in range(n): place(s, tick(), a + k * (b - a) / n)
    return s

if __name__ == '__main__':
    out = sys.argv[1]
    vo = np.zeros(N)
    for k, t0 in J['vo'].items():
        x = suara.load(k); x = x / (np.abs(x).max() + 1e-9) * 0.9
        place(vo, x, t0)
    env = np.sqrt(np.maximum(uniform_filter1d(vo ** 2, int(0.03 * SR)), 0))
    act = maximum_filter1d((env > 0.02).astype(float), int(0.8 * SR), origin=-int(0.2 * SR))
    act = uniform_filter1d(act, int(0.25 * SR))
    t = np.arange(N) / SR
    m = music(); m *= np.clip(t / 0.8, 0, 1) * np.clip((T - t) / 2.0, 0, 1); m /= np.abs(m).max()
    f = sfx(); f /= np.abs(f).max()
    mix = vo + m * 0.40 * (1 - 0.62 * act) + f * 0.32
    mix = mix / np.abs(mix).max() * 0.92
    d = int(0.004 * SR)
    st = np.stack([mix, np.concatenate([np.zeros(d), mix[:-d]]) * 0.5 + mix * 0.5], 1)
    with wave.open(out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
    print('ok', out, T)
