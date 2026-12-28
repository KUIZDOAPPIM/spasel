# Jana suara Episod 15 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Tuan-tuan, ada satu ayat, yang paling bahaya, masa sahur.",0,-7,.60),
("Lima minit lagi.",-16,6,.80),
("Pukul lima pagi. Mak datang kejut. Adik, bangun. Sahur.",3,-4,.40),
("Lima minit lagi, mak.",-14,6,.60),
("Ayah pula datang. Nasi dah siap ni.",4,-6,.40),
("Lima minit lagi, ayah.",-16,6,.60),
("Jam loceng berbunyi. Kucing pun, tolong kejut.",5,-4,.45),
("Lima minit lagi.",-20,6,.90),
("Akhirnya, dia bangun sendiri. Segar betul badannya.",4,-3,.50),
("Dah azan Subuh.",-6,-8,1.0),
("Lima minit dia tu, rupanya, satu jam.",0,-6,.80),
("Dia puasa juga hari tu. Cuma, tengah hari, awan pun nampak macam ayam goreng.",4,-4,.90),
("Nabi, sallallahu alaihi wasallam, pesan. Bersahurlah kamu, kerana pada sahur itu, ada keberkatan.",-1,-7,.65),
("Tak larat makan banyak, tak apa. Walau seteguk air.",0,-5,.90),
("Tapi, ada seorang, yang tak pernah minta lima minit lagi. Mak.",-5,-8,.70),
("Dia bangun paling awal. Dia masak. Dia kejut kita, sampai tiga kali.",-3,-7,.55),
("Nasi yang dah sejuk tu pun, dia panaskan semula.",-5,-8,1.0),
("Malam esoknya, mak bangun. Lampu dapur, dah menyala.",-2,-6,.60),
("Mak rehat dulu. Lima minit lagi, adik siapkan.",-2,2,1.0),
("Sahur esok, biar kita pula, yang kejutkan mak.",-5,-7,.0)]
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
