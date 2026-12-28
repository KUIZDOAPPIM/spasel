"""Thumbnail 9:16. python 8_thumbnail.py PLAT KERJA FON KELUAR.jpg"""
import sys, cv2, numpy as np, importlib
V = importlib.import_module("6_video"); W, H = V.W, V.H; s = V.S[3]; V.kw_ = V.kw; V.kw = lambda *a: 1e9                 # tiga jalur tanpa tulisan babak
o = V.tiga(s, s["a"]+1.6, .5, [(1.28, .50, .40), (1.10, .48, .45), (1.14, .57, .50)]); g = np.arange(H)[:, None, None]/H; o = o*np.clip(1-.78*np.exp(-((g-.07)/.11)**2)-.86*V.sm(.60, .80, g), 0, 1).astype(np.float32)
V.timbul(o, "5 FAKTA", 236, V.WARNA["n"], W/2+10, 185, -.14, sk=.90)
for i, (e, n) in enumerate((("x", "GEN X"), ("y", "GEN Y"), ("z", "GEN Z"))): V.tampal(o, V.tulis(n, 104, V.WARNA[e], 13), 185+355*i, 1150, 1, 1, 4)
V.timbul(o, "KORANG", 190, V.KRIM, W/2, 1345, .12, sk=.95); V.timbul(o, "GEN MANA?", 176, V.WARNA["n"], W/2+16, 1525, -.10, sk=.88)
cv2.imwrite(sys.argv[4], np.clip(o*255+.5, 0, 255).astype(np.uint8), [1, 93])
