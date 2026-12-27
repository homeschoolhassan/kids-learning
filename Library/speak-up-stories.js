/* The stories of Speak Up!
   The hero is the child who is signed in:
     {N}         the child's name. {N|She/He} also says what the recorded voice reads there, because a name has no recording
     {she/he}    the first for a girl, the second for a boy
     hero        in a picture, the child
   page: [picture, paragraph, …]                                                                            */
window.STORIES = [
  { id: 'purple-pen', title: 'The Purple Pen', about: 'Someone says you took it. What do you say?',
    cover: 'class; hero 210,250 200 calm heart; owen 430,250 200 cross; pen 320,250 90 ~float',
    pages: [
      ['class; hero 330,225 200 happy; table 330,330 190; dragon 180,185 130 = my dragon', 'It was drawing time. {N|She/He} was giving {her/his} dragon a very long tail.'],
      ['class; hero 200,250 200 oops; owen 470,250 200 cross point; say 470,55 -40 = Where’s my purple pen?', '“Hey!” said Owen. “Where’s my purple pen?”', 'He looked on his desk. He looked in his bag. Then he looked at {N|her/him}, and he pointed.'],
      ['class; hero 190,250 200 worried; owen 450,250 210 cross point; say 440,55 -30 = You stole it!', '“You stole it!”', 'The room went quiet. Every head turned.'],
      ['plain; hero 320,215 270 worried heart; 🔥 200,90 60 ~wiggle; 🦋 440,180 60 ~float; 💭 480,80 80', '{N’s|Her/His} face felt hot. {Her/His} tummy did a flip.', '{She/He} wanted to shout. {She/He} wanted to cry. {She/He} wanted to crawl under the table and live there forever.'],
      ['meadow; 🐎 250,180 200 ~wiggle; 👵 510,190 130; say 440,70 40 = Hold the reins.', 'Then {she/he} remembered what Nana always said.', '“When your heart gallops like a horse, hold the reins.”'],
      ['class; hero 320,215 270 calm heart', 'So {N|she/he} put down {her/his} crayon. {She/He} put both feet on the floor. Bismillah, {she/he} said in {her/his} heart.', '{She/He} took one slow breath, all the way down to {her/his} shoes. Try it now. Breathe in, and slowly out.'],
    ],
    choose: { pic: 'class; hero 200,250 200 calm; owen 450,250 200 cross; ❓ 325,120 110 ~float', ask: 'What should {N|she/he} do now?', options: [
      ['Look at Owen and speak calmly', true, 'Yes! A calm voice is a strong voice. Let’s see what happens.'],
      ['Shout, “You’re a liar!”', false, 'Shouting makes everyone more upset, and Owen stops listening. Try another way.'],
      ['Look down and say nothing', false, 'If you say nothing, nobody hears the truth. You can speak up. Try another way.']] },
    after: [
      ['class; hero 200,250 200 calm out; owen 460,250 200 oops; say 210,55 20 = I did not take your pen.', '{N|She/He} looked at Owen. {She/He} used {her/his} clear voice, the one that is louder than a whisper and softer than a shout.', '“I did not take your pen,” {she/he} said. “Why do you think it was me?”'],
      ['class; hero 200,250 200 calm out; owen 460,250 200 worried; say 210,55 20 = What did you see?', 'Owen blinked. “Because you sit next to me.”', '{N|She/He} nodded. “I do sit next to you. What did you see?”'],
      ['class; hero 200,250 200 calm; owen 460,250 200 sad; say 440,55 20 = I didn’t see anything.', 'Owen opened his mouth. Then he closed it.', '“I didn’t see anything,” he said slowly. “I just can’t find it.”'],
      ['class; teacher 520,215 270 calm; hero 170,250 200 happy; owen 330,250 200 worried; say 190,55 20 = Where did you use it last?', '{N|She/He} had an idea. “Where did you use it last?”', 'Owen scratched his head. “On the carpet. At story time.” So they told their teacher, Mr Cole, and the three of them went to look.'],
      ['room; shelf 260,170 220; pen 260,300 80 ~wiggle; magnifier 420,250 130', 'Under the cushions? No. Behind the books? No.', 'Under the shelf, beside a dusty raisin, was something long and purple!'],
      ['room; hero 200,240 210 calm; owen 450,240 210 sad heart; pen 390,240 60; say 430,50 10 = I’m sorry. I should have looked first.', '“My pen!” said Owen. His ears turned pink. “I’m sorry, {N}. I should have looked first.”'],
      ['room; hero 230,240 210 happy out; owen 430,240 210 happy; say 220,50 10 = I forgive you.', '{N|She/He} could have said, “Ha! I told you so!” It was right there, on the tip of {her/his} tongue. {She/He} swallowed it.', '“I forgive you,” {she/he} said. “Next time, ask me before you blame me.”'],
      ['class; dragonfire 190,215 190; hero 400,215 260 happy up', 'Then {she/he} picked up {her/his} crayon. The dragon still needed its fire.', '{She/He} coloured it purple.'],
    ],
    power: ['I did not take it.', 'What did you see?'],
    ways: [['🐭', 'Say it like a tiny mouse.'], ['🦁', 'Say it like a roaring lion.'], ['🧒', 'Now say it just right: calm and clear.']],
    act: [
      ['You took my cookie!', 'I did not take it. What did you see?', 'Feet still. Look at my face. Use your clear voice.'],
      ['Everyone knows it was you!', 'Who saw me? What did they see?', 'Ask, and then wait. You don’t have to fill the quiet.'],
      ['You look guilty.', 'I feel upset. That does not mean I took it.', 'It is fine to feel upset. Your words can still be calm.'],
      ['Give me yours, or I’ll tell on you.', 'No. Let’s go to the teacher together.', 'If someone scares you or hurts you, walk away and tell a grown-up right away.'],
    ],
    truth: ['What if I really did take it?', 'Then the brave words are different. “Yes, I took it. I’m sorry. Here it is.” Telling the truth is brave too. In the Quran, Allah tells us to be with those who are truthful.'],
    mission: 'When something is lost at home this week, ask, “Where did you see it last?” before anyone says a name.' },
];
