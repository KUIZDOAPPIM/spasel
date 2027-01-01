"""Naskhah dan susunan masa. Matematik, Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Berhati-hati), muka surat 57: Aktiviti 1 Mencari Harta Karun.
Harta karun = peralatan perlindungan diri; bilangan dalam jadual (4, 5, 3, 2, 0) mengikut buku teks."""
C, H, L, D = "cikgu", "haziq", "lina", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -7, 8, 1), haziq=(O, -20, 16, 1.25), lina=(Y, -20, 14, 1.18), bersama=(O, -22, 16, 1.24))
NO = ("sifar", "satu", "dua", "tiga", "empat", "lima"); bil = lambda n: ", ".join(NO[1:n+1]).capitalize()+"."
ALAT = [("topi", "Topi keledar", 4), ("but", "But", 5), ("sarung", "Sarung tangan", 3), ("peti", "Peti pertolongan cemas", 2), ("ring", "Pelampung", 0)]
B = [("b1", C, "Hai adik-adik! Jom kita mencari harta karun!"), ("b2", H, "Harta karun? Mana, mana?"), ("b3", C, "Harta karun kita hari ini ialah peralatan perlindungan diri."), ("b4", D, "Mencari harta karun!"),
     ("a0", C, "Peralatan perlindungan diri menjaga badan kita."), ("a1", C, "Topi keledar. Ia melindungi kepala."), ("a2", C, "But. Ia melindungi kaki."), ("a3", C, "Sarung tangan. Ia melindungi tangan."), ("a4", C, "Peti pertolongan cemas. Ada ubat untuk merawat luka."), ("a5", C, "Pelampung. Ia membantu kita terapung di dalam air."),
     ("r0", C, "Bilakah kita perlukan peralatan ini?"), ("r1", C, "Semasa berbasikal, pakai topi keledar."), ("r2", C, "Semasa mendaki bukit, pakai but dan sarung tangan."), ("r3", L, "Jangan lupa peti pertolongan cemas!"), ("r4", C, "Semasa bermain air, gunakan pelampung, dan mesti ada orang dewasa."),
     ("h0", C, "Jom cari harta karun di rumah!"), ("n1", H, "Topi keledar!"), ("m1", C, bil(4)), ("t1", C, "Ada empat topi keledar."), ("n2", L, "But!"), ("m2", C, bil(5)), ("t2", C, "Ada lima pasang but."), ("n3", H, "Sarung tangan!"), ("m3", C, bil(3)), ("t3", C, "Ada tiga pasang sarung tangan."),
     ("n4", L, "Peti pertolongan cemas!"), ("m4", C, bil(2)), ("t4", C, "Ada dua peti pertolongan cemas."), ("n5", H, "Pelampung? Tidak ada!"), ("t5", C, "Bilangannya sifar."),
     ("p0", C, "Sekarang, jom hasilkan piktograf!"), ("p1", C, "Satu bintang mewakili satu alat."), ("p2", C, "Topi keledar, empat bintang."), ("p3", C, "But, lima bintang."), ("p4", C, "Sarung tangan, tiga bintang."), ("p5", C, "Peti pertolongan cemas, dua bintang."), ("p6", C, "Pelampung, tiada bintang. Sifar."),
     ("k0", C, "Mari kongsi dapatan kita!"), ("k1", H, "But paling banyak. Ada lima!"), ("k2", L, "Pelampung paling sedikit. Sifar!"), ("k3", C, "Jumlah semuanya, empat belas."), ("k4", C, "Bagaimana pula di rumah adik-adik? Jom cari dan kira!"),
     ("c0", C, "Jom uji minda! Ada lima soalan."),
     ("z1", C, "Syabas, adik-adik!"), ("z2", C, "Hari ini kita sudah mencari, mengira dan menghasilkan piktograf."), ("z3", C, "Ingat! Pakai peralatan perlindungan diri supaya kita selamat."), ("z4", D, "Saya sihat, saya selamat!")]
# padanan: alat dan bahagian badan atau keadaan yang dilindungi
PAD = [("topi", "Kepala."), ("but", "Kaki."), ("sarung", "Tangan."), ("peti", "Luka."), ("ring", "Di dalam air.")]
KUIZ = [("Berapakah bilangan topi keledar?", ("Tiga", "Empat", "Lima"), 1, "Ada empat topi keledar."), ("Alat manakah yang paling banyak?", ("But", "Sarung tangan", "Topi keledar"), 0, "But paling banyak, iaitu lima."),
        ("Berapakah bilangan pelampung?", ("Dua", "Satu", "Sifar"), 2, "Tiada pelampung. Bilangannya sifar."), ("Alat manakah yang ada tiga bintang?", ("Peti pertolongan cemas", "Sarung tangan", "But"), 1, "Sarung tangan ada tiga bintang."),
        ("Kamu mahu berbasikal. Apakah yang perlu kamu pakai?", ("Topi keledar", "Pelampung", "Selipar"), 0, "Pakai topi keledar semasa berbasikal.")]
NL = NO+("enam", "tujuh", "lapan", "sembilan", "sepuluh")
TEKA = [("Alat manakah yang melindungi kepala?", "Betul! Topi keledar melindungi kepala."), ("Alat manakah yang melindungi tangan?", "Betul! Sarung tangan melindungi tangan."), ("Alat manakah yang membantu kita terapung di dalam air?", "Betul! Pelampung membantu kita terapung.")]
LEPAS = [*[(f"no_{i}", C, NL[i].capitalize()+".") for i in range(11)], *[(f"tk_{i}", C, q[0]) for i, q in enumerate(TEKA, 1)], *[(f"tb_{i}", C, q[1]) for i, q in enumerate(TEKA, 1)], *[("al_"+k, C, n+".") for k, n, _ in ALAT],
    ("cr_0", C, "Jom cari harta karun! Tekan setiap alat yang kamu jumpa."), ("cr_t", C, "Cari lagi! Masih ada harta karun yang tersembunyi."), ("cr_9", D, "Hebat! Semua harta karun sudah dijumpai!"),
    ("pk_0", C, "Jom lengkapkan piktograf. Tekan tambah untuk meletakkan bintang."), ("pk_1", C, "Kira alat di sebelah kiri. Kemudian, letakkan bintang yang sama banyak."), ("pk_x", C, "Cuba kira semula. Bintang dan alat mesti sama banyak."), ("pk_9", D, "Syabas! Piktograf sudah siap!"),
    ("rm_0", C, "Sekarang, piktograf rumah saya! Cari dan kira alat di rumah kamu. Kemudian, letakkan bintangnya."), ("rm_9", C, "Wah, cantiknya piktograf kamu! Jom kongsi dengan rakan-rakan."),
    ("pd_0", C, "Padankan alat dengan bahagian badan atau keadaan yang dilindungi."), ("pd_x", C, "Cuba fikir semula. Alat ini untuk apa?"), ("pd_9", D, "Bijaknya kamu!"), *[("pt_"+k, C, t) for k, t in PAD],
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Betul! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    v("buka"); b("b0"); w(4.6); kata("b1"); kata("b2", .2, .6); kata("b3", .5, .9); b("b4"); c("b4", .4); w(4.0)
    v("alat"); kata("a0", .9, .5); [kata(f"a{i}", .5, .9) for i in range(1, 6)]; w(.6)
    v("bila"); kata("r0", .8, .4); kata("r1", .6, 2.0); kata("r2", .6, .9); kata("r3", .2, 1.6); kata("r4", .7, 1.9)
    v("cari"); kata("h0", .8, .9)
    for i in range(1, 5): kata(f"n{i}", .4, .2); kata(f"m{i}", .4, .2); kata(f"t{i}", .2, .8)
    kata("n5", .5, .6); kata("t5", .2, 1.5)
    v("pikto"); kata("p0", .8, .5); kata("p1", .5, 1.0); [kata(f"p{i}", .5, 1.0) for i in range(2, 7)]; w(1.0)
    v("kongsi"); kata("k0", .8, .5); kata("k1", .3, .7); kata("k2", .3, .7); kata("k3", .4, 2.0); kata("k4", .3, 1.4)
    v("cabar"); kata("c0", .8, 1.3)
    v("tutup"); kata("z1", .8, .5); kata("z2", .2, .6); kata("z3", .3, .8); b("z4"); c("z4", .3); w(4.4)
    for i in ("latarR", "latarP", "latarG", "pesta"): loop(i, 4)
