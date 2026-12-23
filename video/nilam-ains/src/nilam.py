"""Video tutorial 2 minit: Cara mudah merekod bahan bacaan (NILAM) dalam AINS. 1920x1080, 30 fps."""
import math, sys, subprocess, time, os, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
from multiprocessing import Pool

W, H, FPS, DUR = 1920, 1080, 30, 120.0
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, '..', 'infografik.jpg')
FD = os.path.join(HERE, 'fonts')
INFO = Image.open(SRC).convert('RGB')

PURPLE = (91, 33, 214); DEEP = (52, 18, 140); INK = (38, 20, 92); GREY = (78, 70, 110)
YELLOW = (255, 204, 46); WHITE = (255, 255, 255); LAV = (238, 230, 255)

def F(w, s): return ImageFont.truetype(os.path.join(FD, f'Poppins-{w}.ttf'), s)

def ease(x): x = min(1.0, max(0.0, x)); return x * x * (3 - 2 * x)
def ease_out(x): x = min(1.0, max(0.0, x)); return 1 - (1 - x) ** 3
def ease_back(x):
    x = min(1.0, max(0.0, x)); c = 1.70158
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2

def fade_alpha(img, a):
    if a >= 0.999: return img
    im = img.copy(); al = im.getchannel('A').point(lambda v: int(v * a)); im.putalpha(al); return im

def paste(base, img, xy, a=1.0):
    if a <= 0.003: return
    base.alpha_composite(fade_alpha(img, a), (int(round(xy[0])), int(round(xy[1]))))

def wrap(d, text, f, maxw):
    out = []
    for para in text.split('\n'):
        cur = ''
        for w in para.split():
            t = (cur + ' ' + w).strip()
            if d.textlength(t, font=f) <= maxw: cur = t
            else: out.append(cur); cur = w
        out.append(cur)
    return out

# ------------------------------------------------------------ data langkah
STEPS = [
    dict(crop=(20, 265, 385, 495), tgt=(230, 445), title='Buka laman AINS',
         desc='Taip pautan di bawah dalam pelayar web (Chrome, Safari atau Edge) pada komputer, tablet atau telefon.',
         chip='ains.moe.gov.my'),
    dict(crop=(410, 270, 768, 490), tgt=(680, 413), title='Klik Log Masuk dengan akaun DELIMa',
         desc='Butang log masuk terletak di sebelah kanan halaman utama AINS.', chip='Ada logo G'),
    dict(crop=(790, 268, 1148, 485), tgt=(970, 440), title='Log masuk akaun DELIMa murid',
         desc='Masukkan ID DELIMa dan kata laluan murid, kemudian klik butang Log Masuk.', chip='Guna akaun murid'),
    dict(crop=(22, 595, 382, 785), tgt=(203, 710), title='Klik menu BAHAN BACAAN',
         desc='Di halaman utama, pilih ikon Bahan Bacaan (di tengah, antara Carta Pendahulu dan Ciptaan Saya).', chip=None),
    dict(crop=(410, 592, 776, 790), tgt=(595, 715), title='Pilih bahan bacaan',
         desc='Senarai bahan bacaan dipaparkan. Klik bahan bacaan yang anda gemari untuk mula membaca.', chip='Pilih yang sesuai'),
    dict(crop=(800, 610, 1155, 795), tgt=(893, 738), title='Klik BACA BAHAN',
         desc='Teruskan pembacaan secara dalam talian. Baca sehingga habis sebelum merekod.', chip=None),
    dict(crop=(28, 900, 370, 1090), tgt=(268, 1040), title='Klik TAMBAH REKOD BACAAN',
         desc='Selepas selesai membaca, klik butang kuning Tambah Rekod Bacaan.', chip=None),
    dict(crop=(392, 895, 815, 1122), tgt=(423, 1095), title='Lengkapkan borang rekod',
         desc='Ikut empat peringkat: Kategori dan Jenis, Maklumat Bacaan, Penilaian dan Rumusan, dan Semakan. Beri bintang, kemudian tulis rumusan.',
         chip='Tekan mikrofon untuk rumusan guna suara'),
    dict(crop=(842, 895, 1150, 1122), tgt=(990, 1086), title='Hantar rekod / SELESAI',
         desc='Mesej "Rekod Bacaan Berjaya Dihantar!" akan keluar. Klik Selesai. Rekod anda telah disimpan.', chip=None),
]
# jadual (saat): diambil daripada timeline.json (dijana oleh masa_babak.py ikut panjang suara) jika ada
_TLP = os.environ.get('NILAM_TIMELINE', os.path.join(HERE, 'timeline.json'))
if os.path.exists(_TLP):
    TL = json.load(open(_TLP))
else:
    TL = dict(dur=dict(intro=8.0, over=6.0, **{f's{i + 1}': (13.0 if i == 7 else 10.2) for i in range(9)}, ingat=7.9, outro=3.5),
              tips=[1.0, 2.2, 3.4, 4.6])
_D = TL['dur']
T_INTRO = (0.0, _D['intro']); T_OVER = (T_INTRO[1], T_INTRO[1] + _D['over'])
t = T_OVER[1]
for i, s in enumerate(STEPS):
    s['t0'], s['t1'] = t, t + _D[f's{i + 1}']; t += _D[f's{i + 1}']
T_INGAT = (t, t + _D['ingat']); T_OUTRO = (T_INGAT[1], T_INGAT[1] + _D['outro'])
DUR = T_OUTRO[1]
TIP_T = TL['tips']
XF = 0.5   # tempoh silang pudar antara babak berlainan latar

# ------------------------------------------------------------ latar
def gradient(c0, c1, diag=True):
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    g = ((x / W) * 0.35 + (y / H) * 0.65) if diag else y / H
    arr = np.array(c0, np.float32) * (1 - g[..., None]) + np.array(c1, np.float32) * g[..., None]
    return arr

def soft_blobs(arr, blobs):
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    for (cx, cy, r, col, k) in blobs:
        m = np.exp(-(((x - cx) ** 2 + (y - cy) ** 2) / (2 * r * r)))[..., None] * k
        arr = arr * (1 - m) + np.array(col, np.float32) * m
    return arr

BG_LIGHT = Image.fromarray(np.clip(soft_blobs(gradient((250, 247, 255), (226, 214, 255)),
            [(1750, 120, 260, (255, 236, 170), 0.35), (150, 980, 320, (206, 186, 255), 0.5)]), 0, 255).astype(np.uint8)).convert('RGBA')
BG_DARK = Image.fromarray(np.clip(soft_blobs(gradient((66, 22, 170), (128, 64, 240)),
            [(1600, 200, 380, (160, 100, 255), 0.5), (300, 900, 420, (40, 10, 120), 0.5), (1500, 1000, 300, (255, 120, 200), 0.18)]), 0, 255).astype(np.uint8)).convert('RGBA')

rng = np.random.default_rng(9)
BUBBLES = [dict(x=rng.uniform(0, W), y=rng.uniform(0, H), r=rng.uniform(8, 34), sp=rng.uniform(6, 18), ph=rng.uniform(0, 6.28)) for _ in range(16)]
def bubbles(base, t, col, a):
    lay = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(lay)
    for b in BUBBLES:
        y = (b['y'] - t * b['sp']) % (H + 100) - 50
        x = b['x'] + 14 * math.sin(t * 0.5 + b['ph'])
        d.ellipse([x - b['r'], y - b['r'], x + b['r'], y + b['r']], outline=col + (a,), width=3)
    base.alpha_composite(lay)

# ------------------------------------------------------------ komponen
def shadow_card(w, h, r=36, blur=26, off=14, alpha=70, fill=WHITE):
    pad = blur * 3
    im = Image.new('RGBA', (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    sh = Image.new('L', im.size, 0); ImageDraw.Draw(sh).rounded_rectangle([pad, pad + off, pad + w, pad + h + off], r, fill=alpha)
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    col = Image.new('RGBA', im.size, (60, 20, 140, 0)); col.putalpha(sh)
    im.alpha_composite(col)
    ImageDraw.Draw(im).rounded_rectangle([pad, pad, pad + w, pad + h], r, fill=fill + (255,))
    return im, pad

def number_badge(n, size=150):
    s = size * 2
    im = Image.new('RGBA', (s, s)); d = ImageDraw.Draw(im)
    d.ellipse([10, 22, s - 10, s - 2], fill=(200, 140, 0, 255))
    d.ellipse([10, 10, s - 10, s - 14], fill=YELLOW + (255,))
    d.ellipse([40, 30, s - 60, s * 0.45], fill=(255, 230, 140, 255))
    d.text((s / 2, s / 2 - 4), str(n), font=F('ExtraBold', int(s * 0.56)), fill=INK, anchor='mm')
    return im.resize((size, size), Image.LANCZOS)

def pill(text, f, fg, bg, padx=26, pady=12, outline=None):
    tmp = ImageDraw.Draw(Image.new('RGBA', (1, 1)))
    bb = tmp.textbbox((0, 0), text, font=f, anchor='lt')
    w, h = bb[2] - bb[0] + 2 * padx, (f.size * 1.25) + 2 * pady
    im = Image.new('RGBA', (int(w) + 4, int(h) + 4)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w, h], h / 2, fill=bg, outline=outline, width=3 if outline else 0)
    d.text((w / 2, h / 2), text, font=f, fill=fg, anchor='mm')
    return im

def checkmark(size, col=(34, 170, 90)):
    s = size * 3
    im = Image.new('RGBA', (s, s)); d = ImageDraw.Draw(im)
    d.ellipse([0, 0, s - 1, s - 1], fill=col + (255,))
    d.line([(s * 0.27, s * 0.52), (s * 0.44, s * 0.68), (s * 0.74, s * 0.34)], fill=WHITE, width=int(s * 0.11), joint='curve')
    return im.resize((size, size), Image.LANCZOS)

LOGO = INFO.crop((18, 18, 276, 112)).convert('RGBA')
def logo_card(h=74):
    l = LOGO.resize((int(LOGO.width * h / LOGO.height), h), Image.LANCZOS)
    card, pad = shadow_card(l.width + 36, h + 24, r=22, blur=12, off=6, alpha=40)
    card.alpha_composite(l, (pad + 18, pad + 12))
    return card, pad
LOGO_CARD = logo_card()

# ------------------------------------------------------------ prarender langkah
CARD_W = 980
def prep_step(i, s):
    x0, y0, x1, y1 = s['crop']
    cw, ch = x1 - x0, y1 - y0
    inner_w = CARD_W - 40; inner_h = int(inner_w * ch / cw)
    s['inner'] = (inner_w, inner_h)
    up = 1.45 * inner_w / cw
    big = INFO.crop(s['crop']).resize((int(cw * up), int(ch * up)), Image.LANCZOS)
    s['big'] = big.filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
    s['up'] = up
    card, pad = shadow_card(CARD_W, inner_h + 40, r=34)
    s['card'], s['pad'] = card, pad
    s['card_xy'] = (90, (H - 80 - (inner_h + 40)) / 2 + 30)
    # panel teks kanan
    tw = 700
    im = Image.new('RGBA', (tw, 760)); d = ImageDraw.Draw(im)
    badge = number_badge(i + 1, 140)
    im.alpha_composite(badge, (0, 0))
    d.text((165, 40), f'LANGKAH {i + 1} DARIPADA 9', font=F('Bold', 26), fill=PURPLE, anchor='lt')
    d.rounded_rectangle([165, 86, 265, 94], 4, fill=YELLOW)
    y = 175
    ft = F('ExtraBold', 52 if len(s['title']) < 26 else 46)
    for ln in wrap(d, s['title'], ft, tw - 10):
        d.text((0, y), ln, font=ft, fill=INK, anchor='lt'); y += int(ft.size * 1.22)
    y += 18
    fd = F('Medium', 31)
    for ln in wrap(d, s['desc'], fd, tw - 30):
        d.text((0, y), ln, font=fd, fill=GREY, anchor='lt'); y += 46
    s['text_img'] = im
    s['chip_y'] = y + 24
    if s['chip']:
        if i == 0:
            s['chip_img'] = pill(s['chip'], F('Bold', 34), WHITE, PURPLE + (255,), 34, 16)
        else:
            s['chip_img'] = pill(s['chip'], F('SemiBold', 28), INK, (255, 236, 160, 255), 28, 12, outline=YELLOW + (255,))
    else:
        s['chip_img'] = None

for i, s in enumerate(STEPS): prep_step(i, s)

def progress(cur, t_in_step):
    im = Image.new('RGBA', (W, 90)); d = ImageDraw.Draw(im)
    n = 9; gap = 120; x0 = W / 2 - gap * (n - 1) / 2; y = 45
    d.line([(x0, y), (x0 + gap * (n - 1), y)], fill=(205, 190, 245, 255), width=6)
    if cur > 0:
        d.line([(x0, y), (x0 + gap * (cur - 1 + ease(t_in_step / 0.8)), y)], fill=PURPLE + (255,), width=6)
    fb = F('Bold', 24)
    for k in range(n):
        x = x0 + k * gap
        if k < cur:
            d.ellipse([x - 20, y - 20, x + 20, y + 20], fill=PURPLE + (255,))
            d.line([(x - 9, y + 1), (x - 2, y + 8), (x + 10, y - 7)], fill=WHITE, width=5)
        elif k == cur:
            r = 27 + 3 * math.sin(t_in_step * 5)
            d.ellipse([x - r - 6, y - r - 6, x + r + 6, y + r + 6], fill=YELLOW + (90,))
            d.ellipse([x - 27, y - 27, x + 27, y + 27], fill=YELLOW + (255,), outline=PURPLE + (255,), width=4)
            d.text((x, y + 1), str(k + 1), font=F('ExtraBold', 28), fill=INK, anchor='mm')
        else:
            d.ellipse([x - 20, y - 20, x + 20, y + 20], fill=WHITE + (255,), outline=(190, 170, 240, 255), width=3)
            d.text((x, y + 1), str(k + 1), font=fb, fill=(150, 130, 210), anchor='mm')
    return im

def header(base, a):
    card, pad = LOGO_CARD
    paste(base, card, (60 - pad, 34 - pad), a)
    d = Image.new('RGBA', (900, 60)); dd = ImageDraw.Draw(d)
    dd.text((0, 30), 'Cara Mudah Merekod Bahan Bacaan (NILAM) dalam AINS', font=F('SemiBold', 26), fill=PURPLE, anchor='lm')
    paste(base, d, (60 + card.width - 2 * pad + 26, 54), a)

def step_frame(s, i, tl):
    base = BG_LIGHT.copy()
    bubbles(base, s['t0'] + tl, (190, 165, 250), 70)
    dur = s['t1'] - s['t0']
    a_in = ease(tl / 0.5); a_out = ease((dur - tl) / 0.5); a = min(a_in, a_out)
    header(base, 1.0)
    # kad tangkapan skrin
    iw, ih = s['inner']
    x0, y0, x1, y1 = s['crop']; cw, ch = x1 - x0, y1 - y0
    tx, ty = s['tgt'][0] - x0, s['tgt'][1] - y0
    z = 1 + 0.32 * ease((tl - 1.2) / 3.0) - 0.32 * ease((tl - (dur - 2.0)) / 1.6)
    vw, vh = cw / z, ch / z
    k = ease((tl - 1.2) / 3.0) - ease((tl - (dur - 2.0)) / 1.6)
    cx = cw / 2 + (tx - cw / 2) * k; cy = ch / 2 + (ty - ch / 2) * k
    cx = min(max(cx, vw / 2), cw - vw / 2); cy = min(max(cy, vh / 2), ch - vh / 2)
    up = s['up']
    bw, bh = s['big'].size
    box = (max(0, (cx - vw / 2) * up), max(0, (cy - vh / 2) * up), min(bw, (cx + vw / 2) * up), min(bh, (cy + vh / 2) * up))
    view = s['big'].resize((iw, ih), Image.LANCZOS, box=box).convert('RGBA')
    # sorotan: malapkan sekeliling sasaran
    sx = (tx - (cx - vw / 2)) / vw * iw; sy = (ty - (cy - vh / 2)) / vh * ih
    spot = ease((tl - 3.4) / 0.6) * ease((dur - 1.6 - tl) / 0.5)
    if spot > 0.01:
        m = Image.new('L', (iw, ih), int(110 * spot)); md = ImageDraw.Draw(m)
        r = 95 * z
        md.ellipse([sx - r, sy - r * 0.75, sx + r, sy + r * 0.75], fill=0)
        m = m.filter(ImageFilter.GaussianBlur(28))
        dark = Image.new('RGBA', (iw, ih), (30, 10, 70, 255)); dark.putalpha(m)
        view.alpha_composite(dark)
        # riak 'tap'
        rd = ImageDraw.Draw(view)
        for rep in range(3):
            u = (tl - 3.6 - rep * 1.1) / 1.0
            if 0 <= u <= 1:
                rr = 30 + 90 * ease_out(u)
                rd.ellipse([sx - rr, sy - rr, sx + rr, sy + rr], outline=YELLOW + (int(255 * (1 - u) * spot),), width=8)
        ring = 46 + 4 * math.sin(tl * 6)
        rd.ellipse([sx - ring, sy - ring, sx + ring, sy + ring], outline=YELLOW + (int(230 * spot),), width=6)
    mask = Image.new('L', (iw, ih), 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, iw - 1, ih - 1], 22, fill=255)
    card = s['card'].copy(); pad = s['pad']
    card.paste(view, (pad + 20, pad + 20), mask)
    slide = (1 - ease_out(tl / 0.6)) * -80 + (1 - a_out) * -40
    paste(base, card, (s['card_xy'][0] - pad + slide, s['card_xy'][1] - pad), a)
    # teks kanan
    tx0, ty0 = 1150, 190
    ta = min(ease((tl - 0.3) / 0.5), a_out)
    paste(base, s['text_img'], (tx0 + (1 - ease_out((tl - 0.3) / 0.6)) * 60, ty0), ta)
    if s['chip_img'] is not None:
        u = (tl - 1.4) / 0.5
        if u > 0:
            sc = 0.6 + 0.4 * ease_back(u)
            ci = s['chip_img']
            ci2 = ci.resize((max(1, int(ci.width * sc)), max(1, int(ci.height * sc))), Image.LANCZOS)
            paste(base, ci2, (tx0 + (ci.width - ci2.width) / 2, ty0 + s['chip_y'] + (ci.height - ci2.height) / 2), min(ease(u), a_out))
    base.alpha_composite(progress(i, tl), (0, H - 112))
    return base

# ------------------------------------------------------------ babak lain
HEAD_KIDS = INFO.crop((800, 0, 1170, 200)).convert('RGBA')
def title_art():
    im = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(im)
    return im

def intro_frame(tl):
    base = BG_DARK.copy(); bubbles(base, tl, (200, 170, 255), 60)
    # logo
    card, pad = LOGO_CARD
    a = ease((tl - 0.2) / 0.6)
    paste(base, card, (W / 2 - card.width / 2, 120 - pad + (1 - a) * -30), a)
    # pita kuning
    u = (tl - 0.7) / 0.6
    if u > 0:
        p = pill('CARA MUDAH MEREKOD', F('ExtraBoldItalic', 64), INK, YELLOW + (255,), 46, 10)
        sc = 0.5 + 0.5 * ease_back(u)
        p2 = p.resize((int(p.width * sc), int(p.height * sc)), Image.LANCZOS)
        paste(base, p2.rotate(-2, expand=True, resample=Image.BICUBIC), (W / 2 - p2.width / 2, 245 + (p.height - p2.height) / 2), ease(u))
    for k, (txt, y, size) in enumerate([('BAHAN BACAAN (NILAM)', 470, 112), ('DALAM AINS', 610, 120)]):
        u = (tl - 1.2 - k * 0.35) / 0.6
        if u <= 0: continue
        im = Image.new('RGBA', (W, 180)); d = ImageDraw.Draw(im)
        d.text((W / 2 + 6, 96), txt, font=F('BlackItalic', size), fill=(30, 8, 90, 160), anchor='mm')
        d.text((W / 2, 90), txt, font=F('BlackItalic', size), fill=WHITE, anchor='mm')
        paste(base, im, (0, y - 90 + (1 - ease_out(u)) * 50), ease(u))
    u = (tl - 2.4) / 0.6
    if u > 0:
        im = Image.new('RGBA', (W, 80)); d = ImageDraw.Draw(im)
        d.text((W / 2, 40), 'Panduan langkah demi langkah untuk murid dan ibu bapa', font=F('Medium', 38), fill=(235, 225, 255), anchor='mm')
        paste(base, im, (0, 745), ease(u))
    u = (tl - 3.0) / 0.6
    if u > 0:
        p = pill('9 langkah  \u2022  2 minit', F('Bold', 34), WHITE, (255, 255, 255, 40), 34, 14, outline=(255, 255, 255, 120))
        paste(base, p, (W / 2 - p.width / 2, 850), ease(u))
    return base

FULL = INFO.convert('RGBA')
def overview_frame(tl):
    base = BG_LIGHT.copy(); bubbles(base, T_OVER[0] + tl, (190, 165, 250), 70)
    header(base, ease(tl / 0.6))
    h = 880; w = int(FULL.width * h / FULL.height)
    card, pad = shadow_card(w + 30, h + 30, r=30)
    z = 1 + 0.06 * tl / 6
    im = FULL.resize((int(w * z), int(h * z)), Image.LANCZOS).crop((0, 0, w, h))
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], 20, fill=255)
    card.paste(im, (pad + 15, pad + 15), m)
    a = ease(tl / 0.6)
    paste(base, card, (140 - pad, 150 - pad + (1 - a) * 40), a)
    tx = 1060
    for k, (txt, f, col, y) in enumerate([('INFOGRAFIK LENGKAP', F('Bold', 30), PURPLE, 330),
                                         ('9 langkah mudah', F('ExtraBold', 84), INK, 420),
                                         ('merekod bacaan NILAM', F('ExtraBold', 62), INK, 510),
                                         ('Jom ikut satu demi satu.', F('Medium', 38), GREY, 610)]):
        u = (tl - 0.5 - k * 0.3) / 0.5
        if u <= 0: continue
        im = Image.new('RGBA', (860, 120)); d = ImageDraw.Draw(im)
        d.text((0, 60), txt, font=f, fill=col, anchor='lm')
        paste(base, im, (tx + (1 - ease_out(u)) * 50, y - 60), ease(u))
    u = (tl - 2.0) / 0.6
    if u > 0:
        p = pill('Perlu: akaun DELIMa murid + internet', F('SemiBold', 30), INK, (255, 236, 160, 255), 30, 14, outline=YELLOW + (255,))
        paste(base, p, (tx, 700), ease(u))
    return base

TIPS = ['Gunakan akaun DELIMa murid.', 'Pilih bahan bacaan yang sesuai.', 'Lengkapkan semua maklumat dengan tepat.', 'Gunakan mikrofon (suara) atau taip rumusan.']
BOOKS = INFO.crop((20, 1112, 375, 1265)).convert('RGBA')
def ingat_frame(tl):
    base = BG_DARK.copy(); bubbles(base, tl, (200, 170, 255), 60)
    u = (tl - 0.2) / 0.6
    if u > 0:
        p = pill('Ingat!', F('BlackItalic', 96), INK, YELLOW + (255,), 60, 6)
        sc = 0.5 + 0.5 * ease_back(u)
        p2 = p.resize((int(p.width * sc), int(p.height * sc)), Image.LANCZOS).rotate(-4, expand=True, resample=Image.BICUBIC)
        paste(base, p2, (W / 2 - p2.width / 2, 120 + (p.height - p2.height) / 2), ease(u))
    for k, tip in enumerate(TIPS):
        u = (tl - TIP_T[k]) / 0.5
        if u <= 0: continue
        card, pad = shadow_card(1300, 120, r=60, blur=16, off=8, alpha=60)
        card.alpha_composite(checkmark(70), (pad + 30, pad + 25))
        ImageDraw.Draw(card).text((pad + 130, pad + 60), tip, font=F('SemiBold', 44), fill=INK, anchor='lm')
        paste(base, card, (W / 2 - 650 - pad + (1 - ease_out(u)) * -80, 330 + k * 160 - pad), ease(u))
    return base

def outro_frame(tl):
    base = BG_DARK.copy(); bubbles(base, T_OUTRO[0] + tl, (200, 170, 255), 60)
    card, pad = LOGO_CARD
    a = ease(tl / 0.5)
    paste(base, card, (W / 2 - card.width / 2, 250 - pad), a)
    im = Image.new('RGBA', (W, 400)); d = ImageDraw.Draw(im)
    d.text((W / 2, 110), 'Selamat membaca!', font=F('BlackItalic', 120), fill=WHITE, anchor='mm')
    d.text((W / 2, 230), 'Setiap bacaan, satu langkah ke hadapan.', font=F('SemiBold', 46), fill=YELLOW, anchor='mm')
    d.text((W / 2, 320), 'ains.moe.gov.my', font=F('Bold', 36), fill=(225, 215, 255), anchor='mm')
    paste(base, im, (0, 420 + (1 - ease_out((tl - 0.2) / 0.6)) * 40), ease((tl - 0.2) / 0.6))
    return base

# ------------------------------------------------------------ garis masa
SCENES = [(T_INTRO, intro_frame), (T_OVER, overview_frame)] + \
         [((s['t0'], s['t1']), (lambda tl, s=s, i=i: step_frame(s, i, tl))) for i, s in enumerate(STEPS)] + \
         [(T_INGAT, ingat_frame), (T_OUTRO, outro_frame)]
SAME_BG = {2: 'step', 3: 'step', 4: 'step', 5: 'step', 6: 'step', 7: 'step', 8: 'step', 9: 'step', 10: 'step'}

def frame(t):
    for idx, ((a, b), fn) in enumerate(SCENES):
        if a <= t < b or (idx == len(SCENES) - 1 and t >= a):
            img = fn(t - a)
            # silang pudar ke babak seterusnya jika latar berbeza
            if idx + 1 < len(SCENES) and t > b - XF and not (idx in SAME_BG and idx + 1 in SAME_BG):
                nxt = SCENES[idx + 1][1](0.0)
                img = Image.blend(img.convert('RGB'), nxt.convert('RGB'), ease((t - (b - XF)) / XF)).convert('RGBA')
            out = img.convert('RGB')
            f = min(1.0, t / 0.6, (DUR - t) / 1.0)
            if f < 1: out = Image.blend(Image.new('RGB', (W, H)), out, max(0.0, f))
            return out
    return Image.new('RGB', (W, H))

def render_index(i): return np.asarray(frame(i / FPS)).tobytes()

if __name__ == '__main__':
    if sys.argv[1] == 'preview':
        for ts in sys.argv[2].split(','):
            frame(float(ts)).save(f'p_{ts}.png'); print('saved', ts)
    else:
        n = int(DUR * FPS)
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                               '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', sys.argv[2]], stdin=subprocess.PIPE)
        t0 = time.time()
        with Pool(4) as pool:
            for i, buf in enumerate(pool.imap(render_index, range(n), chunksize=8)):
                ff.stdin.write(buf)
                if i % 300 == 0: print(f'{i}/{n} {time.time() - t0:.0f}s', flush=True)
        ff.stdin.close(); ff.wait(); print('selesai', time.time() - t0)
