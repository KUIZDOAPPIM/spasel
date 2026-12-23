"""Jana suara latar Bahasa Melayu (suara neural Microsoft, melalui pakej edge-tts).
Guna: python3 jana_suara.py [suara] [kadar]   contoh: python3 jana_suara.py ms-MY-OsmanNeural +5%
Hasil: ../suara/vo_<kunci>.mp3"""
import subprocess, os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'suara')
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'ms-MY-YasminNeural'
RATE = sys.argv[2] if len(sys.argv) > 2 else '+5%'

# Ejaan disesuaikan untuk sebutan (contoh: "Delima", URL dieja satu demi satu).
LINES = [
    ('intro', 'Assalamualaikum dan salam sejahtera. Jom belajar cara mudah merekod bahan bacaan NILAM dalam AINS.'),
    ('over', 'Hanya sembilan langkah. Pastikan anda ada akaun Delima murid, dan sambungan internet.'),
    ('s1', 'Langkah satu. Buka pelayar web, dan taip, ains, titik, moe, titik, gov, titik, my.'),
    ('s2', 'Langkah dua. Di halaman utama, klik butang, Log Masuk dengan akaun Delima.'),
    ('s3', 'Langkah tiga. Masukkan ID Delima dan kata laluan murid, kemudian klik Log Masuk.'),
    ('s4', 'Langkah empat. Klik menu Bahan Bacaan.'),
    ('s5', 'Langkah lima. Senarai bahan bacaan dipaparkan. Klik bahan yang anda gemari.'),
    ('s6', 'Langkah enam. Klik Baca Bahan, dan baca secara dalam talian sehingga habis.'),
    ('s7', 'Langkah tujuh. Selepas membaca, klik butang kuning, Tambah Rekod Bacaan.'),
    ('s8', 'Langkah lapan. Lengkapkan borang hingga peringkat Penilaian dan Rumusan. Beri bintang, kemudian tulis rumusan, atau tekan butang mikrofon dan sebut rumusan anda.'),
    ('s9', 'Langkah sembilan. Hantar rekod. Apabila mesej, Rekod Bacaan Berjaya Dihantar, keluar, klik Selesai.'),
    ('ingat0', 'Ingat!'),
    ('ingat1', 'Guna akaun Delima murid.'),
    ('ingat2', 'Pilih bahan yang sesuai.'),
    ('ingat3', 'Isi maklumat dengan tepat.'),
    ('ingat4', 'Dan guna mikrofon, atau taip rumusan.'),
    ('outro', 'Selamat membaca! Setiap bacaan, satu langkah ke hadapan.'),
]

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    for k, txt in LINES:
        mp3 = os.path.join(OUT, f'vo_{k}.mp3')
        cmd = ['edge-tts', '--voice', VOICE, f'--rate={RATE}', '--text', txt, '--write-media', mp3] + (['--proxy', proxy] if proxy else [])
        for a in range(6):
            r = subprocess.run(cmd, capture_output=True)
            if r.returncode == 0 and os.path.getsize(mp3) > 1000: break
            time.sleep(3 * (a + 1))
        else:
            sys.exit(f'Gagal menjana {k}')
        print('ok', k)
