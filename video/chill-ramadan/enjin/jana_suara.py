# Jana suara satu episod (suara sintetik ms-MY-OsmanNeural, bukan tiruan mana-mana orang). Guna: python jana_suara.py 22
# skrip.json: baris[].t = kapsyen ("|" baris baharu, "||" kad baharu, *condong*, tulis~sebut); k kadar %, n nada Hz, j jeda selepas (saat)
import asyncio,json,os,re,sys
def kata_skrip(t):
    L=[]
    for w in re.sub(r'[*“”"]','',t).replace('|',' ').split():
        if not re.search(r'[0-9A-Za-zﷺ]',w):continue
        if 'ﷺ' in w:L.append((w,'sallallahu alaihi wasallam,'));continue
        if '~' in w:a,b=w.split('~',1);L.append((a.replace('_',' '),b.replace('_',' ')))
        else:L.append((w.replace('_',' '),w.replace('_',' ')))
    return L
def sebutan(t):
    q=' '.join(b for _,b in kata_skrip(t)).replace('Nabi sallallahu','Nabi, sallallahu').replace(':','.').replace('…',',')
    return re.sub(r'\bAlong\b','Alung',q)
async def satu(O,i,b):
    import edge_tts
    P=os.environ.get('HTTPS_PROXY');q=sebutan(b['t'])
    for c in range(6):
        try:
            a=b'';w=[]
            async for x in edge_tts.Communicate(q,'ms-MY-OsmanNeural',rate=f"{b.get('k',2):+d}%",pitch=f"{b.get('n',-5):+d}Hz",boundary='WordBoundary',proxy=P).stream():
                if x['type']=='audio':a+=x['data']
                elif x['type']=='WordBoundary':w.append([round(x['offset']/1e7,3),round((x['offset']+x['duration'])/1e7,3),x['text']])
            assert a and w;open(f'{O}/{i:02d}.mp3','wb').write(a);return dict(teks=q,jeda=b.get('j',.5),had=b.get('h',.72 if b.get('n',-5)<=-7 else .46),kata=w)
        except Exception as e:print(i,c,repr(e)[:120]);await asyncio.sleep(1+c)
    raise SystemExit(f'gagal {i}')
async def main():
    os.chdir(f'{os.path.dirname(os.path.abspath(__file__))}/../ep{sys.argv[1]}-src');O='frames/klip';os.makedirs(O,exist_ok=True);B=json.load(open('skrip.json'))['baris'];s=asyncio.Semaphore(3)
    async def g(i,b):
        async with s:return await satu(O,i,b)
    json.dump(await asyncio.gather(*[g(i,b) for i,b in enumerate(B)]),open(f'{O}/kata.json','w'),ensure_ascii=False,indent=0)
if __name__=='__main__':asyncio.run(main())
