"""Naskhah dan susunan masa. Pendidikan Moral, Transisi Tahun 1, tema Dunia di Sekeliling Saya, Misteri Alam Rimba, muka surat 44:
Aktiviti 1 Cerita Teladan (Singa dan Tikus) dan Aktiviti 2 Haiwan Liar Sahabat Alam."""
C, R, M, SI, TI, D = "cikgu", "ravi", "mei", "singa", "tikus", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -10, 5, 1), ravi=(O, -22, 16, 1.24), mei=(Y, -22, 14, 1.17), singa=(O, -8, -14, .86), tikus=(Y, -26, 34, 1.42), bersama=(O, -22, 16, 1.24))
HW = [("si", "Singa"), ("ga", "Gajah"), ("zi", "Zirafah"), ("mo", "Monyet"), ("bu", "Buaya")]
B = [("b1", R, "Hai kawan-kawan! Selamat datang ke Misteri Alam Rimba!"), ("b2", M, "Wah! Banyaknya haiwan di dalam hutan ini. Jom kita teroka dan belajar bersama-sama!"),
     ("b3", C, "Hari ini, kita ada dua misi."), ("b4", C, "Misi satu, Cerita Teladan."), ("b5", C, "Misi dua, Haiwan Liar Sahabat Alam."),
     ("c0", C, "Kisah Singa dan Tikus."), ("c1", C, "Pada suatu hari, seekor singa sedang tidur dengan nyenyak di bawah pokok yang rendang."), ("c2", C, "Seekor tikus kecil berlari-lari, lalu terpijak badan singa secara tidak sengaja."), ("c3", C, "Singa terjaga, lalu menangkap tikus."),
     ("d1", SI, "Kenapa kamu mengganggu tidur saya?"), ("d2", TI, "Maafkan saya, wahai singa. Tolong lepaskan saya. Mana tahu, suatu hari nanti, saya dapat membantu kamu."), ("c4", C, "Singa ketawa kecil, lalu melepaskan tikus."),
     ("c5", C, "Beberapa hari kemudian, singa berjalan di dalam hutan, lalu terkena perangkap jaring pemburu."), ("c6", C, "Singa cuba melepaskan diri, tetapi tidak berjaya."), ("c7", C, "Singa mengaum meminta pertolongan."), ("c8", C, "Tikus terdengar suara singa, lalu berlari ke arahnya."),
     ("d3", TI, "Jangan risau, saya akan membantu kamu!"), ("c9", C, "Tikus menggigit tali jaring sehingga putus."), ("c10", C, "Akhirnya, singa berjaya melepaskan diri."), ("d4", SI, "Terima kasih, wahai tikus. Rupanya, haiwan kecil seperti kamu juga boleh membantu saya."),
     ("n0", C, "Apakah pengajaran cerita ini?"), ("n1", C, "Baik hati. Kita hendaklah membantu orang lain."), ("n2", C, "Tolong-menolong. Kita perlu saling membantu."), ("n3", C, "Bertimbang rasa. Kita hendaklah menghormati dan menghargai orang lain."),
     ("n4", C, "Kawan-kawan, jangan pandang rendah terhadap orang lain. Walaupun kecil, kita tetap boleh melakukan perkara yang baik."), ("n5", D, "Buat baik dibalas baik!"),
     ("h0", C, "Wah! Sekarang kita akan mengenali haiwan liar yang tinggal di dalam hutan."), *[("h_"+k, C, n+"!") for k, n in HW], ("h9", C, "Setiap haiwan mempunyai bunyi, bentuk badan, makanan, dan habitat yang berbeza."),
     ("m0", C, "Adik-adik, tahukah kamu? Setiap haiwan mempunyai makanan yang berbeza."), ("m_si", C, "Singa makan daging."), ("m_ga", C, "Gajah makan rumput, daun, dan buah-buahan."), ("m_zi", C, "Zirafah makan daun pokok."), ("m_mo", C, "Monyet makan buah-buahan."), ("m_bu", C, "Buaya makan ikan dan haiwan lain."), ("m9", C, "Jom kita padankan haiwan dengan makanannya!"),
     ("g0", C, "Habitat ialah tempat haiwan tinggal dan mencari makanan."), ("g1", C, "Ini hutan, kawasan pokok dan tumbuhan. Monyet dan gajah tinggal di hutan."), ("g2", C, "Ini sungai, kawasan air tawar. Buaya tinggal di sungai dan kawasan berair."), ("g3", C, "Ini padang rumput, kawasan terbuka yang luas. Singa, zirafah, dan gajah tinggal di sini."), ("g4", C, "Setiap haiwan memerlukan tempat tinggal yang selamat untuk hidup."),
     ("s0", C, "Kawan-kawan, haiwan liar juga memerlukan tempat tinggal yang selamat."), ("s1", C, "Satu, jangan ganggu haiwan liar."), ("s2", C, "Dua, jangan buang sampah ke dalam sungai."), ("s3", C, "Tiga, jangan rosakkan hutan."), ("s4", C, "Empat, jangan memburu haiwan secara haram."), ("s5", C, "Lima, lindungi habitat haiwan."),
     ("s6", C, "Kita tidak boleh mengganggu, mencederakan, atau memburu haiwan sesuka hati."), ("s7", C, "Kita hendaklah menjaga kebersihan hutan, sungai, dan alam sekitar."), ("s8", D, "Sayangi haiwan, sayangi alam!"),
     ("p0", C, "Hebat! Sekarang kita akan menjadi Sahabat Alam!"), ("p1", D, "Saya sayang haiwan liar!"), ("p2", C, "Jom hasilkan lencana kamu sendiri! Tulis nama, pilih haiwan kegemaran, dan hiaskan dengan hati."),
     ("k0", R, "Jom kita uji minda!"),
     ("z1", C, "Alhamdulillah! Hari ini kita telah belajar tentang cerita teladan dan haiwan liar."), ("z2", C, "Kita juga belajar bahawa kita perlu saling membantu, berbuat baik, dan menjaga alam sekitar."), ("z3", C, "Jadilah sahabat kepada semua haiwan!"), ("z4", D, "Saya sayang haiwan liar!"), ("z5", D, "Jaga alam, jaga kehidupan!"), ("z6", C, "Bersama Cikgu Syazone!")]
KUIZ = [("Siapakah haiwan yang membantu singa melepaskan diri daripada jaring?", ("Gajah", "Tikus", "Monyet"), 1, "Tikus."), ("Apakah nilai murni dalam cerita Singa dan Tikus?", ("Tolong-menolong", "Bergaduh", "Mementingkan diri"), 0, "Tolong-menolong."), ("Apakah makanan kegemaran zirafah?", ("Ikan", "Daun", "Daging"), 1, "Daun."),
        ("Di manakah buaya biasanya tinggal?", ("Sungai", "Padang pasir", "Puncak gunung"), 0, "Sungai."), ("Bagaimanakah kita menjaga haiwan liar?", ("Mengganggu haiwan", "Merosakkan habitat", "Menjaga habitat haiwan"), 2, "Menjaga habitat haiwan.")]
LEPAS = [*[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("s_0", C, "Adik-adik, bolehkah kamu susun gambar ini mengikut urutan cerita?"), ("s_1", C, "Singa sedang tidur di bawah pokok."), ("s_2", C, "Tikus mengganggu singa dan meminta dilepaskan."), ("s_3", C, "Singa terperangkap dalam jaring."), ("s_4", C, "Tikus menggigit jaring dan menyelamatkan singa."), ("s_9", C, "Tahniah! Kamu hebat!"),
    ("t_1", C, "Hampir betul! Mula-mula, apakah yang singa lakukan di bawah pokok?"), ("t_2", C, "Cuba ingat. Siapakah yang mengganggu singa yang sedang tidur?"), ("t_3", C, "Cuba ingat. Apakah yang berlaku kepada singa di dalam hutan?"),
    ("w_0", C, "Dengar bunyi ini. Haiwan apakah ini?"), *[(f"y_{k}", C, f"Betul! Ini bunyi {n.lower()}.") for k, n in HW if k in ("si", "ga", "mo")],
    ("f_0", C, "Seret setiap haiwan ke makanannya."), ("f_si", C, "Singa makan daging."), ("f_ga", C, "Gajah makan rumput dan daun."), ("f_zi", C, "Zirafah makan daun pokok."), ("f_mo", C, "Monyet makan buah-buahan."), ("f_bu", C, "Buaya makan ikan."), ("f_9", C, "Syabas! Semua haiwan sudah mendapat makanannya."),
    ("e_0", C, "Di manakah haiwan ini tinggal? Seret haiwan ke habitatnya."), ("e_si", C, "Singa tinggal di padang rumput."), ("e_ga", C, "Gajah boleh tinggal di hutan dan di padang rumput."), ("e_zi", C, "Zirafah tinggal di padang rumput."), ("e_mo", C, "Monyet tinggal di hutan."), ("e_bu", C, "Buaya tinggal di sungai."), ("e_9", C, "Syabas! Semua haiwan sudah pulang ke habitatnya."),
    ("l_1", C, "Tulis nama kamu."), ("l_2", C, "Pilih haiwan kegemaran kamu."), ("l_3", C, "Pilih warna hati."), ("l_9", C, "Cantiknya lencana kamu! Kamu ialah Sahabat Alam!"),
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
# soalan bunyi: suara guru, kemudian rakaman haiwan sebenar
BUNYI = dict(w_si=("singa", 2), w_ga=("gajah", 1), w_mo=("cimpanzi", 1))
LEPAS += [(i, C, "Dengar bunyi ini. Haiwan apakah ini?") for i in BUNYI]
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    # 1 pembukaan
    v("buka"); b("b0"); w(5.2); b("b1"); c("b1", .3); w(.4); b("b2"); c("b2", .2); w(.5); b("bt"); w(4.4); b("b3"); c("b3", .2); b("b4"); c("b4", .3); w(.6); b("b5"); c("b5", .3); w(1.1)
    # 2 cerita: singa melepaskan tikus
    v("cerita"); b("c0"); c("c0", .5); w(.9); b("c1"); c("c1", .3); w(.6); b("c2"); c("c2", .2); w(.7); b("c3"); c("c3", 1.0); w(.6); b("d1"); c("d1", .2); w(.4); b("d2"); c("d2", .2); w(.5); b("c4"); c("c4", .2); w(3.0)
    # 3 cerita: tikus menyelamatkan singa
    v("jaring"); b("c5"); c("c5", .7); w(.6); b("c6"); c("c6", .5); w(.9); b("c7"); c("c7", .2); w(2.4); b("c8"); c("c8", .2); w(.5); b("d3"); c("d3", .3); w(.4); b("c9"); c("c9", .2); w(2.0); b("c10"); c("c10", .6); w(1.2); b("d4"); c("d4", .2); w(2.2)
    # 4 nilai murni
    v("nilai"); b("n0"); c("n0", .6); w(.5)
    for i in "123": b("n"+i); c("n"+i, .2); w(.9)
    b("n4"); c("n4", .3); w(.5); b("n5"); c("n5", .2); w(2.4)
    # 5 lima haiwan liar
    v("haiwan"); b("h0"); c("h0", .8); w(.6)
    for k, _ in HW: b("h_"+k); c("h_"+k, 1.1); w(2.9)
    b("h9"); c("h9", .3); w(.9)
    # 6 makanan
    v("makan"); b("m0"); c("m0", .6); w(.5)
    for k, _ in HW: b("m_"+k); c("m_"+k, .4); w(1.7)
    b("m9"); c("m9", .3); w(6.6)
    # 7 habitat
    v("habitat"); b("g0"); c("g0", .6); w(.6)
    for i in "123": b("g"+i); c("g"+i, .5); w(1.2)
    b("g4"); c("g4", .3); w(1.0)
    # 8 sayangi haiwan
    v("sayang"); b("s0"); c("s0", .6); w(.6)
    for i in "12345": b("s"+i); c("s"+i, .4); w(2.0)
    b("s6"); c("s6", .3); w(.5); b("s7"); c("s7", .3); w(.5); b("s8"); c("s8", .2); w(2.4)
    # 9 lencana
    v("lencana"); b("p0"); c("p0", .6); w(.6); b("p1"); c("p1", .5); w(1.6); b("p2"); c("p2", .2); w(1.6)
    # 10 kuiz
    v("cabar"); b("k0"); w(1.0); c("k0", .1); w(1.3)
    # 11 penutup
    v("tutup")
    for i, s in (("z1", .6), ("z2", .5), ("z3", .5), ("z4", .4), ("z5", .4)): b(i); c(i, s); w(.7)
    b("z6"); c("z6", .2); w(3.8)
    for i in ("latarC", "latarN", "latarZ", "latarS", "latarP"): loop(i, 4)
    loop("pesta", 5)
