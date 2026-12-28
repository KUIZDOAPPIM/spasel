"""Skrip suara. Satu-satunya sumber bagi suara, sari kata dan masa syot.
(id, teks, kadar, nada, jeda selepas dalam saat). Koma tambahan ialah tempat bernafas; sari kata membuang tanda "~"."""
BARIS = [
 ("a1", "Masihkah kita ingat, bagaimana meriahnya Hari Raya~, suatu ketika dahulu?", -16, -6, .75),
 ("a2", "Zaman ketika kebahagiaan~, tidak memerlukan banyak perkara.", -15, -8, 4.5),
 ("b1", "Dulu, ibu menjahit baju raya~, hingga larut malam.", -13, -5, .55),
 ("b2", "Kasut raya, sepasang sahaja. Tapi dipeluk, sampai ke tidur.", -12, -3, .6),
 ("b3", "Sekeluarga duduk bersila, menganyam ketupat.", -12, -4, .45),
 ("b4", "Dan langsir baharu pun dipasang.", -11, -3, .95),
 ("b5", "Kini, baju raya sampai ke depan pintu.", -8, -2, .45),
 ("b6", "Kasut dipilih~, di pusat beli-belah.", -8, -2, .45),
 ("b7", "Dan rumah dihias, dengan beberapa sentuhan di skrin.", -9, -3, 1.25),
 ("c1", "Malam raya dulu, ayah memasang pelita.", -14, -6, .55),
 ("c2", "Ibu menjaga rendang~, di dapur kayu.", -13, -5, .55),
 ("c3", "Radio lama, berlagu perlahan.", -14, -5, .75),
 ("c4", "Dan kami berlari, dengan bunga api di tangan.", -10, 0, 1.5),
 ("c5", "Malam raya kini, semua sibuk mencari sudut gambar yang cantik.", -9, -2, .5),
 ("c6", "Ada yang merakam video. Ada yang menatap skrin masing-masing.", -10, -4, .5),
 ("c7", "Dan ucapan raya, dihantar kepada ratusan orang~, serentak.", -11, -5, 1.3),
 ("d1", "Pagi raya dulu, kami cium tangan ayah dan ibu.", -15, -6, .6),
 ("d2", "Berjalan kaki ke masjid. Singgah ke rumah jiran.", -12, -4, .6),
 ("d3", "Dan bergambar~, sekali sahaja. Kerana filem, tinggal sekeping.", -14, -5, 1.3),
 ("d4", "Kini, gambar diambil beratus keping.", -9, -2, .45),
 ("d5", "Saudara diziarahi~, dengan kereta.", -9, -2, .45),
 ("d6", "Yang jauh, hadir di skrin.", -13, -6, 1.25),
 ("e1", "Duit raya dulu, seringgit dua.", -12, -2, .5),
 ("e2", "Dikira berkali-kali, di bawah rumah. Rasa macam orang paling kaya.", -10, 1, 1.0),
 ("e3", "Kini, sampulnya berwarna-warni.", -9, -2, .45),
 ("e4", "Ada juga yang tidak bersampul. Imbas sahaja.", -9, -3, 1.8),
 ("f1", "Zaman berubah. Cara kita menyambut raya~, juga berubah.", -15, -9, .8),
 ("f2", "Dahulu~, kita mungkin tidak mempunyai banyak kemudahan, tetapi kita kaya~, dengan masa, kasih sayang~, dan kebersamaan.", -13, -8, 1.0),
 ("f3", "Hari ini~, kita mempunyai segalanya~, di hujung jari.", -16, -8, .8),
 ("f4", "Namun~, jangan sampai kesibukan dunia moden~, membuatkan kita lupa~, insan yang paling bermakna.", -16, -11, 1.4),
 ("f5", "Kerana akhirnya, raya bukan tentang baju baharu, kereta besar~, atau gambar yang cantik.", -14, -8, .8),
 ("f6", "Raya adalah tentang keluarga, kemaafan~, dan kenangan~, yang akan kita simpan~, sampai bila-bila.", -18, -11, 1.4),
 ("f7", "Selamat Hari Raya~, Aidilfitri.", -18, -6, 0),
]
V0, EKOR = 3.8, 6.8                       # saat suara bermula; saat selepas perkataan terakhir
PENDEK = {"a1": .55, "b1": .5, "b5": .55, "c4": .55, "c5": .6, "d3": .75, "d4": .55, "e1": .5, "e4": .9, "f6": .8, "f7": 0}      # versi 9:16: baris dipilih dan jeda
SEBUT = lambda t: t.replace("~", "")      # untuk enjin suara
TULIS = lambda t: t.replace("~,", "")     # untuk sari kata
