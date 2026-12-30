"""Kesan bunyi setiap babak. Ayam jantan, ayam betina, reban, itik, beruang, kambing, kuda dan kucing ialah rakaman sebenar (bunyi/LESEN.md);
anak ayam, sayap, rimba dan cawan kertas disintesis. python bunyi_babak.py KERJA APLIKASI -> media/kesan/<haiwan>.mp3 untuk papan bunyi dan permainan."""
import os, numpy as np
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bunyi")
R = np.random.default_rng(46)
def rakaman(Y, n, d=None, a=0, hp=120, naik=.01, turun=.12):   # mono, 48 kHz, puncak 1, dengung rendah dibuang
    import soundfile as sf
    from scipy.signal import resample_poly, butter, sosfiltfilt
    from math import gcd
    x, f = sf.read(f"{D}/{n}.ogg", always_2d=True); x = x.mean(1); g = gcd(f, Y.SR); x = resample_poly(x, Y.SR//g, f//g); x = sosfiltfilt(butter(4, hp, "high", fs=Y.SR, output="sos"), x)
    x = x[int(a*Y.SR):]; x = x[:int(d*Y.SR)] if d else x; x = x.copy(); i, j = int(naik*Y.SR), min(len(x), int(turun*Y.SR)); x[:i] *= np.linspace(0, 1, i); x[-j:] *= np.linspace(1, 0, j); return x/np.abs(x).max()
def ciap(Y, f=3300):   # anak ayam: "ciap" pendek, naik kemudian turun
    d = .15; u = Y.T(d); p = 2*np.pi*np.cumsum(f*(1+.30*np.sin(np.pi*u/d)-.12*u/d))/Y.SR; return (np.sin(p)+.22*np.sin(2*p))*np.sin(np.pi*u/d)**.7*(1-.25*u/d)
def cawan(Y, d=.30, f0=255):   # span melekat-gelincir pada benang: deretan denyut kasar yang diperkuat oleh cawan (resonans)
    from scipy.signal import iirpeak, lfilter
    n = int(d*Y.SR); u = np.arange(n)/Y.SR; f = f0*(1+.75*np.sin(np.pi*np.clip(u/d*1.15, 0, 1))-.25*u/d); p = np.cumsum(f*(1+.035*np.interp(u, np.linspace(0, d, 26), R.normal(size=26))))/Y.SR
    x = np.where(np.diff(np.floor(p), prepend=0) > 0, 1., 0.)*(1+.25*R.normal(size=n)); x += .05*R.normal(size=n)*(np.mod(p, 1) < .4); y = sum(g*lfilter(*iirpeak(q, Q, fs=Y.SR), x) for q, Q, g in ((620, 5, 1), (1250, 7, .9), (2350, 8, .55), (3600, 9, .25)))
    e = np.minimum(1, u*130)*np.minimum(1, (d-u)*26)*(.55+.45*np.sin(np.pi*u/d)); y *= e; return y/np.abs(y).max()
def kepak(Y): d = .17; u = Y.T(d); return Y.bp(R.normal(size=len(u)), 180, 1500)*np.sin(np.pi*u/d)**2
def gelung(Y, x, d): f = int(.6*Y.SR); n = int(d*Y.SR); y = x[:n].copy(); w = np.linspace(0, 1, f); y[:f] = x[:f]*np.sqrt(w)+x[n:n+f]*np.sqrt(1-w); return y
def kesan(J, Y):
    B, K, V = J["babak"], J["klip"], {q[0]: q[1:] for q in J["video"]}; SR = Y.SR; L = []; kt = lambda i, w: next(a for q, a, b in K[i]["kata"] if q.lower().startswith(w)); T = lambda i: K[i]["tamat"]
    A = {n: rakaman(Y, n) for n in ("ayam_jantan", "ayam_betina", "itik", "beruang", "kambing", "kuda", "kucing")}; reban = rakaman(Y, "reban", hp=420)
    def rimba(i, g=.035, b=1, a=None, z=None):   # desir daun dan burung jauh
        a = V[i][0] if a is None else a; z = V[i][1] if z is None else z; n = int((z-a+.7)*SR); u = np.arange(n)/SR; L.append((gelung(Y, Y.bp(R.normal(size=n), 700, 4200)*(.6+.4*np.sin(2*np.pi*u*max(1, round((z-a)/5))/(z-a))), z-a), a, g))
        if b:
            for t in np.arange(a+.5, z-1, 2.3/b): f = R.uniform(2700, 3900); p = R.uniform(-.8, .8); [L.append((Y.cicip(f*R.uniform(.92, 1.08), R.uniform(.07, .14), R.uniform(-.3, .4)), float(t+j*.15), .035, p)) for j in range(int(R.integers(2, 5)))]
    langkah = lambda a, b, s, g=.10: [L.append((Y.langkah(), float(t), g, (-.2, .2)[i % 2])) for i, t in enumerate(np.arange(a, b, s))]
    kok = lambda ts, g=.55: [L.append((cawan(Y, R.uniform(.26, .32), R.uniform(235, 275)), t, g, 0)) for t in ts]
    potong = lambda x, d: (lambda y: y*np.minimum(1, (len(y)-np.arange(len(y)))/(.25*SR)))(x[:int(d*SR)].copy())
    # pembukaan
    a, b = V["buka"]; rimba("buka", .045, 1.3); L += [(Y.desir(.8, 400, 5000), a+.3, .13), (Y.kilau(9, 1175), a+.8, .12), (A["kambing"], B["b1"]-2.75, .22, -.4), (potong(A["itik"], 1.0), B["b1"]-1.7, .13, .3), (Y.kilau(8, 1319), kt("b1", "misteri"), .08), (Y.desir(.5), B["b2"]-.1, .09), (Y.kilau(6, 1568), kt("b2", "penyiasat"), .08)]
    m = T("b4")+.1; L += [(Y.pop(420+90*i, .16), m+.18*i, .18, (0, -.5, .5)[i]) for i in range(3)]+[(Y.kilau(7, 988), m+.6, .10)]
    a, b = V["tapak"]; rimba("tapak"); L += [(Y.desir(.6), a+.05, .11), (Y.kilau(9, 1047), T("t1")-.2, .12), (potong(A["kambing"], .7), T("t2")+.1, .14, -.4)]
    # lima tapak: bunyi pemilik dimainkan selepas penerangan
    for i, (n, d, g) in enumerate((("beruang", 1.45, .42), ("kambing", .7, .42), ("ayam_betina", 1.4, .40), ("itik", 1.4, .36), ("kuda", 1.45, .34)), 1):
        a, b = V[f"K{i}"]; w = dict(beruang="beruang", kambing="kambing", ayam_betina="ayam", itik="itik", kuda="kuda")[n]; t1 = kt(f"a{i}", w)-.35; t2 = next(q for s, q, _ in K[f"a{i}"]["kata"] if s.lower().startswith(("ada", "kukunya", "jarinya")))-.25
        rimba(f"K{i}", .03, 0); L += [(Y.kilau(5, 880), a+.15, .09), (Y.desir(.4), t1-.1, .08), (Y.pop(620, .13), t2+.3, .16), (potong(A[n], d), T(f"a{i}")+.05, g)]; langkah(t1+.2, t2-.9, (.42, .30, .17, .24, .30)[i-1], (.20, .11, .06, .10, .18)[i-1])
    rimba("kenal"); L += [(A["kambing"], T("t3")+.35, .26, -.3), (Y.kilau(6, 1175), kt("t3", "mengenali"), .07)]
    a, b = V["tekaV"]; L += [(Y.boing(), a+t, .10) for t in (.2, 1.0)]+[(Y.kilau(9, 1175), T("t4")-.1, .13), (Y.pop(560, .14), a+.1, .13)]
    # pergerakan haiwan
    a, b = V["haiwan"]; rimba("haiwan", .035, .7); L += [(Y.kilau(8, 1175), T("h0")-.1, .11)]+[(Y.desir(.45), B[f"h{i}"]-.12, .09) for i in range(1, 6)]
    langkah(B["h1"]+.2, B["h2"]-.1, .22, .06); L += [(A["ayam_betina"], T("h1")+.15, .32)]; langkah(B["h2"]+.2, B["h3"]-.1, .36, .10); L += [(potong(A["itik"], 1.1), T("h2")+.05, .30)]; L += [(potong(A["kucing"], 1.5), T("h3")+.35, .34)]
    j = B["h4"]+2.275; langkah(B["h4"]+.1, j-.45, .155, .24); L += [(Y.desir(.7, 300, 3000), j-.4, .15), (Y.langkah(), j+.42, .50), (Y.langkah(), j+.50, .34), (potong(A["kuda"], 1.45), j+.55, .30)]
    L += [(kepak(Y), t, .26, .2*np.sin(t)) for t in np.arange(B["h5"]+.1, b-.1, .314)]
    a, b = V["bangun"]; L += [(Y.boing(), kt("m1", "bangun")+q, .11) for q in (0, .5)]+[(Y.kilau(8, 1175), T("m1")-.1, .10)]
    # tiru bersama (gelung 4 saat): detak mudah diikut
    for i in (1, 2, 3, 4): a = V[f"tiru{i}"][0]; L += [(Y.tepuk(), a+.06+q, .10, .3*(-1)**int(q)) for q in range(4)]
    a = V["tiru1"][0]; langkah(a+.03, a+3.9, .5, .10); L += [(potong(A["ayam_betina"], 1.4), a+1.0, .28)]; a = V["tiru2"][0]; langkah(a+.03, a+3.9, .5, .12); L += [(potong(A["itik"], 1.3), a+1.0, .24)]
    a = V["tiru3"][0]; L += [(Y.boing(), a+.05+q, .13) for q in range(4)]; a = V["tiru4"][0]; L += [(kepak(Y), a+.04+q/3, .24) for q in range(12)]
    # kok, kok, kok
    a, b = V["ladang"]; n = int((b-a)*SR); L += [(np.tile(reban, 3)[:n], a, .050), (A["ayam_jantan"], B["f0"]+.35, .62), (Y.desir(.5), a+2.2, .07)]; L += [(potong(A["ayam_jantan"], 1.84), T("f2")+.25, .66)]
    L += [(potong(A["ayam_betina"], 1.45), B["f1"]+.10, .60), (Y.kilau(6, 1175), B["f1"]+2.0, .06)]
    for q in np.arange(T("f3")+.05, B["f4"]-.25, .135): L.append((ciap(Y, R.uniform(3000, 3700)), float(q), R.uniform(.20, .32), R.uniform(-.7, .7)))
    L += [(potong(A["ayam_betina"], 1.45), T("f4")+.08, .60), (potong(A["ayam_betina"], .9), T("f4")+1.70, .50)]
    a, b = V["ayamL"]; n = int((b-a+.7)*SR); L.append((gelung(Y, np.tile(reban, 2)[:n], b-a), a, .10))
    # eksperimen
    a, b = V["bahan"]; L += [(Y.kilau(9, 1047), T("e1")-.2, .11)]+[(Y.pop(440+70*i, .15), kt("e2", w)-.02, .20, (-.5, -.2, .2, .5)[i]) for i, w in enumerate(("cawan", "benang", "klip", "span"))]
    a, b = V["L1"]; tb = kt("g1", "tebuk"); L += [(Y.blok(), tb+(i+.5)*1.75/3, .20) for i in range(3)]+[(Y.desir(1.6, 300, 1800), b-4.0, .06), (Y.pop(620, .13), b-1.3, .16)]
    a, b = V["L2"]; L += [(Y.desir(.55, 900, 4000), t, .05) for t in np.arange(kt("g2", "ikat")+.2, b-3.6, .62)]+[(Y.pop(560, .14), b-3.4, .17), (Y.klik(1500), b-1.9, .12), (Y.kilau(6, 1319), b-.95, .09)]
    a, b = V["L3"]; c = kt("g3", "lembapkan"); L += [(Y.pop(q, .12), c+.36+.12*i, .18) for i, q in enumerate((330, 420, 280, 500))]+[(Y.ombak(1.6), c+.4, .09)]+[(Y.pop(R.uniform(800, 1300), .07), t, .12, R.uniform(-.3, .3)) for t in np.arange(c+2.4, b-.4, .37)]
    a, b = V["L4"]; c = kt("g4", "kepitkan"); L += [(Y.desir(.5, 300, 1500), c+.1, .06), (Y.pop(520, .15), c+1.5, .18), (Y.kilau(6, 1175), c+2.1, .08)]
    s0 = kt("g5", "sentapkan"); L.append((cawan(Y, .42, 190), s0+.06, .30, 0)); kok([T("g5")+q for q in (.35, 1.3, 2.25, 3.2, 4.15)], .60)
    a, b = V["cubaV"]; rimba("cubaV", .025, 0); kok([a+q for q in (.35, 1.05, 1.75)], .58); kok([T("e3")+.05], .42); L += [(Y.kilau(6, 1319), T("e3")+.2, .07)]+[(Y.pop(480+80*i, .13), kt("e4", w), .13) for i, w in enumerate(("benang", "saiz", "cara"))]
    a, b = V["kuizV"]; L += [(Y.desir(.6, 700, 6000), a+.1, .11), (Y.kilau(9, 1047), T("k1")-.1, .13)]+[(Y.boing(), a+t, .09) for t in (.3, 1.1)]
    rimba("fikir", .03, 0); a = V["betul"][0]; L += [(Y.tepuk(), a+.2+.33*i, .10, (-1)**i*.3) for i in range(8)]; rimba("salahV", .02, 0)
    a, b = V["tutup"]; rimba("tutup", .03, .5); L += Y.tahniah(a+.2, .20)+Y.tepukan(a+.3, 2.0, .12); m1, m2, m3 = kt("z2", "mengenali")-.25, kt("z2", "meniru")-.25, kt("z2", "menghasilkan")-.25
    L += [(Y.pop(440+60*i, .13), m1+(m2-m1)*i/5+.05, .15) for i in range(5)]+[(kepak(Y), t, .20) for t in np.arange(m2+.1, m3-.1, .37)]; kok(np.arange(m3+.02, max(m3+2.6, T("z2")-.2)-.3, .8), .30)
    L += Y.tahniah(B["z3"]+.1, .16); z = B["z4"]; L += [(Y.desir(.8, 500, 7000), z, .13), (Y.kilau(9, 1175), z+.8, .14), (A["ayam_jantan"], z+1.5, .30, .3), (potong(A["itik"], 1.0), z+3.4, .16, -.3)]+Y.tahniah(z+.2, .22)+Y.tepukan(z+.3, 4.6, .15)
    return L
if __name__ == "__main__":
    import sys, subprocess, soundfile as sf
    K, APP = sys.argv[1:3]; sys.path.insert(0, f"{D}/../../../enjin/audio"); import bunyi as Y
    def simpan(n, x, kuat=.8): x = np.asarray(x)*kuat/np.abs(x).max(); w = f"{K}/k_{n}.wav"; sf.write(w, x, Y.SR); subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w, "-c:a", "libmp3lame", "-b:a", "112k", f"{APP}/media/kesan/{n}.mp3"], check=True); print(n, round(len(x)/Y.SR, 2), "s")
    for n, f, d in (("jantan", "ayam_jantan", None), ("ayam", "ayam_betina", None), ("itik", "itik", 1.8), ("beruang", "beruang", 2.4), ("kambing", "kambing", None), ("kuda", "kuda", None), ("kucing", "kucing", None)): simpan(n, rakaman(Y, f, d))
    simpan("anak", Y.campur(int(1.7*Y.SR), [(ciap(Y, R.uniform(3000, 3700)), t, R.uniform(.6, 1), R.uniform(-.5, .5)) for t in np.arange(.02, 1.45, .165)]), .55); simpan("cawan", np.r_[cawan(Y), np.zeros(2400)], .85)
