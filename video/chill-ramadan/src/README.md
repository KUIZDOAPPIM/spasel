# Kod sumber Chill Ramadan

Semua visual dan bunyi dijana dengan kod (tiada aset luar selain fon OFL).

```bash
pip install numpy scipy pillow      # Pillow perlu sokongan raqm untuk teks Arab
./ambil-fon.sh
python3 audio.py                    # -> lofi.wav, alam.wav
python3 render.py preview 4,26,44   # gambar pratonton prev_*.png
python3 render.py full senyap.mp4   # video tanpa bunyi (kira-kira 5 minit, 4 teras)
ffmpeg -i senyap.mp4 -i lofi.wav -c:v copy -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -shortest ep.mp4
```

- `scene.py`: lapisan pemandangan (langit, bintang, bulan, awan, masjid, rumah kampung, kelapa, kelip-kelip).
- `text.py`: blok teks setiap babak dan jadual masa (`SCHEDULE`). Untuk episod baru, ubah fail ini.
- `render.py`: gabung semua lapisan setiap bingkai dan hantar ke ffmpeg.
- `audio.py`: muzik lofi 80 BPM (Fmaj9, Em7, Dm9, Cmaj9) dan bunyi alam malam.
