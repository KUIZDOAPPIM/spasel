"""Bina projek HyperFrames untuk video promosi DELIMaFLiX.
Masa setiap babak dikira daripada panjang klip suara (../suara). Hasil: <projek>/index.html + jadual.json
Guna: python3 bina.py <folder-projek>"""
import json, os, sys, shutil, math
import numpy as np
import suara
from jana_suara import LINES

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'projek'))
D = {k: suara.dur(k) for k, _ in LINES}

# ------------------------------------------------------------------ jadual
S, VO, EV = {}, {}, []          # babak: (mula, tempoh); suara: masa mula; peristiwa bunyi
t = 0.0
def scene(name, lead, keys, gap, pad):
    global t
    s0 = t; c = s0 + lead
    for i, k in enumerate(keys):
        VO[k] = c; c += D[k] + (gap if i < len(keys) - 1 else 0)
    S[name] = (s0, c + pad - s0); t = c + pad
scene('hook', 0.5, ['hook'], 0, 1.4)
scene('apa', 0.35, ['apa'], 0, 0.8)
scene('hab', 0.35, ['hab'], 0, 0.8)
scene('kand', 0.55, ['k0', 'k1', 'k2', 'k3', 'k4', 'k5'], 0.22, 1.1)
scene('tahap', 0.35, ['tahap'], 0, 0.8)
scene('playlist', 0.35, ['playlist'], 0, 1.4)
scene('fitur', 0.35, ['f0', 'f1', 'f2', 'f3'], 0.35, 0.9)
scene('mana', 0.35, ['mana'], 0, 0.8)
scene('cara', 0.35, ['cara', 'akaun'], 0.45, 1.0)
scene('tutup', 0.5, ['tutup'], 0, 2.4)
T = round(t, 3)
v = lambda k, off=0.0: round(VO[k] + off, 3)
sc = lambda n: S[n][0]

# ------------------------------------------------------------------ ikon SVG
def svg(body, size=96, sw=6):
    return (f'<svg viewBox="0 0 96 96" width="{size}" height="{size}" fill="none" stroke="currentColor" '
            f'stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{body}</svg>')
IC = {
    'tv': '<rect x="10" y="18" width="76" height="52" rx="8"/><path d="M40 33 L58 44 L40 55 Z" fill="currentColor"/><path d="M34 82 h28"/>',
    'klik': '<path d="M30 22 L30 74 L43 62 L52 82 L60 78 L51 58 L68 58 Z" fill="currentColor" stroke-width="4"/><path d="M62 18 l6-8 M72 28 l9-3 M50 14 l-1-9"/>',
    'game': '<path d="M22 34 h52 a14 14 0 0 1 14 14 v6 a14 14 0 0 1-24 10 l-6-6 h-20 l-6 6 a14 14 0 0 1-24-10 v-6 a14 14 0 0 1 14-14z"/><path d="M30 44 v12 M24 50 h12"/><circle cx="64" cy="46" r="3" fill="currentColor"/><circle cx="72" cy="54" r="3" fill="currentColor"/>',
    'mic': '<rect x="36" y="10" width="24" height="44" rx="12"/><path d="M24 44 a24 24 0 0 0 48 0 M48 68 v16 M36 86 h24"/>',
    'komik': '<path d="M14 18 h68 v44 h-34 l-16 16 v-16 h-18 z"/><path d="M28 34 h40 M28 46 h26"/>',
    'buku': '<path d="M48 26 C38 18 24 18 12 22 v54 c12-4 26-4 36 4 c10-8 24-8 36-4 v-54 c-12-4-26-4-36 4 z M48 26 v54"/>',
    'abc': '<rect x="12" y="40" width="30" height="30" rx="4"/><rect x="54" y="40" width="30" height="30" rx="4"/><rect x="33" y="10" width="30" height="30" rx="4"/>',
    'hati': '<path d="M48 80 C20 60 10 46 10 32 a18 18 0 0 1 38-6 a18 18 0 0 1 38 6 c0 14-10 28-38 48z"/>',
    'gear': '<circle cx="48" cy="48" r="14"/><path d="M48 10 v12 M48 74 v12 M10 48 h12 M74 48 h12 M21 21 l9 9 M66 66 l9 9 M75 21 l-9 9 M30 66 l-9 9"/>',
    'phone': '<rect x="30" y="8" width="36" height="80" rx="8"/><path d="M44 78 h8"/>',
    'tablet': '<rect x="14" y="10" width="68" height="78" rx="8"/><path d="M44 80 h8"/>',
    'laptop': '<rect x="18" y="18" width="60" height="44" rx="4"/><path d="M6 76 h84 l-6-10 h-72 z"/>',
    'pin': '<path d="M48 88 C30 64 20 50 20 36 a28 28 0 0 1 56 0 c0 14-10 28-28 52z"/><circle cx="48" cy="36" r="10"/>',
    'jam': '<circle cx="48" cy="48" r="36"/><path d="M48 26 v22 l14 10"/>',
    'kunci': '<rect x="22" y="44" width="52" height="40" rx="6"/><path d="M32 44 v-12 a16 16 0 0 1 32 0 v12"/>',
    'cek': '<path d="M20 50 l18 18 l38-40"/>',
    'orang': '<circle cx="48" cy="32" r="16"/><path d="M16 86 a32 32 0 0 1 64 0"/>',
    'kapal': '<path d="M86 12 L10 44 L40 54 L50 84 Z"/><path d="M40 54 L86 12"/>',
}
def icon(name, size=96, sw=6): return svg(IC[name], size, sw)

def words(text, cls='w'):
    return ' '.join(f'<span class="{cls}">{w}</span>' for w in text.split())

def title_html(idp):
    a = ''.join(f'<span class="ch">{c}</span>' for c in 'DELIMa')
    b = ''.join(f'<span class="ch g">{c}</span>' for c in 'FLiX')
    return (f'<div class="logo" id="{idp}"><div class="logo-main">{a}{b}</div>'
            f'<div class="logo-rgb r" aria-hidden="true">DELIMaFLiX</div><div class="logo-rgb c" aria-hidden="true">DELIMaFLiX</div>'
            f'<div class="sweep"></div></div>')

KAND = [('tv', 'Video DidikTV'), ('klik', 'Video Interaktif'), ('game', 'Permainan Digital'),
        ('mic', 'Podcast'), ('komik', 'Komik Digital'), ('buku', 'Buku Teks Digital')]
TILE_COL = ['#22d3ee', '#7c5cff', '#ff4fa3', '#ffd23f', '#34d399', '#60a5fa']

rng = np.random.default_rng(1448)
PARTS = [dict(x=float(rng.uniform(0, 1920)), y=float(rng.uniform(0, 1080 + 600)), r=float(rng.uniform(2, 5)),
              sp=float(rng.uniform(6, 16)), a=float(rng.uniform(0.25, 0.7))) for _ in range(46)]

def clip(name, inner, z=2):
    s0, d = S[name]
    return (f'<section id="sc-{name}" class="clip scene" data-start="{s0:.3f}" data-duration="{d:.3f}" '
            f'data-track-index="1" style="z-index:{z}">{inner}</section>')

# ------------------------------------------------------------------ babak
H = {}
H['hook'] = f'''
<div class="stack center" id="hookA">
  <div class="big w1"><span class="hw">Belajar</span></div>
  <div class="big w2"><span class="hw">macam tengok</span></div>
  <div class="big w3"><span class="hw grad">drama kegemaran?</span></div>
</div>
<div class="center col" id="hookB">
  <div class="kicker" id="kenal">KENALKAN</div>
  {title_html('logo1')}
  <div class="mask"><div class="sub" id="sub1">Platform Pembelajaran Digital KPM</div></div>
</div>'''
H['apa'] = f'''
<div class="left-block">
  <div class="mask"><div class="h1 ln">Platform</div></div>
  <div class="mask"><div class="h1 ln">pembelajaran digital</div></div>
  <div class="mask"><div class="h1 ln"><span class="hl" id="hlBaru"><span>TERBAHARU</span></span></div></div>
  <div class="chips">
    <div class="chip" id="chip1"><span class="dot"></span>Kementerian Pendidikan Malaysia</div>
    <div class="chip" id="chip2"><span class="dot"></span>di bawah DELIMa 3.0</div>
  </div>
</div>
<div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>'''
orbit = ''.join(f'<div class="orb-i" style="--a:{i * 60}deg;color:{TILE_COL[i]}"><div class="orb-in">{icon(k, 64, 6)}</div></div>'
                for i, (k, _) in enumerate(KAND))
H['hab'] = f'''
<div class="hub-wrap"><div class="orbit" id="orbit">{orbit}</div>
  <div class="hub" id="hub"><div class="hub-t">HAB<br>REPOSITORI<br><b>PINTAR</b></div></div>
</div>
<div class="hab-cap"><div class="mask"><div class="cap ln" id="habcap">Semua dalam <span class="yl">SATU</span> tempat</div></div></div>'''
tiles = ''.join(f'<div class="tile" id="tile{i}" style="--c:{TILE_COL[i]}"><div class="t-ic">{icon(k, 104, 6)}</div>'
                f'<div class="t-l">{l}</div></div>' for i, (k, l) in enumerate(KAND))
H['kand'] = f'''
<div class="top-h"><div class="mask"><div class="h2 ln">Apa ada dalam <span class="gt">DELIMaFLiX</span>?</div></div></div>
<div class="grid">{tiles}</div>'''
H['tahap'] = f'''
<div class="top-h t2"><div class="h1 c"><span class="sw">Berasaskan</span> <span class="sw hl2" id="kur"><span>KURIKULUM</span></span></div></div>
<div class="cards3">
  <div class="lvl" id="lv0" style="--c:#ffd23f"><div class="lv-ic">{icon('abc', 120)}</div><div class="lv-t">Prasekolah</div></div>
  <div class="lvl" id="lv1" style="--c:#ff4fa3"><div class="lv-ic">{icon('hati', 120)}</div><div class="lv-t">Pendidikan Khas</div></div>
  <div class="lvl" id="lv2" style="--c:#22d3ee"><div class="lv-ic">{icon('gear', 120)}</div><div class="lv-t">TVET</div></div>
</div>'''
rows = ''.join(f'<div class="pl-row" id="pr{i}"><div class="pl-ic" style="color:{TILE_COL[j]}">{icon(k, 44, 7)}</div>'
               f'<div class="pl-bars"><i style="width:{w1}%"></i><i style="width:{w2}%"></i></div><div class="pl-n">{i + 1}</div></div>'
               for i, (j, k, w1, w2) in enumerate([(0, 'tv', 80, 50), (3, 'mic', 65, 40), (2, 'game', 72, 46), (5, 'buku', 58, 36)]))
avs = ''.join(f'<div class="av" id="av{i}">{icon("orang", 54, 6)}<div class="av-ok">{icon("cek", 30, 12)}</div></div>' for i in range(4))
H['playlist'] = f'''
<div class="pl-left">
  <div class="mask"><div class="h1 ln">Guru cipta</div></div>
  <div class="mask"><div class="h1 ln"><span class="gt">PLAYLIST</span></div></div>
  <div class="tags"><div class="tag" id="tg1">ikut kelas</div><div class="tag" id="tg2">ikut topik</div></div>
  <div class="mask"><div class="sub2 ln" id="plkongsi">&amp; kongsi terus kepada murid</div></div>
</div>
<div class="pl-card" id="plcard">
  <div class="pl-head"><div class="pl-dot"></div><div><div class="pl-ttl">Playlist Saya</div><div class="pl-meta">Contoh paparan</div></div></div>
  {rows}
  <div class="pl-btn" id="plbtn">{icon('kapal', 34, 7)}<span>Kongsi kepada murid</span></div>
</div>
<div class="plane" id="plane">{icon('kapal', 64, 6)}</div>
<div class="avs">{avs}</div>'''
H['fitur'] = f'''
<div class="f-grid">
  <div class="fb" id="fb0" style="--bg:#ffd23f;--fg:#160c3a"><div class="fb-k">01</div><div class="fb-t">PERCUMA</div></div>
  <div class="fb" id="fb1" style="--bg:#ff4fa3;--fg:#fff"><div class="fb-k">02</div><div class="fb-t">TIADA <span class="strike">IKLAN<i id="strk"></i></span></div></div>
  <div class="fb" id="fb2" style="--bg:#22d3ee;--fg:#08122e"><div class="fb-k">03</div><div class="fb-t">DISAHKAN KPM</div><div class="stamp" id="stamp">{icon('cek', 70, 12)}</div></div>
  <div class="fb" id="fb3" style="--bg:#7c5cff;--fg:#fff"><div class="fb-k">04</div><div class="fb-t">1 LOG MASUK</div><div class="fb-s" id="fb3s">dengan DELIMa ID</div></div>
</div>'''
H['mana'] = f'''
<div class="m-words"><span class="mw" id="mw0">STRIM.</span><span class="mw" id="mw1">MAIN.</span><span class="mw" id="mw2">ULANGKAJI.</span></div>
<div class="devs"><div class="dev" id="dv0">{icon('phone', 150, 5)}</div><div class="dev" id="dv1">{icon('tablet', 190, 5)}</div><div class="dev" id="dv2">{icon('laptop', 230, 5)}</div></div>
<div class="m-low">
  <div class="mask"><div class="ml ln" id="ml0">{icon('pin', 54, 7)} Di mana-mana sahaja</div></div>
  <div class="mask"><div class="ml ln" id="ml1">{icon('jam', 54, 7)} Pada bila-bila masa</div></div>
</div>'''
url = [('delimaflix', 'cara', 2.73, 3.52), ('.moe', 'cara', 3.87, 4.61), ('.gov', 'cara', 4.97, 5.74), ('.my', 'cara', 6.12, 6.76)]
url_html = ''.join(f'<span class="uc" data-g="{gi}">{c}</span>' for gi, (seg, *_r) in enumerate(url) for c in seg)
H['cara'] = f'''
<div class="top-h t3"><div class="mask"><div class="h2 ln" id="caraH">Cara mula</div></div></div>
<div class="browser" id="browser">
  <div class="br-top"><i></i><i></i><i></i>
    <div class="addr">{icon('kunci', 30, 8)}<span class="url">{url_html}<span class="caret" id="caret"></span></span></div></div>
  <div class="br-body">
    <div class="mini-logo" id="minilogo">DELIMa<span class="gt">FLiX</span></div>
    <div class="login-btn" id="loginbtn">{icon('kunci', 40, 8)}<span>Log masuk dengan DELIMa ID</span></div>
  </div>
  <div class="cursor" id="cursor"><svg viewBox="0 0 40 52" width="44" height="58"><path d="M4 2 L4 42 L15 32 L23 50 L31 46 L23 29 L38 29 Z" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg></div>
  <div class="ripple" id="ripple"></div>
</div>
<div class="akaun" id="akaun"><div class="ak-ic">{icon('orang', 70, 7)}</div>
  <div><div class="ak-t">Tiada akaun?</div><div class="ak-s">Hubungi guru atau pentadbir ICT sekolah</div></div></div>'''
H['tutup'] = f'''
<div class="center col">
  <div class="burst" id="burst"></div>
  {title_html('logo2')}
  <div class="tag-line"><span class="tl" id="tl0">Ajar &amp; Belajar</span> <span class="tl yl" id="tl1">Di Mana-Mana Saja!</span></div>
  <div class="url-pill" id="urlpill">delimaflix.moe.gov.my</div>
</div>
<div class="endfade" id="endfade"></div>'''

parts_html = ''.join(f'<i class="pt" style="left:{p["x"]:.0f}px;top:{p["y"]:.0f}px;width:{2 * p["r"]:.1f}px;height:{2 * p["r"]:.1f}px;opacity:{p["a"]:.2f}"></i>' for p in PARTS)
wipe_times = [round(S[n][0], 3) for n in list(S)[1:]]

# ------------------------------------------------------------------ CSS
CSS = r'''
@font-face{font-family:P;font-weight:500;src:url(assets/fonts/Poppins-Medium.ttf)}
@font-face{font-family:P;font-weight:600;src:url(assets/fonts/Poppins-SemiBold.ttf)}
@font-face{font-family:P;font-weight:700;src:url(assets/fonts/Poppins-Bold.ttf)}
@font-face{font-family:P;font-weight:800;src:url(assets/fonts/Poppins-ExtraBold.ttf)}
@font-face{font-family:P;font-weight:800;font-style:italic;src:url(assets/fonts/Poppins-ExtraBoldItalic.ttf)}
@font-face{font-family:P;font-weight:900;font-style:italic;src:url(assets/fonts/Poppins-BlackItalic.ttf)}
:root{--bg:#060816;--ink:#fff;--muted:#b9bbe0;--vi:#7c5cff;--cy:#22d3ee;--pk:#ff4fa3;--yl:#ffd23f;
 --grad:linear-gradient(90deg,#22d3ee,#7c5cff 50%,#ff4fa3)}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1920px;height:1080px;overflow:hidden;background:var(--bg)}
#root{position:relative;width:1920px;height:1080px;overflow:hidden;font-family:P,sans-serif;color:var(--ink)}
.scene,.layer{position:absolute;inset:0;overflow:hidden}
.center{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.col{flex-direction:column}
.stack{flex-direction:column;gap:6px}
.mask{overflow:hidden;padding:0 10px 12px}
/* latar */
.orbb{position:absolute;border-radius:50%;filter:blur(90px);opacity:.55}
.o1{width:900px;height:900px;left:-200px;top:-300px;background:radial-gradient(circle,#5b3cff,transparent 65%)}
.o2{width:800px;height:800px;right:-250px;bottom:-300px;background:radial-gradient(circle,#ff2f8e,transparent 65%);opacity:.38}
.o3{width:700px;height:700px;left:700px;top:500px;background:radial-gradient(circle,#00c2e8,transparent 65%);opacity:.3}
.floor{position:absolute;left:-50%;width:200%;top:560px;height:900px;transform:perspective(700px) rotateX(62deg);transform-origin:50% 0;
 mask-image:linear-gradient(to bottom,transparent,#000 30%,#000 60%,transparent);-webkit-mask-image:linear-gradient(to bottom,transparent,#000 30%,#000 60%,transparent)}
.floor-in{position:absolute;inset:-160px 0 0 0;background-image:linear-gradient(rgba(124,92,255,.35) 2px,transparent 2px),linear-gradient(90deg,rgba(124,92,255,.35) 2px,transparent 2px);background-size:80px 80px}
.pt{position:absolute;border-radius:50%;background:#cfd2ff;box-shadow:0 0 10px #9aa0ff}
#grain{position:absolute;inset:0;background:url(assets/grain.png);opacity:.07;mix-blend-mode:overlay;pointer-events:none;z-index:50}
#vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.55));z-index:49}
/* teks */
.big{font-weight:900;font-style:italic;font-size:150px;line-height:1.02;letter-spacing:-.02em;text-align:center}
.hw{display:inline-block}
.grad,.gt{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.kicker{font-weight:700;font-size:40px;letter-spacing:.5em;color:var(--muted);margin-bottom:10px;padding-left:.5em}
.logo{position:relative;font-weight:900;font-style:italic;font-size:220px;letter-spacing:-.03em;line-height:1.05}
.logo-main{position:relative;z-index:2;filter:drop-shadow(0 0 30px rgba(124,92,255,.55))}
.ch{display:inline-block}
.ch.g{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.logo-rgb{position:absolute;inset:0;z-index:1;opacity:0;mix-blend-mode:screen}
.logo-rgb.r{color:#ff2a55}.logo-rgb.c{color:#00e5ff}
.sweep{position:absolute;top:-10%;bottom:-10%;width:180px;left:-300px;z-index:3;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);mix-blend-mode:overlay;transform:skewX(-20deg);opacity:0}
.sub{font-weight:600;font-size:46px;color:var(--muted);letter-spacing:.02em}
.h1{font-weight:800;font-size:120px;line-height:1.08;letter-spacing:-.02em}
.h1.c{text-align:center}
.h2{font-weight:800;font-size:84px;letter-spacing:-.01em}
.ln{display:inline-block}
.left-block{position:absolute;left:140px;top:190px}
.hl{position:relative;display:inline-block;color:#160c3a;padding:0 24px}
.hl::before{content:"";position:absolute;inset:8px 0 0 0;background:var(--yl);border-radius:14px;transform-origin:0 50%;transform:scaleX(var(--s,0))}
.hl span{position:relative}
.chips{display:flex;gap:24px;margin-top:40px}
.chip{display:flex;align-items:center;gap:16px;font-weight:600;font-size:36px;padding:16px 30px;border-radius:999px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.25)}
.dot{width:16px;height:16px;border-radius:50%;background:var(--cy);box-shadow:0 0 14px var(--cy)}
.ring{position:absolute;border-radius:50%;border:3px solid rgba(124,92,255,.5);right:-120px;top:140px}
.r1{width:700px;height:700px}.r2{width:540px;height:540px;right:-40px;top:220px;border-color:rgba(34,211,238,.45);border-style:dashed}.r3{width:380px;height:380px;right:40px;top:300px;border-color:rgba(255,79,163,.5)}
.hub-wrap{position:absolute;left:960px;top:470px;width:0;height:0}
.hub{position:absolute;left:-200px;top:-200px;width:400px;height:400px;border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;
 background:radial-gradient(circle at 35% 30%,#8f75ff,#3a1fb3 60%,#1a0c63);box-shadow:0 0 80px rgba(124,92,255,.8),inset 0 0 40px rgba(255,255,255,.25)}
.hub-t{font-weight:800;font-size:40px;line-height:1.15;letter-spacing:.04em}
.hub-t b{font-size:62px;color:var(--yl)}
.orbit{position:absolute;left:0;top:0}
.orb-i{position:absolute;left:0;top:0;transform:rotate(var(--a))}
.orb-in{position:absolute;left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(10,12,40,.85);border:3px solid currentColor;box-shadow:0 0 30px currentColor}
.hab-cap{position:absolute;left:0;right:0;top:860px;text-align:center}
.cap{font-weight:800;font-size:64px}
.yl{color:var(--yl)}
.top-h{position:absolute;left:0;right:0;top:70px;text-align:center}
.grid{position:absolute;left:180px;top:250px;display:grid;grid-template-columns:repeat(3,500px);grid-gap:40px 40px}
.tile{height:330px;border-radius:36px;background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.03));border:3px solid color-mix(in srgb,var(--c) 70%,transparent);
 display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;box-shadow:0 0 40px color-mix(in srgb,var(--c) 35%,transparent);transform-style:preserve-3d}
.t-ic{color:var(--c);filter:drop-shadow(0 0 16px var(--c))}
.t-l{font-weight:800;font-size:46px}
.t2{top:150px}
.sw{display:inline-block}
.hl2{position:relative;color:#08122e;padding:0 26px}
.hl2::before{content:"";position:absolute;inset:10px 0 0 0;background:var(--cy);border-radius:16px;transform-origin:0 50%;transform:scaleX(var(--s,0))}
.hl2 span{position:relative}
.cards3{position:absolute;left:160px;right:160px;top:420px;display:flex;gap:50px}
.lvl{flex:1;height:460px;border-radius:40px;background:linear-gradient(160deg,color-mix(in srgb,var(--c) 30%,#0b0d26),#0b0d26 70%);border:3px solid var(--c);
 display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;box-shadow:0 20px 60px rgba(0,0,0,.4),0 0 50px color-mix(in srgb,var(--c) 30%,transparent)}
.lv-ic{color:var(--c)}
.lv-t{font-weight:800;font-size:62px;text-align:center}
.pl-left{position:absolute;left:120px;top:230px;width:760px}
.tags{display:flex;gap:20px;margin:28px 0 30px 10px}
.tag{font-weight:700;font-size:38px;padding:12px 30px;border-radius:999px;background:var(--yl);color:#160c3a}
.tag:nth-child(2){background:var(--cy)}
.sub2{font-weight:700;font-size:52px;color:var(--muted)}
.pl-card{position:absolute;left:880px;top:150px;width:640px;padding:36px;border-radius:36px;background:#0e1133;border:2px solid rgba(255,255,255,.15);box-shadow:0 30px 80px rgba(0,0,0,.5),0 0 60px rgba(124,92,255,.35)}
.pl-head{display:flex;gap:20px;align-items:center;margin-bottom:26px}
.pl-dot{width:70px;height:70px;border-radius:20px;background:var(--grad)}
.pl-ttl{font-weight:800;font-size:40px}.pl-meta{font-weight:500;font-size:24px;color:var(--muted)}
.pl-row{display:flex;align-items:center;gap:22px;padding:18px 20px;margin-bottom:14px;border-radius:20px;background:rgba(255,255,255,.06)}
.pl-ic{width:70px;height:70px;border-radius:18px;background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center}
.pl-bars{flex:1}.pl-bars i{display:block;height:16px;border-radius:8px;background:rgba(255,255,255,.35);margin:8px 0}.pl-bars i+i{background:rgba(255,255,255,.16)}
.pl-n{font-weight:800;font-size:30px;color:var(--muted)}
.pl-btn{margin-top:20px;display:flex;align-items:center;justify-content:center;gap:16px;padding:22px;border-radius:20px;background:var(--grad);font-weight:800;font-size:36px}
.plane{position:absolute;left:1180px;top:880px;color:#fff;opacity:0}
.avs{position:absolute;left:1640px;top:200px;display:flex;flex-direction:column;gap:34px}
.av{position:relative;width:130px;height:130px;border-radius:50%;background:#1a1d46;border:4px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;color:#8b90c9}
.av-ok{position:absolute;right:-8px;bottom:-8px;width:52px;height:52px;border-radius:50%;background:#22c55e;color:#fff;display:flex;align-items:center;justify-content:center}
.f-grid{position:absolute;left:110px;top:110px;display:grid;grid-template-columns:830px 830px;grid-gap:40px}
.fb{position:relative;height:400px;border-radius:44px;background:var(--bg);color:var(--fg);padding:50px 56px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.fb-k{font-weight:800;font-size:44px;opacity:.55}
.fb-t{position:absolute;left:56px;bottom:56px;font-weight:900;font-style:italic;font-size:104px;line-height:1;letter-spacing:-.02em}
.fb-s{position:absolute;left:60px;bottom:30px;font-weight:700;font-size:38px;opacity:0}
#fb3 .fb-t{bottom:96px}
.strike{position:relative;display:inline-block}
.strike i{position:absolute;left:-6px;right:-6px;top:50%;height:16px;margin-top:-8px;background:#160c3a;border-radius:8px;transform-origin:0 50%;transform:scaleX(0)}
.stamp{position:absolute;right:50px;top:40px;width:150px;height:150px;border-radius:50%;border:10px solid #08122e;display:flex;align-items:center;justify-content:center;color:#08122e}
.m-words{position:absolute;left:0;right:0;top:150px;text-align:center;white-space:nowrap;font-weight:900;font-style:italic;font-size:118px;letter-spacing:-.02em}
.mw{display:inline-block;margin:0 18px}
#mw0{color:var(--cy)}#mw1{color:var(--yl)}#mw2{color:var(--pk)}
.devs{position:absolute;left:0;right:0;top:380px;display:flex;justify-content:center;align-items:flex-end;gap:90px;color:#cfd2ff}
.dev{filter:drop-shadow(0 0 20px rgba(124,92,255,.8))}
.m-low{position:absolute;left:0;right:0;top:700px;text-align:center}
.ml{display:inline-flex;align-items:center;gap:22px;font-weight:800;font-size:68px}
.ml svg{color:var(--yl)}
.t3{top:50px}
.browser{position:absolute;left:310px;top:200px;width:1300px;height:600px;border-radius:30px;background:#f4f5ff;color:#1b1446;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.6)}
.br-top{height:110px;background:#e3e5f7;display:flex;align-items:center;padding:0 34px;gap:14px}
.br-top>i{width:22px;height:22px;border-radius:50%;background:#ff5f57}.br-top>i:nth-child(2){background:#febc2e}.br-top>i:nth-child(3){background:#28c840}
.addr{margin-left:30px;flex:1;height:68px;border-radius:34px;background:#fff;display:flex;align-items:center;gap:18px;padding:0 30px;color:#22a35a;box-shadow:inset 0 0 0 2px #d4d6ee}
.url{font-weight:700;font-size:40px;color:#1b1446;display:flex;align-items:center}
.uc{display:inline-block;opacity:0}
.caret{display:inline-block;width:4px;height:44px;background:#7c5cff;margin-left:4px}
.br-body{position:absolute;top:110px;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:50px;
 background:radial-gradient(circle at 50% 0,#ece8ff,#f4f5ff 60%)}
.mini-logo{font-weight:900;font-style:italic;font-size:110px;color:#1b1446;letter-spacing:-.03em}
.login-btn{display:flex;align-items:center;gap:20px;padding:26px 46px;border-radius:22px;background:#5b3cff;color:#fff;font-weight:800;font-size:42px;box-shadow:0 14px 30px rgba(91,60,255,.4)}
.cursor{position:absolute;left:1000px;top:560px;z-index:5}
.ripple{position:absolute;left:830px;top:445px;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:6px solid #ffd23f;opacity:0;z-index:4}
.akaun{position:absolute;left:460px;top:840px;width:1000px;display:flex;align-items:center;gap:30px;padding:30px 44px;border-radius:30px;background:linear-gradient(90deg,#ffd23f,#ffb020);color:#160c3a;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.ak-t{font-weight:900;font-style:italic;font-size:54px;line-height:1}.ak-s{font-weight:700;font-size:36px;margin-top:6px}
.burst{position:absolute;width:1200px;height:1200px;border-radius:50%;background:radial-gradient(circle,rgba(124,92,255,.7),rgba(255,79,163,.25) 40%,transparent 68%);opacity:0}
.tag-line{margin-top:10px;font-weight:800;font-size:66px}
.tl{display:inline-block}
.url-pill{margin-top:40px;font-weight:700;font-size:40px;padding:16px 40px;border-radius:999px;border:3px solid rgba(255,255,255,.4);background:rgba(255,255,255,.08)}
.endfade{position:absolute;inset:0;background:#000;opacity:0;z-index:40}
.wipe{position:absolute;top:-20%;height:140%;width:140%;left:-160%;transform:skewX(-14deg);z-index:60}
.wa{background:linear-gradient(90deg,#7c5cff,#22d3ee)}.wb{background:#060816;width:120%}
'''

# ------------------------------------------------------------------ GSAP
J = []
def a(s): J.append(s)
f3 = lambda x: f'{x:.3f}'
# latar
a(f'tl.to(".o1",{{x:380,y:220,duration:{T/2:.2f},ease:"sine.inOut",repeat:1,yoyo:true}},0);')
a(f'tl.to(".o2",{{x:-420,y:-160,duration:{T/2:.2f},ease:"sine.inOut",repeat:1,yoyo:true}},0);')
a(f'tl.to(".o3",{{x:-500,y:-300,duration:{T/2:.2f},ease:"sine.inOut",repeat:1,yoyo:true}},0);')
a(f'tl.fromTo(".floor-in",{{y:-160}},{{y:{-160 + 80 * int(T * 0.9)},duration:{T:.2f},ease:"none"}},0);')
for i, p in enumerate(PARTS):
    a(f'tl.to("#pt{i}",{{y:{-p["sp"] * T:.0f},x:{20 * math.sin(i):.0f},duration:{T:.2f},ease:"none"}},0);')
# peralihan sapuan
for i, b in enumerate(wipe_times):
    a(f'tl.fromTo("#wa{i}",{{xPercent:0}},{{xPercent:250,duration:0.75,ease:"power3.inOut"}},{f3(b - 0.36)});')
    a(f'tl.fromTo("#wb{i}",{{xPercent:0}},{{xPercent:290,duration:0.75,ease:"power3.inOut"}},{f3(b - 0.30)});')
# helper efek
a('''function slam(sel,t,st){tl.fromTo(sel,{opacity:0,scale:1.8,filter:"blur(24px)"},{opacity:1,scale:1,filter:"blur(0px)",duration:.55,ease:"expo.out",stagger:st||0},t);}
function up(sel,t,st){tl.fromTo(sel,{yPercent:150,rotation:4},{yPercent:0,rotation:0,duration:.8,ease:"expo.out",stagger:st||0},t);}
function pop(sel,t,st){tl.fromTo(sel,{opacity:0,scale:.4},{opacity:1,scale:1,duration:.6,ease:"back.out(2.2)",stagger:st||0},t);}
function blurIn(sel,t,st){tl.fromTo(sel,{opacity:0,y:40,filter:"blur(14px)"},{opacity:1,y:0,filter:"blur(0px)",duration:.7,ease:"power3.out",stagger:st||0},t);}
function logo(id,t){
 tl.fromTo(id+" .ch",{opacity:0,yPercent:90,rotationX:-80,filter:"blur(16px)"},{opacity:1,yPercent:0,rotationX:0,filter:"blur(0px)",duration:.7,ease:"expo.out",stagger:.045},t);
 tl.fromTo(id+" .logo-rgb.r",{opacity:.9,x:-26},{opacity:0,x:0,duration:.5,ease:"steps(6)",immediateRender:false},t+.45);
 tl.fromTo(id+" .logo-rgb.c",{opacity:.9,x:26},{opacity:0,x:0,duration:.5,ease:"steps(6)",immediateRender:false},t+.45);
 tl.fromTo(id+" .sweep",{x:0,opacity:1},{x:1800,opacity:1,duration:1.1,ease:"power2.inOut",immediateRender:false},t+.8);tl.set(id+" .sweep",{opacity:0},t+1.95);
 tl.fromTo(id,{scale:1.06},{scale:1,duration:2.2,ease:"power2.out"},t);}''')
# 1 hook
h = VO['hook']
slam('#hookA .w1 .hw', h + 0.0) if False else None
a(f'slam("#hookA .w1 .hw",{f3(h)});slam("#hookA .w2 .hw",{f3(h + 1.0)});slam("#hookA .w3 .hw",{f3(h + 1.75)});')
a(f'tl.to("#hookA .hw",{{opacity:0,scale:1.4,filter:"blur(30px)",duration:.45,ease:"power2.in",stagger:.06}},{f3(h + 3.05)});')
a(f'tl.fromTo("#kenal",{{opacity:0,scaleX:1.5,filter:"blur(10px)"}},{{opacity:1,scaleX:1,filter:"blur(0px)",duration:.8,ease:"power3.out"}},{f3(h + 3.55)});')
a(f'logo("#logo1",{f3(h + 4.55)});up("#sub1",{f3(h + 5.4)});')
# 2 apa
p = VO['apa']
a(f'up("#sc-apa .ln",{f3(p + 0.05)},.32);')
a(f'tl.fromTo("#hlBaru",{{"--s":0}},{{"--s":1,duration:.5,ease:"power3.out"}},{f3(p + 1.2)});')
a(f'pop("#chip1",{f3(p + 2.3)});pop("#chip2",{f3(p + 4.6)});')
a(f'tl.fromTo(".r1",{{scale:.6,opacity:0}},{{scale:1,opacity:1,duration:1.2,ease:"expo.out"}},{f3(sc("apa") + .2)});tl.to(".r1",{{rotation:40,duration:{S["apa"][1]:.2f},ease:"none"}},{f3(sc("apa"))});')
a(f'tl.fromTo(".r2",{{scale:.6,opacity:0}},{{scale:1,opacity:1,duration:1.2,ease:"expo.out"}},{f3(sc("apa") + .35)});tl.to(".r2",{{rotation:-60,duration:{S["apa"][1]:.2f},ease:"none"}},{f3(sc("apa"))});')
a(f'tl.fromTo(".r3",{{scale:.6,opacity:0}},{{scale:1,opacity:1,duration:1.2,ease:"expo.out"}},{f3(sc("apa") + .5)});')
# 3 hab
b = VO['hab']
a(f'tl.fromTo("#hub",{{scale:0,rotation:-90}},{{scale:1,rotation:0,duration:.9,ease:"back.out(1.6)"}},{f3(b)});')
a(f'tl.fromTo("#hub",{{boxShadow:"0 0 80px rgba(124,92,255,.8)"}},{{boxShadow:"0 0 160px rgba(124,92,255,1)",duration:.8,repeat:{int(S["hab"][1] / 1.6)},yoyo:true,ease:"sine.inOut"}},{f3(b + 1)});')
for i in range(6):
    a(f'tl.fromTo("#sc-hab .orb-i:nth-child({i + 1}) .orb-in",{{x:0,y:-900,scale:.3,opacity:0}},{{x:0,y:-330,scale:1,opacity:1,duration:.9,ease:"expo.out"}},{f3(b + 2.3 + i * 0.32)});')
    a(f'tl.to("#sc-hab .orb-i:nth-child({i + 1}) .orb-in",{{rotation:{-80},duration:{S["hab"][1]:.2f},ease:"none"}},{f3(sc("hab"))});')
a(f'tl.to("#orbit",{{rotation:80,duration:{S["hab"][1]:.2f},ease:"none"}},{f3(sc("hab"))});')
a(f'up("#habcap",{f3(b + 5.2)});tl.fromTo("#habcap .yl",{{scale:1.8,opacity:0}},{{scale:1,opacity:1,duration:.5,ease:"expo.out"}},{f3(b + 5.55)});')
# 4 kandungan
a(f'up("#sc-kand .ln",{f3(sc("kand") + 0.05)});')
for i in range(6):
    k = VO[f'k{i}']
    a(f'tl.fromTo("#tile{i}",{{opacity:0,rotationY:-95,scale:.7,transformPerspective:1200}},{{opacity:1,rotationY:0,scale:1,duration:.7,ease:"back.out(1.6)"}},{f3(k - 0.05)});')
    a(f'tl.fromTo("#tile{i} .t-ic",{{scale:1.6}},{{scale:1,duration:.6,ease:"expo.out"}},{f3(k + 0.1)});')
# 5 tahap
q = VO['tahap']
a(f'slam("#sc-tahap .sw",{f3(q)},.45);tl.fromTo("#kur",{{"--s":0}},{{"--s":1,duration:.5,ease:"power3.out"}},{f3(q + 0.7)});')
a(f'tl.fromTo("#lv0",{{x:-700,opacity:0,rotation:-8}},{{x:0,opacity:1,rotation:0,duration:.8,ease:"expo.out"}},{f3(q + 2.15)});')
a(f'tl.fromTo("#lv1",{{y:500,opacity:0}},{{y:0,opacity:1,duration:.8,ease:"expo.out"}},{f3(q + 3.95)});')
a(f'tl.fromTo("#lv2",{{x:700,opacity:0,rotation:8}},{{x:0,opacity:1,rotation:0,duration:.8,ease:"expo.out"}},{f3(q + 5.3)});')
a(f'tl.fromTo("#sc-tahap .lv-ic",{{rotation:-20}},{{rotation:20,duration:1.4,ease:"sine.inOut",repeat:{int(S["tahap"][1] / 1.4)},yoyo:true}},{f3(sc("tahap"))});')
# 6 playlist
l = VO['playlist']
a(f'up("#sc-playlist .pl-left .h1",{f3(l)},.25);')
a(f'tl.fromTo("#plcard",{{x:200,opacity:0,rotationY:-25,transformPerspective:1400}},{{x:0,opacity:1,rotationY:0,duration:.9,ease:"expo.out"}},{f3(l + 0.2)});')
a(f'blurIn(".pl-row",{f3(l + 0.7)},.18);')
a(f'pop("#tg1",{f3(l + 1.7)});pop("#tg2",{f3(l + 2.3)});up("#plkongsi",{f3(l + 3.4)});')
a(f'tl.to("#plbtn",{{scale:.9,duration:.12,ease:"power2.in"}},{f3(l + 3.55)});tl.to("#plbtn",{{scale:1,duration:.35,ease:"back.out(3)"}},{f3(l + 3.67)});')
a(f'tl.fromTo("#plane",{{x:0,y:0,opacity:1,scale:.6,rotation:0}},{{x:470,y:-560,scale:1,rotation:-10,duration:.8,ease:"power2.in",immediateRender:false}},{f3(l + 3.7)});tl.to("#plane",{{opacity:0,duration:.15}},{f3(l + 4.45)});')
a(f'pop(".av",{f3(l + 0.5)},.12);')
a(f'tl.to(".av",{{borderColor:"#22c55e",color:"#ffffff",duration:.3,stagger:.15}},{f3(l + 4.4)});tl.fromTo(".av-ok",{{scale:0}},{{scale:1,duration:.4,ease:"back.out(3)",stagger:.15}},{f3(l + 4.4)});')
# 7 fitur
for i in range(4):
    k = VO[f'f{i}']
    a(f'tl.fromTo("#fb{i}",{{opacity:0,scale:.6,rotation:{(-6, 5, -4, 6)[i]}}},{{opacity:1,scale:1,rotation:0,duration:.55,ease:"back.out(1.8)"}},{f3(k - 0.12)});')
    a(f'tl.fromTo("#fb{i} .fb-t",{{xPercent:-30,opacity:0}},{{xPercent:0,opacity:1,duration:.5,ease:"expo.out"}},{f3(k)});')
a(f'tl.to("#strk",{{scaleX:1,duration:.35,ease:"power3.out"}},{f3(VO["f1"] + 0.6)});')
a(f'tl.fromTo("#stamp",{{scale:2.6,opacity:0,rotation:-40}},{{scale:1,opacity:1,rotation:-12,duration:.4,ease:"power4.in"}},{f3(VO["f2"] + 0.9)});')
a(f'blurIn("#fb3s",{f3(VO["f3"] + 2.0)});')
# 8 mana
m = VO['mana']
a(f'slam("#mw0",{f3(m)});slam("#mw1",{f3(m + 0.93)});slam("#mw2",{f3(m + 1.78)});')
a(f'pop(".dev",{f3(m + 0.3)},.25);tl.to(".dev",{{y:-18,duration:1.2,ease:"sine.inOut",repeat:{int(S["mana"][1] / 1.2)},yoyo:true,stagger:.2}},{f3(m + 1.2)});')
a(f'up("#ml0",{f3(m + 3.75)});up("#ml1",{f3(m + 5.45)});')
# 9 cara
c = VO['cara']
a(f'up("#caraH",{f3(c)});')
a(f'tl.fromTo("#browser",{{y:120,opacity:0,scale:.9}},{{y:0,opacity:1,scale:1,duration:.8,ease:"expo.out"}},{f3(c + 0.4)});')
nseg = {}
for gi, (seg, _k, s0, s1) in enumerate(url):
    n = len(seg)
    a(f'tl.fromTo("#sc-cara .uc[data-g=\\"{gi}\\"]",{{opacity:0}},{{opacity:1,duration:.01,stagger:{(s1 - s0) / n:.3f}}},{f3(c + s0)});')
a(f'tl.fromTo("#caret",{{opacity:1}},{{opacity:0,duration:.25,repeat:{int(S["cara"][1] / .5)},yoyo:true,ease:"steps(1)"}},{f3(sc("cara"))});')
a(f'pop("#minilogo",{f3(c + 6.9)});pop("#loginbtn",{f3(c + 7.2)});')
a(f'tl.fromTo("#cursor",{{x:300,y:120,opacity:0}},{{x:-200,y:-150,opacity:1,duration:.9,ease:"power3.inOut"}},{f3(c + 7.5)});')
a(f'tl.to("#loginbtn",{{scale:.93,duration:.1}},{f3(c + 8.45)});tl.to("#loginbtn",{{scale:1,duration:.3,ease:"back.out(3)"}},{f3(c + 8.55)});')
a(f'tl.fromTo("#ripple",{{scale:.3,opacity:1}},{{scale:2.2,opacity:0,duration:.6,ease:"power2.out",immediateRender:false}},{f3(c + 8.45)});')
k = VO['akaun']
a(f'tl.to("#browser",{{y:-60,scale:.92,duration:.6,ease:"power3.inOut"}},{f3(k - 0.2)});')
a(f'tl.fromTo("#akaun",{{y:220,opacity:0}},{{y:0,opacity:1,duration:.7,ease:"back.out(1.5)"}},{f3(k)});')
# 10 tutup
e = VO['tutup']
a(f'tl.fromTo("#burst",{{scale:.2,opacity:0}},{{scale:1.2,opacity:1,duration:1.2,ease:"expo.out"}},{f3(e - 0.3)});tl.to("#burst",{{opacity:.5,duration:1.5}},{f3(e + 1)});')
a(f'logo("#logo2",{f3(e - 0.25)});')
a(f'slam("#tl0",{f3(e + 2.1)});slam("#tl1",{f3(e + 3.6)});pop("#urlpill",{f3(e + 4.3)});')
a(f'tl.to("#endfade",{{opacity:1,duration:.9,ease:"power1.in"}},{f3(T - 0.9)});')

wipes = ''.join(f'<div class="wipe wa" id="wa{i}"></div><div class="wipe wb" id="wb{i}"></div>' for i in range(len(wipe_times)))
scenes = ''.join(clip(n, H[n]) for n in S)
html = f'''<!doctype html>
<html lang="ms" data-resolution="landscape">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=1920, height=1080"/>
<script src="assets/gsap.min.js"></script>
<style>{CSS}</style></head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{T:.3f}" data-width="1920" data-height="1080">
  <div id="bg" class="clip layer" data-start="0" data-duration="{T:.3f}" data-track-index="0" style="z-index:0">
    <div class="orbb o1"></div><div class="orbb o2"></div><div class="orbb o3"></div>
    <div class="floor"><div class="floor-in"></div></div>
    {''.join(s.replace('<i class="pt"', f'<i id="pt{i}" class="pt"', 1) for i, s in enumerate(parts_html.split('</i>')[:-1]) for s in [s + '</i>'])}
  </div>
  {scenes}
  <div id="fx" class="clip layer" data-start="0" data-duration="{T:.3f}" data-track-index="2" style="z-index:60">{wipes}<div id="vig"></div><div id="grain"></div></div>
  <audio id="mix" src="assets/campuran.wav" data-start="0" data-duration="{T:.3f}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
window.__timelines = window.__timelines || {{}};
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(J)}
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body></html>'''

os.makedirs(os.path.join(PROJ, 'assets', 'fonts'), exist_ok=True)
open(os.path.join(PROJ, 'index.html'), 'w').write(html)
json.dump(dict(T=T, scenes=S, vo=VO, wipes=wipe_times,
               pops=[VO[f'k{i}'] for i in range(6)] + [VO[f'f{i}'] for i in range(4)],
               clicks=[VO['playlist'] + 3.55, VO['cara'] + 8.45],
               impacts=[VO['hook'] + 4.55, VO['tutup'] - 0.25], stamp=VO['f2'] + 1.2,
               typing=[(VO['cara'] + s0, VO['cara'] + s1, len(seg)) for seg, _k, s0, s1 in url]),
          open(os.path.join(HERE, 'jadual.json'), 'w'), indent=1)
print('T =', T, 'babak:', {k: (round(a_, 2), round(b_, 2)) for k, (a_, b_) in S.items()})
