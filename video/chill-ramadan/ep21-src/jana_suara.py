# Jana suara Episod 21 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Habis Ramadan, Angah semangat. Dia nak, puasa enam.",4,-4,.45),
("Nabi, sallallahu alaihi wasallam, pesan. Siapa puasa Ramadan, kemudian ikut enam hari Syawal, macam puasa setahun.",2,-7,.55),
("Enam hari je. Sebulan punya masa. Senang.",6,-3,.60),
("Yang dia lupa, ketupat.",3,-5,1.00),
("Dua Syawal. Rumah Pak Long. Esok lah, mula.",8,-3,.35),
("Tiga Syawal. Rumah Mak Ngah. Esok lah, mula.",9,-3,.35),
("Sepuluh Syawal. Jamuan pejabat. Esok lah.",9,-3,.35),
("Lima belas Syawal. Kucing pun, buat rumah terbuka.",7,-2,.75),
("Kad puasa dia, masih kosong. Butang baju dia, dah tak kuat.",5,-4,1.05),
("Dua puluh Syawal. Baru dia gelabah.",5,-3,.50),
("Hari pertama, dia puasa. Ketupat, ikut pergi kerja.",5,-4,.45),
("Hari kedua, ketupat masuk mimpi.",5,-4,.45),
("Hari ketiga, bau rendang, panggil nama dia.",5,-4,.70),
("Hari keempat. Hari kelima. Dia dah kuat.",4,-4,.60),
("Dua puluh sembilan Syawal. Tinggal, satu lagi.",2,-5,.45),
("Pukul lima petang, telefon bunyi.",2,-5,.45),
("Angah. Datanglah, rumah nenek. Nenek ada masak rendang.",-6,8,.50),
("Angah nak jawab, esok lah.",1,-6,.40),
("Tapi nenek kata, perlahan.",-1,-7,.35),
("Tahun ni, belum ada orang datang.",-7,7,1.00),
("Nabi, sallallahu alaihi wasallam, pesan. Kalau dijemput, pergilah. Kalau tengah puasa, doakan tuan rumah.",1,-7,.60),
("Sebulan, Angah pusing rumah orang. Rumah nenek, sebelah je. Dia tak pernah singgah.",-1,-7,.80),
("Balang kuih, penuh. Tak luak. Kerusi dah siap susun, sejak raya pertama.",-1,-7,.80),
("Nek. Angah puasa.",-1,4,.50),
("Nenek senyum.",0,-6,.35),
("Nenek pun.",-6,8,.90),
("Rupanya, nenek pun puasa enam. Dari pagi, dia tunggu kawan berbuka.",-1,-6,.65),
("Ketupat, duduk diam. Kali ni, dia tunggu sama.",3,-5,.60),
("Azan. Dua biji kurma. Satu pinggan rendang. Dua orang.",0,-6,.65),
("Malam tu, kad Angah penuh. Tapi yang dia ingat, gelak nenek.",-1,-6,.80),
("Puasa enam, tak payah berturut pun boleh. Yang penting, mula.",2,-5,.55),
("Dan cari satu rumah, yang kau belum singgah.",-2,-7,.0)]
P=os.environ.get('HTTPS_PROXY')
async def satu(i,b):
    for c in range(6):
        try:
            a=b'';w=[]
            async for x in edge_tts.Communicate(b[0],'ms-MY-OsmanNeural',rate=f'{b[1]:+d}%',pitch=f'{b[2]:+d}Hz',boundary='WordBoundary',proxy=P).stream():
                if x['type']=='audio':a+=x['data']
                elif x['type']=='WordBoundary':w.append([round(x['offset']/1e7,3),round((x['offset']+x['duration'])/1e7,3),x['text']])
            assert a and w;open(f'{O}/{i:02d}.mp3','wb').write(a);return dict(teks=b[0],jeda=b[3],had=.72 if b[2]<=-7 else .46,kata=w)
        except Exception as e:print(i,c,repr(e)[:120]);await asyncio.sleep(1+c)
    raise SystemExit(f'gagal {i}')
async def main():
    s=asyncio.Semaphore(3)
    async def g(i,b):
        async with s:return await satu(i,b)
    json.dump(await asyncio.gather(*[g(i,b) for i,b in enumerate(B)]),open(f'{O}/kata.json','w'),ensure_ascii=False,indent=0)
asyncio.run(main())
