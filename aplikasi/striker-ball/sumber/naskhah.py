"""Naskhah dan susunan masa. Pendidikan Jasmani, Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Berhati-hati), muka surat 60: Aktiviti 1 "Striker Ball"."""
C, A, S, D = "cikgu", "adam", "lia", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
# cikgu lelaki; adam = suara murid lelaki, lia = suara murid perempuan
SUARA = dict(cikgu=(O, -4, 4, 1), adam=(O, -20, 17, 1.25), lia=(Y, -20, 15, 1.18), bersama=(O, -20, 17, 1.24))
NM = dict(adam="Adam", lia="Lia", ravi="Ravi", sofi="Sofi", hadi="Hadi", mei="Mei", joni="Joni", ain="Ain")
# rantaian balingan semasa permainan: setiap murid memanggil nama rakan yang dipilih
RT = ("adam", "mei", "ravi", "lia", "hadi", "sofi", "joni", "ain")
LK = ("Berdiri dalam bulatan", "Pilih seorang rakan", "Baling bola dengan rendah", "Tangkap dengan dua tangan")
B = [("b1", C, "Hai, adik-adik! Jom keluar ke padang!"), ("b2", C, "Hari ini, kita akan bermain Striker Ball!"), ("b3", D, "Yeay! Striker Ball!"),
     ("w0", C, "Panaskan badan dahulu. Ikut cikgu!"), ("w1", C, "Lari setempat!"), ("w2", C, "Satu, dua, tiga, empat!"), ("w3", C, "Pusingkan tangan!"), ("w4", C, "Satu, dua, tiga, empat!"),
     ("s0", C, "Satu kumpulan ada lapan orang."), ("s1", C, "Berdiri dalam bulatan."), ("s2", C, "Buka tangan kamu. Jarakkan diri daripada rakan."), ("s3", C, "Setiap kumpulan mendapat sebiji bola."),
     ("c0", C, "Beginilah cara bermain."), ("c1", C, "Satu. Pilih seorang rakan."), ("c1r", A, "Mei!"), ("c2", C, "Dua. Baling bola kepada rakan itu."), ("c3", C, "Tiga. Tangkap bola dengan kedua-dua belah tangan."), ("c4", C, "Semua murid mendapat peluang membaling dan menangkap."),
     ("r0", C, "Ingat peraturan keselamatan!"), ("r1", C, "Baling bola dengan rendah dan terkawal."), ("r2", C, "Jangan sasarkan muka atau badan rakan."), ("r3", C, "Kekal di kawasan sendiri, supaya kita tidak berlanggar."),
     ("m0", C, "Sedia! Mula!"), *[(f"m{i+1}", A if RT[i] in ("adam", "ravi", "hadi", "joni") else S, NM[RT[(i+1) % 8]]+"!") for i in range(8)], ("m9", C, "Hebat! Semua sudah mendapat peluang."),
     ("j0", C, "Sekarang, undur selangkah."), ("j1", C, "Jaraknya lebih jauh. Cuba lagi!"), ("j1r", A, "Lia!"), ("j2", C, "Jika sukar, dekatkan semula jarak kamu."),
     ("t1", C, "Sekarang, tenangkan badan. Tarik nafas."), ("t2", C, "Hembus perlahan-lahan."),
     ("q0", C, "Jom uji minda! Ada lima soalan."),
     ("z1", C, "Syabas! Kamu pandai membaling dan menangkap bola."), ("z2", C, "Bermainlah dengan selamat, dan jaga rakan kamu."), ("z3", D, "Jom main Striker Ball!")]
KD = ["Betul! Tangkap dengan kedua-dua belah tangan.", "Betul! Baling dengan rendah dan terkawal.", "Betul! Kekal di kawasan sendiri."]
KUIZ = [("Bagaimanakah kita berdiri?", ("Dalam bulatan", "Dalam satu barisan", "Rapat-rapat"), 0, "Kita berdiri dalam bulatan."), ("Bagaimanakah kita menangkap bola?", ("Dengan satu tangan", "Dengan kaki", "Dengan dua tangan"), 2, "Kita menangkap bola dengan dua tangan."),
        ("Bagaimanakah cara membaling yang selamat?", ("Tinggi dan kuat", "Rendah dan terkawal", "Ke arah muka rakan"), 1, "Baling bola dengan rendah dan terkawal."), ("Di manakah kita berada semasa bermain?", ("Di kawasan sendiri", "Di kawasan rakan", "Di tengah bulatan"), 0, "Kita kekal di kawasan sendiri."),
        ("Kamu sudah mahir. Apakah yang kamu ubah?", ("Warna bola", "Jarak antara murid", "Nama rakan"), 1, "Kita tambah jarak antara murid.")]
NO = ("Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Lapan", "Sembilan", "Sepuluh")
LEPAS = [*[(f"no_{i}", C, t+".") for i, t in enumerate(NO, 1)],
    ("ss_0", C, "Susun langkah permainan mengikut urutan."), ("ss_9", C, "Syabas! Sekarang, kamu boleh bermain di padang."), *[(f"ss_{i}", C, t+".") for i, t in enumerate(LK, 1)],
    ("kd_0", C, "Gambar manakah menunjukkan cara yang betul?"), *[(f"kb_{i}", C, t) for i, t in enumerate(KD, 1)],
    ("lo_0", C, "Kamu memegang bola. Baling bola kepada rakan yang dipilih."), *[(f"lo_{k}", C, f"Baling kepada {NM[k]}.") for k in ("mei", "ravi", "lia", "hadi", "sofi", "joni", "ain")], ("lo_x", C, "Itu rakan lain. Cuba lagi."), ("lo_k", C, "Tekan butang baling, apabila penunjuk di kawasan hijau."), ("lo_t", C, "Terlalu kuat! Cuba lagi."), ("lo_r", C, "Terlalu perlahan! Cuba lagi."), ("lo_y", C, "Bagus! Rendah dan terkawal."), ("lo_j", C, "Sekarang, jaraknya lebih jauh."), ("lo_9", D, "Tangkapan yang hebat!"),
    ("gi_0", C, "Pilih bilangan pemain. Kemudian, tekan bola untuk memilih penerima."), ("gi_9", C, "Semua pemain sudah mendapat peluang!"),
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    v("buka"); w(4.2); kata("b1", .2, .5); kata("b2", .2, .6); b("b3"); c("b3", .4); w(4.0)
    v("panas"); kata("w0", .9, .4); kata("w1", .1, 1.4); kata("w2", .1, 1.2); kata("w3", .3, 1.2); kata("w4", .1, 1.5)
    v("sedia"); kata("s0", .9, 1.0); kata("s1", .3, 2.2); kata("s2", .3, 1.3); kata("s3", .3, 1.6)
    v("cara"); kata("c0", .8, .4); kata("c1", .3, .3); kata("c1r", .2, .9); kata("c2", .3, 1.6); kata("c3", .3, 1.7); kata("c4", .3, 2.2)
    v("selamat"); kata("r0", .8, .5); kata("r1", .3, 1.9); kata("r2", .3, 1.7); kata("r3", .3, 1.9)
    v("main"); kata("m0", 1.1, .9)
    for i in range(1, 9): kata(f"m{i}", .25, 1.75)
    kata("m9", .3, 1.7)
    v("jauh"); kata("j0", .8, 1.6); kata("j1", .3, .2); kata("j1r", .2, 2.1); kata("j2", .3, 2.2)
    v("tenang"); kata("t1", .9, 1.8); kata("t2", .2, 2.6)
    v("cabar"); kata("q0", .8, 1.3)
    v("tutup"); kata("z1", .9, .6); kata("z2", .2, .7); b("z3"); c("z3", .2); w(4.4)
    for i in ("latarP", "latarG", "pesta"): loop(i, 4)
