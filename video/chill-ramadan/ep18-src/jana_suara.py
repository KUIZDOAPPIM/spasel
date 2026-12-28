# Jana suara Episod 18 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Atas rak tu, ada satu sejadah. Dia tengah tunggu orang.",3,-5,.55),
("Masa Ramadan, dia paling sibuk.",5,-4,.25),
("Tarawih, kerja. Witir, kerja. Pukul empat pagi pun kena kejut.",8,-3,.35),
("Penat. Tapi dia senyum.",1,-4,.60),
("Lepas tu, masuk Syawal.",3,-5,.35),
("Hari pertama, dia tunggu. Tak apa. Orang tengah raya.",7,-3,.35),
("Hari ketiga. Rumah terbuka kot.",7,-2,.35),
("Hari kesepuluh. Labah-labah dah pindah masuk.",5,-4,.60),
("Sejadah tanya tasbih.",4,-5,.12),
("Dia marah kita ke?",0,8,.40),
("Entah. Aku pun, dah lama dia tak kira.",2,0,.60),
("Kat sebelah, ada al-Quran. Penanda dia, masih di muka yang sama. Sejak malam raya.",0,-7,.80),
("Malam tu, Angah balik lambat. Hati dia berat. Dia baring, tapi mata tak mahu lelap.",2,-6,.50),
("Solat lima waktu, dia jaga. Tapi bangun malam tu, dah lama berhenti.",2,-6,.65),
("Dia teringat satu malam dalam Ramadan. Atas sejadah tu, dia pernah menangis.",-1,-8,.45),
("Ya Allah, jangan tinggalkan aku.",-6,-3,1.0),
("Allah tak pernah pergi. Dia dekat. Yang menjauh tu, kita.",-3,-8,.90),
("Nabi, sallallahu alaihi wasallam, pesan. Amalan yang Allah paling suka, ialah yang berterusan, walaupun sedikit.",2,-7,.65),
("Tak payah tunggu kuat macam Ramadan. Dua rakaat. Satu muka surat. Sikit pun tak apa. Asal, jangan berhenti.",3,-5,.75),
("Angah bangun. Ambil wuduk. Dia capai sejadah, dia tiup habuk.",4,-5,.80),
("Sejadah bersin. Labah-labah kena cari rumah lain.",6,-3,.70),
("Malam tu, dua rakaat saja. Tapi sujud dia, lama.",-1,-8,.70),
("Sejadah diam. Dia rasa, ada setitik air jatuh. Hangat. Dia kenal air mata tu.",-3,-8,.95),
("Rupanya, sejadah tak marah. Dia cuma rindu.",-3,-7,.85),
("Kat rumah kau, ada tak sejadah yang tengah tunggu? Malam ni, dua rakaat. Pergilah, jumpa dia balik.",0,-6,.0)]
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
