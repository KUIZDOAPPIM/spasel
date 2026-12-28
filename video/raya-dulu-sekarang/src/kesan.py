"""Lapisan bergerak bagi setiap plat (koordinat pecahan plat): percik (x, y, saiz), asap (x, y pangkal, lebar, tinggi, kuat), ayun (x, y, jejari x, jejari y, amplitud x, amplitud y, laju, gelombang), belah = fokus bagi skrin bercerai, tegak = fokus 9:16."""
KESAN = {
 "c4": dict(percik=[(.291, .582, .075), (.755, .602, .075)], tegak=(.52, .6), belah=(.42, .6)),
 "h1": dict(belah=(.55, .5), tegak=(.55, .5)),
 "b1": dict(ayun=[(.52, .87, .10, .05, .0014, .0010, 21, 0), (.44, .72, .05, .10, 0, .0022, 26, 0)], tegak=(.5, .5)),
}
