"""Gerak halus pada plat: ayun = (x, y, jejari x, jejari y, amplitud x, amplitud y, laju, gelombang), koordinat pecahan plat.
skrin = empat penjuru skrin (kiri atas, kanan atas, kanan bawah, kiri bawah); muka = ketinggian fokus apabila plat dipotong melintang."""
kepala = lambda x, y, r=.16, a=.0060, w=2.0: (x, y, r, r*.62, a, a*.42, w, 0)
tangan = lambda x, y, r=.10, a=.0060, w=3.4: (x, y, r, r*.6, a*.6, a*.7, w, 0)
KESAN = {
 "hx": dict(ayun=[kepala(.53, .26, .16, .0070, 3.6), (.30, .28, .16, .10, .0050, .0045, 7.6, 0), (.50, .50, .25, .12, .0040, .0010, 3.6, 0)]),
 "hy": dict(ayun=[kepala(.49, .24, .24, .0070, 2.2), (.60, .60, .35, .20, .0040, .0010, 1.8, 0)]),
 "hz": dict(ayun=[kepala(.57, .33, .20, .0080, 3.0), tangan(.41, .45, .10, .0110, 6.0), tangan(.70, .44, .10, .0110, 6.4)]),
 "x1": dict(ayun=[kepala(.11, .37, .10, .0040, 1.2), kepala(.33, .46, .11, .0045, 1.5), kepala(.53, .57, .08, .0055, 2.1), kepala(.76, .58, .08, .0055, 1.8)]),
 "x4": dict(ayun=[kepala(.60, .16, .16, .0070, 3.0), tangan(.33, .47, .12, .0120, 13.0), kepala(.94, .43, .10, .0070, 4.0)]),
 "x5": dict(ayun=[kepala(.13, .50, .12, .0060, 2.0), kepala(.32, .42, .10, .0060, 2.6), kepala(.68, .41, .10, .0065, 2.3), kepala(.87, .47, .12, .0055, 1.8)], muka=.47),
 "y1": dict(ayun=[kepala(.72, .53, .18, .0065, 3.2), kepala(.54, .37, .10, .0060, 2.7), tangan(.38, .66, .10, .0080, 5.5), tangan(.56, .86, .12, .0040, 10)], muka=.50),
 "y2": dict(skrin=[(.125, .305), (.885, .305), (.885, .603), (.125, .603)]),
 "z1": dict(ayun=[kepala(.22, .47, .12, .0065, 3.0), kepala(.46, .57, .13, .0055, 2.5), kepala(.59, .41, .11, .0060, 2.8), kepala(.80, .47, .13, .0065, 3.3), tangan(.58, .76, .12, .0040, 5)], muka=.50),
 "z2": dict(skrin=[(.262, .226), (.744, .226), (.744, .792), (.262, .792)], ayun=[(.5, .5, 1.2, 1.2, .0030, .0030, 1.6, 0)]),
 "s2": dict(ayun=[kepala(.18, .43, .13, .0050, 1.7), kepala(.50, .47, .12, .0050, 2.0), kepala(.82, .46, .12, .0055, 2.3)]),
}
