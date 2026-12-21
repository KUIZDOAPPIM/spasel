import math, sys, subprocess, time
import numpy as np
from multiprocessing import Pool
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
import scene as S
from scene import W, H, FPS, DUR
import text as T

print('membina lapisan...', flush=True)
SKY = S.build_sky()
STARS = S.build_stars()
MOON_RGB, MOON_A, MOON_GLOW = S.build_moon()
CLOUDS = S.build_clouds()
FAR, FAR_GLOW = S.build_far()
MID, WIN_GLOW, LAMP_GLOW = S.build_mid()
FG = S.build_fg()
VIG = S.build_vignette()
GRAIN = S.build_grain()
FLY = S.build_firefly_sprite()
BLOCKS = T.build_blocks()
frng = np.random.default_rng(7)
FIREFLIES = [dict(x=frng.uniform(40, 1040), y=frng.uniform(1380, 1860), ax=frng.uniform(20, 70), ay=frng.uniform(10, 40),
                  fx=frng.uniform(0.03, 0.09), fy=frng.uniform(0.05, 0.13), p=frng.uniform(0, 6.3),
                  bf=frng.uniform(0.25, 0.6), bp=frng.uniform(0, 6.3), k=frng.uniform(0.5, 1.0)) for _ in range(26)]
print('siap.', flush=True)

def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)

def frame(t):
    out = SKY.copy()
    # bintang berkelip (4 kumpulan, fasa berbeza)
    for g, st in enumerate(STARS):
        k = 0.72 + 0.28 * math.sin(t * (0.9 + 0.37 * g) + g * 1.7)
        out += st * k
    # tahi bintang
    if 23.6 <= t <= 24.5:
        u = (t - 23.6) / 0.9
        layer = Image.new('L', (W, 800), 0); d = ImageDraw.Draw(layer)
        x0, y0, x1, y1 = 120, 160, 560, 430
        hx, hy = x0 + (x1 - x0) * u, y0 + (y1 - y0) * u
        tl = 0.28
        tx, ty = x0 + (x1 - x0) * max(0, u - tl), y0 + (y1 - y0) * max(0, u - tl)
        n = 30
        for i in range(n):
            a = i / n
            d.line([(tx + (hx - tx) * a, ty + (hy - ty) * a), (tx + (hx - tx) * (a + 1 / n), ty + (hy - ty) * (a + 1 / n))], fill=int(255 * a), width=3)
        m = gaussian_filter(np.asarray(layer, np.float32), 1.2) / 255 * math.sin(math.pi * u)
        out[:800] += m[..., None] * np.array([255, 245, 225], np.float32) * 1.4
    # awan
    S.over(out, CLOUDS, dx=40 + t * 1.6)
    # bulan
    my = int(10 + 6 * math.sin(t / 60 * math.pi)); mx = 490
    h, w = MOON_A.shape[:2]
    ya, yb, xa, xb = max(0, my), min(H, my + h), max(0, mx), min(W, mx + w)
    sl = (slice(ya - my, yb - my), slice(xa - mx, xb - mx))
    seg = out[ya:yb, xa:xb]
    seg *= (1 - MOON_A[sl]); seg += MOON_RGB[sl]; seg += MOON_GLOW[sl] * 0.95
    # paralaks
    p = ease(t / DUR)
    S.over(out, FAR, dx=20 + p * 14); S.add(out, FAR_GLOW[:, int(20 + p * 14):int(20 + p * 14) + W], FAR[0], 0, 0.55)
    mdx = 30 + p * 34
    S.over(out, MID, dx=mdx)
    flick = 0.82 + 0.10 * math.sin(t * 11.3) + 0.06 * math.sin(t * 23.7 + 1) + 0.04 * math.sin(t * 5.1)
    xi = int(mdx)
    S.add(out, WIN_GLOW[:, xi:xi + W], MID[0], 0, 0.55 + 0.05 * flick)
    S.add(out, LAMP_GLOW[:, xi:xi + W], MID[0], 0, 0.55 * flick)
    S.over(out, FG, dx=50 + p * 70)
    # kelip-kelip
    for f in FIREFLIES:
        x = f['x'] + f['ax'] * math.sin(2 * math.pi * f['fx'] * t + f['p']) - p * 40
        y = f['y'] + f['ay'] * math.sin(2 * math.pi * f['fy'] * t + f['p'] * 1.3)
        b = max(0.0, math.sin(2 * math.pi * f['bf'] * t + f['bp'])) ** 2.5 * f['k']
        if b > 0.02:
            S.add(out, FLY, int(y) - 24, int(x) - 24, b)
    # teks
    for key, s, e, amax in T.SCHEDULE:
        a, rise = T.alpha_at(t, s, e)
        if a <= 0: continue
        a *= amax
        bl = BLOCKS[key]
        y0 = bl.y0 + int(round(rise))
        seg = out[y0:y0 + bl.h]
        seg *= (1 - bl.a * a); seg += bl.rgb * a
    # gred akhir
    out *= VIG
    out += GRAIN[int(t * FPS) % len(GRAIN)]
    fade = min(1.0, t / 1.2, (DUR - t) / 1.6)
    out *= max(0.0, fade)
    return np.clip(out, 0, 255).astype(np.uint8)

def render_index(i):
    return frame(i / FPS).tobytes()

if __name__ == '__main__':
    if sys.argv[1] == 'preview':
        for ts in sys.argv[2].split(','):
            Image.fromarray(frame(float(ts))).save(f'prev_{ts}.png')
            print('saved', ts)
    else:
        outp = sys.argv[2]
        n = int(DUR * FPS)
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                               '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-tune', 'grain', '-pix_fmt', 'yuv420p', outp], stdin=subprocess.PIPE)
        t0 = time.time()
        with Pool(4) as pool:
            for i, buf in enumerate(pool.imap(render_index, range(n), chunksize=6)):
                ff.stdin.write(buf)
                if i % 150 == 0: print(f'{i}/{n} {time.time() - t0:.0f}s', flush=True)
        ff.stdin.close(); ff.wait()
        print('selesai', time.time() - t0)
