"""Chill Ramadan, Episod 1: renderer pemandangan malam kampung (1080x1920, 30 fps)."""
import math, sys, subprocess, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.ndimage import gaussian_filter

W, H, FPS, DUR = 1080, 1920, 30, 60.0
PAD = 120                      # lebar tambahan untuk paralaks
WW = W + PAD
SS = 2                         # supersampling untuk siluet
FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts')
rng = np.random.default_rng(1448)

def font(name, size, var=None, axes=None):
    f = ImageFont.truetype(os.path.join(FD, name), size, layout_engine=ImageFont.Layout.RAQM)
    if var: f.set_variation_by_name(var)
    if axes: f.set_variation_by_axes(axes)
    return f

# ---------------------------------------------------------------- utiliti lapisan
def mask_to_layer(mask_img, color, y0=0, y1=None):
    """mask 'L' (saiz SS) -> (y0, rgb premul, alpha) pada saiz 1x"""
    m = mask_img.resize((mask_img.width // SS, mask_img.height // SS), Image.LANCZOS)
    a = np.asarray(m, np.float32)[..., None] / 255.0
    if y1 is None: y1 = a.shape[0]
    a = a[y0:y1]
    rgb = np.array(color, np.float32)[None, None, :] * a
    return [y0, rgb, a]

def merge(dst, src):
    """letak lapisan src di atas dst (kedua-dua premul, julat y sama)"""
    dst[1] = dst[1] * (1 - src[2]) + src[1]
    dst[2] = dst[2] * (1 - src[2]) + src[2]
    return dst

def over(out, layer, dx=0.0):
    y0, rgb, a = layer
    h = rgb.shape[0]
    xi = int(math.floor(dx)); f = dx - xi
    if rgb.shape[1] > W:
        r = rgb[:, xi:xi + W] * (1 - f) + rgb[:, xi + 1:xi + 1 + W] * f
        al = a[:, xi:xi + W] * (1 - f) + a[:, xi + 1:xi + 1 + W] * f
    else:
        r, al = rgb, a
    seg = out[y0:y0 + h]
    seg *= (1 - al); seg += r

def add(out, img, y0, x0, k=1.0):
    h, w = img.shape[:2]
    ya, yb = max(0, y0), min(H, y0 + h)
    xa, xb = max(0, x0), min(W, x0 + w)
    if ya >= yb or xa >= xb: return
    out[ya:yb, xa:xb] += img[ya - y0:yb - y0, xa - x0:xb - x0] * k

# ---------------------------------------------------------------- langit
def build_sky():
    y = np.linspace(0, 1, H, dtype=np.float32)[:, None]
    stops = [(0.00, (6, 8, 26)), (0.30, (14, 17, 48)), (0.55, (30, 30, 78)),
             (0.70, (62, 46, 104)), (0.78, (108, 66, 112)), (1.00, (120, 72, 108))]
    sky = np.zeros((H, 1, 3), np.float32)
    for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
        m = ((y >= p0) & (y <= p1))[:, 0]
        t = ((y[m, 0] - p0) / (p1 - p0))
        t = t * t * (3 - 2 * t)
        sky[m, 0] = np.array(c0) * (1 - t)[:, None] + np.array(c1) * t[:, None]
    sky = np.repeat(sky, W, axis=1)
    # cahaya lembut di ufuk
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    g = np.exp(-(((xx - 380) / 700) ** 2 + ((yy - 1450) / 260) ** 2))
    sky += g[..., None] * np.array([40, 22, 18], np.float32)
    return sky

def build_stars(groups=4, n=260):
    imgs = [np.zeros((H, W), np.float32) for _ in range(groups)]
    big = [np.zeros((H, W), np.float32) for _ in range(groups)]
    for i in range(n):
        y = int((rng.random() ** 1.6) * 1350)
        x = int(rng.random() * W)
        b = rng.uniform(0.25, 1.0) * (1 - y / 1600)
        g = i % groups
        if rng.random() < 0.07:
            big[g][y, x] += b * 6
        else:
            imgs[g][y, x] += b * 2.2
    out = []
    for g in range(groups):
        s = gaussian_filter(imgs[g], 0.8) * 255 + gaussian_filter(big[g], 1.6) * 255 + gaussian_filter(big[g], 5) * 90
        out.append(np.clip(s, 0, 255)[..., None] * np.array([1.0, 0.97, 0.9], np.float32))
    return out

def build_moon():
    R, cx, cy = 96, 320, 320
    S = 640
    big = Image.new('L', (S * SS, S * SS), 0)
    d = ImageDraw.Draw(big)
    d.ellipse([(cx - R) * SS, (cy - R) * SS, (cx + R) * SS, (cy + R) * SS], fill=255)
    disc = np.asarray(big.resize((S, S), Image.LANCZOS), np.float32) / 255
    sh = Image.new('L', (S * SS, S * SS), 0)
    d = ImageDraw.Draw(sh)
    ox, oy = -0.16 * R, -0.36 * R
    d.ellipse([(cx + ox - R * 1.02) * SS, (cy + oy - R * 1.02) * SS, (cx + ox + R * 1.02) * SS, (cy + oy + R * 1.02) * SS], fill=255)
    shadow = np.asarray(sh.resize((S, S), Image.LANCZOS), np.float32) / 255
    lit = np.clip(disc - shadow, 0, 1)
    dark = np.clip(disc - lit, 0, 1) * 0.9
    a = np.clip(lit + dark, 0, 1)[..., None]
    col = np.array([255, 241, 206], np.float32)
    rgb = lit[..., None] * col + dark[..., None] * np.array([30, 32, 66], np.float32)
    glow = (gaussian_filter(lit, 18) * 0.55 + gaussian_filter(lit, 60) * 0.9)[..., None] * np.array([255, 214, 160], np.float32)
    return rgb.astype(np.float32), a.astype(np.float32), glow.astype(np.float32)

def build_clouds():
    hh = 900
    m = np.zeros((hh, WW + 200), np.float32)
    for band_y, n in ((260, 9), (640, 7)):
        for _ in range(n):
            x = rng.uniform(0, WW + 200); y = band_y + rng.normal(0, 40)
            rx = rng.uniform(120, 300); ry = rng.uniform(10, 26)
            yy, xx = np.ogrid[0:hh, 0:WW + 200]
            m += np.exp(-(((xx - x) / rx) ** 2 + ((yy - y) / ry) ** 2)) * rng.uniform(0.4, 0.9)
    m = gaussian_filter(m, 10)
    a = np.clip(m * 0.32, 0, 0.32)[..., None]
    rgb = a * np.array([120, 104, 168], np.float32)
    return [380, rgb.astype(np.float32), a.astype(np.float32)]

# ---------------------------------------------------------------- siluet
def poly(d, pts, fill=255):
    d.polygon([(x * SS, y * SS) for x, y in pts], fill=fill)

def hill_pts(base, amp, freqs, phase, x0=0, x1=WW, bottom=H):
    xs = np.linspace(x0, x1, 200)
    ys = base + sum(a * np.sin(xs / f + p) for a, f, p in zip(amp, freqs, phase))
    return list(zip(xs, ys)) + [(x1, bottom), (x0, bottom)]

def onion(cx, base_y, w, top_y):
    right = []
    n = 48
    for i in range(n + 1):
        t = i / n
        y = base_y + (top_y - base_y) * t
        if t < 0.35:
            r = w / 2 * (0.80 + 0.20 * math.sin(math.pi / 2 * t / 0.35))
        else:
            u = (t - 0.35) / 0.65
            r = w / 2 * max(0.0, math.cos(math.pi / 2 * u)) ** 1.8
        right.append((cx + r, y))
    left = [(2 * cx - x, y) for x, y in reversed(right)]
    return right + left

def build_far():
    img = Image.new('L', (WW * SS, H * SS), 0)
    d = ImageDraw.Draw(img)
    poly(d, hill_pts(1462, (14, 9), (140, 61), (0.4, 1.9)))
    # masjid
    cx = 360
    d.rectangle([(cx - 100) * SS, 1372 * SS, (cx + 100) * SS, 1470 * SS], fill=255)
    d.rectangle([(cx - 50) * SS, 1336 * SS, (cx + 50) * SS, 1374 * SS], fill=255)
    poly(d, onion(cx, 1340, 128, 1232))
    d.rectangle([(cx - 1.5) * SS, 1200 * SS, (cx + 1.5) * SS, 1236 * SS], fill=255)
    for mx in (cx - 150, cx + 150):
        d.rectangle([(mx - 11) * SS, 1250 * SS, (mx + 11) * SS, 1470 * SS], fill=255)
        d.rectangle([(mx - 17) * SS, 1300 * SS, (mx + 17) * SS, 1308 * SS], fill=255)
        d.rectangle([(mx - 15) * SS, 1250 * SS, (mx + 15) * SS, 1256 * SS], fill=255)
        poly(d, onion(mx, 1252, 28, 1212))
        d.rectangle([(mx - 1) * SS, 1196 * SS, (mx + 1) * SS, 1214 * SS], fill=255)
    for sx in (cx - 60, cx + 60):
        poly(d, onion(sx, 1374, 44, 1338))
    # bulan sabit kecil di puncak kubah
    for (x, y, r) in ((cx, 1192, 7), (cx - 150, 1190, 4), (cx + 150, 1190, 4)):
        d.ellipse([(x - r) * SS, (y - r) * SS, (x + r) * SS, (y + r) * SS], fill=255)
        d.ellipse([(x - r + r * 0.55) * SS, (y - r - r * 0.25) * SS, (x + r + r * 0.55) * SS, (y + r - r * 0.25) * SS], fill=0)
    # barisan pokok jauh
    for x in np.arange(0, WW, 7):
        if abs(x - cx) < 175: continue
        h = 16 + 10 * math.sin(x / 23) + 8 * math.sin(x / 7.3) + rng.uniform(0, 8)
        base = 1462 + 14 * math.sin(x / 140 + 0.4) + 9 * math.sin(x / 61 + 1.9)
        d.ellipse([(x - 9) * SS, (base - h) * SS, (x + 9) * SS, (base + 10) * SS], fill=255)
    lay = mask_to_layer(img, (34, 26, 62), 1180)
    # kabus ufuk: sedikit lebih terang di atas
    yy = np.arange(lay[1].shape[0], dtype=np.float32)[:, None, None]
    haze = np.clip(1 - yy / 320, 0, 1) * 0.10
    lay[1] = lay[1] + lay[2] * haze * np.array([110, 80, 140], np.float32)
    # tingkap masjid yang malap
    win = Image.new('L', (WW * SS, H * SS), 0); d2 = ImageDraw.Draw(win)
    for i in range(7):
        x = cx - 78 + i * 26
        d2.rounded_rectangle([(x - 5) * SS, 1398 * SS, (x + 5) * SS, 1424 * SS], radius=5 * SS, fill=255)
    for mx in (cx - 150, cx + 150):
        d2.rectangle([(mx - 3) * SS, 1270 * SS, (mx + 3) * SS, 1284 * SS], fill=200)
    lw = mask_to_layer(win, (255, 196, 120), 1180)
    lw[1] *= 0.75; lw[2] *= 0.75
    merge(lay, lw)
    wl = np.asarray(win.resize((WW, H), Image.LANCZOS), np.float32)[1180:] / 255
    glow = gaussian_filter(wl, 10)[..., None] * np.array([255, 170, 90], np.float32) * 0.9
    return lay, glow

def palm(d, base, top, bend, w0, w1, frond_len, angles, droop=0.55):
    (bx, by), (tx, ty) = base, top
    cx, cy = (bx + tx) / 2 + bend, (by + ty) / 2
    n = 120
    for i in range(n + 1):
        t = i / n
        x = (1 - t) ** 2 * bx + 2 * (1 - t) * t * cx + t * t * tx
        y = (1 - t) ** 2 * by + 2 * (1 - t) * t * cy + t * t * ty
        r = w0 + (w1 - w0) * t
        d.ellipse([(x - r) * SS, (y - r) * SS, (x + r) * SS, (y + r) * SS], fill=255)
    for ang in angles:
        th = math.radians(ang)
        L = frond_len * rng.uniform(0.85, 1.1)
        dr = droop * rng.uniform(0.8, 1.2)
        spine = []
        for i in range(41):
            s = i / 40
            x = tx + L * s * math.cos(th)
            y = ty + L * s * math.sin(th) + dr * L * s * s
            spine.append((x, y))
        for i in range(len(spine) - 1):
            wd = max(1, 5 * (1 - i / 40))
            d.line([(spine[i][0] * SS, spine[i][1] * SS), (spine[i + 1][0] * SS, spine[i + 1][1] * SS)], fill=255, width=int(wd * SS))
        for i in range(2, 40, 1):
            x, y = spine[i]; x2, y2 = spine[i + 1]
            dx, dy = x2 - x, y2 - y; ln = math.hypot(dx, dy) or 1
            ux, uy = dx / ln, dy / ln
            leaf = (L * 0.30) * math.sin(math.pi * (0.15 + 0.85 * i / 40)) ** 0.7
            for side in (-1, 1):
                nx, ny = -uy * side, ux * side
                ex = x + (nx * 0.55 + ux * 0.45) * leaf
                ey = y + (ny * 0.55 + uy * 0.45) * leaf + leaf * 0.55
                poly(d, [(x, y), (x + ux * 4, y + uy * 4), (ex, ey)])
    d.ellipse([(tx - 12) * SS, (ty - 10) * SS, (tx + 12) * SS, (ty + 14) * SS], fill=255)
    for k in range(5):
        a = rng.uniform(0, 2 * math.pi)
        x, y = tx + 10 * math.cos(a), ty + 12 + 6 * math.sin(a)
        d.ellipse([(x - 7) * SS, (y - 7) * SS, (x + 7) * SS, (y + 7) * SS], fill=255)

FROND_ANGLES = [-175, -150, -125, -100, -80, -55, -30, -5, 20, 160, 185, -165, -15]

HOUSE = dict(x0=640, x1=1010, floor=1572, wall_top=1440, peak=1268, ground=1690)

def build_mid():
    img = Image.new('L', (WW * SS, H * SS), 0)
    d = ImageDraw.Draw(img)
    poly(d, hill_pts(1680, (10, 6), (210, 77), (2.1, 0.3)))
    # pokok kelapa di belakang rumah
    palm(d, (1080, 1690), (1040, 1170), 40, 10, 7, 175, FROND_ANGLES)
    palm(d, (560, 1690), (600, 1300), -30, 8, 6, 120, FROND_ANGLES[::2], droop=0.6)
    # rumah kampung bertiang
    hx0, hx1, fl, wt, pk, gr = HOUSE['x0'], HOUSE['x1'], HOUSE['floor'], HOUSE['wall_top'], HOUSE['peak'], HOUSE['ground']
    mx = (hx0 + hx1) / 2
    d.rectangle([(hx0 + 18) * SS, wt * SS, (hx1 - 18) * SS, fl * SS], fill=255)
    d.rectangle([(hx0 - 4) * SS, (fl - 6) * SS, (hx1 + 4) * SS, (fl + 8) * SS], fill=255)
    for x in np.linspace(hx0 + 14, hx1 - 14, 6):
        d.rectangle([(x - 6) * SS, fl * SS, (x + 6) * SS, gr * SS], fill=255)
    poly(d, [(hx0 - 22, wt + 12), (mx, pk), (hx1 + 22, wt + 12), (hx1 + 22, wt + 22), (mx, pk + 14), (hx0 - 22, wt + 22)])
    poly(d, [(hx0 + 10, wt + 10), (mx, pk + 10), (hx1 - 10, wt + 10)])
    # silang gunting
    for sgn in (-1, 1):
        d.line([((mx - sgn * 4) * SS, (pk + 18) * SS), ((mx + sgn * 30) * SS, (pk - 34) * SS)], fill=255, width=7 * SS)
    # tangga
    for i in range(6):
        y = fl + 8 + i * 19
        d.rectangle([(mx - 34 - i * 10) * SS, y * SS, (mx + 34 + i * 10) * SS, (y + 6) * SS], fill=255)
    d.line([((mx - 36) * SS, fl * SS), ((mx - 96) * SS, gr * SS)], fill=255, width=6 * SS)
    d.line([((mx + 36) * SS, fl * SS), ((mx + 96) * SS, gr * SS)], fill=255, width=6 * SS)
    # tali pelita
    d.line([((hx0 - 2) * SS, (wt + 18) * SS), ((hx0 - 2) * SS, (wt + 52) * SS)], fill=255, width=2 * SS)
    lay = mask_to_layer(img, (18, 13, 36), 1100)
    # tingkap & pintu bercahaya
    win = Image.new('L', (WW * SS, H * SS), 0); d2 = ImageDraw.Draw(win)
    rects = [(hx0 + 50, 1468, hx0 + 112, 1540), (hx1 - 112, 1468, hx1 - 50, 1540), (mx - 26, 1458, mx + 26, 1566)]
    for r in rects:
        d2.rectangle([v * SS for v in r], fill=255)
    # tingkap angin (ukiran) pada tebar layar
    for i in range(-3, 4):
        x = mx + i * 16
        top = pk + 52 + abs(i) * 22
        d2.rectangle([(x - 4) * SS, top * SS, (x + 4) * SS, (wt + 4) * SS], fill=110)
    bars = ImageDraw.Draw(win)
    for (a, b, c, e) in rects[:2]:
        bars.rectangle([((a + c) / 2 - 2) * SS, b * SS, ((a + c) / 2 + 2) * SS, e * SS], fill=0)
        bars.rectangle([a * SS, ((b + e) / 2 - 2) * SS, c * SS, ((b + e) / 2 + 2) * SS], fill=0)
    # bayang daun pintu terbuka
    bars.polygon([((mx - 26) * SS, 1458 * SS), ((mx - 8) * SS, 1464 * SS), ((mx - 8) * SS, 1560 * SS), ((mx - 26) * SS, 1566 * SS)], fill=0)
    # pelita tergantung
    lx, ly = hx0 - 2, wt + 66
    bars.rounded_rectangle([(lx - 9) * SS, (ly - 14) * SS, (lx + 9) * SS, (ly + 14) * SS], radius=6 * SS, fill=255)
    lw = mask_to_layer(win, (255, 190, 110), 1100)
    merge(lay, lw)
    wl = np.asarray(win.resize((WW, H), Image.LANCZOS), np.float32)[1100:] / 255
    win_glow = (gaussian_filter(wl, 14) * 0.9 + gaussian_filter(wl, 60) * 1.6)[..., None] * np.array([255, 160, 80], np.float32)
    lamp = np.zeros((H - 1100, WW), np.float32)
    lamp[ly - 1100, lx] = 1
    lamp_glow = (gaussian_filter(lamp, 22) * 2600 + gaussian_filter(lamp, 70) * 9000)[..., None] * np.array([255, 170, 90], np.float32)
    return lay, win_glow, lamp_glow

def build_fg():
    img = Image.new('L', (WW * SS, H * SS), 0)
    d = ImageDraw.Draw(img)
    poly(d, hill_pts(1790, (22, 9), (260, 53), (0.6, 2.2)))
    for x in np.arange(0, WW, 5):
        base = 1790 + 22 * math.sin(x / 260 + 0.6) + 9 * math.sin(x / 53 + 2.2) + 4
        h = rng.uniform(18, 62)
        lean = rng.uniform(-14, 14)
        poly(d, [(x - 2.5, base), (x + lean, base - h), (x + 2.5, base)])
    palm(d, (60, 1930), (150, 1210), 110, 17, 11, 290, FROND_ANGLES, droop=0.5)
    # rumpun pokok renek kanan
    for i in range(14):
        x = 860 + rng.uniform(0, 240); y = 1790 + rng.uniform(-30, 10); r = rng.uniform(26, 58)
        d.ellipse([(x - r) * SS, (y - r) * SS, (x + r) * SS, (y + r) * SS], fill=255)
    return mask_to_layer(img, (7, 5, 17), 1100)

def build_vignette():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    r = np.sqrt(((xx - W / 2) / (W * 0.78)) ** 2 + ((yy - H * 0.47) / (H * 0.68)) ** 2)
    v = 1 - 0.42 * np.clip(r - 0.45, 0, 1) ** 1.5
    return v[..., None].astype(np.float32)

def build_grain(n=8):
    return [rng.normal(0, 4.2, (H, W, 1)).astype(np.float32) for _ in range(n)]

def build_firefly_sprite():
    s = 48
    yy, xx = np.mgrid[0:s, 0:s].astype(np.float32) - s / 2
    r2 = xx ** 2 + yy ** 2
    g = np.exp(-r2 / (2 * 2.2 ** 2)) * 1.0 + np.exp(-r2 / (2 * 9 ** 2)) * 0.35
    return (g[..., None] * np.array([215, 255, 140], np.float32)).astype(np.float32)
