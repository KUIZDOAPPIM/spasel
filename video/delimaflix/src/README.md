# Kod sumber video promosi DELIMaFLiX

Video dibina dengan [HyperFrames](https://hyperframes.heygen.com) (HTML + GSAP dirender ke MP4). Muzik latar dan kesan bunyi dijana dengan Python, dan suara latar dijana dengan suara neural Bahasa Melayu (edge-tts).

```bash
pip install numpy scipy edge-tts
python3 jana_suara.py ms-MY-YasminNeural +5%     # -> ../suara/vo_*.mp3
python3 bina.py ../projek                        # -> ../projek/index.html + jadual.json (masa ikut panjang suara)
python3 audio.py ../projek/assets/campuran.wav   # muzik + kesan bunyi + suara
python3 sarikata.py                              # -> ../delimaflix-promo.srt
# salin ke ../projek/assets: gsap.min.js (npm i gsap), fonts/Poppins-*.ttf, grain.png
cd ../projek && npx hyperframes@0.10.65 lint && npx hyperframes@0.10.65 render -o delimaflix.mp4 -w 4
```

- Teks suara: `LINES` dalam `jana_suara.py` (ejaan sebutan, contoh "Delima Fliks").
- Teks di skrin dan animasi setiap babak: `H[...]` dan bahagian GSAP dalam `bina.py`.
- Sari kata: `SUB` dalam `sarikata.py`.
