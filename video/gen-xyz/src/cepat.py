"""Pecutan CPU tanpa bf16 perkakasan: lapisan linear besar -> int8 (berat per saluran, pengaktifan berskala setiap token); selebihnya fp32."""
import gc, ctypes, torch
import torch.nn.functional as F
torch.backends.quantized.engine = "x86"; LIBC = ctypes.CDLL("libc.so.6")
class QLinear(torch.nn.Module):
    def __init__(s, l):
        super().__init__(); w = l.weight.data.float(); k = w.abs().amax(1).clamp_min(1e-8)/127
        q = torch.quantize_per_channel(w, k.double(), torch.zeros(len(k), dtype=torch.long), 0, torch.qint8)
        s.p = torch.ops.quantized.linear_prepack(q, None); s.b = None if l.bias is None else l.bias.data.float(); s.in_features, s.out_features = l.in_features, l.out_features
    def forward(s, x):
        d = x.dtype; x = x.float(); k = x.abs().amax(-1, keepdim=True).clamp_min(1e-8)
        y = torch.ops.quantized.linear_dynamic(x/k, s.p, False)*k
        return (y if s.b is None else y+s.b).to(d)
class CLinear(torch.nn.Module):          # berat kekal bf16 dalam RAM, dikira sebagai fp32 (tepat, untuk pengekod teks)
    def __init__(s, l): super().__init__(); s.weight, s.bias = l.weight, l.bias; s.in_features, s.out_features = l.in_features, l.out_features
    def forward(s, x): return F.linear(x.float(), s.weight.float(), None if s.bias is None else s.bias.float())
def tukar(m, Q=QLinear, min_=2_000_000, kecuali=()):
    n = 0
    for nama, a in [(k, a) for k, a in m.named_modules() if type(a) is not torch.nn.Linear]:
        for k in [k for k, c in a.named_children() if type(c) is torch.nn.Linear and c.weight.numel() >= min_ and not any(z in f"{nama}.{k}" for z in kecuali)]:
            c = getattr(a, k); setattr(a, k, Q(c)); n += 1
            if Q is QLinear: c.weight = None; c.bias = None                       # lepaskan RAM serta-merta
            del c
            if n % 30 == 0: gc.collect(); LIBC.malloc_trim(0)
    gc.collect(); LIBC.malloc_trim(0)
    for a in m.modules():
        if isinstance(a, (QLinear, CLinear)): continue
        for k, p in list(a._parameters.items()):
            if p is not None and p.is_floating_point(): a._parameters[k] = torch.nn.Parameter(p.data.float(), requires_grad=False)
        for k, b in list(a._buffers.items()):
            if b is not None and b.is_floating_point(): a._buffers[k] = b.float()
    gc.collect(); return n
