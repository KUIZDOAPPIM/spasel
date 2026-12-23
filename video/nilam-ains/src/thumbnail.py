"""Thumbnail YouTube (1280x720) untuk video NILAM dalam AINS. Dilukis pada 1920x1080 kemudian dikecilkan."""
import sys, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.argv = sys.argv[:1]
import nilam as V
from nilam import F, pill, shadow_card, INFO, WHITE, YELLOW, INK, PURPLE

W, H = 1920, 1080
# latar: ungu pekat + cahaya jejari di kanan
y, x = np.mgrid[0:H, 0:W].astype(np.float32)
g = (x / W) * 0.5 + (y / H) * 0.5
bg = np.array([58, 16, 160], np.float32) * (1 - g[..., None]) + np.array([120, 50, 235], np.float32) * g[..., None]
glow = np.exp(-(((x - 1400) / 620) ** 2 + ((y - 520) / 460) ** 2))[..., None]
bg = bg * (1 - glow * 0.55) + np.array([196, 140, 255], np.float32) * glow * 0.55
ang = np.arctan2(y - 540, x - 1400)
rays = ((np.sin(ang * 14) > 0.55).astype(np.float32) * np.clip(1 - np.hypot(x - 1400, y - 540) / 1100, 0, 1) * 0.10)[..., None]
bg = bg + rays * 255
img = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8)).convert('RGBA')
d = ImageDraw.Draw(img)

# titik hiasan
rng = np.random.default_rng(3)
for _ in range(40):
    cx, cy, r = rng.uniform(0, W), rng.uniform(0, H), rng.uniform(3, 9)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 255, 255, int(rng.uniform(40, 110))))

def card_from(step_idx, width, rot):
    s = V.STEPS[step_idx]
    crop = INFO.crop(s['crop'])
    h = int(width * crop.height / crop.width)
    im = crop.resize((width, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2)).convert('RGBA')
    card, pad = shadow_card(width + 36, h + 36, r=34, blur=30, off=20, alpha=110)
    m = Image.new('L', (width, h), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, width - 1, h - 1], 20, fill=255)
    card.paste(im, (pad + 18, pad + 18), m)
    return card.rotate(rot, expand=True, resample=Image.BICUBIC)

# kad tangkapan skrin bertindan (kanan)
back = card_from(3, 640, 7)          # Bahan Bacaan
img.alpha_composite(back, (1040, 40))
front = card_from(8, 600, -5)        # Rekod Berjaya Dihantar
img.alpha_composite(front, (1110, 330))

# lencana "9 LANGKAH"
b = 270
badge = Image.new('RGBA', (b * 2, b * 2)); bd = ImageDraw.Draw(badge)
bd.ellipse([0, 24, b * 2, b * 2], fill=(200, 135, 0, 255))
bd.ellipse([0, 0, b * 2, b * 2 - 24], fill=YELLOW + (255,))
bd.ellipse([70, 40, b * 2 - 110, b * 0.8], fill=(255, 232, 150, 255))
bd.text((b, b * 0.86), '9', font=F('BlackItalic', 300), fill=INK, anchor='mm')
bd.text((b, b * 1.55), 'LANGKAH', font=F('ExtraBold', 70), fill=INK, anchor='mm')
badge = badge.resize((b, b), Image.LANCZOS).rotate(10, expand=True, resample=Image.BICUBIC)
img.alpha_composite(badge, (900, 660))

# logo AINS
card, pad = V.LOGO_CARD
img.alpha_composite(card, (70 - pad, 60 - pad))

# tajuk kiri
def big_text(txt, xy, size, fill, shadow=(25, 5, 80, 200)):
    f = F('BlackItalic', size)
    sh = Image.new('RGBA', (W, H)); sd = ImageDraw.Draw(sh)
    sd.text((xy[0] + 8, xy[1] + 10), txt, font=f, fill=shadow, anchor='ls')
    sh = sh.filter(ImageFilter.GaussianBlur(4))
    img.alpha_composite(sh)
    ImageDraw.Draw(img).text(xy, txt, font=f, fill=fill, anchor='ls', stroke_width=0)

tag = pill('CARA MUDAH', F('ExtraBoldItalic', 64), INK, YELLOW + (255,), 40, 8).rotate(3, expand=True, resample=Image.BICUBIC)
img.alpha_composite(tag, (70, 205))
big_text('REKOD', (66, 480), 210, WHITE)
big_text('NILAM', (66, 680), 210, WHITE)
# "DALAM AINS" dengan sorotan kuning
f = F('BlackItalic', 120)
tw = ImageDraw.Draw(img).textlength('DALAM AINS', font=f)
hl = Image.new('RGBA', (int(tw) + 70, 150)); ImageDraw.Draw(hl).rounded_rectangle([0, 0, int(tw) + 60, 140], 30, fill=YELLOW + (255,))
img.alpha_composite(hl.rotate(-2, expand=True, resample=Image.BICUBIC), (60, 718))
ImageDraw.Draw(img).text((92, 840), 'DALAM AINS', font=f, fill=INK, anchor='ls')
# cip bawah
chip = pill('Panduan murid  \u2022  2 minit', F('Bold', 40), WHITE, (255, 255, 255, 45), 36, 14, outline=(255, 255, 255, 140))
img.alpha_composite(chip, (72, 905))

out = img.convert('RGB')
out.save('../thumbnail-1920x1080.png', optimize=True)
out.resize((1280, 720), Image.LANCZOS).save('../thumbnail.jpg', quality=90, optimize=True)
print('ok')
