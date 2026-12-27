/* Picture walks for Grade 2 Science. How the lines work: walk.js */
G1.walks(String.raw`
# b3
@ meadow; 🌼 90,290 70; 🌸 560,290 70; 🦋 320,150 170 ~float
Look at this butterfly. It has big, bright wings, and it can fly.
But it did not always look like this! Once, it had no wings at all. Let's go back to the very beginning.

@ meadow; leaf 250,210 330; o 500,120 190; egg 500,120 130; > 300,190 400,145; egg 270,195 20
A mother butterfly lands on a leaf and lays an **egg**. The egg is tiny, about as big as the dot at the end of this sentence.
The round window shows the egg up close. Inside it, a baby is growing.
? Where does the mother lay her egg? | On a leaf | In a nest | In the water

@ meadow; bitten 330,220 360; 🐛 300,165 130 ~wiggle
After a few days, a **caterpillar** crawls out. It is very hungry! It chews and chews the leaf. Can you see the bites?
It grows so fast that its skin gets too tight. So it wriggles out of the old skin, with a new one underneath.
? Why does the caterpillar leave its old skin? | The skin is too tight | The skin is too pretty | It wants to swim

@ meadow; chrysalis 320,160 240
When it is big enough, the caterpillar hangs upside down from a twig. A hard case forms around it. The case is called a **chrysalis**.
From the outside, it looks as if nothing is happening. But inside, the caterpillar's whole body is changing.

@ meadow; clear 200,160 220 = almost ready; > 320,160 400,160; 🦋 510,150 150 = out it comes! ~pop
About two weeks later, the case turns clear. Look, you can see the wings!
The case splits open, and out comes a **butterfly**. Its wings are wet and soft. It waits for them to dry, and then it flies away.
? What must the butterfly do before it flies? | Dry its wings | Eat a leaf | Make a new case

@ plain; egg 320,60 74 = egg; > 400,80 470,110; 🐛 540,150 90 = caterpillar; > 520,235 445,290; chrysalis 330,265 110 = chrysalis; > 235,290 150,235; 🦋 100,150 100 = butterfly; > 160,105 235,75
The new butterfly sips sweet juice, called nectar, from flowers. One day, it will lay eggs too, and the story starts again.
It goes round and round, so we call it a **life cycle**. The big change from caterpillar to butterfly has a long name: **metamorphosis**.
? What comes after the chrysalis? | The butterfly | The egg | The caterpillar
`);
