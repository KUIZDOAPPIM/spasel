"""Naskhah dan susunan masa. Pendidikan Moral, Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Berhati-hati), muka surat 59: Aktiviti 1 Detektif Keselamatan."""
C, A, S, D = "cikgu", "amir", "aisyah", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
# amir = Ravi, aisyah = Mei
SUARA = dict(cikgu=(Y, -8, 7, 1), amir=(O, -20, 17, 1.25), aisyah=(Y, -20, 15, 1.18), bersama=(O, -20, 17, 1.24))
TD = [("lintas", "Lintasan pejalan kaki.", "Di sini, kita boleh melintas."), ("renang", "Dilarang berenang.", "Air di sini dalam."), ("sekolah", "Kawasan sekolah.", "Kenderaan mesti bergerak perlahan."), ("licin", "Awas, lantai licin!", "Berjalan perlahan-lahan.")]
B = [("b1", C, "Hai, adik-adik! Mahu jadi detektif?"), ("b2", D, "Mahu, cikgu!"), ("b3", A, "Saya Detektif Ravi!"), ("b4", S, "Saya Detektif Mei!"), ("b5", D, "Kami Detektif Keselamatan!"),
     ("s0", C, "Simbol mengingatkan kita supaya berhati-hati."), *[(f"s{i}", w, f"{TD[i-1][1]} {TD[i-1][2]}") for i, w in enumerate((S, A, S, A), 1)],
     ("h0", C, "Sekarang, mari cari situasi bahaya."), ("h1", C, "Pencawang elektrik! Jangan panjat pagar ini."), ("h2j", C, "Jangan!"), ("h2", C, "Tong ini berisi bahan kimia. Jangan sentuh."), ("h3", C, "Laluan basah! Jangan berlari. Nanti tergelincir."), ("h4", C, "Jalan raya! Jangan bermain di tepi jalan."),
     ("n0", C, "Apakah tindakan yang betul?"), ("n1", S, "Saya berhenti, pandang, dan dengar. Kemudian, saya melintas dengan orang dewasa."), ("n1n", C, "Mei mematuhi peraturan."), ("n2", A, "Awak, jalan perlahan! Lantai ini licin."), ("n2n", C, "Ravi prihatin."), ("n3", S, "Saya memakai topi keledar. Saya menjaga diri."), ("n3n", C, "Mei bertanggungjawab."),
     ("t0", C, "Jika nampak bahaya, apakah yang perlu dilakukan?"), ("t1", C, "Satu. Jauhi tempat itu."), ("t2", C, "Dua. Beritahu orang dewasa."), ("t2r", A, "Cikgu, ada bahaya di sana!"), ("t3", C, "Tiga. Jika kecemasan, telefon sembilan, sembilan, sembilan."),
     ("p0", C, "Jom hasilkan poster keselamatan!"), ("p1", A, "Ini poster saya. Awas, lantai licin!"), ("p2", S, "Ini poster saya. Lintas di lintasan!"), ("p3", C, "Apakah tanggungjawab kamu? Ceritakan kepada kawan."),
     ("q0", C, "Detektif, jom selesaikan cabaran! Ada lima soalan."),
     ("z1", C, "Syabas, para detektif!"), ("z2", C, "Patuhi peraturan, dan sentiasa prihatin."), ("z3", C, "Jaga diri kamu, dan jaga kawan kamu."), ("z4", D, "Kami Detektif Keselamatan!")]
KUIZ = [("Apakah maksud simbol ini?", ("Boleh berenang", "Dilarang berenang", "Tempat mandi"), 1, "Simbol ini bermaksud dilarang berenang."), ("Apakah yang patut dilakukan di lantai yang licin?", ("Berlari laju", "Melompat", "Berjalan perlahan"), 2, "Berjalan perlahan di lantai yang licin."),
        ("Di manakah kita melintas jalan?", ("Di lintasan pejalan kaki", "Di belakang bas", "Di mana-mana sahaja"), 0, "Kita melintas di lintasan pejalan kaki."), ("Kamu nampak tong bahan kimia. Apakah tindakan kamu?", ("Buka tong itu", "Beritahu guru", "Main di situ"), 1, "Jauhi tong itu, dan beritahu guru."),
        ("Nombor manakah untuk kecemasan?", ("Satu, dua, tiga", "Lima, lima, lima", "Sembilan, sembilan, sembilan"), 2, "Nombor kecemasan ialah sembilan, sembilan, sembilan.")]
TK = [("Simbol manakah bermaksud lantai licin?", "Betul! Awas, lantai licin!"), ("Simbol manakah bermaksud kawasan sekolah?", "Betul! Ini simbol kawasan sekolah."), ("Simbol manakah bermaksud bahaya elektrik?", "Betul! Ini simbol bahaya elektrik.")]
WJ = [("Gambar manakah menunjukkan perbuatan yang selamat?", "Bagus! Melintas di lintasan pejalan kaki."), ("Gambar manakah menunjukkan perbuatan yang selamat?", "Bagus! Memakai topi keledar."), ("Gambar manakah menunjukkan perbuatan yang selamat?", "Bagus! Memberitahu guru.")]
ST = [("elektrik", "Bahaya! Pencawang elektrik. Jauhkan diri."), ("racun", "Bahaya! Tong bahan kimia. Jangan sentuh."), ("lari", "Bahaya! Berlari di laluan basah boleh tergelincir."), ("kolam", "Bahaya! Kolam yang dalam. Jangan berenang."), ("jalan", "Bahaya! Bola di jalan raya. Jangan kejar.")]
SL = [("ayun", "Ini selamat. Bermain buaian dengan tertib."), ("lintas", "Ini selamat. Melintas dengan orang dewasa."), ("basikal", "Ini selamat. Dia memakai topi keledar.")]
SG = [("jalan", "Jalan perlahan-lahan!"), ("jauh", "Jauhi bahaya!"), ("patuh", "Patuhi peraturan!"), ("guru", "Beritahu guru!")]
LEPAS = [*[(f"al_{k}", C, a) for k, a, _ in TD], ("al_elektrik", C, "Bahaya elektrik."), ("al_racun", C, "Bahan kimia berbahaya."), *[(f"gu_{k}", C, b) for k, _, b in TD],
    *[(f"tk_{i}", C, q[0]) for i, q in enumerate(TK, 1)], *[(f"tb_{i}", C, q[1]) for i, q in enumerate(TK, 1)], ("wj_0", C, WJ[0][0]), *[(f"wb_{i}", C, q[1]) for i, q in enumerate(WJ, 1)],
    ("pd_0", C, "Apakah maksud setiap simbol? Padankan."), ("pd_9", D, "Hebat, detektif!"), ("pd_x", C, "Cuba tempat yang lain."),
    ("si_0", C, "Detektif, cari lima situasi bahaya. Tekan pada gambar."), *[(f"si_{k}", C, t) for k, t in ST], *[(f"ss_{k}", C, t) for k, t in SL], ("si_x", C, "Tiada bahaya di sini. Cuba cari lagi."), ("si_9", C, "Syabas! Semua lima situasi bahaya sudah dijumpai!"),
    ("tl_0", C, "Ini latihan sahaja. Tekan nombor kecemasan. Sembilan, sembilan, sembilan."), ("tl_x", C, "Cuba lagi. Nombor kecemasan ialah sembilan, sembilan, sembilan."), ("tl_1", C, "Bagus! Sekarang, tekan butang hijau."), ("tl_2", C, "Beritahu nama kamu, tempat kamu, dan apa yang berlaku."), ("tl_9", C, "Ingat! Telefon nombor ini semasa kecemasan sahaja."),
    ("ps_0", C, "Hasilkan poster kamu. Pilih satu simbol."), ("ps_1", C, "Pilih satu pesanan."), ("ps_2", C, "Pilih warna yang kamu suka."), ("ps_9", C, "Cantiknya poster kamu! Tunjukkan kepada kawan."), *[(f"sg_{k}", C, t) for k, t in SG],
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    v("buka"); w(4.4); kata("b1", .3, .6); kata("b2", .2, .7); kata("b3", .5, .7); kata("b4", .4, .7); b("b5"); c("b5", .3); w(4.2)
    v("simbol"); kata("s0", .8, 1.0)
    for i in range(1, 5): kata(f"s{i}", .6, 1.5)
    v("bahaya"); kata("h0", .8, 1.0); kata("h1", .5, 1.6); b("h2"); c("h2j", 1.3); c("h2", .7); w(1.3); kata("h3", 1.0, 1.4); kata("h4", 1.0, 1.5)
    v("wajar"); kata("n0", .7, .6); kata("n1", .5, .3); kata("n1n", .2, 1.3); kata("n2", .5, .3); kata("n2n", .2, 1.3); kata("n3", .5, .3); kata("n3n", .2, 1.5)
    v("bantu"); kata("t0", .7, .7); kata("t1", .3, 1.6); kata("t2", .3, .5); kata("t2r", .2, 1.3); kata("t3", .4, 1.8)
    v("poster"); kata("p0", .8, 1.4); kata("p1", .4, .9); kata("p2", .4, .9); kata("p3", .3, 1.6)
    v("cabar"); kata("q0", .8, 1.3)
    v("tutup"); kata("z1", .9, .5); kata("z2", .2, .8); kata("z3", .3, .8); b("z4"); c("z4", .2); w(4.4)
    for i in ("latarP", "latarS", "latarK", "pesta"): loop(i, 4)
