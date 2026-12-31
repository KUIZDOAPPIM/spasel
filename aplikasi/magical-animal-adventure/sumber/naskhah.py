"""Script and timing for THE MAGICAL ANIMAL ADVENTURE! English, Program Transisi Tahun 1, Dunia di Sekeliling Saya, Misteri Alam Rimba, textbook page 39:
Activity 1 The Hungry Caterpillar and Activity 2 What's That Sound? The caterpillar story here is original and features Cater; nothing is copied from Eric Carle's book."""
N, M, L, C, S, D = "teacher", "max", "lily", "cater", "say", "bersama"
SUARA = dict(teacher=("en-GB-SoniaNeural", -14, 4, 1), say=("en-GB-SoniaNeural", -28, 4, 1), max=("en-GB-RyanNeural", -24, 12, 1.22), lily=("en-GB-MaisieNeural", -12, 0, 1), cater=("en-GB-LibbyNeural", -26, 24, 1.27), bersama=("en-GB-RyanNeural", -24, 12, 1.22))
# key, word, phrase, plural for "My favourite food is ..."
FD = [("apple", "Apple", "A red apple.", "apples"), ("banana", "Banana", "A yellow banana.", "bananas"), ("orange", "Orange", "A juicy orange.", "oranges"), ("strawberry", "Strawberry", "A red strawberry.", "strawberries"), ("grapes", "Grapes", "Purple grapes.", "grapes"), ("carrot", "Carrot", "An orange carrot.", "carrots"), ("leaf", "Leaf", "A green leaf.", "leaves")]
AN = [("cat", "Meow"), ("bird", "Tweet"), ("lion", "Roar"), ("snake", "Hiss"), ("duck", "Quack"), ("chicken", "Cluck")]
SONG = [("so1", "Meow, meow, says the cat!"), ("so2", "Tweet, tweet, says the bird!"), ("so3", "Roar, roar, says the lion!"), ("so4", "Hiss, hiss, says the snake!"), ("so5", "Quack, quack, says the duck!"), ("so6", "Cluck, cluck, says the chicken!"), ("so7", "Animals are everywhere!"), ("so8", "Let's learn together!")]
B = [("b1", M, "Hello, boys and girls!"), ("b2", L, "Welcome to our English Adventure!"), ("b3", C, "Are you ready to explore the animal world?"), ("b4", M, "Today, we are going to learn about animals, their favourite food and animal sounds!"), ("b5", N, "The Magical Animal Adventure! Learn, play and have fun!"),
     ("k1", N, "Activity one: The Hungry Caterpillar!"), ("k2", N, "The Very Hungry Caterpillar is a storybook by Eric Carle."), ("k3", L, "Now, let's meet our own little caterpillar!"),
     ("c1", C, "Hello! I am Cater!"), ("c2", C, "I am very hungry!"), ("c3", M, "Oh no! What would you like to eat?")]
for i, (k, w, p, _) in enumerate(FD): B += [(k+"1", S, w+"."), (k+"2", L if i % 2 else M, w+"!"), (k+"3", S, p)]
B += [("y1", C, "Yummy! I love fruits!"),
      ("t0", N, "Story time!"), ("t1", N, "One sunny morning, Cater the little caterpillar woke up."), ("t2", N, "He was hungry!"), ("t3", N, "He found a red apple."), ("t4", N, "Then, he saw a yellow banana."), ("t5", N, "He also found some sweet grapes."), ("t6", N, "Finally, Cater was full and happy!"),
      ("f1", N, "What is your favourite food?"), ("f2", M, "My favourite food is bananas."), ("f3", L, "My favourite food is strawberries."),
      ("d0", N, "Draw your favourite animal!"), ("d1", M, "My favourite animal is a rabbit."), ("d2", M, "A rabbit likes carrots."), ("d3", L, "My favourite animal is a cat."), ("d4", L, "A cat likes fish."), ("d5", N, "Now, make your own animal picture book!"), ("d6", N, "On Monday, the rabbit ate one carrot."),
      ("h0", N, "Activity two: What's that sound?"), ("h1", M, "Listen carefully!"), ("h2", L, "Can you guess which animal makes that sound?"), ("h3", C, "Let's play the animal sound guessing game!")]
for a, s in AN: B += [(a+"1", N, f"A {a} says {s.lower()}!"), (a+"2", S, f"{a.capitalize()}. {s}!"), (a+"3", C if a in ("bird", "snake", "chicken") else (M if a in ("cat", "duck") else L), f"What sound does a {a} make?"), (a+"4", S, f"{s}! {s}!")]
B += [("j1", M, "Let's sing along!"), ("j2", L, "Animal Talk! Listen, and sing with us!"), *[(i, D, t) for i, t in SONG],
      ("z1", M, "Today, we learned about animals and their favourite food!"), ("z2", L, "We also learned six amazing animal sounds!"), ("z3", C, "Keep learning English and have fun every day!"), ("z4", D, "Goodbye, friends!"), ("z5", D, "See you next time!"), ("z6", N, "Learn English, have fun!")]
LEPAS = [("w_"+k, S, w+".") for k, w, _, _ in FD]+[("p_"+k, S, p) for k, _, p, _ in FD]+[("ff_"+k, N, f"My favourite food is {q}.") for k, _, _, q in FD]+[("an_"+a, S, f"{a.capitalize()}.") for a, _ in AN]+[("sy_"+a, N, f"A {a} says {s.lower()}!") for a, s in AN]+[
    ("tapF", N, "Tap a picture. Listen, and say the word!"), ("tapA", N, "Tap an animal. Listen to its sound!"), ("askF", N, "What is your favourite food? Tap a picture, or say your own answer!"), ("yours", N, "Now, say your own sentence!"),
    ("drawI", N, "Draw your favourite animal and its favourite food!"), ("fa_rabbit", N, "My favourite animal is a rabbit."), ("fa_cat", N, "My favourite animal is a cat."), ("fa_bird", N, "My favourite animal is a bird."), ("fa_duck", N, "My favourite animal is a duck."), ("fa_lion", N, "My favourite animal is a lion."), ("fa_chicken", N, "My favourite animal is a chicken."), ("fa_snake", N, "My favourite animal is a snake."),
    ("li_rabbit", N, "A rabbit likes carrots."), ("li_cat", N, "A cat likes fish."), ("li_bird", N, "A bird likes seeds."), ("li_duck", N, "A duck likes water plants."), ("li_lion", N, "A lion likes meat."), ("li_chicken", N, "A chicken likes corn."),
    ("game0", C, "What's that sound? Guess the animal sound!"), ("which", N, "Which animal makes this sound?"), ("ok", N, "Excellent! You are amazing!"), ("no", N, "Good try! Let's try again!"),
    ("quiz0", N, "Final challenge! Can you be an Animal Superstar?"), ("q1", N, "Which animal says meow?"), ("q2", N, "Which animal says roar?"), ("q3", N, "Which animal says quack?"), ("q4", N, "What is the colour of a banana?"), ("q5", N, "Complete the sentence. My favourite animal is a..."),
    ("r1", N, "A cat says meow!"), ("r2", N, "A lion says roar!"), ("r3", N, "A duck says quack!"), ("r4", N, "A banana is yellow!"), ("r5", N, "Wonderful! That is a great answer!"),
    ("m5", N, "Five out of five! You are an Animal Superstar!"), ("m4", N, "Four out of five! Amazing!"), ("m3", N, "Three out of five! Great job!"), ("m0", N, "Good try! Let's play again!"), ("cert", N, "Congratulations! You are an amazing English learner!")]
GAB = {q[0]: q[-1] for q in B+LEPAS if q[1] == D}   # spoken together by Max, Lily and Cater (gabung.py)
TAMBAH = ["so%d" % i for i in range(1, 9)]
BAR = 2.4   # one bar of the song: four beats at 100 beats per minute
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def lines(X, first=.5, gap=.45, last=1.0):
        for j, i in enumerate(X): b(i); c(i, first if j == 0 else .3); w(last if i == X[-1] else gap)
    v("open"); b("b0"); w(4.6); lines(("b1", "b2", "b3", "b4"), .3, .4, .5); b("b5"); c("b5", .8); w(2.6)
    v("book"); b("k0"); w(.4); lines(("k1", "k2", "k3"), .5, .6, 1.0)
    v("meet"); lines(("c1", "c2", "c3"), .8, .5, 1.2)
    for i, (k, *_) in enumerate(FD):
        v("f_"+k); b(k+"1"); c(k+"1", .9); w(.5); b(k+"2"); c(k+"2", .2); w(1.5); b(k+"3"); c(k+"3", .2); w(1.6)
        if i == 4: v("yummy"); b("y1"); c("y1", .7); w(1.6)
    v("story"); lines(("t0", "t1", "t2", "t3", "t4", "t5", "t6"), .8, .9, 3.0)
    v("fav"); lines(("f1", "f2", "f3"), .7, 1.0, 1.0)
    v("draw"); lines(("d0", "d1", "d2", "d3", "d4", "d5", "d6"), .8, .7, 2.0)
    v("listen"); lines(("h0", "h1", "h2", "h3"), .8, .5, 1.0)
    for a, _ in AN:
        v("m_"+a); b(a+"0"); w(4.2); lines((a+"1", a+"2", a+"3"), .1, .7, .7)
        loop("l_"+a, 4)
        v("n_"+a); b(a+"S"); w(2.3); b(a+"4"); c(a+"4", .1); w(1.3)
    v("song"); lines(("j1", "j2"), .6, .3, .3); b("songS"); t0 = g.kini()+.05; w(.05+2*BAR)
    for i, (k, _) in enumerate(SONG): b(k); g.pada(k, t0+(2+2*i)*BAR); w(max(0, t0+(4+2*i)*BAR-g.kini()))
    b("songE"); w(2*BAR)
    loop("garden", 4); loop("think", 4); loop("party", 6)
    v("bye"); b("z0"); w(1.2); lines(("z1", "z2", "z3"), .3, .4, .6); b("z4"); c("z4", .3); w(.5); b("z5"); c("z5", .2); w(1.4); b("z6"); c("z6", .3); w(3.2)
