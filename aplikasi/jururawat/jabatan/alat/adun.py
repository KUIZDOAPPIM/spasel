"""Runut bunyi 'Empat Jabatan, Satu Pesakit': guna enjin ../../../alam-dan-manusia/alat/adun_kertas.py, kesan bunyi ikut babak ini.
python adun.py <kerja> bunyi | kod <keluaran.mp4>"""
import os, sys
os.environ["VID"] = "jabatan"; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../alam-dan-manusia/alat"))
import numpy as np, adun_kertas as Q
from adun_kertas import nada, urut, kertas, ketuk, BB, SR, n
Q.BENIH, Q.PENUH, Q.SEPI = 8, ("buka", "ingat", "banding", "tutup"), ("k1", "k2", "k3", "k4")
Q.AK = [(36, (60, 64, 67)), (43, (59, 62, 67)), (45, (60, 64, 69)), (41, (60, 65, 69)), (36, (60, 64, 67)), (40, (59, 64, 67)), (41, (60, 65, 69)), (43, (59, 62, 67))]  # C G Am F | C Em F G
bip = lambda f=988, d=.09: nada(f, d, ((1, 1),), 9)*np.minimum(1, np.arange(int(d*SR))/120)
def kesan():
    o = np.zeros(n+4*SR); A = {b["id"]: b for b in BB}; a = lambda i, j: A[i]["L"][j]["a"]
    def w(i, j, p): return next((k[1] for k in A[i]["L"][j]["kata"] if k[0].lower().startswith(p)), a(i, j))
    def s(t, x, g): i = max(0, round(t*SR)); o[i:i+len(x)] += x[:max(0, len(o)-i)]*g
    for q, b in enumerate(BB):
        if q: s(b["a"]-.62, kertas(.7, q, 3000), .2); s(b["a"]+.02, kertas(.6, q+20, 3600), .15)
        if b["id"][0] == "s":
            s(b["a"]+.55, kertas(.5, q+40, 2600), .14); s(b["a"]+1.1, ketuk(q), .2)
            for j, l in enumerate(b["L"][1:], 1):
                s(l["a"]-.62, kertas(.4, q*9+j, 2700), .17); s(l["a"]-.3, kertas(.35, q*9+j+50, 3600), .13)
                if j < len(b["L"])-1: s(l["a"]-.05, ketuk(j), .2); s(l["a"], nada([784, 880, 988, 1047, 1175, 1318][j-1], .7), .035)
                else: [s(k[1]-.08, ketuk(i), .22) for i, k in enumerate(l["kata"][1:7])]
    s(.1, kertas(.5, 9), .14); s(.4, urut([784, 988, 1175, 1568], .09, 1), .045)
    [s(w("buka", 2, p)-.25, ketuk(i), .24) for i, p in enumerate(("sebelum", "semasa", "selepas"))]; [(s(w("buka", 3, p)-.4, kertas(.3, 60+i), .18), s(w("buka", 3, p)-.1, nada([784, 988, 1175, 1568][i], .7), .045)) for i, p in enumerate(("peisyen", "emergency", "autpeisyen", "intensive"))]
    for i, p in enumerate(("memastikan",)*4): s(w("sA", 3, p)-.1+i*.38, ketuk(i), .22); s(w("sA", 3, "sudah")-.3+i*.22, nada(1318+i*90, .4), .035)
    [s(w("sA", 4, p)-.15, ketuk(i), .2) for i, p in enumerate(("sejarah", "keadaan", "keperluan"))]
    def degup(t, z, j=1.05, g=.016):
        while t < z: s(t, bip(), g); t += j
    degup(a("sA", 5)+.3, A["sA"]["L"][5]["z"]); degup(a("sB", 2)+.1, a("sB", 2)+2, .55, .018); degup(a("sB", 2)+2.2, A["sB"]["L"][2]["z"]+.2)
    [s(a("sB", 3)+.2+i*.571, nada(64, .2, ((1, 1), (2, .3)), 20), .1) for i in range(8)]                        # denyut resusitasi
    [s(w("sB", 4, "menyelaras")-.2+i*.13, nada(1250 if i % 2 else 1000, .12, ((1, 1),), 10), .022) for i in range(6)]; s(w("sB", 5, "maklumat")-.1, kertas(.9, 77, 3300), .22)
    s(w("sC", 1, "day")-.1, urut([988, 1318]), .045); [s(w("sC", 3, p)-.1, ketuk(i), .2) for i, p in enumerate(("pembedahan", "penjagaan"))]; s(w("sC", 5, "pulang")-.25, urut([784, 988, 1318]), .045)
    degup(a("sD", 1)+.3, A["sD"]["L"][1]["z"]); degup(a("sD", 2)+.2, A["sD"]["L"][2]["z"]+.3); [s(a("sD", 3)+.5+i*2.62, kertas(1.1, 88+i, 900), .06) for i in range(2)]; degup(a("sD", 5)+.3, A["sD"]["L"][5]["z"])
    [s(a("banding", j)+.12, ketuk(j), .24) for j in range(1, 5)]
    [s(k[1]-.12, ketuk(i), .24) for i, k in enumerate(A["ingat"]["L"][1]["kata"])]; s(A["ingat"]["L"][1]["z"]-.1, urut([988, 1175, 1568]), .05); [s(w("ingat", 2, p)-.2, nada([784, 988, 1175, 1318][i], .6), .04) for i, p in enumerate(("peisyen", "emergency", "autpeisyen", "intensive"))]
    for k in ("k1", "k2", "k3", "k4"): z = A[k]["L"][0]["z"]; [s(z+.3+i*1.1, nada([784, 880, 988][i], .6), .06) for i in range(3)]; s(a(k, 1)-.15, urut([1175, 1480, 1760, 2349]), .055)
    s(a("tutup", 1)-.1, urut([784, 988, 1175, 1568, 1976], .08, 1.3), .05); return o[:n]
Q.kesan = kesan; dict(bunyi=Q.bunyi, kod=Q.kod)[Q.MOD]()
