"""Muzik latar sinematik lembut (dijana secara sintetik, bebas hak cipta).
Guna: python3 music.py <output.wav> [durasi_saat]"""
import sys, wave
import numpy as np

SR = 44100
out = sys.argv[1]
dur = float(sys.argv[2]) if len(sys.argv) > 2 else 131.0
n = int(SR * dur)
t = np.arange(n) / SR

def hz(m):  # nombor nota MIDI -> Hz
    return 440.0 * 2 ** ((m - 69) / 12)

# Progresi: Am - F - C - G (setiap kord 4 saat), nada lembut
chords = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]]
bass = [45, 41, 48, 43]
CH = 4.0
L = np.zeros(n); R = np.zeros(n)

def env(length, a, r):
    e = np.ones(length)
    ai, ri = int(a * SR), int(r * SR)
    e[:ai] = np.linspace(0, 1, ai) ** 2
    e[-ri:] *= np.linspace(1, 0, ri) ** 1.5
    return e

seg = int(CH * SR)
over = int(1.5 * SR)
for i in range(int(np.ceil(dur / CH))):
    s = i * seg
    ln = min(seg + over, n - s)
    if ln <= 0:
        break
    tt = np.arange(ln) / SR
    e = env(ln, 1.2, 1.8)
    c = chords[i % 4]
    pad_l = np.zeros(ln); pad_r = np.zeros(ln)
    for j, m in enumerate(c):
        f = hz(m)
        for det, pan in ((-0.12, 0.8), (0.12, 0.2)):
            ph = 2 * np.pi * (f + det) * tt + j
            w = np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
            pad_l += w * pan; pad_r += w * (1 - pan)
    b = np.sin(2 * np.pi * hz(bass[i % 4]) * tt) * 1.6
    L[s:s + ln] += (pad_l * 0.10 + b * 0.10) * e
    R[s:s + ln] += (pad_r * 0.10 + b * 0.10) * e
    # arpeggio piano lembut
    for k in range(8):
        st = s + int(k * 0.5 * SR)
        m = c[[0, 1, 2, 3, 2, 1, 2, 3][k]] + 12
        ln2 = min(int(2.2 * SR), n - st)
        if ln2 <= 0:
            continue
        t2 = np.arange(ln2) / SR
        f = hz(m)
        note = (np.sin(2 * np.pi * f * t2) + 0.3 * np.sin(4 * np.pi * f * t2)) * np.exp(-t2 * 2.6)
        note *= np.minimum(1, t2 / 0.01)
        vel = 0.05 if k % 2 else 0.07
        pan = 0.35 + 0.3 * (k % 3) / 2
        L[st:st + ln2] += note * vel * pan
        R[st:st + ln2] += note * vel * (1 - pan)

# gema ringkas (beberapa lewatan)
def reverb(x):
    y = x.copy()
    for d, g in ((0.031, .35), (0.047, .3), (0.071, .25), (0.113, .2), (0.173, .15), (0.29, .1)):
        k = int(d * SR)
        y[k:] += x[:-k] * g
    return y
L, R = reverb(L), reverb(R)

fade = np.ones(n)
fi, fo = int(2.5 * SR), int(4.5 * SR)
fade[:fi] = np.linspace(0, 1, fi)
fade[-fo:] = np.linspace(1, 0, fo)
L *= fade; R *= fade
peak = max(np.abs(L).max(), np.abs(R).max())
L, R = L / peak * 0.5, R / peak * 0.5  # kira-kira -6 dBFS
pcm = (np.stack([L, R], axis=1) * 32767).astype('<i2')
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print('muzik:', out, f'{dur:.1f}s')
