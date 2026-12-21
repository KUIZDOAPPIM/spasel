"""Blok teks Episod 1 dan jadualnya."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scene import font, W, H

CREAM = (250, 241, 222); GOLD = (240, 202, 136); MUTED = (196, 186, 226)

def F(kind, size):
    if kind == 'serif': return font('Fraunces.ttf', size, axes=[min(144, size), 420, 50, 0])
    if kind == 'serif-semi': return font('Fraunces.ttf', size, axes=[min(144, size), 560, 60, 0])
    if kind == 'italic': return font('Fraunces-Italic.ttf', size, axes=[min(144, size), 380, 60, 1])
    if kind == 'sans': return font('Quicksand.ttf', size, var='Medium')
    if kind == 'sans-bold': return font('Quicksand.ttf', size, var='SemiBold')
    if kind == 'arabic': return font('Amiri-Regular.ttf', size)
    raise ValueError(kind)

def tracked(d, xy, text, f, fill, track, anchor='mm'):
    widths = [d.textlength(c, font=f) for c in text]
    total = sum(widths) + track * (len(text) - 1)
    x, y = xy
    if anchor[0] == 'm': x -= total / 2
    for c, w in zip(text, widths):
        d.text((x, y), c, font=f, fill=fill, anchor='l' + anchor[1])
        x += w + track
    return total

def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur)
    return lines

class Block:
    """Kanvas RGBA penuh-lebar dengan bayang lembut, ditukar ke float premul."""
    def __init__(self, y0, h):
        self.y0, self.h = y0, h
        self.img = Image.new('RGBA', (W, h), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.img)
    def finish(self, shadow=0.55):
        a = self.img.split()[3]
        sh = a.filter(ImageFilter.GaussianBlur(14))
        sh = np.asarray(sh, np.float32)[..., None] / 255 * shadow
        rgba = np.asarray(self.img, np.float32) / 255
        al = rgba[..., 3:4]
        rgb = rgba[..., :3] * 255 * al
        # gabung bayang (hitam ungu) di bawah teks
        a_tot = al + sh * (1 - al)
        rgb = rgb + (1 - al) * sh * np.array([6, 4, 20], np.float32)
        self.rgb, self.a = rgb.astype(np.float32), a_tot.astype(np.float32)
        return self

def ornament(d, cx, y, half=150, col=GOLD):
    d.line([(cx - half, y), (cx - 22, y)], fill=col + (170,), width=2)
    d.line([(cx + 22, y), (cx + half, y)], fill=col + (170,), width=2)
    d.polygon([(cx, y - 10), (cx + 10, y), (cx, y + 10), (cx - 10, y)], fill=col + (255,))

def build_blocks():
    B = {}
    # 0 - tajuk
    b = Block(560, 640); d = b.d; cx = W / 2
    d.text((cx, 60), 'رمضان كريم', font=F('arabic', 80), fill=GOLD, anchor='mm')
    d.text((cx, 270), 'Chill', font=F('italic', 150), fill=CREAM, anchor='ms')
    d.text((cx, 410), 'Ramadan', font=F('serif-semi', 150), fill=CREAM, anchor='ms')
    ornament(d, cx, 462)
    tracked(d, (cx, 516), 'EPISOD 01', F('sans-bold', 34), GOLD, 9)
    d.text((cx, 576), 'Tetamu Yang Dirindui', font=F('italic', 46), fill=MUTED, anchor='mm')
    B['title'] = b.finish()
    # 1 - pembuka
    b = Block(700, 380); d = b.d
    d.text((cx, 110), 'Bulan yang ditunggu', font=F('serif', 76), fill=CREAM, anchor='ms')
    d.text((cx, 210), 'akhirnya hampir tiba.', font=F('italic', 76), fill=GOLD, anchor='ms')
    ornament(d, cx, 268, 110)
    tracked(d, (cx, 322), 'RAMADAN 1448H', F('sans-bold', 32), MUTED, 8)
    B['open'] = b.finish()
    # 2 - ayat
    b = Block(560, 700); d = b.d
    d.text((cx, 90), '\u201c', font=F('serif-semi', 170), fill=GOLD, anchor='mm')
    f = F('italic', 54)
    lines = ['Wahai orang-orang yang beriman!', 'Kamu diwajibkan berpuasa', 'sebagaimana diwajibkan atas',
             'orang-orang yang dahulu', 'daripada kamu, supaya', 'kamu bertakwa.']
    y = 190
    for ln in lines:
        d.text((cx, y), ln, font=f, fill=CREAM, anchor='ms'); y += 72
    ornament(d, cx, y + 6, 90)
    tracked(d, (cx, y + 62), 'SURAH AL-BAQARAH, 2:183', F('sans-bold', 30), GOLD, 5)
    B['ayat'] = b.finish()
    # 3 - bukan perlumbaan
    b = Block(740, 300); d = b.d
    d.text((cx, 110), 'Ramadan bukan', font=F('serif', 80), fill=CREAM, anchor='ms')
    d.text((cx, 200), 'perlumbaan.', font=F('serif', 80), fill=CREAM, anchor='ms')
    B['race1'] = b.finish()
    b = Block(1030, 140); d = b.d
    d.text((cx, 90), 'Ia satu perjalanan.', font=F('italic', 74), fill=GOLD, anchor='ms')
    B['race2'] = b.finish()
    # 4 - tiga niat kecil
    b = Block(560, 230); d = b.d
    tracked(d, (cx, 60), 'TIGA NIAT KECIL', F('sans-bold', 34), GOLD, 9)
    d.text((cx, 160), 'untuk minggu pertama', font=F('italic', 64), fill=CREAM, anchor='ms')
    ornament(d, cx, 205, 90)
    B['niat'] = b.finish()
    b = Block(800, 620); d = b.d
    d.rounded_rectangle([70, 10, W - 70, 600], radius=40, fill=(14, 11, 36, 150), outline=GOLD + (70,), width=2)
    B['card'] = b.finish(shadow=0.25)
    items = [('01', 'Bersahur, walau', 'seteguk air.', 'Pada sahur itu ada keberkatan.'),
             ('02', 'Satu muka surat', 'al-Quran sehari.', 'Sedikit, tetapi setiap hari.'),
             ('03', 'Kurangkan skrol,', 'tambah zikir.', 'Telefon berehat, hati pun tenang.')]
    for i, (num, l1, l2, sub) in enumerate(items):
        b = Block(830 + i * 190, 190); d = b.d
        x0 = 130
        d.text((x0, 88), num, font=F('italic', 92), fill=GOLD, anchor='ls')
        d.line([(x0 + 124, 22), (x0 + 124, 168)], fill=GOLD + (110,), width=2)
        tx = x0 + 156
        d.text((tx, 56), l1, font=F('sans-bold', 46), fill=CREAM, anchor='ls')
        d.text((tx, 112), l2, font=F('sans-bold', 46), fill=CREAM, anchor='ls')
        d.text((tx, 160), sub, font=F('italic', 34), fill=MUTED, anchor='ls')
        B[f'item{i}'] = b.finish()
    # 5 - hadis
    b = Block(600, 620); d = b.d
    tracked(d, (cx, 40), 'TAK PERLU SEMPURNA', F('sans-bold', 32), GOLD, 8)
    d.text((cx, 170), '\u201c', font=F('serif-semi', 150), fill=GOLD, anchor='mm')
    f = F('italic', 58)
    y = 280
    for ln in ['Amalan yang paling dicintai', 'Allah ialah yang berterusan,', 'walaupun sedikit.']:
        d.text((cx, y), ln, font=f, fill=CREAM, anchor='ms'); y += 78
    ornament(d, cx, y + 4, 90)
    tracked(d, (cx, y + 60), 'HADIS RIWAYAT AL-BUKHARI & MUSLIM', F('sans-bold', 28), GOLD, 4)
    B['hadis'] = b.finish()
    # 6 - penutup
    b = Block(640, 520); d = b.d
    d.text((cx, 90), 'Selamat menyambut', font=F('serif', 70), fill=CREAM, anchor='ms')
    d.text((cx, 250), 'Ramadan', font=F('italic', 170), fill=GOLD, anchor='ms')
    ornament(d, cx, 318, 130)
    d.text((cx, 400), 'Jumpa di Episod 02.', font=F('sans-bold', 42), fill=CREAM, anchor='ms')
    tracked(d, (cx, 470), 'CHILL RAMADAN', F('sans-bold', 28), MUTED, 10)
    B['end'] = b.finish()
    # label siri kecil di atas
    b = Block(300, 60); d = b.d
    tracked(d, (110, 30), 'CHILL RAMADAN  \u00b7  EP 01', F('sans-bold', 26), MUTED, 7, anchor='lm')
    B['tag'] = b.finish(shadow=0.3)
    return B

# (kunci, mula, tamat, alpha maks)
SCHEDULE = [
    ('title', 0.8, 6.9, 1), ('tag', 7.6, 58.0, 0.65),
    ('open', 7.6, 13.0, 1),
    ('ayat', 13.6, 22.4, 1),
    ('race1', 23.0, 28.4, 1), ('race2', 24.6, 28.4, 1),
    ('niat', 29.0, 46.4, 1), ('card', 29.4, 46.4, 1), ('item0', 31.0, 46.4, 1), ('item1', 35.8, 46.4, 1), ('item2', 40.6, 46.4, 1),
    ('hadis', 47.0, 53.4, 1),
    ('end', 54.0, 60.5, 1),
]

def alpha_at(t, s, e, fin=1.0, fout=0.7):
    if t < s or t > e: return 0.0, 0.0
    a = min(1, (t - s) / fin, (e - t) / fout)
    a = max(0.0, a); a = a * a * (3 - 2 * a)
    rise = (1 - min(1, (t - s) / fin)) ** 2 * 26
    return a, rise
