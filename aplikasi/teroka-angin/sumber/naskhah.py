"""Naskhah dan susunan masa. Isi mengikut buku teks Alam dan Manusia, tema Dunia di Sekeliling Saya, muka surat 37:
Aktiviti 1 Jom Teroka! (berdiri diam 30 saat, tiga soalan perbincangan, basahkan satu jari) dan Aktiviti 2 Capan Cuaca (cap jari dan cap tangan, ceritakan hasil kerja)."""
C = "cikgu"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(O, -13, 4, 1), danish=(O, -24, 16, 1.24), alya=(Y, -25, 14, 1.17))
B = [("b1", C, "Hai adik-adik! Hari ini kita akan menjadi saintis cilik."), ("b2", C, "Jom kita teroka satu misteri alam!"), ("b3", C, "Bolehkah kita melihat angin?"),
     ("l1", C, "Aktiviti satu. Jom teroka!"), ("l2", C, "Berdiri diam selama tiga puluh saat. Perhatikan keadaan di sekeliling kamu."),
     ("t1", C, "Apakah yang kamu perhatikan?"), ("t2", C, "Bagaimanakah kamu tahu ada angin?"), ("t3", C, "Apakah yang kamu rasa apabila angin bertiup perlahan?"), ("t4", C, "Bagaimanakah pula apabila angin bertiup kuat?"),
     ("j1", "danish", "Daun dan ranting pokok bergerak!"), ("j2", "alya", "Angin menyentuh kulit saya. Baju saya pun bergerak!"), ("j3", "danish", "Lembut dan nyaman."), ("j4", "alya", "Wah, kuatnya! Tudung saya berkibar!"),
     ("x1", C, "Eksperimen mini! Rasa tiupan angin."), ("x2", C, "Basahkan satu jari, kemudian angkat tangan ke udara."), ("x3", C, "Angin tidak dapat dilihat, tetapi kita boleh merasai tiupannya pada kulit."), ("x4", "danish", "Jari yang basah terasa lebih sejuk!"), ("x5", C, "Angin juga boleh menyebabkan objek di sekeliling kita bergerak."),
     ("s1", C, "Aktiviti dua. Capan cuaca! Jom hasilkan gambar cuaca."), ("s3", C, "Cap jari menghasilkan pelangi berwarna-warni."), ("s4", C, "Kapas menghasilkan awan."), ("s5", C, "Cap tangan menghasilkan titisan hujan."), ("s6", C, "Wah! Cantiknya gambar cuaca kita!"),
     ("g1", C, "Inilah galeri mini kita. Ceritakan hasil karya kamu!"),
     ("k1", C, "Masa untuk kuiz! Pilih gambar yang betul."),
     ("z1", C, "Tahniah, saintis cilik!"), ("z2", C, "Hari ini kita telah belajar bahawa angin tidak dapat dilihat, tetapi boleh dirasai melalui kulit."), ("z3", C, "Kita juga telah menghasilkan karya seni cuaca yang kreatif!"), ("z4", C, "Belajar sambil bermain, dunia lebih menarik!")]
# dimainkan oleh aplikasi (bukan di dalam klip)
LEPAS = [("kamu", C, "Sekarang, giliran kamu menjawab."), ("kawal", C, "Tekan butang untuk mengubah tiupan angin."), ("lembut", C, "Angin bertiup perlahan."), ("kuat", C, "Angin bertiup kuat."),
    ("cuba", C, "Sekarang, cuba sendiri! Basahkan satu jari dan angkat tangan ke udara."), ("cuba2", C, "Jari yang manakah terasa lebih sejuk?"), ("jariB", C, "Ya, jari yang basah."),
    ("karya", C, "Giliran kamu! Hasilkan gambar cuaca kamu sendiri."), ("a1", C, "Cap jari."), ("a2", C, "Kapas."), ("a3", C, "Cap tangan."), ("cantik", C, "Cantiknya hasil karya kamu!"),
    ("ceritakan", C, "Ceritakan hasil karya kamu kepada rakan-rakan."),
    ("q1", C, "Bolehkah kita melihat angin?"), ("q2", C, "Bagaimanakah kita dapat merasai angin?"), ("q3", C, "Apakah yang boleh bergerak apabila angin bertiup?"),
    ("p1", C, "A, ya. B, tidak."), ("p2", C, "A, melalui kulit. B, melalui mata."), ("p3", C, "A, daun pokok. B, batu besar."),
    ("r1", C, "Syabas! Angin tidak dapat dilihat."), ("r2", C, "Hebat! Kita merasai angin melalui kulit."), ("r3", C, "Bagus! Daun pokok bergerak apabila angin bertiup."),
    ("salah", C, "Tidak mengapa. Cuba sekali lagi!"), ("bagus", C, "Bagus!"), ("jumpa", C, "Terima kasih. Jumpa lagi, saintis cilik!")]
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def gelung(i, s): v(i); b(i); w(s)
    v("buka"); b("b0"); w(5.4); b("b1"); c("b1", .5); w(.4); b("b2"); c("b2", .3); w(.4); b("b3"); c("b3", .5); w(4.6)
    v("luar"); c("l1", .7); w(.5); b("l2"); c("l2", .2); w(.7)
    v("perhati"); b("perhati"); w(30)
    for i in (1, 2, 3, 4): v(f"T{i}"); c(f"t{i}", .35); w(.5); v(f"J{i}"); c(f"j{i}", .45); w(.9)
    gelung("fikir", 4); gelung("lembut", 6); gelung("kuat", 6)
    v("eks"); c("x1", .6); w(.4); b("x2"); c("x2", .3); w(1.6); b("x3"); c("x3", .3); w(.3); b("x4"); c("x4", .3); w(.5); b("x5"); c("x5", .3); w(3.0)
    gelung("cubaL", 5)
    v("seni"); c("s1", .8); w(.9); v("pelangi"); c("s3", .4); w(5.2); v("kapas"); c("s4", .4); w(4.4); v("titis"); c("s5", .4); w(4.0); v("cantum"); b("s6"); c("s6", 2.4); w(1.6)
    v("galeri"); c("g1", .7); w(4.2)
    gelung("studio", 5)
    v("kuizV"); c("k1", .6); w(.8); gelung("betul", 3); gelung("salahV", 3)
    v("tutup"); b("z1"); c("z1", .9); w(.4); b("z2"); c("z2", .3); w(.4); b("z3"); c("z3", .2); w(.5); b("z4"); c("z4", .5); w(4.8)
    v("kad"); b("kad"); w(1.2)
