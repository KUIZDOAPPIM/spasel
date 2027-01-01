"""Organ dan badan lut sinar untuk babak Homeostasis: medan jarak (SDF) -> marching cubes. python -I organ.py <makehuman/data> <keluar>
Hasil organ.json/.bin: kedudukan dalam meter, ikut badan rujukan (tinggi ~1.72 m)."""
import sys, os, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.argv = [sys.argv[0], sys.argv[1], sys.argv[2], "-"]
import orang as O
from skimage.measure import marching_cubes as MC
OUT = sys.argv[2]; rng = np.random.default_rng(4)
def smin(a, b, k): h = np.clip(.5+.5*(b-a)/k, 0, 1); return b*(1-h)+a*h-k*h*(1-h)
def elip(P, c, r, R=None):
    q = P-np.array(c); q = q@R if R is not None else q; k0 = np.linalg.norm(q/np.array(r), axis=-1); k1 = np.linalg.norm(q/np.array(r)**2, axis=-1); return k0*(k0-1)/np.maximum(k1, 1e-9)
def tiub(P, pts, r):
    d = np.full(P.shape[:-1], 9.); r = np.broadcast_to(r, len(pts))
    for i in range(len(pts)-1): a, b = np.array(pts[i], float), np.array(pts[i+1], float); u = b-a; t = np.clip(((P-a)@u)/(u@u), 0, 1); d = np.minimum(d, np.linalg.norm(P-a-t[..., None]*u, axis=-1)-(r[i]*(1-t)+r[i+1]*t))
    return d
def rot(ax, d): return O.putar(ax, d)
def hingar(P, f, s=0): q = P*f+s; return (np.sin(q[..., 0]+1.3*np.sin(q[..., 1]*.9))*np.sin(q[..., 1]+1.1*np.sin(q[..., 2]*1.1))*np.sin(q[..., 2]+.9*np.sin(q[..., 0])))
B = []; buf = bytearray()
def tulis(a):
    while len(buf) % 4: buf.append(0)
    o = len(buf); buf.extend(a.tobytes()); return [o, int(a.size)]
def simpan(n, p, t, nr): B.append(dict(nama=n, p=tulis(p.astype(np.float32)), n=tulis(nr.astype(np.float32)), i=tulis(t.astype(np.uint32)))); print(n, len(p), len(t))
def mc(n, f, lo, hi, h):
    ax = [np.arange(a, b+h, h) for a, b in zip(lo, hi)]; P = np.stack(np.meshgrid(*ax, indexing="ij"), -1); v, t, _, _ = MC(f(P), 0, spacing=(h,)*3); v += np.array(lo); nr = O.normal(v, t)
    if (nr*(v-v.mean(0))).sum() < 0: t = t[:, ::-1]; nr = -nr
    simpan(n, v, t, nr)
# --- badan: pembantu ketat (permukaan licin) + kepala + tangan + kaki
v = O.bentuk(jantina=.75, umur=30, etnik=O.MEL, otot=.55, berat=.45, tinggi=.52); v[:, 1] -= v[:13380, 1].min(); W = O.WM; sd = lambda n: O.sendi(v, n+"____head")*.1
f, _ = (O.F0[O.GR == O.gid("helper-tights")], 0); f2 = O.F0[O.GR == O.gid("body")]; hj = W[:, [O.IB[x] for x in ["head", "neck03", "neck02"]]+[O.IB[x+"."+e] for x in ["wrist", "foot"]+O.JARI for e in "LR"]].sum(1) > .5; f2 = f2[hj[f2].all(1)]; F = np.concatenate([f, f2]); u, i = np.unique(F, return_inverse=True); t = O.segi3(i.reshape(-1, 4)); Sb = O.adegan(v[u], t); cn = v[u][t].mean(1); nampak = np.zeros(len(t), bool); rg = np.random.default_rng(1).normal(size=(70, 3)); rg /= np.linalg.norm(rg, axis=1, keepdims=True); kpl = cn[:, 1] > v[O.sm_dagu][1]-.1  # buang rongga mulut/mata (tidak kelihatan dari luar)
for d_ in rg: nampak |= O.sinar(Sb, cn+d_*.004, np.broadcast_to(d_, cn.shape), 99) > 90
t = t[nampak | ~kpl]; simpan("badan", v[u]*.1, t, O.normal(v[u], t))
dada = sd("spine01"); leher = sd("neck01"); kep = sd("head"); ping = sd("upperleg01.L"); cy = dada[1]; cz = dada[2]; J = np.array([.012, cy+.005, cz+.055]); print("dada", dada, "leher", leher, "kepala", kep, "pinggul", ping)
# --- jantung
Rj = rot("Z", -38)@rot("Y", 18)
def jantung(P):
    P = P-J; q = P+.0015*hingar(P, 90)[..., None]; lv = elip(q, (.018, -.022, .008), (.030, .047, .030), rot("Z", 32)); rv = elip(q, (-.008, -.016, .020), (.030, .040, .024), rot("Z", 30)); la = elip(q, (.016, .026, -.016), (.027, .020, .020)); ra = elip(q, (-.030, .016, .000), (.021, .027, .021)); d = smin(smin(lv, rv, .012), smin(la, ra, .010), .012); al = np.abs(elip(q, (.006, -.018, .014), (.0005, .05, .05), rot("Z", 30)@rot("Y", 30))); return d+.0016*np.exp(-(al/.003)**2)
mc("jantung", jantung, J-np.array([.075, .09, .06]), J+np.array([.075, .07, .065]), .0016)
ao = [(-.002, .018, .006), (-.008, .048, .006), (-.002, .072, -.002), (.018, .078, -.016), (.030, .062, -.030), (.030, .02, -.040), (.018, -.12, -.040), (.006, -.25, -.030)]; mc("aorta", lambda P: smin(tiub(P-J, ao, [.013, .0125, .0125, .012, .0115, .0105, .0095, .009]), np.minimum(tiub(P-J, [(-.006, .072, 0), (-.022, .115, -.004)], .0055), np.minimum(tiub(P-J, [(.006, .078, -.008), (.014, .12, -.008)], .005), tiub(P-J, [(.018, .078, -.014), (.040, .108, -.018)], .005))), .006), J+np.array([-.05, -.26, -.07]), J+np.array([.06, .13, .03]), .0017)
pt = lambda P: np.minimum(tiub(P-J, [(.008, .012, .024), (.014, .040, .018), (.014, .052, .002)], .0115), np.minimum(tiub(P-J, [(.014, .050, .004), (.055, .048, -.014)], [.009, .006]), tiub(P-J, [(.014, .050, .004), (-.050, .046, -.014)], [.009, .006]))); vk = lambda P: tiub(P-J, [(-.032, .010, -.002), (-.030, .05, 0), (-.028, .10, -.002)], .0095); mc("pulmonari", lambda P: np.minimum(pt(P), np.minimum(vk(P), tiub(P-J, [(-.028, .0, -.004), (-.022, -.06, -.02), (-.014, -.24, -.026)], .010))), J+np.array([-.065, -.25, -.06]), J+np.array([.07, .11, .045]), .0017)
# --- paru-paru
def paru(e):
    def f(P):
        q = P-np.array([e*.072, cy+.012, cz-.002]); q = q*np.array([e, 1, 1]); w = np.clip((q[..., 1]+.13)/.26, 0, 1); d = elip(q, (0, 0, 0), (.060, .130, .078)); d = np.maximum(d, -(q[..., 1]+.098-.42*(.03-np.abs(q[..., 0]-.0))*.5-.25*np.clip(q[..., 2], -.05, .07))); d = np.maximum(d, -elip(P, tuple(J+np.array([.006, -.012, .012])), (.058, .068, .060))*.9); cel = np.abs(q[..., 1]*.8+q[..., 2]*.62+.005); d = d+.0035*np.exp(-(cel/.0035)**2); 
        if e < 0: d = d+.003*np.exp(-((np.abs(q[..., 1]-.02)+.05*(q[..., 2] < .0))/.0035)**2)
        return d+.0012*hingar(P, 130)+.0006*hingar(P, 300, 2)
    return f
for e, n in ((1, "paru_L"), (-1, "paru_R")): c = np.array([e*.072, cy+.012, cz]); mc(n, paru(e), c-np.array([.075, .15, .095]), c+np.array([.075, .15, .095]), .0024)
# trakea dan bronkus
T0 = np.array([0, leher[1]+.05, leher[2]+.045]); K = np.array([0, cy+.065, cz-.005]); C = [(tuple(T0), tuple(K))]; br = []
def cabang(a, d, L, r, k, e):
    b = a+d*L; br.append((a, b, r, r*.8))
    if k: 
        for s in (-1, 1): ax = rng.normal(size=3); ax -= ax@d*d; ax /= np.linalg.norm(ax); q = d*.80+ax*.60*s; cabang(b, q/np.linalg.norm(q), L*.74, r*.72, k-1, e)
for e in (1, -1): cabang(K, np.array([e*.80, -.58, -.05])/1.0, .048, .0062, 4, e)
def bron(P): 
    d = tiub(P, [T0, K], .0085)+.0010*np.cos(P[..., 1]*900)
    for a, b, r0, r1 in br: d = np.minimum(d, tiub(P, [a, b], [r0, r1]))
    return d
mc("bronkus", bron, (-.14, cy-.10, cz-.07), (.14, T0[1]+.005, cz+.07), .0017)
# --- otak
BO = kep+np.array([0, .115, .012])
def otak(P):
    q = P-BO; d = smin(elip(q, (0, .005, 0), (.060, .050, .074)), elip(q, (0, -.030, -.042), (.040, .022, .026)), .006); g = np.sin(P[..., 0]*150+5*np.sin(P[..., 1]*70+2)+4*np.sin(P[..., 2]*80))+np.sin(P[..., 2]*140+5*np.sin(P[..., 0]*75)+4*np.sin(P[..., 1]*90)); d = d+.0024*np.clip(1-np.abs(g)*1.25, 0, 1); d = d+.006*np.exp(-(q[..., 0]/.0022)**2)*(q[..., 1] > -.02); return smin(d, tiub(P, [BO+np.array([0, -.02, -.01]), BO+np.array([0, -.085, -.022])], [.014, .009]), .006)
mc("otak", otak, BO-np.array([.068, .09, .082]), BO+np.array([.068, .062, .082]), .0016)
# --- hati, ginjal, usus (latar)
mc("hati", lambda P: np.maximum(smin(elip(P, (-.055, cy-.125, cz+.025), (.085, .050, .062), rot("Z", -12)), elip(P, (.04, cy-.118, cz+.035), (.055, .026, .038), rot("Z", 8)), .02), -(P[..., 1]-(cy-.175)-.35*(P[..., 0]+.14)*0)), (-.16, cy-.19, cz-.05), (.11, cy-.05, cz+.10), .0026)
mc("ginjal", lambda P: np.minimum(*[np.maximum(elip(P, (e*.055, cy-.20, cz-.035), (.026, .052, .020), rot("Z", e*10)), -elip(P, (e*.028, cy-.20, cz-.030), (.016, .016, .03))) for e in (1, -1)]), (-.10, cy-.27, cz-.07), (.10, cy-.13, cz+.01), .0022)
# --- salur utama ke anggota (titik untuk TubeGeometry di JS)
g = lambda n: sd(n).tolist(); pt = dict(J=J.tolist(), otak=BO.tolist(), dada=dada.tolist(), leher=leher.tolist(), kepala=kep.tolist(), **{n.replace(".", "_"): g(n) for n in [x+"."+e for e in "LR" for x in ("upperarm01", "lowerarm01", "wrist", "finger3-2", "upperleg01", "lowerleg01", "foot")]})
open(f"{OUT}/organ.bin", "wb").write(buf); json.dump(dict(bahagian=B, titik=pt), open(f"{OUT}/organ.json", "w")); print("KB", len(buf)//1024)
