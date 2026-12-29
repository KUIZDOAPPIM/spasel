# Kesan bunyi Episod 28: bateri lemah, mencari wayar, kucing, elektrik terputus dan hidup balik, notifikasi, cahaya. Masa diambil daripada perkataan (m).
from kesan_asas import *
def bip(t,g=.05,f=880):
    q=np.arange(int(.12*S))/S;add(t,np.sin(2*np.pi*f*q)*np.sin(np.pi*q/.12)**.4,g)
def dengung(a,b,g=.014):
    q=np.arange(int((b-a)*S))/S;add(a,(np.sin(2*np.pi*100*q)+.4*np.sin(2*np.pi*200*q))*np.clip(q/.3,0,1)*np.clip((b-a-q)/.05,0,1),g)
add(.8,pop(),.05);add(m(0,'Kerja'),luncur(.8,420,180),.06);add(m(1,'Tengah')-.1,luncur(1.4,900,220),.05)
for i in range(4):bip(m(2)+i*.24,.05,990 if i%2 else 784)
for i in range(6):bip(m(3)+.2+i*.32,.04,990 if i%2 else 740)
langkah(m(4),m(4)+1.0,.15,.04);add(m(4,'bantal')-.2,sapu(.3),.06);add(m(4,'meja')-.1,tup(),.10);add(m(4,'kucing')-.05,meong(),.08)
for w in('bazar','klinik'):add(m(5,w)+.1,pop(560),.05)
add(m(5,'Kat#3'),luncur(.5,500,300),.04);add(m(5,'pun'),pop(420),.05);add(m(6,'mengecas'),tik(),.10);add(m(6,'mengecas')+.2,ting(988),.03)
add(m(7,'nampak'),ting(740),.04)
for i in range(3):bip(m(8)+i*.75,.03,620);bip(m(10)+.2+i*.7,.02,620)
add(m(11,'malap'),luncur(.9,360,160),.05);dengung(m(12)-.4,m(12,'terputus')+.35);add(m(12,'terputus')+.35,tup(),.16);add(m(12,'terputus')+.35,luncur(1.0,300,60),.07)
add(m(12,'Satu'),cengkerik(3.0),.02);add(m(13,'mati'),tik(),.08);add(m(13,'Soket')+.6,tup(),.07);add(m(14),cengkerik(2.6),.018)
add(m(15),sapu(.5),.03);add(m(17,'menyala')-.3,luncur(.9,300,900),.04);add(m(17,'menyala')+.2,ting(784),.05)
add(m(20)+.15,tik(),.12);dengung(m(20)+.2,m(20)+1.6);
for i in range(5):add(m(20,'Satu')+i*.22,pop(480+70*i),.05)
add(m(21,'menyala'),ting(1047),.04)
for i in range(9):add(m(21,'Lima')+i*.13,pop(640+30*(i%4)),.045)
for i in range(3):bip(m(22)-.2+i*.5,.02,740)
add(m(22,'muka'),sapu(.4),.05);add(m(23,'katil')-.2,tik(),.07);add(m(23,'sejadah'),ting(784),.04);add(m(25),ting(659),.04);tulis()
