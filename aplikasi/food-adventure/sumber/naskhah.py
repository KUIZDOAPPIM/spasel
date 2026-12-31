"""Script and timing for MY FOOD ADVENTURE! English, Program Transisi Tahun 1, Saya Sihat Saya Selamat, Makanan Pilihanku, textbook page 49:
Activity 1 My Paper Plate Meal and Activity 2 What's in the Basket?"""
N, B1, G1, C, F, S, D = "teacher", "ben", "mia", "chef", "food", "say", "bersama"
SUARA = dict(teacher=("en-GB-SoniaNeural", -14, 4, 1), say=("en-GB-SoniaNeural", -28, 4, 1), ben=("en-GB-RyanNeural", -24, 12, 1.22), mia=("en-GB-MaisieNeural", -12, 0, 1), chef=("en-GB-ThomasNeural", -12, 6, 1.04), food=("en-GB-LibbyNeural", -26, 24, 1.27), bersama=("en-GB-RyanNeural", -24, 12, 1.22))
# five foods on the paper plate: key, word, the chef's line (from the brief)
FV = [("fish", "Fish", "Can you say, fish?"), ("eggs", "Eggs", "Let's say eggs together!"), ("bread", "Bread", "Very good! Bread!"), ("tomatoes", "Tomatoes", "Can you pronounce tomatoes?"), ("oranges", "Oranges", "Wonderful! Oranges!")]
# four words in the basket
WD = [("banana", "Banana", "This is a banana!", "Banana begins with the letter B.", "Can you say banana?"), ("tomato", "Tomato", "This is a tomato!", "Tomato begins with the letter T.", "Let's say tomato together!"),
      ("chocolate", "Chocolate", "This is chocolate!", "Chocolate begins with the letter C.", "Say it with me. Chocolate!"), ("loaf", "Bread", "This is bread!", "Bread begins with the letter B.", "Very good! Bread!")]
LIKE = [("banana", "bananas"), ("apple", "apples"), ("tomato", "tomatoes"), ("loaf", "bread"), ("chocolate", "chocolate")]
DW = [("banana", "Banana"), ("tomato", "Tomato"), ("apple", "Apple"), ("carrot", "Carrot"), ("loaf", "Bread"), ("chocolate", "Chocolate")]
B = [("b1", B1, "Hello, boys and girls! Welcome to our Food Adventure!"), ("b2", G1, "Are you ready to learn about food?"), ("b3", N, "Today, we are going to learn English words about food."), ("b4", N, "Let's have fun together!"), ("b5", N, "My Food Adventure! Let's learn English!"),
     ("c0", N, "Activity one: My Paper Plate Meal!"), ("c1", C, "Hello, little chefs!"), ("c2", C, "Today, we are going to make our own paper plate meal!")]
for k, w, t in FV: B += [(k+"1", S, w+"."), (k+"2", C, t)]
B += [("s1", N, "Step one. Take a paper plate."), ("s2", N, "Step two. Choose your favourite food pictures."), ("s3", N, "Step three. Cut out the food pictures from the brochures."), ("s4", N, "Step four. Paste the food pictures on your paper plate."), ("s5", N, "Step five. Decorate your plate!"), ("s6", N, "Step six. Talk about the food on your plate."), ("s7", B1, "Wow! Our paper plate meal is ready!"),
     ("p1", G1, "Hello! This is my paper plate meal."), ("p2", G1, "I have fish, eggs, bread and tomatoes."), ("p3", G1, "I like oranges!"), ("p4", N, "Now it's your turn. Say it with me!"), ("r1", S, "This is my paper plate meal."), ("r2", S, "I have fish, eggs, bread and tomatoes."), ("r3", S, "I like oranges."),
     ("k0", N, "Activity two: What's in the basket?"), ("k1", N, "Oh! What's inside the basket?"), ("k2", N, "Let's find out!"), ("k3", F, "Surprise! We are the food friends!")]
for k, w, a, b, c in WD: B += [(k+"1", N, a), (k+"2", N, b), (k+"3", N, c)]
B += [("m1", N, "Can you help the food find its correct name?"), ("m2", N, "Let's match the words and pictures!"),
     ("e0", N, "Here are two more food words!"), ("e1", N, "This is an apple!"), ("e2", S, "Apple."), ("e3", N, "This is a carrot!"), ("e4", S, "Carrot."),
     ("d1", N, "Now it's your turn!"), ("d2", N, "Choose your favourite food."), ("d3", N, "Draw the picture."), ("d4", N, "Write the food word."), ("d5", N, "Now, say each word aloud!"), *[("v_"+k, S, w+".") for k, w in DW], ("d6", G1, "Look! My food words are ready!"),
     ("q0", N, "Food Vocabulary Challenge! Are you ready?"),
     ("l0", N, "Let's speak English! Listen, and say it with me."), *[("l_"+k, S, f"I like {q}.") for k, q in LIKE], ("l6", N, "What is your favourite food?"), ("l7", B1, "My favourite food is bread."), ("l8", N, "Now, you say it! My favourite food is..."),
     ("z1", N, "Well done, everyone!"), ("z2", N, "Today, we learned many English words about food."), ("z3", N, "We learned how to name food, match words with pictures, draw food, and talk about our favourite meals."), ("z4", N, "Keep practising your English!"), ("z5", D, "Learn English, have fun!"), ("z6", D, "See you again!")]
PL = [("fish", "fish"), ("eggs", "eggs"), ("bread", "bread"), ("tomatoes", "tomatoes"), ("oranges", "oranges"), ("banana", "bananas"), ("apple", "apples"), ("carrot", "carrots")]
W1 = dict(fish="Fish", eggs="Eggs", bread="Bread", tomatoes="Tomatoes", oranges="Oranges", banana="Banana", tomato="Tomato", chocolate="Chocolate", apple="Apple", carrot="Carrot", orange="Orange")
LEPAS = [*[("w_"+k, S, w+".") for k, w in W1.items()], *[("h_"+k, S, f"I have {q}.") for k, q in PL], *[("fv_"+k, S, f"My favourite food is {q}.") for k, q in [*PL, ("chocolate", "chocolate")]],
    ("pl_0", N, "Make your paper plate meal! Choose three, four or five food pictures."), ("pl_1", N, "Now, talk about the food on your plate."), ("pl_2", N, "Your plate is full. Tap Next."), ("pl_9", N, "Great speaking!"),
    ("rp_0", N, "Listen. Then, say the sentence."), ("rp_1", N, "Now, it's your turn!"),
    ("pd_0", N, "Match each word to the correct picture."), ("ht_tomato", N, "Look for the round, red food."), ("ht_chocolate", N, "Look for the sweet, brown food."), ("ht_bread", N, "Look for the food with slices."), ("ht_banana", N, "Look for the long, yellow food."),
    ("ok_tomato", N, "Tomato! Excellent!"), ("ok_chocolate", N, "Chocolate! Good job!"), ("ok_bread", N, "Bread! You are amazing!"), ("ok_banana", N, "Banana! Excellent!"), ("pd_9", N, "Good job! You matched all the words!"),
    ("dr_0", N, "Choose a food. Draw the picture, and write the word."), ("dr_9", N, "Beautiful work!"), ("fv_0", N, "What is your favourite food? Tap a picture."), ("fv_9", N, "Now, say your own sentence!"),
    ("q_1", N, "What is this?"), ("a_1", N, "Banana!"), ("a_2", N, "Tomato!"), ("a_3", N, "Chocolate!"), ("a_4", N, "Bread!"), ("hebat", N, "Excellent!"), ("cubaN", N, "Good try! Try again."),
    ("k_4", N, "Four out of four! You are a food word star!"), ("k_2", N, "Good job! Keep practising!"), ("k_0", N, "Good try! Let's play again!"), ("syabas", N, "Congratulations! You are amazing!")]
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}   # spoken together by the two children (gabung.py)
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    # 1 welcome
    v("open"); b("b0"); w(8.4); b("b1"); c("b1", .3); w(.4); b("b2"); c("b2", .2); w(.5); b("b3"); c("b3", .3); w(.4); b("b4"); c("b4", .2); w(.5); b("b5"); c("b5", .7); w(3.2)
    # 2 paper plate meal
    v("chef"); b("c0"); c("c0", .9); w(.7); b("c1"); c("c1", .4); w(.4); b("c2"); c("c2", .2); w(1.2)
    v("five")
    for i, (k, *_) in enumerate(FV): b(k+"1"); c(k+"1", 1.0 if i else 1.2); w(.6); b(k+"2"); c(k+"2", .2); w(2.4)
    v("steps")
    for i, s in zip("123456", (1.4, 1.7, 2.2, 3.4, 2.4, 1.4)): b("s"+i); c("s"+i, .5); w(s)
    b("s7"); c("s7", .4); w(2.6)
    v("speak"); b("p1"); c("p1", .9); w(.5); b("p2"); c("p2", .2); w(.5); b("p3"); c("p3", .2); w(.9); b("p4"); c("p4", .3); w(.5)
    for i, s in zip("123", (3.0, 4.0, 2.4)): b("r"+i); c("r"+i, .3); w(s)
    # 3 basket
    v("basket"); b("k0"); c("k0", .9); w(.9); b("k1"); c("k1", .8); w(.8); b("k2"); c("k2", .2); w(1.2); b("k3"); c("k3", .5); w(1.4)
    v("words")
    for k, *_ in WD: b(k+"0"); w(1.9); b(k+"1"); c(k+"1", .1); w(.8); b(k+"2"); c(k+"2", .2); w(.8); b(k+"3"); c(k+"3", .2); w(2.4)
    # 4 matching, more words
    v("match"); b("m1"); c("m1", .8); w(.5); b("m2"); c("m2", .2); w(1.2)
    v("extra"); b("e0"); c("e0", .8); w(.5)
    for i in "13": b("e"+i); c("e"+i, .5); w(.5); b("e"+str(int(i)+1)); c("e"+str(int(i)+1), .2); w(2.0)
    # 5 draw and write
    v("draw"); b("d1"); c("d1", .9); w(.5); b("d2"); c("d2", .3); w(1.0); b("d3"); c("d3", .3); w(1.9); b("d4"); c("d4", .3); w(1.9); b("dA"); w(12.6); b("d5"); c("d5", .2); w(.5)
    for k, _ in DW: b("v_"+k); c("v_"+k, .1); w(1.5)
    b("d6"); c("d6", .4); w(1.8)
    # 6 quiz, 7 speak
    v("quiz"); b("q0"); c("q0", 1.0); w(1.4)
    v("speakall"); b("l0"); c("l0", .9); w(.6)
    for k, _ in LIKE: b("l_"+k); c("l_"+k, .3); w(2.4)
    b("l6"); c("l6", .4); w(.7); b("l7"); c("l7", .2); w(.8); b("l8"); c("l8", .3); w(5.2)
    # 8 finale
    v("bye"); b("z1"); c("z1", 1.0); w(.5)
    for i in "234": b("z"+i); c("z"+i, .3); w(.5)
    b("z5"); c("z5", .4); w(1.0); b("z6"); c("z6", .3); w(1.0); b("z7"); w(5.0)
    for i in ("shop", "kitchen", "class", "stage", "joy", "party"): loop(i, 4)
