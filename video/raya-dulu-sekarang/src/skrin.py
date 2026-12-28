"""Skrin telefon rekaan (bukan antara muka mana-mana aplikasi sebenar): ucapan pukal dan duit raya digital."""
import functools, numpy as np, cv2, os, sys
from PIL import Image, ImageDraw, ImageFont
FON = next((a for a in sys.argv if a.rstrip("/").endswith("fon")), "fon"); F = functools.lru_cache(None)(lambda n, s: ImageFont.truetype(f"{FON}/Poppins-{n}.ttf", s))
LS = lambda s: float(np.clip(s, 0, 1)**2*(3-2*np.clip(s, 0, 1)))
def tengah(d, x, y, s, f, c): d.text((x-f.getlength(s)/2, y), s, font=f, fill=c)
def mesej(q, w=600, h=1200):
    im = Image.new("RGB", (w, h), (236, 242, 238)); d = ImageDraw.Draw(im); d.rectangle([0, 0, w, 150], fill=(24, 120, 104)); d.ellipse([34, 62, 100, 128], fill=(246, 214, 140)); d.text((122, 62), "Ucapan Raya", font=F("SemiBold", 36), fill="white"); n = int(np.clip(12+(q/3.4)**1.6*236, 12, 248)); d.text((122, 106), f"dihantar kepada {n} orang", font=F("Medium", 23), fill=(206, 236, 228))
    M = ["Selamat Hari Raya!", "Maaf zahir dan batin", "Selamat Hari Raya, Mak Long", "Selamat Hari Raya, bos", "Maaf zahir batin semua", "Selamat Hari Raya, jiran!", "Selamat Hari Raya!", "Maaf zahir dan batin", "Selamat Hari Raya, cikgu", "Selamat Hari Raya!", "Maaf zahir batin", "Selamat Hari Raya!"]
    i0 = .25; dt = .36; kini = (q-i0)/dt; tatal = max(0, kini-6.2)*122
    for i, s in enumerate(M*2):
        a = LS((kini-i)*1.8)
        if a <= 0: break
        y = 190+i*122-tatal; x1 = w-34; x0 = x1-F("Medium", 29).getlength(s)-92
        if y < 60: continue
        y += 26*(1-a); d.rounded_rectangle([x0, y, x1, y+92], 24, fill=(206, 240, 204)); d.text((x0+26, y+20), s, font=F("Medium", 29), fill=(34, 52, 46)); [d.line([(x1-52+k, y+66), (x1-45+k, y+73), (x1-32+k, y+58)], fill=(60, 150, 210), width=3) for k in (0, 9)]
    d.rectangle([0, 0, w, 150], fill=(24, 120, 104)); d.ellipse([34, 62, 100, 128], fill=(246, 214, 140)); d.text((122, 62), "Ucapan Raya", font=F("SemiBold", 36), fill="white"); d.text((122, 106), f"dihantar kepada {n} orang", font=F("Medium", 23), fill=(206, 236, 228)); return np.asarray(im)[:, :, ::-1]
@functools.lru_cache(1)
def corak(n=25):               # corak hiasan rawak; sengaja bukan kod yang boleh diimbas
    r = np.random.default_rng(41); g = r.random((n, n)) > .52
    for y, x in ((0, 0), (0, n-7), (n-7, 0)): g[y:y+8 if y == 0 else n, max(x-1, 0):x+8] = False; g[y:y+7, x:x+7] = True; g[y+1:y+6, x+1:x+6] = False; g[y+2:y+5, x+2:x+5] = True; g[y+3, x+3] = False
    return g
def imbas(q, w=600, h=1200):
    im = Image.new("RGB", (w, h), (250, 248, 242)); d = ImageDraw.Draw(im); d.rectangle([0, 0, w, 170], fill=(20, 122, 92)); tengah(d, w/2, 78, "Duit Raya Digital", F("SemiBold", 42), "white"); a = LS((q-2.55)/.35)
    if a < 1:
        g = corak(); s = 16; x0 = (w-25*s)//2; y0 = 330
        for y in range(25):
            for x in range(25):
                if g[y, x]: d.rectangle([x0+x*s, y0+y*s, x0+x*s+s-1, y0+y*s+s-1], fill=(24, 40, 36))
        for x, y, u, v in ((x0-34, y0-34, 1, 1), (x0+434, y0-34, -1, 1), (x0-34, y0+434, 1, -1), (x0+434, y0+434, -1, -1)): d.line([(x, y+70*v), (x, y), (x+70*u, y)], fill=(20, 160, 116), width=10)
        y = y0+400*(.5-.5*np.cos(q*3.1)); d.rectangle([x0-24, y-3, x0+424, y+3], fill=(40, 200, 140)); tengah(d, w/2, 850, "Imbas untuk terima", F("Medium", 34), (70, 84, 78))
    if a > 0:
        o = Image.new("RGB", (w, h), (250, 248, 242)); d = ImageDraw.Draw(o); d.rectangle([0, 0, w, 170], fill=(20, 122, 92)); tengah(d, w/2, 78, "Duit Raya Digital", F("SemiBold", 42), "white"); r = 118*min(1.12*a, 1.12-(.12*LS((q-2.9)/.25))); d.ellipse([w/2-r, 480-r, w/2+r, 480+r], fill=(34, 176, 120)); d.line([(w/2-52*r/118, 484), (w/2-14*r/118, 522), (w/2+58*r/118, 440)], fill="white", width=18)
        tengah(d, w/2, 660, "RM10.00", F("Bold", 96), (24, 60, 48)); tengah(d, w/2, 790, "Diterima daripada Atuk", F("Medium", 34), (70, 84, 78)); im = Image.blend(im, o, a)
    return np.asarray(im)[:, :, ::-1]
def tampal_skrin(quad, lukis, longgar=.16, putih=True):
    """quad: 4 bucu skrin (kiri-atas, kanan-atas, kanan-bawah, kiri-bawah) dalam pecahan plat. Jari yang menutup skrin dikekalkan melalui persamaan warna."""
    simpan = {}
    def f(im, q, s, mod):
        H, W = im.shape[:2]; Q = np.float32([[x*W, y*H] for x, y in quad]); g = lukis(q); h, w = g.shape[:2]; x0, y0 = np.floor(Q.min(0)).astype(int)-2; x1, y1 = np.ceil(Q.max(0)).astype(int)+2; x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, W), min(y1, H); M = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), Q-np.float32([x0, y0])); r = im[y0:y1, x0:x1].astype(np.float32)/255
        if "m" not in simpan:
            m = cv2.warpPerspective(np.ones((h, w), np.float32), M, (x1-x0, y1-y0), flags=cv2.INTER_AREA); c = np.median(r[m > .99], 0); L = r.mean(2)
            if longgar: jarak = np.abs(r/(L[..., None]+1e-3)-c/(c.mean()+1e-3)).max(2)+np.clip(np.abs(L-c.mean())-.22, 0, 1)*1.2; m = m*(1-np.clip((cv2.GaussianBlur(jarak, (0, 0), 1.2)-longgar)/.08, 0, 1))
            simpan["m"] = cv2.GaussianBlur(m, (0, 0), .8)[..., None]; simpan["t"] = np.clip(cv2.GaussianBlur(L, (0, 0), 25)/max(c.mean(), .05), .6, 1.15)[..., None]
        u = cv2.warpPerspective(g, M, (x1-x0, y1-y0), flags=cv2.INTER_AREA).astype(np.float32)/255*simpan["t"]; m = simpan["m"]; im[y0:y1, x0:x1] = np.clip((r*(1-m)+u*m)*255, 0, 255).astype(np.uint8); return im
    return f
