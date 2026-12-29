"""Suasana (kicauan burung di Kota A Famosa; perlahan di dalam kelas) dan kesan bunyi, semuanya disintesis. python 4_kesan.py KERJA -> suasana.wav, kesan.wav"""
import sys, json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
K = sys.argv[1]; SR = 48000; JD = json.load(open("src/jadual.json")); J = JD["klip"]; BB = JD["babak"]; D = int(np.ceil(JD["tamat"])); R = np.random.default_rng(8); n = SR*D; amb = np.zeros((n, 2)); fx = np.zeros((n, 2)); T = lambda d: np.arange(int(d*SR))/SR
def bp(x, a, b): return sosfilt(butter(2, [a, b], "band", fs=SR, output="sos"), x)
def lt(x, t, g=1., pan=0., bus=None):
    bus = fx if bus is None else bus; a = int(t*SR); x = x[:max(0, n-a)]; th = (pan+1)*np.pi/4; bus[a:a+len(x), 0] += x*g*np.cos(th)*1.2; bus[a:a+len(x), 1] += x*g*np.sin(th)*1.2
# --- suasana ---
w = R.normal(size=(n, 2)); t = np.arange(n)/SR
for c in (0, 1): amb[:, c] += bp(w[:, c], 180, 900)*(.030+.012*np.sin(t*.35+c)+.008*np.sin(t*.9+c*2)) + bp(w[:, c], 2500, 7000)*.006*(1+.6*np.sin(t*.5+c))
def cicip(f, d, naik, k): u = T(d); h = f*(1+naik*(u/d-.5)+k*np.sin(2*np.pi*28*u)); return np.sin(2*np.pi*np.cumsum(h)/SR)*np.sin(np.pi*u/d)**1.5
s = .3
while s < D-2:
    p = R.uniform(-.9, .9); f = R.uniform(2600, 4600); g = R.uniform(.018, .05); j = R.integers(0, 4)
    if j == 0: [lt(cicip(f*(1-.06*q), .09, -.25, 0), s+q*.13, g, p, amb) for q in range(R.integers(3, 6))]
    elif j == 1: lt(cicip(f, .42, .1, .05), s, g*.8, p, amb)
    elif j == 2: lt(cicip(f, .16, .35, 0), s, g, p, amb); lt(cicip(f*1.25, .22, -.3, 0), s+.2, g, p, amb)
    else: [lt(cicip(f*(1+.12*(q % 2)), .07, .15, 0), s+q*.095, g*.8, p, amb) for q in range(6)]
    s += R.exponential(1.15)+.35
# --- kesan ---
def loceng(f, d=1.2, g=1): u = T(d); return g*sum(a*np.sin(2*np.pi*f*m*u)*np.exp(-u*k) for m, a, k in ((1, 1, 4), (2.76, .4, 7), (5.4, .2, 11)))
def pop(f=420, d=.13): u = T(d); return np.sin(2*np.pi*np.cumsum(f*(1+1.4*u/d))/SR)*np.exp(-u*22)*np.minimum(1, u*400)
def desir(d=.5, a=500, b=5000): u = T(d); x = R.normal(size=len(u)); lo, hi = bp(x, a, a*3), bp(x, b*.4, b); k = u/d; return (lo*(1-k)+hi*k)*np.sin(np.pi*k)**2
def tapak(): u = T(.12); return bp(R.normal(size=len(u)), 120, 900)*np.exp(-u*48)
def kilau(k=9, a=1100): x = np.zeros(int(1.8*SR)); [np.add.at(x, np.arange(int(q*.06*SR), int(q*.06*SR)+int(.9*SR)), loceng(a*2**(m/12), .9, .3*(1-.05*q))) for q, m in enumerate([0, 4, 7, 12, 16, 19, 24, 28, 31][:k])]; return x
def tepuk(): u = T(.14); return bp(R.normal(size=len(u)), 700, 4500)*np.exp(-u*42)
def boing(): u = T(.32); return np.sin(2*np.pi*np.cumsum(260+240*np.exp(-u*7)*np.cos(2*np.pi*11*u))/SR)*np.exp(-u*9)
def kt(i, w): return next(k[1] for k in J[i]["kata"] if k[0].lower().startswith(w))
def klik(f=2100, d=.05): u = T(d); return (np.sin(2*np.pi*f*u)+.5*np.sin(2*np.pi*f*1.5*u))*np.exp(-u*90)
def tup(): u = T(.16); return (bp(R.normal(size=len(u)), 90, 700)*1.4+.5*np.sin(2*np.pi*150*u))*np.exp(-u*34)            # barang diletak
def gores(d): u = T(d); x = bp(R.normal(size=len(u)), 1800, 6500)*.8+bp(R.normal(size=len(u)), 300, 900)*.35; return x*(.55+.45*np.abs(np.sin(2*np.pi*3.4*u+R.uniform(0, 3))))*np.minimum(1, np.minimum(u, d-u)*25)    # pensel di atas kertas
def salah(): u = T(.55); return (np.sin(2*np.pi*np.cumsum(330-110*(u > .22))/SR)+.4*np.sin(2*np.pi*2*np.cumsum(330-110*(u > .22))/SR))*np.exp(-((u % .22)*7))*.6
def tahniah(a, g=.26): [lt(loceng(f, .9, .8), a+q*.09, g, (q-1.5)*.25) for q, f in enumerate((1047, 1319, 1568, 2093))]; lt(kilau(9, 1319), a+.3, .16)
def tepukan(a, d, g=.15):
    for x in np.arange(a, a+d, .07): lt(tepuk(), x+R.normal(0, .02), g*R.uniform(.5, 1)*min(1, (x-a)*3, (a+d-x)*1.5), R.uniform(-.8, .8))
for q, (n0, a) in enumerate(BB.items()):   # desir setiap pertukaran babak utama
    if n0 in ("cerita", "kenal", "kecil", "besar", "demo", "main", "cuba", "tutup"): lt(desir(.7, 500, 7000), a-.15, .26)
k = lambda i: J[i]["mula"]
# 1-2: tajuk, tapak kaki, pilih butang
lt(pop(400), .8, .28); lt(pop(460), k("n2")-.2, .32); lt(pop(560), k("n2")+1.8, .32); lt(pop(420), k("n3"), .3); lt(desir(.6, 900, 8000), k("n3")+1.1, .28); lt(kilau(9), k("n3")+1.35, .24); [lt(pop(520+i*50, .09), k("n3")+1.5+i*.05, .12, (i-7)*.1) for i in range(14)]
[lt(tapak(), a, .20, -.3+.1*(q % 2)) for q, a in enumerate(np.arange(BB["cerita"]+.15, BB["cerita"]+3.6, .36))]
for d in ("d0", "d1", "d2", "d3"): lt(pop(520), k(d)-.15, .26)
lt(kilau(6, 1319), k("d1")+.1, .12); lt(tup(), BB["c_pilih"]+.62, .3); lt(kilau(9, 1175), BB["c_pilih"]+1.25, .2)
# 3
lt(boing(), BB["kenal"]+.3, .16); [lt(gores(.7), BB["kenal"]+1.2+q*.9, .10, -.3) for q in range(6)]; [lt(gores(.8), BB["kenal2"]+.6+q*.9, .10, -.3) for q in range(3)]
for q, w in enumerate(("ai", "bi", "yu")): lt(loceng([1047, 1319, 1568][q], .8, .5), kt("c3", w), .18, -.3+.3*q)
I0, ID = JD["ibu"]; lt(gores(ID*.8), I0, .15); [lt(loceng(f, 1.1, .7), I0+ID*.8+q*.15, .2) for q, f in enumerate((1319, 1568, 2093))]; lt(kilau(9), I0+ID*.8+.3, .16)
lt(pop(400), BB["kenal3"]+.15, .32); [lt(pop(480+q*45, .1), BB["kenal3"]+.5+q*.08, .16, (q-4)*.15) for q in range(8)]; lt(boing(), BB["kenal3"]+1.9, .14)
# 4-5: setiap huruf = goresan pensel, loceng siap, butang masuk dulang (nada menaik mengikut baris)
SK = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
for jn in ("abcdefghijklmnopqrstuvwxyz", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"):
    for i, c in enumerate(jn):
        a, s, e, z = JD["huruf"][c]; q = i-(0 if i < 10 else 10 if i < 19 else 19); lt(gores(e-s), s, .15, -.25); lt(klik(1800, .04), a+.05, .10); lt(loceng(784*2**(SK[q]/12), .8, .7), e+.02, .17, -.2); lt(desir(.35, 900, 7000), e+.08, .10, .2); lt(tup(), e+.48, .24, -.5+q*.1)
for a in (BB["kecil_semua"], BB["besar_semua"]): tahniah(a+.5); tepukan(a+.7, 4.4); lt(desir(1.0, 700, 9000), a+.65, .22)
for a in ("kecil_k1", "kecil_k2", "besar_b1", "besar_b2"): lt(kilau(7, 1175), BB[a]+.1, .16); lt(boing(), BB[a]+.35, .10, .4)
for a in ("kecil", "besar"): lt(pop(400), BB[a]+.2, .3); lt(pop(560), BB[a]+1.0, .22); lt(pop(660), BB[a]+1.9, .22)
# 6
lt(pop(400), BB["demo"]+.3, .3); lt(loceng(880, 1, .6), kt("e2", "merah")-.4, .16); lt(loceng(1175, 1, .6), kt("e2", "biru")-.4, .16)
for c, a, s, e in JD["demo"]: lt(pop(480), a+.3, .24); lt(gores(e-s), s, .24); lt(loceng(1568, 1.1, .8), e+.08, .2); lt(kilau(6, 1319), e+.15, .14)
# 7
lt(pop(400), BB["main"]+.35, .32); lt(kilau(9), BB["main"]+.5, .2); [lt(pop(480+q*45, .1), BB["main"]+.6+q*.08, .15, (q-4)*.15) for q in range(8)]
for q in JD["kuiz"]:
    lt(pop(420), q["mula"]+.02, .26); [lt(pop(500+60*i), q["mula"]+.5+i*.18, .24, -.1+.3*i) for i in range(3)]; a, z = q["kira"]; [lt(klik(1500 if z-x > 1.7 else 2100), x, .22) for x in np.arange(a, z-.1, 1)]
    if "salah" in q: lt(pop(420), q["salah"]-.45, .22); lt(salah(), q["salah"], .22)
    tahniah(q["betul"]+.02, .3); tepukan(q["betul"]+.3, 2.6, .13)
# 8
lt(pop(400), BB["cuba"]+.35, .32); [lt(pop(480+q*35, .1), BB["cuba"]+.6+q*.07, .14, (q-5)*.12) for q in range(10)]
for l in JD["latihan"]:
    for h, s, e in l["contoh"]: lt(gores(e-s), s, .15, -.2)
    a, z = l["masa"]; lt(loceng(1047, 1.2, .8), a, .24); [lt(klik(1300, .04), x, .09) for x in np.arange(a+1, z-3.5, 1)]; [lt(klik(1900, .06), z-x, .22) for x in (3, 2, 1)]; tahniah(z+.02, .24)
# 9
tepukan(BB["tutup"]+.2, 4.0, .16); b = BB["tutup2"]; lt(pop(400), b+.1, .32); lt(desir(.7, 900, 8000), b+.1, .28); tahniah(b+.3, .28); [lt(pop(500+q*90), b+1.5+q*.3, .3) for q in range(3)]; lt(pop(440), b+2.6, .26); tepukan(b+.4, 4.6, .15); lt(kilau(9, 1319), b+2.7, .18)
f = np.ones(n); f[:SR] *= np.linspace(0, 1, SR); f[-2*SR:] *= np.linspace(1, 0, 2*SR); L = lambda a, b, d=.6: np.clip((t-a)/d, 0, 1)*np.clip((b-t)/d, 0, 1); luar = np.maximum(L(-1, BB["kenal"]+.3), L(BB["tutup"], D+2)); amb *= (.10+.90*luar)[:, None]
sf.write(f"{K}/suasana.wav", amb*f[:, None], SR); sf.write(f"{K}/kesan.wav", fx, SR); print("puncak", abs(amb).max(), abs(fx).max())
