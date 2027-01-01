"""Naskhah dan susunan masa. Pendidikan Jasmani, Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Makanan Pilihanku), muka surat 53:
Aktiviti 1 Bakul Makanan (permainan lari berganti-ganti memilih kad makanan berkhasiat)."""
C, A, S, D = "cikgu", "adam", "lia", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -6, 8, 1), adam=(O, -20, 16, 1.25), lia=(Y, -20, 14, 1.18), bersama=(O, -20, 16, 1.24))
# kad yang diambil setiap pasukan; yang berkhasiat dikira
PSK = dict(merah=("pisang", "burger", "air", "epal"), biru=("brokoli", "ikan", "oren", "susu"), hijau=("lobak", "kentangG", "telur", "kek")); TAK = ("burger", "kentangG", "kek", "coklat")
NM = dict(pisang="Pisang", epal="Epal", oren="Oren", tembikai="Tembikai", brokoli="Brokoli", lobak="Lobak merah", tomato="Tomato", ikan="Ikan", telur="Telur", nasi="Nasi", susu="Susu", air="Air kosong", burger="Burger", kentangG="Kentang goreng", kek="Kek", coklat="Coklat")
LK = ("Lari ke tempat kad", "Pilih sekeping kad", "Bawa kad ke garisan permulaan", "Masukkan kad ke dalam bakul", "Sentuh tangan rakan")
B = [("b1", C, "Hai, adik-adik! Jom keluar ke padang!"), ("b2", C, "Hari ini kita akan bermain Bakul Makanan!"), ("b3", D, "Yeay! Bakul Makanan!"),
     ("w0", C, "Panaskan badan dahulu. Ikut cikgu!"), ("w1", C, "Lari setempat!"), ("w2", C, "Satu, dua, tiga, empat!"), ("w3", C, "Angkat tangan, buka dan tutup!"), ("w4", C, "Satu, dua, tiga, empat!"),
     ("s0", C, "Sekarang, ada tiga pasukan."), ("s1", C, "Pasukan merah!"), ("s2", C, "Pasukan biru!"), ("s3", C, "Pasukan hijau!"), ("s4", C, "Ada satu bakul untuk setiap pasukan."), ("s5", C, "Kad gambar makanan diletakkan di satu tempat."),
     ("c0", C, "Beginilah cara bermain."), ("c1", C, "Satu. Murid pertama berlari ke tempat kad."), ("c2", C, "Dua. Pilih sekeping kad makanan."), ("c3", C, "Tiga. Bawa kad itu ke garisan permulaan."), ("c4", C, "Empat. Masukkan kad ke dalam bakul."), ("c5", C, "Lima. Sentuh tangan rakan seterusnya."), ("c6", C, "Ulang sehingga semua mendapat giliran."), ("c7", C, "Ingat! Lari di lorong sendiri, dan jangan menolak rakan."),
     ("k0", C, "Pilih makanan yang berkhasiat!"), ("k1", C, "Buah-buahan dan sayur-sayuran."), ("k2", C, "Ikan, telur, dan susu."), ("k3", C, "Air kosong juga baik untuk badan."), ("k4", C, "Burger, kentang goreng, dan kek, makan sekali-sekala sahaja."),
     ("m0", C, "Sedia! Mula!"), ("m1", C, "Merah memilih pisang!"), ("m2", C, "Biru memilih brokoli!"), ("m3", C, "Hijau memilih lobak merah!"), ("m4", A, "Giliran kamu, Lia!"), ("m5", C, "Cepat, tetapi selamat!"), ("m6", C, "Semua kad sudah di dalam bakul. Tamat!"),
     ("n0", C, "Jom kira makanan berkhasiat!"), ("n1", C, "Pasukan merah."), ("n1b", C, "Satu, dua, tiga. Tiga makanan berkhasiat!"), ("n2", C, "Pasukan hijau."), ("n2b", C, "Satu, dua. Dua makanan berkhasiat!"), ("n3", C, "Pasukan biru."), ("n3b", C, "Satu, dua, tiga, empat. Empat makanan berkhasiat!"), ("n4", C, "Pasukan biru menang! Tahniah!"), ("n5", C, "Semua pasukan hebat, kerana kita bekerjasama."),
     ("t1", C, "Sekarang, tenangkan badan. Tarik nafas."), ("t2", C, "Hembus perlahan-lahan."),
     ("q0", C, "Jom uji minda! Ada lima soalan."),
     ("z1", C, "Syabas, adik-adik! Badan kita cergas dan sihat."), ("z2", C, "Pilihlah makanan berkhasiat setiap hari."), ("z3", D, "Jom main Bakul Makanan!")]
TY = [(("pisang", "burger", "coklat"), 0), (("kentangG", "brokoli", "kek"), 1), (("burger", "kek", "susu"), 2)]
KUIZ = [("Apakah yang kita masukkan ke dalam bakul?", ("Kad makanan", "Bola", "Batu"), 0, "Kita masukkan kad makanan ke dalam bakul."), ("Yang manakah makanan berkhasiat?", ("Kentang goreng", "Lobak merah", "Kek"), 1, "Lobak merah makanan berkhasiat."),
        ("Selepas memasukkan kad, apakah yang kita buat?", ("Sentuh tangan rakan", "Terus duduk", "Ambil kad rakan"), 0, "Kita sentuh tangan rakan seterusnya."), ("Bagaimanakah cara berlari yang selamat?", ("Menolak rakan", "Lari di lorong sendiri", "Menutup mata"), 1, "Kita lari di lorong sendiri."),
        ("Merah ada tiga makanan berkhasiat. Biru ada empat. Siapakah pemenang?", ("Pasukan merah", "Pasukan biru"), 1, "Empat lebih banyak daripada tiga. Pasukan biru menang!")]
NO = ("Kosong", "Satu", "Dua", "Tiga", "Empat", "Lima")
LEPAS = [*[(f"y_{k}", C, t+".") for k, t in NM.items()], *[(f"no_{i}", C, t+".") for i, t in enumerate(NO)],
    ("gm_0", C, "Jom bermain bertiga! Pilih satu kad makanan berkhasiat untuk bakul pasukan kamu."), ("gm_m", C, "Giliran pasukan merah. Pilih satu kad."), ("gm_b", C, "Giliran pasukan biru. Pilih satu kad."), ("gm_h", C, "Giliran pasukan hijau. Pilih satu kad."), ("ps_m", C, "Pasukan merah."), ("ps_b", C, "Pasukan biru."), ("ps_h", C, "Pasukan hijau."), ("gm_y", C, "Berkhasiat!"), ("gm_x", C, "Makan sekali-sekala sahaja."), ("gm_k", C, "Jom kira makanan berkhasiat!"), ("gm_9m", C, "Pasukan merah menang! Tahniah!"), ("gm_9b", C, "Pasukan biru menang! Tahniah!"), ("gm_9h", C, "Pasukan hijau menang! Tahniah!"), ("gm_s", C, "Seri! Semua pasukan hebat!"),
    ("ss_0", C, "Susun langkah permainan mengikut urutan."), ("ss_9", C, "Syabas! Sekarang, kamu boleh bermain di padang."), *[(f"ss_{i}", C, t+".") for i, t in enumerate(LK, 1)],
    ("t_0", C, "Yang manakah makanan berkhasiat?"), *[(f"tb_{i}", C, NM[p[j]]+" makanan berkhasiat." if p[j] != "susu" else "Susu minuman berkhasiat.") for i, (p, j) in enumerate(TY, 1)],
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    v("buka"); w(4.2); kata("b1", .2, .5); kata("b2", .2, .6); b("b3"); c("b3", .4); w(4.0)
    v("panas"); kata("w0", .9, .4); kata("w1", .1, 1.4); kata("w2", .1, 1.2); kata("w3", .3, 1.0); kata("w4", .1, 1.4)
    v("sedia"); kata("s0", .8, .3); kata("s1", .2, .9); kata("s2", .2, .9); kata("s3", .2, .9); kata("s4", .3, 1.3); kata("s5", .3, 1.6)
    v("cara"); kata("c0", .8, .3); kata("c1", .3, 1.2); kata("c2", .3, 1.2); kata("c3", .3, 1.0); kata("c4", .3, 1.2); kata("c5", .3, 1.3); kata("c6", .3, 1.2); kata("c7", .4, 1.6)
    v("khasiat"); kata("k0", .8, .5); kata("k1", .3, 1.5); kata("k2", .3, 1.5); kata("k3", .3, 1.2); kata("k4", .3, 1.6)
    v("main"); kata("m0", 1.0, 1.6); kata("m1", .4, .9); kata("m2", .3, .9); kata("m3", .3, .9); kata("m4", .7, 1.2); kata("m5", .4, 4.0); kata("m6", .3, 1.5)
    v("kira"); kata("n0", .8, .5); kata("n1", .2, .2); kata("n1b", .2, .9); kata("n2", .2, .2); kata("n2b", .2, .9); kata("n3", .2, .2); kata("n3b", .2, 1.0); kata("n4", .3, 2.4); kata("n5", .2, 1.6)
    v("tenang"); kata("t1", .9, 1.8); kata("t2", .2, 2.6)
    v("cabar"); kata("q0", .8, 1.3)
    v("tutup"); kata("z1", .9, .6); kata("z2", .2, .7); b("z3"); c("z3", .2); w(4.4)
    for i in ("latarP", "latarK", "latarG", "pesta"): loop(i, 4)
