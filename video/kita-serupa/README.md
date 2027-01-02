# Kenali Rakan Kita: Kita Serupa & Di Manakah Rakan Saya?

Animasi 3D 16:9 (1920x1080, 30 fps, kira-kira 3 minit 35 saat) untuk dua aktiviti mengenali rakan.

1. **Kita Serupa**: murid berdiri dalam bulatan, yang serupa bergerak ke tengah, tunjuk aksi (kereta, roti, basikal), kembali, dan ulang. Ada satu pusingan "Giliran kamu" untuk murid di kelas.
2. **Di Manakah Rakan Saya?**: empat soalan kedudukan tempat duduk (hadapan, belakang, sebelah kiri, hadapan meja guru) dengan masa berfikir 3-2-1 sebelum jawapan.

- `kita-serupa-3d.mp4`: video siap
- `kita-serupa-3d.srt`: sari kata
- `skrip_elevenlabs.txt`: skrip ikut watak untuk ElevenLabs

Arahan, tiga contoh soalan Aktiviti 1 dan empat soalan Aktiviti 2 datang daripada halaman modul. Watak 3D, nama Aina, Hana, Danial dan Awang, dialog, susunan tempat duduk, jawapan dan pusingan "Giliran kamu" ialah ciptaan untuk video ini.

## Bina semula

```bash
cd src && npm install three@0.188.0 && pip install edge-tts numpy soundfile
python ../../../aplikasi/pembentukan-karakter/alat/suara.py kerja ./naskhah_serupa.py   # suara + masa
cp kerja/m/serupa.json masa.json && python skrip.py
python bunyi.py kerja/serupa.wav masa.json kerja/campur.wav                              # muzik + kesan bunyi
node rakam.mjs gambar 5,47,139 pratonton                                                 # semak bingkai
node rakam.mjs klip 0 6459 kerja/video.mp4                                               # render
```

`watak.js` model watak dan prop, `latar.js` taman dan kelas, `main.js` gerak, kamera dan paparan.
