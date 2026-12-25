"""Tambah perincian: draf 768x432 -> 1536x864 melalui penyahhingar separa (komposisi kekal). python 3c_halus.py MODEL PROM.pt DRAF KELUAR [id ...]"""
import sys, os, glob, time, numpy as np, torch
from PIL import Image
from diffusers import ZImagePipeline
M, PT, I, O, *ids = sys.argv[1:]; os.makedirs(O, exist_ok=True); D = torch.load(PT)
p = ZImagePipeline.from_pretrained(M, text_encoder=None, tokenizer=None, torch_dtype=torch.bfloat16); vae, tr = p.vae, p.transformer; SF, SH = vae.config.scaling_factor, vae.config.shift_factor
B = torch.bfloat16; vae.to(memory_format=torch.channels_last)
for k in ids or sorted(os.path.basename(f)[:-4] for f in glob.glob(I+"/*.png")):
    f = f"{O}/{k}.png"
    if os.path.exists(f): continue
    a = time.time(); e, _, s = D[k]; im = Image.open(f"{I}/{k}.png").convert("RGB").resize((1536, 864), Image.LANCZOS); g = torch.Generator().manual_seed(1000+int(k[1:3]))
    with torch.inference_mode():
        x = (vae.encode(torch.tensor(np.array(im)).permute(2, 0, 1)[None].to(B)/127.5-1).latent_dist.mode().float()-SH)*SF
        b = time.time(); t = torch.tensor([.44, .22, 0.]); x = (1-t[0])*x+t[0]*torch.randn(x.shape, generator=g)
        for i in range(len(t)-1): x = x-(t[i+1]-t[i])*torch.stack([r.float() for r in tr([x[0].unsqueeze(1).to(torch.bfloat16)], (1-t[i])[None], e, return_dict=False)[0]]).squeeze(2)
        c = time.time(); y = ((vae.decode((x/SF+SH).to(B)).sample[0].float().permute(1, 2, 0).numpy()+1)*127.5).clip(0, 255)
    Image.fromarray(y.astype(np.uint8)).save(f); print(k, "kod %d  dit %d  nyahkod %d "%(b-a, c-b, time.time()-c), round(time.time()-a), "s", flush=True)
