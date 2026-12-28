"""python 2_teks.py MODEL KELUAR.pt : kod semua prom dengan pengekod teks (sekali sahaja, supaya RAM lega semasa menjana)"""
import sys, time, torch
from diffusers import ZImagePipeline
from prom import P
from cepat import tukar, CLinear
M, O = sys.argv[1:]; p = ZImagePipeline.from_pretrained(M, transformer=None, vae=None, torch_dtype=torch.bfloat16); D = {}
print(tukar(p.text_encoder, CLinear, 1_000_000), 'lapisan', flush=True)
a = time.time()
with torch.inference_mode():
    for k, (t, s) in P.items(): D[k] = ([e.clone() for e in p.encode_prompt(t, do_classifier_free_guidance=False)[0]], t, s); print(k, round(time.time()-a), end=" ", flush=True); a = time.time()
torch.save(D, O)
