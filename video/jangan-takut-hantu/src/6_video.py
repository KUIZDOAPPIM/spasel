"""Komposit 4K/24fps: kamera 2.5D ikut kedalaman, kabus, cahaya, debu, kejutan, sarikata, tajuk, kredit, bijirin filem.
python 6_video.py PLAT SUARA FON KELUAR.mp4 BINGKAI_MULA BINGKAI_TAMAT   |   ... KELUAR.jpg SAAT[,SAAT...]"""
import sys, json, subprocess, functools, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
PLAT, SUARA, FON, OUT, *JULAT = sys.argv[1:]
cv2.setNumThreads(1); W, H, FPS = 3840, 2160, 24; w, h = 960, 540; J = json.load(open(f"{SUARA}/jadual.json"))
rng = np.random.default_rng(5); sm = lambda a, b, x: (lambda u: u*u*(3-2*u))(np.clip((x-a)/(b-a+1e-9), 0, 1))
def kunci(pts, t): p = np.array(pts, float); return float(np.interp(t, p[:, 0], p[:, 1]))

# ============ SYOT ============  z=zum(mula,tamat) f=titik fokus(mula,tamat) k=kekuatan dolly 3D s=ayunan sisi  e=kunci dedahan
S = [
 dict(p="s01", a=0, b=8.7, z=(1.0,1.20), f=((.5,.5),(.42,.56)), k=.06, kabus=.55, kelip=.35, e=[(0,0),(2.4,1),(8.7,1)], lintas=(6.2,7.5,.4585,.545,.024,.085), debu=0),
 dict(p="s02", a=8.4, b=12.6, z=(1.0,1.14), f=((.5,.5),(.5,.5)), k=.14, kabus=.30, kelip=.45, e=[(8.4,.95),(11.9,.9),(12.0,.15),(12.1,.7),(12.25,.1),(12.6,.05)]),
 dict(p="s02b", a=12.6, b=14.55, z=(1.14,1.36), f=((.5,.5),(.54,.46)), k=.12, kabus=.26, kelip=.3, e=[(12.6,.05),(12.85,.75),(13.0,.4),(13.15,.95),(14.0,.9),(14.05,.2),(14.15,.8),(14.2,0),(14.6,0)]),
 dict(p="s02c", a=15.0, b=15.95, z=(1.30,2.40), f=((.505,.40),(.505,.35)), k=.30, kabus=.05, e=[(15,1.9),(15.09,1.25),(15.4,1.2),(15.47,.05),(15.53,1.4),(15.8,1.1),(15.88,0),(16,0)], goncang=34, ca=9),
 dict(p="s01", a=16.4, b=20.7, z=(1.36,1.28), f=((.45,.37),(.45,.36)), k=.06, kabus=.65, e=[(16.4,.5),(16.5,.34),(19.9,.30),(20.6,0)], sejuk=1),
 dict(p="s04", a=20.6, b=27.1, z=(1.02,1.13), f=((.5,.5),(.46,.44)), k=.10, kabus=.22, kelip=.4, e=[(20.6,0),(21.3,1),(26.6,.95),(27.1,.2)]),
 dict(p="s05", a=26.9, b=31.5, z=(1.0,1.30), f=((.5,.5),(.5,.5)), k=.34, kabus=.36, kelip=.5, e=[(26.9,.2),(27.3,.95),(29,.9),(29.05,.3),(29.12,.9),(31.2,.85),(31.5,.1)]),
 dict(p="s06", a=31.4, b=35.3, z=(1.04,1.16), f=((.5,.5),(.5,.42)), k=.12, kabus=.30, e=[(31.4,.1),(31.9,1),(35.0,.95),(35.3,0)], langkah=1),
 dict(p="s05b", a=35.3, b=36.9, z=(1.08,1.16), f=((.5,.5),(.5,.5)), k=.2, kabus=.30, e=[(35.3,0),(35.4,.95),(35.5,.3),(35.6,1),(36.6,.95),(36.65,.2),(36.7,.8),(36.78,0),(37,0)], langkah=1),
 dict(p="s05c", a=36.95, b=38.45, z=(1.08,1.18), f=((.5,.5),(.5,.48)), k=.2, kabus=.26, e=[(36.95,0),(37.0,1),(37.1,.2),(37.2,1),(38.1,.95),(38.16,.1),(38.22,.8),(38.3,0),(39,0)], langkah=1),
 dict(p="s05d", a=38.5, b=39.55, z=(1.85,2.10), f=((.5,.40),(.5,.36)), k=.2, kabus=.18, e=[(38.5,0),(38.56,1),(38.66,.15),(38.78,.95),(39.3,.9),(39.36,.1),(39.42,.6),(39.5,0),(39.6,0)], langkah=1),
 dict(p="s07", a=39.55, b=41.35, z=(1.05,1.17), f=((.5,.5),(.5,.44)), k=.10, kabus=.10, e=[(39.55,0),(39.75,1),(41.1,.9),(41.2,.1),(41.26,.5),(41.3,0),(41.4,0)]),
 dict(p="s08", a=41.6, b=43.25, z=(1.30,2.60), f=((.505,.42),(.505,.33)), k=.36, kabus=.0, e=[(41.6,2.1),(41.7,1.25),(42.1,1.2),(42.16,0),(42.22,1.5),(42.6,1.2),(42.66,.05),(42.72,1.5),(43.05,.9),(43.12,0),(44,0)], goncang=46, ca=12),
 dict(p="s12", a=45.4, b=50.6, z=(1.12,1.02), f=((.5,.45),(.5,.5)), k=.10, kabus=.12, kelip=.18, e=[(45.4,0),(45.7,.5),(47,1),(50.6,1)], debu=.5),
 dict(p="s09", a=50.2, b=56.4, z=(1.02,1.14), f=((.5,.5),(.5,.52)), k=.12, kabus=.10, kelip=.22, e=[(50.2,1),(56.4,1)], debu=.8),
 dict(p="s11", a=56.0, b=61.3, z=(1.0,1.12), f=((.5,.5),(.5,.52)), k=.12, kabus=.12, kelip=.2, e=[(56,1),(61.3,1)], debu=.3),
 dict(p="s10", a=60.9, b=67.4, z=(1.08,1.0), f=((.5,.5),(.5,.5)), k=.10, kabus=.25, e=[(60.9,1),(67.4,1)], kain=1, debu=.3),
 dict(p="s05e", a=67.0, b=71.3, z=(1.0,1.18), f=((.5,.5),(.5,.5)), k=.26, kabus=.08, e=[(67,1.3),(67.6,1.65),(71.3,1.6)], hangat=1, debu=.5),
 dict(p="s13", a=70.7, b=76.0, z=(1.0,1.10), f=((.5,.5),(.5,.5)), k=.12, kabus=.10, kelip=.14, e=[(70.7,1),(76,1)], debu=1),
 dict(p="s21", a=75.2, b=84.3, z=(1.0,1.16), f=((.5,.5),(.5,.46)), k=.12, kabus=.10, kelip=.14, e=[(75.2,1),(84.3,1.08)], debu=1),
 dict(p="s14", a=83.7, b=86.6, z=(1.02,1.10), f=((.5,.5),(.5,.5)), k=.12, kabus=.06, e=[(83.7,1),(86.6,1.05)], debu=1),
 dict(p="s16", a=86.0, b=89.0, z=(1.10,1.02), f=((.5,.5),(.5,.5)), k=.12, kabus=.06, kelip=.12, e=[(86,1),(89,1)], debu=1),
 dict(p="s15", a=88.4, b=93.2, z=(1.0,1.12), f=((.5,.5),(.5,.45)), k=.10, kabus=.08, kelip=.12, e=[(88.4,1),(93.2,1.05)], debu=1),
 dict(p="s17", a=92.5, b=100.7, z=(1.22,1.02), f=((.42,.56),(.5,.5)), k=.06, kabus=.24, kelip=.10, e=[(92.5,1),(100.7,1)], debu=.4),
 dict(p="s18", a=99.7, b=105.4, z=(1.02,1.12), f=((.5,.5),(.5,.48)), k=.12, kabus=.08, e=[(99.7,.62),(102.5,.95),(105.4,1.0)], debu=1.2),
 dict(p="s19", a=104.8, b=110.6, z=(1.0,1.10), f=((.5,.5),(.5,.5)), k=.14, kabus=.10, e=[(104.8,1),(110.6,1.05)], sinar=.16, matahari=(.335,.37), debu=.5),
 dict(p="s20", a=109.8, b=120, z=(1.02,1.16), f=((.5,.5),(.5,.44)), k=.06, kabus=.16, e=[(109.8,1),(113.8,1),(115.2,.50),(118.8,.45),(119.7,0),(120,0)], sinar=.22, debu=.5),
]
LANGKAH = [31.6,32.6,33.55,34.45,35.3,36.1,36.95,37.7,38.5,39.2]
NOTA = [(51.0,56.0,"Surah Al-Jinn (72)  ·  Az-Zariyat 51:56"), (76.6,78.35,"Al-Baqarah 2:255"), (78.45,80.2,"Surah ke-112"), (80.3,81.7,"Surah ke-113"), (81.8,83.8,"Surah ke-114"), (110.6,113.7,"An-Nahl 16:128")]
TEKAN = {"berhantu","tingkap","memanggil","nama","gelap","tapak","kaki","dekat","jangan","toleh","takutkan","jin","al-quran","bukan","semua","angin","minda","cerita","hantu","allah","kursi","al-ikhlas","al-falaq","an-nas","ayat","doa","zikir","khurafat","tahyul","syirik","perlindungan","hanya","subuh","takutlah","bertakwa"}

# ============ TEKSTUR ============
def fbm(n, okt, seed):
    r = np.random.default_rng(seed); y = np.zeros((n, n), np.float32)
    for o in range(okt):
        q = 4*2**o; g = r.standard_normal((q, q)).astype(np.float32); g = np.pad(g, 2, mode="wrap"); s = n//q
        y += cv2.resize(g, None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC)[2*s:2*s+n, 2*s:2*s+n]*.55**o
    return (y-y.min())/(y.max()-y.min())
KB1, KB2 = fbm(1024, 6, 1), fbm(1024, 6, 2)
def tatal(tx, x, y): return cv2.warpAffine(tx, np.float32([[1, 0, -(x % 1024)], [0, 1, -(y % 1024)]]), (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
BIJI = [cv2.GaussianBlur(np.random.default_rng(90+i).standard_normal((H+64, W+64)).astype(np.float32), (0, 0), .9)*1.9 for i in range(4)]
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); U, V_ = xx/w, yy/h
VIG = 1-.42*np.clip(((U-.5)**2*1.5+(V_-.5)**2*1.7)*1.9, 0, 1)**1.2
DB = np.random.default_rng(8).random((90, 6))

@functools.lru_cache(3)
def plat(p, src=None):
    im = cv2.imread(f"{PLAT}/{p}.jpg"); d = cv2.imread(f"{PLAT}/{p}_d.png", -1).astype(np.float32)/65535
    k = cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32)/255; m = sm(.10, .45, k[..., 2]-k[..., 0])*sm(.15, .5, k[..., 2])
    c = cv2.GaussianBlur(sm(.62, .98, k.min(2)*.4+k.max(2)*.6).astype(np.float32), (0, 0), 3); i = np.unravel_index(np.argmax(cv2.GaussianBlur(c, (0, 0), 25)), c.shape); sy, sx = i if src is None else (src[1]*h, src[0]*w)
    r = c.copy()                                               # sinaran jejari dari sumber cahaya
    for n in range(6): z = 1+.035*2**n; r = .5*r+.5*cv2.warpAffine(r, np.float32([[z, 0, sx*(1-z)], [0, z, sy*(1-z)]]), (w, h))
    return im, cv2.resize(d, (w, h)), cv2.GaussianBlur(m.astype(np.float32), (0, 0), 5), r, (sx, sy)

def syot(s, t):
    im, d, hang, ray, (sx, sy) = plat(s["p"], s.get("matahari")); PH, PW = im.shape[:2]; u = (t-s["a"])/(s["b"]-s["a"]); ue = u if s.get("goncang") else .5*u+.5*float(sm(0, 1, u))
    if s.get("goncang"): ue = 1-(1-u)**3
    e = kunci(s["e"], t)
    if e <= .004: return np.zeros((H, W, 3), np.float32)
    z = s["z"][0]+(s["z"][1]-s["z"][0])*ue; fx = s["f"][0][0]+(s["f"][1][0]-s["f"][0][0])*ue; fy = s["f"][0][1]+(s["f"][1][1]-s["f"][0][1])*ue
    if "lintas" in s:                                         # kelibat melintas di tingkap
        a, b, cx, cy, rx, ry = s["lintas"]
        if a-.4 < t < b+.4:
            q = (t-a)/(b-a); x = cx+(q-.5)*rx*3.4; y0, y1, x0, x1 = int((cy-ry)*PH), int((cy+ry)*PH), int((cx-rx)*PW), int((cx+rx)*PW)
            Y, X = np.mgrid[y0:y1, x0:x1].astype(np.float32); X = X/PW-x; Y = Y/PH-cy
            g = np.maximum(np.exp(-((X/.0068)**2+((Y+.046)/.022)**2)**2), np.exp(-((X/.0120)**2+((Y-.040)/.088)**2)**2)); rr = im[y0:y1, x0:x1].astype(np.float32); xa, ya = np.arange(x0, x1)/PW, np.arange(y0, y1)[:, None]/PH; g = g*sm(.4420, .4435, xa)*(1-sm(.4765, .4780, xa))*(1-sm(.608, .613, ya))
            im = im.copy(); im[y0:y1, x0:x1] = (rr*(1-.975*g[..., None])).astype(np.uint8)
    # peta herotan: zum + dolly ikut kedalaman + ayunan kamera tangan
    k = .5*s["k"]*(ue-.5); gx, gy = 5*np.sin(t*.83+1)+3*np.sin(t*1.9), 4*np.sin(t*.71)+2.4*np.sin(t*2.3+2)
    G = s.get("goncang", 0)*np.exp(-3*(t-s["a"]))
    if s.get("langkah"): G += sum(13*np.exp(-9*(t-q)) for q in LANGKAH if 0 <= t-q < .6)
    if G: gx += G*np.sin(t*71); gy += G*np.sin(t*93+1)
    zz = z*(1+k*(d-.45)); mx = fx+(U-.5)/zz*1.0; my = fy+(V_-.5)/zz*1.0
    hw = .5/z; mx += np.clip(fx, hw, 1-hw)-fx; my += np.clip(fy, hw, 1-hw)-fy
    sway = .0042*np.sin(t*.55+s["a"]); mx += sway*(d-.45); mx += gx/PW; my += gy/PH
    if s.get("kain"):
        kn = sm(.35, .75, d)*0+np.clip(cv2.GaussianBlur((im_ls(s["p"])).astype(np.float32), (0, 0), 6), 0, 1); f_ = np.sin(U*19-t*3.1+2.2*np.sin(V_*5-t*1.3))
        mx += .0075*kn*f_*sm(.02, .5, V_); my += .0035*kn*np.sin(U*13-t*2.3+V_*6)
    A = cv2.resize(mx.astype(np.float32)*PW-.5, (W, H)); B = cv2.resize(my.astype(np.float32)*PH-.5, (W, H))
    o = cv2.remap(im, A, B, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)/255
    L = (mx*w).astype(np.float32), (my*h).astype(np.float32); al = lambda q: cv2.remap(q, *L, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    if s.get("ca"):
        c = s["ca"]; o[..., 2] = np.roll(o[..., 2], c*2, 1); o[..., 0] = np.roll(o[..., 0], -c*2, 1)
    gain = np.full((h, w), e, np.float32)
    if s.get("kelip"):
        fl = np.sin(t*9.1)+.7*np.sin(t*17.3+1)+.6*np.sin(t*4.1+.5)+.5*np.sin(t*31); fl = -abs(fl)*.45+.25; gain *= 1+s["kelip"]*fl*al(hang)
    add = None
    if s.get("sinar"):
        ang = np.arctan2(yy-sy, xx-sx); q = .62+.38*np.sin(ang*23+t*.35)*np.sin(ang*41-t*.22+1); add = s["sinar"]*al((ray*q*(1-.92*sm(.35, .7, d))).astype(np.float32))
    o *= cv2.resize(gain*VIG, (W, H))[..., None]
    if s.get("kabus"):
        dd = al(d); n = tatal(KB1, t*26, t*3)*.6+tatal(KB2, -t*15+300, -t*4)*.4; a = sm(.38, .80, n)*(1-.8*dd)*(.30+.70*sm(.25, .95, V_))*s["kabus"]*min(e, 1)
        lum = cv2.GaussianBlur(cv2.resize(o, (w, h), interpolation=cv2.INTER_AREA), (0, 0), 38)*1.25+np.float32([.05, .042, .034])*(1 if t < 98 else 2.2)*min(e, 1)
        A3 = cv2.resize(a.astype(np.float32), (W, H))[..., None]; o = o*(1-A3)+cv2.resize(lum, (W, H))*A3
    if add is not None: o += cv2.resize(add.astype(np.float32), (W, H))[..., None]*np.float32([.55, .82, 1.0])*e
    if s.get("debu"):
        c = np.zeros((h, w), np.float32)
        for x, y, r, sp, ph, br in DB:
            px = (x*1.1+.012*sp*t+.012*np.sin(t*.6+ph*9)) % 1.1-.05; py = (y-.010*(sp+.3)*t+.01*np.sin(t*.8+ph*7)) % 1.0
            cv2.circle(c, (int(px*w*16), int(py*h*16)), int((.7+1.6*r**3)*16), float(br*(.55+.45*np.sin(t*1.7+ph*20))), -1, cv2.LINE_AA, 4)
        c = cv2.GaussianBlur(c, (0, 0), 1.1); lum = cv2.GaussianBlur(cv2.resize(o, (w, h), interpolation=cv2.INTER_AREA), (0, 0), 18)
        o += cv2.resize(c[..., None]*(lum*1.1+.02)*s["debu"], (W, H))
    if s.get("hangat"): o *= np.float32([.74, .90, 1.10])
    if s.get("sejuk"): g = o.mean(2, keepdims=True); o = (o*.35+g*.65)*np.float32([1.15, .98, .80])
    return o
@functools.lru_cache(2)
def im_ls(p):      # kawasan langsir (cerah & tidak tepu)
    k = cv2.resize(cv2.imread(f"{PLAT}/{p}.jpg"), (w, h), interpolation=cv2.INTER_AREA).astype(np.float32)/255; return cv2.dilate(sm(.16, .34, k.min(2)).astype(np.float32), np.ones((15, 15)))

# ============ TEKS ============
F = functools.lru_cache(None)(lambda n, s: ImageFont.truetype(f"{FON}/{n}.ttf", s))
def baris(kata, fon, warna, jarak=0, bayang=14, kuat=2.2):
    """kata: [(teks, sorot)] -> RGBA pra-darab dgn bayang lembut"""
    sp = fon.getlength(" "); ukur = lambda s: sum(fon.getlength(c)+jarak for c in s)-jarak if jarak else fon.getlength(s); L = sum(ukur(k) for k, _ in kata)+sp*(len(kata)-1); hh = int(fon.size*1.5); P = 60
    im = Image.new("RGBA", (int(L)+2*P, hh+2*P)); dr = ImageDraw.Draw(im); x = P
    for k, s in kata:
        c = warna[1] if s else warna[0]
        if jarak:
            for ch in k: dr.text((x, P), ch, font=fon, fill=c); x += fon.getlength(ch)+jarak
            x += sp-jarak
        else: dr.text((x, P), k, font=fon, fill=c); x += ukur(k)+sp
    a = np.asarray(im).astype(np.float32)/255; al = a[..., 3]; b = np.clip(cv2.GaussianBlur(cv2.dilate(al, np.ones((7, 7))), (0, 0), bayang)*kuat, 0, .88)
    q = al+b*(1-al); return np.dstack([a[..., 2]*al, a[..., 1]*al, a[..., 0]*al, q])
def tampal(o, g, cx, cy, al=1., skala=1.):
    if al <= 0: return
    if skala != 1: g = cv2.resize(g, None, fx=skala, fy=skala, interpolation=cv2.INTER_AREA if skala < 1 else cv2.INTER_LINEAR)
    H_, W_ = g.shape[:2]; x, y = int(cx-W_/2), int(cy-H_/2); x0, y0 = max(x, 0), max(y, 0); x1, y1 = min(x+W_, W), min(y+H_, H); g = g[y0-y:y1-y, x0-x:x1-x]*al
    o[y0:y1, x0:x1] = o[y0:y1, x0:x1]*(1-g[..., 3:])+g[..., :3]
bersih = lambda s: "".join(c for c in s.lower() if c.isalnum())
def sarikata():
    R = []
    for b in J:
        kt = b["teks"].replace("Subhanahu wa Taala", "Subhanahu_wa_Taala").replace("perlindungan,", "perlindungan").replace("Kerana Allah,", "Kerana Allah").split(); N = [len(bersih(k)) for k in kt]; kt = ["SWT." if "Subhanahu" in k else k for k in kt]; tb = []; n = 0        # masa setiap patah ikut kemajuan aksara
        titik = [(0, b["mula"])]
        for a, d, k in b["kata"]: titik += [(n, a), (n+len(bersih(k)), a+d)]; n += len(bersih(k))
        X = np.array(titik, float); c = 0; pos = []
        for q in N: pos.append((float(np.interp(c+.01, X[:, 0], X[:, 1])), float(np.interp(c+q, X[:, 0], X[:, 1])))); c += q
        g, G = [], []
        for i, k in enumerate(kt):
            g.append(i); L = len(" ".join(kt[j] for j in g))
            if (k[-1] in ".?" or (k[-1] == "," and L >= 14) or (L >= 26 and len(kt)-i-1 >= 2)) or i == len(kt)-1: G.append(g); g = []
        for i, g in enumerate(G):
            t0 = pos[g[0]][0]-.06; t1 = pos[G[i+1][0]][0]-.08 if i+1 < len(G) else b["tamat"]+.25
            R.append((max(t0, 0), min(t1, pos[g[-1]][1]+.7), [(kt[j], bersih(kt[j]) in {bersih(x) for x in TEKAN}) for j in g]))
    return R
SK = sarikata(); PUTIH, AMBAR, MERAH = (245, 243, 238, 255), (255, 196, 84, 255), (255, 92, 78, 255)
@functools.lru_cache(8)
def g_sk(i): t0, _, k = SK[i]; return baris([(a.rstrip(",") if n == len(k)-1 else a, b) for n, (a, b) in enumerate(k)], F("montserrat800", 104), (PUTIH, MERAH if t0 < 45 else AMBAR))
@functools.lru_cache(8)
def g_n(s, f, sz, c, j=0, by=14, ku=1.8): return baris([(x, False) for x in s.split(" ")], F(f, sz), (c, c), j, by, ku)

def teks(o, t):
    for i, (a, b, _) in enumerate(SK):
        if a <= t < b: tampal(o, g_sk(i), W/2, H*.875+10*(1-float(sm(a, a+.14, t))), float(sm(a, a+.12, t)*(1-sm(b-.10, b, t))))
    for a, b, s in NOTA:
        if a <= t < b:
            q = float(sm(a, a+.3, t)*(1-sm(b-.3, b, t))); g = g_n(s, "montserrat700", 76, (235, 225, 205, 255)); tampal(o, g, 190+g.shape[1]/2, 200, q*.92)
            y0 = 200-42; o[y0:y0+88, 212:220] = o[y0:y0+88, 212:220]*(1-q)+np.float32([.33, .77, 1])*q
    if 16.45 <= t < 20.7:      # tajuk pembuka
        q = t-16.5; al = float(sm(0, .08, q)*(1-sm(3.4, 4.0, q))); fl = 1 if q > .9 else (.35 if int(q*24) % 5 == 2 else 1)
        sk = 1.0+.018*q; tampal(o, g_n("JANGAN TAKUT", "cinzel900", 330, (236, 232, 226, 255), 22, 40, 1.4), W/2, H*.36, al*fl, sk); tampal(o, g_n("HANTU!", "cinzel900", 470, (214, 40, 34, 255), 46, 46, 1.4), W/2, H*.565, al*fl, sk)
        tampal(o, g_n("Apa sebenarnya yang kita takutkan?", "montserrat700", 104, (240, 236, 228, 255), 4), W/2, H*.745, float(sm(.9, 1.5, q))*al)
    if t >= 114.2:             # kredit penutup
        al = lambda a: float(sm(a, a+.6, t)*(1-sm(119.0, 119.7, t)))
        tampal(o, g_n("Berlindunglah hanya kepada Allah", "cinzel700", 150, (255, 240, 212, 255), 2, 30), W/2, H*.33, al(114.4))
        for i, s in enumerate(("JANGAN TAKUT HANTU!  Apa sebenarnya yang kita takutkan?", "Suara, visual, muzik dan kesan bunyi dijana dengan bantuan AI", "Rujukan: Al-Jinn 72  ·  Az-Zariyat 51:56  ·  An-Nahl 16:128", "Kisah dan watak adalah rekaan untuk tujuan kesedaran")):
            tampal(o, g_n(s, "montserrat700", 72 if i else 84, (245, 240, 230, 255)), W/2, H*(.52+.075*i+(.015 if i else 0)), al(115.2+.2*i)*(.95 if i else 1))

def bingkai(n):
    t = n/FPS; o = np.zeros((H, W, 3), np.float32); L = [s for s in S if s["a"] <= t < s["b"]]
    if len(L) == 1: o = syot(L[0], t)
    elif len(L) > 1:                                          # larut silang
        a, b = L[-2:]; q = float(sm(b["a"], a["b"], t)); o = syot(a, t)*(1-q)+syot(b, t)*q
    # gred: kontras dalam, hitam terangkat sedikit
    o = np.clip(o, 0, 4); hot = np.clip(cv2.GaussianBlur(cv2.resize(o, (w, h), interpolation=cv2.INTER_AREA), (0, 0), 14)-.45, 0, 1); o += cv2.resize(hot, (W, H))*.38
    k = 1.10 if t < 68 else 1.03; o = np.clip(o, 0, None); o = o**k; o = o*(1+.14*o)/(1+.14*o*o)
    teks(o, t)
    r = np.random.default_rng(n); g = BIJI[n % 4]; y, x = r.integers(0, 64, 2); g = g[y:y+H, x:x+W]
    amp = (.017 if t < 98 else .011)*(1.25-np.clip(o[..., 1], 0, 1)); o += (g*amp)[..., None]
    return np.clip(o*255+.5, 0, 255).astype(np.uint8)

if OUT.endswith(".srt"):
    c = lambda t: "%02d:%02d:%02d,%03d" % (t//3600, t//60 % 60, t % 60, round(t*1000) % 1000)
    open(OUT, "w", encoding="utf-8").write("".join(f"{i+1}\n{c(a)} --> {c(b)}\n{' '.join(k for k, _ in w).rstrip(',')}\n\n" for i, (a, b, w) in enumerate(SK)))
elif OUT.endswith(".jpg"):
    T = [float(x) for x in JULAT[0].split(",")]; k = 3; g = np.zeros((360*((len(T)+k-1)//k), 640*k, 3), np.uint8)
    for i, t in enumerate(T):
        b = bingkai(int(t*FPS)); q = cv2.resize(b, (640, 360), interpolation=cv2.INTER_AREA); cv2.putText(q, f"{t:.1f}", (6, 16), 0, .45, (0, 255, 255), 1); g[i//k*360:i//k*360+360, i%k*640:i%k*640+640] = q
        if len(T) == 1: g = b
    cv2.imwrite(OUT, g)
else:
    a, b = map(int, JULAT); ff = subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-preset","veryfast","-crf","15","-threads","2","-pix_fmt","yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-vf","scale=out_color_matrix=bt709",OUT], stdin=subprocess.PIPE)
    for n in range(a, b): ff.stdin.write(bingkai(n).tobytes())
    ff.stdin.close(); assert ff.wait() == 0
