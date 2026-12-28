# Jana suara Episod 17 (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py folder-keluaran
import asyncio,json,os,sys,edge_tts
O=sys.argv[1];os.makedirs(O,exist_ok=True)
# "Alung" = ejaan supaya sebutan Along betul; kapsyen tetap Along
# (teks, kadar %, nada Hz, jeda selepas saat)
B=[
("Malam raya. Rumah ni, bising.",0,-6,.45),
("Ayah pasang langsir. Terbalik.",3,-4,.50),
("Angah cari songkok. Songkok, kucing dah duduk.",3,-4,.50),
("Adik dah pakai baju raya. Raya, esok.",3,-4,.55),
("Mak tanya dari dapur.",2,-4,.10),
("Zakat fitrah, dah bayar?",4,6,.45),
("Ayah diam. Lepas tu, ayah lari.",0,-4,.80),
("Mak susun pinggan. Satu, dua, tiga, empat, lima. Yang satu tu, untuk Alung.",-2,-5,.70),
("Telefon bunyi.",0,-5,.25),
("Mak. Alung kerja malam ni. Tak dapat balik.",-3,2,.55),
("Tak apa, nak. Kerja elok-elok.",-6,5,.85),
("Mak letak telefon. Mak kacau rendang. Lama. Asap ni pedih mata, katanya.",-5,-7,1.10),
("Masa tu, takbir bergema, dari surau.",-4,-7,.50),
("Allah suruh, cukupkan bilangan puasa, dan besarkan Dia.",-3,-7,.50),
("Rumah yang bising tu, tiba-tiba senyap.",-4,-7,.85),
("Adik tengok luar tingkap. Rumah sebelah, ada satu pelita saja.",-2,-5,.35),
("Siapa duduk situ, mak?",2,12,.45),
("Tok Wan. Anak dia jauh. Dia sorang-sorang.",-6,3,.95),
("Nabi, sallallahu alaihi wasallam, pesan. Bukan orang beriman, yang dia kenyang, tapi jiran sebelah dia, lapar.",-1,-7,.75),
("Kadang-kadang, jiran kita, bukan lapar nasi. Dia lapar kawan.",-5,-8,.95),
("Mak pandang pinggan Alung. Mak bangun.",-2,-6,.55),
("Tok Wan. Jom, makan rumah kami.",-3,5,.55),
("Tok Wan tak jawab. Dia cuma, cari kopiah dia.",-4,-7,.95),
("Malam tu, pinggan Alung, ada orang guna.",-3,-6,.60),
("Telefon bunyi lagi.",0,-5,.20),
("Mak, siapa duduk tempat Alung tu?",0,2,.45),
("Ni Tok Wan. Dia tolong jaga tempat kau.",-4,5,1.0),
("Ramadan dah pergi. Tapi yang baik tu, jangan bagi ikut sekali.",-3,-7,.65),
("Esok, sebelum pakai baju baru, tengok kiri, tengok kanan. Mana tahu, ada pelita, yang menyala sorang-sorang.",-4,-7,.0)]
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
