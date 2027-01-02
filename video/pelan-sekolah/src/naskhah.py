# (fokus, teks, {sebut, r=kadar %, p=nada Hz, j=jeda selepas (saat), lebih=baris tambahan kad})
# fokus = bilik yang disorot dalam 3D ketika ayat itu dituturkan
B = [
("buka", [
 ("semua", "Assalamualaikum, dan selamat datang ke Sekolah Kebangsaan Felda Sungai Panching Selatan.", dict(r=-6, p=6, j=.55)),
 ("semua", "Hari ini, mari kita terokai pelan bangunan sekolah kita, dalam bentuk tiga dimensi.", dict(r=-4, p=8, j=.5)),
 ("penanda", "Untuk mudah mencari lokasi, lihat penanda A di sebelah kiri, B di tengah, dan C di sebelah kanan.", dict(sebut="Untuk mudah mencari lokasi, lihat penanda ei, di sebelah kiri. Bi, di tengah. Dan si, di sebelah kanan.", r=-6, p=2, j=.8))]),
("kiri", [
 ("pos", "Kita bermula dengan Pos Pengawal Keselamatan. Di sini, pengawal memantau keluar masuk ke kawasan sekolah.", dict(r=-5, p=2, j=.5)),
 ("garaj", "Di sebelahnya, Garaj Kereta, tempat meletakkan kenderaan.", dict(r=-5, p=2, j=.5)),
 ("pramutiara", "Seterusnya Pramutiara, kelas prasekolah untuk murid paling kecil.", dict(sebut="Seterusnya, Pra Mutiara, kelas prasekolah untuk murid paling kecil.", r=-5, p=10, j=0.517)),
 ("baharu", "Dan di bawahnya, Bilik Darjah Baharu, ruang tambahan untuk belajar dengan lebih selesa.", dict(r=-5, p=5, j=.8))]),
("atas1", [
 ("blokatas", "Sekarang, kita beralih ke blok di bahagian atas pelan.", dict(r=-4, p=6, j=.5)),
 ("spbt", "Bilik SPBT menyimpan buku teks pinjaman untuk murid.", dict(sebut="Bilik es pi bi ti, menyimpan buku teks pinjaman untuk murid.", r=-5, p=2, j=.45)),
 ("pemulihan", "Bilik Pemulihan membantu murid menguasai asas membaca, menulis dan mengira.", dict(r=-6, p=5, j=.45)),
 ("gerakan", "Bilik Gerakan pula, tempat guru merancang dan memantau program sekolah.", dict(r=-5, p=0, j=.5)),
 ("kantin", "Inilah Kantin, tempat murid makan dan berehat bersama rakan.", dict(r=-4, p=10, j=.4)),
 ("dapur+kedai+ts25", "Di sebelahnya ada Dapur, Kedai Buku, dan ruang kecil TS25.", dict(sebut="Di sebelahnya, ada Dapur, Kedai Buku, dan ruang kecil, ti es dua puluh lima.", r=-5, p=3, j=.8))]),
("atas2", [
 ("k1k+k1b", "Seterusnya, kelas 1K dan 1B, untuk murid Tahun Satu.", dict(sebut="Seterusnya, kelas Satu Kei, dan Satu Bi, untuk murid Tahun Satu.", r=-5, p=6, j=.5)),
 ("rbt", "Bilik RBT, iaitu Reka Bentuk dan Teknologi. Di sini, idea murid bertukar menjadi projek.", dict(sebut="Bilik ar bi ti, iaitu Reka Bentuk dan Teknologi. Di sini, idea murid bertukar menjadi projek.", r=-5, p=5, j=.5)),
 ("pranilam", "Dan di hujung blok, Pranilam, satu lagi kelas prasekolah kita.", dict(sebut="Dan di hujung blok, Pranilam, satu lagi kelas prasekolah kita.", r=-5, p=8, j=.8))]),
("laluan", [
 ("laluan1+laluan2", "Dua Laluan Ganti Menunggu menghubungkan blok atas dengan blok utama.", dict(r=-5, p=2, j=.5)),
 ("wakaf", "Di tepi laluan, ada Wakaf Rehat. Tempat yang redup, untuk duduk berehat dan berbual.", dict(r=-7, p=4, j=.8))]),
("utama", [
 ("blokutama", "Kita tiba di blok utama, blok yang paling panjang.", dict(r=-4, p=8, j=.5)),
 ("pejabat", "Di hujung kiri, Pejabat, pusat pentadbiran dan segala urusan sekolah.", dict(r=-5, p=0, j=.5)),
 ("k5k+guru+jqaf", "Dalam deretan yang sama, ada kelas 5K, Bilik Guru, dan Bilik J-QAF, untuk pelajaran Jawi, al-Quran, bahasa Arab dan fardu ain.", dict(sebut="Dalam deretan yang sama, ada kelas Lima Kei, Bilik Guru, dan Bilik Jei Kaf, untuk pelajaran Jawi, al-Quran, bahasa Arab, dan fardu ain.", r=-4, p=3, j=.5)),
 ("k6k+sains+sguru", "Kemudian kelas 6K, Makmal Sains untuk menjalankan eksperimen, dan Bilik Selesa Guru.", dict(sebut="Kemudian, kelas Enam Kei, Makmal Sains untuk menjalankan eksperimen, dan Bilik Selesa Guru.", r=-4, p=5, j=.5)),
 ("tangga", "Tangga ini pula memudahkan pergerakan murid dan guru.", dict(r=-5, p=2, j=.8))]),
("utama2", [
 ("pss", "Di deretan bawah, Pusat Sumber Sekolah, gedung ilmu untuk membaca dan mencari maklumat.", dict(r=-5, p=6, j=.5)),
 ("k2k+k2d+k4k+k3k", "Di sini juga terletaknya kelas 2K, 2D, 4K dan 3K.", dict(sebut="Di sini juga terletaknya, kelas Dua Kei, Dua Di, Empat Kei, dan Tiga Kei.", r=-6, p=3, j=.5)),
 ("iqaf+smurid", "Diikuti Bilik IQAF, dan Bilik Selesa Murid, ruang untuk murid berehat dengan tenang.", dict(sebut="Diikuti Bilik Ikaf, dan Bilik Selesa Murid, ruang untuk murid berehat dengan tenang.", r=-6, p=4, j=.8))]),
("bawah", [
 ("dewan", "Di bahagian bawah pelan, berdirinya Dewan Terbuka, tempat perhimpunan, sukan dan majlis sekolah.", dict(r=-5, p=6, j=.5)),
 ("komputer", "Di sebelahnya, Makmal Komputer, tempat murid meneroka dunia digital.", dict(r=-4, p=8, j=.9))]),
("kecemasan", [
 ("tapak", "Dan akhir sekali, lokasi yang paling penting untuk kita ingat. Tapak Perhimpunan Kecemasan.", dict(r=-9, p=-4, j=.5)),
 ("tapak", "Jika loceng kecemasan berbunyi, bertenang, ikut arahan guru, dan berkumpul di sini.", dict(r=-10, p=-4, j=.9))]),
("tutup", [
 ("semua", "Demikianlah pelan bangunan sekolah kita. Kenali setiap ruang, jaga bersama-sama, dan sayangi sekolah kita.", dict(r=-7, p=5, j=0.227)),
 ("semua", "Sekolah Kebangsaan Felda Sungai Panching Selatan. Terima kasih.", dict(r=-9, p=4, j=3.2))]),
]
