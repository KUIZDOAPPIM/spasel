"""Jana suara latar video promosi DELIMaFLiX (suara neural Bahasa Melayu melalui edge-tts).
Guna: python3 jana_suara.py [suara] [kadar] -> ../suara/vo_<kunci>.mp3"""
import subprocess, os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'suara')
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'ms-MY-YasminNeural'
RATE = sys.argv[2] if len(sys.argv) > 2 else '+5%'

# Ejaan disesuaikan untuk sebutan: "Delima Fliks", "Didik T V", "tivet".
LINES = [
    ('hook', 'Belajar, macam tengok drama kegemaran? Kenalkan, Delima Fliks!'),
    ('apa', 'Platform pembelajaran digital terbaharu daripada Kementerian Pendidikan Malaysia, di bawah Delima.'),
    ('hab', 'Ia sebuah hab repositori pintar, yang menghimpun pelbagai bahan pembelajaran digital, dalam satu tempat.'),
    ('k0', 'Ada video Didik T V,'),
    ('k1', 'video interaktif,'),
    ('k2', 'permainan digital,'),
    ('k3', 'podcast,'),
    ('k4', 'komik digital,'),
    ('k5', 'dan buku teks digital.'),
    ('tahap', 'Kandungannya berasaskan kurikulum, termasuk untuk prasekolah, pendidikan khas, dan tivet.'),
    ('playlist', 'Guru boleh cipta playlist, ikut kelas atau topik, dan kongsi terus kepada murid.'),
    ('f0', 'Percuma.'),
    ('f1', 'Tiada iklan.'),
    ('f2', 'Kandungan disahkan K P M.'),
    ('f3', 'Dan hanya satu log masuk, dengan Delima I D.'),
    ('mana', 'Strim, main, dan ulangkaji. Di mana-mana sahaja, pada bila-bila masa.'),
    ('cara', 'Cara mula? Layari, delima fliks, titik moe, titik gov, titik my, dan log masuk dengan Delima I D anda.'),
    ('akaun', 'Tiada akaun? Hubungi guru, atau pentadbir I C T sekolah.'),
    ('tutup', 'Delima Fliks. Ajar dan belajar, di mana-mana saja!'),
]

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    only = set(sys.argv[3].split(',')) if len(sys.argv) > 3 else None
    for k, txt in LINES:
        if only and k not in only: continue
        mp3 = os.path.join(OUT, f'vo_{k}.mp3')
        cmd = ['edge-tts', '--voice', VOICE, f'--rate={RATE}', '--text', txt, '--write-media', mp3] + (['--proxy', proxy] if proxy else [])
        for a in range(8):
            r = subprocess.run(cmd, capture_output=True)
            if r.returncode == 0 and os.path.getsize(mp3) > 1000: break
            time.sleep(3 * (a + 1))
        else:
            sys.exit(f'Gagal menjana {k}')
        print('ok', k, flush=True)
