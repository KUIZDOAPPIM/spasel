"""Muzik latar ceria (asli, dijana) + kesan bunyi untuk video tutorial AINS (120 s)."""
import numpy as np, wave, sys
from scipy.signal import butter, sosfilt
sys.argv = sys.argv[:1]
import nilam as V

SR = 44100; BPM = 100; BEAT = 60 / BPM; BAR = 4 * BEAT; DUR = 120.0; N = int(SR * DUR)
rng = np.random.default_rng(2027)
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def place(buf, s, t):
    i = int(t * SR)
    if i >= len(buf) or i < 0: return
    j = min(len(buf), i + len(s)); buf[i:j] += s[:j - i]

def marimba(f, v):
    n = int(SR * 0.9); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + 0.3 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 20) + 0.15 * np.sin(2 * np.pi * f * 10 * t) * np.exp(-t * 45)
    return s * np.minimum(1, t / 0.002) * v
def pad(freqs, dur, v):
    n = int(SR * dur); t = np.arange(n) / SR
    env = np.minimum(1, t / 0.4) * np.minimum(1, (dur - t) / 0.5)
    s = sum(np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.004 * t) + 0.2 * np.sin(2 * np.pi * 2 * f * t) for f in freqs)
    return s * env * v
def bass(f, dur):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.minimum(1, t / 0.01) * np.exp(-t * 2.2) * np.minimum(1, (dur - t) / 0.05)
def kick():
    n = int(SR * 0.4); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(50 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 9)
def clap():
    n = int(SR * 0.25); t = np.arange(n) / SR
    e = sum(np.exp(-np.clip(t - d, 0, None) * 40) * (t >= d) for d in (0, 0.01, 0.022))
    return bp(rng.normal(0, 1, n), 900, 4000) * e * 0.5
def shaker():
    n = int(SR * 0.07); t = np.arange(n) / SR
    return hp(rng.normal(0, 1, n), 6000) * np.exp(-t * 60) * 0.12
def pop():
    n = int(SR * 0.18); t = np.arange(n) / SR
    f = 600 + 900 * np.exp(-t * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22) * 0.5
def whoosh():
    n = int(SR * 0.6); t = np.arange(n) / SR
    env = np.sin(np.pi * t / 0.6) ** 2
    x = rng.normal(0, 1, n)
    out = np.zeros(n)
    for k in range(6):
        seg = slice(k * n // 6, (k + 1) * n // 6)
        out[seg] = bp(x, 400 + k * 500, 900 + k * 900)[seg]
    return out * env * 0.25
def chime():
    s = np.zeros(int(SR * 1.5))
    for k, m in enumerate([72, 76, 79, 84]): place(s, marimba(midi(m), 0.35), k * 0.09)
    return s

CH = [([60, 64, 67], 36, [72, 74, 76, 79]), ([59, 62, 67], 43, [74, 76, 79, 81]),
      ([57, 60, 64], 45, [72, 76, 79, 81]), ([57, 60, 65], 41, [72, 74, 77, 79])]
def music():
    pd = np.zeros(N); mb = np.zeros(N); bs = np.zeros(N); dr = np.zeros(N)
    K, C, S = kick(), clap(), shaker()
    nbars = int(DUR / BAR) + 1
    for b in range(nbars):
        t0 = b * BAR
        notes, root, scale = CH[b % 4]
        place(pd, pad([midi(m) for m in notes], BAR, 0.05), t0)
        if b >= 1: 
            for q in (0, 1.5, 2, 3.5):
                place(bs, bass(midi(root), BEAT * 0.9) * 0.9, t0 + q * BEAT)
        if 2 <= b < nbars - 2:
            for q in range(4):
                if q in (0, 2): place(dr, K * 0.8, t0 + q * BEAT)
                if q in (1, 3): place(dr, C * 0.6, t0 + q * BEAT)
                for e in range(2): place(dr, S, t0 + q * BEAT + e * BEAT / 2 + (0.03 if e else 0))
        # marimba arpeggio
        pat = [0, 2, 1, 3, 2, 1, 3, 2] if b % 2 == 0 else [3, 1, 2, 0, 1, 3, 2, 0]
        for e, pi in enumerate(pat):
            if b >= 1 and rng.random() < 0.85:
                place(mb, marimba(midi(scale[pi]), 0.14), t0 + e * BEAT / 2)
    mix = pd + lp(mb, 6000) + bs * 0.28 + lp(dr, 8000) * 0.7
    return mix

def sfx():
    s = np.zeros(N)
    starts = [V.T_OVER[0]] + [st['t0'] for st in V.STEPS] + [V.T_INGAT[0], V.T_OUTRO[0]]
    for t in starts: place(s, whoosh(), t - 0.3)
    for st in V.STEPS: place(s, pop(), st['t0'] + 3.6)
    for k in range(4): place(s, pop() * 0.7, V.T_INGAT[0] + 1.0 + k * 1.2)
    place(s, chime(), V.STEPS[-1]['t0'] + 3.6)
    place(s, chime(), V.T_INTRO[0] + 0.7)
    return s

if __name__ == '__main__':
    m = music(); t = np.arange(N) / SR
    m *= np.clip(t / 1.0, 0, 1) * np.clip((DUR - t) / 2.5, 0, 1)
    m = m / np.abs(m).max() * 0.55
    x = m + sfx() * 0.55
    x = x / np.abs(x).max() * 0.9
    d = int(0.003 * SR); st = np.stack([x, np.concatenate([np.zeros(d), x[:-d]]) * 0.98], 1)
    with wave.open('muzik.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
    print('ok')
