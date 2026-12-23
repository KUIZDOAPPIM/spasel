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

## Versi bersuara

```bash
pip install edge-tts
python3 jana_suara.py ms-MY-YasminNeural +5%   # -> ../suara/vo_*.mp3 (atau ms-MY-OsmanNeural untuk suara lelaki)
python3 masa_babak.py 120                      # tempoh babak ikut panjang suara -> timeline.json
python3 campur_suara.py                        # -> campuran.wav + ../nilam-ains-2-minit-suara.srt
python3 nilam.py full senyap.mp4
ffmpeg -i senyap.mp4 -i campuran.wav -c:v libx264 -crf 22 -c:a aac -af loudnorm=I=-16:TP=-1.5 -shortest ../nilam-ains-2-minit-suara.mp4
```

Teks yang dibaca ada dalam `LINES` (`jana_suara.py`); ejaan di situ disesuaikan untuk sebutan. Sari kata guna ejaan biasa dalam `SUB` (`campur_suara.py`).

python3 thumbnail.py    # -> ../thumbnail.jpg (1280x720) dan ../thumbnail-1920x1080.png
