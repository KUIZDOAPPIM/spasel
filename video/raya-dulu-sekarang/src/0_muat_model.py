"""Muat turun Z-Image Turbo (Docker Hub, ai/z-image-turbo:safetensors), semak sha256, dan tukar transformer ke bf16 satu syard demi satu."""
import json,os,sys,hashlib,urllib.request,time
O=sys.argv[1];REP='ai/z-image-turbo'
def tok():return json.load(urllib.request.urlopen(f'https://auth.docker.io/token?service=registry.docker.io&scope=repository:{REP}:pull'))['token']
def buka(u,a=None,r=0):
    q=urllib.request.Request(u,headers={'Authorization':'Bearer '+tok(),**({'Accept':a} if a else {}),**({'Range':f'bytes={r}-'} if r else {})})
    class H(urllib.request.HTTPRedirectHandler):
        def redirect_request(s,rq,fp,c,m,h,n):
            x=super().redirect_request(rq,fp,c,m,h,n);x.headers.pop('Authorization',None);x.unredirected_hdrs.pop('Authorization',None);return x
    return urllib.request.build_opener(H).open(q,timeout=60)
M=json.load(buka(f'https://registry-1.docker.io/v2/{REP}/manifests/safetensors','application/vnd.oci.image.manifest.v1+json'))
for L in M['layers']:
    f=L['annotations']['org.cncf.model.filepath'];p=os.path.join(O,f);os.makedirs(os.path.dirname(p) or O,exist_ok=True)
    if os.path.exists(p+'.ok'):continue
    a=time.time()
    for c in range(12):
        n=os.path.getsize(p) if os.path.exists(p) else 0
        if n==L['size']:break
        try:
            with buka(f"https://registry-1.docker.io/v2/{REP}/blobs/{L['digest']}",r=n) as r,open(p,'ab' if n and r.status==206 else 'wb') as w:
                while b:=r.read(1<<22):w.write(b)
        except Exception as e:print('ulang',f,e,flush=True);time.sleep(3)
    h=hashlib.sha256()
    with open(p,'rb') as r:
        while b:=r.read(1<<24):h.update(b)
    assert 'sha256:'+h.hexdigest()==L['digest'],f
    if f.startswith('transformer/') and f.endswith('.safetensors'):
        import torch
        from safetensors import safe_open
        from safetensors.torch import save_file
        d={}
        with safe_open(p,'pt') as s:
            for k in s.keys():d[k]=s.get_tensor(k).to(torch.bfloat16)
        os.remove(p);save_file(d,p,metadata={'format':'pt'});del d
    open(p+'.ok','w').close()
    if L['size']>1e7:print(f,round(time.time()-a),'s',flush=True)
print('SIAP',flush=True)
