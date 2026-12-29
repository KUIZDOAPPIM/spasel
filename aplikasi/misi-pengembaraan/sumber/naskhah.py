"""Naskhah dan susunan masa. Isi mengikut buku teks BM Tahun 3 KSSR (Kata Nama Am dan Kata Nama Khas: Kenangan Indah semasa Bercuti)."""
P = "pencerita"
B = [("n1", P, "Hai, adik-adik! Apa khabar semua? Hari ini kita akan mengikuti pengembaraan Nabila dan Nasri."), ("n2", P, "Mereka akan melawat tempat-tempat menarik di Malaysia. Tetapi awas! Dalam pengembaraan ini ada satu misi istimewa."), ("n3", P, "Kita perlu mencari kata nama am dan kata nama khas!"),
# Karnival Mesra Proton
("a1", "nabila", "Wah! Banyaknya kereta yang dipamerkan!"), ("a2", "nasri", "Betul, Nabila! Tengok kereta itu. Namanya Proton Ertiga."), ("a3", P, "Karnival Mesra Proton diadakan di Kuala Pilah, Negeri Sembilan. Pelbagai kereta dipamerkan seperti Proton Ertiga."), ("a4", "nabila", "Eh, comelnya maskot harimau itu! Siapa namanya?"), ("a5", "nasri", "Namanya Sang Rimau!"), ("a6", P, "Mari kita asingkan kata nama am dan kata nama khas."),
# Kota Batu Johor Lama
("b1", P, "Kota Batu Johor Lama dahulunya ialah benteng pertahanan daripada serangan Portugis. Kota tersebut terletak di puncak bukit di tebing Sungai Johor."), ("b2", "nabila", "Nasri, apakah nama tempat ini?"), ("b3", "nasri", "Inilah Kota Batu Johor Lama. Tempat ini mempunyai sejarah yang menarik!"), ("b4", P, "Kota, bukit dan sungai ialah kata nama am. Portugis, Kota Batu Johor Lama dan Sungai Johor ialah kata nama khas."),
# Masjid Sultan Abu Bakar
("m1", P, "Masjid Sultan Abu Bakar dibina pada tahun seribu lapan ratus sembilan puluh tiga.", "Masjid Sultan Abu Bakar dibina pada tahun 1893."), ("m2", P, "Masjid ini dirasmikan oleh Duli Yang Maha Mulia Sultan Ibrahim ibni Almarhum Sultan Abu Bakar.", "Masjid ini dirasmikan oleh DYMM Sultan Ibrahim ibni Almarhum Sultan Abu Bakar."), ("m3", P, "Masjid Sultan Abu Bakar terletak di pinggir selat, iaitu Selat Tebrau, Johor."), ("m4", "nabila", "Masjid ini sungguh cantik!"), ("m5", "nasri", "Ya! Namanya Masjid Sultan Abu Bakar."), ("m6", P, "Masjid dan selat ialah kata nama am. Yang lain ialah kata nama khas."),
# studio belajar
("c1", "cikgu", "Bagus, Nabila dan Nasri! Sekarang mari kita belajar perbezaan kata nama am dan kata nama khas."), ("c2", "cikgu", "Kata nama am merujuk benda, manusia, tempat dan haiwan secara umum."), ("c3", "cikgu", "Kata nama khas merujuk benda, manusia, tempat dan haiwan secara khusus. Huruf pertama kata nama khas ditulis dengan huruf besar."),
("e0", "cikgu", "Lihat perbezaannya!"), ("e1", "cikgu", "Kereta. Proton Saga."), ("e2", "cikgu", "Hospital. Hospital Putrajaya."), ("e3", "cikgu", "Lelaki. Ahmad."), ("e4", "cikgu", "Sungai. Sungai Pahang."), ("e5", "cikgu", "Harimau. Sang Gajah."),
("k0", "nasri", "Cabaran Detektif Bahasa! Pilih kata nama am atau kata nama khas."), ("y0", "nabila", "Misi Bina Ayat! Jom bina ayat menggunakan kata nama am dan kata nama khas!"),
("z1", P, "Tahniah, adik-adik! Sekarang kamu sudah tahu perbezaan antara kata nama am dengan kata nama khas."), ("z2", P, "Ingat, kata nama am merujuk sesuatu secara umum, manakala kata nama khas merujuk sesuatu secara khusus."), ("z3", P, "Jangan lupa gunakan huruf besar pada huruf pertama kata nama khas!"), ("z4", "nabila", "Jumpa lagi!")]
Q = [("Kereta", 0, "benda"), ("Proton Saga", 1, "kereta"), ("Harimau", 0, "haiwan"), ("Sang Gajah", 1, "haiwan"), ("Hospital", 0, "bangunan"), ("Hospital Putrajaya", 1, "hospital"), ("Sungai", 0, "tempat"), ("Sungai Pahang", 1, "sungai"), ("Ahmad", 1, "orang"), ("Terengganu", 1, "negeri")]
Y = [("Kereta", "Ayah memandu kereta."), ("Proton Saga", "Ayah memandu kereta Proton Saga."), ("Masjid", "Kami melawat masjid."), ("Masjid Sultan Abu Bakar", "Kami melawat Masjid Sultan Abu Bakar di Johor.")]
LEPAS = [(f"q{i}", P, w+"?", w) for i, (w, k, j) in enumerate(Q, 1)] + [(f"p{i}", P, f"{w} ialah kata nama khas kerana merujuk nama khusus bagi {'seekor '+j if j == 'haiwan' else 'seseorang' if j == 'orang' else 'sebuah '+j if j != 'sungai' else 'sebatang '+j}." if k else f"{w} ialah kata nama am kerana merujuk {j} secara umum.") for i, (w, k, j) in enumerate(Q, 1)] + [(f"y{i}", P, a) for i, (w, a) in enumerate(Y, 1)] + [
("betul1", "nabila", "Betul! Syabas!"), ("betul2", "nasri", "Hebat! Jawapan kamu betul!"), ("betul3", "nabila", "Tahniah! Pandainya kamu!"), ("salah1", "nasri", "Belum tepat."), ("salah2", "nabila", "Tidak mengapa, cuba lagi nanti."),
("kira", P, "Berapa jawapan kamu betul? Beri tepukan untuk diri sendiri!"), ("t0", P, "Teruskan usaha!"), ("t1", P, "Bagus!"), ("t2", P, "Hebat!"), ("t3", P, "Syabas! Kamu Detektif Bahasa terbaik!"), ("ya", P, "Syabas! Ayat kamu bagus!"), ("semak", P, "Cuba semak semula ayat kamu."), ("ajak", P, "Tulis ayat kamu sendiri.")]
def susun(g):
    c, w, b, v, D = g.cakap, g.tunggu, g.babak, g.video, g.D
    v("buka"); b("b1"); c("n1", 1.6); w(.3); b("b2"); c("n2", .3); w(.3); b("b3"); c("n3", .4); w(3.6)
    v("karnival"); b("a0"); w(3.2); b("a1"); c("a1", .5); w(.4); b("a2"); c("a2", .3); w(.5); b("a3"); c("a3", .4); w(.5); b("a4"); c("a4", .4); w(.4); b("a5"); c("a5", .3); w(1.0); b("a6"); c("a6", .4); w(7.4)
    v("kota"); b("k1"); c("b1", 1.6); w(.5); b("k2"); c("b2", .3); w(.4); b("k3"); c("b3", .3); w(.6); b("k4"); c("b4", .5); w(2.6)
    v("masjid"); b("m1"); c("m1", 1.6); w(.2); b("m2"); c("m2", .4); w(.3); b("m3"); c("m3", .4); w(.4); b("m4"); c("m4", .3); w(.4); b("m5"); c("m5", .3); w(.6); b("m6"); c("m6", .5); w(4.6)
    v("studio"); b("c1"); c("c1", 1.0); w(.5); b("c2"); c("c2", .6); w(3.2); b("c3"); c("c3", .6); w(2.6)
    v("banding"); b("e0"); c("e0", .5); w(.4)
    for i in range(1, 6): b(f"e{i}"); c(f"e{i}", .5); w(1.6)
    v("kuiz0"); b("kuiz0"); c("k0", .7); w(1.0)
    v("diam"); b("diam"); w(8); v("betul"); b("betul"); w(3); v("salah"); b("salah"); w(3)
    v("ayat0"); b("ayat0"); c("y0", .6); w(1.0)
    v("tutup"); b("z1"); c("z1", .8); w(.3); b("z2"); c("z2", .4); w(.3); b("z3"); c("z3", .4); w(.2); b("z4"); c("z4", .5); w(6.0)
