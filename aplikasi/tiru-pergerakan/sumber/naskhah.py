"""Naskhah dan susunan masa. Pendidikan Jasmani, Transisi Tahun 1, tema Dunia di Sekeliling Saya, Misteri Alam Rimba, muka surat 45:
Aktiviti 1 Tiru Pergerakan Saya dan Aktiviti 2 Pemburu dan Haiwan Rimba."""
C, A, L, D = "cikgu", "adam", "lia", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -6, 8, 1), adam=(O, -20, 16, 1.25), lia=(Y, -20, 14, 1.18), bersama=(O, -22, 16, 1.24))
HW = [("ar", "arnab"), ("bu", "burung"), ("ha", "harimau"), ("ku", "kuda")]
B = [("b1", A, "Hai kawan-kawan! Apa khabar hari ini?"), ("b2", L, "Adakah kamu bersedia untuk bergerak dan bermain bersama-sama?"),
     ("b3", C, "Hari ini kita akan belajar Pendidikan Jasmani! Kita akan meniru pergerakan haiwan, dan bermain permainan Pemburu dan Haiwan Rimba!"),
     ("a0", C, "Pertama sekali, kita akan melompat seperti arnab!"), ("a1", C, "Bengkokkan lutut."), ("a2", C, "Rendahkan badan sedikit."), ("a3", C, "Tolak badan ke atas dengan kedua-dua kaki."), ("a4", C, "Mendarat dengan kedua-dua kaki."), ("a5", C, "Jom lompat bersama-sama! Satu, dua, tiga! Lompat!"),
     ("u0", C, "Sekarang kita terbang seperti burung!"), ("u1", C, "Buka kedua-dua tangan."), ("u2", C, "Gerakkan tangan ke atas, dan ke bawah."), ("u3", C, "Bergerak perlahan ke kiri, dan ke kanan."), ("u4", C, "Kepakkan sayap kamu!"), ("u5", C, "Terbang tinggi!"), ("u6", C, "Terbang rendah!"),
     ("h0", C, "Wah! Sekarang kita menjadi harimau yang pantas!"), ("h1", C, "Berlari anak."), ("h2", C, "Hayunkan tangan."), ("h3", C, "Angkat lutut sedikit."), ("h4", C, "Gerakkan kaki bergilir-gilir."), ("h5", C, "Jom berlari seperti harimau!"), ("h6", C, "Cepat sedikit!"), ("h7", C, "Perlahan sedikit!"),
     ("k0", C, "Hebat! Sekarang kita mencongklang seperti kuda!"), ("k1", C, "Langkah ke tepi!"), ("k2", C, "Ikut rentak!"), ("k3", C, "Satu, dua! Satu, dua!"),
     ("i0", C, "Sekarang, ikut arahan saya! Dengar nama haiwan, kemudian buat pergerakannya."), ("i1", A, "Kami sudah bersedia!"),
     ("g0", C, "Sekarang kita akan bermain permainan yang lebih mencabar!"), ("g1", C, "Permainan ini mempunyai dua kumpulan. Satu kumpulan menjadi pemburu, dan satu kumpulan lagi menjadi haiwan rimba."), ("g2", C, "Ini kawasan pergerakan haiwan."), ("g3", C, "Ini kawasan pemburu."), ("g4", C, "Dan ini kawasan tangkapan."),
     ("l1", C, "Langkah satu. Murid dibahagikan kepada dua kumpulan, iaitu kumpulan pemburu dan kumpulan haiwan."), ("l2", C, "Langkah dua. Kumpulan haiwan bergerak bebas di kawasan permainan, sambil meniru pergerakan haiwan pilihan masing-masing."), ("l3", C, "Langkah tiga. Apabila guru memberikan isyarat, kumpulan pemburu mengejar, dan cuba menyentuh rakan dalam kumpulan haiwan."), ("l4", C, "Langkah empat. Murid yang disentuh bergerak ke kawasan tangkapan."), ("l5", C, "Langkah lima. Tukar peranan antara kumpulan pemburu dan kumpulan haiwan."),
     ("r0", C, "Ingat peraturan keselamatan!"), ("r1", C, "Bermain di kawasan lapang."), ("r2", C, "Jangan menolak kawan."), ("r3", C, "Jangan menarik pakaian."), ("r4", C, "Sentuh kawan dengan lembut."), ("r5", C, "Guru mengawasi permainan."),
     ("m0", D, "Jom bermain!"), ("m1", C, "Tukar peranan!"), ("m2", C, "Wah! Seronoknya bermain bersama-sama!"), ("m3", C, "Ingat, kita mesti mematuhi peraturan permainan, menjaga keselamatan, dan menghormati kawan-kawan."), ("m4", D, "Bermain dengan selamat!"), ("m5", D, "Bersukan dengan gembira!"),
     ("q0", L, "Jom uji kecekapan kamu!"),
     ("z1", C, "Tahniah kawan-kawan!"), ("z2", C, "Hari ini kita telah belajar melompat seperti arnab, terbang seperti burung, berlari seperti harimau, dan mencongklang seperti kuda."), ("z3", C, "Kita juga sudah belajar bermain bersama-sama, melalui permainan Pemburu dan Haiwan Rimba."), ("z4", C, "Teruskan bergerak, bersenam, dan menjaga keselamatan!"), ("z5", D, "Badan sihat, minda cergas!"), ("z6", D, "Jom aktif setiap hari!"), ("z7", C, "Bersama Cikgu Syazone!")]
KUIZ = [("Apakah pergerakan yang dilakukan oleh arnab?", ("Terbang", "Melompat", "Berenang"), 1, "Melompat."), ("Bagaimanakah burung bergerak?", ("Mengepakkan sayap", "Mencongklang", "Merangkak"), 0, "Mengepakkan sayap."), ("Apakah haiwan yang mencongklang?", ("Arnab", "Burung", "Kuda"), 2, "Kuda."),
        ("Dalam permainan Pemburu dan Haiwan Rimba, apakah yang perlu kita lakukan apabila disentuh oleh pemburu?", ("Terus berlari", "Bergerak ke kawasan tangkapan yang ditetapkan", "Bersembunyi di belakang pokok"), 1, "Bergerak ke kawasan tangkapan yang ditetapkan."), ("Apakah perkara paling penting ketika bermain?", ("Menolak kawan", "Bermain dengan selamat", "Bergaduh"), 1, "Bermain dengan selamat.")]
LEPAS = [*[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("x_ar", C, "Lompat seperti arnab!"), ("x_bu", C, "Terbang seperti burung!"), ("x_ha", C, "Berlari seperti harimau!"), ("x_ku", C, "Mencongklang seperti kuda!"), ("x_0", C, "Pastikan kawasan kamu lapang dan selamat. Bersedia!"), ("x_9", D, "Wow! Hebatnya pergerakan kamu!"),
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    # 1 pembukaan
    v("buka"); w(4.6); b("b1"); c("b1", .3); w(.4); b("b2"); c("b2", .2); w(.5); b("b3"); c("b3", .3); w(.6); b("bt"); w(5.6)
    # 2 stesen arnab
    v("arnab"); b("a0"); c("a0", 1.6); w(1.6)
    for i in "1234": b("a"+i); c("a"+i, .2); w(.9 if i != "4" else 1.2)
    b("a5"); c("a5", .3); w(5.4)
    # 3 stesen burung
    v("burung"); b("u0"); c("u0", 1.6); w(1.4)
    for i, s in (("u1", 1.2), ("u2", 1.6), ("u3", 1.8), ("u4", 1.4), ("u5", 1.7), ("u6", 2.6)): b(i); c(i, .2); w(s)
    # 4 stesen harimau
    v("harimau"); b("h0"); c("h0", 1.4); w(1.6)
    for i, s in (("h1", 1.0), ("h2", 1.0), ("h3", 1.0), ("h4", 1.2), ("h5", .8), ("h6", 2.2), ("h7", 2.8)): b(i); c(i, .2); w(s)
    # 5 stesen kuda
    v("kuda"); b("k0"); c("k0", 1.4); w(1.8)
    for i, s in (("k1", 1.6), ("k2", 1.4), ("k3", 4.6)): b(i); c(i, .2); w(s)
    # 6 cabaran
    v("cabaran"); b("i0"); c("i0", .7); w(.4); b("i1"); c("i1", .1); w(1.4)
    # 7 aturan: kumpulan dan kawasan
    v("aturan"); b("g0"); c("g0", .7); w(2.6); b("g1"); c("g1", .2); w(.8)
    for i in "234": b("g"+i); c("g"+i, .5); w(1.0)
    w(.5)
    # 8 langkah dan keselamatan
    v("langkah")
    for i, s in (("l1", 1.2), ("l2", 1.6), ("l3", 1.4), ("l4", 2.4), ("l5", 2.6)): b(i); c(i, .5); w(s)
    b("r0"); c("r0", .2); w(.4)
    for i in "12345": b("r"+i); c("r"+i, .2); w(.8)
    w(.5)
    # 9 jom bermain
    v("main"); b("m0"); c("m0", .7); w(.5); b("mk"); w(15.0); b("m1"); c("m1", .2); w(1.0); b("mt"); w(8.0); b("m2"); c("m2", .2); w(.8); b("m3"); c("m3", .2); w(.6); b("m4"); c("m4", .2); w(.8); b("m5"); c("m5", .1); w(2.0)
    # 10 kuiz
    v("cabar"); b("q0"); w(1.0); c("q0", .1); w(1.3)
    # 11 penutup
    v("tutup")
    for i, s in (("z1", .6), ("z2", .4), ("z3", .5), ("z4", .4), ("z5", .4), ("z6", .3)): b(i); c(i, s); w(.6)
    b("z7"); c("z7", .2); w(3.8)
    for i in ("tA", "tB", "tH", "tK"): loop(i, 4.8)
    loop("latarP", 4.8); loop("latarQ", 4.8); loop("pesta", 4.8)
