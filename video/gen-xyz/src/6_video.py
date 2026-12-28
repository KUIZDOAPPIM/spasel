"""Komposit Shorts 1080x1920, 30 fps: kamera 2.5D ikut kedalaman, tajuk 3D, sari kata perkataan demi perkataan, peralihan ikut zaman.
python 6_video.py PLAT KERJA FON KELUAR.mp4 MULA TAMAT | KELUAR.jpg SAAT[,SAAT...] [lajur] | KELUAR.srt"""
import sys, os, subprocess, functools, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
import syot as SY, skrin; from kesan import KESAN; from skrip import SEBUT
PLAT, KERJA, FON, OUT, *JULAT = sys.argv[1:]; W, H, FPS = 1080, 1920, 30; cv2.setNumThreads(1); S, J, T, kw = SY.muat(KERJA)
sm = lambda a, b, x: (lambda u: u*u*(3-2*u))(np.clip((x-a)/(b-a+1e-9), 0, 1)); R3 = lambda *c: np.float32(c[::-1]); luar = lambda s: 1-(1-float(np.clip(s, 0, 1)))**3
def lantun(s): s = float(np.clip(s, 0, 1)); return 1-np.exp(-6.5*s)*np.cos(11*s) if s < 1 else 1.                     # masuk melantun
WARNA = dict(x=(255, 150, 48), y=(40, 214, 240), z=(214, 92, 255), n=(255, 214, 60), h=(255, 206, 130)); KRIM = (255, 252, 244)
rng = np.random.default_rng(4); BIJI = [cv2.GaussianBlur(np.random.default_rng(90+i).standard_normal((H+64, W+64)).astype(np.float32), (0, 0), .8)*1.7 for i in range(4)]; DB = rng.random((60, 6))
@functools.lru_cache(8)
def grid(cw, ch): v, u = np.mgrid[0:ch, 0:cw].astype(np.float32); return (u+.5)/cw, (v+.5)/ch
@functools.lru_cache(8)
def vig(cw, ch, q): u, v = grid(cw, ch); return (1-q*np.clip(((u-.5)**2*1.6+(v-.5)**2*1.5)*1.9, 0, 1)**1.2)[..., None].astype(np.float32)
@functools.lru_cache(8)
def plat(p): im = cv2.imread(f"{PLAT}/{p}.jpg"); return im, cv2.imread(f"{PLAT}/{p}_d.png", -1).astype(np.float32)/65535

# ============ TEKS ============
F = functools.lru_cache(None)(lambda s, n="Poppins-Bold": ImageFont.truetype(f"{FON}/{n}.ttf", s))
@functools.lru_cache(256)
def tulis(s, saiz, warna=KRIM, garis=0, bayang=8, kuat=.8, fon="Poppins-Bold", jarak=0, cgaris=(12, 10, 16)):
    f = F(saiz, fon); L = f.getlength(s)+jarak*(len(s)-1); P = 34+garis; im = Image.new("RGBA", (int(L)+2*P, int(saiz*1.42)+2*P), cgaris+(0,)); d = ImageDraw.Draw(im)
    def lukis(**q):
        x = P
        for c in (s if jarak else [s]): d.text((x, P), c, font=f, **q); x += f.getlength(c)+jarak
    if garis: lukis(fill=cgaris+(255,), stroke_width=garis, stroke_fill=cgaris+(255,))
    lukis(fill=tuple(warna)+(255,)); a = np.asarray(im).astype(np.float32)/255; al = a[..., 3]; b = np.clip(cv2.GaussianBlur(np.roll(al, 5, 0), (0, 0), bayang)*1.3, 0, 1)*kuat if bayang else al*0
    return np.dstack([a[..., 2]*al, a[..., 1]*al, a[..., 0]*al, al+b*(1-al)])
def tampal(o, g, cx, cy, al=1., sk=1., putar=0.):
    if al <= .004 or sk <= .02: return
    if putar: h, w = g.shape[:2]; r = int(np.hypot(h, w)*sk)+4; M = cv2.getRotationMatrix2D((w/2, h/2), putar, sk); M[:, 2] += (r/2-w/2, r/2-h/2); g = cv2.warpAffine(g, M, (r, r), flags=cv2.INTER_LINEAR)
    elif abs(sk-1) > .003: g = cv2.resize(g, None, fx=sk, fy=sk, interpolation=cv2.INTER_AREA if sk < 1 else cv2.INTER_LINEAR)
    h, w = g.shape[:2]; x, y = int(round(cx-w/2)), int(round(cy-h/2)); x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x+w, o.shape[1]), min(y+h, o.shape[0])
    if x1 > x0 and y1 > y0: g = g[y0-y:y1-y, x0-x:x1-x]*al; o[y0:y1, x0:x1] = o[y0:y1, x0:x1]*(1-g[..., 3:])+g[..., :3]
@functools.lru_cache(64)
def pil(w, h, warna, al=1., r=None, tepi=None):              # kotak bulat dengan bayang
    P = 30; im = Image.new("L", (w+2*P, h+2*P)); ImageDraw.Draw(im).rounded_rectangle((P, P, P+w-1, P+h-1), h//2 if r is None else r, fill=255); a = np.asarray(im).astype(np.float32)/255; b = cv2.GaussianBlur(np.roll(a, 6, 0), (0, 0), 11)*.5; c = np.float32(warna[::-1])/255; g = np.dstack([a*c[0], a*c[1], a*c[2]])
    if tepi: im2 = Image.new("L", (w+2*P, h+2*P)); ImageDraw.Draw(im2).rounded_rectangle((P, P, P+w-1, P+h-1), h//2 if r is None else r, outline=255, width=6); e = (np.asarray(im2).astype(np.float32)/255)[..., None]; g = g*(1-e)+e*np.float32(tepi[::-1])/255
    return np.dstack([g*al, a*al+b*(1-a*al)])
@functools.lru_cache(16)
def topeng(s, saiz): f = F(saiz); im = Image.new("L", (int(f.getlength(s))+40, int(saiz*1.16)+30)); ImageDraw.Draw(im).text((20, -int(saiz*.10)+10), s, font=f, fill=255); return np.asarray(im)
def timbul(o, s, saiz, warna, cx, cy, yaw, pitch=.08, al=1., sk=1., tebal=.30):
    """huruf 3D: lapisan topeng diunjurkan dengan perspektif dari belakang ke depan"""
    m = topeng(s, saiz); h, w = m.shape; f = 1500.; n = 18; D = saiz*tebal; c = np.float32(warna[::-1])/255; cyw, syw, cp, sp = np.cos(yaw), np.sin(yaw), np.cos(pitch), np.sin(pitch); R = int(max(w, h)*.72*sk)+int(D)+60; x0, y0 = int(cx-R), int(cy-R); kan = np.zeros((2*R, 2*R, 4), np.float32)
    def M(z):
        q = []
        for x, y in ((-w/2, -h/2), (w/2, -h/2), (w/2, h/2), (-w/2, h/2)): X = x*cyw+z*syw; Z = -x*syw+z*cyw; Y = y*cp-Z*sp; Z = y*sp+Z*cp; k = f/(f+Z)*sk; q.append((X*k+R, Y*k+R))
        return cv2.getPerspectiveTransform(np.float32([(0, 0), (w, 0), (w, h), (0, h)]), np.float32(q))
    by = cv2.GaussianBlur(cv2.warpPerspective(m, M(D/2), (2*R, 2*R)).astype(np.float32)/255, (0, 0), 20); kan[..., 3] = np.clip(np.roll(by, (26, 12), (0, 1))*1.1, 0, 1)*.55
    for i in range(n):
        z = D/2-D*i/(n-1); a = cv2.warpPerspective(m, M(z), (2*R, 2*R), flags=cv2.INTER_LINEAR).astype(np.float32)[..., None]/255
        if i < n-1: w_ = c*(.24+.30*i/n)
        else: v = np.linspace(0, 1, 2*R, dtype=np.float32)[:, None, None]; u = np.linspace(0, 1, 2*R, dtype=np.float32)[None, :, None]; kil = np.exp(-((u+v*.4-(.55+yaw*1.6))/.05)**2)*.5; w_ = np.clip(c*(1.18-.30*v)+(1-c)*(.42*(1-v))+kil, 0, 1)
        kan[..., :3] = kan[..., :3]*(1-a)+w_*a; kan[..., 3:] = kan[..., 3:]*(1-a)+a
    tampal(o, kan, x0+R, y0+R, al)
# ---- sari kata ----
def kumpul():
    R = []
    for b in J.values():
        tk = b["teks"].split(); n = 0; q = []
        for k in tk: c = len([x for x in SEBUT(k).replace("-", "-").split()]); a = b["kata"][n][0]; z = b["kata"][n+c-1]; q.append((a, z[0]+z[1], k)); n += c
        assert n == len(b["kata"]), (b["id"], n, len(b["kata"])); g = []
        for i, w in enumerate(q):
            g.append(w); L = len(" ".join(x[2] for x in g)); baki = q[i+1:]
            if not baki or w[2][-1] in ".?!:" or (w[2][-1] == "," and L > 7) or L+1+len(baki[0][2]) > 17 or (len(g) >= 3 and len(baki) > 1): R.append((g, b["id"])); g = []
    X = []
    for i, (g, id_) in enumerate(R): a = g[0][0]-.06; z = R[i+1][0][0][0]-.06 if i+1 < len(R) else T; X.append((a, min(z, g[-1][1]+.40), g, id_))
    return X
SK = kumpul()
def era(t): return next((s["e"] for s in reversed(S) if s["a"] <= t), "n")
def sarikata(o, t):
    for a, b, g, id_ in SK:
        if not a <= t < b or id_ in ("b1", "b2", "b3", "c1", "c2", "c3") or (id_ in ("h1", "h2", "h3") and g[-2:][0][2] == "Gen"): continue
        kt = [k[2].strip(",.:").upper() for k in g]; saiz = 92; rg = 36; LB = lambda s: sum(F(s).getlength(k) for k in kt)+rg*(len(kt)-1)
        while LB(saiz) > 900: saiz -= 4
        x = W/2-LB(saiz)/2; masuk = lantun((t-a)/.30); y = (302 if id_ == "z2" and a > J["z2"]["mula"]+1 and t < S[[s["p"] for s in S].index("z3")]["a"] else H*.715 if id_ != "s2" else 1286)+26*(1-masuk); al = float(np.clip((t-a)/.07, 0, 1)); e = era(t)
        for k, (ka, kb, _), j in zip(kt, g, range(9)):
            w = F(saiz).getlength(k); nx = g[j+1][0] if j+1 < len(g) else b; on = ka-.04 <= t < nx-.04; sk = 1+(.07*np.exp(-(t-ka+.04)*7)+.015 if on else 0); tampal(o, tulis(k, saiz, WARNA[e] if on else KRIM, 11), x+w/2, y, al, sk*(.8+.2*masuk)); x += w+rg

# ============ SYOT ============
def kamera(p, u, cw, ch, z, f, k, t, ui=None):
    im, d = plat(p); PH, PW = im.shape[:2]; A = (cw/ch)/(PW/PH); ue = .55*u+.45*float(sm(0, 1, u)); Z = z[0]*(z[1]/z[0])**ue*max(A, 1); fx, fy = f[0][0]+(f[1][0]-f[0][0])*ue, f[0][1]+(f[1][1]-f[0][1])*ue; hw, hh = .5*A/Z, .5/Z; fx = float(np.clip(fx, hw, 1-hw)) if hw < .5 else .5; fy = float(np.clip(fy, hh, 1-hh)) if hh < .5 else .5
    if ui is not None: im = ui(im)
    for x, y, r in KESAN.get(p, {}).get("gelendong", ()):                                    # gelendong kaset berpusing
        im = im if im is not plat(p)[0] else im.copy(); r = int(r*PW); x, y = int(x*PW), int(y*PH); q = im[y-r:y+r, x-r:x+r]; g_ = cv2.warpAffine(q, cv2.getRotationMatrix2D((r-.5, r-.5), -t*150, 1), (2*r, 2*r), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32); v, u_ = np.mgrid[-r:r, -r:r]+.5; m_ = np.clip((r-3-np.hypot(u_, v))/4+.5, 0, 1).astype(np.float32)[..., None]; im[y-r:y+r, x-r:x+r] = np.clip(q*(1-m_)+g_*m_, 0, 255).astype(np.uint8)
    qw, qh = max(cw//4, 8), max(ch//4, 8); u4, v4 = grid(qw, qh); bx, by = fx+(u4-.5)*A/Z, fy+(v4-.5)/Z; da = cv2.remap(d, bx*d.shape[1]-.5, by*d.shape[0]-.5, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT); kk = .9*k*(ue-.5); zz = 1+kk*(da-.45); fa = sum(map(ord, p)) % 7
    mx = fx+(bx-fx)/zz+.0110*np.sin(t*.9+fa)*(da-.45)+.0014*np.sin(t*1.3+1); my = fy+(by-fy)/zz+.0030*np.sin(t*.8+fa)*(da-.45)+.0008*np.sin(t*1.1)
    for x, y, rx, ry, ax, ay, w, g in KESAN.get(p, {}).get("ayun", ()): G = np.exp(-(((mx-x)/rx)**2+((my-y)/ry)**2)); mx, my = mx+ax*G*np.sin(t*w+g*(mx*9+my*13)), my+ay*G*np.sin(t*w*.83+1+g*(mx*7))
    X, Y = (cv2.resize(q.astype(np.float32), (cw, ch)) for q in (mx, my)); o = cv2.remap(im, X*PW-.5, Y*PH-.5, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)/255
    return o, lambda px, py: (((px-fx)*(1+kk*(float(d[int(np.clip(py, 0, .999)*d.shape[0]), int(np.clip(px, 0, .999)*d.shape[1])])-.45))*Z/A+.5)*cw, ((py-fy)*(1+kk*.1)*Z+.5)*ch)
def gred(o, e, t):
    ch, cw = o.shape[:2]; L4 = cv2.resize(o, (cw//4, ch//4), interpolation=cv2.INTER_AREA); hot = np.clip(cv2.GaussianBlur(L4, (0, 0), 7)-.6, 0, 1); o = o+cv2.resize(hot, (cw, ch))*(.22 if e != "z" else .32); y = (o@np.float32([.114, .587, .299]))[..., None]; u, v = grid(cw//4, ch//4)
    if e == "x": o = (y+(o-y)*.90)*R3(1.08, 1.0, .84)+R3(.028, .018, .008); lk = np.exp(-((u-1.05-.12*np.sin(t*.9))/.22)**2)*(.5+.5*np.sin(v*3+t*1.2)); o = o+cv2.resize(lk.astype(np.float32), (cw, ch))[..., None]*R3(.24, .09, .015)*(.5+.5*np.sin(t*1.3)**2)
    elif e == "y": o = (y+(o-y)*1.04)*R3(.95, 1.02, 1.07); o = o*(1-.05*(np.arange(ch) % 4 < 2).astype(np.float32)[:, None, None])
    elif e == "z": o = (y+(o-y)*1.14)*R3(1.03, .98, 1.06)
    o = np.clip(o, 0, 3); o = o*(1+.16*o)/(1+.16*o*o)*vig(cw, ch, .34); n = int(round(t*FPS)); r = np.random.default_rng(n*7+cw); b = BIJI[n % 4]; q, x = r.integers(0, 64, 2); o = o+(b[q:q+ch, x:x+cw]*(.020 if e == "x" else .006))[..., None]
    if e == "x" and r.random() < .4: cv2.circle(o, (int(r.integers(0, cw)), int(r.integers(0, ch))), int(r.integers(1, 4)), (.85, .9, .95), -1, cv2.LINE_AA)
    return np.clip(o, 0, 1.2)
def syot(s, t):
    p = s["p"]; u = float(np.clip((t-s["a"])/(s["b"]-s["a"]), 0, 1))
    if p in ("tiga", "jalur", "kawan"): return globals()[p](s, t, u)
    ui = None
    if "ui" in s and "skrin" in KESAN.get(p, {}):
        n = max(0, sum(t >= q-.05 for q in s["tik"])-1); q = np.clip((t-s["tik"][n]+.05)/.20, 0, 1) if n else 1
        def ui(im):
            g = getattr(skrin, s["ui"])(n)
            if q < 1: l = getattr(skrin, s["ui"])(n-1); h = g.shape[0]; c = int(h*(1-(1-q)**3)); g = np.vstack([l[c:], g[:c]]) if s["ui"] == "suap" else np.hstack([l[:, :0], np.where((np.arange(h) < c)[:, None, None], g, l)])
            return skrin.tampal(im, KESAN[p]["skrin"], g.astype(np.uint8))
    o, ke = kamera(p, u, W, H, s["z"], s["f"], s["k"], t, ui); o = gred(o, s["e"], t)
    if s.get("akhir"): o = akhir(o, s, t)
    return o
def lapis(o, w, al, lukis, x0=0, y0=0, x1=W, y1=H):          # bentuk licin (anti-alias hanya berfungsi pada topeng 8-bit)
    m = np.zeros((y1-y0, x1-x0), np.uint8); lukis(m); q = o[y0:y1, x0:x1]; q += (w-q)*(m.astype(np.float32)[..., None]/255*al)
def tiga(s, t, u, kam=None):
    o = np.zeros((H, W, 3), np.float32); q = t-s["a"]; sel = 90
    for i, (p, e) in enumerate((("hx", "x"), ("hy", "y"), ("hz", "z"))):
        z_, fx, fy = kam[i] if kam else (0, .5, .5); c = gred(kamera(p, u, 540, H, (z_, z_) if kam else (1.02, 1.10), ((fx, fy),)*2, .16, t)[0], e, t); dy = (1-luar((q-.06*i)/.40))*H*(1 if i % 2 else -1); m = np.zeros((H, 540), np.uint8); cv2.fillConvexPoly(m, np.int32([(sel if i else 0, 0), (sel+360 if i < 2 else 540, 0), (360 if i < 2 else 540, H), (0, H)]), 255, cv2.LINE_AA); M = np.float32([[1, 0, 360*i-sel/2], [0, 1, dy]]); a = cv2.warpAffine(m, M, (W, H)).astype(np.float32)[..., None]/255; o = o*(1-a)+cv2.warpAffine(c, M, (W, H))*a
        if i: x = 360*i+sel/2; lapis(o, 1., 1., lambda m: cv2.line(m, (int(x), int(dy)), (int(x-sel), int(H+dy)), 255, 9, cv2.LINE_AA))
    k = kw("h4", "lima")-.05; o *= 1-.42*float(sm(k-.1, k+.2, t))*np.exp(-((np.arange(H)-H*.465)/(H*.16))**2)[:, None, None].astype(np.float32); z = t-k
    if z > 0: timbul(o, "5 FAKTA", 230, WARNA["n"], W/2, H*.465, .55*np.exp(-z*3)*np.cos(z*6)+.10*np.sin(z*2.2), sk=.92*lantun(z/.5))
    return o
SET = [("TELEFON", ("p1", "p2", "p3"), ("TELEFON\nRUMAH", "TELEFON\nNOKIA", "SMARTPHONE")), ("MUZIK", ("m1", "m2", "m3"), ("KASET", "CD & MP3", "SPOTIFY &\nYOUTUBE MUSIC"))]
def jalur(s, t, u):
    nama, P, L = SET[s["set"]]; g = grid(W, H)[1][..., None]; o = np.broadcast_to(R3(.075, .06, .12)*(1-g)+R3(.02, .02, .05)*g, (H, W, 3)).astype(np.float32).copy(); q = t-s["a"]; BH, y0 = 430, 344
    for i, e in enumerate("xyz"):
        y = y0+i*(BH+14); a = t-s["tik"][i]; on = float(sm(-.06, .10, a)); fok = on*(1-(float(sm(-.1, .12, t-s["tik"][i+1])) if i < 2 else 0)); c = gred(kamera(P[i], u, W, BH, (1.0+.05*fok, 1.12+.05*fok), ((.5, .5),)*2, .3, t)[0], e if e != "y" else "n", t); w = np.float32(WARNA[e][::-1])/255
        c = c*(.16+.84*on*(.72+.28*fok)); gl = (1-np.clip(c, 0, 1))*float(np.exp(-max(a, 0)*7))*(a > -.04)*.8; c = c+gl*w; k = np.exp(-(np.arange(W)/(W*.44))**4)[None, :, None].astype(np.float32); c = c*(1-.62*k*on)
        cv2.rectangle(c, (0, 0), (15, BH), w.tolist(), -1); dx = (1-luar((q-.07*i)/.35))*W*(1 if i % 2 else -1); tampal(c, tulis("GEN "+"XYZ"[i], 50, WARNA[e], 6), 60+F(50).getlength("GEN X")/2, 74 if on > .5 else BH/2)
        if on > .02:
            ba = L[i].split("\n"); sz = {5: 82, 6: 82, 7: 82, 8: 82, 10: 70}.get(len(max(ba, key=len)), 58)
            for j, b in enumerate(ba): z = lantun((a+.02-.06*j)/.32); tampal(c, tulis(b, sz, KRIM, 9), 60+F(sz).getlength(b)/2-60*(1-z), BH/2+22+(j-(len(ba)-1)/2)*sz*1.12, float(np.clip(on*2-1, 0, 1)))
        else: tampal(c, tulis("?", 200, WARNA[e], 0, kuat=.3), W*.72, BH/2, .5)
        M = np.float32([[1, 0, dx], [0, 1, 0]]); c = cv2.warpAffine(c, M, (W, BH)) if abs(dx) > 1 else c; o[y:y+BH] = c if abs(dx) <= 1 else np.where(cv2.warpAffine(np.ones((BH, W), np.uint8), M, (W, BH))[..., None] > 0, c, o[y:y+BH])
    tampal(o, tulis("FAKTA 4: BEZA PALING KETARA", 46, WARNA["n"], 5), W/2, 166); z = lantun((q-.05)/.35); tampal(o, tulis(nama, 104, KRIM, 10), W/2, 262, 1, max(z, .05)); return o
def kawan(s, t, u):
    o = np.zeros((H, W, 3), np.float32); BH = 640; q = t-s["a"]
    for i, (p, e, fy) in enumerate((("x5", "x", KESAN.get("x5", {}).get("muka", .4)), ("y1", "y", KESAN.get("y1", {}).get("muka", .4)), ("z1", "z", KESAN.get("z1", {}).get("muka", .4)))):
        a = t-s["tik"][i]; on = float(sm(-.05, .15, a)); c = gred(kamera(p, u, W, BH, (1.0, 1.10), ((.5, fy), (.5, fy)), .3, t)[0], e, t); y = (c@np.float32([.114, .587, .299]))[..., None]; c = (y*.55)*(1-on)+c*on+(1-np.clip(c, 0, 1))*float(np.exp(-max(a, 0)*8))*(a > 0)*.35; w = (np.float32(WARNA[e][::-1])/255).tolist(); cv2.rectangle(c, (5, 5), (W-6, BH-6), w, 10); tampal(c, tulis(("GEN X", "GEN Y", "GEN Z")[i], 46, WARNA[e], 6), 150, 66 if i else 150); o[i*BH:(i+1)*BH] = c
    return o
def akhir(o, s, t):
    g = np.arange(H)[:, None, None]/H; o = o*np.clip(1-.72*np.exp(-((g-.12)/.14)**2)-.80*sm(.44, .62, g), 0, 1).astype(np.float32); q = t-s["a"]
    c2, k3 = J["c2"]["mula"], [kw("c3", x) for x in ("laik", "syer", "sabskraib")]; z = lantun((q-.05)/.4); timbul(o, "ANDA", 170, KRIM, W/2, 215, .5*np.exp(-q*3)+.07*np.sin(t*2), sk=max(z, .05)); timbul(o, "GENERASI APA?", 122, WARNA["n"], W/2, 362, -.4*np.exp(-q*3)+.06*np.sin(t*2+1), sk=max(lantun((q-.15)/.4), .05))
    for i, (e, n, th) in enumerate((("x", "GEN X", "1965–1980"), ("y", "GEN Y", "1981–1996"), ("z", "GEN Z", "1997–2012"))):
        z = lantun((q-.45-.13*i)/.4); x = W/2+(i-1)*335
        if q > .45+.13*i: tampal(o, pil(316, 160, (18, 14, 28), .88, 30, WARNA[e]), x, 985+60*(1-z)); tampal(o, tulis(n, 66, WARNA[e], 0), x, 962+60*(1-z)); tampal(o, tulis(th, 44, KRIM, 0), x, 1028+60*(1-z))
    if t > c2-.1:
        z = lantun((t-c2+.1)/.4); tampal(o, tulis("TINGGALKAN TAHUN KELAHIRAN", 54, KRIM, 8), W/2, 1128, 1, z); tampal(o, tulis("ANDA DI RUANG KOMEN!", 54, KRIM, 8), W/2, 1194, 1, z)
        a = float(sm(c2+.3, c2+.6, t)); tampal(o, pil(620, 96, (250, 250, 252), 1., 48), W/2, 1290, a); n = int(np.clip((t-c2-.7)/.16, 0, 4)); ty = "1987"[:n]+("|" if int(t*3) % 2 else ""); tampal(o, tulis("Tahun lahir saya: ", 38, (90, 90, 104), 0, 0, 0, "Poppins-Medium"), W/2-90, 1294, a); tampal(o, tulis(ty or " ", 46, (30, 30, 40), 0, 0, 0), W/2+165, 1294, a)
    for i, (k, n, w) in enumerate(zip(k3, ("LIKE", "SHARE", "SUBSCRIBE"), ((255, 74, 110), (44, 160, 255), (235, 32, 40)))):
        if t > k-.05: z = lantun((t-k+.05)/.35); lb = (230, 260, 400)[i]; x = (175, 435, 780)[i]; tampal(o, pil(lb, 96, w), x, 1402, 1, max(z, .05)*(1+.05*np.sin((t-k)*9)*(i == 2))); tampal(o, tulis(n, 48, (255, 255, 255), 0, 3, .3), x, 1406, 1, max(z, .05))
    if t > k3[2]+.2: tampal(o, tulis("@CikguSyazone", 54, WARNA["n"], 6), W/2, 1494, float(sm(k3[2]+.2, k3[2]+.5, t)))
    tampal(o, tulis("Watak, suara dan gambar dijana dengan AI", 26, KRIM, 0, 5, .8, "Poppins-Medium"), W/2, 1560, .75*float(sm(1, 1.6, q))); return o

# ============ HIASAN ============
TJ = [s for s in S if "tajuk" in s]; BAB = [S[[s["p"] for s in S].index(p)]["a"] for p in ("x1", "y1", "z1", "jalur", "s1", "s2")]
def hiasan(o, t):
    if t > BAB[0]-.1:                                         # bar kemajuan lima fakta
        for i in range(5): x = 60+i*194; q = float(np.clip((t-BAB[i])/(BAB[i+1]-BAB[i]), 0, 1)); o[86:96, x:x+182] = o[86:96, x:x+182]*.45+.22; w = int(182*q); o[86:96, x:x+w] = R3(*[c/255 for c in WARNA["xyznh"[i]]])
    s = next((s for s in reversed(TJ) if s["a"] <= t), None)
    if s and t < BAB[3]:
        e = s["e"]; q = t-s["a"]; no, nm, th = s["tajuk"]
        if t < s["b"]:                                        # kad tajuk 3D
            g = np.exp(-((np.arange(H)-430)/300)**2)[:, None, None].astype(np.float32); kel = float(sm(s["b"]-.25, s["b"]-.02, t)); o *= 1-.60*g*float(sm(0, .25, q))*(1-kel); ka = 1-kel
            timbul(o, no, 330, WARNA[e], 250, 420, .9*np.exp(-q*2.4)*np.cos(q*5)-.22+.10*np.sin(q*1.8), sk=max(lantun(q/.5), .05), al=ka); tampal(o, tulis("FAKTA", 58, KRIM, 7, jarak=10), 640+80*(1-luar(q/.3)), 292, ka*float(np.clip(q/.2, 0, 1)))
            tampal(o, tulis(nm, 168, KRIM, 12), 680+140*(1-lantun((q-.12)/.4)), 410, ka*float(np.clip((q-.1)/.15, 0, 1))); z = lantun((q-.45)/.4)
            if q > .45: tampal(o, pil(500, 92, WARNA[e]), 680, 548, ka, max(z, .05)); tampal(o, tulis(th, 58, (18, 14, 24), 0, 0, 0), 680, 552, ka, max(z, .05))
        else: tampal(o, pil(452, 72, (16, 13, 24), .72, 36, WARNA[e]), W/2, 172); tampal(o, tulis(f"{nm}  {th.replace(' ', '')}", 36, WARNA[e], 0, 0, 0), W/2, 175)
        if e == "y":                                         # paparan kamera video lama
            if int(t*2) % 2: lapis(o, R3(.95, .15, .15), 1., lambda m: cv2.circle(m, (20, 20), 13, 255, -1, cv2.LINE_AA), 60, 230, 100, 270)
            tampal(o, tulis("REC", 40, KRIM, 4), 148, 252) if t >= s["b"] else None; tampal(o, tulis("12 / 08 / 2004", 40, (255, 196, 70), 4), 236, H-330)
            for x, y, a, b in ((44, 214, 1, 1), (W-44, 214, -1, 1), (44, H-270, 1, -1), (W-44, H-270, -1, -1)): cv2.line(o, (x, y), (x+a*64, y), (.95, .95, .95), 5, cv2.LINE_AA); cv2.line(o, (x, y), (x, y+b*64), (.95, .95, .95), 5, cv2.LINE_AA)
        if e == "z" and [q["p"] for q in S if q["a"] <= t][-1] in ("z2", "z3"):                         # hati terapung seperti siaran langsung
            for i in range(9):
                u = ((t*.42+i*.137) % 1); x = W-120-70*DB[i, 0]+38*np.sin(u*7+i); y = H*.62-u*820; r = 24+18*DB[i, 1]; c = [(1, .28, .48), (.75, .40, 1), (.25, .85, 1)][i % 3]; a = float(np.sin(np.pi*u))**.6; k = np.linspace(0, 2*np.pi, 40); P = np.stack([16*np.sin(k)**3, -(13*np.cos(k)-5*np.cos(2*k)-2*np.cos(3*k)-np.cos(4*k))], 1)*r/16+(x, y); x0, y0 = np.maximum(P.min(0).astype(int)-2, 0); x1, y1 = P.max(0).astype(int)+3; lapis(o, R3(*c), a*.92, lambda m: cv2.fillPoly(m, [np.int32((P-(x0, y0))*8)], 255, cv2.LINE_AA, 3), x0, y0, min(x1, W), y1)
    s = next(x for x in S if x["p"] == "s1"); q = t-s["a"]
    if 0 <= q and t < s["b"]+.1:                               # tajuk fakta kelima
        ka = float(sm(0, .25, q)*(1-sm(s["b"]-.25, s["b"], t))); timbul(o, "5", 300, WARNA["h"], 230, 330, .9*np.exp(-q*2.4)*np.cos(q*5)-.22, sk=max(lantun(q/.5), .05), al=ka); tampal(o, tulis("FAKTA", 58, KRIM, 7, jarak=10), 640, 222, ka); tampal(o, tulis("SATU", 116, KRIM, 11), 640, 318, ka, max(lantun((q-.1)/.4), .05)); tampal(o, tulis("PERSAMAAN", 92, WARNA["h"], 10), 665, 426, ka, max(lantun((q-.2)/.4), .05))
    if t < S[3]["a"]-.12:                                     # kad zaman dalam babak pembuka
        s = [s for s in S[:3] if s["a"] <= t][-1]; q = t-s["a"]; k = kw(("h1", "h2", "h3")[S.index(s)], "jen")-.05
        if t > k: tampal(o, tulis("GEN "+s["e"].upper(), 200, WARNA[s["e"]], 16), W/2, 1345, 1, max(lantun((t-k)/.35), .05), 4*np.exp(-(t-k)*5)-3)
def peralih(o, s, z):
    """z < 0: imej keluar, z > 0: imej masuk (saat dari titik suntingan)"""
    j = s["t"]; masuk = z >= 0; d = .22 if masuk else .13; q = 1-min(abs(z)/d, 1)
    if q <= 0 or j in ("potong", "mula", "lembut"): return o
    q = q*q; e = WARNA[s["e"]]
    if j == "sebat": dx = int(q*W*(.55 if masuk else -.55)); k = int(q*210)|1; o = cv2.warpAffine(o, np.float32([[1, 0, dx], [0, 1, 0]]), (W, H), borderMode=cv2.BORDER_REFLECT); return cv2.blur(o, (k, 1)) if k > 2 else o
    if j == "zum":
        k = 1+.55*q; y = 0; n = 7
        for i in range(n): y = y+cv2.warpAffine(o, cv2.getRotationMatrix2D((W/2, H/2), 0, k*(1+.16*q*i/n)), (W, H), borderMode=cv2.BORDER_REFLECT)
        return y/n
    if j == "filem": y, x = np.mgrid[0:H:8, 0:W:8].astype(np.float32); b = cv2.resize(np.exp(-((x/W-.5-.5*z/d)**2*3+(y/H-.5)**2)), (W, H))[..., None]; o = np.roll(o, int(q*260), 0); return o*(1-.35*q)+b*q*1.5*R3(1, .55, .16)
    if j == "piksel": k = int(4+q*86); o = cv2.resize(cv2.resize(o, (W//k, H//k), interpolation=cv2.INTER_AREA), (W, H), interpolation=cv2.INTER_NEAREST); return o+q*.25*R3(*[c/255 for c in e])
    if j == "glic":
        r = np.random.default_rng(int(abs(z)*60)+5); s_ = int(q*46); o = o.copy(); o[..., 2] = np.roll(o[..., 2], s_, 1); o[..., 0] = np.roll(o[..., 0], -s_, 1)
        for _ in range(int(q*16)): y, h = r.integers(0, H-90), r.integers(12, 90); o[y:y+h] = np.roll(o[y:y+h], int(r.integers(-220, 220)*q), 1)
        return o
def bingkai(n):
    t = n/FPS; i = max(j for j, s in enumerate(S) if s["a"] <= t+1e-6); s = S[i]; o = syot(s, t)
    if s["t"] == "lembut" and t < s["a"]+.35 and i: q = float(sm(0, .35, t-s["a"])); o = o*q+syot(S[i-1], t)*(1-q)
    o = peralih(o, s, t-s["a"]); o = peralih(o, S[i+1], t-S[i+1]["a"]) if i+1 < len(S) else o; o = o.copy() if not o.flags.writeable else o
    for g, a in ((s.get("gegar"), 26), (s["a"] if "tajuk" in s else None, 14), (kw("h4", "lima") if s["p"] == "tiga" else None, 14)):
        if g and 0 <= t-g < .45: k = np.exp(-(t-g)*9)*a; o = cv2.warpAffine(o, cv2.getRotationMatrix2D((W/2, H/2), .05*k*np.sin(t*70), 1+.0022*k)+np.float32([[0, 0, k*np.sin(t*95)], [0, 0, k*np.cos(t*83)]]), (W, H), borderMode=cv2.BORDER_REFLECT); o = o+(1-np.clip(o, 0, 1))*float(np.exp(-(t-g)*16))*.35
    hiasan(o, t); sarikata(o, t); o = o*(1-float(sm(T-.45, T-.02, t))); return np.clip(o*255+.5, 0, 255).astype(np.uint8)
if __name__ == "__main__":
    if OUT.endswith(".srt"):
        c = lambda t: "%02d:%02d:%02d,%03d" % (t//3600, t//60 % 60, t % 60, round(t*1000) % 1000); R = []
        for b in J.values():
            tk = b["teks"].split(); n = 0; g = []
            for i, k in enumerate(tk):
                c0 = len(SEBUT(k).split()); a = b["kata"][n][0]; z = sum(b["kata"][n+c0-1][:2]); n += c0; g.append((a, z, k)); L = len(" ".join(x[2] for x in g)); baki = len(" ".join(tk[i+1:]))
                if not baki or (k[-1] in ".?!:" and L > 14) or (L > 30 and baki > 10): R.append((g[0][0]-.05, g[-1][1]+.2, " ".join(x[2] for x in g))); g = []
        open(OUT, "w", encoding="utf-8").write("".join(f"{i+1}\n{c(max(a, 0))} --> {c(min(b, R[i+1][0]-.01) if i+1 < len(R) else b)}\n{s}\n\n" for i, (a, b, s) in enumerate(R)))
    elif OUT.endswith(".jpg"):
        X = [float(x) for x in JULAT[0].split(",")]; k = int(JULAT[1]) if len(JULAT) > 1 else 6; tw, th = 360, 640; g = np.zeros((th*((len(X)+k-1)//k), tw*k, 3), np.uint8)
        for i, t in enumerate(X): b = bingkai(int(round(t*FPS))); q = cv2.resize(b, (tw, th), interpolation=cv2.INTER_AREA); cv2.putText(q, f"{t:.1f}", (4, 13), 0, .4, (0, 255, 255), 1); g[i//k*th:i//k*th+th, i % k*tw:i % k*tw+tw] = q
        cv2.imwrite(OUT, b if len(X) == 1 else g)
    else:
        a, b = map(int, JULAT); ff = subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-preset","veryfast","-crf","12","-threads","1","-pix_fmt","yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-vf","scale=out_color_matrix=bt709",OUT], stdin=subprocess.PIPE)
        for n in range(a, b): ff.stdin.write(bingkai(n).tobytes())
        ff.stdin.close(); assert ff.wait() == 0
