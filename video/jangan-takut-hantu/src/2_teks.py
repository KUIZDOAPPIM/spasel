"""Kodkan prom sekali sahaja (penyulit teks 8GB dimuat, kemudian dilepaskan)."""
import sys, os, torch
from diffusers import ZImagePipeline
from prom import P
M, O = sys.argv[1:3]
p = ZImagePipeline.from_pretrained(M, transformer=None, vae=None, torch_dtype=torch.bfloat16)
d = torch.load(O) if os.path.exists(O) else {}
with torch.inference_mode():
    for k, (t, s) in P.items():
        if k in d and d[k][1] == t: continue
        e = p.encode_prompt(prompt=t, do_classifier_free_guidance=False, device="cpu")[0]
        d[k] = (e, t, s); print(k, e[0].shape, flush=True)
torch.save(d, O)
