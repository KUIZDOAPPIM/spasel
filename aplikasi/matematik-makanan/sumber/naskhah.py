"""Naskhah dan susunan masa. Matematik, Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Makanan Pilihanku), muka surat 50:
Aktiviti 1 Apakah Bentuk Saya?, Aktiviti 2 Berapakah Bilangan Saya? dan Aktiviti 3 Mari Jual Beli."""
C, A, L, D = "cikgu", "danish", "alya", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -6, 10, 1), danish=(O, -20, 16, 1.25), alya=(Y, -20, 14, 1.18), bersama=(O, -22, 16, 1.24))
NM = dict(epal="Epal", oren="Oren", lobak="Lobak merah", coklat="Coklat", pizza="Pizza", telur="Telur", donut="Donut", biskut="Biskut", blueberry="Blueberry", sandwic="Sandwic", wafer="Wafer", belimbing="Belimbing", roti="Roti")
MK9 = ("epal", "oren", "lobak", "coklat", "pizza", "telur", "donut", "biskut", "blueberry")
RG = ("", "satu ringgit", "dua ringgit", "tiga ringgit", "empat ringgit", "lima ringgit")
HG = dict(epal=1, oren=2, donut=3, roti=2, coklat=1)
B = [("b1", C, "Hai adik-adik! Apa khabar hari ini?"), ("b2", C, "Hari ini kita akan belajar Matematik melalui dunia makanan yang sangat menyeronokkan!"), ("b3", C, "Ada tiga aktiviti untuk kita!"),
     ("b4", C, "Aktiviti satu. Apakah bentuk saya?"), ("b5", C, "Aktiviti dua. Berapakah bilangan saya?"), ("b6", C, "Aktiviti tiga. Mari jual beli!"), ("b7", D, "Jom terokai dunia Matematik dan makanan!"),
     # aktiviti 1
     ("s0", C, "Apakah bentuk saya? Jom kita lihat makanan satu demi satu!"),
     ("s1", C, "Ini donut. Donut berbentuk bulat."), ("s2", C, "Bulat seperti roda. Tiada bucu langsung!"),
     ("s3", C, "Ini sandwic. Sandwic berbentuk segi tiga."), ("s4", C, "Ada tiga bucu. Satu, dua, tiga!"),
     ("s5", C, "Ini wafer. Wafer berbentuk segi empat tepat."), ("s6", C, "Dua sisi panjang, dan dua sisi pendek."),
     ("s7", C, "Ini belimbing. Apabila dipotong, belimbing berbentuk bintang!"), ("s8", C, "Ada lima hujung. Satu, dua, tiga, empat, lima!"),
     ("d0", A, "Jom buat model makanan menggunakan doh!"), ("d1", C, "Gentel doh sehingga panjang. Kemudian, cantumkan kedua-dua hujungnya."), ("d2", C, "Siap! Donut yang bulat."), ("d3", C, "Kita juga boleh membentuk segi tiga, segi empat tepat, dan bintang."), ("d4", L, "Cantiknya model doh kita!"),
     # aktiviti 2
     ("k0", C, "Berapakah bilangan saya? Mari kumpulkan makanan!"), *[("n"+i, C, NM[i]+".") for i in MK9],
     ("k1", C, "Kumpulkan mengikut warna. Epal berwarna merah. Oren dan lobak merah berwarna jingga."), ("k2", C, "Kumpulkan mengikut saiz. Pizza besar. Blueberry kecil."), ("k3", C, "Kumpulkan mengikut bentuk. Donut dan biskut berbentuk bulat. Sepotong pizza berbentuk segi tiga."),
     ("k4", C, "Sekarang, kira kuantitinya! Satu, dua, tiga. Ada tiga biji telur."),
     ("m0", C, "Jom kita bandingkan!"), ("m1", C, "Blueberry ada lima biji. Epal ada dua biji."), ("m2", C, "Padankan satu dengan satu."), ("m3", C, "Blueberry lebih banyak. Epal lebih sedikit."),
     ("m4", C, "Donut ada tiga biji. Telur juga ada tiga biji."), ("m5", C, "Semuanya ada pasangan. Maksudnya, sama banyak!"),
     # aktiviti 3
     ("p0", C, "Selamat datang ke pasar mini! Mari jual beli!"), ("p1", C, "Satu kumpulan menjadi penjual. Satu kumpulan lagi menjadi pembeli."), ("p2", L, "Saya penjual! Saya susun makanan dan letakkan tanda harga."), ("p3", A, "Saya pembeli! Saya ada wang mainan."),
     *[("h"+i, C, f"{NM[i]}, {RG[n]}.") for i, n in HG.items()],
     ("w1", C, "Mari mengenal wang. Ini wang mainan satu ringgit."), ("w2", C, "Ini wang mainan lima ringgit."), ("w3", C, "Satu, dua, tiga, empat, lima. Lima keping satu ringgit sama dengan lima ringgit."),
     ("w4", C, "Jom bandingkan harga. Donut tiga ringgit, epal satu ringgit. Donut lebih mahal, epal lebih murah."), ("w5", C, "Oren dua ringgit, roti dua ringgit. Harganya sama!"),
     ("j1", C, "Adik mempunyai lima ringgit."), ("j2", C, "Adik mahu membeli epal berharga satu ringgit, dan donut berharga tiga ringgit."), ("j3", C, "Berapakah jumlah wang yang perlu dibayar?"),
     ("j4", C, "Jom kita kira! Satu ringgit, tambah tiga ringgit, sama dengan empat ringgit."), ("j5", A, "Ini wangnya, empat ringgit."), ("j6", L, "Terima kasih! Sila datang lagi!"), ("j7", C, "Adik masih ada satu ringgit. Bijaknya adik berbelanja!"),
     # cabaran dan penutup
     ("c0", C, "Cabaran Matematik! Ada lima soalan. Jom jawab bersama-sama!"),
     ("z1", C, "Wah! Hebatnya adik-adik!"), ("z2", C, "Hari ini kita sudah belajar mengenal bentuk makanan, membandingkan kuantiti dan bermain jual beli."), ("z3", C, "Teruskan belajar Matematik. Matematik memang menyeronokkan!"), ("z4", D, "Saya bijak Matematik!")]
# soalan lima saat di dalam aktiviti: (soalan, pilihan, betul, jawapan)
TANYA = [("Adik-adik, cuba teka! Apakah bentuk donut?", ("Segi tiga", "Bulat", "Bintang"), 1, "Donut berbentuk bulat!"), ("Yang manakah lebih banyak? Epal atau oren?", ("Epal", "Oren", "Sama banyak"), 0, "Epal lebih banyak. Lima lebih banyak daripada tiga."),
         ("Yang manakah lebih sedikit? Donut atau biskut?", ("Donut", "Biskut", "Sama banyak"), 0, "Donut lebih sedikit. Dua kurang daripada empat."), ("Lihat telur dan lobak merah. Yang manakah lebih banyak?", ("Telur", "Lobak merah", "Sama banyak"), 2, "Sama banyak! Kedua-duanya ada tiga."),
         ("Epal satu ringgit dan donut tiga ringgit. Berapakah jumlah wang yang perlu dibayar?", ("Tiga ringgit", "Empat ringgit", "Lima ringgit"), 1, "Jumlahnya empat ringgit!")]
KUIZ = [("Makanan yang manakah berbentuk segi tiga?", ("Donut", "Sandwic", "Belimbing"), 1, "Sandwic berbentuk segi tiga."), ("Makanan yang manakah berwarna jingga?", ("Blueberry", "Coklat", "Lobak merah"), 2, "Lobak merah berwarna jingga."),
        ("Yang manakah lebih sedikit?", ("Pizza", "Biskut", "Sama banyak"), 0, "Pizza lebih sedikit."), ("Berapakah harga oren?", ("Satu ringgit", "Dua ringgit", "Tiga ringgit"), 1, "Harga oren ialah dua ringgit."),
        ("Saya membeli oren dan coklat. Berapakah jumlah wang yang perlu dibayar?", ("Dua ringgit", "Tiga ringgit", "Empat ringgit"), 1, "Dua ringgit tambah satu ringgit, sama dengan tiga ringgit.")]
LEPAS = [*[(f"n_{i}", C, n+".") for i, n in NM.items()], ("bt_b", C, "Bulat."), ("bt_t", C, "Segi tiga."), ("bt_s", C, "Segi empat tepat."), ("bt_i", C, "Bintang."), ("wn_m", C, "Merah."), ("wn_j", C, "Jingga."), ("wn_c", C, "Coklat."), ("wn_b", C, "Biru."), ("sz_b", C, "Besar."), ("sz_k", C, "Kecil."),
    *[(f"t_{i}", C, q[0]) for i, q in enumerate(TANYA, 1)], *[(f"to_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(TANYA, 1) for j, x in enumerate(q[1])], *[(f"tb_{i}", C, q[3]) for i, q in enumerate(TANYA, 1)],
    ("pd_0", C, "Padankan makanan dengan bentuk yang betul."), ("pd_1", C, "Kumpulkan makanan mengikut warna."), ("pd_2", C, "Kumpulkan makanan mengikut saiz. Besar atau kecil?"), ("pd_3", C, "Jadi penjual! Letakkan tanda harga yang betul."), ("pd_9", D, "Bijaknya kamu!"), ("pd_x", C, "Cuba tempat yang lain."),
    *[(f"rg_{i}", C, RG[i].capitalize()+".") for i in range(1, 6)],
    ("kd_0", C, "Kamu ada lima ringgit. Pilih makanan yang kamu mahu beli."), ("kd_x", C, "Wang tidak cukup. Pilih makanan yang lebih murah."), ("kd_1", C, "Jumlahnya,"), ("kd_2", C, "Tekan wang mainan untuk membayar."), ("kd_b", C, "Baki wang kamu,"), ("kd_h", C, "Wang kamu sudah habis digunakan."), ("kd_9", L, "Terima kasih! Sila datang lagi!"),
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    # 1 pengenalan
    v("buka"); w(6.2); kata("b1"); kata("b2"); kata("b3"); kata("b4", .4, .6); kata("b5", .3, .6); kata("b6", .3, .7); b("b7"); c("b7", .5); w(4.2)
    # 2 bentuk
    v("bentuk"); kata("s0", 1.1, .6)
    for i, z in zip("12345678", (.5, 1.0, .5, 1.0, .5, 1.2, .5, 1.4)): kata("s"+i, .9 if i in "1357" else .2, z)
    v("doh"); kata("d0", .9, .6); kata("d1", .4, 1.2); kata("d2", .3, 1.0); kata("d3", .3, 1.0); kata("d4", .2, 1.8)
    # 3 bilangan
    v("kumpul"); kata("k0", 1.0, .5)
    for i in MK9: kata("n"+i, .22, .35)
    kata("k1", .8, .9); kata("k2", .7, .9); kata("k3", .7, .9); kata("k4", .7, 1.4)
    v("banding"); kata("m0", .8, .5); kata("m1", .3, .5); kata("m2", .2, 1.7); kata("m3", .2, 1.2); kata("m4", .6, .6); kata("m5", 1.3, 2.0)
    # 4 jual beli
    v("pasar"); kata("p0", 1.2, .6); kata("p1", .3, .6); kata("p2", .4, .6); kata("p3", .3, .8)
    for i in HG: kata("h"+i, .35, .5)
    w(.5)
    v("wang"); kata("w1", .9, .7); kata("w2", .3, .7); kata("w3", .4, 1.2); kata("w4", .5, .9); kata("w5", .5, 1.4)
    v("beli"); kata("j1", .9, .6); kata("j2", .3, .7); kata("j3", .2, 1.4)
    v("bayar"); kata("j4", .9, 1.2); kata("j5", .3, .8); kata("j6", .2, .8); kata("j7", .3, 1.8)
    # 5 cabaran
    v("cabar"); kata("c0", .9, 1.4)
    # 6 penutup
    v("tutup"); kata("z1", .9, .5); kata("z2", .2, .6); kata("z3", .2, .7); b("z4"); c("z4", .2); w(4.2)
    for i in ("latarB", "latarK", "latarP", "latarG", "pesta"): loop(i, 4)
