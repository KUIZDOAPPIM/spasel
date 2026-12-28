# Jana suara Episod 16 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Tuan-tuan, perut dia puasa. Mulut dia puasa. Tapi jari dia, tengah berbuka.",0,-6,.70),
("Pukul dua petang. Dia baring, buka telefon.",3,-4,.45),
("Nampak orang jual kuih. Dia komen.",4,-4,.12),
("Mahalnya! Ni kuih, ke emas?",7,5,.55),
("Nampak orang cuba baju raya. Dia komen.",5,-4,.12),
("Macam langsir rumah nenek aku.",7,5,.55),
("Nampak budak mengaji. Tersangkut sikit. Dia komen lagi.",4,-4,.55),
("Lepas tu, dia letak telefon. Aduh. Penatnya puasa.",0,-2,.55),
("Penat apa. Jari dia yang penat.",0,-7,1.0),
("Tapi, di sebelah sana, ada seorang mak cik.",-5,-7,.40),
("Dari lepas Subuh, dia buat kuih tu. Malam tu, dia baca komen, sorang-sorang.",-5,-8,1.0),
("Nabi, sallallahu alaihi wasallam, pesan. Siapa yang tak tinggalkan kata-kata dusta, dan perbuatannya, Allah tak berhajat, dia tinggalkan makan dan minumnya.",-1,-7,.70),
("Ada orang berpuasa, yang dia dapat, cuma lapar.",-4,-8,1.0),
("Jadi, jari pun, kena puasa. Sebelum tekan hantar, berhenti sekejap.",0,-5,.45),
("Tanya. Kalau orang tu duduk depan kita, sanggup tak, kita cakap macam ni?",0,-5,.85),
("Malam tu, dia buka telefon semula. Dia padam satu. Padam dua. Padam tiga.",-3,-6,.60),
("Lepas tu, dia tulis yang baru.",-2,-5,.30),
("Mak cik, minta maaf. Kuih tu, ada lagi tak?",-3,3,.80),
("Esoknya, waktu berbuka, kuih tu sampai. Ada nota kecil.",0,-5,.35),
("Terima kasih, nak. Hari ni, kuih mak cik habis.",-7,-3,1.0),
("Satu komen, boleh buat orang menangis. Satu komen juga, boleh buat orang senyum.",-3,-7,.70),
("Esok, kalau jari kita lapar, suruh dia puasa sekali.",-3,-6,.0)]
P=os.environ.get('HTTPS_PROXY')
async def satu(i,b):
    for c in range(6):
        try:
            a=b'';w=[]
            async for x in edge_tts.Communicate(b[0],'ms-MY-OsmanNeural',rate=f'{b[1]:+d}%',pitch=f'{b[2]:+d}Hz',boundary='WordBoundary',proxy=P).stream():
                if x['type']=='audio':a+=x['data']
                elif x['type']=='WordBoundary':w.append([round(x['offset']/1e7,3),round((x['offset']+x['duration'])/1e7,3),x['text']])
            assert a and w;open(f'{O}/{i:02d}.mp3','wb').write(a);return dict(teks=b[0],jeda=b[3],kata=w)
        except Exception as e:print(i,c,repr(e)[:120]);await asyncio.sleep(1+c)
    raise SystemExit(f'gagal {i}')
async def main():
    s=asyncio.Semaphore(3)
    async def g(i,b):
        async with s:return await satu(i,b)
    json.dump(await asyncio.gather(*[g(i,b) for i,b in enumerate(B)]),open(f'{O}/kata.json','w'),ensure_ascii=False,indent=0)
asyncio.run(main())
