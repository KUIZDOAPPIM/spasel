"""Naskhah dan susunan masa. Bahasa Melayu, Transisi Tahun 1, tema Saya Sihat, Saya Selamat, muka surat 48:
Aktiviti 1 Jom Pilih Makanan Sihat dan Aktiviti 2 Jom Cipta Resipi."""
C, A, L, D = "cikgu", "danish", "alya", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -6, 8, 1), danish=(O, -20, 16, 1.25), alya=(Y, -20, 14, 1.18), bersama=(O, -22, 16, 1.24))
# kategori: kod, nama, [(id, nama makanan)]
KAT = [("b", "Buah-buahan", [("epal", "Epal"), ("pisang", "Pisang"), ("oren", "Oren"), ("tembikai", "Tembikai"), ("betik", "Betik")]),
       ("s", "Sayur-sayuran", [("brokoli", "Brokoli"), ("lobak", "Lobak merah"), ("bayam", "Bayam"), ("timun", "Timun"), ("tomato", "Tomato")]),
       ("p", "Sumber protein", [("ikan", "Ikan"), ("ayam", "Ayam"), ("telur", "Telur"), ("tauhu", "Tauhu")]),
       ("k", "Sumber karbohidrat", [("nasi", "Nasi"), ("roti", "Roti"), ("kentang", "Kentang")]), ("m", "Minuman", [("air", "Air kosong"), ("susu", "Susu")])]
MK = [(i, n) for _, _, q in KAT for i, n in q]
# resipi murid: id, nama, langkah mengikut urutan
RES = [("sup", "Sup Sayur Ceria", ("Basuh tangan dan bahan.", "Minta orang dewasa memotong sayur.", "Orang dewasa memasak sup.", "Hidangkan sup.")),
       ("san", "Sandwich Pelangi", ("Basuh tangan dan bahan.", "Susun bahan di atas roti.", "Tutup dengan sekeping roti lagi.", "Minta orang dewasa memotong sandwich.")),
       ("nas", "Nasi Ikan dan Sayur", ("Basuh tangan dan bahan.", "Orang dewasa memasak ikan dan sayur.", "Susun ikan dan sayur bersama nasi.", "Hidangkan nasi."))]
B = [("b1", A, "Hai kawan-kawan! Apa khabar hari ini?"), ("b2", L, "Wah! Banyaknya makanan yang sedap! Tetapi adakah semua makanan baik untuk kesihatan kita?"),
     ("b3", C, "Hari ini kita akan belajar memilih makanan yang sihat, dan mencipta resipi makanan yang berkhasiat!"),
     *[("K"+k, C, n+"!") for k, n, _ in KAT], *[("N"+i, C, n+".") for i, n in MK],
     ("g1", C, "Buah-buahan dan sayur-sayuran membantu tubuh kita mendapatkan pelbagai nutrien."), ("g2", C, "Protein membantu pertumbuhan badan."), ("g3", C, "Karbohidrat membekalkan tenaga untuk kita belajar dan bermain."), ("g4", C, "Jangan lupa minum air kosong setiap hari!"), ("g5", D, "Makan pelbagai makanan untuk badan yang sihat!"),
     ("h1", C, "Nasi bersama ikan dan sayur."), ("h2", C, "Roti dan telur."), ("h3", C, "Sandwich sayur."), ("h4", C, "Sup ayam bersama sayur."), ("h5", C, "Buah-buahan segar."),
     ("h6", L, "Apakah makanan kegemaran kamu?"), ("h7", C, "Setiap orang mempunyai makanan kegemaran yang berbeza. Tetapi kita perlu memilih makanan yang berkhasiat dan seimbang."),
     ("h8", C, "Suku pinggan untuk nasi, atau sumber bijirin."), ("h9", C, "Suku pinggan untuk ikan, ayam, atau sumber protein."), ("ha", C, "Separuh pinggan untuk sayur-sayuran dan buah-buahan."), ("hb", C, "Inilah pinggan yang sihat!"),
     ("y0", A, "Makanan sihat, atau tidak? Jom main!"),
     ("s0", C, "Sekarang kita akan menghasilkan buku skrap makanan berkhasiat!"), ("s1", C, "Langkah satu. Pilih gambar makanan berkhasiat."), ("s2", C, "Langkah dua. Kenal pasti nama makanan tersebut."), ("s3", C, "Langkah tiga. Susun gambar mengikut kategori."), ("s4", C, "Langkah empat. Tampal gambar dalam buku skrap."), ("s5", C, "Langkah lima. Tulis nama makanan di bawah setiap gambar."), ("s6", C, "Lihat! Ada halaman buah-buahan, sayur-sayuran, sumber protein, makanan sumber tenaga, dan minuman sihat."), ("s7", L, "Cantiknya buku skrap kita!"),
     ("c0", A, "Hai kawan-kawan! Hari ini kita akan menjadi chef cilik!"), ("c1", C, "Setiap chef boleh menghasilkan resipi makanan yang sedap dan berkhasiat."), ("c2", C, "Resipi kita, Sandwich Sihat Ceria!"), ("c3", C, "Bahan-bahannya ialah roti, telur, timun, tomato, dan daun salad."),
     ("c4", C, "Langkah satu. Sediakan semua bahan."), ("c5", C, "Langkah dua. Basuh sayur-sayuran sehingga bersih."), ("c6", C, "Langkah tiga. Sediakan telur yang telah dimasak dengan sempurna."), ("c7", C, "Langkah empat. Susun telur, timun, tomato, dan salad di atas roti."), ("c8", C, "Langkah lima. Tutup dengan sekeping roti lagi."), ("c9", C, "Langkah enam. Potong sandwich, dan hidangkan."), ("ca", C, "Ingat! Pisau dan peralatan panas hanya digunakan oleh orang dewasa."), ("cb", C, "Wow! Sandwich sihat kita sudah siap!"),
     ("d0", C, "Adik-adik, sekarang giliran kamu pula menjadi chef!"), ("d1", C, "Apakah makanan berkhasiat yang boleh kamu hasilkan menggunakan bahan-bahan ini?"),
     ("q0", L, "Jom uji minda kamu!"),
     ("z1", C, "Tahniah kawan-kawan!"), ("z2", C, "Hari ini kita sudah belajar mengenali makanan berkhasiat, memilih makanan yang sihat, dan mencipta resipi sendiri."), ("z3", C, "Ingat! Makan makanan yang seimbang, minum air kosong, dan sentiasa menjaga kebersihan."), ("z4", D, "Makan sihat, badan cergas!"), ("z5", D, "Bijak memilih makanan!"), ("z6", C, "Bersama Cikgu Syazone!")]
YT = [("Adakah epal makanan yang berkhasiat?", 1, "Epal ialah buah yang berkhasiat."), ("Adakah air kosong pilihan minuman yang baik?", 1, "Air kosong menghilangkan dahaga."), ("Adakah kita perlu makan sayur-sayuran?", 1, "Sayur-sayuran baik untuk badan kita."), ("Adakah kita patut mengambil makanan terlalu manis secara berlebihan?", 0, "Makanan terlalu manis tidak baik jika diambil berlebihan.")]
KUIZ = [("Buah yang manakah berwarna merah?", ("Epal", "Pisang", "Timun"), 0, "Epal."), ("Apakah minuman yang paling baik untuk menghilangkan dahaga?", ("Air kosong", "Minuman terlalu manis", "Sirap pekat"), 0, "Air kosong."), ("Antara berikut, yang manakah sayur-sayuran?", ("Coklat", "Brokoli", "Gula-gula"), 1, "Brokoli."),
        ("Apakah tujuan kita mengambil makanan berkhasiat?", ("Menjaga kesihatan tubuh", "Mengabaikan kesihatan", "Tidak mahu bermain"), 0, "Menjaga kesihatan tubuh."), ("Apakah yang perlu dilakukan sebelum menyediakan makanan?", ("Tidak membasuh tangan", "Membasuh tangan", "Bermain dengan makanan"), 1, "Membasuh tangan.")]
SUKA = [("nasi", "nasi bersama ikan dan sayur"), ("telur", "roti dan telur"), ("san", "sandwich sayur"), ("sup", "sup ayam bersama sayur"), ("buah", "buah-buahan segar")]
LEPAS = [*[(f"n_{i}", C, n+".") for i, n in MK], *[(f"kt_{k}", C, n+".") for k, n, _ in KAT], ("kt_k", C, "Makanan sumber tenaga."), ("kt_m", C, "Minuman sihat."),
    *[(f"y_{i}", C, q[0]) for i, q in enumerate(YT, 1)], *[(f"yb_{i}", C, ("Ya! " if q[1] else "Tidak! ")+q[2]) for i, q in enumerate(YT, 1)], ("ya", C, "Ya."), ("tidak", C, "Tidak."),
    ("t_0", C, "Apakah makanan kegemaran kamu? Pilih satu, kemudian baca ayatnya."), *[(f"t_{i}", L, f"Saya suka makan {n}.") for i, n in SUKA], ("t_9", C, "Bagus! Sekarang, ceritakan makanan kegemaran kamu kepada kawan."),
    ("sk_0", C, "Jom hasilkan buku skrap! Pilih gambar makanan, kemudian tampal pada halaman yang betul."), ("sk_1", C, "Cuba halaman yang lain."), ("sk_9", D, "Cantiknya buku skrap kamu!"),
    ("r_1", C, "Pilih tiga hingga lima bahan."), ("r_2", C, "Sekarang, pilih nama resipi kamu."), ("r_3", C, "Masukkan bahan satu demi satu."), ("r_4", C, "Susun langkah penyediaan mengikut urutan."), ("r_5", C, "Cuba langkah yang lain dahulu."), ("r_9", D, "Kreatifnya chef cilik!"),
    *[(f"rn_{i}", C, f"Resipi {n}.") for i, n, _ in RES], *[(f"rl_{i}{j}", C, t) for i, _, q in RES for j, t in enumerate(q, 1)],
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    # 1 pembukaan: dunia makanan
    v("buka"); w(6.4); b("b1"); c("b1", .3); w(.4); b("b2"); c("b2", .2); w(.5); b("b3"); c("b3", .3); w(.5); b("bt"); w(5.4)
    # 2 kumpulan makanan di pasar
    v("pasar")
    for k, _, q in KAT:
        if k == "p": v("pasar2")
        b("K"+k); c("K"+k, .8 if k in "bp" else .5); w(.5)
        for i, _ in q: b("N"+i); c("N"+i, .25); w(.55)
        if k == "s": b("g1"); c("g1", .4); w(.9)
        if k == "p": b("g2"); c("g2", .4); w(.8)
        if k == "k": b("g3"); c("g3", .4); w(.8)
        if k == "m": b("g4"); c("g4", .4); w(.8)
    b("g5"); c("g5", .3); w(2.4)
    # 3 hidangan dan pinggan sihat
    v("hidang")
    for i in "12345": b("h"+i); c("h"+i, .7 if i == "1" else .45); w(.9)
    b("h6"); c("h6", .4); w(.6); b("h7"); c("h7", .3); w(.6)
    v("pinggan"); b("h8"); c("h8", 1.0); w(.7); b("h9"); c("h9", .3); w(.7); b("ha"); c("ha", .3); w(.8); b("hb"); c("hb", .3); w(2.0)
    # 4 ya atau tidak
    v("yatidak"); b("y0"); c("y0", 1.0); w(1.3)
    # 5 buku skrap
    v("skrap"); b("s0"); c("s0", 1.0); w(.7)
    for i in "12345": b("s"+i); c("s"+i, .4); w(1.5)
    b("s6"); c("s6", .4); w(.9); b("s7"); c("s7", .2); w(1.6)
    # 6 dapur mini
    v("chef"); b("c0"); c("c0", 1.0); w(.5); b("c1"); c("c1", .3); w(.5); b("c2"); c("c2", .3); w(1.0); b("c3"); c("c3", .3); w(.9)
    v("masak")
    for i, s in zip("456789", (1.4, 1.8, 1.6, 2.0, 1.6, 1.0)): b("c"+i); c("c"+i, .5); w(s)
    b("ca"); c("ca", .2); w(1.2); b("cb"); c("cb", .3); w(2.8)
    # 7 cabaran chef
    v("cabar"); b("d0"); c("d0", .7); w(.5); b("d1"); c("d1", .2); w(1.2)
    # 8 uji minda
    v("minda"); b("q0"); w(.8); c("q0", .1); w(1.4)
    # 9 penutup
    v("tutup"); b("z1"); c("z1", 1.0); w(.6); b("z2"); c("z2", .3); w(.6); b("z3"); c("z3", .3); w(.6); b("z4"); c("z4", .2); w(.7); b("z5"); c("z5", .2); w(.8); b("z6"); c("z6", .3); w(4.0)
    # gelung untuk permainan
    for i in ("latarP", "latarS", "latarD", "latarG"): loop(i, 4)
    for i in ("riang", "hsup", "hsan", "hnas", "pesta"): loop(i, 4)
