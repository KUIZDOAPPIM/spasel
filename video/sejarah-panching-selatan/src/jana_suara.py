"""Jana suara latar Bahasa Melayu (pakej edge-tts). Hasil: ../suara/vo_<kunci>.mp3 dan tempoh.json
Guna: python3 jana_suara.py [suara] [kadar]"""
import subprocess, os, sys, time, json
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'suara')
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'ms-MY-OsmanNeural'
RATE = sys.argv[2] if len(sys.argv) > 2 else '+0%'
# (kunci, teks untuk sebutan, teks sari kata)
LINES = [
 ('01', 'Kuantan, Pahang. Dari Menara Kuantan satu lapan lapan, kita terbang menjejaki kisah sebuah sekolah.', 'Kuantan, Pahang. Dari Menara Kuantan 188, kita terbang menjejaki kisah sebuah sekolah.'),
 ('02', 'Meninggalkan bandar, kira-kira dua puluh lima kilometer, menuju ke Panching.', 'Meninggalkan bandar, kira-kira 25 kilometer, menuju ke Panching.'),
 ('03', 'Air Terjun Sungai Pandan. Air terjun bertingkat, di tengah kehijauan hutan hujan.', 'Air Terjun Sungai Pandan. Air terjun bertingkat di tengah kehijauan hutan hujan.'),
 ('04', 'Dan di sebalik bukit, di celah ladang sawit, inilah S K, L K T P, Sungai Panching Selatan.', 'Dan di sebalik bukit, di celah ladang sawit, inilah SK (LKTP) Sungai Panching Selatan.'),
 ('05', 'Mari kita putar masa ke belakang. Suatu ketika dahulu, kawasan ini diliputi hutan.', 'Mari kita putar masa ke belakang. Suatu ketika dahulu, kawasan ini diliputi hutan.'),
 ('06', 'L K T P ialah Lembaga Kemajuan Tanah Persekutuan, atau Felda. Ia ditubuhkan pada tahun seribu sembilan ratus lima puluh enam, untuk membangunkan luar bandar.', 'LKTP ialah Lembaga Kemajuan Tanah Persekutuan, atau FELDA. Ia ditubuhkan pada tahun 1956 untuk membangunkan luar bandar.'),
 ('07', 'Sekitar tahun seribu sembilan ratus enam puluh sembilan, Gugusan Felda Panching dibuka. Peneroka datang, rumah didirikan, dan ladang diusahakan.', 'Sekitar tahun 1969, Gugusan FELDA Panching dibuka. Peneroka datang, rumah didirikan, dan ladang diusahakan.'),
 ('08', 'Anak-anak peneroka memerlukan sekolah. Maka, berdirilah Sekolah Kebangsaan Panching Selatan.', 'Anak-anak peneroka memerlukan sekolah. Maka, berdirilah SK Panching Selatan.'),
 ('09', 'Pada Januari, seribu sembilan ratus tujuh puluh lima, sekolah ini menjadi tempat menumpang murid pertama S M K Seri Panching, sementara bangunan sekolah menengah itu disiapkan.', 'Pada Januari 1975, sekolah ini menjadi tempat menumpang murid pertama SMK Seri Panching, sementara bangunan sekolah menengah itu disiapkan.'),
 ('10', 'Tahun demi tahun, sekolah terus membangun. Bangunan bertambah, kemudahan dinaik taraf.', 'Tahun demi tahun, sekolah terus membangun. Bangunan bertambah, kemudahan dinaik taraf.'),
 ('11', 'Pada November, dua ribu dua puluh tiga, padang sekolah meriah dengan Kejohanan Sukan Tahunan, kali ke tiga puluh tiga.', 'Pada November 2023, padang sekolah meriah dengan Kejohanan Sukan Tahunan kali ke-33.'),
 ('12', 'Hari ini, S K, L K T P, Sungai Panching Selatan terus mendidik, generasi demi generasi.', 'Hari ini, SK (LKTP) Sungai Panching Selatan terus mendidik, generasi demi generasi.'),
 ('13', 'Mengembang ilmu, memantapkan organisasi.', 'Mengembang Ilmu, Memantapkan Organisasi.'),
]
if __name__ == '__main__':
    import suara
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    for k, txt, _ in LINES:
        mp3 = os.path.join(OUT, f'vo_{k}.mp3')
        cmd = [sys.executable, '-m', 'edge_tts', '--voice', VOICE, f'--rate={RATE}', '--text', txt, '--write-media', mp3] + (['--proxy', proxy] if proxy else [])
        for a in range(5):
            r = subprocess.run(cmd, capture_output=True, text=True)
            if r.returncode == 0 and os.path.getsize(mp3) > 1000: break
            time.sleep(2 * (a + 1))
        else: sys.exit(f'Gagal menjana {k}: {r.stderr[-300:]}')
    d = {k: round(suara.dur(k), 2) for k, _, _ in LINES}
    json.dump(d, open(os.path.join(HERE, 'tempoh.json'), 'w'), indent=1); print(d, sum(d.values()))
