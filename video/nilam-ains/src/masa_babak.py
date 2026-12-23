"""Kira tempoh setiap babak daripada panjang suara, supaya jumlah video = SASARAN saat. Tulis timeline.json."""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
VO = os.path.join(HERE, '..', 'suara')
TARGET = float(sys.argv[1]) if len(sys.argv) > 1 else 120.0
LEAD = 0.6        # suara bermula 0.6 s selepas babak bermula
PAD = 1.5         # ruang selepas suara habis

from suara import dur

MIN = dict(intro=7.0, over=6.0, outro=5.0, **{f's{i}': 7.5 for i in range(1, 10)})
d = {}
for k in ['intro', 'over'] + [f's{i}' for i in range(1, 10)] + ['outro']:
    d[k] = max(MIN[k], LEAD + (0.2 if k == 'intro' else 0) + dur(k) + PAD)
# babak "Ingat!": setiap peringatan masuk selepas yang sebelumnya habis dibaca
tips, voice_at = [], {'ingat0': 0.5}
t = 0.5 + dur('ingat0') + 0.5
for i in range(1, 5):
    voice_at[f'ingat{i}'] = t
    tips.append(round(t - 0.25, 3))
    t += dur(f'ingat{i}') + 0.55
d['ingat'] = t + 1.0
# skala supaya jumlah tepat sasaran (hanya regangkan babak langkah)
fixed = sum(v for k, v in d.items() if not k.startswith('s'))
steps = sum(v for k, v in d.items() if k.startswith('s'))
k_scale = (TARGET - fixed) / steps
for k in d:
    if k.startswith('s'): d[k] = round(d[k] * k_scale, 3)
d = {k: round(v, 3) for k, v in d.items()}
json.dump(dict(dur=d, tips=tips, lead=LEAD, ingat_voice=voice_at), open(os.path.join(HERE, 'timeline.json'), 'w'), indent=1)
print(json.dumps(d), 'jumlah', round(sum(d.values()), 2), 'skala langkah', round(k_scale, 3))
