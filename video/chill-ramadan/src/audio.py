"""Muzik lofi asli untuk Chill Ramadan Ep 1 (80 BPM, 20 bar = 60 s) + versi bunyi alam sahaja."""
import numpy as np, wave
from scipy.signal import butter, sosfilt

SR = 44100; BPM = 80; BEAT = 60 / BPM; BAR = 4 * BEAT; DUR = 60.0
N = int(SR * DUR)
rng = np.random.default_rng(1448)

def midi(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)

def place(buf, sig, t):
    i = int(t * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[:j - i]

def epiano(f, dur, vel=1.0):
    n = int(SR * (dur + 1.6)); t = np.arange(n) / SR
    env = np.exp(-t * 1.6) * np.minimum(1, t / 0.006)
    rel = np.clip(1 - (t - dur) / 1.4, 0, 1); env *= np.where(t > dur, rel, 1)
    mod = 1.4 * np.exp(-t * 7) * np.sin(2 * np.pi * f * t)
    s = np.sin(2 * np.pi * f * t + mod) + 0.22 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3)
    s *= 1 + 0.12 * np.sin(2 * np.pi * 4.2 * t)
    return s * env * vel

def bell(f, vel=1.0):
    n = int(SR * 2.5); t = np.arange(n) / SR
    env = np.exp(-t * 2.4) * np.minimum(1, t / 0.003)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + 0.15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 10)
    return s * env * vel

def bass(f, dur):
    n = int(SR * (dur + 0.2)); t = np.arange(n) / SR
    env = np.minimum(1, t / 0.02) * np.exp(-t * 0.9) * np.clip(1 - (t - dur) / 0.2, 0, 1)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)) * env

def kick():
    n = int(SR * 0.5); t = np.arange(n) / SR
    f = 46 + 80 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7.5) * 0.9

def snare():
    n = int(SR * 0.35); t = np.arange(n) / SR
    noise = bp(rng.normal(0, 1, n), 900, 5000) * np.exp(-t * 16)
    tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 22) * 0.5
    return lp(noise * 0.7 + tone, 4200) * 0.55

def hat():
    n = int(SR * 0.09); t = np.arange(n) / SR
    return hp(rng.normal(0, 1, n), 7000) * np.exp(-t * 55) * 0.16

# progresi: Fmaj9 | Em7 | Dm9 | Cmaj9 (add6)
CHORDS = [([53, 57, 60, 64, 67], 41), ([52, 55, 59, 62, 66 - 1], 40), ([50, 53, 57, 60, 64], 38), ([48, 52, 55, 59, 62], 36)]
CHORDS[1] = ([52, 55, 59, 62, 67], 40)
PENTA = [72, 74, 76, 79, 81, 84]

def music():
    keys = np.zeros(N); bs = np.zeros(N); dr = np.zeros(N); mel = np.zeros(N)
    K, S_, Hh = kick(), snare(), hat()
    for bar in range(20):
        t0 = bar * BAR
        notes, root = CHORDS[bar % 4]
        # akord, sedikit 'strum'
        for k, m in enumerate(notes):
            place(keys, epiano(midi(m), BAR * 0.92, 0.22 * (0.85 + 0.3 * rng.random())), t0 + k * 0.018 + 0.01)
        # ulang akord ringan pada 'and' beat 3
        if bar % 2 == 1:
            for k, m in enumerate(notes[1:4]):
                place(keys, epiano(midi(m + 12), BEAT * 1.2, 0.08), t0 + 2.5 * BEAT + k * 0.02)
        if 1 <= bar <= 18:
            place(bs, bass(midi(root), BEAT * 1.8), t0)
            place(bs, bass(midi(root), BEAT * 0.7) * 0.7, t0 + 2.5 * BEAT)
        if 2 <= bar <= 17:
            sw = BEAT / 2 * 0.16       # swing
            for b in range(4):
                tb = t0 + b * BEAT
                if b in (0,) or (b == 2 and bar % 2 == 0): place(dr, K, tb)
                if b == 2 and bar % 2 == 1: place(dr, K, tb + BEAT / 2 + sw)
                if b in (1, 3): place(dr, S_, tb + 0.012)
                place(dr, Hh * (0.9 + 0.2 * rng.random()), tb)
                place(dr, Hh * 0.55, tb + BEAT / 2 + sw)
        # melodi loceng jarang
        if 4 <= bar <= 17:
            for b in range(4):
                if rng.random() < 0.38:
                    m = PENTA[rng.integers(0, len(PENTA))]
                    place(mel, bell(midi(m), 0.10 + 0.05 * rng.random()), t0 + b * BEAT + (BEAT / 2 if rng.random() < 0.4 else 0))
    keys = lp(keys, 3200)
    mel = lp(mel, 5000)
    dr = lp(dr, 6500)
    # sidechain lembut daripada kick
    duck = np.ones(N)
    for bar in range(2, 18):
        for b in (0, 2):
            i = int((bar * BAR + b * BEAT) * SR); n = int(0.35 * SR)
            duck[i:i + n] = np.minimum(duck[i:i + n], 1 - 0.28 * np.exp(-np.arange(n) / SR * 9))
    mix = (keys * 1.0 + mel * 0.9) * duck + bs * 0.32 + dr * 0.85
    # 'wow' pita: modulasi pic perlahan
    t = np.arange(N) / SR
    warp = t + 0.0018 * np.sin(2 * np.pi * 0.45 * t) + 0.0006 * np.sin(2 * np.pi * 3.1 * t)
    mix = np.interp(np.clip(warp, 0, DUR - 1 / SR), t, mix)
    return lp(mix, 7000)

def vinyl():
    hiss = lp(hp(rng.normal(0, 1, N), 1500), 6000) * 0.010
    crack = np.zeros(N)
    idx = rng.integers(0, N, 900)
    crack[idx] = rng.normal(0, 1, 900) * rng.random(900) ** 3
    crack = bp(crack, 1500, 7000) * 0.55
    return hiss + crack

def nature():
    t = np.arange(N) / SR
    # angin malam
    wind = lp(np.cumsum(rng.normal(0, 1, N)), 500)
    wind = hp(wind, 60); wind /= np.abs(wind).max() + 1e-9
    wind *= 0.06 * (0.7 + 0.3 * np.sin(2 * np.pi * t / 13))
    # cengkerik: dua ekor, kiri & kanan (diwakili sebagai mono berbeza fasa)
    cr = np.zeros(N)
    for f0, rate, ph in ((4600, 1.9, 0.0), (5200, 2.6, 0.7), (3900, 1.3, 1.9)):
        gate = (np.sin(2 * np.pi * rate * t + ph) > 0.55).astype(float)
        trill = (np.sin(2 * np.pi * 32 * t) > 0).astype(float)
        env = lp(gate * trill, 300)
        cr += np.sin(2 * np.pi * f0 * t) * env * 0.022
    # katak jauh
    fr = np.zeros(N)
    for k in range(int(DUR / 1.7)):
        tt = k * 1.7 + rng.uniform(0, 0.6)
        n = int(0.09 * SR); u = np.arange(n) / SR
        place(fr, np.sin(2 * np.pi * (330 + 60 * np.sin(2 * np.pi * 30 * u)) * u) * np.exp(-u * 30) * 0.05, tt)
    fr = lp(fr, 1200)
    return wind + cr + fr

def fades(x, fin=2.0, fout=2.5):
    t = np.arange(len(x)) / SR
    return x * np.clip(t / fin, 0, 1) * np.clip((DUR - t) / fout, 0, 1)

def stereo(m, width=0.004):
    d = int(width * SR)
    l = m; r = np.concatenate([np.zeros(d), m[:-d]])
    return np.stack([l * 0.97 + r * 0.03, r * 0.97 + l * 0.03], 1)

def write(path, st):
    st = st / (np.abs(st).max() + 1e-9) * 0.89
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())

if __name__ == '__main__':
    nat = nature()
    write('lofi.wav', stereo(fades(music() + vinyl() + nat * 0.55)))
    write('alam.wav', stereo(fades(nat + vinyl() * 0.5, 2.5, 3.0)))
    print('ok')
