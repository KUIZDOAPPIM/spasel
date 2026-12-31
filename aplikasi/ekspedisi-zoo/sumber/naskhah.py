"""Naskhah dan susunan masa. Matematik Tahun 1, Aktiviti 2: Ekspedisi Zoo. Bilangan haiwan mengikut arahan guru (jumlah 32)."""
C, M = "cikgu", "zafri"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
# watak: suara, kadar %, nada Hz, nisbah sampel semula (>1 = lebih muda)
SUARA = dict(cikgu=(Y, -8, 6, 1), zafri=(O, -20, 18, 1.26))
# kod, sebutan, bilangan (susunan ini dipakai di semua babak)
HAIWAN = [("si", "singa", 3), ("zi", "zirafah", 3), ("ga", "gajah", 4), ("mo", "monyet", 5), ("it", "itik putih", 5), ("an", "anak itik kuning", 6), ("ze", "zebra", 6)]
AK = ("", "satu", "dua", "tiga", "empat", "lima", "enam"); KP = lambda s: s[0].upper()+s[1:]; JUM = sum(q[2] for q in HAIWAN); assert JUM == 32
B = [("b0", C, "Selamat datang, ke Ekspedisi Zoo!"), ("b1", M, "Hai, kawan-kawan! Apa khabar?"), ("b2", M, "Hari ini, kita akan pergi meneroka zoo!"), ("b3", M, "Wah! Banyaknya haiwan di sini!"), ("b4", M, "Jom kita kenali haiwan, dan belajar mengira bersama-sama!"),
     ("m1", C, "Misi satu. Kenali haiwan!"), *[(f"h{k}", C, f"Ini ialah, {n}!") for k, n, _ in HAIWAN],
     ("m2", C, "Misi dua. Jom membilang!"), *[q for k, n, j in HAIWAN for q in [(f"g{k}", M, f"Jom kira {n}!"), *[(f"{k}{i}", M, KP(AK[i])+"!") for i in range(1, j+1)], (f"j{k}", C, f"Jumlah {n}, ialah {AK[j]} ekor!")]],
     ("m3", C, "Misi tiga. Cabaran, jom kira!"), ("c1", M, "Kawan-kawan, sudah bersedia? Jom!"),
     ("m4", C, "Misi empat. Jumlah semua haiwan!"), ("t0", C, "Jom kita campurkan semua haiwan."), ("t1", C, "Tiga, tambah tiga, tambah empat, tambah lima, tambah lima, tambah enam, tambah enam."), ("t2", C, "Bersamaan, tiga puluh dua!"), ("t3", M, "Wow! Terdapat tiga puluh dua ekor haiwan di zoo ini!"),
     ("z1", M, "Tahniah, kawan-kawan! Kamu semua memang hebat!"), ("z2", M, "Hari ini, kita sudah belajar mengenali haiwan, menyebut nama haiwan, dan membilang jumlah haiwan."), ("z3", M, "Jumpa lagi, dalam pengembaraan akan datang!"), ("z4", C, "Jom belajar sambil bermain, bersama Cikgu Syazon!", "Jom belajar sambil bermain, bersama Cikgu Syazone!")]
LEPAS = [*[(f"n_{i}", M, KP(AK[i])+"!") for i in range(1, 7)], *[(f"d_{k}", C, f"Di manakah {n}? Tekan gambarnya.") for k, n, _ in HAIWAN], *[(f"y_{k}", C, f"Betul! Ini ialah {n}!") for k, n, _ in HAIWAN], *[(f"s_{k}", C, f"Giliran kamu! Sentuh, dan kira {n}.") for k, n, _ in HAIWAN], *[(f"k_{k}", C, f"Pandai! Jumlah {n}, ialah {AK[j]} ekor!") for k, n, j in HAIWAN],
    *[(f"q_{k}", C, f"Berapa ekor {n}, yang ada di sini?") for k, n, _ in HAIWAN], *[(f"a_{k}", C, f"Jawapannya ialah, {AK[j]} ekor {n}!") for k, n, j in HAIWAN], ("q_32", C, "Berapakah jumlah semua haiwan di zoo ini?"), ("a_32", C, "Jawapannya ialah, tiga puluh dua ekor haiwan!"),
    ("hebat", M, "Hebat!"), ("cubaN", C, "Tak mengapa! Cuba lagi."), ("takapa", C, "Tak mengapa! Mari kita kira bersama-sama!"), ("m_7", C, "Hebat! Semua jawapan kamu betul!"), ("m_4", C, "Bagus! Teruskan usaha!"), ("m_0", C, "Tak mengapa! Jom cuba lagi!"), ("syabas", M, "Tahniah! Kamu memang hebat!")]
TAMBAH = []
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    # 1 pembukaan: pintu gerbang, tajuk, maskot, kamera masuk ke zoo
    v("buka"); b("b0"); c("b0", 2.0); w(1.5); b("b1"); c("b1", .7); w(.3); b("b2"); c("b2", .1); w(.6); b("b3"); c("b3", .3); w(1.2); b("b4"); c("b4", .2); w(1.2)
    # 2 misi 1: setiap haiwan ada cara muncul sendiri; nama disebut selepas haiwan kelihatan
    for i, (k, _, _) in enumerate(HAIWAN):
        v("kenal"+k)
        if not i: b("m1"); c("m1", .7); w(.7)
        b("h"+k); c("h"+k, (1.9, 2.1, 2.5, 2.0, 1.9, 2.0, 2.0)[i]); w(3.0 if k in ("si", "ga") else 2.5)
    # 3 misi 2: membilang satu demi satu
    for i, (k, _, j) in enumerate(HAIWAN):
        v("kira"+k)
        if not i: b("m2"); c("m2", .7); w(.7)
        b("g"+k); c("g"+k, .5 if i else .3); w(.55)
        for q in range(1, j+1): b(f"{k}{q}"); c(f"{k}{q}", .30); w(.62)
        w(.2); b("j"+k); c("j"+k, .25); w(1.9)
    # 4 misi 3
    v("cabar"); b("m3"); c("m3", .8); w(.4); b("c1"); c("c1", .3); w(.9)
    # 5 misi 4
    v("jumlah"); b("m4"); c("m4", .8); w(.4); b("t0"); c("t0", .3); w(.5); b("t1"); c("t1", .3); w(.6); b("t2"); c("t2", .3); w(1.0); b("t3"); c("t3", .3); w(2.4)
    # 6 penutup
    v("tutup"); b("z1"); c("z1", .9); w(.5); b("z2"); c("z2", .3); w(.6); b("z3"); c("z3", .3); w(.6); b("z4"); c("z4", .4); w(3.8)
    # latar bergelung untuk aktiviti dan soalan
    for k, _, _ in HAIWAN: loop("latar"+k, 4)
    loop("pesta", 6)
