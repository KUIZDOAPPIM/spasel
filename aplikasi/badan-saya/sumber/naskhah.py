"""Naskhah dan susunan masa. Isi mengikut buku teks Alam dan Manusia (Transisi Tahun 1), tema Saya Sihat, Saya Selamat, muka surat 61:
Berhati-hati, Aktiviti 1 Saya Jaga Diri Saya (buku cerita "Badan Saya Kepunyaan Saya"). Pendidikan perlindungan diri: positif, tidak menakutkan, tidak menyalahkan murid."""
C = "cikgu"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(O, -13, 4, 1), amir=(O, -24, 16, 1.24), aina=(Y, -25, 14, 1.17), ibu=(Y, -12, -4, .94), doktor=(Y, -10, 6, 1.0))
BAHAGIAN = [("kepala", "Kepala."), ("mata", "Mata."), ("hidung", "Hidung."), ("mulut", "Mulut."), ("telinga", "Telinga."), ("tangan", "Tangan."), ("jari", "Jari."), ("perut", "Perut."), ("kaki", "Kaki.")]
B = [("b1", "amir", "Assalamualaikum, kawan-kawan! Saya Amir!"), ("b2", "aina", "Saya Aina! Hari ini kita akan belajar sesuatu yang sangat penting!"), ("b3", C, "Badan saya, kepunyaan saya!"),
     ("n1", C, "Ini badan kita. Kita mempunyai banyak anggota badan."), ("n2", C, "Anggota badan membantu kita melihat, mendengar, bercakap, berjalan dan melakukan pelbagai aktiviti."),
     *[("g_"+i, C, t) for i, t in BAHAGIAN],
     ("c1", C, "Mana mata kamu?"), ("c1j", "amir", "Ini mata saya!"), ("c2", C, "Mana hidung kamu?"), ("c2j", "aina", "Ini hidung saya!"), ("c3", C, "Mana tangan kamu?"), ("c3j", "amir", "Ini tangan saya!"),
     ("h1", C, "Badan kita ialah milik kita sendiri."), ("h2", C, "Kita berhak menjaga badan kita."), ("h3", C, "Bahagian badan yang dilindungi oleh pakaian dalam atau pakaian renang, ialah bahagian peribadi."), ("h4", C, "Bahagian peribadi perlu dijaga dan dilindungi."),
     ("h5", C, "Orang lain tidak boleh sesuka hati melihat atau menyentuh bahagian sulit badan kita."), ("h6", C, "Tiada sesiapa boleh meminta kita menunjukkannya, atau meminta kita menyentuh bahagian peribadi mereka."), ("h7", C, "Kita juga perlu mengenali nama anggota badan dengan betul. Cikgu akan membantu kamu!"),
     ("s0", C, "Siapa boleh menyentuh badan saya?"), ("s1", C, "Situasi satu. Ibu membantu anak membersihkan badan."), ("s1i", "ibu", "Jom, basuh tangan sampai bersih!"), ("s1a", "amir", "Terima kasih, ibu!"),
     ("s2", C, "Situasi dua. Doktor memeriksa pesakit apabila perlu. Ibu ada bersama."), ("s2d", "doktor", "Boleh doktor periksa telinga kamu?"), ("s2a", "amir", "Boleh, doktor!"),
     ("s3", C, "Sentuhan untuk kesihatan atau kebersihan mungkin diperlukan. Tetapi, mesti dengan tujuan yang betul, dan dengan bantuan orang dewasa yang dipercayai."),
     ("s4", C, "Situasi tiga. Ada orang meminta kamu menunjukkan bahagian peribadi."), ("s4a", "aina", "Tidak! Tidak boleh!"), ("s5", C, "Betul! Jika ada orang membuat kamu berasa tidak selesa, kamu boleh berkata, tidak!"),
     ("l0", C, "Ingat tiga langkah melindungi diri!"), ("l1", C, "Langkah satu. Katakan tidak!"), ("l1a", "amir", "Tidak! Saya tidak suka!"), ("l2", C, "Langkah dua. Jauhkan diri!"), ("l3", C, "Langkah tiga. Beritahu orang dewasa yang dipercayai!"),
     ("l3b", C, "Ibu, ayah, guru atau penjaga."), ("l4", C, "Jangan takut untuk bercerita. Jika seseorang menyentuh badan kamu dengan cara yang tidak selamat, beritahulah orang dewasa yang kamu percayai."), ("l5", C, "Ini bukan salah kamu!"),
     ("k1", C, "Jom main! Selamat, atau tidak selamat?"), ("t1", C, "Sekarang, masa untuk bersoal jawab!"),
     ("z1", "amir", "Sekarang kita sudah tahu, badan kita ialah kepunyaan kita!"), ("z2", "aina", "Kita mesti menjaga badan kita."), ("z3", "amir", "Kita berhak berkata tidak, kepada sentuhan yang tidak selamat."), ("z4", "aina", "Kita juga perlu berani bercerita, kepada orang dewasa yang dipercayai."),
     ("z5", C, "Badan saya, kepunyaan saya! Saya berani. Saya bijak. Saya selamat!"), ("z6", "aina", "Syabas, kawan-kawan! Jumpa lagi!")]
# dimainkan oleh aplikasi (bukan di dalam klip)
LEPAS = [("pilih", C, "Selamat, atau tidak selamat?"), ("hebat", C, "Hebat! Kamu bijak menjaga diri!"), ("fikir", C, "Mari kita fikir sekali lagi!"),
    ("q1", C, "Ibu membantu membersihkan luka pada lutut kamu."), ("q2", C, "Seseorang meminta melihat bahagian peribadi kamu."), ("q3", C, "Guru membantu kamu apabila kamu terjatuh."), ("q4", C, "Seseorang meminta kamu menyimpan rahsia, tentang sentuhan yang membuat kamu tidak selesa."), ("q5", C, "Kamu memberitahu ibu atau guru, apabila berasa tidak selamat."),
    ("r1", C, "Selamat. Ibu membantu merawat luka kamu."), ("r2", C, "Tidak selamat. Katakan tidak, dan beritahu orang dewasa yang dipercayai."), ("r3", C, "Selamat. Guru membantu kamu bangun."), ("r4", C, "Tidak selamat. Jangan simpan rahsia itu. Ceritakan kepada orang dewasa yang dipercayai."), ("r5", C, "Selamat. Kamu berani bercerita!"),
    ("f1", C, "Siapakah pemilik badan kita?"), ("f2", C, "Apakah yang perlu kita lakukan, jika berasa tidak selamat?"), ("f3", C, "Siapakah orang dewasa yang boleh kita beritahu?"), ("f4", C, "Bolehkah orang lain menyentuh bahagian peribadi kita, sesuka hati?"),
    ("a1", C, "Kita sendiri! Badan saya, kepunyaan saya."), ("a2", C, "Katakan tidak, jauhkan diri, dan beritahu orang dewasa yang dipercayai."), ("a3", C, "Ibu, ayah, guru atau penjaga yang kita percayai."), ("a4", C, "Tidak boleh! Kita berhak menjaga badan kita."),
    ("bagus", C, "Syabas! Kamu berani, bijak dan selamat!"), ("jumpa", C, "Syabas, kawan-kawan! Jumpa lagi!")]
X = {}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def gelung(i, s): v(i); b(i); w(s)
    v("buka"); b("b0"); w(4.6); b("b1"); c("b1", .4); w(.4); b("b2"); c("b2", .3); w(.4); b("b3"); c("b3", .5); w(1.5); b("b4"); w(4.8)
    v("badan"); b("n1"); c("n1", .8); w(.4); b("n2"); c("n2", .3); w(.8)
    v("anggota")
    for i, _ in BAHAGIAN: b("g_"+i); c("g_"+i, .55); w(max(1.0, 2.5-g.D("g_"+i)-.55))
    v("mana")
    for i in ("c1", "c2", "c3"): b(i); c(i, .5); w(.35); b(i+"t"); w(3.0); b(i+"j"); c(i+"j", .25); w(1.0)
    v("hak"); b("h1"); c("h1", .7); w(.6); b("h2"); c("h2", .3); w(.9)
    v("peribadi"); b("h3"); c("h3", .6); w(.8); b("h4"); c("h4", .3); w(.9); b("h5"); c("h5", .3); w(.6); b("h6"); c("h6", .3); w(.7); b("h7"); c("h7", .3); w(.9)
    v("siapa"); b("s0"); c("s0", .7); w(1.0); b("s1"); c("s1", .4); w(.2); b("s1i"); c("s1i", .2); w(.2); c("s1a", .2); w(.8)
    v("doktor"); b("s2"); c("s2", .5); w(.3); b("s2d"); c("s2d", .2); w(.2); c("s2a", .1); w(1.5); b("s3"); c("s3", .3); w(1.0)
    v("tidak"); b("s4"); c("s4", .6); w(.4); b("s4a"); c("s4a", .2); w(.7); b("s5"); c("s5", .3); w(1.0)
    v("langkah"); b("l0"); c("l0", .6); w(.8); b("l1"); c("l1", .4); w(.3); b("l1a"); c("l1a", .1); w(.8); b("l2"); c("l2", .4); w(1.6); b("l3"); c("l3", .4); w(.2); b("l3b"); c("l3b", .2); w(1.0)
    v("cerita"); b("l4"); c("l4", .5); w(.6); b("l5"); c("l5", .4); w(1.9)
    v("kuizV"); c("k1", .6); w(1.3)
    for i in range(1, 6): gelung(f"Q{i}", 5)
    gelung("betul", 3); gelung("salahV", 3)
    v("tanyaV"); c("t1", .6); w(1.0)
    for i in range(1, 5): gelung(f"F{i}", 5)
    v("tutup"); b("z1"); c("z1", .6); w(.4); b("z2"); c("z2", .2); w(.4); b("z3"); c("z3", .3); w(.4); b("z4"); c("z4", .3); w(.6); b("z5"); c("z5", .4); w(1.5); b("z6"); c("z6", .3); w(4.4)
