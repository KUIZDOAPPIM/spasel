"""Tambah perincian pada kawasan penting (muka, tangan): potongan plat dibesarkan ke 576x576 (768x432 bagi plat melintang), dinyahhingar separa dengan model yang sama, ditampal semula.
Hasil 4x draf: latar melalui Real-ESRGAN, kawasan penting melalui model. python 3c_halus.py MODEL PROM.pt DRAF KELUAR ESRGAN.onnx [id ...]"""
import sys, os, glob, time, numpy as np, cv2, torch
from diffusers import ZImagePipeline
from cepat import tukar
from besar import Besar
from potong import POTONG
M, PT, I, O, E, *ids = sys.argv[1:]; os.makedirs(O, exist_ok=True); D = torch.load(PT); B = torch.bfloat16; besar = Besar(E, 4)
p = ZImagePipeline.from_pretrained(M, text_encoder=None, tokenizer=None, torch_dtype=B); vae, tr = p.vae.float().to(memory_format=torch.channels_last), p.transformer; SF, SH = vae.config.scaling_factor, vae.config.shift_factor; print(tukar(tr), "lapisan int8", flush=True)
def halus(im, e, s, seed):                    # im: BGR float 0..255
    g = torch.Generator().manual_seed(seed); x = torch.tensor(im[:, :, ::-1].copy()).permute(2, 0, 1)[None].float()/127.5-1; x = (vae.encode(x).latent_dist.mode()-SH)*SF; t = torch.tensor([s, s/2, 0.]); x = (1-t[0])*x+t[0]*torch.randn(x.shape, generator=g)
    for i in range(len(t)-1): x = x-(t[i+1]-t[i])*torch.stack([r.float() for r in tr([x[0].unsqueeze(1)], (1-t[i])[None], e, return_dict=False)[0]]).squeeze(2)
    return ((vae.decode(x/SF+SH).sample[0].permute(1, 2, 0).numpy()+1)*127.5).clip(0, 255)[:, :, ::-1]
for k in ids or sorted(os.path.basename(f)[:-4] for f in glob.glob(I+"/*.png")):
    f = f"{O}/{k}.png"
    if os.path.exists(f) and os.path.getmtime(f) > os.path.getmtime(f"{I}/{k}.png"): continue
    a = time.time(); e = [x.float() for x in D[k][0]]; im = cv2.imread(f"{I}/{k}.png"); H, W = im.shape[:2]; L = cv2.resize(im, (W*4, H*4), interpolation=cv2.INTER_CUBIC).astype(np.float32); y = .8*besar(im)+.2*L
    with torch.inference_mode():
        for n, (cx, cy, w, s, *lain) in enumerate(POTONG.get(k, [(.5, .5, .62, .42)])):
            cw = int(w*W*4)//16*16; ch = cw if H > W else cw*9//16; ZK = (576, 576) if H > W else (768, 432); x0 = int(np.clip(cx*W*4-cw/2, 0, W*4-cw)); y0 = int(np.clip(cy*H*4-ch/2, 0, H*4-ch)); c = cv2.resize(y[y0:y0+ch, x0:x0+cw]*.5+L[y0:y0+ch, x0:x0+cw]*.5, ZK, interpolation=cv2.INTER_AREA); z = halus(c, [x.float() for x in D[lain[0]][0]] if lain else e, s, 50+n)
            z += cv2.GaussianBlur(c, (0, 0), 40)-cv2.GaussianBlur(z, (0, 0), 40); z = cv2.resize(.55*besar(np.clip(z, 0, 255).astype(np.uint8))+.45*cv2.resize(z, None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC), (cw, ch), interpolation=cv2.INTER_AREA)
            b = int(ch*.09); m = np.ones((ch, cw), np.float32); r = np.arange(b)/b
            if x0 > 0: m[:, :b] *= r
            if x0+cw < W*4: m[:, -b:] *= r[::-1]
            if y0 > 0: m[:b] *= r[:, None]
            if y0+ch < H*4: m[-b:] *= r[::-1, None]
            m = (m*m*(3-2*m))[..., None]; y[y0:y0+ch, x0:x0+cw] = y[y0:y0+ch, x0:x0+cw]*(1-m)+z*m
    cv2.imwrite(f, y.clip(0, 255).astype(np.uint8)); print(k, round(time.time()-a), "s", flush=True)
