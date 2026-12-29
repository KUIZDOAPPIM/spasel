# Kesan bunyi Episod 25: ngiau, pintu dan tingkap, hujan, langkah basah, air, dengkur kucing. Masa diambil daripada perkataan (m).
from kesan_asas import *
add(.8,meong(),.07);add(m(0,'Oyen'),meong(),.06);langkah(m(0),m(0)+1.6,.24,.02)
langkah(m(2),m(2,'Orang#2')-.1,.24,.022);add(m(2,'baring'),dengkur(1.4),.06);add(m(3,'khusyuk'),kruk(),.04)
add(m(4,'tak'),luncur(.6,420,220),.05);add(m(5),tiup(.35),.06);add(m(6,'tak'),meong(),.06)
add(m(7,'tutup'),kriuk(),.06);add(m(7,'tutup')+.4,tup(),.14);add(m(7,'masuk')+.45,tup(),.08);add(m(7,'tingkap')+.1,meong(),.05)
add(m(8,'tutup'),kriuk(.5,420),.06);add(m(8,'tutup')+.4,tup(),.13);add(m(8,'dalam')-.15,boing(),.07);add(m(8,'dalam')+.25,meong(),.05)
langkah(m(9),me(9)+.3,.40,.03);add(m(9,'Hantar')+.6,meong(),.04);add(m(10),cengkerik(3.0),.018)
def hujan(a,b,g):
    n=int((b-a)*S);q=np.arange(n)/S;x=bp(900,7800,r.standard_normal(n))*(.8+.2*np.sin(q*1.3))
    for _ in range(int((b-a)*18)):
        k=r.integers(0,n-1600);z=np.arange(1500)/S;x[k:k+1500]+=r.uniform(.3,1.4)*np.sin(2*np.pi*r.uniform(900,2300)*z)*np.exp(-z*190)
    add(a,x*np.clip(q/.7,0,1)*np.clip((b-a-q)/.7,0,1),g)
hujan(m(11)-.1,me(16)+.6,.030);hujan(m(19)-.2,me(22)+.6,.030)
langkah(m(12),m(12,'Bawa')+.2,.45,.03);langkah(m(14),me(14),.55,.025);add(m(16,'kunci'),kriuk(.5,300),.05);add(m(16,'kunci')+.4,klink(700),.05)
add(m(17,'condongkan'),air(1.6),.06);add(m(18,'minum'),air(1.4),.05)
for i in range(7):add(m(18,'seekor')+.8+i*.22,titik(700+40*(i%3)),.03)
add(m(18,'Allah'),ting(784),.04);add(m(19,'payung')-.1,tiup(.4),.06);add(m(19,'payung')+.15,tup(),.08);langkah(m(20),m(20,'Bawah'),.5,.025);add(m(20,'dua'),ting(1319),.03)
add(m(22,'faham'),meong(),.06);langkah(m(23),m(23,'Dia'),.3,.02);add(m(23,'Angah')+.2,meong(),.04);add(m(24,'geser'),sapu(.5),.05)
add(m(25,'mangkuk'),klink(560),.05);add(m(25,'tetap')-.2,dengkur(1.4),.05);add(m(26,'empat'),ting(988),.03)
add(m(27,'letak')+.3,klink(500),.05);add(m(27,'air')-.1,air(1.0),.05);add(AK+2.2,meong(),.05);tulis()
