# Kesan bunyi Episod 27: jam, pinggan, pintu peti sejuk, teguk, kejar-mengejar, siulan, mainan. Masa diambil daripada perkataan (m).
from kesan_asas import *
def dengung(a,b,g=.018):
    q=np.arange(int((b-a)*S))/S;add(a,(np.sin(2*np.pi*98*q)+.5*np.sin(2*np.pi*196*q))*np.clip(q/.5,0,1)*np.clip((b-a-q)/.5,0,1),g)
def jam(i,n):
    for j in range(3):add(m(i)+j*.4,tik(),.06)
    add(m(i)+.1,klink(620),.03)
def pintu(t,buka=1):
    add(t,tup(),.10);add(t+.03,tiup(.4),.04)
    if buka:add(t+.25,klink(1250),.03)
dengung(.4,3.2);add(m(0,'enam'),pop(),.05);add(m(2),pop(640),.07)
for i in range(3):add(m(3)+.05+i*.55,klink(520+70*i),.05)
for i in range(6):add(m(3)+.2+i*.28,kruk(.25),.02)
for i in(4,6):jam(i,1)
add(m(7)-.15,luncur(.25,300,700),.05);jam(8,1);dengung(m(8,'Peti'),me(10)+.5,.022);add(m(8,'Peti'),luncur(.9,220,120),.10)
pintu(m(9,'Dalam'));add(m(9,'air'),klink(1100),.05);add(m(10,'aiskrim'),ting(1319),.04)
langkah(m(11),m(11)+1.0,.13,.05);langkah(m(11,'Dalam'),me(11)+.3,.14,.05)
for i in range(6):add(m(11,'Dalam')+.2+i*.32,tup(),.08)
for j in range(4):add(m(12)+j*.4,tik(),.06)
pintu(m(12,'buka'));dengung(m(12,'buka'),m(14,'tutup')+.8,.022)
for i in range(3):add(m(13)+.05+i*.24,titik(380+30*i),.09)
add(m(14,'lap'),sapu(.3),.05);pintu(m(14,'tutup')+.9,0)
for i,f in enumerate((880,988,1175,988,880,1047)):
    q=np.arange(int(.22*S))/S;add(m(15)+.5+i*.25,np.sin(2*np.pi*f*q*(1+.004*np.sin(2*np.pi*7*q)))*np.sin(np.pi*q/.22)**.6,.028)
add(m(16),klink(600),.04);add(m(17,'Tapi'),luncur(.7,480,250),.05);add(m(18),cengkerik(2.4),.02);add(m(21,'peluk')-.1,sapu(.4),.04);add(m(21,'peluk'),ting(784),.03)
add(m(23,'mainan'),pop(560),.05);add(m(24,'Biri-biri')-.3,pop(),.08);add(m(24,'Biri-biri'),boing(),.04)
for j in range(5):add(m(25)+j*.45,tik(),.06)
dengung(m(25),me(28)+.4,.02);add(m(27)+.1,ting(988),.03);add(m(28,'tutup')-.1,tup(),.10)
for i in range(3):add(m(29,'menangis')+i*.5,titik(900+90*i),.03)
langkah(m(30),m(30)+1.8,.5,.025);add(m(31,'pintu'),kriuk(.6,300),.04);add(m(31,'tertutup')+.1,tup(),.08);tulis()
