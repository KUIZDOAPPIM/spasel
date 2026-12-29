# Jana suara Episod 20 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Kat kampung Angah, ada satu kerusi. Kalau duduk, dia bunyi.",3,-5,1.35),
("Itu, kerusi ayah.",0,-4,.55),
("Masa Ramadan, ayah paling awal duduk. Azan, pukul tujuh setengah. Ayah duduk, pukul enam.",5,-4,.40),
("Tiap-tiap minit, dia tengok jam.",4,-4,.30),
("Lambat betul azan hari ni.",-2,-14,.45),
("Jam pun, naik segan.",4,-3,.55),
("Kuih atas meja, dia susun. Dia kira. Lepas tu, dia susun balik.",6,-3,.50),
("Lepas berbuka, ayah kata.",4,-4,.20),
("Ayah pejam mata, kejap je.",-2,-14,.40),
("Kejap dia, satu rumah dengar.",4,-3,1.60),
("Satu hari, kaki kerusi tu patah. Ibu suruh buang. Ayah ikat, dengan tali rafia.",4,-4,.25),
("Elok lagi ni.",-2,-14,1.05),
("Tahun ni, Ramadan datang lagi. Kerusi tu, ada. Ayah, dah tak ada.",-3,-8,1.20),
("Hari pertama puasa, ibu letak lima pinggan. Lepas tu, ibu diam. Dia simpan balik, satu.",-1,-7,.90),
("Tak ada siapa, berani duduk situ. Kucing pun, lalu tepi.",1,-6,.60),
("Pukul enam petang, rumah tu sunyi. Tak ada orang, marah kat jam.",-1,-7,.85),
("Angah teringat. Ramadan lepas, ayah telefon.",0,-7,.35),
("Angah, balik tak, berbuka hari ni?",-3,-14,.35),
("Esok kot, ayah. Angah sibuk.",3,5,.75),
("Dia ingat, esok tu banyak.",-4,-9,1.15),
("Allah ajar kita, satu doa. Wahai Tuhan, kasihanilah mereka berdua, macam mana mereka jaga aku, masa aku kecil.",-1,-7,.75),
("Nabi, sallallahu alaihi wasallam, pesan. Bila seseorang meninggal, terputus amalan dia. Kecuali tiga. Sedekah yang mengalir. Ilmu yang bermanfaat. Dan anak yang baik, yang doakan dia.",2,-7,.75),
("Kerusi tu, dah kosong. Tapi doa, masih boleh sampai.",-2,-7,1.0),
("Esoknya, pukul enam. Angah tarik kerusi tu. Dia duduk.",0,-6,1.35),
("Semua orang pandang. Angah tengok jam.",1,-5,.35),
("Lambat betul, azan hari ni.",-1,4,.80),
("Ibu ketawa. Lepas tu, ibu menangis. Lepas tu, dua-dua sekali.",-1,-6,.85),
("Azan. Sebelum kurma masuk mulut, Angah angkat tangan. Doa pertama dia, untuk ayah.",-1,-7,.95),
("Kalau kerusi ayah kau, masih ada orang duduk, baliklah. Esok tu, tak banyak.",-1,-7,.75),
("Kalau dah kosong, kirimlah doa. Malam ni.",-3,-7,.0)]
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
