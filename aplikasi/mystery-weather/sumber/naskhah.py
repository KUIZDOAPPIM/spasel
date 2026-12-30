"""Script and timing. Based on the textbook activity: Dunia di Sekeliling Saya, English, Mystery Weather, page 31.
B = lines inside the video clips, LEPAS = lines played by the app."""
N, A, L, S = "teacher", "adam", "lily", "say"
SUARA = dict(teacher=("en-GB-SoniaNeural", -12, 4, 1), say=("en-GB-SoniaNeural", -26, 4, 1), adam=("en-GB-RyanNeural", -24, 12, 1.22), lily=("en-GB-MaisieNeural", -10, 0, 1))
W4 = [("sunny", A, "Look at the sky! The sun is shining. It is sunny!"), ("cloudy", L, "Look at the clouds! There are many clouds in the sky. It is cloudy!"),
      ("rainy", L, "Oh no! It is raining. The weather is rainy!"), ("windy", A, "Wow! The wind is blowing. It is windy!")]
B = [("b1", A, "Hello, everyone!"), ("b2", L, "Are you ready to learn English today?"), ("b3", A, "Let's explore the weather together!"), ("b4", N, "Mystery Weather!"),
     ("t1", N, "Story time! How's the weather today?")]
for w, k, s in W4: B += [(w+"1", N, s), (w+"2", S, w.capitalize()+"."), (w+"3", S, w.capitalize()+"."), (w+"4", N, "How's the weather today?"), (w+"5", k, f"It is {w}!")]
B += [("m1", N, "Match the weather! Drag each word to the correct picture."),
      ("e1", A, "We are weather explorers!"), ("e2", L, "Let's complete three challenges, and collect three stamps!"),
      ("d1", A, "It's a sunny day! What do I need?"), ("d2", A, "I need a hat."), ("d3", A, "I need sunglasses."), ("d4", A, "I need a water bottle."),
      ("p1", L, "Patch me up! Let's complete the weather puzzles!"),
      ("r1", L, "Oh! It is raining. What do I need?"), ("r2", L, "I need an umbrella."), ("r3", L, "I need a raincoat."),
      ("k1", N, "Weather quiz time!"),
      ("z1", N, "Today, we learned four weather words!"), ("z2", N, "Sunny, cloudy, rainy and windy!"), ("z3", N, "We also learned what we need for different weather conditions."),
      ("z4", A, "Great job, everyone!"), ("z5", L, "Keep learning English!"), ("z6", A, "See you next time!"), ("z7", L, "Bye-bye!")]
LEPAS = [("w_"+w, S, w.capitalize()+".") for w, _, _ in W4]+[("a_"+w, N, f"It is {w}!") for w, _, _ in W4]+[
    ("ok", N, "Excellent! Well done!"), ("no", N, "Try again! You can do it!"), ("allm", N, "Well done! You matched all the weather words!"), ("ask", N, "What is the weather?"),
    ("drag", N, "Drag each word to the correct picture."), ("pz", N, "Drag the pieces to complete the picture."),
    ("c3", N, "Choose three things for a sunny day."), ("c2", N, "Choose two things for a rainy day."), ("rep", N, "Say it with me!"),
    ("i_hat", S, "A hat."), ("i_glasses", S, "Sunglasses."), ("i_bottle", S, "A water bottle."), ("i_umbrella", S, "An umbrella."), ("i_coat", S, "A winter coat."), ("i_raincoat", S, "A raincoat."), ("i_sunhat", S, "A sun hat."),
    ("n_hat", S, "I need a hat."), ("n_glasses", S, "I need sunglasses."), ("n_bottle", S, "I need a water bottle."), ("n_umbrella", S, "I need an umbrella."), ("n_raincoat", S, "I need a raincoat."),
    ("s1", N, "Well done! You get the Sunny Explorer Stamp!"), ("s2", N, "Fantastic! You get the Weather Puzzle Stamp!"), ("s3", N, "Brilliant! You get the Rainy Day Explorer Stamp!"),
    ("q1", N, "The sun is shining. How's the weather?"), ("q2", N, "There are many clouds in the sky. How's the weather?"), ("q3", N, "It is raining. What do I need?"),
    ("q4", N, "The trees are moving because of the wind. How's the weather?"), ("q5", N, "What do I need on a sunny day?"),
    ("score", N, "Great work! You finished the weather quiz!"),
    ("cert", N, "Congratulations! You have successfully completed the Weather Explorer Challenge! You are a super weather explorer!"), ("bye", N, "Goodbye! See you again!")]
TAMBAH = ["d1", "r1"]   # clip lines that the games also play
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    v("open"); b("b0"); w(4.8); b("b1"); c("b1", .4); w(.4); b("b2"); c("b2", .35); w(.4); b("b3"); c("b3", .35); w(.5); b("b4"); c("b4", .9); w(3.2)
    v("story"); c("t1", .6); w(1.6)
    for i, _, _ in W4:
        v(i); b(i+"A"); c(i+"1", .7); w(.7); b(i+"B"); c(i+"2", .5); b(i+"r1"); w(2.1); c(i+"3", .1); b(i+"r2"); w(2.1); b(i+"C"); c(i+"4", .3); b(i+"r3"); w(2.3); c(i+"5", .1); w(1.3)
    v("matchV"); c("m1", .7); w(1.2)
    v("exploreV"); b("e1"); c("e1", .7); w(.4); b("e2"); c("e2", .3); w(1.3)
    v("sunV"); c("d1", .7); w(1.4)
    v("sunZ"); b("d1z"); w(.6)
    for i in ("d2", "d3", "d4"): b(i); c(i, .5); b(i+"r"); w(2.3)
    b("d5"); w(1.6)
    v("puzzleV"); c("p1", .7); w(1.5)
    v("rainV"); c("r1", .6); w(1.4)
    v("rainZ"); b("r1z"); w(.6)
    for i in ("r2", "r3"): b(i); c(i, .5); b(i+"r"); w(2.3)
    b("r4"); w(1.6)
    v("quizV"); c("k1", .6); w(1.6)
    for i in ("gsunny", "gcloudy", "grainy", "gwindy", "gbeach", "gwet"): loop(i, 5)
    loop("hooray", 3); loop("again", 3); loop("party", 6); loop("stage", 5)
    v("byeV"); b("z1"); c("z1", .6); w(.5); b("z2"); c("z2", .3); w(.7); b("z3"); c("z3", .3); w(.7); b("z4"); c("z4", .4); w(.4); b("z5"); c("z5", .3); w(.5); b("z6"); c("z6", .4); w(.2); c("z7", .2); w(3.4)
    v("cards"); b("cards"); w(56/30)
