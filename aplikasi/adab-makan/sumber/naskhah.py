"""Naskhah dan susunan masa. Pendidikan Islam, Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Makanan Pilihanku), muka surat 52:
Aktiviti 1 Oh... Ini Caranya (adab sebelum, semasa dan selepas makan)."""
C, A, S, G, D = "cikgu", "amir", "aisyah", "guru", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"; AZ, AH, AS = "ar-SA-ZariyahNeural", "ar-SA-HamedNeural", "ar-JO-SanaNeural"
SUARA = dict(cikgu=(Y, -8, 8, 1), amir=(O, -22, 16, 1.25), aisyah=(Y, -22, 14, 1.18), guru=(AS, -30, 0, 1), bersama=(O, -22, 16, 1.24))
BIS = "بِسْمِ اللَّهْ"; DOA = "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارْ"   # dibaca berhenti (waqaf) pada hujungnya
MK = "Maksudnya: Ya Allah, berkatilah rezeki yang Engkau kurniakan kepada kami, dan peliharalah kami daripada azab api neraka."
LK = ("Basuh tangan", "Duduk dengan sopan", "Baca doa", "Makan dengan tangan kanan", "Basuh pinggan")
B = [("b1", C, "Assalamualaikum, adik-adik!"), ("b2", C, "Hari ini kita akan belajar adab makan."), ("b3", A, "Wah, sedapnya! Jom makan!"), ("b4", S, "Tunggu dahulu, Amir! Ada caranya."), ("b5", A, "Bagaimanakah caranya?"), ("b6", C, "Jom kita belajar bersama-sama!"), ("b7", D, "Oh! Ini caranya!"),
     ("t1", C, "Sebelum makan, kita basuh tangan."), ("t2", C, "Gunakan sabun dan air bersih."), ("t3", C, "Gosok tapak tangan, belakang tangan, dan celah jari."), ("t4", A, "Tangan saya sudah bersih!"),
     ("d1", C, "Kemudian, duduk dengan sopan di kerusi."), ("d2", C, "Jangan makan sambil berdiri atau berjalan."), ("d3", S, "Saya duduk dengan elok."),
     ("o1", C, "Sebelum makan, kita membaca doa."), ("o2", C, "Angkat tangan. Mari dengar doa makan."), ("o3", G, DOA), ("o4", C, MK), ("o5", C, "Sekarang, baca bersama-sama cikgu kamu."),
     ("m1", C, "Sekarang, masa untuk makan!"), ("m2", C, "Makan dengan tangan kanan."), ("m3", C, "Ambil makanan yang dekat dengan kita dahulu."), ("m4", C, "Kunyah perlahan-lahan, dan jangan bercakap ketika mulut penuh."), ("m5", S, "Habiskan makanan. Jangan membazir!"),
     ("s1", C, "Selepas makan, kita bersyukur kepada Allah."), ("s2", D, "Alhamdulillah!"), ("s3", C, "Kemudian, basuh pinggan dan basuh tangan."), ("s4", A, "Pinggan saya sudah bersih berkilat!"),
     ("u0", C, "Jom ingat urutannya!"), ("u1", C, "Satu, basuh tangan."), ("u2", C, "Dua, duduk dengan sopan."), ("u3", C, "Tiga, baca doa."), ("u4", C, "Empat, makan dengan tangan kanan."), ("u5", C, "Lima, basuh pinggan."),
     ("p0", C, "Mengapakah adab makan penting?"), ("p1", S, "Badan kita bersih dan sihat."), ("p2", A, "Kita bersyukur atas rezeki Allah."), ("p3", C, "Waktu makan menjadi tertib dan menyeronokkan."),
     ("c0", C, "Jom uji minda! Ada lima soalan."),
     ("z1", C, "Syabas, adik-adik! Kamu sudah tahu adab makan."), ("z2", C, "Amalkan adab makan di sekolah dan di rumah, setiap hari."), ("z3", S, "Ibu dan ayah, lihat! Saya makan dengan sopan."), ("z4", D, "Jom amalkan adab makan!")]
# situasi simulasi: soalan, dua tindakan, jawapan, penerangan
SIM = [("Amir baru selesai bermain. Apakah yang perlu Amir buat sebelum makan?", ("Basuh tangan", "Terus makan"), 0, "Bagus! Basuh tangan dahulu."), ("Makanan sudah terhidang. Di manakah Aisyah patut makan?", ("Sambil berjalan", "Duduk di kerusi"), 1, "Bagus! Duduk dengan sopan."),
       ("Aisyah mahu menyuap nasi. Tangan yang manakah perlu digunakan?", ("Tangan kiri", "Tangan kanan"), 1, "Bagus! Makan dengan tangan kanan."), ("Amir sudah habis makan. Apakah yang perlu Amir buat?", ("Basuh pinggan", "Tinggalkan pinggan kotor"), 0, "Bagus! Basuh pinggan sendiri.")]
KUIZ = [("Apakah yang kita buat sebelum makan?", ("Basuh tangan", "Basuh pinggan", "Tidur"), 0, "Kita basuh tangan sebelum makan."), ("Apakah yang kita baca sebelum makan?", ("Buku cerita", "Doa makan", "Surat khabar"), 1, "Kita membaca doa makan."),
        ("Bagaimanakah cara makan yang sopan?", ("Sambil berlari", "Sambil berdiri", "Duduk di kerusi"), 2, "Kita makan sambil duduk."), ("Apakah yang kita ucapkan selepas makan?", ("Alhamdulillah", "Selamat jalan", "Selamat pagi"), 0, "Kita mengucapkan alhamdulillah."),
        ("Apakah langkah yang terakhir?", ("Baca doa", "Basuh pinggan", "Duduk"), 1, "Langkah terakhir ialah basuh pinggan.")]
# padanan waktu: sebelum, semasa, selepas
WK = [("sebelum", "Sebelum makan."), ("semasa", "Semasa makan."), ("selepas", "Selepas makan.")]
AD = [("tangan", "Basuh tangan.", "sebelum"), ("doa", "Baca doa makan.", "sebelum"), ("kanan", "Makan dengan tangan kanan.", "semasa"), ("duduk", "Duduk dengan sopan.", "semasa"), ("syukur", "Ucap alhamdulillah.", "selepas"), ("pinggan", "Basuh pinggan.", "selepas")]
LEPAS = [("doa", G, DOA), ("bis", G, BIS), ("dw_0", C, "Jom baca doa makan. Dengar, kemudian baca bersama-sama."), ("dw_1", C, "Sekarang, giliran kamu. Baca doa makan."), ("dw_9", C, "Alhamdulillah! Kamu sudah membaca doa makan."),
    *[(f"w_{k}", C, t) for k, t in WK], *[(f"ad_{k}", C, t) for k, t, _ in AD], ("pd_0", C, "Bilakah adab ini dilakukan? Sebelum, semasa, atau selepas makan?"), ("pd_9", D, "Bijaknya kamu!"), ("pd_x", C, "Cuba tempat yang lain."),
    ("ss_0", C, "Susun gambar mengikut urutan yang betul."), ("ss_9", C, "Syabas! Urutan kamu betul."), *[(f"ss_{i}", C, t+".") for i, t in enumerate(LK, 1)],
    *[(f"t_{i}", C, q[0]) for i, q in enumerate(SIM, 1)], *[(f"to_{i}{'ab'[j]}", C, x+".") for i, q in enumerate(SIM, 1) for j, x in enumerate(q[1])], *[(f"tb_{i}", C, q[3]) for i, q in enumerate(SIM, 1)],
    ("rk_0", C, "Tekan bintang bagi setiap adab yang sudah kamu amalkan hari ini."), ("rk_9", D, "Wah! Lima bintang! Tahniah!"),
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    v("buka"); w(4.4); kata("b1"); kata("b2", .2, .7); kata("b3", .3, .3); kata("b4", .1, .4); kata("b5", .2, .3); kata("b6", .2, .4); b("b7"); c("b7", .4); w(4.2)
    v("basuh"); kata("t1", .9, .4); kata("t2", .3, 1.2); kata("t3", .3, 1.0); kata("t4", .3, 1.6)
    v("duduk"); kata("d1", .9, .9); kata("d2", .3, .9); kata("d3", .3, 1.6)
    v("doa"); kata("o1", .9, .4); kata("o2", .2, .5); kata("o3", .7, 1.1); kata("o4", .3, .8); kata("o5", .3, 1.0); b("baca"); w(9.0)
    v("makan"); kata("m1", .8, .4); kata("m2", .3, 1.4); kata("m3", .3, 1.2); kata("m4", .3, 1.0); kata("m5", .3, 1.6)
    v("selepas"); kata("s1", .8, .3); kata("s2", .3, 1.0); kata("s3", .3, 1.4); kata("s4", .3, 1.5)
    v("urutan"); kata("u0", .8, .3)
    for i in range(1, 6): kata(f"u{i}", .35, .7)
    w(1.4)
    v("penting"); kata("p0", .8, .6); kata("p1", .3, .6); kata("p2", .3, .6); kata("p3", .3, 1.6)
    v("cabar"); kata("c0", .8, 1.3)
    v("tutup"); kata("z1", .9, .6); kata("z2", .2, .6); kata("z3", .3, .6); b("z4"); c("z4", .2); w(4.4)
    for i in ("latarM", "latarS", "latarG", "pesta"): loop(i, 4)
