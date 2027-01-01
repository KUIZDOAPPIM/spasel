"""Script and timing for MY BODY IS MINE! English, Program Transisi Tahun 1, Saya Sihat Saya Selamat, Berhati-hati, textbook page 56:
Activity 1 My Body Is Mine and Activity 2 The 'Yes' and 'No' Symbol. The action rap uses ORIGINAL words; the actions follow the textbook."""
N, B1, G1, M, P, D = "teacher", "ben", "mia", "mum", "doctor", "bersama"
SUARA = dict(teacher=("en-GB-SoniaNeural", -14, 4, 1), ben=("en-GB-RyanNeural", -22, 12, 1.22), mia=("en-GB-MaisieNeural", -12, 0, 1), mum=("en-GB-LibbyNeural", -14, 0, 1), doctor=("en-GB-SoniaNeural", -12, -6, .96), bersama=("en-GB-RyanNeural", -8, 12, 1.22))
# action rap: eight lines, two bars each (120 beats per minute)
RAP = ["This is my body, it belongs to me!", "No no no! Do not touch me!", "I keep it safe, as safe can be!", "No no no! Listen to me!", "If I feel unsafe, I know what to do.", "Stop stop stop! I say to you!", "I run and tell, as fast as I can!", "Mummy, Daddy, Teacher, help!"]
B = [("b1", N, "Hello, boys and girls!"), ("b2", N, "Today, we will learn to keep our bodies safe."), ("b3", N, "My body is mine!"),
     ("s0", N, "Some touches are safe."), ("s1", N, "A high five is a safe touch."), ("s2", N, "Holding Mum's hand is a safe touch."), ("s3", N, "Safe touches make us feel happy."),
     ("u0", N, "Some touches are not safe."), ("u1", N, "Unsafe touches make us feel sad, or scared."), ("u2", N, "You can say, no!"), ("u3", B1, "No! I don't like it!"),
     ("a0", N, "Let's learn six actions. Stand up, please!"), ("a1", N, "Hug yourself."), ("a2", N, "Wag your finger. No, no, no!"), ("a3", N, "Point your finger."), ("a4", N, "Stop! Like a traffic police officer."), ("a5", N, "Run on the spot."), ("a6", N, "Raise your hands. Help!"),
     ("r0", N, "Now, let's rap and dance!"), *[(f"r{i}", D, t) for i, t in enumerate(RAP, 1)], ("r9", D, "My body is mine!"),
     ("k0", N, "Activity two: The Yes and No symbol!"), ("k1", N, "Make a Yes card. Draw a green tick."), ("k2", N, "Make a No card. Draw a red cross."), ("k3", G1, "Yes means safe!"), ("k4", B1, "No means not safe!"), ("k5", N, "Look at the pictures. Then, raise your card!"),
     ("t0", N, "If you feel unsafe, remember this!"), ("t1", N, "Say, no!"), ("t2", N, "Run away!"), ("t3", N, "Tell a grown-up you trust!"), ("t4", G1, "Mum, I want to tell you something."), ("t5", M, "Thank you for telling me. You are brave!"),
     ("c0", N, "Quiz time! Are you ready?"),
     ("z1", N, "Well done, boys and girls!"), ("z2", G1, "I keep my body safe!"), ("z3", N, "Remember. It is never your fault."), ("z4", D, "My body is mine!"), ("z5", N, "See you again!")]
# six picture situations: key, question, is it safe, what to do (spoken feedback)
ST = [("hand", "Mum helps you wash your hands.", 1, "Yes! It is safe. You can say, thank you, Mum!"), ("photo", "A stranger wants to take your photo.", 0, "No! It is not safe. Say no, and run away!"), ("doctor", "The doctor checks your ear. Mum is with you.", 1, "Yes! It is safe. The doctor helps you."),
      ("touch", "Someone touches you. You don't like it.", 0, "No! It is not safe. Shout, stop, and run away!"), ("high", "Your friend gives you a high five.", 1, "Yes! It is safe. High five!"), ("secret", "Someone says, keep this touch a secret.", 0, "No! It is not safe. Tell a grown-up you trust!")]
QZ = [("Who does your body belong to?", ["Me", "A stranger", "Nobody"], "My body belongs to me!"), ("Which one is a safe touch?", ["A touch you don't like", "A high five from a friend", "A secret touch"], "A high five is a safe touch!"), ("What can you say to an unsafe touch?", ["No! Stop!", "Thank you!", "Good night!"], "You can say, no! Stop!"),
      ("You feel unsafe. What can you do?", ["Keep quiet", "Keep a secret", "Run and tell"], "Run, and tell a grown-up you trust!"), ("Who can you tell?", ["A stranger", "Mum, Dad or my teacher", "Nobody"], "Tell Mum, Dad or your teacher!")]
LEPAS = [("yn_0", N, "Is it safe? Raise your Yes card, or your No card."), *[("yn_"+k, N, q) for k, q, _, _ in ST], *[("ya_"+k, N, a) for k, _, _, a in ST], ("yn_9", N, "Excellent! You know how to keep safe!"),
    ("pd_0", N, "Make your cards! Drag each symbol and word to the correct card."), ("pd_ya", N, "Yes card."), ("pd_tak", N, "No card."), ("pw_tick", N, "Green tick."), ("pw_cross", N, "Red cross."), ("pw_yes", N, "Yes!"), ("pw_no", N, "No!"), ("pw_safe", N, "Safe."), ("pw_unsafe", N, "Not safe."), ("pd_x", N, "Try the other card."), ("pd_9", N, "Beautiful! Your cards are ready!"),
    ("ss_0", N, "What do you do first, next and last?"), ("ss_1", N, "Say no!"), ("ss_2", N, "Run away!"), ("ss_3", N, "Tell a grown-up!"), ("ss_9", N, "Well done! Say no, run away, and tell!"),
    *[(f"q_{i}", N, q) for i, (q, _, _) in enumerate(QZ, 1)], *[(f"p_{i}{'abc'[n]}", N, x if x[-1] in "!?" else x+".") for i, (_, O, _) in enumerate(QZ, 1) for n, x in enumerate(O)], *[(f"a_{i}", N, a) for i, (_, _, a) in enumerate(QZ, 1)],
    ("hebat", N, "Excellent!"), ("cubaN", N, "Good try! Try again."), ("k_5", N, "Five out of five! You are a safety star!"), ("k_3", N, "Good job! Keep practising!"), ("k_0", N, "Good try! Let's play again!"), ("syabas", N, "Congratulations! You are amazing!")]
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}   # spoken together by the two children (gabung.py)
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    def loop(i, s): v(i); b(i); w(s)
    v("open"); b("b0"); w(3.0); kata("b1"); kata("b2", .2, .6); b("b3"); c("b3", .4); w(4.0)
    v("safe"); kata("s0", .8, .6); kata("s1", .3, 1.2); kata("s2", .3, 1.2); kata("s3", .3, 1.4)
    v("unsafe"); kata("u0", .8, .6); kata("u1", .3, .9); kata("u2", .3, .6); kata("u3", .2, 1.6)
    v("moves"); kata("a0", .8, .7)
    for i in range(1, 7): kata(f"a{i}", .4, 2.2)
    v("rap"); b("r0"); c("r0", .8); w(.4); T0 = float(round(g.kini()+.1, 3)); g.X["rap"] = T0; b("rA")
    for k in range(8):   # four beats to count in, then eight beats for each line
        m = T0+2+k*4; g.tunggu(m-g.kini()); b(f"r{k+1}"); g.pada(f"r{k+1}", m)
    m = T0+2+32; g.tunggu(m-g.kini()); b("r9"); g.pada("r9", m); g.tunggu(T0+2+32+4.6-g.kini())
    v("cards"); kata("k0", .8, .7); kata("k1", .4, 1.4); kata("k2", .4, 1.4); kata("k3", .3, .7); kata("k4", .3, .8); kata("k5", .3, 1.2)
    v("tell"); kata("t0", .8, .6); kata("t1", .4, 1.2); kata("t2", .4, 2.0); kata("t3", .4, 1.0); kata("t4", .2, .4); kata("t5", .2, 1.6)
    v("quiz"); kata("c0", .8, 1.3)
    v("bye"); kata("z1", .8, .5); kata("z2", .3, .5); kata("z3", .3, .7); b("z4"); c("z4", .3); w(1.0); b("z5"); c("z5", .3); w(4.4)
    for k, *_ in ST: loop("f_"+k, 4)
    for i in ("stage", "class", "party"): loop(i, 4)
