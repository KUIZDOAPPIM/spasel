"""Naskhah dan susunan masa. Isi mengikut buku teks Alam dan Manusia, tema Dunia di Sekeliling Saya, Misteri Alam Rimba, muka surat 46:
Aktiviti 1 Tapak Kakiku (meneroka dan memadankan, melakar, melakonkan) dan Aktiviti 2 Kok, Kok, Kok (bunyi ayam, cawan kertas)."""
C = "cikgu"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(O, -13, 4, 1), danish=(O, -24, 16, 1.24), alya=(Y, -25, 14, 1.17))
B = [("b1", C, "Hai adik-adik! Selamat datang ke Misteri Alam Rimba!"), ("b2", C, "Hari ini kita akan menjadi penyiasat cilik."), ("b3", C, "Kita akan mencari siapakah pemilik tapak kaki misteri ini!"), ("b4", "danish", "Eh, tapak kaki siapakah ini?"),
     ("t1", C, "Aktiviti satu. Tapak Kakiku!"), ("t2", C, "Adik-adik, setiap haiwan mempunyai bentuk tapak kaki yang berbeza!"),
     ("a1", C, "Ini tapak kaki beruang. Ada lima jari dan cakar yang tajam."), ("a2", C, "Ini tapak kaki kambing. Kukunya terbelah dua."), ("a3", C, "Ini tapak kaki ayam. Ayam ialah sejenis burung. Jarinya kurus dan panjang."), ("a4", C, "Ini tapak kaki itik. Jarinya berselaput."), ("a5", C, "Ini tapak kaki kuda. Kukunya bulat dan tidak terbelah."),
     ("t3", C, "Tapak kaki membantu kita mengenali haiwan."), ("t4", C, "Jom teka tapak kaki!"),
     ("h0", C, "Jom tiru pergerakan haiwan!"), ("h1", C, "Ayam berjalan terkedek-kedek."), ("h2", C, "Itik berjalan sambil menghayunkan badan."), ("h3", C, "Kucing berjalan perlahan."), ("h4", C, "Kuda berlari dan melompat."), ("h5", C, "Burung mengepakkan sayap."),
     ("m1", C, "Sekarang, semua murid bangun! Mari kita tiru pergerakan haiwan!"),
     ("f0", C, "Aktiviti dua. Kok, kok, kok!"), ("f1", C, "Adik-adik, siapakah yang berbunyi kok, kok, kok?"), ("f2", C, "Ayam jantan berkokok."), ("f3", C, "Anak ayam berbunyi ciap-ciap."), ("f4", C, "Ayam betina berbunyi kok-kok."),
     ("e1", C, "Jom hasilkan bunyi ayam!"), ("e2", C, "Kita perlukan cawan kertas, benang kait, klip kertas dan span nipis."),
     ("g1", C, "Langkah satu. Tebuk dasar cawan kertas dan masukkan benang."), ("g2", C, "Langkah dua. Ikat hujung benang pada klip kertas dengan kemas."), ("g3", C, "Langkah tiga. Lembapkan span nipis."), ("g4", C, "Langkah empat. Kepitkan span pada benang."), ("g5", C, "Langkah lima. Sentapkan span ke bawah."),
     ("e3", "alya", "Wah, bunyinya seperti ayam!"), ("e4", C, "Ulangi dengan pelbagai jenis benang, saiz cawan dan cara sentapan."),
     ("k1", C, "Cabaran saintis cilik! Jom jawab kuiz."),
     ("z1", C, "Wah! Hebatlah adik-adik hari ini!"), ("z2", C, "Hari ini kita sudah belajar mengenali tapak kaki haiwan, meniru pergerakan haiwan dan menghasilkan bunyi ayam menggunakan cawan kertas."), ("z3", C, "Tahniah, penyiasat cilik!")]
# dimainkan oleh aplikasi (bukan di dalam klip)
LEPAS = [("siapa", C, "Siapakah pemilik tapak kaki ini?"), ("hebat", C, "Hebat! Jawapan adik betul!"), ("cuba", C, "Cuba lagi, adik! Jangan putus asa!"),
    *[("n_"+i, C, t) for i, t in (("beruang", "Beruang!"), ("kambing", "Kambing!"), ("ayam", "Ayam!"), ("itik", "Itik!"), ("kuda", "Kuda!"))],
    ("lakar", C, "Sekarang, lakarkan tapak kaki haiwan."), ("cantik", C, "Cantiknya lakaran kamu!"),
    ("r1", C, "Jalan seperti ayam!"), ("r2", C, "Jalan seperti itik!"), ("r3", C, "Lompat seperti arnab!"), ("r4", C, "Kepakkan tangan seperti burung!"), ("syabas", C, "Syabas!"),
    ("bunyi", C, "Tekan gambar untuk mendengar bunyinya."), ("tarik", C, "Tarik span ke bawah!"),
    ("q1", C, "Apakah yang membantu kita mengenali haiwan melalui kesan di tanah?"), ("q2", C, "Haiwan manakah yang mempunyai tapak kaki berselaput?"), ("q3", C, "Apakah bunyi ayam jantan?"), ("q4", C, "Apakah bahan yang digunakan untuk menghasilkan bunyi ayam?"),
    ("p1", C, "Tapak kaki. Daun. Atau bunga."), ("p2", C, "Itik. Kucing. Atau kuda."), ("p3", C, "Mengiau. Berkokok. Atau menggonggong."), ("p4", C, "Cawan kertas dan benang. Batu dan daun. Atau pensel dan buku."),
    ("s1", C, "Hebat! Tapak kaki membantu kita mengenali haiwan."), ("s2", C, "Syabas! Itik mempunyai tapak kaki berselaput."), ("s3", C, "Bagus! Ayam jantan berkokok."), ("s4", C, "Tahniah! Cawan kertas dan benang."),
    ("jumpa", C, "Terima kasih. Jumpa lagi, penyiasat cilik!")]
X = {}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def gelung(i, s): v(i); b(i); w(s)
    v("buka"); b("b0"); w(6.0); b("b1"); c("b1", .4); w(.3); b("b2"); c("b2", .3); w(.35); b("b3"); c("b3", .3); w(.5); b("b4"); c("b4", .6); w(2.4)
    v("tapak"); c("t1", .6); w(.6); b("t2"); c("t2", .3); w(1.0)
    for i in (1, 2, 3, 4, 5): v(f"K{i}"); b(f"K{i}"); w(1.5); c(f"a{i}", .3); w(1.5)
    v("kenal"); c("t3", .8); w(1.6)
    v("tekaV"); c("t4", .5); w(1.0)
    v("haiwan"); b("h0"); c("h0", .5); w(.7)
    for i in (1, 2, 3, 4, 5): b(f"h{i}"); c(f"h{i}", .3); w(max(.9, 4.3-g.D(f"h{i}")-.3))
    v("bangun"); c("m1", .4); w(.7)
    gelung("tiru1", 4); gelung("tiru2", 4); gelung("tiru3", 4); gelung("tiru4", 4)
    v("ladang"); b("f0"); c("f0", 2.9); w(.5); b("f1"); w(2.0); c("f1", .2); w(2.2); b("f2"); c("f2", .3); w(2.7); b("f3"); c("f3", .3); w(2.2); b("f4"); c("f4", .3); w(2.8)
    gelung("ayamL", 5)
    v("bahan"); c("e1", .6); w(.4); b("e2"); c("e2", .3); w(1.6)
    v("L1"); c("g1", .4); w(4.6); v("L2"); c("g2", .4); w(4.2); v("L3"); c("g3", .4); w(4.2); v("L4"); c("g4", .4); w(4.0); v("L5"); c("g5", .4); w(5.6)
    v("cubaV"); b("e3"); w(2.0); c("e3", .2); w(.5); b("e4"); c("e4", .3); w(1.0)
    v("kuizV"); c("k1", .6); w(.9)
    gelung("fikir", 4); gelung("betul", 3); gelung("salahV", 3)
    v("tutup"); b("z1"); c("z1", .9); w(.4); b("z2"); c("z2", .3); w(.5); b("z3"); c("z3", .4); w(.4); b("z4"); w(6.0)
    v("kad"); b("kad"); w(42/30)
