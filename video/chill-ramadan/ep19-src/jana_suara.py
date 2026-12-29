# Jana suara Episod 19 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Masa Ramadan, semua orang berlapar. Kecuali, satu.",2,-6,.35),
("Tong sampah ni.",1,-4,.55),
("Nama dia Tong. Dia duduk hujung bazar.",4,-4,.50),
("Pukul lima petang, Angah sampai. Perut dia kosong. Mata dia, lapar.",4,-4,.40),
("Ayam percik. Beli. Murtabak. Beli. Kuih lima, dua ringgit. Dia ambil dua puluh.",8,-2,.35),
("Tangan dah penuh. Air bandung, dia gantung kat telinga.",6,-3,.60),
("Azan. Sebiji kurma. Segelas air. Tiga suap nasi.",2,-5,.45),
("Kenyang. Meja, masih penuh.",2,-4,.60),
("Pukul sebelas malam. Tong dengar tapak kaki.",3,-6,.30),
("Alamak. Dia datang lagi.",4,6,.35),
("Ayam percik, masuk. Murtabak, masuk. Lapan belas biji kuih, masuk.",8,-2,.40),
("Tong dah tak larat.",2,-4,.15),
("Aku pun, nak puasa.",0,7,.75),
("Malam tu, Pak Din datang. Dia yang sapu bazar ni, hari-hari. Tadi, dia berbuka dengan roti kosong.",1,-7,.55),
("Dia buka penutup Tong. Murtabak tu, masih berbungkus. Masih elok.",1,-7,.55),
("Pak Din tak marah. Dia cuma pegang, lama.",0,-7,.40),
("Kesian rezeki ni. Tak sempat, jumpa orang dia.",-4,-9,.85),
("Angah nampak, dari jauh. Kat tangan dia, ada satu lagi plastik.",0,-7,.85),
("Allah pesan. Makan dan minumlah. Tapi, jangan berlebihan.",0,-7,.60),
("Nabi, sallallahu alaihi wasallam, pesan. Makanan untuk dua orang, cukup untuk tiga.",2,-7,.65),
("Kadang-kadang, yang lebih kat meja kita tu, bukan lebih. Itu bahagian orang, yang kita lupa nak bagi.",0,-7,.80),
("Esoknya, pukul lima petang. Angah datang lagi. Kali ni, dia bawa senarai.",5,-4,.40),
("Murtabak lambai. Dia lambai balik. Dia jalan terus.",6,-3,.45),
("Nasi, dua bungkus. Satu untuk dia. Satu lagi, bukan untuk dia.",3,-5,.60),
("Azan. Pak Din buka bungkusan. Angah duduk sebelah. Sebutir nasi pun, tak tinggal.",0,-6,.65),
("Tong tunggu. Dia tunggu lama. Malam tu, tak ada apa yang masuk.",1,-6,.50),
("Perut dia kosong. Tapi dia senyum. Buat pertama kali, Tong pun puasa.",-1,-6,.85),
("Kat rumah kau, siapa paling kenyang masa Ramadan? Kau? Ke, tong sampah?",2,-5,.65),
("Esok, beli ikut perut. Bukan ikut mata.",-1,-6,.0)]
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
