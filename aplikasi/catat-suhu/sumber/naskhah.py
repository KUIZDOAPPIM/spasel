"""Naskhah dan susunan masa. Isi mengikut buku teks Matematik (Transisi Tahun 1), tema Dunia di Sekeliling Saya, Misteri Cuaca, muka surat 33:
Aktiviti 2 Catat Suhu Cuaca (kegunaan termometer, simbol mendung, hujan dan panas, jadual lima hari). Data jadual ialah contoh latihan, bukan bacaan sebenar."""
C, A, W, H = "cikgu", "amir", "awan", "sebut"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -12, 4, 1), sebut=(Y, -24, 6, 1.02), amir=(O, -24, 16, 1.24), awan=(Y, -20, 26, 1.30))
SA = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan"]
def sb(n): return SA[n] if n < 10 else "sepuluh" if n == 10 else "sebelas" if n == 11 else SA[n-10]+" belas" if n < 20 else (["", "", "dua", "tiga", "empat", "lima"][n//10]+" puluh"+(" "+SA[n % 10] if n % 10 else ""))
def dC(n): return sb(n)+" darjah Celsius"
CT = (20, 25, 30, 35, 40); HARI = [("isnin", "panas", 32), ("selasa", "mendung", 29), ("rabu", "hujan", 26), ("khamis", "panas", 33), ("jumaat", "mendung", 30)]
B = [("b1", A, "Hai, kawan-kawan! Apa khabar hari ini?"), ("b2", W, "Hari ini kita akan menjadi peneroka cuaca!"), ("b3", A, "Kita akan belajar tentang suhu cuaca!"), ("b4", C, "Jom catat suhu cuaca!"),
     ("m1", C, "Ini ialah cuaca mendung. Langit dipenuhi awan, dan cahaya matahari mungkin terlindung."), ("m2", H, "Mendung!"),
     ("h1", C, "Ini ialah cuaca hujan. Air hujan turun dari langit. Jangan lupa bawa payung!"), ("h2", H, "Hujan!"),
     ("p1", C, "Ini ialah cuaca panas. Matahari bersinar terang. Cuaca terasa panas!"), ("p2", H, "Panas!"),
     ("t1", A, "Apakah alat ini, Awan?"), ("t2", W, "Ini ialah termometer!"), ("t3", C, "Termometer ialah alat yang digunakan untuk mengukur suhu."), ("t4", C, "Apabila kita melihat termometer, kita boleh mengetahui sama ada suhu tinggi atau rendah."),
     ("a1", C, "Ini skala nombor."), ("a2", C, "Ini tiub kapilari."), ("a3", C, "Ini cecair penunjuk suhu."), ("a4", C, "Dan ini simbol darjah Celsius."),
     ("n1", C, "Apabila suhu meningkat, bacaan suhu menjadi lebih tinggi."), ("n2", C, "Apabila suhu menurun, bacaan suhu menjadi lebih rendah."),
     ("s1", C, "Perhatikan paras cecair merah pada termometer."), ("s2", C, "Apabila cecair berhenti pada nombor tiga puluh, bacaan suhu ialah tiga puluh darjah Celsius."), ("s3", C, "Mari baca bersama-sama!")]
B += [(f"s{n}", H, dC(n).capitalize()+".") for n in CT]
B += [("s4", C, "Jika paras cecair berada pada nombor dua puluh, berapakah suhu yang ditunjukkan?"), ("s5", C, "Betul! Dua puluh darjah Celsius."), ("k1", W, "Jom teka bacaan suhu!"),
      ("c1", C, "Perhatikan cuaca setiap hari."), ("c2", C, "Catat simbol cuaca yang betul."), ("c3", C, "Kemudian, rekodkan bacaan suhu pada termometer."), ("c4", W, "Ingat! Suhu perlu direkod pada masa yang sama setiap hari."),
      ("d1", A, "Mari kita banding dan bincangkan rekod kita!"), ("q1", W, "Misi peneroka cuaca! Selesaikan tiga cabaran, dan kumpulkan tiga bintang!"),
      ("z1", C, "Hari ini kita telah belajar mengenali cuaca mendung, hujan dan panas."), ("z2", C, "Kita juga telah mengenali termometer, dan belajar membaca suhu."), ("z3", C, "Jangan lupa merekod pemerhatian cuaca setiap hari!"),
      ("z4", A, "Saya suka belajar Matematik!"), ("z5", W, "Saya hebat meneroka cuaca!"), ("z6", A, "Terima kasih, kawan-kawan!"), ("z7", W, "Jumpa lagi!")]
SUHU = sorted({*CT, *[h[2] for h in HARI], 15, 45})
LEPAS = [*[(f"d{n}", H, dC(n).capitalize()+".") for n in SUHU], ("w_mendung", H, "Mendung."), ("w_hujan", H, "Hujan."), ("w_panas", H, "Panas."), *[("h_"+h, H, h.capitalize()+".") for h, _, _ in HARI],
    ("teka", C, "Berapakah suhu yang ditunjukkan?"), ("betul", C, "Hebat! Jawapan kamu betul!"), ("salah", C, "Jangan risau, cuba sekali lagi!"), ("skor", C, "Syabas! Kamu sudah pandai membaca suhu!"),
    ("simbol", C, "Bagaimanakah cuaca hari ini? Pilih simbol cuaca yang betul."), ("rekod", C, "Baca termometer besar. Kemudian, gerakkan cecair merah pada termometer kamu, dan tekan catat."), ("tinggi", C, "Naikkan sedikit lagi."), ("rendah", C, "Turunkan sedikit."), ("jadual", C, "Syabas! Jadual kamu sudah lengkap!"),
    ("j1", C, "Hari manakah mencatat suhu paling tinggi?"), ("j2", C, "Hari manakah mencatat suhu paling rendah?"), ("j3", C, "Adakah suhu setiap hari sama?"), ("j4", C, "Berapakah beza antara dua puluh enam darjah Celsius, dengan tiga puluh tiga darjah Celsius?"),
    ("j1j", C, "Betul! Hari Khamis, tiga puluh tiga darjah Celsius."), ("j2j", C, "Betul! Hari Rabu, dua puluh enam darjah Celsius."), ("j3j", C, "Betul! Suhu setiap hari tidak sama."), ("j4j", C, "Betul! Bezanya tujuh darjah Celsius."),
    ("banding", C, "Bagus! Kita boleh membandingkan bacaan suhu, untuk mengetahui hari yang lebih panas atau lebih sejuk."),
    ("v1", C, "Cabaran satu. Seret simbol cuaca kepada nama yang betul."), ("v2", C, "Cabaran dua. Padankan bacaan suhu dengan termometer yang betul."), ("v3", C, "Cabaran tiga. Lengkapkan jadual cuaca."), ("bintang", C, "Tahniah! Kamu mendapat satu bintang!"),
    ("juara", C, "Tahniah! Kamu peneroka cuaca hebat!"), ("jumpa", C, "Terima kasih, kawan-kawan! Jumpa lagi!")]
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    v("buka"); b("b0"); w(3.6); b("b1"); c("b1", .3); w(.4); b("b2"); c("b2", .35); w(.4); b("b3"); c("b3", .3); w(.5); b("b4"); c("b4", .7); w(3.0)
    for i, q in (("mendung", "m"), ("hujan", "h"), ("panas", "p")): v(i); b(q+"1"); c(q+"1", .7); w(.6); b(q+"2"); c(q+"2", .5); b(q+"u"); w(2.2)
    v("termo"); b("t1"); c("t1", .7); w(.4); b("t2"); c("t2", .3); w(.5); b("t3"); c("t3", .3); w(.4); b("t4"); c("t4", .3); w(1.0)
    v("bahagian"); b("a0"); w(.4)
    for i in ("a1", "a2", "a3", "a4"): b(i); c(i, .5); w(1.1)
    v("naikturun"); b("n1"); c("n1", .6); w(1.4); b("n2"); c("n2", .4); w(1.4)
    v("baca"); b("s1"); c("s1", .6); w(.5); b("s2"); c("s2", .3); w(1.0); b("s3"); c("s3", .3)
    for n in CT: b(f"s{n}"); c(f"s{n}", 1.0); b(f"s{n}u"); w(1.7)
    v("tanya"); b("s4"); c("s4", .5); b("s4u"); w(5.2); b("s5"); c("s5", .2); w(1.6)
    v("tekaV"); c("k1", .6); w(1.4)
    v("catatV"); b("c1"); c("c1", .6); w(.4); b("c2"); c("c2", .3); w(.4); b("c3"); c("c3", .3); w(.5); b("c4"); c("c4", .3); w(1.2)
    v("bandingV"); c("d1", .6); w(1.3)
    v("misiV"); c("q1", .6); w(1.4)
    for n in CT: loop(f"t{n}", 3)
    for h, _, _ in HARI: loop("g"+h, 4)
    loop("beza", 4); loop("lapang", 4); loop("sorak", 3); loop("cuba", 3); loop("pesta", 5)
    v("tutup"); b("z1"); c("z1", .6); w(.4); b("z2"); c("z2", .3); w(.4); b("z3"); c("z3", .3); w(.5); b("z4"); c("z4", .4); w(.4); b("z5"); c("z5", .3); w(.4); b("z6"); c("z6", .4); w(.2); b("z7"); c("z7", .2); w(3.2)
