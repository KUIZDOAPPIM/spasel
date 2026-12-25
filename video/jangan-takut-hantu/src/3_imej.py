"""python 3_imej.py MODEL PROM.pt KELUARAN LxT [id ...]"""
import sys, os, time, torch
from diffusers import ZImagePipeline
M, PT, O, Z, *ids = sys.argv[1:]; W, H = map(int, Z.split("x")); os.makedirs(O, exist_ok=True)
D = torch.load(PT); p = ZImagePipeline.from_pretrained(M, text_encoder=None, tokenizer=None, torch_dtype=torch.bfloat16)
p.vae.to(torch.float32); p.set_progress_bar_config(disable=True)
for k in ids or D:
    f = f"{O}/{k}.png"
    if os.path.exists(f): continue
    e, t, s = D[k]; a = time.time()
    with torch.inference_mode():
        z = p(prompt=None, prompt_embeds=e, width=W, height=H, num_inference_steps=9, guidance_scale=0.0,
              generator=torch.Generator().manual_seed(s), output_type="latent").images
        z = z.float()/p.vae.config.scaling_factor + p.vae.config.shift_factor
        im = p.image_processor.postprocess(p.vae.decode(z).sample)[0]
    im.save(f); print(k, round(time.time()-a), "s", flush=True)
