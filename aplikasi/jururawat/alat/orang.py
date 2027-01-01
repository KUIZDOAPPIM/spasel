"""Watak dewasa 3D daripada aset grafik MakeHuman (jejaring asas, sasaran, kulit, pakaian: CC0).
python -I orang.py <makehuman/data> <keluar> [nama,...]   ->  <keluar>/<nama>.bin + <nama>.json + tekstur .jpg/.png
Semua ditulis semula di sini: gabungan sasaran, pemadanan pakaian, rangka, morf muka (daripada unit pose) dan kain (tudung, topi bedah, pelitup, gaun)."""
import numpy as np, json, sys, os, zipfile, io, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
M, OUT = sys.argv[1:3]; PILIH = sys.argv[3].split(",") if len(sys.argv) > 3 else None; os.makedirs(OUT, exist_ok=True)
B = np.load(M+"/3dobjs/base.npz"); C0 = B["coord"].astype(np.float64); UV0 = B["texco"]; F0 = B["fvert"].astype(int); FU0 = B["fuvs"].astype(int); GR = B["group"]
s = B["fgstr"].tobytes().decode(); q = list(B["fgidx"])+[len(s)]; GN = [s[q[k]:q[k+1]] for k in range(len(q)-1)]; gid = lambda n: GN.index(n)
Z = zipfile.ZipFile(M+"/targets.npz"); ZN = set(Z.namelist()); _c = {}
def sasar(n):
    if n not in _c:
        k = "targets/"+n
        if k+".index.npy" not in ZN: _c[n] = None
        else: _c[n] = (np.load(io.BytesIO(Z.read(k+".index.npy"))).astype(int), np.load(io.BytesIO(Z.read(k+".vector.npy"))).astype(np.float64)*1e-3)
    return _c[n]
RIG = json.load(open(M+"/rigs/default.mhskel")); WT = json.load(open(M+"/rigs/default_weights.mhw"))["weights"]; JT = RIG["joints"]; BN = RIG["bones"]
SKALA = .1   # desimeter -> meter

def bentuk(jantina, umur, etnik, otot=.5, berat=.5, tinggi=.5, ideal=.6, lain={}):
    v = C0.copy(); S = {"male": jantina, "female": 1-jantina}
    A = {"young": 1-max(0, (umur-25)/65), "old": max(0, (umur-25)/65)} if umur >= 25 else {"young": 1}
    tri = lambda x, a, b, c: {a: max(0, 1-2*x), b: 1-abs(2*x-1), c: max(0, 2*x-1)}
    Mu = tri(otot, "minmuscle", "averagemuscle", "maxmuscle"); We = tri(berat, "minweight", "averageweight", "maxweight"); H = {"minheight": max(0, 1-2*tinggi), "maxheight": max(0, 2*tinggi-1)}; P = {"uncommonproportions": max(0, 1-2*ideal), "idealproportions": max(0, 2*ideal-1)}
    def tambah(n, w):
        if w <= 1e-4: return
        x = sasar(n)
        if x is None: kurang.add(n); return
        v[x[0]] += x[1]*w
    kurang = set()
    for g, a in S.items():
        for y, b in A.items():
            for e, c in etnik.items(): tambah(f"macrodetails/{e}-{g}-{y}", a*b*c)
            for m, d in Mu.items():
                for w, f in We.items():
                    k = a*b*d*f; tambah(f"macrodetails/universal-{g}-{y}-{m}-{w}", k)
                    for h, x in H.items(): tambah(f"macrodetails/height/{g}-{y}-{m}-{w}-{h}", k*x)
                    for p, x in P.items(): tambah(f"macrodetails/proportions/{g}-{y}-{m}-{w}-{p}", k*x)
    for n, w in lain.items():
        for m in ([n.replace("*", "l"), n.replace("*", "r")] if "*" in n else [n]): tambah(m, w)
    if kurang: print("  tiada sasaran:", sorted(kurang)[:6], len(kurang))
    return v
# ---------- padan pakaian ----------
def rapi(f, v):
    o = None; V = []; sc = [1, 1, 1]; rad = []; hapus = set(); m = ""
    for L in open(f, encoding="utf8", errors="ignore"):
        L = L.split("#")[0].strip()
        if not L: continue
        w = L.split()
        if w[0] == "obj_file": o = w[1]
        elif w[0] in ("x_scale", "y_scale", "z_scale"): i = "xyz".index(w[0][0]); sc[i] = abs(v[int(w[1]), i]-v[int(w[2]), i])/float(w[3])
        elif w[0] == "verts": m = "v"
        elif w[0] == "delete_verts": m = "d"
        elif m == "v" and len(w) in (1, 9) and re.match(r"^-?\d", w[0]): V.append([float(x) for x in w] if len(w) == 9 else [float(w[0])]*3+[1, 0, 0, 0, 0, 0])
        elif m == "d" and re.match(r"^[\d\s-]+$", L):
            t = L.replace("-", " - ").split(); i = 0
            while i < len(t):
                if i+2 < len(t) and t[i+1] == "-": hapus.update(range(int(t[i]), int(t[i+2])+1)); i += 3
                else: hapus.add(int(t[i])); i += 1
    V = np.array(V); I = V[:, :3].astype(int); W = V[:, 3:6]; D = V[:, 6:]*np.array(sc); z = np.load(f.rsplit("/", 1)[0]+"/"+o.replace(".obj", ".npz"))
    p = (v[I]*W[:, :, None]).sum(1)+D; return dict(p=p, I=I, W=W, f=z["fvert"].astype(int), fu=z["fuvs"].astype(int), uv=z["texco"], hapus=hapus)
# ---------- rangka ringkas (semua tulang berpaksi dunia pada pose rehat) ----------
JARI = [f"finger{i}-{j}" for i in range(1, 6) for j in (1, 2, 3)]
SIMPAN = ["root", "spine05", "spine04", "spine03", "spine02", "spine01", "neck01", "neck02", "neck03", "head"]+[f"{b}.{s}" for s in "LR" for b in ["clavicle", "shoulder01", "upperarm01", "upperarm02", "lowerarm01", "lowerarm02", "wrist", "upperleg01", "upperleg02", "lowerleg01", "lowerleg02", "foot", "eye"]+JARI]
def induk(n, S=set(SIMPAN)):
    while n not in S: n = BN[n]["parent"]
    return n
IB = {n: i for i, n in enumerate(SIMPAN)}; PAR = [-1 if n == "root" else IB[induk(BN[n]["parent"])] for n in SIMPAN]
nV = len(C0); WM = np.zeros((nV, len(SIMPAN)))
for b, L in WT.items():
    a = np.array(L); 
    if len(a): WM[a[:, 0].astype(int), IB[induk(b)]] += a[:, 1]
WM[WM.sum(1) == 0, IB["root"]] = 1; WM /= WM.sum(1, keepdims=True)
sendi = lambda v, n: v[JT[n]].mean(0)
def empat(w):
    i = np.argsort(-w, 1)[:, :4]; x = np.take_along_axis(w, i, 1); x /= x.sum(1, keepdims=True); return i.astype(np.uint8), x.astype(np.float32)
# ---------- unit pose muka -> morf ----------
def bvh():
    T = open(M+"/poseunits/face-poseunits.bvh").read().split("\n"); N = []; st = []; i = 0; akhir = False
    while not T[i].startswith("MOTION"):
        w = T[i].split()
        if not w: pass
        elif w[0] in ("ROOT", "JOINT"): N.append([w[1], st[-1] if st else None, 0, 0]); nx = w[1]
        elif w[0] == "End": nx = None
        elif w[0] == "{": st.append(nx)
        elif w[0] == "}": st.pop()
        elif w[0] == "CHANNELS": N[-1][2] = int(w[1]); N[-1][3] = [x[0] for x in w[2:] if "rot" in x]
        i += 1
    R = [np.array([float(x) for x in l.split()]) for l in T[i+3:] if l.strip()]; return N, R
BV, BR = bvh(); UNIT = json.load(open(M+"/poseunits/face-poseunits.json"))["framemapping"]
def putar(p, d):
    a = np.radians(d); c, s = np.cos(a), np.sin(a); return np.array({"X": [[1, 0, 0], [0, c, -s], [0, s, c]], "Y": [[c, 0, s], [0, 1, 0], [-s, 0, c]], "Z": [[c, -s, 0], [s, c, 0], [0, 0, 1]]}[p])
ZY = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]])   # Z ke atas -> Y ke atas
def unit(nama):
    r = BR[UNIT.index(nama)]; o = {}; k = 0
    for n, p, c, ax in BV:
        d = r[k+c-3:k+c]; k += c
        if np.abs(d).max() > 1e-4:
            R = np.eye(3)
            for a, x in zip(ax, d): R = R@putar(a, x)
            o[n] = ZY@R@ZY.T
    return o
URUT = []; 
def _u(n):
    if n not in URUT: 
        if BN[n]["parent"]: _u(BN[n]["parent"])
        URUT.append(n)
[_u(n) for n in BN]
WP = {b: (np.array([x[0] for x in L], int), np.array([x[1] for x in L])) for b, L in WT.items() if L}
def morf(v, resep):
    """resep: {unit: berat}; hasil sesaran semua bucu asas"""
    d = np.zeros_like(v)
    for u, w in resep.items():
        R = unit(u); G = {}
        for n in URUT:
            h = sendi(v, n+"____head"); p = BN[n]["parent"]; A = np.eye(4); q = R.get(n)
            if q is not None and not n.startswith("eye."): A[:3, :3] = q; A[:3, 3] = h-q@h
            G[n] = (G[p] if p else np.eye(4))@A
        for b, (i, x) in WP.items():
            g = G[b]
            if np.abs(g-np.eye(4)).max() < 1e-7: continue
            d[i] += ((v[i]@g[:3, :3].T+g[:3, 3])-v[i])*x[:, None]*w
    return d
LR = lambda *n: {s+x: 1 for x in n for s in ("Left", "Right")}
MORF = dict(kelip={"LeftUpperLidClosed": 1, "RightUpperLidClosed": 1}, celik=LR("UpperLidOpen"), sepet=LR("LowerLidUp"), alisnaik=LR("InnerBrowUp"), alisluar=LR("OuterBrowUp"), alisturun=LR("BrowDown"), pipi=LR("CheekUp"), rahang={"JawDrop": 1}, bulat={"LipsKiss": 1},
            senyum={"MouthLeftPullUp": 1, "MouthRightPullUp": 1}, lebar={"MouthLeftPullSide": 1, "MouthRightPullSide": 1}, murung={"MouthLeftPullDown": 1, "MouthRightPullDown": 1}, bibiratas={"UpperLipUp": 1}, bibirbawah={"lowerLipDown": 1}, rapat={"lowerLipUp": 1}, hidung={"NoseWrinkler": 1}, lidah={"TongueUp": 1})
# ---------- jejaring ----------
def segi3(f): return np.concatenate([f[:, [0, 1, 2]], f[f[:, 2] != f[:, 3]][:, [0, 2, 3]]])
def normal(p, t):
    n = np.zeros_like(p); a = np.cross(p[t[:, 1]]-p[t[:, 0]], p[t[:, 2]]-p[t[:, 0]])
    for k in range(3): np.add.at(n, t[:, k], a)
    return n/np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True))
def bagi(f, fu, uv, A):
    """Catmull-Clark satu aras bagi senarai atribut A (setiap satu n x d; A[0] kedudukan dilicinkan bersama semua)"""
    tri = f[:, 2] == f[:, 3]; f = f.copy(); nf = len(f); n = len(A[0]); S = np.concatenate([a.reshape(n, -1) for a in A], 1)
    e = np.stack([f, np.roll(f, -1, 1)], 2).reshape(-1, 2); ok = e[:, 0] != e[:, 1]; ek = np.sort(e, 1); u, inv = np.unique(ek[ok], axis=0, return_inverse=True); inv = inv.ravel(); ei = np.full(len(e), -1); ei[ok] = inv; fi = np.repeat(np.arange(nf), 4)
    fp = np.where(tri[:, None], S[f[:, :3]].mean(1), S[f].mean(1)); ne = len(u); cnt = np.bincount(inv, minlength=ne); sf = np.zeros((ne, S.shape[1])); np.add.at(sf, inv, fp[fi[ok]]); mid = S[u].mean(1); ep = np.where((cnt == 2)[:, None], (S[u].sum(1)+sf)/4, mid)
    val = np.zeros(n); Q = np.zeros_like(S); R = np.zeros_like(S); nfv = np.zeros(n)
    for a in (0, 1): np.add.at(val, u[:, a], 1); np.add.at(R, u[:, a], mid)
    for a in range(4):
        g = ~tri if a == 3 else np.ones(nf, bool); np.add.at(nfv, f[g, a], 1); np.add.at(Q, f[g, a], fp[g])
    v_ = np.maximum(val, 1)[:, None]; vp = (Q/np.maximum(nfv, 1)[:, None]+2*R/v_+(v_-3)*S)/v_; br = cnt == 1; tb = np.zeros(n, bool); tb[u[br].ravel()] = 1; RB = np.zeros_like(S); nb = np.zeros(n)
    for a in (0, 1): np.add.at(RB, u[br, a], mid[br]); np.add.at(nb, u[br, a], 1)
    vp[tb] = (S[tb]*2+RB[tb])/(2+nb[tb])[:, None]; vp[nfv == 0] = S[nfv == 0]
    V = np.concatenate([vp, ep, fp]); ei = ei.reshape(nf, 4)
    # uv: titik tengah biasa
    nu = len(uv); eu = np.stack([fu, np.roll(fu, -1, 1)], 2).reshape(-1, 2); eku = np.sort(eu, 1); uu, iu = np.unique(eku, axis=0, return_inverse=True); iu = iu.reshape(nf, 4); ufp = np.where(tri[:, None], uv[fu[:, :3]].mean(1), uv[fu].mean(1)); UV = np.concatenate([uv, uv[uu].mean(1), ufp])
    F = []; FU = []
    for a in range(4):
        g = np.ones(nf, bool) if a < 3 else ~tri; pv = (a-1) % 4; prev = np.full(nf, pv)
        ix = np.arange(nf); nx = np.where(tri, 3, 2) if a == 2 else np.full(nf, a); F.append(np.stack([f[:, a], n+ei[ix, nx], n+ne+ix, n+ei[ix, prev]], 1)[g]); FU.append(np.stack([fu[:, a], nu+iu[ix, nx], nu+len(uu)+ix, nu+iu[ix, prev]], 1)[g])
    o = []; k = 0
    for a in A: d = a.reshape(n, -1).shape[1]; o.append(V[:, k:k+d].reshape((len(V),)+a.shape[1:])); k += d
    return np.concatenate(F), np.concatenate(FU), UV, o
# ---------- kain di sekeliling kepala (grid azimut x ketinggian) ----------
from embreex import rtcore_scene as rtcs
from embreex.mesh_construction import TriangleMesh
def adegan(p, t): s = rtcs.EmbreeScene(); TriangleMesh(s, p[t].astype(np.float32)); return s
def sinar(s, o, d, had=1e3): r = s.run(o.astype(np.float32), d.astype(np.float32), dists=np.full(len(o), had, np.float32), query="DISTANCE"); return r
def licin(a, n, pusing=True):
    for _ in range(n):
        b = np.concatenate([a[-1:], a, a[:1]]) if pusing else np.concatenate([a[:1], a, a[-1:]]); a = (b[:-2]+2*b[1:-1]+b[2:])/4
    return a
class Kepala:
    """medan jejari di sekeliling paksi menegak kepala; aras = ketinggian"""
    def __init__(s, v, p, t, nu=128):
        s.v = v; body = v[:13380]; ub = body[:, 1].max(); dagu = v[sm_dagu]; s.atas = ub; s.dagu = dagu; H = body[(body[:, 1] > dagu[1]+.5) & (np.abs(body[:, 0]) < .9)]; s.zc = (H[:, 2].max()+H[:, 2].min())/2-.1; s.nu = nu; s.az = np.arange(nu)/nu*2*np.pi; s.sc = adegan(p, t); s.H = ub-dagu[1]
    def jejari(s, y):   # jejari luar pada setiap (azimut, y): sinar dari luar ke dalam
        d = np.stack([np.sin(s.az), 0*s.az, np.cos(s.az)], 1); R = []
        for a in np.atleast_1d(y):
            o = np.stack([0*s.az, 0*s.az+a, 0*s.az+s.zc], 1); R.append(np.maximum(0, 6-sinar(s.sc, o+d*6, -d)))
        return np.array(R).T   # nu x ny
    def titik(s, R, Y): return np.stack([np.sin(s.az)[:, None]*R, np.broadcast_to(Y, R.shape), s.zc+np.cos(s.az)[:, None]*R], 2)
sm_dagu = 5149   # dikemas kini di bawah
b0 = C0[:13380]; hd = np.where((b0[:, 1] > 6.0) & (np.abs(b0[:, 0]) < .02) & (b0[:, 2] > .9))[0]; _y = b0[hd]; sm_dagu = int(hd[np.argmin(np.where(_y[:, 2] > 1.35, _y[:, 1], 99))])
def kuadgrid(nu, ny, tutup=True):
    f = []; 
    for j in range(ny-1):
        for i in range(nu if tutup else nu-1): k = (i+1) % nu; f.append([i*ny+j, k*ny+j, k*ny+j+1, i*ny+j+1])
    return np.array(f)
def penuh(R, n):   # isi lekuk mendatar (telinga, pelipis) supaya kain terbentang
    for _ in range(n): R = np.maximum(R, (np.roll(R, 1, 0)+np.roll(R, -1, 0))/2)
    return R
def potong(V, T_, e):
    """kerat segi tiga pada garis e = 1 (bahagian e < 1 dibuang); kembalikan bucu, segi tiga, indeks tepi"""
    V = list(map(np.array, V)); e = list(e); O = []; C = {}
    def sl(a, b):
        k = (min(a, b), max(a, b))
        if k not in C: t = (1-e[a])/(e[b]-e[a]); C[k] = len(V); V.append(V[a]*(1-t)+V[b]*t); e.append(1.0)
        return C[k]
    for t in T_:
        d = [e[i] < 1 for i in t]; n = sum(d)
        if n == 0: O.append(list(t))
        elif n == 3: continue
        else:
            while not (d[0] and not d[2]) if n == 2 else not d[0]: t = np.roll(t, -1); d = [e[i] < 1 for i in t]
            x, y, z = t
            if n == 1: p, q = sl(x, y), sl(z, x); O += [[p, y, z], [p, z, q]]
            else: 
                while not (e[t[0]] < 1 and e[t[1]] < 1): t = np.roll(t, -1)
                x, y, z = t; O.append([sl(y, z), z, sl(z, x)])
    return np.array(V), np.array(O), np.array(sorted(C.values()))
def tudung(K, labuh=2.6, longgar=.05, lebar=2.15, lipat=1.0, cerun0=(.16, .20, .30, .34), tebal=.05, rng=np.random.default_rng(3)):
    """Tudung: melekap di kepala, jatuh lembut dari dagu ke dada; bukaan muka bujur yang dikerat kemas."""
    nu = K.nu; az = K.az; yt = K.atas; yd = K.dagu[1]; th = np.linspace(.07, np.pi/2, 22); ya = np.concatenate([yt-K.H*.5*(1-np.cos(th)), np.linspace(yt-K.H*.5, yd-labuh*1.12, 68)[1:]]); R = K.jejari(ya); ny = len(ya); off = longgar+.03
    kep = ya > yd+.45; Rk = R.copy(); Rk[:, kep] = licin(penuh(licin(R[:, kep], 2), 60), 2); Rk = licin(Rk, 3); hul = Rk+off; U = hul.copy(); dy = -np.diff(ya, prepend=ya[0]+1e-6); le = np.abs((az+np.pi) % (2*np.pi)-np.pi)
    for j in range(1, ny): U[:, j] = np.maximum(hul[:, j], U[:, j-1]-np.where(ya[j] > yd+.75, 9, np.interp(le, [0, .6, 1.3, np.pi], cerun0))*dy[j])
    U = licin(U, 4)
    for _ in range(4): U[:, 1:-1] = np.maximum((U[:, :-2]+2*U[:, 1:-1]+U[:, 2:])/4, hul[:, 1:-1])
    w = np.clip((yd+.1-ya)/max(labuh, .1), 0, 1)[None]; fa = le[:, None]; ph = rng.uniform(0, 6, 5); sg = np.sign(np.sin(az))[:, None]
    L = .050*np.sin(fa*9+ph[0]+sg*1.3+w*2.2)+.035*np.sin(fa*17+ph[1]-sg*.7+w*3)+.020*np.sin(fa*31+ph[2]+sg+w*1.5); U += lipat*L*np.sqrt(w)*1.15+lipat*.03*w
    s = np.clip((yt-.35-ya)/1.2, 0, 1)*np.clip((ya-yd+.2)/.6, 0, 1); U += lipat*.010*np.sin(fa*7+ya[None]*6.5+ph[3])*s[None]*np.clip((fa-.75)*3, 0, 1)
    U += .06*w; Y = np.broadcast_to(ya, U.shape).copy(); Y += .09*np.clip(w*4, 0, 1)*np.clip((U-.9)/.4, 0, 1); Y[:, :22] += off*np.cos(th)[None]; Y[:, -12:] += (.10*np.sin(az*3+1))[:, None]*np.linspace(0, 1, 12)[None]
    cy = (yt-K.H*.225+yd-.03)/2; ry = (yt-K.H*.225)-cy; rx = .66*K.H/2.3; X = np.sin(az)[:, None]*U; e = np.sqrt((np.abs(X)/rx)**2.3+(np.abs(Y-cy)/ry)**2.3); e = np.where(np.cos(az)[:, None] > .1, e, 9)
    # dekat bukaan: kain rapat ke muka
    Rm = K.jejari(ya); jd = int(np.argmax(ya < yd+.22)); Rm[:, jd:] = np.maximum(Rm[:, jd:], Rm[:, jd:jd+1]*np.where(le < 1.3, 1, 0)[:, None]); k = np.clip((1.45-e)/.45, 0, 1); k = k*k*(3-2*k); U = U*(1-k)+np.maximum(Rm+.035, U*.0+Rm+.035)*k*(Rm > .3)+U*k*(Rm <= .3); X = np.sin(az)[:, None]*U
    e = np.sqrt((np.abs(X)/rx)**2.3+(np.abs(Y-cy)/ry)**2.3); e = np.where(np.cos(az)[:, None] > .1, e, 9); P = K.titik(U, Y)
    n = nu*ny; V = np.concatenate([P.reshape(-1, 3), [[0, yt+off, K.zc]]]); T_ = np.concatenate([segi3(kuadgrid(nu, ny)), [[((i+1) % nu)*ny, n, i*ny] for i in range(nu)]]); V, T_, tp = potong(V, T_, np.append(e.reshape(-1), 9))
    q = V[tp].copy(); x = np.abs(V[:, 0]); t_ = np.clip((yd-.1-V[:, 1])/labuh, 0, None); hl = (x/lebar)**4*np.clip(t_*3, 0, 1)+t_**2.6; hl += .05*np.sin(np.arctan2(V[:, 0], V[:, 2]-K.zc)*5+1); V, T_, _ = potong(V, T_, np.where(V[:, 1] > yd-.1, 9, 2-hl))
    # jalur tepi berisi (kelim muka)
    sd = np.argsort(np.arctan2(q[:, 0], q[:, 1]-cy)); q = q[sd]; m = 96; d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(np.concatenate([q, q[:1]]), axis=0), axis=1))]); qq = np.concatenate([q, q[:1]]); G = np.stack([np.interp(np.arange(m)/m*d[-1], d, qq[:, k]) for k in range(3)], 1); G = licin(G, 3); tg = np.roll(G, -1, 0)-np.roll(G, 1, 0); tg /= np.linalg.norm(tg, axis=1, keepdims=True); ot = G-np.array([0, cy, K.zc]); ot /= np.linalg.norm(ot, axis=1, keepdims=True); bn = np.cross(tg, ot); bn /= np.linalg.norm(bn, axis=1, keepdims=True); c = np.arange(8)/8*2*np.pi; Vt = (G[:, None]+(np.cos(c)[None, :, None]*ot[:, None]*.55+np.sin(c)[None, :, None]*bn[:, None])*tebal*.62).reshape(-1, 3); Ft = np.array([[i*8+j, i*8+(j+1) % 8, ((i+1) % m)*8+(j+1) % 8, ((i+1) % m)*8+j] for i in range(m) for j in range(8)])
    return V, np.concatenate([T_, T_[:, 2:]], 1), Vt, Ft
def topi(K, longgar=.10, kembung=.13, rng=np.random.default_rng(8)):
    """topi bedah (bouffant) menutup rambut dari dahi ke tengkuk"""
    nu = K.nu; az = K.az; le = np.abs((az+np.pi) % (2*np.pi)-np.pi); yt = K.atas; bawah = yt-K.H*np.interp(le, [0, .5, 1.1, 1.5, 2.1, np.pi], [.255, .26, .33, .47, .72, .80]); s = np.linspace(0, 1, 30); ya = yt-(yt-bawah)[:, None]*(1-np.cos(np.linspace(.08, np.pi/2, 30)))[None]
    d = np.stack([np.sin(az), 0*az, np.cos(az)], 1); R = np.zeros((nu, 30))
    for j in range(30): o = np.stack([0*az, ya[:, j], 0*az+K.zc], 1); R[:, j] = np.maximum(.05, 6-sinar(K.sc, o+d*6, -d))
    R = licin(R, 6); g = np.sin(np.linspace(.15, np.pi, 30))**.8; U = R+longgar*.4+kembung*g[None]+.02*np.sin(az*23+1)[:, None]*np.linspace(0, 1, 30)[None]**3*g[None]*2+.018*np.sin(az[:, None]*9+ya*5)*g[None]; U[:, -1] = R[:, -1]+.02; U[:, -2] = R[:, -2]+.035
    ya = ya+((longgar*.4+kembung*.75)*np.cos(np.linspace(.08, np.pi/2, 30)))[None]; P = K.titik(U, ya); n = nu*30; V = np.concatenate([P.reshape(-1, 3), [[0, yt+longgar*.4+kembung*.75, K.zc]]]); return V, kuadgrid(nu, 30), np.array([[i*30, n, ((i+1) % nu)*30] for i in range(nu)]), (nu, 30)
def pelitup(K, v):
    """pelitup muka bedah: dari batang hidung ke bawah dagu, tiga lipatan"""
    yd = K.dagu[1]; yh = yd+K.H*.415; n = 41; m = 26; a = np.linspace(-1.02, 1.02, n); d = np.stack([np.sin(a), 0*a, np.cos(a)], 1); t = np.linspace(0, 1, m); top = yh-.34*np.abs(a/1.02)**1.6*K.H/2.3; bot = yd-.24+.14*np.abs(a/1.02)**1.5; Y = top[:, None]*(1-t)+bot[:, None]*t; R = np.zeros((n, m))
    for j in range(m): o = np.stack([0*a, Y[:, j], 0*a+K.zc], 1); R[:, j] = 6-sinar(K.sc, o+d*6, -d)
    R[R < .3] = np.nan
    for i in range(n): 
        b = np.isnan(R[i]); 
        if b.any(): R[i, b] = np.interp(np.arange(m)[b], np.arange(m)[~b], R[i, ~b]) if (~b).any() else .8
    # khemah: cembung dalam kedua-dua arah
    for j in range(1, m): z = Y[:, j] < yd+.12; R[:, j] = np.where(z, np.maximum(R[:, j], R[:, j-1]*.965), R[:, j])
    R0 = R.copy()
    for _ in range(26): S = licin(licin(R, 1, False).T, 1, False).T; R = np.maximum(R, S+.002)
    tp = np.minimum(np.minimum(np.arange(n), n-1-np.arange(n))[:, None]/7, np.minimum(np.arange(m), m-1-np.arange(m))[None]/4+.0); tp = np.clip(tp, 0, 1); R = R0*(1-tp)+R*tp; R = licin(licin(R, 2, False).T, 2, False).T; R = np.maximum(R, R0)
    U = R+.03+.05*np.sin(t*np.pi)[None]*np.cos(a)[:, None]; 
    for c in (.3, .5, .7): U += (.022*np.exp(-((t-c)/.035)**2)*np.clip(1.1-np.abs(a), 0, 1)[:, None])
    P = np.stack([np.sin(a)[:, None]*U, Y, K.zc+np.cos(a)[:, None]*U], 2); return P.reshape(-1, 3), kuadgrid(n, m, False), (n, m), P
# ---------- tekstur ----------
from PIL import Image
def gbr(f, sz=None): im = Image.open(f); im = im.convert("RGBA") if "A" in im.getbands() else im.convert("RGB"); return im.resize((sz, sz), Image.LANCZOS) if sz and im.width != sz else im
def simpan_tek(im, n, q=90):
    f = f"{OUT}/{n}"
    if f.endswith(".png"): im.save(f)
    else: im.convert("RGB").save(f, quality=q, subsampling=0)
    return n
def tek_kulit(nama, campur, warna, gamma=1.0):
    a = sum(np.asarray(gbr(f"{M}/skins/textures/{f}.png").convert("RGB"), float)*w for f, w in campur.items()); a = 255*(a/255)**gamma*np.array(warna); return simpan_tek(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), f"{nama}_kulit.jpg", 92)
def hx(c): return np.array([int(c[i:i+2], 16) for i in (1, 3, 5)], float)
def tek_kain(nama, folder, warna, kontras=.55, aopek=.9, sz=1024, pisah=None, warna2=None, k2=.35, corak=None):
    """warna rata x butiran kecerahan asal x AO. pisah(u,v)->bool: kawasan kain kedua (seluar)"""
    d = f"{M}/clothes/{folder}/{folder}"; a = np.asarray(gbr(d+"_diffuse.png", sz).convert("L"), float)+4; ao = np.asarray(gbr(d+"_ao.png", sz).convert("L"), float)/255 if os.path.exists(d+"_ao.png") else np.ones((sz, sz))
    from scipy.ndimage import gaussian_filter as G
    a = G(a, sz/260) if 'suit06' in folder else a; lo = G(a, sz/22); det = np.clip(a/lo, .35, 1.8); W = np.broadcast_to(hx(warna), (sz, sz, 3)).copy(); k = np.full((sz, sz), kontras)
    if corak is not None: W = corak(W)
    if pisah is not None: g = pisah(sz); W[g] = hx(warna2 or warna); k[g] = k2
    o = W*(1+(det-1)*k)[:, :, None]*(1-aopek*(1-ao))[:, :, None]; n = simpan_tek(Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)), nama, 92); return n
def tek_mata(n):
    a = np.asarray(gbr(f"{M}/eyes/materials/{n}_eye.png", 1024), float).copy(); c = a[:, :, :3]; sat = np.clip((c.max(2)-c.min(2))/np.maximum(c.max(2), 1)*2.2-.35, 0, 1)[:, :, None]; L = c.mean(2, keepdims=True); a[:, :, :3] = np.clip(c*(1-sat)+(L*np.array([.78, .56, .42])*.8)*sat, 0, 255); return simpan_tek(Image.fromarray(a.astype(np.uint8)), f"mata_{n}.png")
def salin_normal(folder, sz=1024):
    from PIL import ImageFilter; return simpan_tek(gbr(f"{M}/clothes/{folder}/{folder}_normal.png", sz).convert("RGB").filter(ImageFilter.GaussianBlur(5)), folder+"_n.jpg", 93)
# ---------- bina satu watak ----------
class Watak:
    def __init__(s, nama, **b):
        s.nama = nama; s.v = bentuk(**b); s.B = []; lo = s.v[:13380, 1].min(); s.v[:, 1] -= lo; s.hapus = set(); s.morf = {k: morf(s.v, r) for k, r in MORF.items()}; s.info = dict(tinggi=float((s.v[:13380, 1].max())*SKALA))
    def asas(s, grup, tapis=None):
        g = GR == gid(grup); return F0[g], FU0[g]
    def tambah(s, nama, p, f, fu, uv, w, mo, tek, jenis, **o): s.B.append(dict(nama=nama, p=p, f=f, fu=fu, uv=uv, w=w, mo=mo, tek=tek, jenis=jenis, **o))
    def pakai(s, nama, fail, tek, jenis, morfkan=False, pecah=0, kembang=0, hapus=True, **o):
        c = rapi(fail, s.v)
        if hapus: s.hapus |= {x for x in c["hapus"] if x < 13380}
        w = (WM[c["I"]]*c["W"][:, :, None]).sum(1); w = np.maximum(w, 0); w /= w.sum(1, keepdims=True); mo = {k: (d[c["I"]]*c["W"][:, :, None]).sum(1) for k, d in s.morf.items()} if morfkan else None; p = c["p"]
        if kembang: p = p+normal(p, segi3(c["f"]))*kembang
        s.tambah(nama, p, c["f"], c["fu"], c["uv"], w, mo, tek, jenis, **o); return s.B[-1]
    def sekitar(s, V, kecuali=()):   # bucu baharu -> berat daripada bucu badan terdekat
        from scipy.spatial import cKDTree as KD; b = s.v[:13380]; d, i = KD(b).query(V, k=6); w = 1/np.maximum(d, .02)**2; w = (WM[i]*w[:, :, None]).sum(1); return w/w.sum(1, keepdims=True)
    def rekod(s):
        """hitung AO, normal dan tulis fail"""
        L = []
        for b in s.B:
            A = [b["p"], b["w"]]+([b["mo"][k] for k in MORF] if b["mo"] is not None else []); f, fu, uv = b["f"], b["fu"], b["uv"]
            for _ in range(b.get("pecah", 0)): f, fu, uv, A = bagi(f, fu, uv, A)
            b.update(f=f, fu=fu, uv=uv, p=A[0], w=A[1], mo=dict(zip(MORF, A[2:])) if b["mo"] is not None else None); b["t"] = segi3(f); b["n"] = normal(b["p"], b["t"])
        # AO
        rg = np.random.default_rng(1); nd = 40; d = rg.normal(size=(nd, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True)
        penutup = [b for b in s.B if not b.get("togol") and b["jenis"] not in ("bulu", "mata")]; 
        def sc(L): 
            o = 0; P = []; T_ = []
            for b in L: P.append(b["p"]); T_.append(b["t"]+o); o += len(b["p"])
            return adegan(np.concatenate(P), np.concatenate(T_))
        SA = sc(penutup); H = {}
        for b in s.B:
            OT = ("gaun", "gaun_bawah", "sarung", "hud", "hud_tepi", "pelitup", "tali", "topi"); S_ = SA if not b.get("togol") else sc([x for x in s.B if x["nama"] in ("badan", "kasut")]+[x for x in s.B if x is b or (x["nama"] in OT and b["nama"] in OT and x["nama"] not in ("topi", "tali"))]) if b["nama"] in OT else sc(penutup+[x for x in s.B if x.get("mula")]); p = b["p"]+b["n"]*.035; oc = np.zeros(len(p))
            for k in range(nd):
                dd = np.where((b["n"]@d[k] > 0)[:, None], d[k], -d[k]); c = np.abs(b["n"]@d[k]); r = sinar(S_, p, dd, 3.5); oc += c*np.where(r < 3.4, (1-r/3.5)**.7, 0)
                if k == 0: W_ = np.zeros(len(p))
                W_ += c
            b["ao"] = np.clip(1-np.nan_to_num(oc/np.maximum(W_, 1e-6))*1.05, .12, 1) if b["jenis"] not in ("mata",) else np.ones(len(p))
        buf = bytearray(); hdr = dict(nama=s.nama, **s.info, tulang=SIMPAN, induk=PAR, sendi=[[round(float(x)*SKALA, 5) for x in sendi(s.v, n+"____head")] for n in SIMPAN], ekor={n: [round(float(x)*SKALA, 5) for x in sendi(s.v, n+"____tail")] for n in SIMPAN}, morf=list(MORF), bahagian=[])
        def tulis(a): 
            while len(buf) % 4: buf.append(0)
            o = len(buf); buf.extend(a.tobytes()); return [o, int(a.size)]
        for b in s.B:
            # pecahkan bucu pada jahitan uv
            f, fu = b["f"].reshape(-1), b["fu"].reshape(-1); k = np.unique(np.stack([f, fu], 1), axis=0, return_inverse=True); uq, inv = k[0], k[1].ravel(); Fq = inv.reshape(-1, 4); t = segi3(Fq); vi = uq[:, 0]; si, sw = empat(b["w"][vi])
            h = dict(nama=b["nama"], jenis=b["jenis"], tek=b["tek"], togol=bool(b.get("togol")), **{x: b[x] for x in ("warna", "nm", "set", "kasar", "mula", "corak") if x in b}); h["p"] = tulis((b["p"][vi]*SKALA).astype(np.float32)); h["n"] = tulis(b["n"][vi].astype(np.float32)); h["uv"] = tulis(b["uv"][uq[:, 1]].astype(np.float32)); h["ao"] = tulis(b["ao"][vi].astype(np.float32)); h["i"] = tulis(t.astype(np.uint32)); h["si"] = tulis(si); h["sw"] = tulis(sw)
            if b["mo"]:
                h["mo"] = {}
                for k_, d_ in b["mo"].items():
                    a = (d_*SKALA)[vi]
                    if np.abs(a).max() < 1e-5: continue
                    i = np.where(np.abs(a).max(1) > 1e-6)[0]; h["mo"][k_] = [tulis(i.astype(np.uint32)), tulis(a[i].astype(np.float32))]
            hdr["bahagian"].append(h)
        open(f"{OUT}/{s.nama}.bin", "wb").write(buf); json.dump(hdr, open(f"{OUT}/{s.nama}.json", "w")); print(s.nama, "tinggi", round(s.info["tinggi"], 3), "m", len(buf)//1024, "KB", [(b["nama"], len(b["t"])) for b in s.B], flush=True)
    # ----- bahagian piawai -----
    def muka(s, kulit, kening="eyebrow002", bulu="eyelashes01", mata="brown", gigi=True):
        s.pakai("mata", M+"/eyes/high-poly/high-poly.mhclo", tek_mata(mata), "mata"); w = s.B[-1]["w"]; x = s.B[-1]["p"][:, 0]; w[:] = 0; w[x > 0, IB["eye.L"]] = 1; w[x <= 0, IB["eye.R"]] = 1
        s.pakai("gigi", M+"/teeth/teeth_base/teeth_base.mhclo", simpan_tek(gbr(M+"/teeth/materials/teeth.png", 512).convert("RGB"), "gigi.jpg"), "gigi", True, hapus=False); s.pakai("lidah", M+"/tongue/tongue01/tongue01.mhclo", None, "gigi", True, hapus=False, warna="#b4565a")
        s.pakai("kening", f"{M}/eyebrows/{kening}/{kening}.mhclo", simpan_tek(gbr(f"{M}/eyebrows/{kening}/{kening}.png"), kening+".png"), "bulu", True, hapus=False); s.pakai("bulumata", f"{M}/eyelashes/{bulu}/{bulu}.mhclo", simpan_tek(gbr(f"{M}/eyelashes/{bulu}/{bulu}.png"), bulu+".png"), "bulu", True, hapus=False); s.kulit = kulit
    def rambut(s, n, warna=None, **o):
        g = [f for f in os.listdir(f"{M}/hair/{n}") if f.endswith("diffuse.png")][0]; im = gbr(f"{M}/hair/{n}/{g}", 1024); nm = n+"_"+s.nama+".png"
        if warna: a = np.asarray(im, float).copy(); l = a[:, :, :3].mean(2, keepdims=True); m = l[a[:, :, 3] > 99].mean(); a[:, :, :3] = np.clip(np.array(warna)*(l/m)**.8, 0, 255); im = Image.fromarray(a.astype(np.uint8))
        s.pakai("rambut", f"{M}/hair/{n}/{n}.mhclo", simpan_tek(im, nm), "rambut", hapus=False, **o)
    def badan(s, pecah=0):
        f, fu = s.asas("body"); h = np.zeros(nV, bool); h[list(s.hapus)] = 1; g = ~h[f].any(1); s.tambah("badan", s.v, f[g], fu[g], UV0, WM, s.morf, s.kulit, "kulit", pecah=pecah); _padat(s.B[-1])
    def salin_badan(s, nama, pilih, ofs, jenis, warna, morf_=False, sumber="body", pecah=0, **o):
        """kain daripada permukaan badan/pembantu: pilih(p)->bool, ofs = jarak (skalar atau fungsi)"""
        f, fu = s.asas(sumber); g = pilih(s.v)[f].all(1); f, fu = f[g], fu[g]; n = normal(s.v, segi3(f)); d = ofs(s.v) if callable(ofs) else ofs; p = s.v+n*(d[:, None] if np.ndim(d) else d); s.tambah(nama, p, f, fu, UV0, WM.copy(), s.morf if morf_ else None, None, jenis, warna=warna, pecah=pecah, **o); _padat(s.B[-1]); return s.B[-1]
    def turun(s, p, w, n=None):
        """lengan diturunkan (pose biasa) supaya kain kepala jatuh di atas bahu dengan betul"""
        p = p.copy(); n = None if n is None else n.copy()
        for e in "LR":
            j = sendi(s.v, "upperarm01."+e+"____head"); d = sendi(s.v, "lowerarm01."+e+"____head")-j; q = np.arctan2(abs(d[0]), -d[1])-.17; q = q if e == "L" else -q; c, z = np.cos(-q), np.sin(-q); R = np.array([[c, -z, 0], [z, c, 0], [0, 0, 1]]); L = w[:, [IB[x+"."+e] for x in ["upperarm01", "upperarm02", "lowerarm01", "lowerarm02", "wrist"]+JARI]].sum(1)[:, None]; p = p*(1-L)+((p-j)@R.T+j)*L
            if n is not None: n = n*(1-L)+(n@R.T)*L
        return p if n is None else (p, n)
    def skala_kepala(s, penutup=("badan", "baju", "gaunpesakit", "gaunpesakit_bawah")):
        o = 0; P = []; T_ = []
        for b in s.B:
            if b["nama"] in penutup: P.append(s.turun(b["p"], b["w"])); T_.append(segi3(b["f"])+o); o += len(b["p"])
        return Kepala(s.v, np.concatenate(P), np.concatenate(T_))
    def kain(s, nama, V, f, ftutup, dim, warna, jenis="kain", pecah=0, **o):
        if dim is None: dim = (1, len(V))
        nu, ny = dim; fq = np.concatenate([f]+([np.concatenate([ftutup, ftutup[:, -1:]], 1)] if ftutup is not None else [])); uv = np.array([[i/nu*6, j/ny*3] for i in range(nu) for j in range(ny)]+([[0, 0]] if len(V) > nu*ny else [])); fu = fq.copy()
        w = s.sekitar(V); pu = V.mean(0); n_ = normal(V, segi3(fq)); 
        if nama != "tali" and not o.get("biar") and (n_*(V-pu)).sum() < 0: fq = fq[:, ::-1].copy(); tr_ = fq[:, 0] == fq[:, 1]; fq[tr_] = fq[tr_][:, [1, 2, 3, 3]]; fu = fq.copy()
        
        b = dict(nama=nama, p=V, f=fq, fu=fu, uv=uv, w=w, mo=None, tek=None, jenis=jenis, warna=warna, pecah=pecah, **o)
        s.B.append(b); return b
def _padat(b):
    u, i = np.unique(b["f"], return_inverse=True); b["f"] = i.reshape(-1, 4); b["p"] = b["p"][u]; b["w"] = b["w"][u]; b["asal"] = u
    if b["mo"]: b["mo"] = {k: d[u] for k, d in b["mo"].items()}
def berat_kepala(s, V, w, bawah=None):
    w = np.zeros_like(w); yl = sendi(s.v, "neck01____head")[1]; yd_ = s.v[sm_dagu, 1]; q = np.clip((V[:, 1]-(yl-.9))/1.2, 0, 1); w[:, IB["spine01"]] = 1-q*.6; w[:, IB["neck01"]] = q*.6
    """kain kepala: di atas dagu ikut kepala sepenuhnya; di bawah beransur ke leher/dada"""
    yd = s.v[sm_dagu, 1]; y = V[:, 1]; k = np.clip((y-(yd-1.35))/1.05, 0, 1); k = k*k*(3-2*k); H = np.zeros_like(w); H[:, IB["head"]] = 1; return w*(1-k)[:, None]+H*k[:, None]
# ---------- pakaian hospital ----------
def seluar_bawah(v_batas): return lambda sz: np.broadcast_to((np.arange(sz)[:, None] > v_batas*sz), (sz, sz)).copy()
def pisah_baju(s, b, cerun=.06):
    """asingkan baju atas dan seluar (komponen berasingan), kemudian jatuhkan baju atas"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as CC
    f = b["f"]; m = len(b["p"]); e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 3]]]); _, l = CC(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (m, m)), False); dada = sendi(s.v, "spine01____head")[1]; top = np.array([b["p"][l == k, 1].max() for k in range(l.max()+1)]); atas = top[l] > dada-.6; g = atas[f[:, 0]]; c = dict(b); c["nama"] = "seluar"
    P, W, FU = b["p"], b["w"], b["fu"]
    for q, h in ((b, g), (c, ~g)): u, i = np.unique(f[h], return_inverse=True); q.update(f=i.reshape(-1, 4), fu=FU[h], p=P[u].copy(), w=W[u])
    s.B.append(c); jatuh(s, b, cerun, bawah=b["p"][:, 1].min()+.4)
def skrub(s, jantina, warna, dalam=None, lengan_panjang=None, kembang=.03):
    """baju skrub: bentuk kemeja-T dan seluar longgar, diwarna semula"""
    fo = "male_casualsuit06" if jantina == "l" else "female_casualsuit01"; t = tek_kain(f"skrub_{fo[0]}_{warna[1:]}.jpg", fo, warna, kontras=.35 if jantina == "l" else .0, aopek=.75)
    b = s.pakai("baju", f"{M}/clothes/{fo}/{fo}.mhclo", t, "kain", pecah=1, kembang=kembang, nm=salin_normal(fo)); pisah_baju(s, b)
    if lengan_panjang:   # lengan dalam berwarna (pemakaian menutup aurat)
        w = WM[:, [IB[x+e] for x in ("upperarm02.", "lowerarm01.", "lowerarm02.") for e in "LR"]].sum(1); g = w > .6; yb = min(s.B[-1]["p"][np.abs(s.B[-1]["p"][:, 0]) > s.B[-1]["p"][:, 0].max()-.05][:, 1])
        s.salin_badan("lengan", lambda v: g, .055, "kain", lengan_panjang); s.hapus |= set(np.where(w[:13380] > .97)[0])
    # kolar V
def kasut(s, n="shoes05", warna="#f3f4f4"): s.pakai("kasut", f"{M}/clothes/{n}/{n}.mhclo", tek_kain(f"kasut_{n}_{warna[1:]}.jpg", n, warna, kontras=.35, sz=512), "kasut")
def gaun(s, warna, nama="gaun", togol=True, panjang=1.0, lengan="panjang", tebal=.13, corak=None):
    """gaun: bahu + lengan daripada pembantu ketat; dari ketiak ke bawah ialah tiub kain yang jatuh lurus (sambungan sehala)"""
    v = s.v; LG = ("upperarm01.", "upperarm02.", "lowerarm01.", "lowerarm02.", "wrist."); L = WM[:, [IB[x+e] for x in LG for e in "LR"]].sum(1); bawahL = WM[:, [IB[x+e] for x in LG[2:] for e in "LR"]].sum(1); J = WM[:, [IB[x+e] for x in ["wrist."]+[j+"." for j in JARI] for e in "LR"]].sum(1); ping = sendi(v, "upperleg01.L____head")[1]; leher = sendi(v, "neck01____head")[1]; ketiak = sendi(v, "upperarm01.L____head")[1]-1.15; hem = sendi(v, "lowerleg01.L____head")[1]-panjang
    def pilih(p):
        g = (p[:, 1] > ketiak-.55) | (L > .4); g &= J < .8; g &= p[:, 1] < leher+(.55 if lengan == "panjang" else .22)
        if lengan == "pendek": g &= bawahL < .35
        return g
    b = s.salin_badan(nama, pilih, lambda p: tebal*(1+.45*np.clip(L, 0, 1)), "kain", warna, sumber="helper-tights", togol=togol, pecah=1, set=nama); tepi = licin_tepi(b, 14); licin_jejaring(b, 5)
    # bis leher: tiub nipis di sepanjang tepi leher
    lg = [q for q in tepi if b["p"][q][:, 1].mean() > leher-.6 and np.ptp(b["p"][q][:, 0]) > .6]
    if lg:
        q = np.array(max(lg, key=lambda q: b["p"][q][:, 1].mean())); c = licin(b["p"][q].copy(), 8); t = np.roll(c, -1, 0)-np.roll(c, 1, 0); t /= np.linalg.norm(t, axis=1, keepdims=True)+1e-9; u = c-c.mean(0); u -= (u*t).sum(1, keepdims=True)*t; u /= np.linalg.norm(u, axis=1, keepdims=True)+1e-9; w_ = np.cross(t, u); nk = 8; th = np.arange(nk)/nk*2*np.pi; V = (c[:, None]+.055*(np.cos(th)[None, :, None]*u[:, None]+1.5*np.sin(th)[None, :, None]*w_[:, None])).reshape(-1, 3); m = len(q); F = np.array([[i*nk+j, i*nk+(j+1) % nk, ((i+1) % m)*nk+(j+1) % nk, ((i+1) % m)*nk+j] for i in range(m) for j in range(nk)]); n0 = normal(V, segi3(F)); 
        if ((n0*(V-np.repeat(c, nk, 0))).sum(1) < 0).mean() > .5: F = F[:, ::-1]
        kl = s.kain(nama+"_kolar", V, F, None, (m, nk), warna, togol=togol, set=nama); kl["w"] = np.repeat(licin(np.asarray(b["w"])[q], 6), nk, 0)
    # medan jejari batang badan (tanpa lengan) dan kaki
    f, _ = s.asas("helper-tights"); g = (L < .3)[f].all(1); Ss = adegan(v, segi3(f[g])); gb = (L < .35)[b["asal"]]; zc = float(np.median(v[f[g]].reshape(-1, 3)[:, 2])); nu, ny = 96, 64; az = np.arange(nu)/nu*2*np.pi; Y = np.linspace(ketiak+.25, hem, ny); d = np.stack([np.sin(az), 0*az, np.cos(az)], 1); R = np.stack([np.maximum(0, 6-sinar(Ss, np.stack([0*az, 0*az+y, 0*az+zc], 1)+d*6, -d)) for y in Y], 1)+tebal; R = licin(penuh(licin(R, 1), 24), 3); dy = Y[0]-Y[1]; U = R.copy()
    for k in range(1, ny): U[:, k] = np.maximum(R[:, k], U[:, k-1]+(-.05 if Y[k] > ping else .045)*dy)
    U = licin(licin(U, 2).T, 4, False).T; w = np.clip((Y[0]-Y)/(Y[0]-hem), 0, 1)[None]; U += .035*w**1.3*np.sin(az*7+1+w*2)[0:1] if False else (.04*np.sin(az[:, None]*7+1+w*1.5)+.022*np.sin(az[:, None]*13+2-w*2))*w**1.2
    P = np.stack([np.sin(az)[:, None]*U, np.broadcast_to(Y, U.shape), zc+np.cos(az)[:, None]*U], 2); V = P.reshape(-1, 3); c = s.kain(nama+"_bawah", V, kuadgrid(nu, ny), None, (nu, ny), warna, togol=togol, set=nama); W = np.zeros((nu*ny, WM.shape[1]))
    from scipy.spatial import cKDTree as KD
    ok = np.where((L < .05) & (np.arange(nV) < 13380))[0]; dd, ii = KD(v[ok]).query(V, k=10); q = 1/np.maximum(dd, .05); W = (WM[ok[ii]]*q[:, :, None]).sum(1).reshape(nu, ny, -1); W = licin(W, 6); W = licin(W.transpose(1, 0, 2), 4, False).transpose(1, 0, 2); c["w"] = W.reshape(nu*ny, -1); c["w"] /= c["w"].sum(1, keepdims=True)
    # bahu dimasukkan sedikit di bawah tiub supaya sambungan bersih
    p = b["p"]; k = np.clip((ketiak+.12-p[:, 1])/.2, 0, 1)*gb; n = normal(p, segi3(b["f"])); b["p"] = p-n*(.12*k)[:, None]
def sarung(s, warna="#dfe6ea"):
    J = WM[:, [IB[x+e] for x in ["wrist."]+[j+"." for j in JARI] for e in "LR"]].sum(1); La = WM[:, [IB["lowerarm02."+e] for e in "LR"]].sum(1); g = J+La*.9 > .5; s.salin_badan("sarung", lambda v: g, .018, "getah", warna, togol=True)
def tambah_tudung(s, n, h, warna, **o):
    V, f, Vt, Ft = h; b = s.kain(n, V, f, None, None, warna, **o); b["w"] = berat_kepala(s, V, b["w"]); c = s.kain(n+"_tepi", Vt, Ft, None, None, warna, set=n, biar=1, **o); c["w"] = berat_kepala(s, Vt, c["w"])
def jatuh(s, b, cerun=.10, ofs=.0, bawah=None, atas=None):
    """kain jatuh lurus dari dada: jejari setiap azimut tidak mengecil lebih cepat daripada cerun; lekuk dilicinkan"""
    p = b["p"]; ping = sendi(s.v, "upperleg01.L____head")[1]; bahu = sendi(s.v, "upperarm01.L____head")[1]; L = b["w"][:, [IB[x+e] for x in ("upperarm01.", "upperarm02.", "lowerarm01.", "lowerarm02.", "wrist.") for e in "LR"]].sum(1); y0 = bahu-.1; y1 = bawah if bawah is not None else ping-.35; zc = np.median(p[(L < .1) & (p[:, 1] < y0) & (p[:, 1] > ping), 2]); g = (L < .5) & (p[:, 1] < y0) & (p[:, 1] > y1-.4)
    nu, ny = 64, 48; Y = np.linspace(y0, y1-.4, ny); az = np.arctan2(p[g, 0], p[g, 2]-zc); r = np.hypot(p[g, 0], p[g, 2]-zc); i = np.round((az % (2*np.pi))/(2*np.pi)*nu).astype(int) % nu; j = np.clip(np.round((y0-p[g, 1])/(y0-y1+.4)*(ny-1)).astype(int), 0, ny-1); G = np.zeros((nu, ny)); np.maximum.at(G, (i, j), r)
    for _ in range(12): z = G == 0; M_ = np.maximum.reduce([np.roll(G, 1, 0), np.roll(G, -1, 0), np.pad(G, ((0, 0), (1, 0)))[:, :-1], np.pad(G, ((0, 0), (0, 1)))[:, 1:]]); G[z] = M_[z]
    G = licin(penuh(G, 10), 2); dy = Y[0]-Y[1]
    for k in range(1, ny): G[:, k] = np.maximum(G[:, k], G[:, k-1]-cerun*dy)
    for k in range(ny-2, -1, -1): G[:, k] = np.maximum(G[:, k], G[:, k+1]-1.3*dy)
    G = licin(licin(G, 3).T, 3, False).T+ofs
    from scipy.interpolate import RegularGridInterpolator as RG
    A = RG((np.arange(nu+1)/nu*2*np.pi, -Y), np.concatenate([G, G[:1]]), bounds_error=False, fill_value=None); t = A(np.stack([az % (2*np.pi), -p[g, 1]], 1)); k = np.clip((y0-p[g, 1])/.9, 0, 1)*np.clip((.5-L[g])/.35, 0, 1); k = k*k*(3-2*k)
    asal = r/np.maximum(A(np.stack([az % (2*np.pi), -p[g, 1]], 1)), 1e-3); luar = asal > .80 ; rn = np.where(luar, np.maximum(r, t), r); rn = r+(rn-r)*k; p[g, 0] = np.sin(az)*rn; p[g, 2] = zc+np.cos(az)*rn
def licin_tepi(b, n):
    """licinkan tepi terbuka jejaring; pulangkan senarai gelung bucu tepi"""
    f = b["f"]; A = np.concatenate([np.stack([f[:, a], f[:, (a+1) % 4]], 1) for a in range(4)]); A = A[A[:, 0] != A[:, 1]]; u, i, k = np.unique(np.sort(A, 1), axis=0, return_index=True, return_counts=True); nx = {}
    for a, c in A[i[k == 1]]: nx.setdefault(int(a), int(c))
    G = []; lihat = set()
    for a in list(nx):
        g = []
        while a in nx and a not in lihat: lihat.add(a); g.append(a); a = nx[a]
        if len(g) > 12: b["p"][g] = licin(b["p"][g], n); G.append(g)
    return G
def licin_jejaring(b, n, tahan=None):
    f = b["f"]; e = np.concatenate([np.stack([f[:, a], f[:, (a+1) % 4]], 1) for a in range(4)]); e = e[e[:, 0] != e[:, 1]]; e = np.concatenate([e, e[:, ::-1]]); m = len(b["p"]); c = np.maximum(np.bincount(e[:, 0], minlength=m), 1)[:, None]; E_ = np.sort(np.concatenate([np.stack([f[:, a], f[:, (a+1) % 4]], 1) for a in range(4)]), 1); u, k = np.unique(E_, axis=0, return_counts=True); tp = np.zeros(m, bool); tp[u[k == 1].ravel()] = 1
    for _ in range(n): q = np.zeros_like(b["p"]); np.add.at(q, e[:, 0], b["p"][e[:, 1]]); b["p"] = np.where(tp[:, None], b["p"], b["p"]*.5+q/c*.5)
def tekan(s, nama, atas, had=.35, dalam=.09):
    """tolak masuk kain yang terlindung di bawah kain lain supaya tidak menembusi ketika bergerak"""
    a = [x for x in s.B if x["nama"] == atas][-1]; S1 = adegan(a["p"], segi3(a["f"])); kp = atas in ("tudung", "hud")
    for b in s.B:
        if b["nama"] in nama: n = normal(b["p"], segi3(b["f"])); p_, n_ = s.turun(b["p"], b["w"], n) if kp else (b["p"], n); r = np.minimum(sinar(S1, p_-n_*.12, n_, 9), sinar(S1, p_-n_*.12, n_*.7+np.array([0, .7, 0]), 9)); k = np.clip((had+.12-r)/.1, 0, 1); b["p"] = b["p"]-n*(dalam*k)[:, None]
def pakai_kepala(s, tudung_warna=None, hud=None, topi_warna=None, muka_warna=None, labuh=2.6):
    K = s.skala_kepala()
    if tudung_warna:
        tambah_tudung(s, "tudung", tudung(K, labuh), tudung_warna, togol=bool(hud), mula=True); tekan(s, ("baju", "gaunpesakit", "gaunpesakit_bawah"), "tudung")
    if hud: tambah_tudung(s, "hud", tudung(s.skala_kepala(("badan", "baju", "gaun", "gaun_bawah")), 1.3, .07, 1.5, .3, cerun0=(.55, .5, .45, .4)), hud, togol=True)
    if topi_warna: V, f, t, d = topi(K); b = s.kain("topi", V, f, t, d, topi_warna, togol=True); b["w"] = berat_kepala(s, V, b["w"])
    if muka_warna:
        V, f, d, P = pelitup(K, s.v); b = s.kain("pelitup", V, f, None, d, muka_warna, togol=True); b["w"][:] = 0; b["w"][:, IB["head"]] = 1
        # tali ke telinga
        for e, i in ((1, -1), (-1, 0)):
            for j, yo in ((1, .12), (-3, -.18)):
                a = P[i, j]; tl = np.array([e*.72*K.H/2.3, K.dagu[1]+K.H*.44+yo, K.zc-.12]); m = (a+tl)/2; m[0] += e*.06; u = np.linspace(0, 1, 9)[:, None]; L = (1-u)**2*a+2*u*(1-u)*m+u*u*tl; r = .014; c = np.array([[0, 1, 0], [e*.7, 0, .7], [0, -1, 0], [-e*.7, 0, -.7]])*r; V2 = (L[:, None]+c[None]).reshape(-1, 3); F2 = np.array([[a_*4+b_, a_*4+(b_+1) % 4, (a_+1)*4+(b_+1) % 4, (a_+1)*4+b_] for a_ in range(8) for b_ in range(4)]); q = s.kain("tali", V2, F2, None, (9, 4), muka_warna, togol=True, set="pelitup"); q["w"][:] = 0; q["w"][:, IB["head"]] = 1
# ---------- senarai watak ----------
MEL = dict(asian=.62, caucasian=.22, african=.16); CIN = dict(asian=.9, caucasian=.1); IND = dict(caucasian=.58, african=.30, asian=.12)
KF = lambda g, a=None: {f"young_lightskinned_{g}_diffuse"+(a or ""): 1}
def pesakit(s, warna="#c9dcea", **o):
    """gaun pesakit; badan di bawah gaun tidak disertakan langsung"""
    gaun(s, warna, "gaunpesakit", togol=False, lengan="pendek", tebal=.10, **o)
    for b in s.B:
        if b["nama"].startswith("gaunpesakit"): b["corak"] = 1
    v = s.v[:13380]; La = WM[:13380][:, [IB[x+e] for x in ("upperarm01.", "upperarm02.", "lowerarm01.", "lowerarm02.", "wrist.") for e in "LR"]+[IB[j+"."+e] for j in JARI for e in "LR"]].sum(1); leher = sendi(s.v, "neck01____head")[1]; lutut = sendi(s.v, "lowerleg01.L____head")[1]; lb = WM[:13380][:, [IB[x+e] for x in ("lowerarm01.", "lowerarm02.", "wrist.") for e in "LR"]+[IB[j+"."+e] for j in JARI for e in "LR"]].sum(1); s.hapus |= set(np.where((lb < .1) & (v[:, 1] < leher-.02) & (v[:, 1] > lutut-.1))[0])
M3 = lambda g, t, w: {f"{t}_lightskinned_{g}_diffuse": 1-w, f"{t}_darkskinned_{g}_diffuse": w}
def aina():
    s = Watak("aina", jantina=0, umur=30, etnik=MEL, otot=.45, berat=.5, tinggi=.57, lain={"cheek/*-cheek-volume-incr": .25, "eyes/*-eye-scale-incr": .25, "mouth/mouth-upperlip-volume-incr": .2, "head/head-oval": .5, "nose/nose-width1-decr": .2, "eyes/*-eye-bag-decr": .5})
    s.muka(tek_kulit("aina", {"young_lightskinned_female_diffuse2": .78, "young_darkskinned_female_diffuse": .22}, [1.0, .955, .90]), "eyebrow001"); skrub(s, "l", "#1f6f86", lengan_panjang="#f1f3f4"); kasut(s); s.badan(); gaun(s, "#2f7f8c"); sarung(s); pakai_kepala(s, "#f0f2f5", hud="#4b93a6", muka_warna="#9fd0e0"); s.rekod()
def farid():
    s = Watak("farid", jantina=1, umur=29, etnik=MEL, otot=.5, berat=.47, tinggi=.53, lain={"chin/chin-width-incr": .2, "head/head-oval": .3, "nose/nose-width2-incr": .15})
    s.muka(tek_kulit("farid", {"young_lightskinned_male_diffuse2": .7, "young_darkskinned_male_diffuse": .3}, [1.0, .95, .89]), "eyebrow009"); skrub(s, "l", "#22518c"); kasut(s, "shoes05", "#e9ecee"); s.badan(); s.rambut("short01", [24, 21, 20]); gaun(s, "#2f7f8c"); sarung(s); pakai_kepala(s, topi_warna="#5b9bd0", muka_warna="#9fd0e0"); s.rekod()
def kumar():
    s = Watak("kumar", jantina=1, umur=46, etnik=IND, otot=.5, berat=.55, tinggi=.52, lain={"nose/nose-hump-incr": .25, "head/head-rectangular": .3})
    s.muka(tek_kulit("kumar", M3("male", "middleage", .55), [1, .95, .9]), "eyebrow009"); skrub(s, "l", "#2c7a6b"); kasut(s, "shoes05", "#dfe4e6"); s.badan(); s.rambut("short04", [30, 27, 26]); gaun(s, "#2a7c74"); sarung(s); pakai_kepala(s, topi_warna="#3f9488", muka_warna="#a9d8e4"); s.rekod()
def meiling():
    s = Watak("meiling", jantina=0, umur=36, etnik=CIN, otot=.45, berat=.45, tinggi=.55, lain={"head/head-round": .2, "eyes/*-eye-epicanthus-in": .3, "nose/nose-flaring-decr": .2})
    s.muka(tek_kulit("meiling", {"young_lightskinned_female_diffuse3": .9, "young_darkskinned_female_diffuse": .1}, [1, .95, .90]), "eyebrow001"); skrub(s, "l", "#5a4a8c"); kasut(s, "shoes05", "#f3f4f4"); s.badan(); s.rambut("ponytail01", [34, 27, 25]); gaun(s, "#2f7f8c"); sarung(s); pakai_kepala(s, topi_warna="#8f80c0", muka_warna="#b9dce8"); s.rekod()
def hassan():
    s = Watak("hassan", jantina=1, umur=70, etnik=MEL, otot=.4, berat=.52, tinggi=.5, lain={"head/head-oval": .3, "mouth/mouth-angles-down": .1})
    s.muka(tek_kulit("hassan", M3("male", "old", .32), [1, .95, .89]), "eyebrow009"); pesakit(s); s.badan(); s.rambut("short01", [150, 148, 146]); pakai_kepala(s, topi_warna="#a9cfe2"); s.rekod()
def priya():
    s = Watak("priya", jantina=0, umur=44, etnik=IND, otot=.45, berat=.6, tinggi=.55, lain={"cheek/*-cheek-volume-incr": .3})
    s.muka(tek_kulit("priya", M3("female", "middleage", .5), [1, .95, .90]), "eyebrow001"); pesakit(s, "#d6e3ea"); s.badan(); s.rambut("long01", [28, 23, 22]); pakai_kepala(s, topi_warna="#a9cfe2"); s.rekod()
def jason():
    s = Watak("jason", jantina=1, umur=27, etnik=CIN, otot=.55, berat=.48, tinggi=.58, lain={"head/head-oval": .2, "eyes/*-eye-epicanthus-in": .25})
    s.muka(tek_kulit("jason", {"young_lightskinned_male_diffuse3": .94, "young_darkskinned_male_diffuse": .06}, [1, .96, .91]), "eyebrow009"); pesakit(s, "#cfe0e6"); s.badan(); s.rambut("short02", [30, 25, 23]); pakai_kepala(s, topi_warna="#a9cfe2"); s.rekod()
def salmah():
    s = Watak("salmah", jantina=0, umur=62, etnik=MEL, otot=.4, berat=.66, tinggi=.52, lain={"cheek/*-cheek-volume-incr": .3, "head/head-round": .3})
    s.muka(tek_kulit("salmah", M3("female", "old", .28), [1, .955, .90]), "eyebrow001"); pesakit(s, "#cddde8"); s.badan(); pakai_kepala(s, "#8a5a78"); s.rekod()
S_ = dict(aina=aina, farid=farid, kumar=kumar, meiling=meiling, hassan=hassan, priya=priya, jason=jason, salmah=salmah)
if __name__ == "__main__":
    for n in PILIH or S_: S_[n]()
