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

# b1
@ meadow; 🐻 120,240 110; 🦉 250,120 80; 🐸 330,290 70; 🦎 440,280 70; 🐝 520,130 60 ~float; 🐟 570,300 60
So many animals! How can we keep track of them all?
Scientists look at what an animal's body is like. Then they put animals that are alike into a **group**.

@ meadow; 🐻 170,220 170 = fur; 🥛 330,250 70; 👶 480,220 130 = hair
**Mammals** have fur or hair. Mammal mothers feed their babies milk.
A bear is a mammal. So is a mouse, and so is a whale. And so are you!
? What do mammal babies drink? | Milk | Juice | Sea water

@ sky; 🦜 200,180 150 = feathers; 🪶 330,120 70 ~float; 🐧 470,200 150 = feathers
**Birds** have feathers. No other animal in the world has them. Birds lay eggs, too.
A parrot flies and a penguin swims, but they both have feathers. So they are both birds.
? What do all birds have? | Feathers | Fur | Gills

@ under; 🐟 160,150 130 = scales ~float; 🐠 330,220 90 ~float; 🐡 490,140 110 ~float
**Fish** live in water. They have fins to swim and gills to breathe.
Most fish are covered in thin, smooth scales, like tiny shiny tiles.

@ meadow; 🐍 170,220 130 = dry scales; 🐸 470,220 130 = smooth, wet skin
Snakes and lizards are **reptiles**. Their skin is dry and covered in scales.
Frogs are **amphibians**. Their skin is smooth and wet. Imagine touching each one. They would feel very different!
? Which one has wet skin? | The frog | The snake

@ plain; 🐜 320,150 220; "1 head 120,80 20; "2 middle 320,310 20; "3 back end 530,80 20
An **insect** has six legs and three body parts. Look at the ant. Can you find its head, its middle and its back end?
A spider has eight legs. So a spider belongs to a different group.
? How many legs does an insect have? | 6 | 8 | 4

# b2
@ meadow; 👧 320,210 170; 🏃 130,230 110; 🤸 510,230 110
Stand up and take a step. What did you use? Your legs!
Animals move too. Each one moves in a way that fits its body.

@ meadow; 🐇 150,240 100 = hops; 🐆 330,240 120 = runs; 🐒 510,220 110 = climbs
Many animals use **legs**. A rabbit has strong back legs, so it hops. A cheetah has long legs, so it runs very fast.
A monkey uses its arms and legs, and even its tail, to climb.
? Why can a rabbit hop so well? | It has strong back legs | It has long ears | It has a fluffy tail

@ sky; 🦅 200,150 170 ~float; > 330,230 420,180; 🐟 500,250 110
A bird flaps its **wings** to push on the air. That lifts it up.
A fish swishes its tail to push on the water. That moves it along, and its fins help it to turn.

@ meadow; 🐍 200,240 140 = slithers ~wiggle; 🪱 460,250 110 = stretches ~wiggle
Some animals have no legs at all! A snake bends its body from side to side and **slithers**.
A worm stretches out long, and then squeezes up short. Stretch, squeeze, stretch, squeeze.
? How does a snake move? | It slithers | It hops | It flies

@ meadow; 🦊 480,230 110; 🐇 260,240 100; > 220,240 130,240; 🕳️ 80,260 90
Why do animals move? Look at the rabbit. A fox is near, so it runs home to stay **safe**.
Animals also move to find **food**, and to find a good **home**.

# b4
@ pond; 🐸 320,190 170
Meet a frog. It can hop on land, and it can swim in water.
But when it was a baby, it had no legs, and it could not leave the water. Let's see how it changed.

@ pond; spawn 320,220 210
A mother frog lays lots and lots of **eggs** in the water. They stick together, like a blob of jelly.
Each black dot is a tiny baby frog, just starting to grow.
? Where does a frog lay her eggs? | In water | In a tree | In sand

@ under; tadpole 320,180 230 ~float
Out swims a **tadpole**! It has a long tail, and it looks a bit like a fish.
It breathes under water with **gills**, the way a fish does.
? What does a tadpole breathe with? | Gills | A nose | Its tail

@ under; tadlegs 320,180 230 ~float
The tadpole eats and grows. First, two **back legs** pop out. Then come two **front legs**.
Its tail gets shorter and shorter. Inside its body, **lungs** are growing, so that it can breathe air.

@ pond; 🐸 440,170 150; > 360,190 250,200; spawn 160,230 110
The tail is gone. Now it is a **frog**! It breathes with lungs, and it can hop on land.
One day, a frog like this will lay eggs of her own. Then the circle starts again.
? What goes away as a tadpole turns into a frog? | Its tail | Its legs | Its eyes

# b5
@ meadow; 🐤 170,250 80 = a chick; 🐶 320,250 80 = a puppy; 👶 470,250 80 = a baby
Look at these three babies. Are they like their parents? Yes! They are smaller, but you can tell what they will be.
A caterpillar looks nothing like a butterfly. But baby birds and mammals look a lot like their parents.

@ meadow; 🪺 320,240 150; 🐦 170,120 110; > 220,150 280,200
A bird starts as an egg in a nest. The parent sits on the eggs to keep them warm.
Crack! The baby comes out. A bird that has just hatched is called a **hatchling**.
? Why does a bird sit on her eggs? | To keep them warm | To hide her feet | To break them

@ meadow; 🐣 190,250 90; 🪱 320,190 50; 🐦 460,170 130
The hatchling can't fly yet, and it can't find food. So its parents bring worms and bugs to the nest, all day long.
It grows feathers. Then it learns to fly.

@ meadow; 🐄 240,200 180; 🥛 390,150 60; 🐮 490,270 90
Most baby **mammals** don't come out of eggs. They grow inside their mother until they are born.
Then they drink their mother's **milk**. It has everything that a new baby needs.
? What does a newborn calf drink? | Its mother's milk | Pond water | Grass soup

@ room; 👶 120,250 90; > 175,250 215,250; 🧒 265,235 110; > 325,230 365,230; 👧 425,220 130; > 490,215 520,215; 👩 575,200 150
A baby horse can walk on the day it is born! But people grow slowly, and we need help for many years.
Who has helped you to grow?
? Which baby needs help for the longest time? | A human baby | A foal | A chick

# b6
@ snow; 🐻‍❄️ 320,220 190
It is very, very cold here. You would need a thick coat, boots and mitts.
The polar bear has its coat built in! Its thick fur keeps it warm. A body part that helps an animal to live is called an **adaptation**.

@ pond; 🦆 320,190 160; "webbed feet 480,300 20; > 420,290 350,255
A duck has skin between its toes. These are **webbed** feet.
Spread your fingers wide in the bath and push. The water slips through. Now hold your fingers together. You push much more water! That is how a duck paddles.
? What do webbed feet help a duck to do? | Swim | Sing | Sleep

@ snow; 🐇 320,255 80; 🌲 100,190 170; 🌲 560,190 170; 🦉 330,80 80
A snowshoe hare turns white in winter. On white snow, an owl can hardly see it.
In summer, it turns brown, like the ground. Matching the place around you is called **camouflage**.
? Why does the hare turn white in winter? | To hide in the snow | To get warm | To look pretty

@ sky; 🪿 180,170 80 ~float; 🪿 270,130 80 ~float; 🪿 360,170 80 ~float; > 430,200 520,240; ☀️ 580,290 80
Some adaptations are things that animals **do**. In fall, geese fly south, where it is warmer and there is food.
In spring, they fly home again. A long trip like this is called **migration**.

@ plain; 🐿️ 150,180 130 = stores nuts; 🐻 330,180 130 = sleeps; 🪿 510,180 120 = flies south
So there are many ways to get through a hard winter. A squirrel hides nuts. A bear sleeps in its den. Geese fly away.
What do you do to get ready for winter?
? How does a squirrel get ready for winter? | It stores nuts | It flies south | It turns white

# b7
@ meadow; 🧒 150,240 130; 🐕 280,260 100; 🐝 420,120 60 ~float; 🌼 440,280 80; 🐦 560,110 70
Animals live all around us. Some live in our homes. Some live in trees, in ponds and under the ground.
What we do can change their lives. And what they do can change ours.

@ meadow; 🐝 200,120 90 ~float; 🌸 200,270 90; > 280,200 380,200; 🍎 480,200 130
Bees **help** us. A bee flies from flower to flower to find food. A little yellow dust, called pollen, rides along on its legs.
That dust helps the flowers to make apples, berries and pumpkins. Thank you, bee!
? How do bees help us? | They help fruit to grow | They clean our homes | They bring us milk

@ room; 🦟 180,150 90 ~float; 🐁 450,280 80; 🧀 340,290 60
Sometimes animals cause **problems**. A mosquito bites, and it itches! A mouse can eat the food in a cupboard.
They are not being bad. They are just looking for a meal.

@ meadow; 🥤 150,290 60; 🛍️ 260,290 60; 🪵 520,270 100; 🦔 400,280 80
People can cause problems for animals, too. An animal can get stuck in our garbage, or eat it and get sick.
When a forest is cut down, the animals that lived there lose their home.
? What can happen when we leave garbage outside? | Animals can get hurt | Trees grow faster | Birds sing more

@ meadow; 👧 150,230 140; 🗑️ 280,270 80; 🌻 400,250 110; 🐝 470,140 60 ~float; 🪺 560,250 70
Here is the good news. You can **help**! Pick up litter. Plant flowers for the bees. Look at a nest, and leave it alone.
Which one could you do today?

# c1
@ plain; 🪨 170,170 140; 🥛 470,170 140
Touch a rock. It is hard, and it stays the way it is. Now touch some milk. Your finger goes right in!
Everything around you is made of **matter**. Today we will meet two kinds: solids and liquids.

@ room; 🥄 160,200 110; 🧱 320,200 110; 🧸 480,200 120
A **solid** keeps its own shape. Put a spoon in a cup, and it is still the shape of a spoon. Put it in a box, and it is still a spoon.
A teddy bear is soft, but it is a solid too.
? What does a solid do? | It keeps its shape | It flows | It disappears

@ plain; 🥛 130,180 120; > 210,180 280,180; 🍶 350,180 120; > 420,180 480,180; 🥣 555,180 120
A **liquid** flows. You can pour it. Watch the milk. In a glass, it is tall. In a bowl, it is wide and flat.
It takes the shape of its **container**. A container is anything that holds something.
? What shape is milk? | The shape of its container | Always round | Always tall

@ plain; 🍯 190,180 150; magnifier 430,160 200; 🧂 420,150 80
Now for two tricky ones. Honey is thick and slow, but it flows. So honey is a **liquid**.
Salt pours, too. But look very closely! Each tiny piece is a little block that keeps its shape. So salt is a **solid**.
? Is honey a liquid or a solid? | A liquid | A solid

# c2
@ room; 🧊 320,200 150; ☀️ 510,100 80
You take an ice cube out of the freezer. It is hard and cold. It is a solid.
You leave it on a plate and go to play. What will you find when you come back?

@ plain; 🧊 130,170 120 = ice; > 220,170 290,170; 🔥 255,100 60; 💧 390,170 120 = water
A little puddle! The warm air heated the ice, and it turned into water.
When a solid gets warm and turns into a liquid, we call it **melting**. Ice starts to melt when it is warmer than 0 °C.
? What makes ice melt? | Heat | Wind | Salt

@ plain; 💧 130,170 120 = water; > 220,170 290,170; ❄️ 255,100 60; 🧊 390,170 120 = ice
Now pour the water into a tray, and put it back in the freezer. It gets colder and colder, and then it turns hard.
When a liquid gets cold and turns into a solid, we call it **freezing**.
? What happens when water freezes? | It turns into a solid | It turns into milk | It gets hot

@ room; 🍳 200,200 160; 🧈 330,130 70; 🍫 500,190 110
Butter melts in a warm pan. The pan stays hard, because metal needs much, much more heat to melt.
Chocolate even melts in your hand. So different things melt at different heat.

@ snow; ⛸️ 180,220 120 = fun; 🚗 460,220 130 = slippery
Water freezes outside in winter, too. Ice on a rink is fun to skate on.
But ice on a road is slippery and dangerous. That is why trucks spread salt or sand on roads.
? Where is ice dangerous? | On a road | In a drink | On a rink

# c3
@ room; 🥣 320,220 170; 🥄 420,140 90; 🥚 150,250 70; 🥛 230,150 80; 🌾 520,250 80
Have you ever helped to make pancakes? You put in flour, milk and an egg. Then you stir and stir.
You made a **mixture**! A mixture is two or more things put together.

@ plain; 🧂 130,170 100; > 200,170 260,170; water 350,170 190; 👅 510,170 90
Stir some salt into water. Where did it go? You can't see it any more.
It is still there! The salt broke into bits that are too tiny to see. We say that it **dissolved**. If you taste the water, it is salty.
? Where is the salt after you stir it in? | Still in the water | Gone forever | On the spoon

@ plain; 🪣 130,170 110 = sand; > 200,170 260,170; sandy 350,170 190; "sand 530,250 20; > 485,250 410,245
Now try some sand. Stir it as fast as you like. When you stop, it falls to the bottom.
Sand does **not** dissolve. You can still see every bit of it.

@ plain; oily 320,170 220; "oil 500,120 20; > 455,120 385,125; "water 505,240 20; > 450,240 385,225
What about two liquids? Pour some oil into water, and shake it. For a moment, they mix.
Then watch. The oil floats back up to the top, and the water stays below.
? Where does the oil go? | To the top | To the bottom | Into the glass

@ plain; 🥞 130,170 120 = pancakes; 🎨 320,170 120 = paint; 🏗️ 510,170 120 = cement
We use mixtures every day. Soup is a mixture. So is paint. Builders mix sand, stones, water and cement to make strong sidewalks.
What did you mix today?

# c4
@ sea; 🪵 200,170 100; 🪨 440,290 80; > 440,190 440,240
Drop a stick into the water. It stays on top. It **floats**.
Drop in a stone. Down it goes! It **sinks**. Why are they different?

@ under; "wood 160,60 20; "stone 480,60 20; 🪵 160,130 90; 🪨 480,270 90
It has to do with what the thing is made of. Wood is light for its size, so it floats. Stone is heavy for its size, so it sinks.
A huge log floats, and a tiny pebble sinks. So being big or small is only part of the answer.
? What does a pebble do in water? | It sinks | It floats | It melts

@ plain; water 170,180 220; ball 170,235 40; water 470,180 220; clayboat 470,122 80
Now for a surprise. Roll some clay into a **ball**. It sinks.
Take the same clay, and shape it into a **boat**, with sides. It floats! The boat is wide and hollow, so it pushes away more water, and the water holds it up.
? How can you make clay float? | Shape it like a boat | Roll it into a ball | Paint it blue

@ room; 🧽 200,190 150 = soaks up; 💧 90,110 50; ☂️ 460,190 150 = keeps water off; 💧 380,80 40; 💧 550,80 40
Spill some water on the table. A sponge drinks it up. We say that it **absorbs** the water.
An umbrella does the opposite. The drops roll right off. We say that it **repels** the water.
? Which one absorbs water? | A towel | A raincoat | An umbrella

# c5
@ room; 🧴 180,200 130; 🧃 460,200 130; ❓ 320,140 90
Here are two bottles. One is juice, and one is for cleaning. They can look alike, and that is a danger.
So how can we tell? We read the signs, and we ask a grown-up.

@ plain; ☠️ 170,170 130 = poison; 🔥 470,170 130 = can catch fire
These pictures are called **symbols**. They are a warning, even for people who can't read yet.
The skull means **poison**. It could make you very sick. The flame means that it can catch **fire**.
? What does the skull mean? | Poison | Pirates live here | It tastes good

@ plain; ✋ 150,160 110; 🧪 230,190 70; "can burn your skin 180,290 20; 💥 460,170 130 = can explode
A picture of a hurt hand means that the liquid can **burn your skin**.
A can that is bursting means that it can **explode** if it gets hot or if someone makes a hole in it.

@ room; girl 220,240 210 calm out; 🧴 400,280 80; say 230,55 10 = I need a grown-up!
What do you do if you find a bottle and you don't know what it is?
Don't touch it. Don't smell it. **Never** taste it. Walk away, and tell a grown-up.
? You find a bottle with no label. What do you do? | Tell a grown-up | Smell it | Pour it out

@ room; shelf 200,120 170; 🧴 160,85 44; 🧴 240,85 44; 🔒 340,110 60; 👶 480,270 90
Grown-ups keep cleaners up high, where small children can't reach, and always in their own bottles.
Old paint and old batteries don't go in the garbage. They go to a special drop-off place.

# d1
@ yard; 🛝 160,220 170; ⚽ 350,280 70; swing 510,220 190
Look at the playground. What can you see that moves? You slide down. The ball rolls. The swing goes back and forth.
Things can move in many different ways.

@ plain; ⚽ 110,130 90 = rolls; 🛷 260,130 90 = slides; 🎡 410,130 90 = spins; 🏀 550,130 90 = bounces
A ball **rolls**, turning over and over. A sled **slides**, staying flat. A wheel **spins** around the same spot.
A basketball **bounces**, down and up again. Can you move your body in each of these ways?
? How does a sled move? | It slides | It rolls | It bounces

@ yard; girl 150,240 200 happy out; 🛒 300,260 110; > 370,250 460,250; "push 420,205 20
Will a cart move all by itself? No. Something has to start it.
When you move it away from you, that is a **push**. When you bring it closer, that is a **pull**.
? You open a drawer toward you. What is that? | A pull | A push | A spin

@ room; table 320,270 170; 🐈 320,155 90; 🧸 480,300 70; ⚽ 320,310 50
Where is the cat? It is **on top of** the table. The ball is **under** the table. The bear is **beside** it.
Words like these tell us the **position** of a thing. Position means where it is.
? Where is the ball? | Under the table | On top of the table | Behind the cat

# d2
@ room; 📦 320,220 150; girl 130,240 200 worried
This box is so heavy! You need to get it up onto a truck. Lifting it straight up is too hard.
People have had this problem for thousands of years. They found a clever answer: a **simple machine**.

@ yard; ramp 340,220 300; 📦 330,215 70; > 390,170 460,140; girl 130,240 180 happy
Put down a board with one end up high. Now you have a **ramp**. You can push the box up the slope, bit by bit.
It is a longer way, but it is much easier. Another name for a ramp is an **inclined plane**.
? Why do we use a ramp? | It makes the work easier | It looks nice | It makes the box lighter

@ plain; 🪓 170,160 150 = splits wood; wedge 460,200 170 = holds a door
Look at the head of an axe. It is thick at one end and thin at the other. That shape is a **wedge**.
The thin end goes in first, and then the thick end pushes the wood apart. A doorstop is a wedge too. It holds a door open.
? What shape is a wedge? | Thick at one end, thin at the other | Round like a ball | The same all over

@ plain; screw 200,170 230; 🫙 470,170 160 = a jar lid
Now look closely at a **screw**. The orange line goes around and around it. It is a tiny ramp, wrapped around a rod!
As you turn the screw, it goes in and holds tight. A jar lid works the same way. Turn, turn, closed.
? What is wrapped around a screw? | A slope, like a tiny ramp | A string | A wheel

# d3
@ yard; seesaw 320,230 300; 👧 210,205 70; 🧒 440,130 70
Have you been on a seesaw? One side goes down, and the other goes up.
A seesaw is a simple machine called a **lever**. It is a bar that tips.

@ plain; seesaw 320,180 280; "the point it tips on 320,330 20; 🪨 440,85 70; ✋ 180,170 60; > 180,60 180,120
Every lever tips on one point. That point is called the **fulcrum**.
Push down on one end, and the other end lifts the rock. You could move something that is too heavy to pick up!
? What happens when you push one end down? | The other end goes up | The bar breaks | Nothing

@ plain; 🛒 190,180 170; 🚲 470,180 170
Next, look at the wheels. A rod called an **axle** goes through the middle, and the wheel turns with it or around it.
Dragging a heavy box is hard, because it rubs on the ground. Wheels roll, so pulling is easy.
? What goes through the middle of a wheel? | An axle | A rope | A ramp

@ sky; pulley 230,190 280; flag 500,200 200
The last one is a **pulley**. It is a wheel with a rope over it.
Look at the arrow. You pull the rope **down**, and the load goes **up**. That is how a flag gets to the top of a tall pole.
? You pull the rope down. Where does the flag go? | Up | Down | Sideways

# d4
@ yard; girl 170,240 200 calm; 🎒 340,250 100; ramp 520,240 150; ❓ 330,110 80 ~float
We said that a ramp makes work easier. But is it really true? Let's find out, like scientists.
We need a way to see how hard we are pulling. A push or a pull is called a **force**.

@ plain; band 170,160 180 = small force; band 460,190 260 = big force
Here is a clever tool: a rubber band! Hook it onto a toy, and pull.
If you pull a little, it stretches a little. If you pull hard, it stretches a lot. So the stretch shows us the force.
? The band stretches a lot. What does that mean? | We are using a big force | The toy is asleep | The band is small

@ plain; band 170,130 200; 🚚 170,265 80; "6 cm 290,130 20; ramp 470,220 240; 🚚 460,205 60; "3 cm 470,80 20
First, lift the toy straight up. The band stretches 6 centimetres. Next, pull the same toy up the ramp. It stretches only 3 centimetres.
The stretch is smaller on the ramp. So the ramp needs **less force**.
? Which way needs less force? | Up the ramp | Straight up

@ yard; ramp 330,220 330; "a longer way 330,90 20; > 200,275 440,180
Is there a trick? Yes, a small one. On the ramp, you have to go a **longer way**.
So you choose. Go a short way and pull hard, or go a long way and pull gently.
? What is different about the ramp? | You go a longer way | You use more force | The toy gets heavier

# d5
@ room; 🚪 120,210 150; 🥫 290,250 80; ✂️ 400,250 80; 🚲 540,230 120
Simple machines are hiding all over your home! A doorknob is a wheel and axle. Scissors are two levers and two wedges.
How many can you find today?

@ meadow; pyramid 440,190 240; ramp 210,230 220; 🧱 200,210 60
Long ago, people in Egypt built huge pyramids out of giant stones. They had no trucks and no cranes.
They used ramps, levers and lots of people pulling together.
? What did they use to move the giant stones? | Ramps and levers | Trucks | Helicopters

@ snow; 🐋 170,230 150; 👨‍👩‍👧‍👦 480,220 130; "rope 330,170 20; > 370,215 290,225
Inuit hunters needed to bring a whale up onto the ice. A whale is much too heavy to lift.
So they used ropes and levers, and everyone pulled together. The whale fed the whole community.

@ yard; 👩‍🦽 170,230 140; ramp 430,230 260
Simple machines help **people** too. Someone who uses a wheelchair can't go up steps. A ramp opens the way.
Is there a ramp at your library or your masjid?
? Who does a ramp help? | People who can't use steps | Only builders | Fish

@ meadow; 🚜 170,220 150 = burns fuel; 🚲 470,220 150 = uses you!
Big machines do big jobs, but they burn fuel, and that makes the air dirty.
A bike is made of simple machines. It needs no fuel at all, just your legs and a good breakfast!
? Which one keeps the air clean? | The bike | The tractor

# e1
@ sky; girl 200,240 210 happy out; 🎈 420,140 120 ~float; 🪁 560,110 90 ~wiggle
Look around the room. Is there anything between you and the wall? It looks empty.
But it is full of **air**! You can't see it. Wave your hand fast near your face. Can you feel it?

@ plain; 🎈 150,180 60; > 210,180 270,180; 🎈 400,170 200
Blow into a balloon. It gets bigger and bigger. What is inside it? Air!
Air takes up **space**, the way water does. It fills balloons, tires and soccer balls.
? What makes a balloon big? | The air inside it | The string | The colour

@ plain; cupdown 320,170 260; "dry tissue 520,60 20; > 460,65 360,85
Is an empty cup really empty? Push a tissue into the bottom of a cup. Turn the cup upside down, and push it straight into water.
Now lift it out. The tissue is **dry**! The air in the cup kept the water out.
? Why did the tissue stay dry? | Air was in the way | The water was cold | The cup was big

@ sea; ⛵ 380,170 150 ~float; 💨 180,130 120
When air moves, we call it **wind**. You can't see the wind, but you can see what it does.
It pushes the sail, and the boat moves. It can also turn a windmill and fly a kite.
? What pushes the sailboat? | The wind | The fish | The sun

@ sky; airballoon 290,170 270 ~float; "warm air goes up 500,260 20; > 500,225 500,130
Here is a secret about air. **Warm air rises.** It goes up, because it is lighter than the cool air around it.
A hot air balloon has a flame under it. The flame warms the air inside, and up it goes!
? What does warm air do? | It goes up | It goes down | It turns to ice

# e2
@ snow; ⛄ 200,210 160; 💧 430,120 70; ☁️ 540,90 90
A snowman, a raindrop and a cloud. Did you know that they are all made of the same thing? **Water!**
Water can be a solid, a liquid or a gas. Let's meet all three.

@ snow; 🧊 150,220 110 = ice; ❄️ 320,190 110 = snow; "frost 510,300 20; 🪟 510,200 120
When water is very cold, it is a **solid**. Ice cubes, snow and hail are solid water.
**Frost** is thin ice. You can see it on a window on a cold morning. It looks like tiny white feathers.
? Which one is solid water? | Snow | Rain | A lake

@ pond; 🌧️ 180,90 130; 🦆 400,230 90
When it is warmer, water is a **liquid**. It falls as rain. It fills lakes, rivers and your cup.
Early in the morning, tiny drops sit on the grass. We call them dew.

@ room; 🫖 220,220 140; ☁️ 360,120 80 ~float; "water vapour 510,60 20
When water gets warm enough, it goes up into the air and becomes a **gas**. The gas is called **water vapour**.
You can't see vapour at all. It is in the air around you right now!
? Can you see water vapour? | No, it is invisible | Yes, it is blue | Yes, it is white

@ plain; 🧊 110,170 110 = solid; > 190,150 250,150; 💧 320,170 110 = liquid; > 390,150 450,150; "gas 530,170 24; 🔥 220,90 40; 🔥 420,90 40; "add heat 320,60 20
So **heat** changes water. Warm up ice, and it melts into a liquid. Warm it more, and it goes up as a gas.
And **cold** brings it all the way back again.
? What changes ice into water? | Heat | Cold | Wind

# e3
@ pond; girl 170,220 190 happy; 🦕 430,190 150
Take a sip of water. It is very, very old! A dinosaur may have drunk the same water, millions of years ago.
The Earth uses the same water again and again. It goes around in a circle called the **water cycle**.

@ sea; > 180,260 180,130; > 320,260 320,130; > 460,260 460,130; "1. up it goes 320,60 20
First, the Sun warms the sea and the lakes. Some of the water turns into vapour, and it goes up into the sky.
This is called **evaporation**. A puddle does it too. That is why puddles disappear on a sunny day.
? What makes water go up into the sky? | The heat of the Sun | A pump | The moon

@ sky; ☁️ 320,170 230; 💧 260,180 30; 💧 320,200 30; 💧 380,180 30; "2. a cloud forms 320,310 20
High up, it is cold. The vapour cools down and turns back into tiny drops. This is called **condensation**.
Millions of tiny drops together make a **cloud**. So a cloud is made of water!
? What is a cloud made of? | Tiny drops of water | Cotton | Smoke

@ field; 🌧️ 200,120 180; 🌨️ 460,120 180; "3. down it falls 320,300 20
The drops bump together and get bigger. Soon they are too heavy, and down they fall.
It may be rain. If it is cold, it may be snow or hail. The long word for all of these is **precipitation**.
? What happens when the drops get too heavy? | They fall | They float away | They turn green

@ pond; 🏔️ 120,110 150; > 190,170 300,230; "4. back to the lake 430,310 20; 💧 330,200 40; 💧 250,160 36
The water runs down hills, into rivers, and back to the lakes and the sea. Some soaks into the ground.
Then the Sun warms it, and it all begins again. Around, and around, and around.
? What happens after the water runs back to the lake? | The Sun warms it, and it goes up again | It stays there forever | It turns to sand

# e4
@ room; 🚰 220,200 150; girl 430,240 200 happy
You turn on the tap, and out comes water. But where did it come from?
It has had a long trip. Let's follow it back.

@ pond; 🌧️ 130,80 110; 🏭 520,150 120 = cleans the water; > 330,230 440,190
Our water starts in **nature**: in a lake, a river, or deep under the ground.
Then it is cleaned, so that it is safe. After that, it goes through long pipes, all the way to your home.
? Where does tap water start? | In lakes, rivers or under the ground | Inside the tap | In the fridge

@ meadow; 🏡 170,200 140; "a well 440,120 20; > 440,145 440,200; 🪣 440,250 80
Some homes in the country have their own **well**. A well is a deep hole that goes down to the water under the ground.
A pump brings the water up.

@ plain; 🌍 170,170 200; "almost all of it is salty 460,90 20; 🧂 460,150 60; "a little is fresh 460,230 20; 💧 460,290 50
The Earth has lots of water! But most of it is in the sea, and it is **salty**. We can't drink that.
Only a little is **fresh water**, and much of that is frozen. So clean water is precious.
? Why can't we drink sea water? | It is too salty | It is too blue | It is too deep

@ meadow; 👩🏾 150,220 130; 🪣 250,270 70; > 330,250 470,250; 🏠 560,220 110
Not everyone has a tap. In some places, people walk a long way to carry water home.
In Canada, some First Nations communities must boil their water before they drink it. That isn't fair, and people are working hard to fix it.
? Why do some people boil their water? | To make it safe to drink | To make it sweet | To make it cold

# e5
@ meadow; girl 320,230 220 happy out; 💨 150,130 90
Take a big breath in. Now let it out. You do that all day long, even when you are asleep!
Your body needs air, every minute of your life.

@ plain; 🫁 200,170 170 = lungs; 💧 460,170 150 = water
When you breathe in, air goes down into your **lungs**. They are inside your chest. Put your hand there and feel it move.
Your body needs water, too. You lose some when you sweat, so you have to drink more.
? Where does the air go when you breathe in? | Into your lungs | Into your feet | Into your ears

@ under; 🐟 320,170 190 ~float; "gills 500,90 20; > 465,100 380,150
How does a fish breathe under water? There is a little air mixed into the water.
Water flows over the fish's **gills**, and the gills take the air out.
? What does a fish use to breathe? | Gills | Lungs | Fins

@ meadow; 🌳 180,190 210; > 300,160 400,160; "oxygen 350,120 20; 🧒 500,230 130
Plants need air and water as well. And they give us a gift. Their leaves send out **oxygen**, which is the part of the air that we need.
So thank a tree today!
? What do trees give us? | Oxygen | Salt | Wind

@ plain; 🥤 110,140 90 = drink; 🛁 260,140 90 = wash; 🍲 410,140 90 = cook; 🌽 550,140 90 = grow food
Think about your day. When did you use water? You drank it, washed with it and cooked with it.
Muslims use it for wudu too, before they pray, and the Prophet, peace be upon him, taught us not to waste it.

# e6
@ pond; 🥤 200,220 60; 🛍️ 330,250 60; 🦆 470,220 90
A duck is swimming in the pond. But look at what is floating beside it. Who put that there?
When harmful things get into our air, water or land, we call it **pollution**.

@ sky; 🏭 170,220 160; 🚗 380,280 90; 💨 290,120 90; ☁️ 480,110 110
Cars, factories and fires put smoke into the **air**. It can make it hard to breathe.
When you walk, ride a bike or share a bus, there is less smoke.
? Which one keeps the air clean? | Riding a bike | Driving a car | Burning garbage

@ plain; 🚰 130,150 110; "2 minutes 130,250 20; > 210,150 280,150; 💧 340,150 60; 💧 400,150 60; 💧 460,150 60; "12 litres! 400,250 20
Here is a small change that does a lot. If the tap runs while you brush your teeth for 2 minutes, about 12 litres go down the drain!
Turn it off while you brush, and you save almost all of it.
? What should you do while you brush? | Turn the tap off | Let the tap run

@ pond; 🚶🏽‍♀️ 180,200 120; 🚶🏾‍♀️ 310,200 120; 🪣 400,240 60; 🌅 550,90 90
Many Indigenous peoples teach that water is alive and **sacred**. Sacred means very special, and to be treated with respect.
**Water Walkers** walk all the way around the Great Lakes, carrying water, to remind us all to take care of it.
? What do Water Walkers want us to do? | Take care of the water | Swim faster | Buy more bottles

# a1
@ meadow; girl 180,235 210 calm up; 🧊 370,270 60; 🧊 480,270 60; ❓ 420,130 90 ~float
You have two ice cubes. One is in the sun, and one is in the shade. Which one will melt first?
You could guess. But a scientist does something better. A scientist finds out!

@ plain; "1. Ask 130,70 22; "2. Predict 420,70 22; ❓ 130,190 110; 💭 420,190 130
First, **ask** a question that you can test. "Does ice melt faster in the sun?"
Then **predict**. That means to say what you think will happen, and why. "I think the sun will win, because it is hot."
? What does predict mean? | To say what you think will happen | To clean up | To draw a picture

@ plain; ☀️ 170,80 90; 🧊 170,210 80 = in the sun; 🌳 470,90 110; 🧊 470,210 80 = in the shade
Now, make a **fair** test. Use two ice cubes of the same size, on the same kind of plate. Start at the same time.
Change only **one** thing: the sun or the shade. Then you know that it was the sun that made the difference.
? How many things do we change in a fair test? | One | Five | All of them

@ plain; ⏱️ 130,170 110 = measure; 👀 320,170 110 = look; 📝 510,170 110 = write
**Look** closely, and **measure**. How many minutes did each cube take to melt? Write it down, or draw it.
Then **tell** someone what you found out. That is what scientists do.
? What do you do after the test? | Tell what you found out | Forget about it | Change the answer

# a2
@ room; 🧸 200,270 80; girl 420,240 210 calm heart; 💭 300,110 100
Your teddy needs a bridge to get from one chair to the other. How will you make one?
A person who designs things to solve problems is called an **engineer**. Today, that is you!

@ plain; "1. Plan 150,60 22; 📝 150,170 130; "2. Build 470,60 22; 🧱 410,190 80; ✂️ 530,190 80
First, **plan**. What is the problem? How long must the bridge be? Draw your idea.
Next, **build** it. Use paper, blocks, tape or sticks.
? What does an engineer do first? | Plan | Test | Give up

@ room; bridge 320,250 260; 🧸 320,150 80; "3. Test 540,80 22
Now, **test** it. Put your teddy on the bridge. Uh-oh! It bends in the middle.
Did you fail? No! You learned something. The middle needs to be stronger.

@ plain; "Build 150,100 22; > 210,100 380,100; "Test 440,100 22; > 440,135 340,230; "Fix 300,260 22; > 255,240 165,135
So you **fix** it, and you test it again. And again. Each time, it gets better.
Real engineers do this many, many times. Even rockets started with a plan that needed fixing.
? Your bridge falls down. What does an engineer do? | Fix it and test it again | Stop forever | Hide it

@ plain; 🚦 130,170 120 = traffic light; washer 320,170 120 = washing machine; 🤖 510,170 120 = robot
Some machines need **code**. Code is a list of steps that tells a machine what to do.
Red light, wait, green light, wait. That is code, working on your street right now!
? What is code? | Steps that tell a machine what to do | A kind of metal | A secret handshake

# a3
@ pond; 👩🏽 200,210 130; 🧺 320,240 80; 👕 440,220 80
Long ago, washing day was hard work. People carried their clothes to the water, and rubbed and scrubbed every piece by hand.
It could take the whole day.

@ room; washer 200,220 150; 👕 330,150 70; girl 480,240 200 happy
Then people made a washing machine. Now there is **code** inside it. Fill, spin, rinse, spin, beep!
New tools and machines are called **technology**. They give us time to do other things.
? What does the code in a washing machine do? | It tells the machine what to do | It makes the soap | It folds the clothes

@ room; 📱 200,190 130; 👵🏾 200,185 56; > 290,190 380,190; 👧 480,200 130
Technology can **help** us in wonderful ways. You can see and talk to Grandma, even if she lives on the other side of the world.

@ room; 🤖 170,230 110; 🧦 280,290 50; 🔌 420,200 90; 🗑️ 550,250 90
But it can bring **problems**, too. A robot vacuum gets stuck on a sock. Machines need power. When they break, they turn into garbage.
? What is one problem with new machines? | They use power and make garbage | They are always free | They never break

@ plain; 🤔 320,150 160; "Who does it help? 130,80 20; "What could go wrong? 510,80 20
So smart people ask two questions about every new tool. Who does it help? And what could go wrong?
Try it with one thing in your home.

# a4
@ plain; 👩🏽‍🌾 120,170 110; 👨🏿‍🍳 260,170 110; 👩🏻‍⚕️ 400,170 110; 👷🏾‍♀️ 540,170 110
A farmer, a baker, a nurse and a builder. What do they all have in common?
They all use **science**, every single day.

@ room; 👨🏿‍🍳 170,220 140; 🥣 300,260 70; > 350,250 410,250; 🍞 500,240 120
A baker mixes flour, water and yeast. The dough grows bigger! Then heat turns it into bread.
That is science you can eat.
? What turns dough into bread? | Heat | Ice | Wind

@ yard; 👩‍🦽 170,230 130; ramp 430,240 230; 📏 300,110 80; ✏️ 400,110 70
Science solves real **problems**. How can someone in a wheelchair get into a building with steps? With a ramp!
The builders need **math** to measure it, and **art** to draw the plan. All the subjects work together.
? What do builders use to measure? | Math | Music | Spelling

@ pond; 🛶 320,200 200 ~float
Good ideas come from people all over the world. First Nations people built **canoes**, and Inuit built **kayaks**.
They are light, strong and fast. People still use them today, because the idea is so good.
? Who built the first kayaks? | Inuit | Pirates | Robots

@ room; 💡 170,110 100; girl 330,240 210 happy up; ⭐ 520,110 70 ~float
Now think about your own home or street. Is there something that needs fixing? Is the hall too dark? Is the shelf too high?
Ask, plan, try and share. You can be the one who solves it.
`);
