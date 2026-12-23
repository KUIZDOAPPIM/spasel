"""Tulis ../delimaflix-promo.srt daripada jadual.json (ejaan biasa, bukan ejaan sebutan)."""
import json, os
import suara
HERE = os.path.dirname(os.path.abspath(__file__))
J = json.load(open(os.path.join(HERE, 'jadual.json')))
SUB = {
    'hook': 'Belajar macam tengok drama kegemaran? Kenalkan, DELIMaFLiX!',
    'apa': 'Platform pembelajaran digital terbaharu daripada Kementerian Pendidikan Malaysia, di bawah DELIMa.',
    'hab': 'Ia sebuah hab repositori pintar yang menghimpun pelbagai bahan pembelajaran digital dalam satu tempat.',
    'k0': 'Ada video DidikTV,', 'k1': 'video interaktif,', 'k2': 'permainan digital,', 'k3': 'podcast,',
    'k4': 'komik digital,', 'k5': 'dan buku teks digital.',
    'tahap': 'Kandungannya berasaskan kurikulum, termasuk untuk prasekolah, pendidikan khas dan TVET.',
    'playlist': 'Guru boleh cipta playlist ikut kelas atau topik, dan kongsi terus kepada murid.',
    'f0': 'Percuma.', 'f1': 'Tiada iklan.', 'f2': 'Kandungan disahkan KPM.', 'f3': 'Dan hanya satu log masuk, dengan DELIMa ID.',
    'mana': 'Strim, main dan ulangkaji. Di mana-mana sahaja, pada bila-bila masa.',
    'cara': 'Cara mula? Layari delimaflix.moe.gov.my dan log masuk dengan DELIMa ID anda.',
    'akaun': 'Tiada akaun? Hubungi guru atau pentadbir ICT sekolah.',
    'tutup': 'DELIMaFLiX. Ajar dan belajar, di mana-mana saja!',
}
def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'
items = sorted(J['vo'].items(), key=lambda kv: kv[1])
# gabung senarai kandungan & fitur supaya sari kata tidak berkelip
groups, cur = [], None
for k, t in items:
    g = k[0] if k[0] in 'kf' and k[1:].isdigit() else k
    if cur and cur[0] == g: cur[2].append(k)
    else: cur = [g, t, [k]]; groups.append(cur)
out = []
for i, (g, t0, ks) in enumerate(groups):
    t1 = J['vo'][ks[-1]] + suara.dur(ks[-1]) + 0.3
    if i + 1 < len(groups): t1 = min(t1, groups[i + 1][1] - 0.05)
    out.append(f'{i + 1}\n{ts(t0)} --> {ts(t1)}\n' + ' '.join(SUB[k] for k in ks) + '\n')
open(os.path.join(HERE, '..', 'delimaflix-promo.srt'), 'w').write('\n'.join(out))
print(len(out), 'sari kata')
