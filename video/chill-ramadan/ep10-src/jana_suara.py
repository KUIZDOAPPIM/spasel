# Jana suara Episod 10 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Tuan-tuan, malam pertama Ramadan, masjid penuh. Saf sampai ke luar.",6,-6,.45),
("Tapi masuk minggu kedua, minggu ketiga, saff makin ke depan.",8,-4,.35),
("Bukan sebab kita rajin. Sebab orangnya dah tak ada.",2,-8,.80),
("Kita penat, kan? Siang kerja. Petang berbuka. Perut kenyang, mata pun dah berat.",7,-5,.55),
("Tapi tuan-tuan tahu tak, apa janji Nabi, sallallahu alaihi wasallam?",4,-2,.65),
("Sesiapa yang menghidupkan malam Ramadan, dengan penuh iman, dan mengharapkan pahala, diampunkan dosa-dosanya yang telah lalu.",-3,-8,.70),
("Diampunkan, tuan-tuan. Dosa kita yang lalu.",-5,-10,.80),
("Ada satu lagi. Sesiapa yang solat bersama imam, sampai imam selesai, ditulis baginya pahala solat sepanjang malam.",0,-6,.55),
("Kita balik, kita tidur. Tapi pahalanya, macam kita solat semalaman.",1,-6,.70),
("Tak perlu cari senarai ganjaran setiap malam yang tak sahih tu. Yang sahih ini pun, dah cukup besar.",6,-4,.60),
("Lapan rakaat ke, dua puluh rakaat ke, jangan kita bergaduh. Yang penting, kita datang.",7,-4,.60),
("Datanglah, walaupun penat. Walaupun dapat saf paling belakang.",0,-7,.55),
("Sebab kita tak tahu, Ramadan ini, mungkin yang terakhir untuk kita.",-5,-10,.85),
("Jom. Malam ini, kita tarawih.",1,-4,.0)]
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
