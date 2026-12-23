"""Campur suara latar + muzik (direndahkan semasa suara) + kesan bunyi. Hasil: campuran.wav dan ../nilam-ains-2-minit-suara.srt"""
import os, sys, wave
import numpy as np
from scipy.ndimage import maximum_filter1d, uniform_filter1d
import audio_nilam as A
import nilam as V
import suara
SR = A.SR; N = A.N
HERE = os.path.dirname(os.path.abspath(__file__))
TL = V.TL

# teks sari kata (ejaan biasa, bukan ejaan sebutan)
SUB = {
    'intro': 'Assalamualaikum dan salam sejahtera. Jom belajar cara mudah merekod bahan bacaan NILAM dalam AINS.',
    'over': 'Hanya sembilan langkah. Pastikan anda ada akaun DELIMa murid dan sambungan internet.',
    's1': 'Langkah 1. Buka pelayar web dan taip ains.moe.gov.my',
    's2': 'Langkah 2. Di halaman utama, klik butang Log Masuk dengan akaun DELIMa.',
    's3': 'Langkah 3. Masukkan ID DELIMa dan kata laluan murid, kemudian klik Log Masuk.',
    's4': 'Langkah 4. Klik menu Bahan Bacaan.',
    's5': 'Langkah 5. Senarai bahan bacaan dipaparkan. Klik bahan yang anda gemari.',
    's6': 'Langkah 6. Klik Baca Bahan dan baca secara dalam talian sehingga habis.',
    's7': 'Langkah 7. Selepas membaca, klik butang kuning Tambah Rekod Bacaan.',
    's8': 'Langkah 8. Lengkapkan borang hingga peringkat Penilaian dan Rumusan. Beri bintang, kemudian tulis rumusan, atau tekan butang mikrofon dan sebut rumusan anda.',
    's9': 'Langkah 9. Hantar rekod. Apabila mesej "Rekod Bacaan Berjaya Dihantar!" keluar, klik Selesai.',
    'ingat0': 'Ingat!', 'ingat1': 'Guna akaun DELIMa murid.', 'ingat2': 'Pilih bahan yang sesuai.',
    'ingat3': 'Isi maklumat dengan tepat.', 'ingat4': 'Dan guna mikrofon, atau taip rumusan.',
    'outro': 'Selamat membaca! Setiap bacaan, satu langkah ke hadapan.',
}

def placements():
    p = [('intro', V.T_INTRO[0] + TL['lead'] + 0.2), ('over', V.T_OVER[0] + TL['lead'])]
    p += [(f's{i + 1}', s['t0'] + TL['lead']) for i, s in enumerate(V.STEPS)]
    p += [(k, V.T_INGAT[0] + t) for k, t in TL['ingat_voice'].items()]
    p += [('outro', V.T_OUTRO[0] + TL['lead'])]
    return p

def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'

if __name__ == '__main__':
    vo = np.zeros(N)
    P = placements()
    for k, t in P:
        x = suara.load(k); x = x / (np.abs(x).max() + 1e-9) * 0.9
        A.place(vo, x, t)
    # 'ducking': rendahkan muzik ketika suara berbunyi
    env = np.sqrt(np.maximum(uniform_filter1d(vo ** 2, int(0.03 * SR)), 0))
    act = (env > 0.02).astype(float)
    act = maximum_filter1d(act, int(0.9 * SR), origin=-int(0.25 * SR))   # mula awal sedikit, lepas lambat
    act = uniform_filter1d(act, int(0.25 * SR))
    music = A.music(); t = np.arange(N) / SR
    music *= np.clip(t / 1.0, 0, 1) * np.clip((A.DUR - t) / 2.5, 0, 1)
    music = music / np.abs(music).max()
    sfx = A.sfx(); sfx = sfx / np.abs(sfx).max()
    mix = vo * 1.0 + music * 0.42 * (1 - 0.68 * act) + sfx * 0.30
    mix = mix / np.abs(mix).max() * 0.92
    d = int(0.003 * SR)
    st = np.stack([mix, np.concatenate([np.zeros(d), mix[:-d]]) * 0.6 + mix * 0.4], 1)
    with wave.open('campuran.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
    # sari kata
    out = []
    for i, (k, t0) in enumerate(P):
        t1 = t0 + suara.dur(k) + 0.3
        if i + 1 < len(P): t1 = min(t1, P[i + 1][1] - 0.05)
        out.append(f'{i + 1}\n{ts(t0)} --> {ts(t1)}\n{SUB[k]}\n')
    open(os.path.join(HERE, '..', 'nilam-ains-2-minit-suara.srt'), 'w').write('\n'.join(out))
    print('ok', A.DUR)
