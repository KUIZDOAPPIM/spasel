"""Thumbnail 1280x720: separuh dulu, separuh sekarang. python 8_thumbnail.py PLAT FON KELUAR.jpg DULU cx cy zum KINI cx cy zum"""
import sys, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
P, FON, O, a, ax, ay, az, b, bx, by, bz = sys.argv[1:]; W, H = 1280, 720
def pot(p, cx, cy, z, w):
    im = cv2.imread(f"{P}/{p}.jpg"); h0, w0 = im.shape[:2]; ch = h0/float(z); cw = ch*w/H; x = np.clip(float(cx)*w0-cw/2, 0, w0-cw); y = np.clip(float(cy)*h0-ch/2, 0, h0-ch)
    return cv2.resize(im[int(y):int(y+ch), int(x):int(x+cw)], (w, H), interpolation=cv2.INTER_AREA).astype(np.float32)/255
w = W//2+60; L = pot(a, ax, ay, az, w); Q = pot(b, bx, by, bz, w); y = (L@np.float32([.114, .587, .299]))[..., None]; L = (y+(L-y)*.78)*np.float32([.80, 1.0, 1.12])+.03; y = (Q@np.float32([.114, .587, .299]))[..., None]; Q = (y+(Q-y)*1.28)*1.06
o = np.zeros((H, W, 3), np.float32); o[:, :w] = L; v, u = np.mgrid[0:H, 0:W].astype(np.float32); s = W/2+34-68*v/H; m = np.clip(u-s, 0, 1)[..., None]; z = o.copy(); z[:, -w:] = Q; o = o*(1-m)+z*m; g = np.clip((v-H*.50)/(H*.5), 0, 1)[..., None]; o *= 1-.78*g**1.1
d = np.abs(u-s)[..., None]; o = np.where(d < 4, np.float32([.55, .86, 1.0]), o+np.exp(-(d/16)**2)*np.float32([.25, .5, .7])*.7)
im = Image.fromarray((np.clip(o, 0, 1)[:, :, ::-1]*255).astype(np.uint8)); f = lambda n, z, wg=None: (lambda t: (t.set_variation_by_axes([wg]) if wg else None, t)[1])(ImageFont.truetype(f"{FON}/{n}.ttf", z))
def tulis(s, x, y, ft, c):
    global im
    b = Image.new("L", im.size); ImageDraw.Draw(b).text((x, y), s, font=ft, fill=255, anchor="mm", stroke_width=10); b = b.filter(ImageFilter.GaussianBlur(9)); im = Image.composite(Image.new("RGB", im.size, (14, 8, 4)), im, b.point(lambda q: int(q*.82))); ImageDraw.Draw(im).text((x, y), s, font=ft, fill=c, anchor="mm", stroke_width=3, stroke_fill=(30, 16, 8))
tulis("RAYA", W*.235, 498, f("Playfair", 84, 900), (255, 240, 214)); tulis("DULU", W*.235, 603, f("Playfair", 146, 900), (255, 204, 96)); tulis("RAYA", W*.755, 498, f("Playfair", 84, 900), (240, 250, 255)); tulis("SEKARANG", W*.755, 608, f("Playfair", 104, 900), (146, 236, 214))
dr = ImageDraw.Draw(im); dr.ellipse([W/2-58, 500, W/2+58, 616], fill=(176, 28, 36), outline=(255, 236, 200), width=5); dr.text((W/2, 553), "VS", font=f("Poppins-Bold", 54), fill="white", anchor="mm")
for s, x in (("1980", 92), ("2026", W-92)): dr.rounded_rectangle([x-62, 26, x+62, 80], 12, fill=(20, 14, 10)); dr.text((x, 53), s, font=f("Poppins-Bold", 38), fill=(255, 226, 160), anchor="mm")
im.save(O, quality=93)
