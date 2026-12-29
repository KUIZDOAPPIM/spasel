"""Naskhah dan susunan masa. Isi, simpulan bahasa dan maksud mengikut buku teks BM Tahun 3 KSSR (Seni Bahasa: Siapa Pantas?)."""
S = [("Dalam tangan", "Sudah tentu dapat", "Kemenangan Nasri dalam pertandingan itu sudah dalam tangan."), ("Ada bakat", "Mempunyai kebolehan", "Nabila ada bakat dalam bidang seni bina."),
     ("Ambil hati", "Membuat sesuatu untuk menggembirakan orang", "Nasri membantu adiknya untuk mengambil hati Nabila."), ("Hati waja", "Bersemangat", "Nabila mempunyai hati waja untuk menyiapkan binaannya."),
     ("Besar hati", "Gembira", "Nabila berasa besar hati apabila dipuji oleh ayah."), ("Air muka", "Riak wajah seseorang", "Air muka Nabila kelihatan sangat ceria."), ("Buah hati", "Orang yang dikasihi", "Nabila dan Nasri ialah buah hati ibu dan ayah.")]
KE = "pertama kedua ketiga keempat kelima keenam ketujuh".split()
P = "pencerita"
# id, watak, teks disebut, (teks papar jika berbeza)
B = [("n1", P, "Hai, adik-adik! Hari ini kita akan belajar sesuatu yang sangat menarik."), ("n2", P, "Pernahkah kamu mendengar perkataan simpulan bahasa?"), ("n3", P, "Jom kita bantu Nabila dan Nasri menyelesaikan misi simpulan bahasa!"),
("c1", P, "Nabila dan Nasri sedang beradu kepantasan membina bangunan dengan blok plastik. Mereka dibantu oleh ibu dan ayah."),
("d1", "nabila", "Wah, cepatnya abang! Kalau begitu, kemenangan tentu dalam tangan abang."), ("d2", "ayah", "Ya, Nabila. Mari kita menyiapkannya bersama-sama."), ("d3", "ibu", "Nabila, kamu masih ada peluang. Kamu jangan mudah putus asa."), ("d4", "nasri", "Betul, Nabila. Kamu ada bakat. Bangunan yang kamu bina sungguh menarik."),
("c2", P, "Ibu, ayah dan Nasri memberikan semangat kepada Nabila."), ("c3", P, "Nabila terus berusaha dengan hati waja sehingga berjaya menyiapkan bangunannya."),
("j1", P, "Jom kenali tujuh simpulan bahasa!")]
for i, (s, m, a) in enumerate(S, 1): B += [(f"s{i}a", P, f"Simpulan bahasa {KE[i-1]}. {s}."), (f"s{i}b", P, f"Maksudnya, {m[0].lower()+m[1:]}."), (f"s{i}c", P, a)]
B += [("k0", P, "Sekarang, masa untuk bermain! Siapa pantas? Pilih jawapan yang betul."),
("z1", P, "Tahniah, adik-adik! Sekarang kamu sudah mengenali tujuh simpulan bahasa."), ("z2", P, "Ingat, bahasa yang indah menjadikan pertuturan kita lebih menarik."), ("z3", P, "Teruskan belajar dan jangan mudah berputus asa!"), ("z4", "nabila", "Jumpa lagi!")]
# suara kuiz (dimainkan oleh aplikasi, bukan di dalam klip)
Q = [("Apakah maksud simpulan bahasa dalam tangan?",), ("Nabila mempunyai kebolehan membina bangunan yang cantik. Apakah simpulan bahasa yang sesuai?",), ("Apakah maksud ambil hati?",), ("Nabila tidak berputus asa walaupun binaannya runtuh. Apakah simpulan bahasa yang sesuai?",), ("Apakah maksud besar hati?",), ("Apakah maksud air muka?",), ("Nabila dan Nasri ialah orang yang sangat dikasihi oleh ibu dan ayah. Apakah simpulan bahasa yang sesuai?",)]
LEPAS = [(f"q{i}", P, q[0]) for i, q in enumerate(Q, 1)] + [(f"p{i}", P, f"{s} bermaksud {m[0].lower()+m[1:]}.") for i, (s, m, a) in enumerate(S, 1)] + [
("betul1", "nabila", "Betul! Syabas!"), ("betul2", "nasri", "Hebat! Jawapan kamu betul!"), ("betul3", "nabila", "Tahniah! Pandainya kamu!"), ("salah1", "nasri", "Belum tepat."), ("salah2", "nabila", "Tidak mengapa, cuba lagi nanti."),
("kira", P, "Berapa jawapan kamu betul? Beri tepukan untuk diri sendiri!"), ("t0", P, "Teruskan usaha!"), ("t1", P, "Bagus!"), ("t2", P, "Hebat!"), ("t3", P, "Tahniah! Kamu Juara Simpulan Bahasa!")]
def susun(g):
    c, w, b, v, D = g.cakap, g.tunggu, g.babak, g.video, g.D
    v("buka"); b("b1"); c("n1", 2.2); w(.3); b("b2"); c("n2", .35); w(.3); b("b3"); c("n3", .35); w(1.6)
    v("kisah"); b("c1"); c("c1", .7); w(.5); b("d1"); c("d1", .4); w(.45); b("d2"); c("d2", .35); w(.45); b("d3"); c("d3", .35); w(.45); b("d4"); c("d4", .35); w(.5); b("c2"); c("c2", .4); w(.4); b("c3"); c("c3", .4); w(.5); b("siap"); w(4.4)
    v("jom"); b("jom"); c("j1", .6); w(1.3)
    for i in range(1, 8): v(f"s{i}"); b(f"s{i}"); c(f"s{i}a", .7); c(f"s{i}b", .8); c(f"s{i}c", .9); w(1.7)
    v("kuiz0"); b("kuiz0"); c("k0", .7); w(1.0)
    v("diam"); b("diam"); w(8); v("betul"); b("betul"); w(3); v("salah"); b("salah"); w(3)
    v("tutup"); b("z1"); c("z1", .8); w(.3); b("z2"); c("z2", .4); w(.3); b("z3"); c("z3", .4); w(.2); b("z4"); c("z4", .5); w(6.0)
