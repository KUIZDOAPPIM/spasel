# Kod sumber video NILAM dalam AINS

Video dijana daripada `../infografik.jpg`: setiap langkah dipotong, dizum ke butang yang perlu diklik, dan diberi teks penerangan.

```bash
pip install numpy scipy pillow
./ambil-fon.sh
python3 nilam.py preview 5,20,90       # gambar pratonton p_*.png
python3 audio_nilam.py                  # -> muzik.wav (muzik asli + kesan bunyi)
python3 nilam.py full senyap.mp4        # kira-kira 3 minit pada 4 teras
ffmpeg -i senyap.mp4 -i muzik.wav -c:v libx264 -crf 22 -c:a aac -af loudnorm=I=-16:TP=-1.5 -shortest video.mp4
```

Teks setiap langkah ada dalam senarai `STEPS` dalam `nilam.py` (tajuk, penerangan, cip, koordinat potongan dan sasaran klik).
