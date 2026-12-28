"""python 3_imej.py MODEL PROM.pt KELUARAN [id ...] : draf (9 langkah)"""
import sys, os, time, torch
from diffusers import ZImagePipeline
from cepat import tukar
from prom import SAIZ
M, PT, O, *ids = sys.argv[1:]; os.makedirs(O, exist_ok=True)
D = torch.load(PT); B = torch.bfloat16; p = ZImagePipeline.from_pretrained(M, text_encoder=None, tokenizer=None, torch_dtype=B); p.set_progress_bar_config(disable=True); p.vae.float().to(memory_format=torch.channels_last)
RSS = lambda: '%.1fGB' % (int(open('/proc/self/statm').read().split()[1])*4096/1e9)
print(tukar(p.transformer), 'lapisan int8', RSS(), flush=True)
for k in ids or D:
    f = f"{O}/{k}.png"
    if os.path.exists(f): continue
    e, t, s = D[k]; W, H = SAIZ(k); a = time.time()
    with torch.inference_mode():
        z = p(prompt=None, prompt_embeds=[x.float() for x in e], width=W, height=H, num_inference_steps=9, guidance_scale=0.0, generator=torch.Generator().manual_seed(s), output_type="latent", callback_on_step_end=lambda *q: (print(q[1], round(time.time()-a), RSS(), end=" ", flush=True), {})[1]).images
        b = time.time(); im = p.image_processor.postprocess(p.vae.decode((z.float()/p.vae.config.scaling_factor+p.vae.config.shift_factor)).sample)[0]
    im.save(f); print(k, round(b-a), "+", round(time.time()-b), "s", flush=True)
