"""Naskhah dan susunan masa. Isi mengikut buku teks Alam dan Manusia (Transisi Tahun 1), tema Saya Sihat, Saya Selamat, muka surat 54:
Makanan Pilihanku, Aktiviti 1 Menu Harian Saya (kad gambar makanan, tiga templat menu, bincang, bentangkan)."""
C = "cikgu"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(O, -13, 4, 1), danish=(O, -24, 16, 1.24), alya=(Y, -25, 14, 1.17), epal=(Y, -22, 22, 1.33))
B = [("b1", "danish", "Hai kawan-kawan! Saya Danish!"), ("b2", "alya", "Saya Alya! Selamat datang ke dunia makanan!"), ("b3", "epal", "Hai! Saya Epal! Jom ikut kami!"), ("b4", C, "Jom kenali makanan pilihanku!"),
     ("w1", C, "Setiap hari, kita makan tiga hidangan utama."), ("w2", C, "Sarapan, makan tengah hari dan makan malam."),
     ("s1", C, "Selamat pagi!"), ("s2", C, "Sarapan ialah makanan yang kita makan pada waktu pagi."), ("s3", C, "Sarapan memberikan tenaga untuk kita belajar dan bermain."), ("s4", C, "Apakah menu sarapan?"),
     ("sa", C, "Roti dan telur."), ("sb", C, "Sandwic."), ("sc", C, "Mi goreng."), ("sd", C, "Susu."), ("se", C, "Nasi lemak, roti canai dan kuih-muih pun sedap!"),
     ("t1", C, "Waktu tengah hari, kita makan makanan yang berkhasiat, supaya badan kita kekal bertenaga."), ("ta", C, "Nasi dan ikan."), ("tb", C, "Nasi dan ayam."), ("tc", C, "Sayur-sayuran."), ("td", C, "Hidangan seimbang ada nasi, lauk, sayur dan buah."),
     ("m1", C, "Pada waktu malam, kita makan malam bersama keluarga."), ("m2", "alya", "Terima kasih ayah, terima kasih ibu!"), ("ma", C, "Nasi dan ikan."), ("mb", C, "Sup."), ("mc", C, "Sayur-sayuran."), ("md", C, "Makan malam yang ringan membantu kita tidur lena."),
     ("p1", C, "Aktiviti satu. Menu harian saya!"), ("p2", C, "Bincang bersama kumpulan kamu. Kemudian, lengkapkan ketiga-tiga menu."),
     ("k1", C, "Jom main! Makanan ini untuk bila?"), ("k2", C, "Lihat langit di luar tingkap."),
     ("f1", C, "Sekarang, masa untuk berfikir!"),
     ("z1", C, "Tahniah! Hari ini kita sudah belajar tentang tiga hidangan utama, iaitu sarapan, makan tengah hari dan makan malam."), ("z2", C, "Pilihlah makanan yang berkhasiat, supaya badan kita sihat dan kuat!"), ("z3", C, "Hebatnya kamu!"), ("z4", "epal", "Jumpa lagi!")]
# dimainkan oleh aplikasi (bukan di dalam klip)
MK = dict(lemak="Nasi lemak.", canai="Roti canai.", sandwic="Sandwic.", mi="Mi goreng.", kuih="Kuih-muih.", ayam="Nasi dan ayam.", ikan="Nasi dan ikan.", sayur="Sayur-sayuran.", sup="Sup.")
LEPAS = [("seret", C, "Seret gambar makanan ke menu yang betul."), ("pandai", C, "Wah! Pandainya kamu!"), ("cuba", C, "Cuba lagi! Kamu pasti boleh!"), ("penuh", C, "Menu ini sudah penuh. Cuba menu yang lain."),
    ("bentang", C, "Syabas! Ketiga-tiga menu sudah siap. Sekarang, bentangkan menu kamu kepada rakan-rakan!"), *[("n_"+i, C, t) for i, t in MK.items()],
    ("bila", C, "Bilakah kita makan makanan ini?"), ("abc", C, "Sarapan. Makan tengah hari. Atau makan malam."),
    ("r1", C, "Betul! Roti dan telur untuk sarapan."), ("r2", C, "Hebat! Nasi dan ayam untuk makan tengah hari."), ("r3", C, "Syabas! Sup untuk makan malam."), ("r4", C, "Bagus! Nasi lemak untuk sarapan."), ("r5", C, "Pandai! Nasi, ikan dan sayur untuk makan malam."), ("r6", C, "Tahniah! Hidangan seimbang untuk makan tengah hari."),
    ("q1", C, "Apakah makanan kegemaran kamu?"), ("q2", C, "Apakah makanan yang kamu makan pada waktu pagi?"), ("q3", C, "Siapakah yang menyediakan makanan di rumah kamu?"),
    ("h1", C, "Wah, sedapnya!"), ("h2", C, "Bagus! Sarapan memberi kita tenaga."), ("h3", C, "Jangan lupa ucapkan terima kasih kepada mereka!"),
    ("jumpa", C, "Hebatnya kamu! Jumpa lagi!")]
X = {}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def gelung(i, s): v(i); b(i); w(s)
    v("buka"); b("b0"); w(5.0); b("b1"); c("b1", .4); w(.3); b("b2"); c("b2", .3); w(.3); b("b3"); c("b3", .3); w(.4); b("b4"); c("b4", .5); w(1.6); b("b5"); w(5.4)
    v("waktu"); c("w1", .6); w(.4); b("w2"); c("w2", .2); w(1.2)
    v("sarapan"); b("s1"); c("s1", 1.4); w(.4); b("s2"); c("s2", .2); w(.5); b("s3"); c("s3", .2); w(.6)
    v("menuS"); b("s4"); c("s4", .5); w(.5)
    for i in "abcd": b("s"+i); c("s"+i, .4); w(max(1.1, 2.9-g.D("s"+i)-.4))
    b("se"); c("se", .4); w(1.3)
    v("tengah"); b("t1"); c("t1", .9); w(1.0)
    v("menuT")
    for i in "abc": b("t"+i); c("t"+i, .5); w(max(1.2, 3.1-g.D("t"+i)-.5))
    b("td"); c("td", .4); w(1.6)
    v("malam"); b("m1"); c("m1", 1.0); w(.5); b("m2"); c("m2", .3); w(1.0)
    v("menuM")
    for i in "abc": b("m"+i); c("m"+i, .5); w(max(1.2, 3.1-g.D("m"+i)-.5))
    b("md"); c("md", .4); w(1.2)
    v("pilih"); c("p1", .6); w(.5); b("p2"); c("p2", .3); w(1.0)
    gelung("susun", 5)
    v("kuizV"); c("k1", .6); w(.4); b("k2"); c("k2", .2); w(1.0)
    gelung("soal", 4); gelung("betul", 3); gelung("salahV", 3)
    v("fikirV"); c("f1", .6); w(.9)
    gelung("F1", 5); gelung("F2", 5); gelung("F3", 5)
    v("tutup"); b("z1"); c("z1", .7); w(.4); b("z2"); c("z2", .3); w(.5); b("z3"); c("z3", .4); w(1.6); b("z4"); c("z4", .4); w(4.6)
    v("kad"); b("kad"); w(60/30)
