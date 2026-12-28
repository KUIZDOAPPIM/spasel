"""Antara muka rekaan (bukan tangkapan laman sebenar): laman sosial 2000-an untuk skrin CRT dan suapan video untuk telefon pintar."""
import functools, sys, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
F = functools.lru_cache(None)(lambda n, s: ImageFont.truetype(f"{sys.argv[3]}/{n}.ttf", s)); B, M = "Poppins-Bold", "Poppins-Medium"
def orang(d, x, y, s, c): d.ellipse((x+s*.32, y+s*.18, x+s*.68, y+s*.54), fill=c); d.pieslice((x+s*.16, y+s*.58, x+s*.84, y+s*1.26), 180, 360, fill=c)
@functools.lru_cache(8)
def web(n):
    W, H = 960, 720; nama, a, b, latar, tx = (("Friendster", (24, 120, 120), (226, 142, 34), (236, 246, 244), (30, 60, 60)), ("MySpace", (18, 34, 92), (90, 140, 220), (22, 24, 40), (225, 232, 250)), ("Facebook", (52, 78, 142), (120, 150, 210), (242, 244, 248), (40, 50, 80)))[n]
    im = Image.new("RGB", (W, H), latar); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 34), fill=(200, 198, 188)); d.rectangle((90, 6, 800, 28), fill="white"); d.text((100, 6), "http://www.kawan-lama.net", font=F(M, 15), fill=(60, 60, 60)); [d.ellipse((12+24*i, 9, 28+24*i, 25), fill=(120, 130, 120)) for i in range(3)]
    d.rectangle((0, 34, W, 134), fill=a); d.text((28, 44), nama, font=F(B, 58), fill="white"); d.rectangle((0, 134, W, 166), fill=b); [d.text((30+150*i, 137), s, font=F(M, 20), fill="white") for i, s in enumerate(("Laman", "Profil", "Kawan", "Mesej", "Gambar"))]
    d.rectangle((28, 190, 300, 460), fill=b); orang(d, 28, 190, 270, (250, 250, 250)); d.rectangle((28, 460, 300, 470), fill=latar); [d.rounded_rectangle((28, 480+44*i, 300, 516+44*i), 6, fill=a) or d.text((44, 484+44*i), s, font=F(M, 20), fill="white") for i, s in enumerate(("Tambah kawan", "Hantar mesej", "Tulis testimoni"))]
    d.text((330, 186), ("Kawan saya (248)", "Lagu profil saya", "Apa yang anda fikirkan?")[n], font=F(B, 32), fill=tx)
    if n == 0:
        for i in range(8): x, y = 330+152*(i % 4), 240+190*(i//4); c = ((226, 142, 34), (90, 160, 90), (200, 90, 110), (70, 130, 190))[i % 4]; d.rectangle((x, y, x+136, y+136), fill=c); orang(d, x, y, 136, (250, 250, 250)); d.rectangle((x, y+142, x+110, y+154), fill=(150, 180, 178))
        [d.polygon([(346+36*i+(15 if k % 2 == 0 else 6.5)*np.sin(k*np.pi/5), 650-(15 if k % 2 == 0 else 6.5)*np.cos(k*np.pi/5)) for k in range(10)], fill=(226, 120, 20)) for i in range(5)]; d.text((530, 632), "testimoni baharu!", font=F(M, 24), fill=(226, 120, 20))
    elif n == 1:
        d.rounded_rectangle((330, 240, 930, 350), 10, fill=(50, 60, 110)); d.polygon([(356, 262), (356, 328), (412, 295)], fill="white"); [d.rectangle((440+i*16, 330-h, 450+i*16, 330), fill=(120, 190, 255)) for i, h in enumerate(np.random.default_rng(3).integers(10, 74, 29))]
        d.text((330, 372), "Kawan teratas", font=F(B, 28), fill=tx)
        for i in range(8): x, y = 330+152*(i % 4), 420+146*(i//4); d.rectangle((x, y, x+130, y+130), fill=((160, 60, 130), (60, 120, 190), (200, 120, 40), (70, 150, 110))[(i*3) % 4]); orang(d, x, y, 130, (245, 245, 250))
    else:
        d.rounded_rectangle((330, 238, 930, 300), 8, fill="white", outline=(190, 200, 220), width=2)
        for i in range(2): y = 324+200*i; d.rounded_rectangle((330, y, 930, y+184), 8, fill="white", outline=(210, 216, 230), width=2); d.rectangle((348, y+16, 404, y+72), fill=b); orang(d, 348, y+16, 56, "white"); d.rectangle((420, y+22, 640, y+36), fill=a); d.rectangle((420, y+48, 860, y+58), fill=(200, 206, 220)); d.rectangle((348, y+90, 900, y+100), fill=(214, 220, 230)); d.rectangle((348, y+112, 780, y+122), fill=(214, 220, 230)); d.text((348, y+140), "Suka  ·  Komen  ·  Kongsi", font=F(M, 21), fill=a)
    return cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR)
def hati(d, x, y, s, c): d.ellipse((x-s, y-s, x, y), fill=c); d.ellipse((x, y-s, x+s, y), fill=c); d.polygon([(x-s*.94, y-s*.24), (x+s*.94, y-s*.24), (x, y+s)], fill=c)
@functools.lru_cache(8)
def suap(n):
    W, H = 540, 1140; lat = cv2.imread(f"{sys.argv[1]}/{('z1', 'z3', 'z5')[n]}.jpg"); h, w = lat.shape[:2]; c = int(h*W/H); lat = cv2.resize(lat[:, (w-c)//2:(w-c)//2+c], (W, H), interpolation=cv2.INTER_AREA)
    im = Image.fromarray(cv2.cvtColor(lat, cv2.COLOR_BGR2RGB)); d = ImageDraw.Draw(im, "RGBA"); P = "white"
    d.rectangle((0, 0, W, 150), fill=((0, 0, 0, 120), (255, 255, 255, 235), (18, 18, 22, 235))[n]); tn = ("TikTok", "Instagram", "YouTube")[n]; f = F(B, 50); d.text(((W-f.getlength(tn))/2, 62), tn, font=f, fill=(P, (30, 30, 36), P)[n])
    x = W-62
    if n == 1:
        d.rectangle((0, 150, W, 290), fill=(255, 255, 255, 235)); [d.ellipse((18+130*i, 162, 128+130*i, 272), fill=q) or d.ellipse((27+130*i, 171, 119+130*i, 263), fill=(255, 255, 255)) or orang(d, 33+130*i, 177, 80, (190, 170, 210)) for i, q in enumerate(((230, 80, 120), (240, 150, 60), (150, 80, 210), (230, 80, 120)))]; d.rectangle((0, H-190, W, H), fill=(255, 255, 255, 235)); hati(d, 60, H-140, 28, (235, 60, 90)); d.text((110, H-168), "12.4K suka", font=F(B, 32), fill=(30, 30, 36))
    elif n == 2: d.ellipse((W/2-70, H/2-70, W/2+70, H/2+70), fill=(230, 40, 50, 235)); d.polygon([(W/2-24, H/2-38), (W/2-24, H/2+38), (W/2+42, H/2)], fill=P); d.rectangle((0, H-200, W, H), fill=(18, 18, 22, 235)); d.rectangle((0, H-200, W*.6, H-192), fill=(230, 40, 50)); d.text((28, H-170), "Video pendek hari ini", font=F(B, 32), fill=P); d.text((28, H-120), "1.2 juta tontonan", font=F(M, 26), fill=(190, 190, 200))
    else:
        hati(d, x, 560, 34, (255, 60, 100)); d.text((x-42, 600), "98K", font=F(B, 28), fill=P); d.rounded_rectangle((x-34, 680, x+34, 732), 18, fill=P); d.polygon([(x-20, 726), (x+2, 726), (x-22, 752)], fill=P); d.text((x-38, 756), "2.1K", font=F(B, 28), fill=P); d.polygon([(x-34, 850), (x+34, 880), (x-34, 910), (x-20, 880)], fill=P); d.text((28, H-170), "@budak_gen_z", font=F(B, 34), fill=P); d.text((28, H-122), "Cabaran hari ini!", font=F(M, 30), fill=P)
    return cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR)
def tampal(im, sudut, ui):
    """tampal antara muka ke dalam empat penjuru skrin plat, ikut bentuk skrin sebenar (bucu bulat, takuk)"""
    h, w = im.shape[:2]; p = np.float32([(x*w, y*h) for x, y in sudut]); x0, y0 = np.maximum(p.min(0).astype(int)-4, 0); x1, y1 = p.max(0).astype(int)+4; uh, uw = ui.shape[:2]; sk = (p[2, 1]-p[1, 1])/uh; ui = cv2.resize(ui, None, fx=sk, fy=sk, interpolation=cv2.INTER_AREA) if sk < .8 else ui; uh, uw = ui.shape[:2]
    H = cv2.getPerspectiveTransform(np.float32([(0, 0), (uw, 0), (uw, uh), (0, uh)]), p-np.float32([x0, y0])); g = cv2.warpPerspective(ui, H, (x1-x0, y1-y0), flags=cv2.INTER_LINEAR).astype(np.float32); m = np.zeros((y1-y0, x1-x0), np.uint8); cv2.fillConvexPoly(m, ((p-np.float32([x0, y0]))*16).astype(np.int32), 255, cv2.LINE_AA, 4); m = cv2.GaussianBlur(m, (0, 0), 1.2).astype(np.float32)[..., None]/255
    q = im[y0:y1, x0:x1].astype(np.float32); putih = cv2.GaussianBlur(cv2.morphologyEx((q.min(2) > 175).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)).astype(np.float32), (0, 0), 1.4)[..., None]; m = m*putih; im = im.copy(); im[y0:y1, x0:x1] = np.clip(q*(1-m)+(g*.93+q*.05)*m, 0, 255).astype(np.uint8); return im
