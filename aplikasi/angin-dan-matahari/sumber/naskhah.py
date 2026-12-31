"""Naskhah dan susunan masa. Isi mengikut buku teks Pendidikan Moral (Transisi Tahun 1), Aktiviti 1 Angin dan Matahari, muka surat 35:
bercerita, bersoal jawab dan berbincang; soalan refleksi tentang kawan yang sombong dan sebab Angin dan Matahari menunjukkan kekuatan masing-masing."""
C, A, M, P, H, D = "cikgu", "angin", "matahari", "musafir", "sebut", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -9, 3, 1), sebut=(Y, -14, 6, 1.02), angin=(O, -18, 14, 1.22), matahari=(Y, -18, 16, 1.18), musafir=(O, -8, -2, .97), bersama=(O, -18, 14, 1.22), ravi=(O, -22, 16, 1.30), mei=(Y, -22, 14, 1.24))
B = [("b1", A, "Hai semua! Saya Angin!"), ("b1x", A, "Saya boleh meniup dengan sangat kuat!"), ("b2", M, "Helo! Saya Matahari!"), ("b2x", M, "Saya boleh menghasilkan cahaya dan haba!"), ("b3", A, "Siapakah antara kita yang lebih hebat?"), ("b4", M, "Ha! Sudah tentu saya!"), ("b5", C, "Hari ini, kita akan menyaksikan satu kisah menarik tentang Angin dan Matahari."), ("b6", C, "Angin dan Matahari. Sebuah kisah penuh pengajaran."),
     ("t1", A, "Matahari, mari kita bertanding!"), ("t2", A, "Siapakah yang paling kuat antara kita?"), ("t3", M, "Baiklah! Kita lihat, siapa yang mampu membuat pengembara itu menanggalkan jaketnya!"), ("t4", A, "Ha! Mudah sahaja!"), ("t5", A, "Saya akan tunjukkan kekuatan saya!"),
     ("a1", P, "Wah! Angin sangat kuat!"), ("a2", C, "Semakin kuat Angin meniup, semakin kuat pengembara memegang jaketnya."), ("a3", A, "Eh! Mengapa dia semakin kuat memegang jaketnya?"),
     ("m1", M, "Sekarang, giliran saya pula!"), ("m2", P, "Aduh, panasnya cuaca hari ini!"), ("m3", P, "Lega rasanya!"), ("m4", M, "Nampaknya, saya berjaya!"), ("m5", A, "Wah! Bagaimana kamu berjaya?"), ("m6", M, "Saya menggunakan kelembutan dan kesabaran, bukan kekerasan."), ("m7", C, "Akhirnya, Matahari berjaya."), ("m8", C, "Angin menyedari bahawa kekuatan bukanlah satu-satunya cara untuk mencapai sesuatu."),
     ("p0", C, "Apakah pengajaran daripada kisah ini?"), ("p1", C, "Kelembutan. Kita hendaklah bersikap lembut ketika berhadapan dengan orang lain."), ("p2", C, "Kesabaran. Kita perlu bersabar, dan tidak mudah berputus asa."), ("p3", C, "Hormat-menghormati. Kita hendaklah menghormati kebolehan dan kelebihan orang lain."), ("p4", C, "Elakkan sikap sombong. Kita tidak sepatutnya berasa diri kita paling hebat."), ("p5", D, "Lembut bukan bererti lemah!"), ("p6", D, "Bersabar, dan hormati orang lain!"),
     ("q0", A, "Sekarang, mari kita uji kefahaman kamu!"), ("f0", C, "Masa untuk refleksi. Fikir dahulu, kemudian jawab."), ("g0", C, "Permainan moral. Pilih tindakan yang baik!"),
     ("s1", C, "Kawan kamu terjatuh."), ("s1b", C, "Membantu kawan bangun. Itulah tindakan yang baik!"), ("s1c", D, "x"),
     ("s2", C, "Kawan kamu melakukan kesalahan."), ("s2b", C, "Menegur dengan baik. Kawan akan belajar daripada kesilapannya."),
     ("s3", C, "Kamu tidak mendapat apa yang diinginkan."), ("s3b", C, "Bersabar. Pasti ada masanya nanti!"),
     ("y1", D, "Saya anak yang baik!"), ("y2", D, "Saya sabar, dan menghormati orang lain!"),
     ("z1", A, "Saya belajar bahawa kekuatan bukan bermaksud kita perlu bertindak kasar."), ("z2", M, "Betul! Kesabaran dan kelembutan juga boleh membawa kejayaan."), ("z3", A, "Terima kasih, Matahari!"), ("z4", M, "Sama-sama, kawan!"), ("z5", C, "Anak-anak, ingatlah! Kita hendaklah bersabar, bersikap lembut, menghormati orang lain, dan tidak sombong."), ("z6", D, "Jadilah insan yang baik hati!"), ("z7", D, "Kelembutan itu kekuatan!"), ("z8", C, "Terima kasih, kawan-kawan! Jumpa lagi dalam pembelajaran seterusnya!")]
B = [q for q in B if q[2] != "x"]
LEPAS = [("uji", C, "Cuba sendiri! Tekan Angin, atau tekan Matahari. Apakah yang berlaku kepada pengembara?"), ("ujiA", C, "Angin meniup kuat. Pengembara memegang jaketnya dengan lebih erat."), ("ujiM", C, "Matahari bersinar. Pengembara berasa panas, lalu menanggalkan jaketnya."), ("ujiS", C, "Syabas! Kamu sudah mencuba kedua-duanya."),
    ("k_1", A, "Siapakah yang meniup dengan sangat kuat?"), ("k_2", A, "Apakah yang dilakukan oleh pengembara apabila Angin meniup dengan kuat?"), ("k_3", A, "Apakah yang dilakukan oleh Matahari?"), ("k_4", A, "Apakah yang dilakukan oleh pengembara apabila berasa panas?"), ("k_5", A, "Apakah pengajaran daripada kisah Angin dan Matahari?"),
    ("r_1", C, "Betul! Angin."), ("r_2", C, "Betul! Memegang jaket dengan lebih erat."), ("r_3", C, "Betul! Menghasilkan cahaya dan haba."), ("r_4", C, "Betul! Menanggalkan jaket."), ("r_5", C, "Betul! Kita hendaklah bersikap sabar dan lembut."),
    ("betul", C, "Syabas! Jawapan kamu betul!"), ("salah", C, "Jangan risau, cuba lagi!"), ("m_5", C, "Lima daripada lima! Hebat, kamu juara Pendidikan Moral!"), ("m_4", C, "Syabas, cemerlang!"), ("m_3", C, "Bagus, teruskan belajar!"), ("m_0", C, "Jom cuba lagi!"), ("markah", C, "Berapakah markah kamu?"),
    ("e_1", C, "Adakah kamu suka berkawan dengan orang yang sombong?"), ("fikir", C, "Fikir dahulu, ya."), ("j_1", C, "Kita tentu lebih suka berkawan dengan orang yang baik hati, rendah diri, dan menghormati orang lain."), ("e_2", C, "Mengapakah Angin dan Matahari cuba menunjukkan kekuatan masing-masing?"), ("j_2", C, "Angin dan Matahari ingin mengetahui siapa yang lebih kuat, dan mampu membuat pengembara menanggalkan jaketnya."), ("e_3", C, "Apakah yang boleh kita pelajari daripada sikap Matahari?"), ("j_3", C, "Kita hendaklah bersabar, bersikap lembut, dan tidak sombong."),
    ("apa", C, "Apakah yang patut kamu lakukan?"), ("cubaL", C, "Itu bukan tindakan yang baik. Cuba lagi!"), ("jumpa", C, "Syabas, kawan-kawan! Jadilah insan yang baik hati. Jumpa lagi!")]
GAB = {q[0]: q[-1] for q in B+LEPAS if q[1] == D}   # disebut serentak oleh Angin dan Matahari (y1, y2: Ravi dan Mei) (gabung.py)
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def baris(L, awal=.5, sela=.45, akhir=1.0):
        for j, i in enumerate(L): b(i); c(i, awal if j == 0 else .3); w(akhir if i == L[-1] else sela)
    # 1 pembukaan
    v("buka"); b("b0"); w(3.0); baris(("b1", "b1x"), .3, .4, .3); b("fu0"); w(2.4); baris(("b2", "b2x"), .3, .4, .3); b("si0"); w(1.8); baris(("b3", "b4", "b5"), .2, .6, .7); b("b6"); c("b6", 1.0); w(2.8)
    # 2 pertandingan
    v("tanding"); b("t0"); w(3.6); baris(("t1", "t2", "t3", "t4", "t5"), .3, .45, .4); b("t6"); w(2.6)
    # 3 Angin meniup
    v("tiup"); b("u0"); w(1.6); b("fu1"); w(2.6); b("a1"); c("a1", .5); w(.5); b("fu2"); w(3.0); b("topi"); w(2.6); baris(("a2",), .3, 0, 1.0); b("fu3"); w(3.2); baris(("a3",), .5, 0, .9); b("sengih"); w(2.0)
    # 4 Matahari bersinar
    v("suria"); baris(("m1",), .4, 0, .4); b("si1"); w(3.4); b("si2"); w(2.4); b("m2"); c("m2", .3); w(.5); b("lap"); w(1.9); b("tangT"); w(1.9); b("tangJ"); w(4.0); b("m3"); c("m3", .2); w(1.2); baris(("m4", "m5", "m6"), .4, .5, .7); baris(("m7", "m8"), .3, .4, 1.2)
    # uji kuasa (gelung) + kesan
    loop("ujiD", 4)
    v("ujiAng"); b("ujiAng"); w(6.4)
    v("ujiMat"); b("ujiMat"); w(8.0)
    # 5 pengajaran
    v("ajar"); b("p0"); w(1.2); c("p0", .1); w(.8)
    for i in range(1, 5): v(f"n{i}"); baris((f"p{i}",), .5, 0, 1.4)
    v("slogan"); baris(("p5", "p6"), .5, .35, 2.4)
    # 6 kuiz, 7 refleksi, 8 permainan
    v("kuizV"); b("q0"); c("q0", .6); w(1.2); loop("hos", 4); loop("pondok", 4)
    v("refV"); b("f0"); c("f0", .6); w(1.2)
    v("mainV"); b("g0"); c("g0", .6); w(1.3)
    v("s1"); b("s1"); w(1.8); c("s1", .3); w(.8); loop("s1L", 4); v("s1B"); b("s1b"); w(1.2); c("s1b", .5); w(1.6)
    v("s2"); b("s2"); w(1.9); c("s2", .3); w(.8); loop("s2L", 4); v("s2B"); b("s2b"); w(1.0); c("s2b", .5); w(1.6)
    v("s3"); b("s3"); w(1.8); c("s3", .3); w(.8); loop("s3L", 4); v("s3B"); b("s3b"); w(1.4); c("s3b", .5); w(1.6)
    v("anak"); baris(("y1", "y2"), .6, .4, 2.4)
    loop("cuba", 3); loop("pesta", 6)
    v("tutup"); b("z0"); w(1.0); baris(("z1", "z2", "z3", "z4"), .3, .45, .3); b("salam"); w(1.8); baris(("z5",), .3, 0, .7); b("z6"); c("z6", .3); w(.5); b("z7"); c("z7", .2); w(1.6); b("z8"); c("z8", .4); w(3.8)
