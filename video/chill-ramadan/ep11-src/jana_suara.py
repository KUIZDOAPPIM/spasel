# Jana suara Episod 11 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Tuan-tuan, ada satu malam, yang lebih baik daripada seribu bulan.",-1,-7,.55),
("Seribu bulan tu, lebih kurang lapan puluh tiga tahun. Umur kita pun, belum tentu sampai.",4,-5,.60),
("Malam itu datang setiap tahun, dalam bulan Ramadan.",1,-6,.55),
("Bila tu, ustaz?",8,-1,.35),
("Nabi, sallallahu alaihi wasallam, pesan. Carilah pada malam-malam ganjil, dalam sepuluh malam yang terakhir.",-1,-7,.65),
("Tapi cuba tengok kita. Masuk sepuluh malam terakhir, kita memang sibuk mencari.",5,-4,.40),
("Cari baju raya. Cari kuih raya. Cari parking kereta.",4,-3,.75),
("Malam yang lebih baik daripada seribu bulan itu datang, dan pergi. Kita tak perasan.",-4,-9,.75),
("Tapi, ada orang yang perasan. Nenek kita. Mak kita. Yang bangun, masa semua orang tidur.",-3,-7,.60),
("Lampu kecil di bilik belakang. Sejadah yang sama. Dan dalam doanya, ada nama kita.",-6,-9,.85),
("Nabi pun, sallallahu alaihi wasallam, bila masuk sepuluh malam terakhir, baginda hidupkan malam, dan baginda kejutkan keluarga.",0,-6,.55),
("Tak larat lama, buatlah sikit. Dua rakaat. Satu muka surat Quran. Satu doa.",2,-4,.55),
("Tak perlu tunggu tanda di langit. Bangun saja.",2,-5,.70),
("Orang lain, cari baju raya. Nenek, cari malam itu.",-5,-8,.80),
("Malam ini, kita nak cari yang mana?",-5,-7,.0)]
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
