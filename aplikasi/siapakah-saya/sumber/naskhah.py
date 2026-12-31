"""Naskhah dan susunan masa. Isi mengikut buku teks Bahasa Melayu (Transisi Tahun 1), subtema Misteri Alam Rimba, muka surat 38:
Aktiviti 1 Siapakah Saya? dan Aktiviti 2 Makanan Kegemaran Saya! (kraf ikan kertas)."""
C, A, S, R, D = "cikgu", "amir", "aisyah", "rimba", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
Z, H, G, N_, K, U = "zebra", "harimau", "gajah", "arnab", "kura", "burung"
SUARA = dict(cikgu=(Y, -8, 5, 1), amir=(O, -22, 16, 1.24), aisyah=(Y, -22, 14, 1.17), rimba=(Y, -20, 28, 1.32), bersama=(O, -22, 16, 1.24), zebra=(O, -14, 10, 1.10), harimau=(O, -4, -14, .86), gajah=(O, -2, -22, .78), arnab=(Y, -24, 34, 1.40), kura=(O, -22, -4, .92), burung=(Y, -26, 44, 1.50))
HW = (("ze", Z, "Zebra", ("Ze", "bra"), "Misi pertama! Siapakah di sebalik pokok itu?", ("Saya mempunyai badan berbelang hitam dan putih.", "Saya mempunyai empat kaki.", "Saya suka makan rumput."), ("Berbelang hitam dan putih.", "Mempunyai empat kaki.", "Makan rumput."), "Zebra mempunyai belang hitam dan putih.", "Saya makan rumput dan daun."),
      ("ha", H, "Harimau", ("Ha", "ri", "mau"), "Misi kedua! Eh, semak itu bergerak-gerak!", ("Saya mempunyai badan berwarna oren dengan belang hitam.", "Saya mempunyai gigi dan kuku yang tajam.", "Saya ialah haiwan karnivor."), ("Berbelang hitam.", "Berwarna oren.", "Makan daging."), "Harimau mempunyai belang hitam pada badannya.", "Saya makan daging."),
      ("ga", G, "Gajah", ("Ga", "jah"), "Misi ketiga! Wah, besarnya!", ("Badan saya sangat besar.", "Saya mempunyai telinga yang lebar, dan belalai yang panjang.", "Saya suka makan rumput, daun dan tumbuhan."), ("Bertubuh besar.", "Mempunyai belalai.", "Makan tumbuhan."), "Gajah mempunyai belalai yang panjang.", "Saya makan rumput, daun, buah-buahan dan kulit kayu."),
      ("ar", N_, "Arnab", ("Ar", "nab"), "Misi keempat! Siapakah yang melompat itu?", ("Saya mempunyai telinga yang panjang.", "Saya mempunyai bulu yang lembut.", "Saya suka makan rumput dan sayur-sayuran."), ("Bertelinga panjang.", "Berbulu lembut.", "Makan rumput dan sayur-sayuran."), "Arnab mempunyai telinga yang panjang.", "Saya makan rumput, daun, dan sayur-sayuran yang sesuai."),
      ("ku", K, "Kura-kura", ("Ku", "ra", "ku", "ra"), "Misi kelima! Dia berjalan perlahan-lahan.", ("Saya mempunyai cangkerang yang keras.", "Saya berjalan dengan perlahan.", "Saya makan pelbagai jenis tumbuhan, dan makanan lain mengikut jenis saya."), ("Mempunyai cangkerang.", "Bergerak perlahan.", "Makanan bergantung pada jenis kura-kura."), "Kura-kura mempunyai cangkerang yang keras.", "Saya makan tumbuhan, sayur-sayuran, atau makanan lain mengikut spesies."),
      ("bu", U, "Burung", ("Bu", "rung"), "Misi keenam! Dengar, ada bunyi kicauan!", ("Saya mempunyai dua sayap.", "Saya mempunyai paruh, dan boleh terbang.", "Saya makan biji benih, buah-buahan, atau serangga mengikut jenis saya."), ("Mempunyai sayap.", "Mempunyai paruh.", "Makanan berbeza mengikut jenis burung."), "Burung mempunyai dua sayap.", "Saya makan biji benih, buah-buahan, atau serangga mengikut spesies."))
B = [("b1", A, "Hai kawan-kawan! Apa khabar?"), ("b2", S, "Hari ini, kita akan meneroka alam rimba!"), ("b3", R, "Betul! Tetapi, ada satu misteri yang perlu diselesaikan!"), ("b4", A, "Misteri apa tu?"), ("b5", R, "Kita perlu meneka, siapakah haiwan yang bersembunyi di dalam hutan ini!"), ("b6", C, "Misi, siapakah saya? Kenali haiwan bersama-sama!")]
for x, w, nm, suku, m, kl, ci, ay, mk in HW:
    B += [(x+"0", R, m), *[(f"{x}{i+1}", w, q) for i, q in enumerate(kl)], (x+"4", w, "Siapakah saya?"), (x+"5", w, f"Saya {nm.lower()}!"), (x+"6", C, ", ".join(suku)+f". {nm}!"), *[(f"{x}t{i+1}", C, q) for i, q in enumerate(ci)], (x+"a", C, ay), (x+"m", w, mk)]
B += [("f1", R, "Setiap haiwan mempunyai makanan yang berbeza!"), ("f2", A, "Jom kita kenali makanan haiwan!"), ("f3", C, "Wah! Setiap haiwan mempunyai makanan yang berbeza. Kita perlu mengenali makanan haiwan, supaya kita tahu cara menjaga haiwan dengan baik."),
      ("k0", S, "Hari ini, kita akan menghasilkan kraf haiwan yang kreatif!"), ("kg", C, "Ingat! Gunakan gunting dengan pengawasan guru sahaja."), ("k1", C, "Satu. Sediakan kertas berwarna, gunting, gam dan pensel warna."), ("k2", C, "Dua. Lukiskan bentuk badan ikan."), ("k3", C, "Tiga. Potong bentuk ikan, dengan bantuan guru."), ("k4", C, "Empat. Lukiskan mata, sirip dan ekor ikan."), ("k5", C, "Lima. Hasilkan bahagian badan ikan yang boleh dibuka seperti mulut."), ("k6", C, "Enam. Tulis atau lukiskan makanan kegemaran ikan di bahagian dalam kraf."), ("k7", C, "Makanan kegemaran ikan ini ialah sotong!"), ("k8", D, "Hebatnya! Kita telah berjaya menghasilkan kraf haiwan!"),
      ("z1", A, "Hari ini, kita telah mengenali pelbagai jenis haiwan!"), ("z2", S, "Kita juga telah belajar tentang ciri-ciri dan makanan haiwan!"), ("z3", R, "Jangan lupa menyayangi haiwan, dan menjaga alam sekitar!"), ("z4", C, "Setiap haiwan mempunyai keistimewaan tersendiri. Marilah kita menghargai dan melindungi haiwan."), ("z5", D, "Kenali haiwan, sayangi alam!"), ("z6", D, "Saya hebat berbahasa Melayu!"), ("z7", C, "Jumpa lagi, pengembara cilik!")]
LEPAS = [("teka0", C, "Jom teka nama haiwan! Lihat bayang-bayang, dan dengar petunjuknya."),
    ("t_1", Z, "Saya mempunyai belang hitam dan putih."), ("t_2", G, "Saya mempunyai belalai yang panjang."), ("t_3", N_, "Saya mempunyai telinga yang panjang, dan suka melompat."), ("t_4", H, "Saya mempunyai belang hitam pada badan berwarna oren."), ("t_5", K, "Saya mempunyai cangkerang yang keras."), ("t_6", U, "Saya mempunyai sayap dan paruh."),
    ("hebat", C, "Hebat! Kamu memang pandai mengenali haiwan!"), ("takapa", C, "Tak mengapa! Cuba fikir sekali lagi!"), ("syabas", C, "Syabas! Kamu berjaya!"), ("cubaL", C, "Jom cuba lagi!"),
    ("ciri0", C, "Kenali ciri-ciri haiwan. Pilih satu haiwan!"), ("padan0", C, "Siapa makan apa? Padankan haiwan dengan makanannya!"), ("ayat0", C, "Jom bina ayat! Pilih perkataan yang betul."), ("baca", C, "Sekarang, baca ayat ini dengan kuat!"),
    ("kuiz0", R, "Kuiz akhir, Wira Alam Rimba! Sudah bersedia?"), ("k_1", R, "Haiwan apakah yang mempunyai belang hitam dan putih?"), ("k_2", R, "Haiwan apakah yang mempunyai belalai?"), ("k_3", R, "Haiwan apakah yang mempunyai telinga panjang?"), ("k_4", R, "Apakah makanan harimau?"), ("k_5", R, "Mengapakah kita perlu mengetahui makanan haiwan?"),
    ("r_1", C, "Betul! Zebra."), ("r_2", C, "Betul! Gajah."), ("r_3", C, "Betul! Arnab."), ("r_4", C, "Betul! Harimau makan daging."), ("r_5", C, "Betul! Supaya kita tahu cara menjaga haiwan dengan baik."),
    ("m_5", C, "Lima daripada lima! Kamu Wira Alam Rimba!"), ("m_4", C, "Syabas, hebat!"), ("m_3", C, "Bagus, teruskan usaha!"), ("m_0", C, "Jom cuba lagi!"), ("sijil", C, "Tahniah! Kamu kini Pengembara Cilik Alam Rimba!")]
GAB = {q[0]: q[-1] for q in B+LEPAS if q[1] == D}   # disebut serentak oleh Amir, Aisyah dan Rimba (gabung.py)
TAMBAH = [x+k for x in ("ze", "ha", "ga", "ar", "ku", "bu") for k in "5am"]   # suara klip yang juga dipakai dalam permainan
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def baris(L, awal=.5, sela=.45, akhir=1.0):
        for j, i in enumerate(L): b(i); c(i, awal if j == 0 else .3); w(akhir if i == L[-1] else sela)
    # 1 pembukaan
    v("buka"); b("b0"); w(4.2); baris(("b1", "b2", "b3", "b4", "b5"), .3, .4, .5); b("b6"); c("b6", 1.0); w(2.6)
    # 2 siapakah saya: petunjuk, gelung (masa meneka), jawapan
    for x, *_ in HW:
        v("m_"+x); b(x+"0"); c(x+"0", .4); w(.3); b(x+"M"); w(2.4 if x in ("ga", "ku") else 1.8); baris([f"{x}{i}" for i in range(1, 5)], .2, .3, .7)
        loop("l_"+x, 4)
        v("n_"+x); b(x+"5"); c(x+"5", .7); w(.3); b(x+"6"); c(x+"6", .2); w(1.7)
    # 4 ciri-ciri
    for x, *_ in HW: v("c_"+x); b(x+"t0"); w(.3); baris([f"{x}t{i}" for i in (1, 2, 3)], .2, .2, .3); b(x+"a"); c(x+"a", .3); w(1.0)
    # 5 makanan
    v("mkn"); b("f0"); w(1.6); baris(("f1", "f2"), .2, .4, .8)
    for x, *_ in HW: v("e_"+x); b(x+"m"); c(x+"m", .9); w(1.8)
    v("mknT"); b("f3"); c("f3", .5); w(1.2)
    # 6 kraf
    v("kraf"); b("k0"); c("k0", .8); w(.8)
    for i in range(1, 7):
        v(f"kr{i}"); b(f"k{i}"); c(f"k{i}", .4)
        if i == 3: b("kg"); c("kg", .4)
        w(1.6 if i > 3 else 1.3)
    v("krafT"); b("k7"); c("k7", 1.2); w(.8); b("k8"); c("k8", .3); w(1.8)
    # latar permainan dan kuiz
    loop("teka", 4); loop("taman", 4); loop("hos", 4); loop("cuba", 3); loop("pesta", 6)
    # 10 penutup
    v("tutup"); b("z0"); w(1.4); baris(("z1", "z2", "z3"), .3, .4, .5); b("z4"); c("z4", .3); w(.7); b("z5"); c("z5", .3); w(.4); b("z6"); c("z6", .2); w(1.4); b("z7"); c("z7", .3); w(3.4)
