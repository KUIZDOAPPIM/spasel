"""Naskhah dan susunan masa. Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Berhati-hati), muka surat 62: Aktiviti 2 Berhati-hati di Mana Sahaja, dengan poster Peraturan Kantin Sekolah."""
C, A, S, D = "cikgu", "amir", "aisyah", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -8, 7, 1), amir=(O, -20, 17, 1.25), aisyah=(Y, -20, 15, 1.18), bersama=(O, -20, 17, 1.24))
B = [("b1", C, "Hai, adik-adik! Jom berjalan di sekitar sekolah."), ("b2", D, "Jom, cikgu!"), ("b3", C, "Ingat, kita mesti berhati-hati di mana sahaja!"),
     ("k0", C, "Pandang sekeliling. Selamat, atau tidak selamat?"), ("k1", A, "Laluan basah! Jangan berlari di sini."), ("k1n", C, "Betul. Berlari di laluan basah tidak selamat."), ("k2", S, "Beg ini menghalang laluan."), ("k2n", C, "Kawan boleh tersandung. Ini tidak selamat."), ("k3", D, "Jom alihkan beg ke tepi!"), ("k3n", C, "Bagus! Sekarang laluan ini selamat."),
     ("n0", C, "Ini kantin sekolah. Ada lima peraturan."), ("n1", C, "Satu. Jalan. Jangan berlari."), ("n2", C, "Dua. Beratur. Ikut giliran, jangan potong barisan."), ("n3", C, "Tiga. Duduk. Makan di kerusi, jangan sambil berjalan."), ("n4", C, "Empat. Kemas. Buang sisa, dan letak pinggan kotor ke dalam besen."), ("n5", C, "Lima. Lapor. Beritahu guru jika terdapat keadaan bahaya."),
     ("t1", A, "Cikgu, lantai di sini licin!"), ("t2", C, "Terima kasih, Amir. Cikgu letak papan tanda."), ("t3", C, "Jangan lap sendiri. Jauhi tempat itu dahulu."),
     ("l0", C, "Jom sebut, dan buat gaya bersama-sama!"), ("l1", D, "Jalan!"), ("l2", D, "Beratur!"), ("l3", D, "Duduk!"), ("l4", D, "Kemas!"), ("l5", D, "Lapor!"), ("l6", C, "Hebat! Sekali lagi!"), ("m1", D, "Jalan!"), ("m2", D, "Beratur!"), ("m3", D, "Duduk!"), ("m4", D, "Kemas!"), ("m5", D, "Lapor!"),
     ("p0", C, "Sekarang, hasilkan poster keselamatan."), ("p1", S, "Saya lukis gambar, dan tulis pesanan."), ("p2", C, "Tampal poster di tempat yang sesuai."), ("p3", A, "Kami tampal di kantin!"),
     ("q0", C, "Jom uji minda! Ada lima soalan."),
     ("z1", C, "Syabas! Kamu tahu menjaga keselamatan."), ("z2", C, "Patuhi peraturan, dan jaga rakan kamu."), ("z3", D, "Berhati-hati di mana sahaja!")]
KUIZ = [("Bagaimanakah kita bergerak di kantin?", ("Berlari", "Berjalan", "Melompat"), 1, "Kita berjalan, jangan berlari."), ("Ramai murid mahu membeli makanan. Apakah yang perlu dilakukan?", ("Beratur", "Potong barisan", "Menolak rakan"), 0, "Kita beratur dan ikut giliran."),
        ("Di manakah kita makan?", ("Sambil berjalan", "Di atas tangga", "Di kerusi"), 2, "Kita duduk dan makan di kerusi."), ("Kamu sudah selesai makan. Apakah yang perlu dilakukan?", ("Buang sisa dan kemas", "Tinggalkan pinggan", "Terus bermain"), 0, "Buang sisa, dan letak pinggan kotor ke dalam besen."),
        ("Kamu nampak lantai licin di kantin. Apakah yang perlu dilakukan?", ("Main gelongsor", "Beritahu guru", "Diam sahaja"), 1, "Beritahu guru jika terdapat keadaan bahaya.")]
ST = [("lari", "Tidak selamat! Berlari di laluan basah. Kita boleh tergelincir."), ("jalan", "Selamat! Dia berjalan dengan tertib."), ("beg", "Tidak selamat! Beg menghalang laluan. Kawan boleh tersandung."), ("tepi", "Selamat! Beg disusun di tepi.")]
SI = [("lari", "Dia berlari. Kita mesti berjalan."), ("potong", "Dia memotong barisan. Kita mesti beratur."), ("berdiri", "Dia makan sambil berjalan. Kita mesti duduk."), ("sisa", "Pinggan kotor ditinggalkan. Kita mesti kemas."), ("licin", "Lantai basah. Kita mesti lapor kepada guru.")]
SG = [("jalan", "Jalan. Jangan berlari."), ("beratur", "Beratur. Ikut giliran."), ("duduk", "Duduk semasa makan."), ("kemas", "Kemas selepas makan."), ("lapor", "Lapor kepada guru.")]
TP = [("kantin", "Di kantin."), ("koridor", "Di koridor."), ("kelas", "Di dalam kelas.")]
LEPAS = [("st_0", C, "Adakah ini selamat, atau tidak selamat?"), ("st_y", C, "Selamat."), ("st_t", C, "Tidak selamat."), *[(f"st_{k}", C, t) for k, t in ST],
    ("ss_0", C, "Susun lima peraturan kantin mengikut urutan poster."), ("ss_9", D, "Jalan, beratur, duduk, kemas, lapor!"), *[(f"ss_{i}", C, t) for i, t in enumerate(("Jalan.", "Beratur.", "Duduk.", "Kemas.", "Lapor."), 1)],
    ("si_0", C, "Siapakah yang tidak mematuhi peraturan? Cari lima kesalahan di kantin."), *[(f"si_{k}", C, t) for k, t in SI], ("si_y", C, "Yang ini mematuhi peraturan. Bagus!"), ("si_x", C, "Cuba cari di tempat lain."), ("si_9", C, "Syabas! Kamu jumpa kelima-lima kesalahan."),
    ("ps_0", C, "Hasilkan poster kamu. Pilih satu peraturan."), ("ps_1", C, "Pilih tempat untuk menampal poster."), ("ps_2", C, "Pilih warna yang kamu suka."), ("ps_9", C, "Cantiknya poster kamu! Jom cetak dan tampal."), *[(f"sg_{k}", C, t) for k, t in SG], *[(f"tp_{k}", C, t) for k, t in TP],
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    v("buka"); w(4.4); kata("b1", .3, .6); kata("b2", .2, .8); b("b3"); c("b3", .3); w(4.0)
    v("keliling"); kata("k0", .8, .9); kata("k1", 1.0, .2); kata("k1n", .2, 1.1); kata("k2", .6, .2); kata("k2n", .2, .9); kata("k3", .3, .9); kata("k3n", .2, 1.5)
    v("kantin"); kata("n0", 1.0, 1.2); kata("n1", .4, 1.9); kata("n2", .4, 1.7); kata("n3", .4, 1.7); kata("n4", .4, 2.3)
    v("lapor"); kata("n5", .6, .6); kata("t1", .4, .5); kata("t2", .3, 1.4); kata("t3", .3, 1.6)
    v("gaya"); kata("l0", .7, .9); [kata(f"l{i}", .15, 1.35) for i in range(1, 6)]; kata("l6", .2, .6); [kata(f"m{i}", .1, .85) for i in range(1, 6)]; w(1.0)
    v("poster"); kata("p0", .8, .8); kata("p1", .4, 1.6); kata("p2", .4, .8); kata("p3", .4, 1.8)
    v("cabar"); kata("q0", .8, 1.3)
    v("tutup"); kata("z1", .9, .5); kata("z2", .2, .8); b("z3"); c("z3", .2); w(4.4)
    for i in ("latarP", "latarK", "latarR", "pesta"): loop(i, 4)
