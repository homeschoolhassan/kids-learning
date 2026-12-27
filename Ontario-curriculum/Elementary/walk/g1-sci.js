/* Picture walks for Grade 1 Science. How the lines work: walk.js */
G1.walks(String.raw`
# b-b4
@ meadow; 🌱 320,220 150 = a bean plant ~grow; 👧 120,230 130
This is a little bean plant. It is alive, just like you.
You need food, water and air to grow. A plant needs some things too. Let's find out what they are.

@ plain; 🌱 320,120 170; "roots 470,265 26; > 430,262 352,232; 💧 200,230 60 ~float; 💧 250,280 46 ~float; roots 320,245 110
A plant drinks with its **roots**. The roots are under the soil, so we can't see them.
Rain falls and soaks into the ground. The roots pull the water up, a bit like you drinking with a straw.
? Which part of the plant drinks water? | The roots | The leaves | The flower

@ sky; ☀️ 530,80 120 ~wiggle; > 460,120 380,180; > 470,150 400,220; 🌿 280,230 190
Now look at the **leaves**. They are flat and wide, so they can catch a lot of **sunlight**.
A plant has no mouth, so it can't eat lunch. Its leaves use sunlight, air and water to make food.
? What do the leaves catch? | Sunlight | Bugs | Soil

@ plain; 🌻 170,160 180 = light and water; 🥀 470,160 180 = no light, no water
Here are two plants. The first one had light and water. It is tall and strong.
The second one stayed in a dark cupboard, and nobody watered it. It is weak, and it hangs down.
? Which plant had no water? | The one hanging down | The tall yellow one

@ field; 🌻 320,170 190; ☀️ 90,75 100 = sunlight; 💧 550,80 80 = water; 💨 90,235 80 = air; 🟤 550,240 70 = good soil
So a plant needs four things: **sunlight**, **water**, **air** and good **soil**.
Give a plant all four, and watch it grow!
`);
