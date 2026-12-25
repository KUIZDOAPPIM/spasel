"""Prom imej (Z-Image Turbo). Pemerihalan rumah & watak dikongsi supaya konsisten."""
RUMAH = ("an old traditional Malay kampung house in rural Malaysia, single storey raised on short timber stilts, weathered dark brown wooden plank walls, "
         "steep rusty corrugated zinc gable roof, wooden front staircase, small verandah, two wooden shuttered windows, tall coconut palms around it")
DALAM = "inside an old traditional Malay wooden kampung house, weathered dark brown timber plank walls and wooden plank floor"
AIMAN = "a young Malay man in his mid twenties, tan skin, short black hair, slim face, wearing a plain white long-sleeved baju Melayu shirt and a dark green checkered kain pelikat sarong"
GAYA = (" Photorealistic film still from a high-budget Southeast Asian horror movie, shot on Arri Alexa with 35mm anamorphic lens, volumetric fog, realistic shadows, "
        "deep contrast, teal moonlight with warm amber practical light, underexposed, fine film grain. No text, no watermark.")
CERAH = (" Photorealistic cinematic film still, shot on Arri Alexa with 35mm lens, soft volumetric light, warm golden tones, peaceful and serene mood, fine film grain. No text, no watermark.")
P = {
 "s01": (f"Wide establishing shot at midnight of {RUMAH}. Thick low white fog drifting over the wet grass, pale full moon behind thin clouds, one window glowing with dim flickering amber oil-lamp light, a narrow dirt path leading to the staircase."+GAYA, 11),
 "s02": ("Close exterior shot at night of one open wooden window on the weathered dark plank wall of an old traditional Malay kampung house, wooden shutters open to both sides, thin torn lace curtain tied to the sides, through the window we look into a dim empty wooden room with an old plank back wall faintly lit by a dim amber oil lamp, very dark interior, moonlit wall outside, wisps of fog, centered symmetrical composition, no sky visible."+GAYA, 12),
 "s03": (f"Low angle dramatic shot at midnight looking up at {RUMAH}. Silhouetted against a huge pale moon and dark storm clouds, dense fog, all windows black, large empty dark sky above the roof."+GAYA, 13),
 "s04": (f"Medium shot, {AIMAN}, sitting up awake on a thin floor mattress in a dark bedroom, {DALAM}, looking nervously towards a half open door on the right that leads to blackness, blue moonlight stripes through window slats on his face, a small oil lamp on the floor."+GAYA, 14),
 "s05": (f"Long narrow dark corridor {DALAM}, one point perspective, centered, closed old wooden doors on both sides, a single dim old light bulb hanging from the ceiling midway, the far end of the corridor fading to total blackness, mist along the floor, empty, nobody."+GAYA, 15),
 "s06": (f"Extreme low angle close-up at floor level along an old wooden plank corridor floor at night, {DALAM}, pale grey dirty bare feet and the ragged hem of a long tattered white burial-like gown standing far down the corridor, wet footprints on the planks leading to the camera, shallow depth of field, cold moonlight from behind, mist."+GAYA, 16),
 "s07": (f"Extreme close-up of the frightened face of {AIMAN}, wide eyes staring slightly past the camera, sweat on his forehead, half of the face in deep shadow, completely dark corridor out of focus behind him with a faint blurry tall black silhouette standing far behind his shoulder."+GAYA, 17),
 "s08": ("Terrifying close-up portrait of a female ghost from Malay folklore lunging toward the camera out of total blackness, deathly pale grey cracked skin, long wet tangled black hair covering part of the face, sunken black eyes, mouth wide open in a scream, harsh cold flash light from below, black background, centered, no gore, no blood."+GAYA, 18),
 "s09": (f"A closed old Quran with a plain dark green ornamented cover, no writing, resting on a carved wooden rehal book stand on a woven mengkuang mat, beside a glowing brass oil lamp, {DALAM}, night, warm amber light pushing back the darkness, close-up, shallow depth of field."+GAYA, 19),
 "s10": (f"An open wooden window at night seen from {DALAM}, long white lace curtains blowing strongly inwards in the wind, moonlit coconut palms outside, empty room, nobody, blue moonlight on the floor."+GAYA, 20),
 "s11": (f"A small ordinary tabby kampung cat walking on the wooden plank floor of a corridor {DALAM}, looking at the camera, eyes reflecting light, casting a very long large shadow on the wall, warm light from an oil lamp, nobody else."+GAYA, 21),
 "s12": (f"Medium shot of {AIMAN}, standing in a wooden corridor holding up a glowing brass oil lamp, calm thoughtful relieved expression, warm amber light on his face, the empty corridor behind him clearly lit and empty, {DALAM}."+GAYA, 22),
 "s13": (f"{AIMAN}, also wearing a white knitted kopiah skullcap, sitting cross-legged on a prayer mat, seen from the side in profile, reading from an open book on a carved wooden rehal stand, pages facing away from camera, {DALAM}, night, warm golden lamp light surrounding him, gentle light haze."+CERAH, 23),
 "s14": (f"Close-up of two hands of a Malay man raised together with open palms in Muslim dua supplication, white baju Melayu sleeves, warm golden light glowing on the palms, dark wooden room softly out of focus behind, floating dust particles in the light."+CERAH, 24),
 "s15": (f"Medium close-up from the front of {AIMAN}, also wearing a white knitted kopiah skullcap, eyes closed in peaceful prayer, hands raised with open palms in front of his chest, warm golden light on his face, dark wooden room behind him, {DALAM}, night."+CERAH, 25),
 "s16": (f"Close-up of a man's hand resting on his knee holding a simple string of dark wooden tasbih prayer beads, white baju Melayu sleeve, dark green checkered sarong, warm golden lamp light, shallow depth of field, {DALAM}, night."+CERAH, 26),
 "s17": (f"Wide shot at night of {RUMAH}. Every window glowing with steady warm golden light, clear sky full of stars, fog retreating low on the grass, calm and safe."+CERAH, 11),
 "s18": (f"Early morning sunlight streaming through an open wooden window into an empty room {DALAM}, strong visible golden sun rays through light haze, white lace curtains, a folded prayer mat and a wooden rehal stand on the floor."+CERAH, 28),
 "s19": (f"{AIMAN}, also wearing a white knitted kopiah skullcap, seen from behind standing on the wooden verandah of a Malay kampung house, looking at a golden sunrise over misty green paddy fields and coconut palms, a small village mosque dome and minaret on the horizon."+CERAH, 29),
 "s20": (f"Wide establishing shot at sunrise of {RUMAH}. Golden morning sun just above the horizon behind it, soft low mist over the green grass, a narrow dirt path leading to the staircase, windows wide open, clear pastel sky with large empty space above."+CERAH, 11),
}

_H = "standing motionless, long black hair completely covering the face, tattered dirty white gown, featureless, eerie, no blood"
P.update({
 "s21": (f"Medium shot from the front of {AIMAN}, also wearing a white knitted kopiah skullcap, sitting on a prayer mat, looking down reading softly from an open book on a carved wooden rehal stand, back of the book facing the camera, calm face, {DALAM}, night, warm golden lamp light, gentle haze."+CERAH, 31),
 "s02b": ("Close exterior shot at night of one open wooden window on the dark plank wall of an old traditional Malay kampung house. Inside the dark room, directly behind the window, the dark shadowy silhouette of a tall woman "+_H+", facing the camera, barely visible in the gloom."+GAYA, 42),
 "s02c": ("Close exterior shot at night of an open wooden window of an old Malay kampung house. A terrifying pale ghost woman leaning out of the window toward the camera, deathly white face, hollow black eyes, wide open mouth, long wet black hair hanging down, pale bony hands gripping the window sill, harsh cold light, no blood."+GAYA, 43),
 "s05b": (f"Long narrow dark corridor {DALAM}. Far away at the end of the corridor, a small distant ghostly woman {_H}, facing the camera."+GAYA, 45),
 "s05c": (f"Long narrow dark corridor {DALAM}. In the middle of the corridor under the light bulb, a full body ghostly woman {_H}, facing the camera."+GAYA, 46),
 "s05d": (f"Dark corridor {DALAM}. Very close to the camera, a tall ghostly woman {_H}, filling the frame from the waist up, head tilted to one side, backlit."+GAYA, 47),
 "s05e": (f"Corridor {DALAM}, completely empty, brightly and warmly lit by the light bulb and warm lamps, clean, harmless, homely, every corner visible, cream light, nobody."+CERAH, 48),
})
# id: (asal, kekuatan, topeng elips x0,y0,x1,y1 atau None, langkah)
UBAH = {"s02b": ("s02", 1.0, (.36,.20,.64,.80), 9), "s02c": ("s02", 1.0, (.28,.10,.72,.95), 9),
        "s05b": ("s05", 1.0, (.44,.36,.56,.66), 9), "s05c": ("s05", 1.0, (.38,.22,.62,.86), 9), "s05d": ("s05", 1.0, (.18,-.10,.82,1.3), 9),
        "s05e": ("s05", .80, None, 12), "s17": ("s01", .72, None, 12), "s20": ("s01", .86, None, 12)}
del P["s03"]
