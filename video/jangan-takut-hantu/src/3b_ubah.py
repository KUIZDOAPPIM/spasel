"""Varian daripada plat sedia ada: img2img (rumah sama, waktu lain) dan inpaint (hantu masuk ke dalam syot yang sama)."""
import sys, os, time, numpy as np, torch
from PIL import Image, ImageDraw, ImageFilter
from diffusers import ZImagePipeline
from prom import UBAH
M, PT, O, *ids = sys.argv[1:]
D = torch.load(PT); p = ZImagePipeline.from_pretrained(M, text_encoder=None, tokenizer=None, torch_dtype=torch.bfloat16)
p.vae.to(torch.float32); vae, tr = p.vae, p.transformer; SF, SH = vae.config.scaling_factor, vae.config.shift_factor
for k in ids or UBAH:
    f = f"{O}/{k}.png"
    if os.path.exists(f) or not os.path.exists(f"{O}/{UBAH[k][0]}.png"): continue
    asal, kuat, topeng, langkah = UBAH[k]; e, _, s = D[k]; a = time.time(); im = Image.open(f"{O}/{asal}.png").convert("RGB"); W, H = im.size
    with torch.inference_mode():
        x0 = (vae.encode(torch.tensor(np.array(im)).permute(2, 0, 1)[None].float()/127.5-1).latent_dist.mode()-SH)*SF
        m = None
        if topeng:
            mk = Image.new("L", (W, H), 0); ImageDraw.Draw(mk).ellipse([topeng[0]*W, topeng[1]*H, topeng[2]*W, topeng[3]*H], fill=255)
            mk = mk.filter(ImageFilter.GaussianBlur(W*.012)); m = (torch.nn.functional.interpolate(torch.tensor(np.array(mk))[None, None].float()/255, x0.shape[-2:], mode="area") > .15).float()
        g = torch.Generator().manual_seed(s); n = torch.randn(x0.shape, generator=g)
        t = torch.linspace(1, 0, langkah+1); t = 3*t/(1+2*t); t = t[t <= t[(t-kuat).abs().argmin()]+1e-6]      # shift=3 seperti model asal
        x = (1-t[0])*x0+t[0]*n
        for i in range(len(t)-1):
            v = -torch.stack([r.float() for r in tr([x[0].unsqueeze(1).to(torch.bfloat16)], (1-t[i])[None], e, return_dict=False)[0]]).squeeze(2)
            x = x+(t[i+1]-t[i])*v
            if m is not None: x = m*x+(1-m)*((1-t[i+1])*x0+t[i+1]*n)
        y = ((vae.decode(x/SF+SH).sample[0].permute(1, 2, 0).numpy()+1)*127.5).clip(0, 255)
    if topeng: a_ = np.array(mk)[..., None]/255.; y = y*a_+np.array(im)*(1-a_)
    Image.fromarray(y.astype(np.uint8)).save(f); print(k, round(time.time()-a), "s", flush=True)
