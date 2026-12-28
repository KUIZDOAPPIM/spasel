"""Komposit sinematik: kamera 2.5D ikut kedalaman, api, asap, bunga api, kabus, debu, skrin bercerai, skrin telefon hidup, sari kata.
python 6_video.py PLAT KERJA FON KELUAR.mp4 MULA TAMAT | KELUAR.jpg SAAT[,SAAT...] [lajur] | KELUAR.srt      (SAIZ=1080x1920 untuk versi pendek)"""
import sys, os, json, subprocess, functools, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
import syot as SY; from kesan import KESAN
PLAT, KERJA, FON, OUT, *JULAT = sys.argv[1:]; W, H = map(int, os.environ.get("SAIZ", "1920x1080").split("x")); TEGAK = H > W; FPS = 24; cv2.setNumThreads(1)
S, J, T = SY.muat(KERJA, TEGAK); sm = lambda a, b, x: (lambda u: u*u*(3-2*u))(np.clip((x-a)/(b-a+1e-9), 0, 1)); R3 = lambda *c: np.float32(c[::-1])     # RGB -> BGR
LS = lambda s: float(sm(0, 1, s))

def fbm(n, okt, seed):
    r = np.random.default_rng(seed); y = np.zeros((n, n), np.float32)
    for o in range(okt):
        q = 4*2**o; g = np.pad(r.standard_normal((q, q)).astype(np.float32), 2, mode="wrap"); s = n//q; y += cv2.resize(g, None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC)[2*s:2*s+n, 2*s:2*s+n]*.55**o
    return (y-y.min())/(y.max()-y.min())
KB1, KB2 = fbm(1024, 6, 1), fbm(1024, 6, 2)
BIJI = [cv2.GaussianBlur(np.random.default_rng(90+i).standard_normal((H+64, W+64)).astype(np.float32), (0, 0), .75)*1.7 for i in range(4)]; DB = np.random.default_rng(8).random((70, 6))
@functools.lru_cache(8)
def grid(cw, ch): v, u = np.mgrid[0:ch, 0:cw].astype(np.float32); return (u+.5)/cw, (v+.5)/ch
@functools.lru_cache(8)
def vig(cw, ch, q): u, v = grid(cw, ch); return (1-q*np.clip(((u-.5)**2*1.5+(v-.5)**2*1.7)*1.9, 0, 1)**1.2)[..., None].astype(np.float32)
@functools.lru_cache(5)
def plat(p):
    im = cv2.imread(f"{PLAT}/{p}.jpg"); d = cv2.imread(f"{PLAT}/{p}_d.png", -1).astype(np.float32)/65535; k = cv2.resize(im, (960, 540), interpolation=cv2.INTER_AREA).astype(np.float32)/255
    hang = cv2.GaussianBlur((sm(.10, .45, k[..., 2]-k[..., 0])*sm(.35, .75, k[..., 2])).astype(np.float32), (0, 0), 5); return im, cv2.resize(d, (960, 540)), hang

# ============ TEKS ============
@functools.lru_cache(None)
def F(n, s, w=None):
    f = ImageFont.truetype(f"{FON}/{n}.ttf", s)
    if w: f.set_variation_by_axes([w])
    return f
@functools.lru_cache(64)
def tulis(s, fon, saiz, warna=(248, 244, 236), jarak=0, bayang=9, kuat=1.6, w=None):
    f = F(fon, saiz, w); L = sum(f.getlength(c)+jarak for c in s)-jarak if jarak else f.getlength(s); P = 40; im = Image.new("RGBA", (int(L)+2*P, int(saiz*1.5)+2*P)); dr = ImageDraw.Draw(im); x = P
    if jarak:
        for c in s: dr.text((x, P), c, font=f, fill=warna+(255,)); x += f.getlength(c)+jarak
    else: dr.text((x, P), s, font=f, fill=warna+(255,))
    a = np.asarray(im).astype(np.float32)/255; al = a[..., 3]; b = np.clip(cv2.GaussianBlur(cv2.dilate(al, np.ones((3, 3))), (0, 0), bayang)*kuat, 0, .72); return np.dstack([a[..., 2]*al, a[..., 1]*al, a[..., 0]*al, al+b*(1-al)])
def tampal(o, g, cx, cy, al=1., sk=1.):
    if al <= .003: return
    if sk != 1: g = cv2.resize(g, None, fx=sk, fy=sk, interpolation=cv2.INTER_AREA if sk < 1 else cv2.INTER_LINEAR)
    h, w = g.shape[:2]; x, y = int(round(cx-w/2)), int(round(cy-h/2)); x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x+w, o.shape[1]), min(y+h, o.shape[0])
    if x1 <= x0 or y1 <= y0: return
    g = g[y0-y:y1-y, x0-x:x1-x]*al; o[y0:y1, x0:x1] = o[y0:y1, x0:x1]*(1-g[..., 3:])+g[..., :3]
bersih = lambda s: "".join(c for c in s.lower() if c.isalnum())
def sarikata():
    X = 24 if TEGAK else 46; R = []
    for b in J.values():
        kt = b["teks"].split(); tt = [(0, b["mula"])]; n = 0
        for a, d, k in b["kata"]: tt += [(n, a), (n+len(bersih(k)), a+d)]; n += len(bersih(k))
        tt = np.array(tt, float); c = 0; pos = []
        for k in kt: q = len(bersih(k)); pos.append((float(np.interp(c+.01, tt[:, 0], tt[:, 1])), float(np.interp(c+q, tt[:, 0], tt[:, 1])))); c += q
        G, g = [], []
        for i, k in enumerate(kt):
            g.append(i); L = len(" ".join(kt[j] for j in g)); baki = len(" ".join(kt[i+1:]))
            if i == len(kt)-1 or k[-1] in ".?" or (k[-1] == "," and L >= X*.5 and baki >= 9) or (L >= X*.82 and baki >= 12 and kt[i+1][-1] not in ",."): G.append(g); g = []
        for i, g in enumerate(G): t0 = pos[g[0]][0]-.08; R.append((t0, pos[G[i+1][0]][0]-.10 if i+1 < len(G) else b["tamat"]+.35, " ".join(kt[j] for j in g)))
    R.sort(); return [(a, min(b, R[i+1][0]-.02) if i+1 < len(R) else b, s) for i, (a, b, s) in enumerate(R)]
SK = sarikata()

# ============ SYOT ============
def syot(s, t, cw=None, ch=None, f=None, z=None):
    """lukis satu syot pada kanvas cw x ch (float 0..1, BGR)"""
    cw = cw or W; ch = ch or H; p = s["p"]; im, d, hang = plat(p); PH, PW = im.shape[:2]; u = float(np.clip((t-s["a"])/(s["b"]-s["a"]), 0, 1)); ue = .5*u+.5*LS(u); K = KESAN.get(p, {}); U, V = grid(cw, ch)
    z0, z1 = z or s["z"]; Z = z0*(z1/z0)**ue; f0, f1 = f or s["f"]; 
    if f is None and cw < ch and "tegak" in K: f0, f1 = K["tegak"] if isinstance(K["tegak"][0], tuple) else (K["tegak"], K["tegak"])
    fx, fy = f0[0]+(f1[0]-f0[0])*ue, f0[1]+(f1[1]-f0[1])*ue; A = cw/ch/(16/9)                    # lebar tetingkap berbanding plat
    if A > 1: Z = Z*A
    hw, hh = .5*A/Z, .5/Z; fx = float(np.clip(fx, hw, 1-hw)) if hw < .5 else .5; fy = float(np.clip(fy, hh, 1-hh)) if hh < .5 else .5
    # apa-apa yang dilukis di atas plat (skrin telefon, gambar dalam tangan)
    if "ui" in K: im = K["ui"](im.copy(), t-s["a"], s, sys.modules[__name__])
    # kamera: zum + dolly ikut kedalaman + ayunan halus
    qw, qh = max(cw//4, 8), max(ch//4, 8); u4, v4 = grid(qw, qh); bx, by = fx+(u4-.5)*A/Z, fy+(v4-.5)/Z
    da = cv2.remap(d, bx*960-.5, by*540-.5, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    k = .9*s["k"]*(ue-.5); zz = 1+k*(da-.45); fasa = hash(p) % 7 if 0 else sum(map(ord, p)) % 7
    mx = fx+(bx-fx)/zz+.0042*np.sin(t*.5+fasa)*(da-.45)+.0011*np.sin(t*.83+1)+.0006*np.sin(t*1.9); my = fy+(by-fy)/zz+.0010*np.sin(t*.71)+.0005*np.sin(t*2.3+2)
    if s["era"] == "d": my += .0006*np.sin(t*7.3)*np.sin(t*3.1)                                      # goyangan pintu filem
    for q in K.get("ayun", ()):                                                                # (x, y, jejari x, jejari y, amplitud x, amplitud y, laju, gelombang)
        x, y, rx, ry, ax, ay, w, g = q; G = np.exp(-(((mx-x)/rx)**2+((my-y)/ry)**2)); o_ = np.sin(t*w+g*(mx*9+my*13)); mx = mx+ax*G*o_; my = my+ay*G*np.sin(t*w*.83+1+g*(mx*7))
    X = cv2.resize(mx.astype(np.float32), (cw, ch)); Y = cv2.resize(my.astype(np.float32), (cw, ch)); o = cv2.remap(im, X*PW-.5, Y*PH-.5, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)/255
    al = lambda q: cv2.remap(q, mx.astype(np.float32)*q.shape[1]-.5, my.astype(np.float32)*q.shape[0]-.5, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    besar = lambda q: cv2.resize(q.astype(np.float32), (cw, ch))
    def ke(px, py):                                                                          # titik plat -> kanvas
        dd = float(d[int(np.clip(py*540, 0, 539)), int(np.clip(px*960, 0, 959))]); z_ = 1+k*(dd-.45); return ((px-fx)*z_*Z/A+.5)*cw, ((py-fy)*z_*Z+.5)*ch, Z*ch
    if s.get("kelip"):
        fl = .5*np.sin(t*9.1+u4*5)+.35*np.sin(t*15.3+v4*7)+.3*np.sin(t*4.1+.5+u4*3); o *= besar(1+s["kelip"]*.34*fl*np.clip(al(hang)*1.4, 0, 1))[..., None]
    # asap / wap: (x, y pangkal, lebar, tinggi, kuat)
    for x, y, lb, tg, kt in K.get("asap", ()):
        q = np.clip((y-my)/tg, 0, 1); G = np.exp(-(((mx-x-.05*q*np.sin(t*.7+q*4))/(lb*(.35+q)))**2)*2)*sm(0, .12, q)*(1-sm(.45, 1, q)); n = cv2.remap(KB1, ((mx*1700) % 1023).astype(np.float32), ((my*1700+t*150) % 1023).astype(np.float32), cv2.INTER_LINEAR)*.6+cv2.remap(KB2, ((mx*900+t*12) % 1023).astype(np.float32), ((my*900+t*105) % 1023).astype(np.float32), cv2.INTER_LINEAR)*.4
        o += besar(G*sm(.40, .72, n)*kt)[..., None]*R3(1, .93, .84)*(1-o*.6)
    if s.get("kabus"):
        n = cv2.remap(KB1, ((mx*820+t*16) % 1023).astype(np.float32), ((my*820+t*2) % 1023).astype(np.float32), cv2.INTER_LINEAR)*.6+cv2.remap(KB2, ((mx*620-t*9+300) % 1023).astype(np.float32), ((my*620) % 1023).astype(np.float32), cv2.INTER_LINEAR)*.4
        a = besar(sm(.40, .80, n)*(1-.75*da)*(.12+.88*sm(.42, .75, my))*s["kabus"])[..., None]; L = cv2.resize(cv2.GaussianBlur(cv2.resize(o, (qw, qh), interpolation=cv2.INTER_AREA), (0, 0), qw/24), (cw, ch)); o = o*(1-a)+(L*1.15+.035)*a
    # percikan bunga api: (x, y, saiz)
    for i, (x, y, sz) in enumerate(K.get("percik", ())):
        px, py, sk = ke(x, y); n = int(round(t*FPS)); lp = np.zeros((ch, cw), np.uint8)
        for j in range(4):                                                                  # percikan hidup merentas beberapa bingkai
            r = np.random.default_rng(n-j+i*977); m_ = 46
            an = r.uniform(0, 2*np.pi, m_); ln = r.gamma(2.2, .42, m_)*sz*sk*(.35+.3*j); th = 200-45*j
            for q in range(m_):
                a0, a1 = ln[q]*(.35+.2*j), ln[q]; gy = .10*sz*sk*(j+.6)**2*.35; c, s_ = np.cos(an[q]), np.sin(an[q]); cv2.line(lp, (int((px+c*a0)*8), int((py+s_*a0+gy*.5)*8)), (int((px+c*a1)*8), int((py+s_*a1+gy)*8)), int(th*r.uniform(.35, 1)), 1, cv2.LINE_AA, 3)
        L = lp.astype(np.float32)/255; bl = cv2.GaussianBlur(L, (0, 0), 3.2)*2.2; G = np.exp(-(((U-px/cw)*cw)**2+((V-py/ch)*ch)**2)/(2*(sz*sk*.62)**2)); kl = .8+.2*np.sin(n*2.4+i)+.12*np.sin(n*5.1)
        o += (L[..., None]*R3(1.0, .93, .72)*1.3+bl[..., None]*R3(1, .66, .28)*.8)+(G*.20*kl)[..., None]*R3(1, .66, .30)
    if s.get("debu"):
        c = np.zeros((qh*2, qw*2), np.float32)
        for x, y, r, sp, ph, br in DB: cv2.circle(c, (int(((x*1.1+.012*sp*t+.012*np.sin(t*.6+ph*9)) % 1.1-.05)*qw*32), int(((y-.010*(sp+.3)*t+.01*np.sin(t*.8+ph*7)) % 1.0)*qh*32)), int((.6+1.7*r**3)*16), float(br*(.55+.45*np.sin(t*1.7+ph*20))), -1, cv2.LINE_AA, 4)
        L = cv2.GaussianBlur(cv2.resize(o, (qw, qh), interpolation=cv2.INTER_AREA), (0, 0), 9); o += besar(cv2.GaussianBlur(c, (0, 0), 1.0))[..., None]*(cv2.resize(L, (cw, ch))*1.0+.02)*s["debu"]*.8
    # ---- gred warna ----
    o = np.clip(o, 0, 3); L4 = cv2.resize(o, (qw, qh), interpolation=cv2.INTER_AREA); hot = np.clip(cv2.GaussianBlur(L4, (0, 0), 7)-.55, 0, 1); o += cv2.resize(hot, (cw, ch))*(.34 if s["era"] != "k" else .22)
    y = (o@np.float32([.114, .587, .299]))[..., None]
    if s["era"] == "d":
        o = y+(o-y)*(.80 if not s.get("ingat") else .55); o = o*R3(1.07, 1.0, .86)+R3(.030, .022, .014); lk = besar(np.exp(-((u4-1.04-.10*np.sin(t*.31+fasa))/.20)**2)*(.55+.45*np.sin(v4*3+t*.4)))[..., None]; o += lk*R3(.17, .065, .015)*(.45+.55*np.sin(t*.47+fasa)**2)
    elif s["era"] == "k": o = y+(o-y)*(1.13 if not s.get("sejuk") else .62); o = o*(R3(1.0, 1.01, 1.02) if not s.get("sejuk") else R3(.84, .93, 1.06)); o = np.clip(o, 0, 3)**1.03
    else: o = (y+(o-y)*1.02)*R3(1.04, 1.0, .94)
    if s.get("gelap"): o *= .62
    o = np.clip(o, 0, 3); o = o*(1+.16*o)/(1+.16*o*o); o *= vig(cw, ch, {"d": .50, "k": .20, "a": .38}[s["era"]])
    n = int(round(t*FPS)); r = np.random.default_rng(n*7+len(p)); b = BIJI[n % 4]; y, x = r.integers(0, 64, 2); o += (b[y:y+ch, x:x+cw]*({"d": .021, "k": .005, "a": .010}[s["era"]]*(1.2-np.clip(o[..., 1], 0, 1))))[..., None]
    if s["era"] == "d" and r.random() < .30:                                                       # habuk dan calar filem sekali-sekala
        for _ in range(r.integers(1, 3)): x, y = r.integers(0, cw), r.integers(0, ch); cv2.circle(o, (int(x), int(y)), int(r.integers(1, 3)), (.85, .9, .95) if r.random() < .6 else (.05, .05, .05), -1, cv2.LINE_AA)
    return np.clip(o, 0, 1.2)

def label(o, th, sub, cx, cy, al, sk=1.):
    c = (255, 214, 140) if th == "1980" else (190, 236, 255); tampal(o, tulis(th, "Playfair", int(58*sk), c, 5, w=700), cx, cy, al); tampal(o, tulis(sub, "Poppins-Medium", int(23*sk), (245, 240, 232), 6), cx, cy+int(48*sk), al)
def cetak(o, t0, t, s):                       # gambar bercetak dengan bingkai putih
    q = LS((t-t0-.10)/.9); sk = 1-.27*q; lat = cv2.resize(cv2.GaussianBlur(cv2.resize(o, (W//8, H//8), interpolation=cv2.INTER_AREA), (0, 0), 5), (W, H))*.34; b = int(26*q*H/1080); g = np.full((H+2*b, W+2*b, 3), .94, np.float32)*R3(1, .97, .90); g[b:b+H, b:b+W] = o
    M = cv2.getRotationMatrix2D((W/2+b, H/2+b), -2.4*q, sk); M[:, 2] -= b; m = cv2.warpAffine(np.ones(g.shape[:2], np.float32), M, (W, H)); by = cv2.GaussianBlur(np.roll(m, (14, 10), (0, 1)), (0, 0), 18)[..., None]
    return lat*(1-.6*by)*(1-m[..., None])+cv2.warpAffine(g, M, (W, H), flags=cv2.INTER_AREA)
def penuh(s, t):
    q = t-s["a"]; b = s.get("belah")
    if b and q < 2.75:                          # skrin bercerai: garis masuk dari kanan, berhenti di tengah, kemudian menyapu ke kiri
        X = 1-.5*LS(q/.55)-.5*LS((q-2.05)/.65); lama = dict(p=b[0], a=s["a"]-1.5, b=s["a"]+3.2, era="d", z=(b[2], b[2]*1.05), f=(b[1] if isinstance(b[1], tuple) else (b[1], .5),)*2, k=.12, kelip=.3); fk = KESAN.get(s["p"], {}).get("belah", (.5, .5)); o = np.zeros((H, W, 3), np.float32); D = H if TEGAK else W; x = int(round(X*D))
        if x > 8: a = syot(lama, t, W if TEGAK else x, x if TEGAK else H); (o.__setitem__(np.s_[:x], a) if TEGAK else o.__setitem__(np.s_[:, :x], a))
        if D-x > 8: a = syot(s, t, W if TEGAK else D-x, D-x if TEGAK else H, f=(fk, fk) if X > .02 else None); (o.__setitem__(np.s_[x:], a) if TEGAK else o.__setitem__(np.s_[:, x:], a))
        if 2 < x < D-2:
            G = np.exp(-((np.arange(D)-x)/9.)**2)*.55+(np.abs(np.arange(D)-x) < 2.2); G = np.clip(G, 0, 1).astype(np.float32)[(slice(None), None, None) if TEGAK else (None, slice(None), None)]; o = o*(1-G)+R3(1, .84, .52)*G
        al = LS((q-.35)/.3)*(1-LS((q-1.95)/.25))
        yy = np.arange(H); g = np.float32(np.exp(-((yy-60)/(H*.07))**2)+np.exp(-((yy-H/2-60)/(H*.06))**2)*(yy > H/2)*.8 if TEGAK else np.exp(-((yy-H*.775)/(H*.12))**2))*.62*al
        o *= (1-g)[:, None, None].astype(np.float32)
        if TEGAK: label(o, "1980", "RAYA DULU", 185, 120, al, 1.35); label(o, "2026", "RAYA SEKARANG", 185, H/2+95, al, 1.35)
        else: label(o, "1980", "RAYA DULU", W*.25, H*.745, al); label(o, "2026", "RAYA SEKARANG", W*.75, H*.745, al)
        return o
    o = syot(s, t)
    if s.get("cetak"): o = cetak(o, s["a"], t, s)
    if s.get("kilat"): o = o+(1-np.clip(o, 0, 1))*float(np.exp(-q*5.5))*1.0
    if s.get("kilat2"):
        for i in range(11): z_ = t-(J["d4"]["mula"]+.25+i*.17) if "d4" in J else 9; o = o+(1-np.clip(o, 0, 1))*(.16*np.exp(-z_*16) if 0 <= z_ < .3 else 0)
    if s.get("pudar"): o = o*LS(q/s["pudar"])
    return o

def teks(o, t):
    ys = H*.825 if TEGAK else H*.905
    for a, b, s in SK:
        if a <= t < b: tampal(o, tulis(s, "Poppins-SemiBold", 58 if TEGAK else 47, bayang=8, kuat=1.9), W/2, ys, float(sm(a, a+.14, t)*(1-sm(b-.12, b, t))))
    if "a2" in J and not TEGAK:                         # tajuk
        a = J["a2"]["tamat"]+.45; b = J["b1"]["mula"]-.35; q = lambda d, l=.7: LS((t-a-d)/l)*(1-LS((t-b+.55)/.5))
        if a <= t < b:
            o *= 1-.42*q(0); sk = 1+.012*(t-a); tampal(o, tulis("RAYA DULU", "Playfair", 150, (255, 222, 160), 8, 16, w=700), W/2, H*.335, q(.05), sk); tampal(o, tulis("vs", "PlayfairI", 74, (240, 232, 220), 0, 12, w=500), W/2, H*.467, q(.5), sk); tampal(o, tulis("RAYA SEKARANG", "Playfair", 150, (236, 246, 250), 8, 16, w=700), W/2, H*.585, q(.75), sk)
            w = int(330*q(1.1)); y = int(H*.695); o[y:y+2, W//2-w:W//2+w] = R3(1, .82, .5); tampal(o, tulis("Kenangan yang tak mungkin kembali", "PlayfairI", 56, (248, 240, 226), 1, 12, w=500), W/2, H*.75, q(1.3))
    if TEGAK and t < 6.6:                                # tajuk di atas pada permulaan versi pendek
        q = LS((t-.15)/.5)*(1-LS((t-6.0)/.5)); tampal(o, tulis("RAYA DULU", "Playfair", 128, (255, 222, 160), 4, 16, 2.0, w=800), W/2, H*.135, q); tampal(o, tulis("vs", "PlayfairI", 70, (245, 238, 226), 0, 12, 2.0, w=600), W/2, H*.194, q); tampal(o, tulis("RAYA SEKARANG", "Playfair", 116, (236, 246, 250), 2, 16, 2.0, w=800), W/2, H*.250, q)
    for i, th in (("c1", "MALAM RAYA"), ("d1", "PAGI RAYA"), ("e1", "DUIT RAYA"), ("b1", "PERSIAPAN RAYA")):        # nama babak
        if i in J and not TEGAK:
            a = J[i]["mula"]-.2; al = LS((t-a)/.4)*(1-LS((t-a-2.6)/.5))
            if al > 0: x = 96; g = tulis(th, "Poppins-Medium", 27, (248, 240, 226), 7); tampal(o, g, x+22+g.shape[1]/2-40, 98, al); o[74:122, x:x+4] = o[74:122, x:x+4]*(1-al)+R3(1, .80, .44)*al
    a = J["f7"]["tamat"]+.3
    if t > a:
        q = lambda d, l=.9: LS((t-a-d)/l)
        if TEGAK: o *= (1-.66*q(0)*np.float32(np.exp(-((np.arange(H)-H*.14)/(H*.12))**2)+1.1*np.exp(-((np.arange(H)-H*.80)/(H*.04))**2)))[:, None, None]
        y0 = .40 if not TEGAK else .125; k = 1. if not TEGAK else .70
        tampal(o, tulis("Selamat Hari Raya Aidilfitri", "Playfair", int(112*k), (255, 226, 168), 1, 16, w=700), W/2, H*y0, q(.0)); tampal(o, tulis("Maaf zahir dan batin", "PlayfairI", int(66*k), (248, 242, 232), 1, 12, w=500), W/2, H*(y0+(.125 if not TEGAK else .06)), q(.7))
        tampal(o, tulis("Watak, suara dan gambar dijana dengan AI  ·  Muzik asal", "Poppins-Medium", int(24*(1 if not TEGAK else 1.2)), (248, 244, 236), 1, 6, 2.2), W/2, H*(.90 if not TEGAK else .80), q(1.4))
def bingkai(n):
    t = n/FPS; L = [s for s in S if s["a"] <= t < s["b"]] or [S[-1]]; o = penuh(L[0], t)
    for a, b in zip(L, L[1:]):
        if b.get("belah"): o = penuh(b, t); continue                                           # garis pemisah menggantikan larut silang
        q = LS((t-b["a"])/max(b["x"], 1e-6)); o = o*(1-q)+penuh(b, t)*q
    teks(o, t); o *= 1-LS((t-T+1.3)/1.2); return np.clip(o*255+.5, 0, 255).astype(np.uint8)

if __name__ == "__main__":
    if OUT.endswith(".srt"):
        c = lambda t: "%02d:%02d:%02d,%03d" % (t//3600, t//60 % 60, t % 60, round(t*1000) % 1000); open(OUT, "w", encoding="utf-8").write("".join(f"{i+1}\n{c(max(a, 0))} --> {c(b)}\n{s}\n\n" for i, (a, b, s) in enumerate(SK)))
    elif OUT.endswith(".jpg"):
        X = [float(x) for x in JULAT[0].split(",")]; k = int(JULAT[1]) if len(JULAT) > 1 else 4; tw, th = (270, 480) if TEGAK else (480, 270); g = np.zeros((th*((len(X)+k-1)//k), tw*k, 3), np.uint8)
        for i, t in enumerate(X):
            b = bingkai(int(round(t*FPS))); q = cv2.resize(b, (tw, th), interpolation=cv2.INTER_AREA); cv2.putText(q, f"{t:.1f}", (4, 13), 0, .4, (0, 255, 255), 1); g[i//k*th:i//k*th+th, i % k*tw:i % k*tw+tw] = q
        cv2.imwrite(OUT, b if len(X) == 1 else g)
    else:
        a, b = map(int, JULAT); ff = subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-preset","veryfast","-crf","13","-threads","1","-pix_fmt","yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-vf","scale=out_color_matrix=bt709",OUT], stdin=subprocess.PIPE)
        for n in range(a, b): ff.stdin.write(bingkai(n).tobytes())
        ff.stdin.close(); assert ff.wait() == 0
