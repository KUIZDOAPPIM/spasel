"""python 2_teks.py MODEL KELUAR.pt [id ...] : kod semua prom (atau id yang diubah sahaja) dengan pengekod teks (sekali sahaja, supaya RAM lega semasa menjana)"""
import sys, os, time, torch
from diffusers import ZImagePipeline
from prom import P
from cepat import tukar, CLinear
M, O, *ids = sys.argv[1:]; D = torch.load(O) if ids and os.path.exists(O) else {}; p = ZImagePipeline.from_pretrained(M, transformer=None, vae=None, torch_dtype=torch.bfloat16)
print(tukar(p.text_encoder, CLinear, 1_000_000), 'lapisan', flush=True)
a = time.time()
with torch.inference_mode():
    for k, (t, s) in ((k, P[k]) for k in ids or P): D[k] = ([e.clone() for e in p.encode_prompt(t, do_classifier_free_guidance=False)[0]], t, s); print(k, round(time.time()-a), end=" ", flush=True); a = time.time()
torch.save(D, O)
