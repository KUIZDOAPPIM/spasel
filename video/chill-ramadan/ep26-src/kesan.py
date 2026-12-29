# Kesan bunyi Episod 26: selipar menepuk lantai, longkang, langkah, lap, syiling tabung. Masa diambil daripada perkataan (m).
from kesan_asas import *
def tepuk(t,g=.09):add(t,tup(),g);add(t+.03,koyak()[:int(.07*S)],g*.5)
for i in range(6):tepuk(.7+i*.42,.05)
tepuk(m(0,'Kiri'),.07);tepuk(m(0,'Kanan'),.07);add(m(0,'sepasang'),ting(988),.03);langkah(m(1),me(1),.17,.04)
add(m(2,'baling'),tiup(.4),.08);tepuk(m(2,'Kiri')+.40,.14);add(m(2,'Kiri')+.5,boing(),.05);add(m(2,'Kanan')+.45,air(1.0),.12);add(m(2,'Kanan')+.42,titik(420),.12)
for i in range(6):tepuk(m(3)+.2+i*.32,.04)
langkah(m(4),m(4,'Kiri'),.2,.03);langkah(m(4,'Kiri'),m(4,'Kanan')-.1,.36,.03);langkah(m(4,'Kanan'),me(4),.24,.03);add(m(5,'besar'),pop(260),.06);add(m(5,'kecil'),pop(760),.06)
add(m(6,'pelik')-.1,ting(1175),.04);add(m(7,'tersusun')-.1,ting(1319),.04);tepuk(m(7,'Kiri#1'),.05);tepuk(m(7,'Kanan'),.05)
add(m(9,'sama'),tik(),.05);add(m(9,'sama#2'),tik(),.05);add(m(10,'Tak'),pop(300),.05);langkah(m(11),m(11,'Dia'),.42,.02);add(m(11,'mengintai')-.2,kriuk(.6,260),.03)
def kemas(i):
    a,b=m(i,'Satu-satu'),m(i,'Satu-satu#2')
    for t in np.arange(a+.1,b-.1,.42):tepuk(float(t),.05)
    for j in range(5):add(b+.1+j*.35,sapu(.3),.04)
kemas(12);kemas(22);add(m(13),ting(784),.03);add(m(14,'Tersadung'),tup(),.10)
for i in range(24):add(m(17,'Iman')+i*.10,ting(700+45*(i%12))[:int(.4*S)],.012)
add(m(17,'buang'),tiup(.5),.05);add(m(18,'bersedekah')+.9,klink(1500),.05);add(m(19,'Kiri'),pop(420),.05)
for i in range(5):tepuk(m(20,'bersepah')+i*.14,.05)
langkah(m(21),me(21),.45,.022);add(m(23),cengkerik(2.6),.02);add(m(24),ting(659),.05);langkah(m(25,'orang'),me(25),.45,.025);tepuk(AK+2.0,.05);tepuk(AK+2.25,.05);tulis()
