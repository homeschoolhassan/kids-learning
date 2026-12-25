/* The lessons of Islamic Studies, as plain lines that a parent can read and change. app.js turns them into pages.
     # id | name | picture | about it          a section
     == id | title | picture | what it is about    a lesson
     - picture | text                          a card
     v 2:43 | what it says                     a card with Quran verses (several with commas), from sources.js
     h key | what it teaches                   a card with a hadith, from sources.js
     d key or verse | when to say it           a card with a dua, from sources.js
     ! sort | what to do | bin: a; b | bin: c; d        activities, a picture first in each item
     ! order | what to do | first > second > third
     ! match | what to do | a = b; c = d
     ! tap | what to do | right ones | wrong ones
     1 question | right answer | wrong | wrong    a question; 1 is easy, 2 is medium, 3 is hard
     @ something to do at home
     ~ where the rest comes from, for grown-ups
     +                                       from here to the next lesson: cards and questions only for older children
   An id must never change once published, because progress is saved under it. A new verse or hadith goes into sources.py
   first. People in the Quran are named but never pictured, and neither are angels. Where the schools of fiqh differ,
   the lessons teach only what all four share.                                                                       */
window.LESSONS = String.raw`
# start | I am a Muslim | ⭐ | Allah, our Prophet, the Quran and saying salam

== made | Allah made everything | 🌍 | Who made the world?
- 🌞 | Look up! Who made the sun, the moon and the stars? Allah made them.
- 🌳 | Allah made the trees, the seas and the mountains.
- 🐘 | Allah made every animal, from the tiny ant to the big elephant.
- 🧒 | Allah made you, too. He gave you eyes to see and ears to hear.
v 39:62 | Allah made everything, and He takes care of everything.
! sort | Who made it? | Allah made it: ☀️ the sun; 🐟 a fish; 🌧️ rain; ⛰️ a mountain | People built it: 🚗 a car; 🪑 a chair; 📱 a phone
1 Who made the sun and the moon? | ☀️ Allah made them | 👷 A builder made them | 🤖 A robot made them
1 Which one did Allah make? | 🐘 an elephant | 🚲 a bike | 📺 a television
2 Who takes care of everything? | Allah does | The sun does | The sea does
2 What did Allah give us to hear with? | 👂 ears | 🦶 feet | ✋ hands
3 What does the Quran say about Allah? | He made all things | He made only the sky | He made only people
@ Go outside with a grown-up. Find five things that Allah made.
+
- 🌌 | Scientists have found billions of stars. The Quran told us long ago that the sun and the moon each move along their own path.
- 💧 | The Quran says that Allah made every living thing from water. Your own body is more than half water!
- 🔎 | The world is full of signs. A footprint tells you that someone walked by. The sky and the sea tell us about the One who made them.
3 What does the Quran say every living thing is made from? | 💧 water | 🔥 fire | 🪵 wood
3 What do the sun and the moon do, says the Quran? | Each moves along its own path | They stand still | They race each other
3 What is a sign of Allah? | Something that helps us think of Him | A sign on the road | A secret code
~ Quran 21:30 and 21:33, 36:38 to 36:40

== one | Allah is One | ☝️ | We worship only Allah
- ☝️ | Allah is One. There is nobody like Him.
- 🤲 | We worship only Allah. We pray to Him and ask Him for help.
- 👪 | Allah was not born, and He has no children. He has always been there.
- 💚 | Allah loves those who do good. He is kind and He forgives.
v 112:1,112:2,112:3,112:4 | Say: Allah is One. Everyone needs Him. He has no child and no parents. Nobody is like Him.
! tap | Tap what is true about Allah. | ☝️ Allah is One; 💚 Allah is kind; 👂 Allah hears us; 🤲 We pray to Him | 👪 Allah has a father; 😴 Allah gets tired
1 How many gods do we worship? | ☝️ Only one, Allah | ✌️ Two | 🖐️ Five
1 Who do we pray to? | 🤲 Allah | ☀️ The sun | 🗿 A statue
2 Is anybody like Allah? | No, nobody is like Him | Yes, a king is like Him | Yes, an angel is like Him
2 Does Allah have a mother or a father? | No, He was not born | Yes, He has both | Only a father
3 Which short surah tells us that Allah is One? | Surah Al-Ikhlas | Surah An-Nas | Surah Al-Fil
@ Ask a grown-up to read Surah Al-Ikhlas with you before bed.
~ Quran 2:195 (Allah loves those who do good), 2:255 (He never gets tired)
+
- 🌟 | Believing that Allah is One is called tawhid. It is the most important thing in Islam.
- 🚫 | The opposite is shirk: worshipping something together with Allah, such as a statue, a star or a person.
- 🤔 | Think about it: if there were two gods, one might say rain and the other might say sun. The Quran says that the sky and the earth would fall apart!
3 What is tawhid? | Believing that Allah is One | A trip to Makkah | A kind of charity
3 What is shirk? | Worshipping something together with Allah | Sharing food | Reading Quran
3 What would happen if there were more gods, says the Quran? | The sky and the earth would fall apart | There would be more rain | Nothing would change
~ Quran 21:22, 31:13

== prophet | Our Prophet Muhammad ﷺ | 🌙 | The last messenger of Allah
- 🌙 | Allah sent us a messenger. His name is Muhammad ﷺ.
- 📖 | Allah gave him the Quran to teach to all people.
- 💛 | He was kind to children, to neighbours and to animals.
- 🗣️ | When we say his name, we add: peace be upon him.
v 21:107 | Allah sent the Prophet as a mercy to everyone.
v 33:56 | Allah and His angels send blessings on the Prophet. So we ask Allah to bless him too.
! tap | What was Prophet Muhammad ﷺ like? | 💛 kind; ✅ honest; 🤝 helpful; 🙂 gentle | 😠 mean; 🤥 a liar
1 What is the name of our Prophet? | 🌙 Muhammad | 🚢 Nuh | 🐋 Yunus
1 How did the Prophet treat children? | 💛 He was kind to them | 😠 He shouted at them | 🙈 He did not see them
2 What do we say after his name? | Peace be upon him | Good night | Thank you
2 What did Allah give him to teach us? | 📖 the Quran | 🗺️ a map | 👑 a crown
3 Why did Allah send the Prophet? | As a mercy to everyone | To build a big castle | To find gold
@ When you hear the name Muhammad today, say: peace be upon him.
~ Quran 21:107, 33:40, 33:56
+
- 🏠 | His full name is Muhammad ibn Abdullah. He was born in Makkah and died in Madinah, when he was 63 years old.
- 🧭 | We follow his sunnah: the way he lived, spoke and worshipped.
v 33:21 | Allah tells us that His Messenger is the best example for us.
3 What is the sunnah? | The way the Prophet ﷺ lived | A mountain | A kind of prayer mat
3 Where did the Prophet ﷺ die? | In Madinah | In Makkah | In Egypt
3 How old was he when he died? | 63 | 40 | 100
~ Sahih al-Bukhari 3536 (63 years old)

== quran | The Quran | 📖 | The book Allah sent for us
- 📖 | The Quran is the word of Allah. It tells us how to live a good life.
- 🗣️ | The Quran is in Arabic. Many people know all of it by heart.
- 🔢 | It has 114 surahs. Some are long, and some are very short.
- 🧼 | We take good care of the Quran. We keep it clean and put it in a high place.
v 54:17 | Allah made the Quran easy to remember.
h learn | The best people learn the Quran and teach it to others.
! tap | How do we take care of the Quran? | 🧼 clean hands; 📚 a high, clean shelf; 👂 listen quietly; 🤲 hold it gently | 🖍️ draw in it; 🦶 put it on the floor
1 What is the Quran? | 📖 The word of Allah | 🎨 A colouring book | 🗺️ A map
1 Where do we keep the Quran? | 📚 In a clean, high place | 🦶 On the floor | 🛁 In the bath
2 What language is the Quran in? | Arabic | English | French
2 Who are the best people, as the Prophet told us? | Those who learn the Quran and teach it | Those who run the fastest | Those who have the most toys
3 How many surahs are in the Quran? | 114 | 10 | 50
@ Open Iqra Path or Noor Path and listen to one short surah.
+
- 🔤 | Each verse is called an ayah, and that word also means a sign. The Quran has more than 6,200 ayahs in 30 parts. Each part is called a juz.
- 🏅 | For each letter you read, you get ten rewards. Alif, lam, mim are three letters, so that makes thirty!
v 15:9 | Allah sent the Quran down, and He Himself keeps it safe. Nobody can change it.
3 What does the word ayah also mean? | A sign | A page | A song
3 You read alif, lam, mim. How many rewards is that? | 30 | 3 | 10
3 Who keeps the Quran safe? | Allah | A museum | A king
~ Jami' at-Tirmidhi 2910 (ten for each letter; graded sahih by al-Albani)

== salam | Saying salam | 👋 | The best way to say hello
- 👋 | When we meet, we say: as-salamu alaykum. It means: peace be on you.
- 😊 | The answer is: wa alaykumus-salam. It means: and peace be on you, too.
- 🚪 | We say salam when we come home, and when we leave.
- 💚 | Salam spreads love. We say it to people we know and to people who are new.
h salam | If you want to love each other, share the salam.
v 4:86 | When someone greets you, greet them back in an even better way.
! match | Match them. | 👋 as-salamu alaykum = 🕊️ peace be on you; 😊 wa alaykumus-salam = 🤝 and on you, too; 🚪 coming home = 🗣️ say salam first
1 What do we say when we meet? | 👋 as-salamu alaykum | 🤫 nothing | 🙈 go away
1 What does as-salamu alaykum mean? | 🕊️ Peace be on you | 🍎 Eat your apple | 🌙 Good night
2 What do we say back? | wa alaykumus-salam | as if we did not hear | see you later
2 When you come home, what do you say first? | Salam | Where is my food? | I am tired
3 Salam helps people to do what? | To love each other | To run faster | To sleep more
@ Be the first to say salam to everyone in your home tomorrow.
~ Quran 24:61 (greet each other when you enter a home), Sahih al-Bukhari 12 (greet those you know and those you do not know)
+
- 🏆 | The more you say, the greater the reward: as-salamu alaykum gets ten, with wa rahmatullah it is twenty, and with wa barakatuh it is thirty.
- 👣 | The younger one says salam first to the older one, the one who walks to the one who sits, and the small group to the big group.
- 🌸 | As-Salam is one of Allah's names. In Jannah, people will say salam to each other, too.
3 How many rewards are there for the longest salam? | Thirty | Ten | Three
3 You walk past people who are sitting. Who says salam first? | I do | They do | Nobody
3 Who greets with salam, too? | The people of Jannah | The fish | Nobody else
~ Sunan Abi Dawud 5195 (ten, twenty, thirty; graded sahih by al-Albani), Sahih al-Bukhari 6231 (who says it first), Quran 14:23

# pillars | The five pillars | 🕌 | The five things that Islam stands on

== five | Five strong pillars | 🏛️ | What are the five pillars?
- 🏠 | A house needs strong pillars to hold it up. Islam has five pillars, too.
- ☝️ | One is the shahadah: we believe in Allah and His Messenger. Two is salah: we pray five times a day.
- 💰 | Three is zakah: we give to people in need. Four is sawm: we fast in Ramadan.
- 🕋 | Five is hajj: we visit the Kaaba in Makkah, if we are able to.
h five | Islam is built on five things.
! match | Match each pillar. | ☝️ shahadah = 💬 believe and say it; 🤲 salah = 🕌 pray; 💰 zakah = 🎁 give; 🌙 sawm = 🍽️ fast; 🕋 hajj = 🐪 go to Makkah
1 How many pillars does Islam have? | 🖐️ five | ✌️ two | 🔟 ten
1 Which one is a pillar of Islam? | 🤲 praying | ⚽ playing football | 🎨 painting
2 What is salah? | praying | fasting | giving
2 What is zakah? | giving to people in need | going to Makkah | not eating in the day
3 Which list is all pillars of Islam? | salah, zakah and hajj | salah, sleep and hajj | zakah, games and sawm
@ Hold up five fingers. Say one pillar for each finger.
+
- 🏗️ | Why pillars? If one pillar is missing, a house is weak. The other good deeds are like the walls, the windows and the roof.
- 🔢 | Some pillars are for every day, like prayer. One is for each year, like fasting. One is for once in a lifetime: hajj.
- 🧠 | Shahadah is on our tongue, salah is with our body, and zakah is with our money. Sawm is about what we leave, and hajj uses all of them.
3 Which pillar is done once in a lifetime? | Hajj | Salah | Sawm
3 Which pillar do we do with our money? | Zakah | Sawm | Shahadah
3 What are other good deeds like? | The walls and the roof of the house | The road | Nothing

== shahadah | Shahadah | ☝️ | The words that make us Muslim
- ☝️ | Shahadah is the first pillar. It means to believe in your heart and to say it.
d shahadah | These words are the shahadah.
- 💚 | The first part says: we worship nobody but Allah.
- 🌙 | The second part says: Muhammad ﷺ is the Messenger of Allah. So we follow what he taught us.
- 👂 | You can hear the shahadah in the call to prayer, every day.
! order | Put the shahadah in order. | ☝️ I say and believe > 🤲 that nobody should be worshipped but Allah > 🌙 and that Muhammad is the Messenger of Allah
1 Which pillar is first? | ☝️ shahadah | 🕋 hajj | 💰 zakah
1 Who is the Messenger of Allah? | 🌙 Muhammad | 👑 a king | 👨‍🏫 my teacher
2 Where can you hear the shahadah each day? | 📢 In the call to prayer | 📺 On television | 🔔 In the school bell
2 The shahadah says we worship only who? | Allah | the Prophet | the angels
3 Shahadah means to say it and to do what? | To believe it in your heart | To write it on the wall | To sing it loudly
@ Say the shahadah with a grown-up, slowly, three times.
+
- 🔑 | La ilaha means: nothing should be worshipped. Illallah means: except Allah. First we say no to all false gods, and then yes to Allah.
- 👣 | The second part means that we believe what the Prophet ﷺ told us, do what he asked, and worship Allah in the way he showed.
- 🌍 | When a person wants to become a Muslim, they say these words and believe them. That is all they need to begin!
3 What does illallah mean? | Except Allah | Good morning | Thank you
3 How does someone become a Muslim? | They believe and say the shahadah | They buy a book | They travel to Makkah
3 What comes first in the shahadah? | Saying no to all false gods | A dua for food | The name of a month

== salah | Salah | 🤲 | We pray five times a day
- 🤲 | Salah is the second pillar. It is how we talk to Allah and thank Him.
- 🖐️ | Muslims pray five times every day.
- 🕋 | All over the world, Muslims face the Kaaba when they pray.
v 2:43 | Pray, give zakah, and bow with those who bow.
h river | Praying five times is like washing in a river five times a day. It washes our mistakes away.
! tap | When do we talk to Allah in salah? Tap the five prayers. | 🌅 Fajr; ☀️ Dhuhr; 🌤️ Asr; 🌇 Maghrib; 🌙 Isha | 🍽️ Lunch; ⚽ Playtime
1 How many times a day do we pray? | 🖐️ five | ☝️ one | 🔟 ten
1 In salah, who do we talk to? | 🤲 Allah | 👨‍🏫 a teacher | 🧒 a friend
2 Which pillar is salah? | the second | the fourth | the fifth
2 What do we face when we pray? | 🕋 the Kaaba | ☀️ the sun | 🌊 the sea
3 The Prophet said that five prayers are like what? | washing in a river five times | eating five dates | climbing five hills
@ Pray one prayer today next to someone in your family.
+
- ⏳ | The first thing Allah will ask us about on the Last Day is our prayer.
- 🛡️ | The Quran says that prayer keeps us away from bad deeds. If I stand in front of Allah five times a day, I don't want to do wrong in between.
- 👦 | The Prophet ﷺ told parents to teach their children to pray when they are seven years old.
3 What will we be asked about first? | Our prayer | Our school marks | Our toys
3 From what does prayer keep us away? | From bad deeds | From good friends | From rain
3 At what age should children be taught to pray? | Seven | Twenty | Two
~ Jami' at-Tirmidhi 413 (the first question), Quran 29:45, Sunan Abi Dawud 495 (seven years old); graded sahih and hasan sahih by al-Albani

== zakah | Zakah | 💰 | We share what Allah gave us
- 💰 | Zakah is the third pillar. Allah gave some people a lot, and some people a little.
- 🎁 | Each year, a grown-up who has enough money gives a small part of it to people in need.
h zakat | Zakah is taken from people who have a lot and given to people who are poor.
- 🍞 | You can give, too! Sharing food, toys or coins is called sadaqah.
- 😊 | Even a kind word or a smile is sadaqah.
! sort | Is it giving or keeping? | Giving: 🍞 sharing bread; 🪙 coins for the poor; 🧸 giving a toy; 😊 a smile | Keeping: 🍬 hiding sweets; 🙅 saying mine
1 What is zakah? | 🎁 giving to people in need | 🛌 sleeping early | 🏃 running fast
1 Which one is sharing? | 🍞 giving a friend some bread | 🍬 hiding the sweets | 🚪 shutting the door
2 Who must give zakah? | A grown-up who has enough money | A baby | A person who has nothing
2 What can children give? | sadaqah, like food or a smile | nothing at all | only gold
3 How often is zakah on money given? | once a year | once an hour | once in a lifetime
@ Make a sadaqah jar. Put in one coin, or do one kind thing, every day this week.
~ Quran 2:43, 9:60 (who receives zakah), Sahih Muslim 1009 (a good word is sadaqah)
+
- 🧮 | Zakah on money is one part out of forty. If you have 40 dollars, it is 1 dollar. People pay it when they have had enough money for a whole year.
- 🧼 | The word zakah means to grow and to be clean. Giving cleans our money and our heart.
- 👥 | The Quran names eight groups who may receive it, such as the poor, people in debt and travellers in need.
3 Zakah on 40 dollars is... | 1 dollar | 20 dollars | 40 dollars
3 What does the word zakah mean? | To grow and to be clean | To take | To run
3 How many groups can receive zakah? | Eight | One | A hundred
~ Quran 9:60 and 9:103, Sunan Abi Dawud 1573 (one part out of forty; graded sahih by al-Albani)

== sawm | Sawm | 🌙 | We fast in the month of Ramadan
- 🌙 | Sawm is the fourth pillar. It means fasting in the month of Ramadan.
- 🌅 | From dawn until sunset, grown-ups who are fasting don't eat or drink.
v 2:183 | Allah asked us to fast, so that we learn to be good and remember Him.
- 🤒 | People who are sick or travelling can fast on other days. Young children don't have to fast.
- 😌 | When we fast, we also try hard not to shout, fight or say mean words.
! sort | We are fasting. Do we do it in the day? | Yes, please: 🤲 pray; 📖 read Quran; 🤝 help at home; 😊 be kind | Not in the day: 🍕 eat lunch; 🥤 drink juice
1 In which month do we fast? | 🌙 Ramadan | 🎂 my birthday month | ❄️ January
1 What do fasting people not do in the day? | 🍽️ eat | 🤲 pray | 😊 smile
2 When does the fast end each day? | 🌇 at sunset | 🕛 at noon | 🌅 at sunrise
2 Who does not have to fast? | A person who is sick | A healthy grown-up at home | Nobody
3 Why did Allah ask us to fast? | So we learn to be good and remember Him | So we save money | So we sleep all day
@ Try a mini fast with your family: no snacks from one prayer to the next.
~ Quran 2:183 to 2:187, Sahih al-Bukhari 1903 and 1904 (good behaviour when fasting)
+
- 🎯 | The Quran gives the reason for fasting: so that we learn taqwa. If I can leave food for Allah, I can leave bad things, too.
- 🚪 | There is a gate in Jannah called ar-Rayyan. Only people who fasted go in through it.
- 🗣️ | If someone wants to fight with you while you fast, say: I am fasting.
3 What is the gate for people who fast called? | Ar-Rayyan | Al-Buraq | Al-Aqsa
3 What do we learn from fasting, says the Quran? | Taqwa | Cooking | Swimming
3 Someone is rude while you are fasting. What do you say? | I am fasting | Go away | I will tell on you
~ Sahih al-Bukhari 1896 (ar-Rayyan), 1894 (I am fasting), Quran 2:183

== hajj | Hajj | 🕋 | The big trip to Makkah
- 🕋 | Hajj is the fifth pillar. It is a trip to the Kaaba in Makkah.
- ☝️ | A grown-up goes once in their life, if they are healthy and have enough money.
- 🤍 | Men wear two plain white cloths. Rich or poor, everyone looks the same.
- 🚶 | They walk around the Kaaba seven times. They stand and pray at Arafah.
v 22:27 | Allah told Prophet Ibrahim to call people to hajj. They come from every far place.
! match | Match them. | 🕋 the Kaaba = 🚶 walk around it seven times; ⛰️ Arafah = 🤲 stand and pray; 🤍 white cloths = 👕 what men wear; 🕌 Makkah = 🐪 the city we visit
1 Where do people go for hajj? | 🕋 Makkah | 🏖️ the beach | 🎡 the fair
1 What do people walk around? | 🕋 the Kaaba | 🌳 a tree | 🏫 a school
2 How many times do they walk around it? | seven | two | twenty
2 How many times in life must we go, if we can? | once | every week | every month
3 Why do the white cloths matter? | Everyone looks the same, rich or poor | They are warm for snow | They cost a lot
@ Walk around a table seven times and say: Allahu Akbar, Allah is the greatest.
~ Quran 3:97 (hajj is for those who are able), 22:26 to 22:29, Sahih Muslim 1218 (how the Prophet made hajj)
+
- 🔄 | Walking around the Kaaba seven times is called tawaf. The white clothes are called ihram.
- 🗣️ | On the way, everyone calls: labbayk Allahumma labbayk. It means: here I am, O Allah, here I am!
- 👶 | The Prophet ﷺ said that a person whose hajj is accepted goes home as clean from wrong deeds as a newborn baby.
3 What is tawaf? | Walking around the Kaaba | Drinking Zamzam | Throwing stones
3 What does labbayk Allahumma labbayk mean? | Here I am, O Allah | Goodbye, Makkah | Open the door
3 How does a person go home after an accepted hajj? | Clean, like a newborn baby | Rich | Taller
~ Sahih al-Bukhari 1521 (like a newborn), 1549 (labbayk)

# faith | What we believe | 💚 | The six articles of faith, called iman

== six | Six things we believe | 💚 | What is iman?
- 💚 | Iman means faith. It is what we believe in our hearts.
- 🔢 | We believe in six things. Let's say them together!
- ☝️ | We believe in Allah, in His angels and in His books.
- 🌙 | We believe in His messengers, in the Last Day and in Qadar, the plan of Allah.
h jibril | The angel Jibril asked: what is faith? The Prophet told him these six things.
! tap | Tap the six things we believe in. | ☝️ Allah; ✨ the angels; 📚 His books; 🌙 His messengers; ⚖️ the Last Day; 🗓️ the plan of Allah | 🧚 fairies; 🐉 dragons
1 How many things are in our faith? | 6️⃣ six | ✌️ two | 🔟 ten
1 Where do we keep our iman? | 💚 in our hearts | 🎒 in a bag | 📦 in a box
2 What does iman mean? | faith | food | a friend
2 Which one do we believe in? | the angels | fairies | dragons
3 Who asked the Prophet about faith? | The angel Jibril | A king | A trader
@ Count the six on your fingers with someone at home.
+
- 🤍 | Jibril came to the Prophet ﷺ looking like a man, in very white clothes. He asked: what is Islam? What is iman? What is ihsan?
- 💚 | Ihsan means to worship Allah as if you see Him. You can't see Him, but He sees you.
- 📊 | Iman goes up when we do good and down when we do wrong. We can make it grow!
3 What is ihsan? | Worshipping Allah as if you see Him | Giving money | Travelling far
3 How can iman grow? | By doing good | By sleeping more | It never changes
3 How did Jibril look when he came with these questions? | Like a man in very white clothes | Like a bird | Like a light in the sky
~ Sahih Muslim 8 (the hadith of Jibril), Quran 8:2 (faith grows)

== allah | We believe in Allah | ☝️ | He sees, He hears and He knows
- 👀 | We can't see Allah in this life, but He always sees us.
- 👂 | Allah hears everything, even a whisper.
- 🧠 | Allah knows everything, even what is in your heart.
v 42:11 | Nothing is like Allah. He hears everything and He sees everything.
- 🌸 | Allah has beautiful names. Ar-Rahman means the Most Merciful. Al-Khaliq means the Creator.
! match | Match the name with its meaning. | 💚 Ar-Rahman = 🤗 the Most Merciful; 🌍 Al-Khaliq = 🌳 the Creator; 👂 As-Sami = 🔊 He hears everything; 👀 Al-Basir = 🔍 He sees everything
1 Can Allah hear a whisper? | 👂 Yes, He hears everything | 🙉 No, never | 🌙 Only at night
1 You are alone. Who sees you? | 👀 Allah | 🙈 nobody at all | 🧸 my toy
2 What does Ar-Rahman mean? | the Most Merciful | the Creator | the King
2 What does Al-Khaliq mean? | the Creator | the Most Merciful | the Hearer
3 What do we say about how Allah looks? | Nothing is like Him | He looks like the sun | He looks like a king
@ Do one good thing in secret today. Allah will see it.
~ Quran 6:103 (eyes can't see Him), 59:22 to 59:24 and 42:11 (His names)
+
- 🔭 | We can't see Him, but we see what He does. You can't see the wind either, but you see the leaves move.
- 🚫 | We don't draw Allah or imagine how He looks. Nothing is like Him.
- 🌙 | In Jannah, the believers will see their Lord, as clearly as we see the full moon. That is the greatest gift of all.
3 Do we make a picture of Allah in our mind? | No, nothing is like Him | Yes, a king | Yes, a light bulb
3 Who will see Allah? | The believers, in Jannah | Everyone, tomorrow | Only astronauts
3 How do we know about something we can't see, like wind? | We see what it does | We guess | We don't
~ Sahih al-Bukhari 554 (like the full moon), Quran 75:22 and 75:23

== angels | We believe in the angels | ✨ | They always obey Allah
- ✨ | Allah made the angels from light. We can't see them, but they are real.
h light | The angels were made from light.
- ✅ | Angels never disobey Allah. They do everything He tells them.
- 📖 | The angel Jibril brought the Quran to Prophet Muhammad ﷺ.
v 82:10,82:11,82:12 | Angels watch over us and write down what we do.
! sort | What would the angels write as good? | Good: 🤝 helping Mum; 🗣️ telling the truth; 🍎 sharing; 🤲 praying | Not good: 👊 hitting; 🤥 lying
1 What did Allah make the angels from? | ✨ light | 🧱 bricks | 💧 water
1 Do angels obey Allah? | ✅ Yes, always | ❌ No, never | 🤷 Sometimes
2 Who brought the Quran to the Prophet? | The angel Jibril | A bird | A trader
2 What do the angels write down? | What we do | What we eat for lunch | The weather
3 Can we see the angels around us? | No, but we believe in them | Yes, every day | Yes, with glasses
@ Do three good things today for the angels to write down.
~ Quran 2:97 (Jibril brought the Quran), 66:6 (angels don't disobey Allah)
+
- 📋 | Some angels have special jobs. Jibril brings the words of Allah. Mikail is given charge of the rain. Israfil will blow the horn on the Last Day.
- 📖 | Some angels go around looking for people who remember Allah, and they sit with them.
- ✨ | Angels don't eat, drink or get tired. They are many, many more than all people.
3 Which angel brings the words of Allah? | Jibril | Israfil | Malik
3 What will Israfil do? | Blow the horn | Write books | Bring rain
3 Whom do some angels look for? | People who remember Allah | People who are loud | Kings
~ Sahih al-Bukhari 6408 (angels who look for them). The jobs of Mikail and Israfil are told in the books of tafsir.

== books | We believe in the books of Allah | 📚 | He sent books to guide people
- 📚 | Allah sent books to His messengers. The books tell people what is right.
- 📜 | He gave the Tawrah to Musa and the Zabur to Dawud, peace be upon them.
- 📜 | He gave the Injil to Isa, peace be upon him.
- 📖 | He gave the Quran to Prophet Muhammad ﷺ. It is the last book, and Allah keeps it safe.
v 3:3 | Allah sent down the Quran. Before it, He sent down the Tawrah and the Injil.
! match | Which book did Allah give to each? | 📖 Quran = 🌙 Muhammad; 📜 Tawrah = 🌊 Musa; 🎶 Zabur = ⛰️ Dawud; 📗 Injil = 🌴 Isa
1 What did Allah send to guide us? | 📚 books | 🎈 balloons | 🚗 cars
1 Which is the last book from Allah? | 📖 the Quran | 📰 the newspaper | 📒 my notebook
2 Who was given the Quran? | Muhammad | Musa | Isa
2 Who was given the Tawrah? | Musa | Muhammad | Dawud
3 Who was given the Zabur? | Dawud | Isa | Musa
@ Name the four books with a grown-up. Which one do you have at home?
~ Quran 5:44 and 5:46 (Tawrah and Injil), 17:55 (Zabur), 15:9 (Allah guards the Quran)
+
- 📜 | The scrolls of Ibrahim are named in the Quran, too. So we know the names of five: the scrolls, the Tawrah, the Zabur, the Injil and the Quran.
- ✍️ | People changed parts of the older books. Allah promised to keep the Quran the way it came down.
- 🧒 | Millions of people, even children, know the whole Quran by heart. That is one way Allah keeps it safe.
3 Which prophet was given scrolls? | Ibrahim | Yunus | Yusuf
3 What happened to the older books? | People changed parts of them | Nothing | They were never written
3 What is one way Allah keeps the Quran safe? | People learn it by heart | It is locked in a box | Only one person has it
~ Quran 87:18 and 87:19 (the scrolls), 2:79, 15:9

== messengers | We believe in the messengers | 🌙 | They taught people about Allah
- 🌙 | Allah chose special people to teach others. We call them prophets and messengers.
- 1️⃣ | The first prophet was Adam. The last is Muhammad ﷺ.
- 🔢 | The Quran names 25 of them. There were many more.
v 21:25 | Every messenger taught the same thing: worship only Allah.
- 💚 | We love all the prophets. After each name we say: peace be upon him.
! order | Who came first? Put them in order. | 🌱 Adam > 🚢 Nuh > 🕋 Ibrahim > 🌊 Musa > 🌴 Isa > 🌙 Muhammad
1 Who was the first prophet? | 🌱 Adam | 🌙 Muhammad | 🌊 Musa
1 Who is the last prophet? | 🌙 Muhammad | 🌱 Adam | 🚢 Nuh
2 What did all the messengers teach? | Worship only Allah | How to build cars | How to be rich
2 How do we feel about the prophets? | We love all of them | We love only one | We forget them
3 How many prophets does the Quran name? | 25 | 3 | 100
@ Pick one prophet. Read about him in The prophets.
~ Quran 33:40 (Muhammad is the last), 2:285, 4:164 (some are named, and some are not)
+
- 💪 | Five messengers were the most patient of all: Nuh, Ibrahim, Musa, Isa and Muhammad ﷺ.
- 🗺️ | Every people had a messenger who spoke their own language, so that they could understand.
- ⭐ | Prophets were people like us. They ate, slept, got married and felt sad. But they were the best people, and Allah guided them.
3 Which of these was one of the five most patient messengers? | Nuh | Qarun | Luqman
3 Why did messengers speak the language of their people? | So that people could understand | It was a rule in schools | They didn't
3 Were the prophets gods? | No, they were the best of people | Yes | Only some
~ Quran 14:4 (their language), 33:7 and 46:35 (the five), 25:20 (they ate food)

== lastday | We believe in the Last Day | ⚖️ | A day when everything is made fair
- 🌍 | One day this world will end. Allah will bring everyone back to life.
- ⚖️ | On that day, Allah will be fair to everyone. No good deed will be lost.
v 99:7,99:8 | Whoever does a tiny bit of good will see it. Whoever does a tiny bit of bad will see it.
- 🏞️ | Allah promises Jannah to those who believe and do good. It is a garden where nobody is ever sad.
- 🤲 | If we do something wrong, we say sorry to Allah. He loves to forgive.
! sort | Which ones help us on the Last Day? | Good deeds: 🤲 praying; 🍞 feeding someone; 🗣️ telling the truth; 🙏 saying sorry | Bad deeds: 😠 being mean; 🤥 lying
1 What is Jannah? | 🏞️ a beautiful garden | 🏫 a school | 🏬 a shop
1 Will Allah forget a small good deed? | ❌ No, never | ✅ Yes, always | 🤷 Sometimes
2 On the Last Day, how will Allah treat people? | He will be fair to everyone | He will be fair to some | He will not look
2 If you do something wrong, what should you do? | Say sorry to Allah and stop | Hide it | Do it again
3 Who does Allah promise Jannah to? | Those who believe and do good | Those who have a lot of money | Those who run fast
@ Do one tiny good deed today. Even a very small one counts!
~ Quran 21:47 (nobody is treated unfairly), 2:82 and 35:34 (Jannah), 39:53 (Allah forgives)
+
- 📖 | On that day everyone gets their book, with everything they did. Those who did good get it in their right hand, and they are so happy!
- ⚖️ | Then the deeds are put on scales. A good word, a smile, a prayer: all of it has weight.
- 🤫 | Nobody knows when the Last Day will be, not even the prophets. Someone asked about it, and the Prophet ﷺ said: what have you prepared for it?
3 In which hand do the good people get their book? | The right hand | The left hand | Both feet
3 Who knows when the Last Day will be? | Only Allah | Scientists | The prophets
3 What did the Prophet ﷺ ask the man? | What have you prepared for it? | How old are you? | Where do you live?
~ Quran 69:19 (the right hand), 7:187 (only Allah knows), Sahih al-Bukhari 3688 (what have you prepared)

== qadar | We believe in Qadar | 🗓️ | Allah has a plan
- 🗓️ | Qadar means that Allah has a plan. He knows everything before it happens.
v 54:49 | Allah made everything with a plan.
- 🌧️ | Sometimes nice things happen, and sometimes hard things happen. Allah knows why, even when we don't.
- 💪 | We still make choices. So we try our best, and then we trust Allah.
- 💚 | When it is good, we say alhamdulillah. When it is hard, we are patient.
! match | What do we do? | 🎁 Something good happens = 😊 say alhamdulillah; 🌧️ Something hard happens = 💪 be patient; 📝 Before a test = 📚 study, then trust Allah
1 Who knows what will happen tomorrow? | ☝️ Allah | 📺 the television | 🐈 a cat
1 Something good happens. What do we say? | 😊 alhamdulillah | 😴 good night | 😠 go away
2 What do we do when something is hard? | We are patient and ask Allah to help | We hit someone | We stop praying
2 Allah has a plan. Do we still try our best? | Yes, we try and then trust Allah | No, we just sleep | Only on Friday
3 What does Qadar mean? | Allah knows and plans everything | A kind of food | A city far away
@ Tell someone about a hard day that got better.
~ Quran 57:22, 9:51, Sahih Muslim 2664 (try your best and ask Allah for help)
+
- 🪜 | Four things belong to Qadar: Allah knows everything, He wrote it down, it happens only if He wills, and He made everything.
v 2:216 | Allah knows, and you don't know. Something you don't like may be good for you.
- 🐪 | A man asked: should I tie my camel, or trust Allah? The Prophet ﷺ said: tie it, and trust Allah.
3 What does tie your camel teach us? | Do your part, then trust Allah | Never travel | Camels run fast
3 You studied hard, but the test went badly. What do you think? | Allah knows best, and I will try again | It is all over | Trying is useless
3 Which of these belongs to Qadar? | Allah wrote everything down | Luck | The stars
~ Jami' at-Tirmidhi 2517 (tie it and trust; graded hasan by al-Albani), Quran 2:216

# names | The names of Allah | 🌸 | His beautiful names and what they mean

== names99 | Beautiful names | 🌸 | Allah tells us His names
- 🌸 | Allah has the most beautiful names. Each name teaches us something about Him.
h ninetynine | Allah has ninety-nine names.
v 7:180 | The best names belong to Allah. So use them when you call Him.
- 🤲 | Do you need food? Say: O Provider! Did you make a mistake? Say: O Forgiver!
! match | Which name do you use? | 🍞 I need food = Ar-Razzaq, the Provider; 😔 I made a mistake = Al-Ghafur, the Forgiver; 🧠 I want to learn = Al-Alim, the All-Knowing
1 Who has the most beautiful names? | Allah | A king | The moon
1 What does each name teach us about? | 🌸 Allah | 🗺️ A country | 🐾 An animal
2 How many names does the hadith tell us about? | Ninety-nine | Five | Twelve
2 When can we use the names of Allah? | 🤲 When we ask Him for something | 😴 Only when we sleep | 🙅 Never
3 You made a mistake. Which name fits best? | Al-Ghafur, the Forgiver | Ar-Razzaq, the Provider | Al-Khaliq, the Creator
@ Pick one name of Allah with your family. Use it in a dua tonight.
~ Sahih al-Bukhari 2736, Quran 59:22 to 59:24
+
- 📚 | We know the names of Allah only from the Quran and the hadith. We don't make up new names for Him.
- 💡 | Learning a name has three steps: say it, understand it, and live by it. If Allah is kind, I try to be kind, too.
- 🚫 | The names are perfect, like Allah. A person can be kind, but nobody is kind the way Allah is.
3 Where do we learn the names of Allah? | From the Quran and the hadith | We make them up | From the stars
3 What is the last step in learning a name? | To live by it | To write it in gold | To forget it
3 A person can be kind. How is Allah different? | His kindness is perfect and has no end | He is kind only on Friday | He is kind only to rich people

== rahman | Ar-Rahman, the Most Merciful | 💗 | His mercy is everywhere
- 💗 | Ar-Rahman means the Most Merciful. Mercy is kindness and care.
- 🌧️ | Allah sends rain for everyone. He gives food to people, birds and fish.
h hundred | Allah made mercy in a hundred parts. He sent only one part to the earth.
- 🐎 | From that one part, mothers love their babies, and a horse lifts its foot so it won't hurt its little one.
v 1:3 | We say these two names every time we read Al-Fatihah: Ar-Rahman, Ar-Raheem.
! tap | Where can you see the mercy of Allah? | 🌧️ rain; 🤱 a mother's love; 🍎 food; ☀️ sunshine | 😠 being mean; 🥊 a fight
1 What does Ar-Rahman mean? | 💗 The Most Merciful | 🏃 The fastest | 📏 The tallest
1 What does Allah send so that plants can grow? | 🌧️ rain | 🍬 sweets | 🧸 toys
2 How many parts of mercy did Allah send to the earth? | One | A hundred | None
2 Why does a horse lift its foot? | So it won't hurt its little one | To dance | To wave to us
3 Where are the other ninety-nine parts of mercy? | Allah has kept them with Him | They are lost | They are in the sea
@ Show mercy today. Help someone who is smaller than you.
~ Sahih Muslim 2752 (the whole hadith), Quran 1:1 to 1:3
+
- 🗓️ | The hadith says that Allah keeps the ninety-nine parts for the Day of Judgement. That is how much mercy we can hope for!
- 📖 | A whole surah has this name. Surah Ar-Rahman asks again and again: which of your Lord's gifts will you say is not true?
- 💞 | Ar-Rahman and Ar-Raheem both come from the Arabic word rahmah, which means mercy.
3 When will Allah use the ninety-nine parts of mercy? | On the Day of Judgement | Last year | In the winter
3 Which Arabic word means mercy? | rahmah | kitab | shams
3 What does Surah Ar-Rahman ask us about again and again? | The gifts of our Lord | The names of cities | The number of stars

== khaliq | Al-Khaliq, the Creator | 🎨 | He makes things from nothing
- 🎨 | Al-Khaliq means the Creator. Allah makes things from nothing.
- 🪵 | A carpenter needs wood to make a chair. Allah doesn't need anything. He says be, and it is!
- 🦋 | Look at a butterfly's wings. Look at the stripes on a zebra. Allah made each one.
- 👆 | Look at the lines on your finger. Nobody else has the same ones!
v 59:24 | He is Allah, the Creator. He gives everything its shape. The best names are His.
! sort | Who needs something first? | Allah made it from nothing: 🌌 the sky; 🌍 the earth; ⭐ the stars | A person used something Allah made: 🪑 a chair from wood; 🍞 bread from wheat; 🧣 a scarf from wool
1 What does Al-Khaliq mean? | 🎨 The Creator | 🛌 The one who sleeps | 🏪 The seller
1 Who made the stripes on a zebra? | Allah | A painter | The zebra's mother
2 What does a carpenter need to make a chair? | 🪵 wood | ☁️ clouds | 🌙 the moon
2 What does Allah need to make something? | Nothing at all | Wood and nails | A lot of helpers
3 What does Allah say when He wants something to be? | Be! | Please! | Wait!
@ Look closely at a leaf, a shell or your finger. What do you see?
~ Quran 59:24, 36:82 (He says be, and it is)
+
- 🧱 | Al-Khaliq is the Creator, Al-Bari brings things into being, and Al-Musawwir gives each thing its shape. All three names are in the last verse of Surah Al-Hashr.
- 🔬 | The Quran asks us to look and think: at the camel, the sky, the mountains and the earth. Science helps us see how carefully Allah made them.
- ♻️ | Everything Allah made has a purpose. So we don't waste it or spoil it.
3 What does Al-Musawwir mean? | The One who gives things their shape | The One who sells | The One who travels
3 What does the Quran ask us to do with the sky and the mountains? | Look at them and think | Paint over them | Be afraid of them
3 Which surah ends with these three names? | Al-Hashr | Al-Fil | An-Nas
~ Quran 88:17 to 88:20 (look at the camel, the sky, the mountains and the earth)

== razzaq | Ar-Razzaq, the Provider | 🍞 | He gives us what we need
- 🍞 | Ar-Razzaq means the Provider. Allah gives us everything we need.
- 🌾 | Think about bread. Allah sends rain, the wheat grows, a farmer picks it and a baker bakes it.
v 11:6 | Allah gives food to every creature on the earth.
v 51:58 | Allah is the Provider. He is strong.
- 🐦 | A bird leaves its nest hungry in the morning. It comes back full at night. It works, and Allah provides.
! order | How do we get bread? | 🌧️ Allah sends rain > 🌾 The wheat grows > 🚜 The farmer picks it > 🍞 The baker makes bread
1 What does Ar-Razzaq mean? | 🍞 The Provider | 🌊 The swimmer | 🎨 The painter
1 Who gives food to the animals? | Allah | The clouds | Nobody
2 What does a bird do in the morning? | 🐦 It goes out to look for food | 😴 It waits in bed | 📺 It watches TV
2 What does wheat need to grow? | 🌧️ rain | 🎵 music | 🧦 socks
3 What do we learn from the bird? | Work, and trust Allah | Stay at home | Take food from others
@ Before you eat, name three people who helped bring your food. Then thank Allah.
~ Jami' at-Tirmidhi 2344 (the bird that leaves hungry and comes back full; graded sahih by al-Albani)
+
- 🎁 | What Allah gives us is called rizq. Rizq is more than food and money. Health, family, friends and knowledge are rizq, too.
- 🤝 | Rizq should be halal. We earn it honestly, without cheating or stealing.
- 🌱 | Trusting Allah while you do your part is called tawakkul. The bird has tawakkul, and it still flies out to look.
3 Which of these is rizq? | All of these: health, food and friends | Only money | Only food
3 What is tawakkul? | Doing your part and trusting Allah | Doing nothing | Asking for more toys
3 How should we earn our rizq? | In an honest, halal way | In the fastest way, even by cheating | By taking it from others

== alim | Al-Alim, the All-Knowing | 🧠 | He knows every leaf that falls
- 🧠 | Al-Alim means the One who knows everything.
v 6:59 | Not one leaf falls without Allah knowing it.
- 🌊 | He knows every fish in the sea, every ant in the ground and every star in the sky.
- 💭 | He knows what you did yesterday, and what you are thinking now.
v 2:32 | The angels said: we know only what You taught us. You know everything.
! tap | What does Allah know? | 🍂 every leaf; 🐟 every fish; 💭 my thoughts; 🗓️ what comes tomorrow
1 What does Al-Alim mean? | 🧠 The One who knows everything | 🦁 The One who roars | 🚶 The One who walks
1 Does Allah know when a leaf falls? | 🍂 Yes, every leaf | Only big leaves | No
2 Who taught the angels? | Allah | A teacher at school | Nobody
2 Can we hide a secret from Allah? | No, He knows it | Yes, under the bed | Yes, at night
3 Why is it good that Allah knows everything? | He knows when I need help | He can win a quiz | He can tell my secrets to my friends
@ Catch or find a leaf. Say: Allah knew this leaf would fall.
~ Quran 6:59, 2:32, 67:13 and 67:14 (He knows what is in our hearts)
+
- 🤔 | Has a friend blamed you for something you didn't do? Allah knows the truth. That can make you feel calm.
- 🕵️ | When you do something good and nobody sees it, Allah sees it. When you are about to do something wrong, He sees that, too.
- 📖 | All we know is what Allah let us learn. So clever people are humble, and they keep asking: my Lord, increase me in knowledge.
3 You did a good deed and nobody saw it. Is it lost? | No, Allah knows about it | Yes, it doesn't count | Yes, unless you tell everyone
3 How do people with real knowledge behave? | They are humble and keep learning | They laugh at others | They stop asking
3 Which dua from the Quran asks for knowledge? | My Lord, increase me in knowledge | My Lord, give me a car | My Lord, make me famous

== ghafur | Al-Ghafur, the Forgiver | 🤍 | He forgives again and again
- 🤍 | Al-Ghafur means the One who forgives a lot.
- 😔 | Everyone makes mistakes. Allah loves it when we come back and say sorry.
v 39:53 | Don't give up hope! Allah forgives all wrong things. He is the Forgiver.
- 🗣️ | We say: astaghfirullah. It means: I ask Allah to forgive me.
! order | I did something wrong. What do I do? | ✋ Stop doing it > 😔 Feel sorry > 🤲 Say astaghfirullah > 💪 Try not to do it again
- 🧹 | If we hurt a person, we say sorry to that person, too, and we fix what we can.
1 What does Al-Ghafur mean? | 🤍 The One who forgives | 🏃 The One who runs away | 🔨 The builder
1 Who makes mistakes? | Everyone | Only babies | Only grown-ups
2 What does astaghfirullah mean? | I ask Allah to forgive me | Good morning | I am hungry
2 You broke your sister's toy. What do you do? | 🧸 Say sorry and help fix it | 🙈 Hide it | 🤥 Say the cat did it
3 What does Allah tell people who did many wrong things? | Don't give up hope | It is too late | Go away
@ Is there someone you should say sorry to? Do it today.
~ Quran 39:53, Sahih al-Bukhari 6307 (the Prophet asked for forgiveness more than seventy times a day)
+
- 🔢 | The Prophet ﷺ asked Allah to forgive him more than seventy times in one day. If he did that, how much more should we!
- 🧭 | Turning back to Allah is called tawbah. It has four parts: stop, be sorry, plan not to do it again, and put right what you did to others.
- ⚠️ | Tawbah is not a trick. Saying sorry while planning to do it again is not real tawbah.
3 What is tawbah? | Turning back to Allah | A kind of food | A trip to Makkah
3 You took a friend's pencil. What does tawbah need? | Give it back and be sorry | Only say sorry in your head | Buy a new one for yourself
3 How often did the Prophet ﷺ ask for forgiveness? | More than seventy times a day | Once a year | Only when he was sick

== wadud | Al-Wadud, the Most Loving | 💖 | Allah loves those who do good
- 💖 | Al-Wadud means the Most Loving. Allah loves the people who believe and do good.
v 85:14 | He is the Forgiving and the Loving.
- 🎁 | How does Allah show His love? He gives us life, a family, food and the Quran.
- 🌟 | Allah loves people who are fair, patient, clean and kind.
- 🫶 | How do we show that we love Allah? We pray, we thank Him and we are good to others.
! tap | Whom does Allah love? | 🧼 people who are clean; ⏳ people who are patient; ⚖️ people who are fair; 🤝 people who help | 🥊 people who hurt others; 🤥 people who cheat
1 What does Al-Wadud mean? | 💖 The Most Loving | 🐘 The biggest animal | 🧊 The coldest
1 What is a gift from Allah? | 👪 my family | 😠 a fight | 🗑️ rubbish
2 How can we show that we love Allah? | 🤲 We pray and do good | 😴 We sleep all day | 🙉 We don't listen
2 What do we say to thank Allah? | Alhamdulillah | Goodbye | Hurry up
3 Which two names are together in this verse? | The Forgiving and the Loving | The First and the Last | The King and the Judge
@ Tell someone in your family: I love you for the sake of Allah.
~ Quran 85:14, 3:146 (the patient), 5:42 (the fair), 2:222 (those who keep clean), Sahih al-Bukhari 3209
+
- 📣 | A hadith tells us: when Allah loves someone, He tells Jibril. Jibril loves them, and tells all the angels. Then people love them, too.
- 🧲 | Love goes two ways. The Quran says: if you love Allah, then follow the Prophet, and Allah will love you.
- 🌧️ | A hard day doesn't mean that Allah has stopped loving you. The prophets had very hard days, and Allah loved them the most.
3 When Allah loves someone, whom does He tell first? | Jibril | The birds | A king
3 The Quran says: if you love Allah, then... | follow the Prophet | buy many things | stay alone
3 You have a hard day. What does it mean? | Allah still cares about me | Allah doesn't love me | I should stop praying
~ Sahih al-Bukhari 3209 (Allah tells Jibril), Quran 3:31

== qarib | Al-Qarib, the Near | 🤲 | He is close when we call
- 🤲 | Al-Qarib means the One who is near. You don't have to shout. Allah hears you.
v 2:186 | When people ask about Me, I am near. I answer the one who calls Me.
- 🌙 | You can talk to Allah in the morning, at night, at school or in bed.
- 🧕 | You can use your own words and your own language. Allah understands every language.
v 57:4 | Allah is with you, wherever you are. He knows and sees you.
! tap | Where can you make a dua? | 🏠 at home; 🚗 in the car; 🏫 at school; 🛏️ in bed | 🚽 on the toilet
1 What does Al-Qarib mean? | The Near | The Far | The Small
1 Can Allah hear a whisper? | 👂 Yes | No | Only at night
2 Which languages does Allah understand? | 🌍 All of them | Only Arabic | Only English
2 What does Allah do when we call Him? | He answers | He gets tired | He goes away
3 Do we need another person to carry our dua to Allah? | No, we ask Him ourselves | Yes, a king | Yes, a star
@ Make a dua in your own words tonight. Tell Allah about your day.
~ Quran 2:186, 57:4, 50:16. Being with us means that He sees, hears and helps us.
+
- 🎯 | Allah answers in the best way. He may give what we ask for, or keep a bad thing away, or save something better for the Last Day.
- 🧎 | The Prophet ﷺ said that a person is nearest to Allah in sujud. So make a lot of dua there.
- ⏰ | Good times for dua are the last part of the night, between the adhan and the prayer, and while you are fasting.
3 When is a person nearest to Allah? | 🧎 In sujud | 🏃 While running | 🍽️ While eating
3 You asked for something and didn't get it. What may have happened? | Allah kept something better for me | Allah didn't hear me | Allah forgot me
3 Which is a special time for dua? | Between the adhan and the prayer | During a film | Only on my birthday
~ Musnad Ahmad (three ways a dua is answered), Sahih Muslim 482 (nearest in sujud), Sunan Abi Dawud 521 (between the adhan and iqamah)

# fiqh | How we worship | 💧 | Wudu, prayer, halal food and more

== clean | Clean is good | 🧼 | Allah loves people who keep clean
- 🧼 | Muslims keep clean. We wash our hands, brush our teeth and wear clean clothes.
h half | Being clean is half of faith.
- 🚽 | After the toilet, we wash with water using the left hand. Then we wash both hands well.
v 2:222 | Allah loves people who say sorry to Him and keep clean.
- 🕌 | We keep our home, our street and the mosque clean, too.
! sort | Clean or not clean? | Clean: 🧼 washed hands; 🪥 brushed teeth; 👕 a fresh shirt; 🚿 a shower | Not clean: 🗑️ rubbish on the floor; 👣 muddy feet on the carpet
1 What do we do after using the toilet? | 🧼 wash | 🏃 run away | 🍎 eat
1 What keeps our teeth clean? | 🪥 brushing | 🍬 sweets | 🧦 socks
2 What did the Prophet say about being clean? | It is half of faith | It is only for Friday | It is not important
2 Who does Allah love? | People who keep clean | People who make a mess | People who shout
3 Which hand do we use to wash after the toilet? | the left hand | the right hand | no hand
@ Clean one thing in your room without being asked.
~ Sahih al-Bukhari 153 (not using the right hand in the toilet)
+
- 🪥 | The Prophet ﷺ loved to clean his teeth with a siwak, a small twig from a tree. He did it many times a day.
- ✂️ | He also taught us to cut our nails, to wash well and to keep our hair tidy.
- 💚 | There are two kinds of clean: a clean body and a clean heart. A clean heart has no lies, no jealousy and no showing off.
3 What is a siwak? | A twig to clean teeth | A kind of soap | A towel
3 What does a clean heart let go of? | Jealousy | Love | Hope
3 Which one did the Prophet ﷺ teach us? | Cutting our nails | Painting walls | Growing long nails
~ Sahih al-Bukhari 887 (siwak), 5889 (nails)

== wudu | Making wudu | 💧 | We wash before we pray
- 💧 | Before we pray, we make wudu. It means washing in a special way.
- 🤲 | First, in our heart, we plan to make wudu for Allah. Then we say bismillah.
- 👐 | Wash your hands. Then rinse your mouth and your nose.
- 😊 | Wash your whole face. Then wash your arms up to the elbows, the right arm first.
- 🦶 | Wipe your head with wet hands. Then wash your feet up to the ankles, the right foot first.
v 5:6 | When you get up to pray, wash your face and your arms to the elbows. Wipe your head. Wash your feet to the ankles.
h wudu | This is how the Prophet's friend Uthman showed people the Prophet's wudu.
- 🚽 | After we use the toilet or pass gas, or after we sleep deeply, we need new wudu.
! order | Put wudu in order. | 🤲 say bismillah > 👐 wash hands > 👄 rinse mouth and nose > 😊 wash face > 💪 wash arms > 💆 wipe head > 🦶 wash feet
1 What do we do before we pray? | 💧 make wudu | 🍽️ eat lunch | 🎮 play a game
1 What do we wash last in wudu? | 🦶 our feet | 😊 our face | 👐 our hands
2 What do we wipe with wet hands? | our head | our back | our knees
2 How far up do we wash our arms? | to the elbows | to the fingers only | to the shoulders
3 After which one do we need new wudu? | using the toilet | reading a book | drinking water
@ Make wudu with a grown-up. Say each step out loud, and don't waste water.
~ Sahih Muslim 234 (say the shahadah after wudu), Sahih al-Bukhari 168 (start with the right side). Small details differ between the schools of fiqh, so these steps are the ones they share.
+
- 💡 | The Prophet ﷺ said that when we make wudu, our small wrong deeds leave with the drops of water.
- 🌟 | On the Last Day the faces, hands and feet of his people will shine from wudu. That is how he will know us!
d shahadah | After wudu, say these words. The Prophet ﷺ said that the eight doors of Jannah are opened for the one who does.
3 What will shine on the Last Day? | The places we washed in wudu | Our shoes | Our houses
3 What do we say after wudu? | The shahadah | The salam | Nothing
3 How many doors of Jannah are there? | Eight | Two | A hundred
~ Sahih Muslim 244 (the drops), Sahih al-Bukhari 136 (shining), Sahih Muslim 234 (the doors)

== again | When do I need new wudu? | 🔁 | What ends our wudu
- 🔁 | One wudu can last for many prayers. But some things end it.
- 🚽 | Using the toilet ends it. Passing gas ends it. Sleeping deeply ends it, too.
- 🤔 | Did I pass gas, or did I only think so? If you aren't sure, your wudu is still good!
h sure | Don't stop your prayer unless you hear something or smell something.
- 🍎 | Eating an apple, laughing with a friend or changing clothes does not end your wudu.
! sort | Do I need new wudu? | Yes, new wudu: 🚽 I used the toilet; 💨 I passed gas; 😴 I slept deeply | No, it is still good: 🍎 I ate an apple; 👕 I changed my shirt; 🚶 I went for a walk
1 You used the toilet. Do you need new wudu? | 💧 Yes | No | Only on Friday
1 You ate an apple. Do you need new wudu? | No | Yes | Yes, two times
2 You slept deeply all night. What do you do before Fajr? | 💧 Make wudu | 👟 Put on shoes | 🍞 Eat first
2 You think you passed gas, but you aren't sure. | Your wudu is still good | You must start again | You must take a bath
3 What rule does the hadith teach us? | Being sure is stronger than a doubt | Always make wudu twice | Never pray after eating
@ Before each prayer today, ask yourself: do I still have wudu?
~ Sahih al-Bukhari 137, Sahih Muslim 224. The schools of fiqh differ about some other things that end wudu, so ask a grown-up at home about those.
+
- 🧠 | Scholars made a famous rule from this: what is certain is not removed by a doubt. They use it for many questions.
- 🧦 | Some things are different between the schools of fiqh, such as bleeding or touching. Good scholars had good reasons. Do what your family has learned, and respect others.
- 🚿 | Sometimes a grown-up needs a full bath before praying. It is called ghusl.
3 You are sure you made wudu, but not sure if it ended. | You still have wudu | You have no wudu | You must ask a doctor
3 What is ghusl? | A full bath before worship | A small wudu | A dry wudu
3 A friend's family follows a different school. What do we do? | Respect it | Say they are wrong | Stop playing with them

== tayammum | No water? | 🏜️ | Tayammum, the dry way
- 🏜️ | What if there is no water, or you are too ill to use it? Allah made it easy.
v 4:43 | If you can't find water, use clean earth. Wipe your faces and your hands.
- 🤲 | This is called tayammum. We say bismillah, touch clean earth with our hands, and wipe our face and hands.
h earth | The earth was made clean for us, to pray on and to use for tayammum.
- 💧 | When there is water again and we can use it, we go back to wudu.
! sort | Wudu or tayammum? | Wudu: 🚰 water at home; 🏫 a tap at school; 🌧️ plenty of clean water | Tayammum: 🏜️ no water in the desert; 🤕 the doctor says keep it dry; 🥤 only enough water to drink
1 What do we use for tayammum? | 🏜️ Clean earth | 🥛 Milk | 🍯 Honey
1 When do we make tayammum? | When we can't use water | When we are lazy | Every Friday
2 Which parts do we wipe? | Face and hands | Feet and knees | Hair and ears
2 You find water again. What do you do? | 💧 Make wudu | Keep using earth | Stop praying
3 What does tayammum show us about Islam? | Allah makes it easy for us | Water isn't important | Prayer can be skipped
@ Ask a grown-up to show you how your family does tayammum.
~ Quran 4:43 and 5:6, Sahih al-Bukhari 335. How far the hands are wiped differs between the schools.
+
- 📿 | Once Aisha lost a necklace on a journey, and everybody stayed to look for it. There was no water. That is when the verse of tayammum came down!
- 😊 | The people said: this is not the first blessing from you, family of Abu Bakr! They found the necklace under her camel.
- 🔁 | Tayammum ends with the same things that end wudu. It also ends when you can use water again.
3 What was lost when the verse came down? | A necklace | A camel | A shoe
3 What did people think about it afterwards? | It was a blessing | It was a waste | It was a joke
3 You did tayammum because you had no water. What ends it? | Being able to use water again | Eating | Walking
~ Sahih al-Bukhari 334 (the necklace)

== adhan | The call to prayer | 📢 | The adhan tells us it is time
- 📢 | When it is time to pray, a person calls out. This call is the adhan.
- 🗣️ | It starts with Allahu Akbar. That means: Allah is the greatest.
- 🏃 | Then it says: come to prayer! Come to success!
- 👂 | When we hear the adhan, we stop, listen and say the words quietly, too.
- 🕌 | The mosque is a place to pray to Allah. We walk in calmly and speak softly.
v 72:18 | Mosques are for Allah. We worship only Him there.
! sort | What do we do in the mosque? | In the mosque: 🤲 pray; 📖 read Quran; 🤫 speak softly; 👞 take off our shoes | Not in the mosque: 📣 shout; ⚽ kick a ball
1 What is the adhan? | 📢 the call to prayer | 🍰 a cake | 🧦 a sock
1 Where do Muslims pray together? | 🕌 in the mosque | 🛒 in the shop | 🚌 on the bus
2 What does Allahu Akbar mean? | Allah is the greatest | Good morning | Come and eat
2 What do we do when we hear the adhan? | Listen and say the words quietly | Shout loudly | Cover our ears
3 Which words are in the adhan? | Come to prayer, come to success | Come to lunch, come to play | Come to school, come to read
@ Listen to one whole adhan today without talking.
~ Sunan Abi Dawud 499 (the words of the adhan), Sahih al-Bukhari 611 (repeat the words)
+
- 🏃 | When the caller says come to prayer and come to success, we don't repeat it. We say: la hawla wa la quwwata illa billah.
- 🌅 | In the Fajr adhan there is one more line: prayer is better than sleep.
- 🤲 | After the adhan, we ask Allah to bless the Prophet ﷺ. Then we make our own dua. It is a time when dua is answered.
3 What is added in the Fajr adhan? | Prayer is better than sleep | Good morning | Come and eat
3 What do we answer to come to prayer? | La hawla wa la quwwata illa billah | Ameen | Yes, later
3 What do we do right after the adhan? | Ask Allah to bless the Prophet ﷺ | Clap | Leave the mosque
~ Sahih Muslim 385 and 384 (the answer, and the blessing), Sunan Abi Dawud 500 (the Fajr adhan; graded sahih by al-Albani)

== times | The five prayers | 🕰️ | Fajr, Dhuhr, Asr, Maghrib and Isha
- 🌅 | Fajr is at dawn, before the sun comes up. It has 2 rakahs. A rakah is one round of the prayer.
- ☀️ | Dhuhr is just after the middle of the day. It has 4 rakahs.
- 🌤️ | Asr is in the afternoon. It has 4 rakahs.
- 🌇 | Maghrib is right after sunset. It has 3 rakahs.
- 🌙 | Isha is at night, when the sky is dark. It has 4 rakahs.
v 4:103 | Prayer has set times for people who believe.
! order | Put the prayers in order, from morning to night. | 🌅 Fajr > ☀️ Dhuhr > 🌤️ Asr > 🌇 Maghrib > 🌙 Isha
1 Which prayer is first in the day? | 🌅 Fajr | 🌙 Isha | 🌇 Maghrib
1 Which prayer is at night? | 🌙 Isha | ☀️ Dhuhr | 🌤️ Asr
2 When do we pray Maghrib? | 🌇 right after sunset | 🌅 before sunrise | ☀️ at midday
2 Which prayer comes after Dhuhr? | Asr | Fajr | Isha
3 How many rakahs does Maghrib have? | 3 | 2 | 4
@ Draw the sky for each of the five prayers.
~ Sahih Muslim 612 (the times of the prayers)
+
- ☀️ | How did people know the time without a clock? They looked at the sun and at shadows. Dhuhr starts when the sun has passed its highest point.
- 🧮 | 2 and 4 and 4 and 3 and 4 is 17. So we pray 17 rakahs each day that are fard. Fard means that we must do them.
- ➕ | We can pray extra rakahs, too. They are called sunnah. The two before Fajr are better than the whole world and everything in it!
3 How many fard rakahs are there in a day? | 17 | 5 | 30
3 What does fard mean? | Something we must do | Something extra | Something we must not do
3 Which sunnah prayer is better than the whole world? | The two rakahs before Fajr | The four in the evening | The ones at noon
~ Sahih Muslim 725 (the two before Fajr)

== ready | Getting ready to pray | 🧎 | What we need before we start
- 💧 | First we make wudu. Then we check that our body, our clothes and our place are clean.
- 👕 | We cover our body with modest clothes.
v 7:31 | Wear nice, clean clothes when you go to pray.
- 🕰️ | We wait until the time for the prayer has started.
- 🕋 | We face the qiblah. That is the way to the Kaaba in Makkah.
- 💚 | In our heart, we know which prayer we are going to pray.
! tap | What do we need before we pray? | 💧 wudu; 👕 clean clothes; 🕋 face the qiblah; 🧼 a clean place; 🕰️ the right time | 🎧 music; 🍿 a snack
1 Which way do we face when we pray? | 🕋 to the Kaaba | 🪟 to the window | 📺 to the television
1 Which clothes do we pray in? | 👕 clean clothes | 🧦 dirty clothes | 🩱 swimming clothes
2 What is the qiblah? | the way to the Kaaba | a prayer mat | a kind of hat
2 What must have started before we pray? | the time for that prayer | our favourite show | the rain
3 Where is the Kaaba? | in Makkah | in Madinah | in Cairo
@ Find the qiblah in your home with a grown-up.
~ Quran 2:144 (facing the Kaaba), Sahih Muslim 224 (no prayer without wudu)
+
- 🧭 | How do you find the qiblah? Use a compass, an app or the sun, or ask someone. If you really can't find out, do your best.
- 🕌 | First, for about sixteen months, the Muslims faced Jerusalem. Then Allah told them to turn to the Kaaba.
- 🧘 | Leave your toys and turn off the screen first. A quiet heart is called khushu. It is the best part of a prayer.
3 Where did the Muslims face first? | Jerusalem | Egypt | The sun
3 What is khushu? | A calm heart in prayer | A prayer mat | A loud voice
3 You are lost in a forest and can't find the qiblah. What do you do? | Do my best and pray | Skip the prayer | Wait for a week
~ Sahih al-Bukhari 40 (sixteen or seventeen months), Quran 23:1 and 23:2

== pray | How we pray | 🕌 | The steps of the prayer
- pose:takbir | Stand up straight. Raise your hands and say: Allahu Akbar.
- pose:stand | Stand calmly and recite Surah Al-Fatihah. In the first two rakahs, we recite some more Quran, too.
- pose:bow | Bow down, with your hands on your knees. This is ruku. We say: Subhana Rabbiyal-Azim.
- pose:stand | Stand up straight again.
- pose:sujud | Put your forehead, nose, hands, knees and toes on the ground. This is sujud. We say: Subhana Rabbiyal-Ala.
- pose:sit | Sit up calmly. Then do sujud one more time. That is one rakah!
- pose:sit | At the end, we sit and say the tashahhud. Then we finish by saying: as-salamu alaykum.
h teach | The Prophet taught a man to do each step slowly and calmly.
h seen | The Prophet said: pray as you have seen me praying.
! order | Put the prayer in order. | pose:takbir say Allahu Akbar > pose:stand recite Al-Fatihah > pose:bow bow in ruku > pose:sujud go down in sujud > pose:sit sit and finish
1 What do we say to start the prayer? | 🙌 Allahu Akbar | 👋 hello | 🌙 good night
1 In sujud, what touches the ground? | 😌 our forehead | 💆 our back | 👂 our ear
2 What is bowing called? | ruku | sujud | adhan
2 Which surah do we recite when we stand? | Al-Fatihah | Al-Fil | An-Nas
3 How many times do we do sujud in one rakah? | two | one | four
@ Pray next to a grown-up and copy each step. They can show you where the hands go.
~ Sahih al-Bukhari 756 (Al-Fatihah), Sahih al-Bukhari 812 (the parts that touch the ground), Sahih Muslim 772 (the words in ruku and sujud). Small details, such as where the hands go when standing, differ between the schools of fiqh, so the lesson leaves them to you.
+
d ruku | We say this three times or more when we bow.
d sujud | We say this three times or more in sujud.
- 🐢 | The man in the hadith prayed too fast. The Prophet ﷺ sent him back three times and said: pray again, for you have not prayed. So being calm is part of the prayer.
3 Why did the man have to pray again? | He was too fast | He was too quiet | He was late
3 In which position do we say Subhana Rabbiyal-Ala? | In sujud | Standing | At the salam
3 What does Subhana Rabbiyal-Azim mean? | Glory to my Lord, the Great | Allah hears me | Peace be on you
~ Sahih al-Bukhari 757 (the man who prayed too fast), Sahih Muslim 772 (the words)

== together | Praying together | 👥 | Behind the imam, in straight rows
- 👥 | Praying together is called jama'ah. One person leads. He is the imam.
- 📏 | We stand in straight rows, close together. No gaps!
- 👂 | We follow the imam. We don't bow before him, and we don't race.
h together | Praying together is twenty-seven times better than praying alone.
! order | How do we pray together? | 📢 We hear the iqamah > 📏 We make a straight row > 🤲 The imam says Allahu Akbar > 👥 We follow the imam > 👋 The imam says salam, and then we do
1 Who leads the prayer? | The imam | The youngest child | Nobody
1 How do we stand? | 📏 In straight rows | 🔵 In a circle | 🏃 Anywhere
2 The imam is still standing. Can you bow already? | No, wait for him | Yes, be first | Yes, if you are tired
2 How many times better is it than praying alone? | 27 | 2 | 100
3 Why do we stand side by side in one row? | We are all equal before Allah | To save space only | To keep warm
@ Pray one prayer together with your family today.
~ Sahih al-Bukhari 645, 723 (straight rows), 722 (follow the imam)
+
- 📢 | The iqamah is a second, shorter call. It tells us that the prayer is starting now.
- 🕰️ | If you come late, join the imam where he is. After his salam, stand up and finish what you missed.
- 🌅 | The Prophet ﷺ said that Isha and Fajr are the hardest prayers for people who only pretend. So praying them on time is a special sign.
3 You come late. What do you do after the imam's salam? | Finish what I missed | Go home | Start a new row
3 What is the iqamah? | The call that the prayer starts now | The last part of the prayer | A kind of mat
3 Which prayers are the hardest for people who pretend? | Isha and Fajr | Dhuhr and Asr | Only Friday
~ Sahih al-Bukhari 657 (Isha and Fajr), 636 (finish what you missed)

== masjid | Manners in the mosque | 🕌 | How we act in the house of Allah
- 🦶 | We go in with the right foot and say the dua. We leave with the left foot.
- 👟 | We take off our shoes and put them neatly on the shelf.
- 🤫 | We walk and speak softly. Other people are praying.
h sit | When we come in, we pray two rakahs before we sit down.
- 🧼 | We come clean, and we don't leave rubbish. We don't walk in front of someone who is praying.
! sort | In the mosque | Yes: 🤫 speak softly; 👟 put shoes on the shelf; 📖 read Quran | No: 🏃 run around; 📢 shout; 🗑️ leave rubbish
1 Which foot goes in first? | 🦶 The right foot | The left foot | Both, I jump
1 What do we do with our shoes? | 👟 Put them on the shelf | Throw them | Wear them on the carpet
2 Someone is praying. Where do you walk? | Behind them | In front of them | Over them
2 What do we pray before we sit down? | Two rakahs | Ten rakahs | Nothing
3 Why are we quiet in the mosque? | It is for remembering Allah, and others are praying | People are sleeping | The walls are thin
@ Next time you go to the mosque, help to put the shoes in order.
~ Sahih al-Bukhari 444 (two rakahs), 510 (walking in front of someone), 426 (starting with the right)
+
- 🧄 | The Prophet ﷺ told people who had eaten raw garlic or onion to stay away from the mosque until the smell is gone. We think about other people's noses, too!
- 🧹 | A woman used to clean the Prophet's mosque. When she died and nobody told him, he asked about her and went to pray at her grave. Small jobs are big for Allah.
- 🌍 | The three most special mosques are al-Masjid al-Haram in Makkah, the Prophet's mosque in Madinah and al-Aqsa in Jerusalem.
3 Which three mosques are the most special? | Makkah, Madinah and al-Aqsa | Cairo, London and Rome | The three biggest ones
3 What did the woman do whom the Prophet ﷺ asked about? | She cleaned the mosque | She built it | She sold bread
3 Why no raw garlic before the mosque? | The smell bothers others | It is haram | It makes us sleepy
~ Sahih al-Bukhari 854 (garlic), 458 (the woman who cleaned), 1189 (the three mosques)

== sickpraying | Praying when we are ill or travelling | 🤒 | Allah makes it easy
- 🤒 | When we are ill, we still pray. But Allah makes it easy.
h sickpray | Pray standing. If you can't, pray sitting. If you can't do that, pray lying on your side.
- 🛏️ | A sick person can pray in bed and move their head a little for bowing.
- 🚗 | On a long trip, Dhuhr, Asr and Isha have 2 rakahs instead of 4.
! match | How do we pray? | 🧍 I am well = standing; 🦵 I hurt my leg = sitting; 🛏️ I am too ill to sit = lying down; 🚗 I am on a long trip = 2 rakahs, not 4
1 You are too ill to stand. How do you pray? | 🪑 Sitting | 🏃 Running | I don't pray
1 Who makes it easy for us? | Allah | The doctor | The teacher
2 You can't stand or sit. What then? | 🛏️ Lying on my side | On one foot | In the water
2 On a long trip, Dhuhr has... | 2 rakahs | 10 rakahs | no rakahs
3 Why do we still pray when we are ill? | We always need Allah, and He makes it easy | To get medicine | Because it is short
@ Do you know a sick person? Ask Allah to make them well.
~ Sahih al-Bukhari 1117, 1090 (prayer on a journey). When a trip is long enough differs between the schools.
+
- ✈️ | Maghrib stays 3 rakahs and Fajr stays 2, even on a trip.
v 2:286 | Allah never asks a person to do more than they can.
- 🎁 | A hadith says that a person who is ill or travelling is given the reward for the good things they used to do when they were well and at home.
3 Which prayer stays 3 rakahs on a trip? | Maghrib | Dhuhr | Isha
3 You are ill and can't do your usual good deeds. | Allah still gives you the reward | You lose everything | You must do them twice later
3 What does Allah never ask of us? | More than we can do | To pray | To be kind
~ Sahih al-Bukhari 2996 (the reward when ill or travelling)

== fatihah | Surah Al-Fatihah | 📖 | The surah in every prayer
- 📖 | Al-Fatihah means the opening. It is the first surah in the Quran, and it has seven verses.
v 1:1,1:2,1:3,1:4 | In the name of Allah, the Most Merciful. All praise is for Allah, the Lord of everything. He is the King of the Last Day.
v 1:5,1:6,1:7 | We worship only You, and we ask only You for help. Show us the straight path, the path of the people You were good to.
- 🛤️ | The straight path is the good way that leads to Allah.
- 🤲 | We need this surah in our prayers. It is a dua, so we end with: ameen.
! order | What does Al-Fatihah say first? | 🌟 In the name of Allah > 🤲 All praise is for Allah > 🙇 We worship only You > 🛤️ Show us the straight path
1 Which surah is first in the Quran? | 📖 Al-Fatihah | 🐘 Al-Fil | 🌙 An-Nas
1 What do we ask Allah to show us? | 🛤️ the straight path | 🍭 the sweet shop | 🎁 a present
2 What does Al-Fatihah mean? | the opening | the ending | the elephant
2 When do we say Al-Fatihah? | when we pray | only at Eid | only when we are sick
3 How many verses are in Al-Fatihah? | seven | three | twenty
@ Listen to Al-Fatihah in Noor Path. Say it with Sheikh Husary.
~ Sahih al-Bukhari 756 (there is no prayer without Al-Fatihah)
+
- 💬 | When you read it, Allah answers! You say: all praise is for Allah. Allah says: My servant has praised Me. You ask for the straight path, and Allah says: My servant will have what he asked for.
- ➗ | The first half is about Allah. The second half is about us and what we need.
- 📛 | It has other names, too: the Mother of the Quran, and the seven verses we repeat.
3 What does Allah do when we read Al-Fatihah? | He answers | Nothing | He sends rain
3 What is the second half about? | What we ask Allah for | A story | The angels
3 Which is another name for Al-Fatihah? | The Mother of the Quran | The Elephant | The Daybreak
~ Sahih Muslim 395 (Allah answers), Sahih al-Bukhari 4704 (its names)

== halal | Halal food | 🍎 | Good food that Allah allows
- 🍎 | Halal means allowed. Allah gave us so much good food to eat!
v 2:168 | Everyone, eat from what is halal and good on the earth.
- 🥕 | Fruit, vegetables, bread, rice, milk, eggs and fish are halal.
- 🍗 | Meat like chicken, beef and lamb is halal when it is prepared in the Muslim way, with Allah's name.
- 🚫 | Haram means not allowed. Pork and alcohol are haram. If you are not sure, ask a grown-up.
! sort | Halal or haram? | Halal: 🍎 an apple; 🥕 a carrot; 🐟 fish; 🍞 bread; 🥛 milk | Haram: 🐖 pork; 🍷 wine
1 What does halal mean? | ✅ allowed | 🚫 not allowed | 😋 sweet
1 Which food is halal? | 🍎 an apple | 🥓 pork | 🍷 wine
2 What does haram mean? | not allowed | allowed | healthy
2 You don't know if a food is halal. What do you do? | Ask a grown-up | Eat it fast | Hide it
3 What makes chicken halal? | It is prepared in the Muslim way, with Allah's name | It is cooked with sugar | It is very big
@ Look in the kitchen. Name five halal foods and say alhamdulillah.
~ Quran 5:3 and 5:4 (meat), 5:90 (alcohol), 5:96 (food from the sea)
+
- 🔍 | How can you check? Read the list on the packet. Look for a halal sign. Gelatin and some flavours can come from animals, so ask.
- 🤲 | Halal is also about how we got it. Food that was stolen is not halal, even if it is bread!
- ⚖️ | The Prophet ﷺ said: halal is clear, and haram is clear, and between them are things that people aren't sure of. The careful person stays away from those.
3 Stolen bread is... | not halal | halal | halal on Eid
3 What do you do when you aren't sure? | Leave it, or ask | Eat it quickly | Hide it
3 What can come from animals, so we check it? | Gelatin | Rice | Water
~ Sahih al-Bukhari 52 (halal is clear)

# surahs | Short surahs | 📖 | What the surahs we know by heart mean

== ikhlas | Surah Al-Ikhlas | ☝️ | Allah is One
- ☝️ | Al-Ikhlas is a very short surah. It tells us who Allah is.
v 112:1,112:2 | Say: He is Allah, the One. Everything needs Him, and He needs nobody.
v 112:3,112:4 | He has no child, and nobody is His parent. Nobody is like Him.
h third | This little surah is equal to a third of the Quran!
! order | Put the meaning in order. | ☝️ He is Allah, the One > 🤲 Everything needs Him > 👪 He has no child and no parent > 🌟 Nobody is like Him
1 What does Surah Al-Ikhlas teach us? | ☝️ Allah is One | 🐘 A story about an elephant | 🌙 A story about the moon
1 How many verses does it have? | Four | Forty | A hundred
2 Who needs Allah? | Everyone and everything | Only children | Nobody
2 What does Allah need? | Nothing | Food | Sleep
3 This surah is equal to how much of the Quran? | A third | A half | All of it
@ Read Surah Al-Ikhlas three times with your family.
+
- 💎 | Ikhlas means being pure and sincere. The surah has this name because it keeps our belief in Allah pure.
- 🧩 | The Quran teaches three big things: who Allah is, stories, and rules. This surah is all about the first one. That is how scholars explain why it is like a third.
- 🔑 | As-Samad is a name of Allah in this surah. It means the One everybody turns to when they need something.
3 What does ikhlas mean? | Being pure and sincere | Being fast | Being rich
3 What does As-Samad mean? | The One everybody turns to | The first month | A long journey
3 Which idea does this surah say is wrong? | That Allah has a child | That Allah is One | That everyone needs Allah

== falaq | Surah Al-Falaq | 🌅 | Asking Allah to keep us safe
- 🌅 | Al-Falaq means the daybreak, when light comes after the dark night.
v 113:1,113:2 | Say: I ask the Lord of the daybreak to keep me safe from anything bad.
v 113:3,113:4,113:5 | Keep me safe from the dark of the night, from bad magic, and from people who are jealous.
- 💡 | Allah brings the light every morning. He can take away every dark thing.
h cup | Every night, the Prophet ﷺ read Al-Ikhlas, Al-Falaq and An-Nas before he slept.
! tap | What do we ask Allah to keep us safe from? | 🌑 bad things in the dark; 😒 a jealous person; ⚠️ anything harmful | 🍎 an apple; 🐱 a kitten
1 What does Al-Falaq mean? | 🌅 The daybreak | 🐘 The elephant | 🐝 The bee
1 Whom do we ask to keep us safe? | 🤲 Allah | 🌙 The moon | 🧸 A teddy
2 When did the Prophet ﷺ read this surah? | 🌙 Every night before sleep | Once a year | Only when it rained
2 What comes after the dark night? | 🌅 light | More night | Snow
3 What is a jealous person? | Someone who is upset that you have something good | Someone who is tired | Someone who gives gifts
@ Read this surah with a grown-up before you sleep.
+
- 👐 | He put his hands together, blew softly into them, read the three surahs, and wiped over his body. He did it three times.
- 😒 | Being jealous means wishing that a friend would lose something good. When you feel it, say: mashallah, may Allah bless it for you.
- 🛡️ | Al-Falaq and An-Nas together are called al-Mu'awwidhatayn, the two surahs of protection.
3 What does wishing that a friend loses something good hurt? | Your own heart | Nothing | The weather
3 How many times did the Prophet ﷺ do this at night? | Three | Ten | Thirty
3 Which two surahs are the surahs of protection? | Al-Falaq and An-Nas | Al-Fil and Quraysh | Al-Asr and Al-Qadr

== nas | Surah An-Nas | 👥 | Safe from bad whispers
- 👥 | An-Nas means the people. It is the last surah in the Quran.
v 114:1,114:2,114:3 | Say: I ask the Lord of people, the King of people, the God of people, to keep me safe.
v 114:4,114:5,114:6 | Keep me safe from the sneaky whisperer, who whispers bad ideas into our hearts.
- 👂 | The whisperer is Shaytan. He may whisper: don't pray, or take that toy!
- 💪 | He can only whisper. He can't make you do it. Remember Allah, and he runs away.
! sort | Good idea or bad whisper? | A good idea: 🤲 pray now; 🧸 share your toy; ✅ tell the truth | A bad whisper: 🤥 tell a lie; 😠 push him; 🍪 take it, nobody sees
1 What does An-Nas mean? | 👥 The people | 🌅 The daybreak | 🌟 The star
1 Where is this surah in the Quran? | It is the last one | It is the first one | It is in the middle
2 Who whispers bad ideas? | Shaytan | A friend | A bird
2 Can Shaytan make you do something? | No, he can only whisper | Yes, always | Yes, on Fridays
3 What makes the whisperer go away? | Remembering Allah | Shouting | Eating
@ When a bad idea comes, say: a'udhu billahi minash-shaytanir-rajim.
+
- 👑 | The surah calls Allah by three names: Rabb, the One who cares for people; Malik, their King; and Ilah, the One they worship.
- 🔍 | Al-Falaq asks for safety from things outside us. An-Nas asks for safety from something inside: a whisper in the heart.
- 🧑‍🤝‍🧑 | The last verse says that whispers can come from people, too. A friend who says let's cheat is whispering a bad idea.
3 What is different about Surah An-Nas? | It is about bad whispers inside us | It is about rain | It is about animals
3 Who else can whisper bad ideas, says the last verse? | People | Trees | Fish
3 What does Malik mean in this surah? | King | Friend | Teacher

== asr | Surah Al-Asr | ⏳ | How to use our time
- ⏳ | Al-Asr means time. The surah has only three verses.
v 103:1,103:2 | By time! People are losing out.
v 103:3 | But not those who believe, do good, and help each other to be true and patient.
- 🕰️ | Time is like melting ice. When it is gone, we can't get it back.
! tap | What makes our time worth it? | 💚 believing in Allah; 🤝 doing good; ✅ telling others the truth; ⏳ helping others be patient | 📺 watching TV all day; 🥊 fighting
1 What does Al-Asr mean? | ⏳ Time | 🐜 The ant | 🌧️ Rain
1 How many verses does it have? | Three | Thirty | Three hundred
2 What is time like? | 🧊 Ice that melts | 🪨 A rock that stays | 🧸 A toy
2 Which is a good way to use time? | 📖 Reading Quran | 🥊 Fighting | 🙄 Being rude
3 How many things does the surah tell us to do? | Four | One | Twenty
@ Draw a clock. Draw one good deed you will do today.
+
- 4️⃣ | The four things are: believe, do good, remind each other of the truth, and remind each other to be patient.
- 👫 | The first two are about me. The last two are about us. Being good alone is not enough: we help our friends to be good, too.
- 🤲 | Imam ash-Shafi'i said that if people thought about this surah, it would be enough for them.
3 Which two things do we do with other people? | Remind them of truth and of patience | Race and win | Eat and sleep
3 Why does Allah swear by time? | To show how important it is | To tell us the hour | To make us tired
3 Your friend wants to give up. Which part of the surah do you use? | Helping each other be patient | Losing out | Staying alone
~ The words of ash-Shafi'i are in the tafsir of Ibn Kathir on Surah 103.

== fil | Surah Al-Fil | 🐘 | The army with the elephant
- 🐘 | Al-Fil means the elephant. Long ago, a king called Abrahah had a big army with an elephant.
- 🕋 | He wanted to break the Kaaba in Makkah. The people were too weak to stop him.
v 105:1,105:2 | Did you see what your Lord did to the people of the elephant? He spoiled their plan.
v 105:3,105:4,105:5 | He sent birds in groups. They threw small hard stones, and the army was finished.
- 💚 | Allah kept His house safe. Small birds stopped a big army!
! order | Tell the story. | 🐘 The army comes with an elephant > 🕋 They want to break the Kaaba > 🐦 Allah sends birds > 🪨 The birds drop stones > ✅ The Kaaba is safe
1 Which animal did the army have? | 🐘 an elephant | 🐬 a dolphin | 🐧 a penguin
1 What did they want to break? | 🕋 the Kaaba | 🌉 a bridge | 🚢 a ship
2 Who stopped the army? | 🐦 Birds that Allah sent | 🦁 Lions | 👮 Police
2 What did the birds drop? | 🪨 small stones | 🍎 apples | ❄️ snow
3 What does this story teach us? | Allah is stronger than any army | Elephants are bad | Birds are bigger than elephants
@ Act out the story with your toys.
+
- 🗓️ | People called that year the Year of the Elephant. The books of the Prophet's life say that he was born in that year.
- 🗺️ | Abrahah ruled Yemen. He had built a great church and wanted people to visit it instead of the Kaaba.
- 🏛️ | The Kaaba was full of statues then, but it was still the house that Ibrahim built for Allah. So Allah protected it.
3 Who was born in the Year of the Elephant? | Prophet Muhammad ﷺ | Prophet Nuh | Prophet Musa
3 Why did Abrahah want to break the Kaaba? | He wanted people to visit his church instead | He needed stones | He was lost
3 Where did Abrahah rule? | Yemen | Egypt | China
~ The story of Abrahah is in the tafsir of Ibn Kathir on Surah 105 and in Ibn Hisham.

== quraysh | Surah Quraysh | 🐪 | Say thank you to the Lord of the Kaaba
- 🐪 | Quraysh was the big family of Makkah. The Prophet ﷺ came from this family.
v 106:1,106:2 | Quraysh travelled safely, once in the winter and once in the summer.
v 106:3,106:4 | So they should worship the Lord of this House. He fed them when they were hungry and kept them safe from fear.
- 🍞 | Makkah is dry, and little grows there. The trips brought food. Allah made them safe.
- 🤲 | You have food and a safe home, too. So we thank Allah and worship Him.
! sort | Which gift is it? | Food: 🍞 bread; 🍎 fruit; 🍚 rice | Being safe: 🏠 a home; 🚪 a locked door; 👪 a family who cares
1 Who were Quraysh? | The big family of Makkah | A kind of bird | A city in Canada
1 When did they travel? | ❄️☀️ In winter and in summer | Never | Only at night
2 Which two gifts does the surah name? | Food and safety | Gold and silver | Toys and games
2 What should they do to say thank you? | 🤲 Worship Allah | 😴 Go to sleep | 🐪 Buy more camels
3 Who is the Lord of this House? | Allah, the Lord of the Kaaba | The king of Makkah | The leader of the camels
@ Name one food and one safe place you thank Allah for.
+
- 🗺️ | In winter they went south to warm Yemen. In summer they went north to Syria. They bought and sold things on the way.
- 🔗 | Read Al-Fil and Quraysh together. First Allah saved the Kaaba. Then other people respected Makkah, and the trips were safe.
- 🌍 | Many people today are hungry or not safe. When we give to them, we are thanking Allah for what we have.
3 Where did Quraysh go in the winter? | South, to Yemen | North, to Syria | To the sea
3 Which surah is just before Quraysh and goes with it? | Al-Fil | Al-Baqarah | Al-Fatihah
3 What is a good way to thank Allah for food? | Share it with hungry people | Throw it away | Hide it
~ The two journeys are explained in the tafsir of Ibn Kathir on Surah 106.

== maun | Surah Al-Ma'un | 🥣 | Small acts of help
- 🥣 | Al-Ma'un means small acts of help, like lending a cup or a spoon.
v 107:1,107:2,107:3 | Some people don't believe in the Last Day. They push the orphan away and don't care about feeding the poor.
- 🧒 | An orphan is a child whose father has died. We take special care of orphans.
v 107:4,107:5,107:6,107:7 | How bad it is for people who don't care about their prayer, who pray only to show off, and who won't even lend small things!
- 🤝 | Good prayer and good help go together.
! sort | Does it fit this surah? | Yes, a kind helper: 🥄 lend a spoon; 🍲 feed someone; 🧒 help an orphan | No, not kind: 🙅 say no to a neighbour; 😠 push a child; 👀 pray to show off
1 What are small acts of help? | 🥄 Lending a spoon or a cup | 🏰 Building a castle | 🚀 Going to the moon
1 What should we do for a hungry person? | 🍲 Give them food | 🚪 Close the door | 😂 Laugh
2 What is an orphan? | A child whose father has died | A kind of fruit | A very old man
2 Why do we pray? | 🤲 For Allah | 👀 So that people see us | 🏆 To win a prize
3 What goes together with good prayer? | Being good to people | Being loud | Being first
@ Lend something small today, or help a neighbour.
+
- 🎭 | Praying or giving so that people will clap is called riya. It means showing off. Only Allah should be the reason.
- ⏰ | Not caring about prayer means things like leaving it until its time is over, again and again.
- 🪞 | The surah is like a mirror. It asks: does my prayer make me kinder?
3 What is riya? | Doing good only to show off | Giving in secret | Praying on time
3 Which one shows that a prayer is helping us? | We become kinder | We get taller | We talk more about ourselves
3 A neighbour asks for some salt. What does this surah teach? | Give it gladly | Say you have none | Ask for money
~ Orphans in Islam are children who lost their father before growing up. The meanings follow the tafsir of Ibn Kathir on Surah 107.

== kawthar | Surah Al-Kawthar | 🏞️ | The shortest surah
- 🏞️ | Al-Kawthar is the shortest surah in the Quran. It has only three verses.
v 108:1,108:2,108:3 | We gave you Al-Kawthar. So pray to your Lord and sacrifice for Him. The one who hates you is the one who will be forgotten.
h kawthar | Al-Kawthar is a river in Jannah that Allah promised to the Prophet ﷺ.
- 😔 | Some people were mean to the Prophet. They said that nobody would remember him.
- 🌍 | But look! Today people all over the world say his name every day.
! match | What goes together? | 🏞️ Al-Kawthar = a river in Jannah; 🤲 Pray = to your Lord; 3️⃣ Three = the number of verses
1 What is special about this surah? | It is the shortest one | It is the longest one | It is the first one
1 What is Al-Kawthar? | 🏞️ a river in Jannah | ⛰️ a mountain | 🚢 a ship
2 To whom did Allah give Al-Kawthar? | Prophet Muhammad ﷺ | A king | The angels
2 What should we do when Allah gives us something? | 🤲 Pray and thank Him | 🙈 Forget Him | 😤 Ask for more
3 Who is forgotten, says the surah? | The one who hated the Prophet | The Prophet | The one who prays
@ Learn this surah by heart. It has only ten words!
+
- 🎁 | Kawthar also means very, very much good. Allah gave the Prophet ﷺ the Quran, friends who loved him and a river in Jannah.
- ⭐ | The hadith says that the cups there are as many as the stars.
- 🐑 | Sacrifice here means giving an animal for Allah and sharing the meat, as Muslims do at Eid al-Adha.
3 What else does the word kawthar mean? | Very much good | A small stone | A long road
3 How many cups are there, says the hadith? | As many as the stars | Ten | One for each day
3 At which time of year do many Muslims do what the second verse says? | Eid al-Adha | Every Monday | The first day of school

== nasr | Surah An-Nasr | 🏳️ | When Allah helps, we thank Him
- 🏳️ | An-Nasr means the help that brings success.
v 110:1,110:2,110:3 | When Allah's help comes, and many people come to Islam, praise your Lord and ask Him to forgive you.
- 👥 | At first, only a few people believed. Later, big groups came to Islam.
- 🏆 | When we win, we don't show off. We say: alhamdulillah, Allah helped me.
! sort | You win a race. What do you say? | A good thing to say: 🤲 alhamdulillah; 👏 you ran well, too; 😊 thank you for helping me | Showing off: 😤 I am the best; 😂 you are so slow; 🥇 nobody can beat me
1 What does An-Nasr mean? | Allah's help | A type of bird | A school
1 What do we say when something good happens? | Alhamdulillah | Oh no | Goodbye
2 How did people come to Islam in the end? | 👥 In big groups | Nobody came | Only one person
2 You get a good mark. What do you do? | 🤲 Thank Allah | 😂 Laugh at others | 😤 Show off
3 Which two things does Allah tell the Prophet to do? | Praise Him and ask for forgiveness | Rest and eat | Build and sell
@ Think of something you did well. Say alhamdulillah for it.
+
- 🕋 | The success in this surah is the day when the Muslims came back to Makkah, without a big fight.
- 😢 | Ibn Abbas, a very young companion, understood something more. The Prophet's work was finished, so his life would soon end.
- 🧠 | Umar asked the older men about this surah, and young Ibn Abbas knew the answer. Children can have deep knowledge, too!
3 Which day is the surah about? | The day the Muslims came back to Makkah | The day of the first adhan | The first day of Ramadan
3 What did Ibn Abbas understand? | The Prophet's life would soon end | It would rain | A new city would be built
3 What does the story of Ibn Abbas teach us? | Young people can have deep knowledge | Only old people can learn | Children should be quiet
~ Sahih al-Bukhari 4970 (Ibn Abbas and Umar)

== kafirun | Surah Al-Kafirun | 🧭 | I worship only Allah
- 🧭 | The leaders of Makkah said to the Prophet ﷺ: let's share! You worship our gods for a year, and we worship yours for a year.
v 109:1,109:2,109:3 | Allah told him to say: I don't worship what you worship, and you don't worship the One I worship.
v 109:4,109:5,109:6 | I will never worship what you worship. You have your religion, and I have mine.
- ☝️ | We never worship anyone but Allah. Nobody can change that.
- 🤝 | And we are still kind and fair to people who believe something else.
! tap | What does a good Muslim do? | ☝️ worship only Allah; 😊 be kind to all neighbours; ⚖️ be fair to everyone | 🗿 pray to a statue; 😠 be mean to people who are different
1 Whom does a Muslim worship? | ☝️ Only Allah | 🗿 Statues | ☀️ The sun
1 How do we treat people with a different religion? | 😊 We are kind and fair | 😠 We are mean | 🙈 We hide from them
2 What did the leaders of Makkah want? | To share the worship | To buy a camel | To learn to read
2 What did the Prophet ﷺ say to them? | No, I worship only Allah | Yes, let's share | Maybe next year
3 How does the surah end? | You have your religion, and I have mine | We are all the same | Come back next year
@ Say it with your family: I worship only Allah.
+
- 🌙 | The Prophet ﷺ often read Al-Kafirun and Al-Ikhlas in the two sunnah rakahs before Fajr.
- 🕊️ | The Quran says that there is no forcing in religion. We can invite people with good words, but Allah guides hearts.
- 🧍 | Sometimes friends push us to do something wrong. This surah teaches us to say no, politely and clearly.
3 In which prayer did the Prophet ﷺ often read this surah? | The two rakahs before Fajr | The Eid prayer | He never read it
3 Can we force someone to be a Muslim? | No, there is no forcing in religion | Yes, always | Yes, our friends
3 Friends want you to do something haram. What does this surah teach? | Say no clearly and politely | Do it once | Shout at them
~ Sahih Muslim 726 (in the two rakahs of Fajr), Quran 2:256 and 60:8. The offer of the leaders is told in the books of tafsir.

== laylatqadr | Surah Al-Qadr | 🌌 | The best night of the year
- 🌌 | Laylat al-Qadr is a very special night in Ramadan.
v 97:1,97:2,97:3 | We sent the Quran down on this night. It is better than a thousand months!
v 97:4,97:5 | The angels come down with the angel Jibril. There is peace until the dawn.
- 🤲 | On this night we pray, read the Quran and ask Allah for good things.
! match | What goes together? | 📖 The Quran = came down on this night; ✨ The angels = come down; 🔢 A thousand months = this night is better; 🌅 Peace = until dawn
1 In which month is this night? | 🌙 Ramadan | 🍂 October | 🐑 The month of hajj
1 What came down on this night? | 📖 the Quran | ❄️ snow | 🧸 toys
2 This night is better than... | a thousand months | two days | one week
2 Who comes down on this night? | ✨ the angels | 🐘 elephants | 👑 kings
3 Until when is there peace? | Until dawn | Until noon | For five minutes
@ Ask your family what they do on this night.
+
- 🧮 | A thousand months is more than 83 years. One night of worship can be better than a whole long life!
- 📜 | The Quran was sent down on this night. After that it came to the Prophet ﷺ little by little, over about 23 years.
- 🕊️ | The Spirit in this surah is the angel Jibril. He has a special name because he brought the Quran.
3 About how many years is a thousand months? | More than 83 | Ten | 500
3 Who is the Spirit in this surah? | The angel Jibril | A cloud | Prophet Musa
3 After this night, how did the Quran reach the Prophet ﷺ? | Little by little, over about 23 years | All in one hour | In a letter

== kursi | Ayat al-Kursi | 🛡️ | The greatest verse
- 🛡️ | This is one verse, not a whole surah. The Prophet ﷺ said that it is the greatest verse in the Quran.
v 2:255 | Allah lives forever. He never sleeps. Everything in the skies and the earth is His. He knows everything, and looking after it all never makes Him tired.
- 😴 | We get tired and sleep. Allah never sleeps. He looks after us all night.
h kursi | Read it in bed, and Allah will send a guard to keep you safe until the morning.
! sort | Who is it about? | Allah: 🌌 owns the skies; 🧠 knows everything; 🛡️ never sleeps | Us: 😴 get tired; 🍽️ need food; ❓ forget things
1 Does Allah ever sleep? | No, never | Yes, at night | Yes, on Fridays
1 When is it good to read Ayat al-Kursi? | 🛏️ Before we sleep | 🏊 While swimming | 🍔 While eating
2 What is special about this verse? | It is the greatest verse in the Quran | It is the shortest | It is about elephants
2 What happens when we read it in bed? | 🛡️ Allah keeps us safe all night | ⏰ The clock rings | 🌧️ It rains
3 Does looking after the whole world make Allah tired? | No, never | Yes, a little | Only in winter
@ Listen to this verse in bed tonight. It is good to learn a few words each day.
~ Sahih Muslim 810 (the greatest verse), Quran 2:255
+
- 🧒 | The Prophet ﷺ asked Ubayy: which verse is the greatest? Ubayy knew the answer! The Prophet was so happy that he patted his chest.
- 🔑 | Al-Hayy means the Ever-Living. Al-Qayyum means the One who keeps everything going. Both names are in this verse.
- 🌌 | The verse says that His Kursi is wider than the skies and the earth. We can't imagine it, and we don't try to picture it.
3 Which companion knew the greatest verse? | Ubayy | Bilal | Uthman
3 What does Al-Hayy mean? | The Ever-Living | The Generous | The Judge
3 How big is the Kursi? | Wider than the skies and the earth | As big as a mosque | As big as a mountain
~ Sahih Muslim 810 (Ubayy ibn Ka'b)

# hadith | Hadith for me | 💬 | Short sayings of the Prophet ﷺ to live by

== what | What is a hadith? | 💬 | The words of our Prophet
- 💬 | A hadith tells us what Prophet Muhammad ﷺ said or did.
- 📖 | The Quran is the word of Allah. A hadith is about the Prophet.
- 👥 | His friends, the companions, remembered his words and taught them to others.
- 📚 | Careful scholars checked them and wrote them in books. One is called Sahih al-Bukhari.
- ✅ | Sahih means that the scholars found it strong and true. Each hadith here says which book it is from.
! match | Match them. | 📖 Quran = ☝️ the word of Allah; 💬 hadith = 🌙 what the Prophet said or did; 👥 companions = 🤝 the Prophet's friends; ✅ sahih = 💪 strong and true
1 Whose words are in a hadith? | 🌙 the Prophet's words | 📺 an actor's words | 🧒 my friend's words
1 What is the Quran? | ☝️ the word of Allah | 🗞️ the news | 🎵 a song
2 Who were the companions? | the Prophet's friends | kings | sailors
2 What is Sahih al-Bukhari? | a book of hadith | a city | a kind of food
3 What does sahih mean? | strong and true | very long | not known
@ Pick one hadith in this part to learn this week.
+
- ⛓️ | Each hadith has two parts: the chain, which says who told whom, and the text, which is what the Prophet ﷺ said or did.
- 🕵️ | Scholars checked every person in the chain. Were they honest? Did they remember well? Did they really meet?
- 🏷️ | Then they gave grades. Sahih is the strongest, hasan is good, and da'if is weak.
3 What is the chain of a hadith? | The people who passed it on | A necklace | The first line
3 Which grade is the strongest? | Sahih | Da'if | Hasan
3 What did scholars check about each person? | If they were honest and remembered well | If they were rich | If they were tall

== intent | Do it for Allah | 💚 | Why we do things matters
h intent | What counts is why you do something.
- 🎁 | Two children share their sweets. One does it to make Allah happy. One does it only to show off.
- 💚 | They did the same thing, but Allah knows what is in each heart.
- 🤲 | Before you do something good, think: I am doing this for Allah.
! sort | Why did they do it? | For Allah: 🤝 helping because Allah loves it; 🤲 praying to thank Allah; 🤫 giving in secret | To show off: 📣 giving so people clap; 🤳 helping only for a photo
1 Who do we do good things for? | ☝️ Allah | 📷 a camera | 🏆 a prize
1 Who knows why you did something? | ☝️ Allah | 🐈 the cat | 🌳 the tree
2 What matters most when you do something good? | why you do it | how loud you are | who is watching
2 Which one is showing off? | giving so people will clap | giving in secret | giving for Allah
3 What is an intention? | the reason in your heart | a prayer mat | a long walk
@ Before you help today, say in your heart: this is for Allah.
+
- 1️⃣ | Imam al-Bukhari put this hadith at the very start of his book. He wanted to remind himself and us: do it for Allah.
- 🍽️ | Even everyday things can be good deeds. Eat to be strong for good work. Sleep so that you can wake up for Fajr.
- 📝 | If you plan a good deed and can't do it, Allah still writes a full good deed for you!
3 You planned to visit a sick friend, but it snowed too much. | Allah still counts a good deed | It counts for nothing | It is a bad deed
3 How can sleeping be a good deed? | If I plan to wake up for Fajr | If I snore | It never can
3 Where is this hadith in al-Bukhari's book? | At the very start | At the end | It isn't in it
~ Sahih al-Bukhari 1, 6491 (a good deed that was planned)

== smile | Smiling is charity | 😊 | A gift anyone can give
h smile | When you smile at someone, it is sadaqah.
- 😊 | Sadaqah means giving. A smile is a gift that costs nothing.
- 🧒 | Is someone sitting alone at school? Smile and say salam.
- 🪨 | There is more! In the same hadith, helping a lost person and taking a stone off the road are sadaqah, too.
! tap | What can you give that costs nothing? | 😊 a smile; 💬 a kind word; 🤝 a helping hand; 👋 a salam | 💎 a diamond; 🚗 a new car
1 What is a smile in Islam? | 😊 sadaqah, a gift | 😠 a bad thing | 🎭 a trick
1 Someone is sad. What can you do? | 😊 smile and be kind | 😂 laugh at them | 🏃 run away
2 How much does a smile cost? | nothing | ten dollars | one coin
2 What does sadaqah mean? | giving for Allah | running fast | sleeping late
3 Besides a smile, what else is sadaqah in this hadith? | taking a stone off the road | shouting loudly | buying toys
@ Smile at five people today. Count them on your fingers.
~ Jami' at-Tirmidhi 1956 also counts taking a stone, a thorn or a bone off the road.
+
- 😊 | A companion called Jarir said: whenever the Prophet ﷺ saw me, he smiled at me.
h bright | Never think that a good deed is too small, even meeting someone with a happy face.
- 🧠 | When you smile at someone, they often smile back. One small deed can go all around the room.
3 What did Jarir remember about the Prophet ﷺ? | He always smiled at him | He gave him gold | He was busy
3 Which good deed is too small? | None of them | A smile | A kind word
3 Which of these is sadaqah and costs nothing? | A smile | A new bike | A cake
~ Sahih al-Bukhari 3035 (Jarir)

== brother | Love for others | 🫶 | Want good things for everyone
h brother | You have real faith when you want for others the good things you want for yourself.
- 🍪 | You love cookies? Then be happy when your friend gets one, too.
- 🏅 | Your sister wins a prize. Say: mashallah, well done!
- 🤲 | Make a dua for your friend. Ask Allah to give them good things.
! sort | Your friend gets a new bike. What do you say? | Loving: 🎉 I'm happy for you!; 🤲 May Allah bless it; 😊 Well done! | Not loving: 😒 I hope it breaks; 😠 It should be mine
1 Your friend wins a prize. How do you feel? | 🎉 happy for them | 😠 angry | 😒 jealous
1 You love cookies. What do you do with your friend? | 🍪 share one | 🙈 hide them | 🏃 run away with them
2 What should we want for others? | the good things we want for ourselves | less than we have | nothing
2 How can you help a friend with words? | make dua for them | tease them | ignore them
3 This hadith is about having what? | real faith | a big house | strong arms
@ Make a dua for a friend tonight. Don't even tell them!
+
- 🪞 | This is a golden rule. Before you do something to a person, ask: would I like it?
- 😒 | The opposite is hasad, being jealous. It makes you sad about something good that happened to someone else.
- 👥 | A young man once asked for permission to do something wrong. The Prophet ﷺ gently asked: would you like that for your own family? He said no, and he stopped wanting it.
3 What is hasad? | Being jealous | Being hungry | Being fast
3 Which question fits this hadith? | Would I like it? | How much is it? | Who is the winner?
3 How did the Prophet ﷺ teach the young man? | With gentle questions | By shouting | By walking away
~ Musnad Ahmad (the young man)

== mercy | Be gentle | 🤲 | Be kind, and Allah will be kind to you
h mercy | If you are not kind and gentle with others, you won't be treated with mercy.
- 👶 | We are gentle with babies and with little brothers and sisters.
- 👵 | We help older people. We carry their bags and speak softly.
- 🐈 | We are gentle with animals. We never hurt them for fun.
! sort | Gentle or not? | Gentle: 👶 rocking the baby; 🐈 stroking the cat softly; 👵 helping Grandma; 🌱 watering a plant | Not gentle: 🐕 kicking a dog; 😠 pulling hair
1 How do we touch a cat? | 🐈 softly | 👊 hard | 🦶 with a kick
1 Grandma has a heavy bag. What do you do? | 👜 help her carry it | 🏃 run ahead | 📺 watch television
2 Who do we show mercy to? | everyone, and animals too | only our friends | nobody
2 What does mercy mean? | being kind and gentle | being the winner | being loud
3 If we show mercy, who will show mercy to us? | Allah | the moon | a king
@ Do something gentle for someone younger or older than you.
~ Sunan Abi Dawud 4941 (show mercy on earth, and Allah will show you mercy)
+
- 👴 | A man said: I have ten children and I have never kissed one of them. The Prophet ﷺ answered with this hadith.
- 🍼 | When he heard a baby cry during the prayer, he made the prayer shorter, so that it would be easier for the mother.
- 🐦 | Once somebody took baby birds from a nest. The Prophet ﷺ saw the mother bird flying around and said: give her babies back to her.
3 What did the Prophet ﷺ do when a baby cried during the prayer? | He made the prayer shorter | He got angry | He sent the mother home
3 What did he say about the baby birds? | Give them back to their mother | Keep them | Sell them
3 What had the man with ten children never done? | Kissed one of them | Talked to them | Fed them
~ Sahih al-Bukhari 5997 (the kiss), 707 (the baby), Sunan Abi Dawud 2675 (the birds; graded sahih by al-Albani)

== word | Kind words or quiet | 🤐 | Think before you speak
h word | If you believe in Allah and the Last Day, say something good or be quiet.
- 🤔 | Before you talk, stop and think. Is it true? Is it kind?
- 😊 | Good words are: thank you, sorry, well done, and I love you.
- 🤐 | If your words will hurt someone, it is better to say nothing.
! sort | Say it, or stay quiet? | Say it: 🙏 Thank you!; 👏 Well done!; 😊 Can I help? | Stay quiet: 😝 You're silly!; 🙄 I don't like you; 🤫 a friend's secret
1 Which words are good? | 🙏 thank you | 😝 you're silly | 😠 go away
1 You want to say something mean. What do you do? | 🤐 stay quiet | 📣 shout it | ✍️ write it
2 What do we think about before we talk? | Is it true and kind? | Is it loud? | Is it funny?
2 The Prophet told us to say good words or what? | be quiet | be louder | be faster
3 Which one keeps this hadith? | keeping a friend's secret | telling everyone a secret | teasing someone
@ Say three kind sentences at dinner tonight.
+
- 🚪 | Three gates for your words: Is it true? Is it kind? Is it needed? If one gate is closed, don't say it.
- ⚖️ | The Prophet ﷺ said that a person can say one word without thinking, and it lifts them up with Allah, or it throws them down.
- 📱 | Typing is talking, too. Wait a minute before you send an angry message.
3 What are the three gates? | True, kind and needed | Fast, loud and funny | Big, small and round
3 You are angry and want to send a message. What is best? | Wait first | Send it at once | Send it twice
3 What can a single good word do? | Lift a person up with Allah | Nothing | Make a noise
~ Sahih al-Bukhari 6478 (one word)

== truth | Tell the truth | ✅ | The truth leads to Jannah
h truth | Telling the truth leads to being good, and being good leads to Jannah.
- 🏺 | You broke a cup. It is hard, but you say: I'm sorry, I broke it.
- 👪 | People trust you when you always tell the truth.
- 🌙 | Prophet Muhammad ﷺ always told the truth. People called him the trustworthy one.
! order | Where does the truth lead? | 🗣️ tell the truth > 💚 become a good person > 🏞️ go to Jannah
1 You broke a cup. What do you say? | 🗣️ I'm sorry, I broke it | 🐈 The cat did it | 🤷 I don't know
1 Is it good to tell the truth? | ✅ Yes, always | ❌ No | 🤷 Only at school
2 Where does the truth lead in the end? | to Jannah | to trouble | to the shop
2 What happens when you always tell the truth? | People trust you | People run away | People forget you
3 The truth leads to being good. What does being good lead to? | Jannah | money | being famous
@ Tell the truth today, even about something small.
~ Sahih al-Bukhari 7 (even his enemies said he never lied)
+
- ➡️ | The hadith goes on: a person keeps telling the truth until Allah writes them down as a truthful person. It becomes who you are.
- 😂 | We don't lie for a joke, either. The Prophet ﷺ joked, but he only said true things.
- 💪 | A companion called Kab made a mistake and told the truth about it. It was very hard for weeks. Then Allah forgave him in the Quran!
3 What happens when someone always tells the truth? | Allah writes them down as truthful | They lose all friends | Nothing
3 Did the Prophet ﷺ make jokes? | Yes, but only true ones | No, never | Yes, with small lies
3 What happened to Kab in the end? | Allah forgave him | He was sent away for ever | He forgot it
~ Sahih al-Bukhari 6094, 4418 (Ka'b ibn Malik), Jami' at-Tirmidhi 1990 (true jokes; graded sahih by al-Albani)

== strong | Who is really strong? | 💪 | Stay calm when you are angry
h strong | The strong person is not the one who wins a fight. It is the one who stays calm when angry.
- 😤 | Everyone feels angry sometimes. What you do next is what counts.
- 🧘 | Stop. Take a deep breath. Say: I ask Allah to keep me safe from Shaytan.
- 🪑 | If you are standing, sit down. You can wait quietly until you feel calm.
! tap | You feel angry. What can you do? | 🌬️ breathe slowly; 🪑 sit down; 🤐 be quiet; 🤲 ask Allah for help | 👊 hit; 🧸 throw a toy
1 Who is really strong? | 😌 the one who stays calm | 👊 the one who hits | 📣 the one who shouts
1 You feel angry. What can you do? | 🪑 sit down and breathe | 🧸 throw a toy | 🚪 slam the door
2 What do we ask Allah when we are angry? | to keep us safe from Shaytan | to give us sweets | to make us tall
2 Is it wrong to feel angry? | No, but we must not hurt anyone | Yes, so hide it | No, so hit someone
3 The strong person is strong over what? | their own anger | other people | big stones
@ Practise three slow breaths now, so you are ready when you need them.
~ Sahih al-Bukhari 6115 (asking Allah for safety from Shaytan), Sunan Abi Dawud 4782 (sit down when angry; graded sahih by al-Albani)
+
- 🔁 | A man asked for advice. The Prophet ﷺ said: don't get angry. The man asked again and again. Each time he got the same answer!
- 🌋 | Anger is like a small fire. If you add words, it grows. If you wait, it goes out.
- ✋ | He never hit anyone at home. And when people hurt him, he didn't pay them back for himself.
3 What advice did the man get again and again? | Don't get angry | Eat less | Run faster
3 What is anger like? | A fire that grows with more words | A cold drink | A pillow
3 Which one is strong? | The one who stays calm | The one who shouts loudest | The one who hits first
~ Sahih al-Bukhari 6116 (don't get angry), Sahih Muslim 2328 (he never hit anyone)

== mother | Your mother, your mother, your mother | 💐 | Who should we be best to?
h mother | A man asked: who should I treat best? The Prophet said: your mother, three times. Then he said: your father.
- 🤰 | Your mother carried you before you were born. She looked after you day and night.
- 💐 | Be good to her. Listen, help her and say kind words.
- 👨 | Your father takes care of you, too. Be good to him as well.
! tap | How can you be good to your mother and father? | 🧹 help tidy up; 🤗 give a hug; 👂 listen the first time; 🤲 make dua for them | 🙄 roll your eyes; 📣 shout
1 Who did the Prophet name first? | 💐 your mother | 🧑‍🏫 your teacher | 🧒 your friend
1 Your mother calls you. What do you do? | 👂 come and listen | 🙉 cover your ears | 🏃 hide
2 How many times did the Prophet say your mother? | three | one | ten
2 Who did he name after your mother? | your father | your neighbour | your uncle
3 A man asked the Prophet about what? | who to treat best | how to be rich | where to live
@ Give your mother, or the person who looks after you, a big hug. Say jazakumullahu khayran, which means: may Allah give you good.
+
- 📖 | The Quran tells us why: your mother carried you, tired and weak, and then she fed you for about two years.
- 🧕 | Asma's mother was not a Muslim. Asma asked: should I be good to her? The Prophet ﷺ said yes.
- 👵 | When parents are old, they may need you the way you once needed them. That is your turn!
3 Should we be good to a parent who isn't Muslim? | Yes | No | Only on holidays
3 How often did the Prophet ﷺ say your mother before he said your father? | Three times | Once | Ten times
3 What does the Quran remind us of about mothers? | They carried us and fed us | They cook on Fridays | They like flowers
~ Quran 31:14, Sahih al-Bukhari 2620 (Asma's mother)

== dog | The thirsty dog | 🐕 | Being kind to animals
- 🥵 | A man was walking. He was very thirsty. He found a well, climbed down and drank.
- 🐕 | When he came out, he saw a dog. It was so thirsty that it was eating mud.
- 👞 | The man went down again. He filled his shoe with water and gave it to the dog.
- 💚 | Allah was pleased with him and forgave him.
h dog | People asked: do we get a reward for being good to animals? The Prophet said yes, for every living thing.
! order | Put the story in order. | 🥵 The man is thirsty > 💧 He drinks from the well > 🐕 He sees a thirsty dog > 👞 He fills his shoe with water > 💚 Allah forgives him
1 Which animal was thirsty? | 🐕 a dog | 🐘 an elephant | 🐟 a fish
1 What did the man give the dog? | 💧 water | 🍕 pizza | 🧦 a sock
2 What did he carry the water in? | his shoe | a cup | a bucket
2 What did Allah do for the man? | He forgave him | He gave him a dog | He gave him a horse
3 Which animals can we get a reward for helping? | every living thing | only cats | only birds
@ Put out some water or food for the birds.
+
- 🐈 | Another hadith tells of a woman who locked up a cat. She didn't feed it and didn't let it go, and it died. She was punished for that.
- 🐪 | Once a thin camel came to the Prophet ﷺ and cried. He told its owner: be afraid of Allah about this animal, and don't make it hungry and tired.
- 🌍 | So Islam gives animals rights: food, water, rest and no cruelty.
3 What did the woman do wrong? | She didn't feed the cat or let it go | She had a cat | She gave it milk
3 What did the camel need? | Food and rest | A new name | A race
3 Which right do animals have in Islam? | Food, water and rest | To drive cars | To vote
~ Sahih al-Bukhari 3318 (the cat), Sunan Abi Dawud 2549 (the camel; graded sahih by al-Albani)

== path | Clear the path | 🪨 | Take away what can hurt people
h path | Taking something harmful off the road is sadaqah.
- 🍌 | A banana peel is on the ground. Someone could slip! Put it in the bin.
- 🧸 | Toys on the stairs can make someone fall. Pick them up.
- ⚠️ | Broken glass or something sharp? Don't touch it. Tell a grown-up.
! sort | Should it be on the path? | Take it away: 🍌 a banana peel; 🪨 a big stone; 🧸 a toy on the stairs; 🌵 a thorny branch | Leave it: 🌳 a tree; 💡 a street light
1 You see a banana peel on the path. What do you do? | 🗑️ put it in the bin | 🦶 kick it to a friend | 🙈 leave it
1 Toys are on the stairs. What do you do? | 🧸 pick them up | 🏃 jump over them | 😴 go to sleep
2 You see broken glass. What do you do? | Tell a grown-up | Pick it up | Step on it
2 What is taking a stone off the road? | sadaqah | a game | a waste of time
3 Why do we clear the path? | So nobody gets hurt | So we can race | So it looks new
@ Look for one thing at home that someone could trip on, and move it.
+
- 🌳 | A man saw a thorny branch on the road and moved it away. Allah thanked him and forgave him.
- 🪜 | The Prophet ﷺ said that faith has more than sixty parts. The highest is: la ilaha illallah. The lowest is taking something harmful off the road.
- 🚧 | Today this can also mean: put your scooter where nobody trips, wipe up spilled water, or clear the ice.
3 What is the highest part of faith? | Saying la ilaha illallah | Sweeping | Eating well
3 What did Allah do for the man with the branch? | He forgave him | He made him rich | He gave him a garden
3 Which is a modern way to clear the path? | Wiping up spilled water | Leaving your scooter on the steps | Building a fence on the road
~ Sahih al-Bukhari 652 (the branch), Sahih Muslim 35 (the parts of faith)

== tree | Plant something | 🌱 | A gift that keeps on giving
h tree | If you plant a tree and a person, a bird or an animal eats from it, you get a reward.
- 🌱 | Put a seed in the soil. Give it water and sun.
- 🐦 | A bird eats the fruit. You get a reward, even while you sleep!
- 🌍 | Muslims take care of the earth, because Allah made it.
! order | How does a tree grow? | 🌰 plant a seed > 💧 give it water > 🌱 a small plant grows > 🌳 it becomes a tree > 🍎 birds and people eat the fruit
1 What does a seed need? | 💧 water and sun | 🍕 pizza | 🧦 socks
1 A bird eats fruit from your tree. What do you get? | 🎁 a reward from Allah | 😠 nothing | 🪙 a coin
2 Who can eat from it for you to get a reward? | people, birds and animals | only people | only you
2 Why do we take care of the earth? | because Allah made it | because it is small | because it is ours alone
3 Planting a tree is like what? | sadaqah that keeps on giving | a race | a secret
@ Plant a seed or water a plant today.
+
- 🌴 | Another hadith says: if the Last Day comes and you have a small plant in your hand, plant it if you can!
- ♾️ | A tree can live for a hundred years. Every bird that eats from it brings a reward for the person who planted it.
- 📖 | In Jannah you can plant trees, too. A palm tree is planted for you when you say: subhanallahil-azimi wa bihamdih.
3 The Last Day comes and you have a plant in your hand. What do you do? | Plant it | Throw it away | Sell it
3 How is a palm tree planted for you in Jannah? | By words that praise Allah | With a spade | With money
3 Why can planting one tree bring rewards for many years? | Animals and people keep using it | It is heavy | It has a name
~ Musnad Ahmad (plant it), Jami' at-Tirmidhi 3465 (a palm tree; graded sahih by al-Albani)

== little | A little every day | 🐢 | Small good deeds, again and again
h little | Allah loves the good deeds we keep doing, even if they are small.
- 📖 | One line of Quran each day is better than a lot once and then stopping.
- 🐢 | Slow and steady! A little each day becomes a lot.
- 🗓️ | Choose one small good deed. Do it every day.
! tap | Which ones can you do every day? | 📖 read one verse; 😊 smile; 🛏️ make your bed; 🤲 make a short dua | 🕋 go on hajj; 🌳 plant a forest
1 Which deeds does Allah love most? | 🗓️ the ones we keep doing | 🎆 the biggest one, once | 📣 the loudest one
1 Which is a small deed for every day? | 📖 reading one verse | 🕋 going on hajj | 🏰 building a castle
2 Is a small deed good enough? | Yes, if we keep doing it | No, never | Only on Friday
2 What happens to a little each day? | It becomes a lot | It goes away | Nothing
3 You read Quran for one day and then stop. What is better? | a little every day | nothing at all | a lot, but only once
@ Choose your small deed. Do it for seven days.
+
- 📈 | One page of Quran a day is 365 pages a year. That is more than half of the whole Quran!
- 🧗 | Three men wanted to do too much: one would pray all night, one would fast every day. The Prophet ﷺ said: I fast and I eat, I pray and I sleep.
- 🔗 | Tie a new good habit to something you already do. For example: after I brush my teeth, I make a dua.
3 What did the Prophet ﷺ say to the men who did too much? | I pray and I sleep | Do even more | Stop praying
3 How can you keep a good habit? | Tie it to something I already do | Do it once | Wait until I am old
3 Which one does Allah love more? | A small deed every day | A big deed one time and then nothing | Only big deeds
~ Sahih al-Bukhari 5063 (the three men)

== neighbour | Be good to your neighbour | 🏘️ | The angel said it again and again
h neighbour | Jibril told me again and again to be good to neighbours. I thought he would tell us to share our family's money with them!
- 🏘️ | A neighbour is someone who lives near you. It doesn't matter if they are Muslim or not.
- 🍲 | We share food, say salam or hello, and help carry the shopping.
- 🔇 | We don't make loud noise when they are sleeping, and we don't leave rubbish at their door.
! sort | Is it a good neighbour? | A good neighbour: 🍲 shares food; 👋 says hello; ❄️ clears their snow | Not a good neighbour: 📢 shouts at night; 🗑️ leaves rubbish; ⚽ breaks a window and runs
1 Who is a neighbour? | 🏘️ Someone who lives near you | 🧸 A toy | 🐟 A fish
1 What can we share with them? | 🍲 Food | 🤧 A cold | 😠 Bad words
2 Who told the Prophet to be good to neighbours? | Jibril | A farmer | A king
2 Your neighbour is sleeping. What do you do? | 🤫 Play quietly | 🥁 Play the drum | 📢 Shout
3 Must a neighbour be Muslim for us to be kind? | No, we are kind to all neighbours | Yes | Only if they give us sweets
@ Take something nice to a neighbour with a grown-up.
+
- 🥣 | The Prophet ﷺ told Abu Dharr: when you cook soup, add more water, and give some to your neighbours.
- 🚫 | He also said that a person is not a true believer if the neighbours are not safe from their harm.
- 📏 | The neighbour whose door is closest should get your gift first.
3 What did he tell Abu Dharr to do with soup? | Add water and share it | Sell it | Eat it all
3 You have one gift. Which neighbour gets it first? | The one with the closest door | The richest one | The one far away
3 Who is not a true believer, says the hadith? | One whose neighbours are not safe from him | One who has no garden | One who lives alone
~ Sahih Muslim 2625 (soup), Sahih al-Bukhari 6016 (safe neighbours), 6020 (the closest door)

== easy | Make it easy | 🪶 | Bring good news
h makeeasy | Make things easy and not hard. Give people good news, and don't scare them away.
- 🧒 | Your little brother is learning to pray. Don't laugh at his mistakes. Help him gently.
- 😊 | When someone tries something new, say: well done! Try again!
- 🎈 | Good news makes people happy. Tell them: Allah loves you when you try.
! sort | Easy or hard? | It makes things easy: 👏 good try; 🤝 I will help you; 🐢 take your time | It makes things hard: 😂 that is so bad; 😤 hurry up; 🙄 you never learn
1 How should we help others? | 🪶 Gently | 📢 By shouting | 😂 By laughing
1 What do we give people? | 🎈 Good news | 😱 A fright | 🪨 A stone
2 Your friend reads slowly. What do you say? | 😊 Take your time | 😤 Hurry up | 🙄 I am better
2 A new friend prays for the first time and makes a mistake. What do you do? | 🤝 Help kindly | 😂 Laugh | 📣 Tell everyone
3 Why shouldn't we scare people about Islam? | They may run away from something good | They may get hungry | It takes too long
@ Help someone learn something today. Use only kind words.
+
- 🕌 | Once a man from the desert did something very wrong in the mosque: he used it as a toilet! People got angry. The Prophet ﷺ let him finish, had water poured over it, and explained it kindly.
- ⚖️ | When he could choose between two things, the Prophet ﷺ chose the easier one, as long as it was not wrong.
- 📏 | Easy doesn't mean leaving out our prayers. It means that we don't make Islam harder than Allah made it.
3 What did the Prophet ﷺ do about the man in the mosque? | He explained it kindly | He hit him | He shouted at him
3 Which choice did the Prophet ﷺ take? | The easier one, if it was not wrong | Always the hardest | The one people liked
3 Islam is easy. Which one goes too far? | Leaving out our prayers | Being gentle | Explaining well
~ Sahih al-Bukhari 220 (the man in the mosque), 3560 (the easier choice)

== promise | Keep your promise | 🤞 | Three bad signs
h promise | There are three bad signs: telling lies, breaking promises, and not looking after what people trust you with.
- 🤞 | You said: I will tidy my room. Then you must do it. That is a promise!
- 🔑 | Someone gives you something to look after. Keep it safe and give it back.
- 💚 | People love to be with someone they can trust.
! sort | Which child can you trust? | You can trust this one: ✅ tells the truth; 🤝 keeps promises; 📚 gives the book back | Not this one: 🤥 tells lies; 💔 forgets promises; 🧸 loses your toy and hides it
1 What do we do with a promise? | 🤝 Keep it | 💔 Break it | 🙈 Forget it
1 You borrowed a book. What do you do? | 📚 Give it back | 🖍️ Draw in it | 🎒 Keep it
2 How many bad signs are in the hadith? | 3️⃣ Three | 1️⃣ One | 9️⃣ Nine
2 Which one is a bad sign? | 🤥 Telling lies | 😊 Smiling | 🤲 Praying
3 You can't keep a promise because you are ill. What do you do? | Tell them and say sorry | Say nothing | Say you never promised
@ Make one small promise today, and keep it.
+
- 🎭 | The word in the hadith is munafiq, a hypocrite: someone who looks good on the outside but is different inside.
- 🧭 | A person can make one of these mistakes and still be a Muslim. The hadith warns us not to let it become our habit.
- 🗣️ | Before you promise, think: can I really do it? And say: in sha Allah.
3 What is a hypocrite? | Someone who is different inside from outside | Someone who is shy | Someone who is ill
3 What should you do before you promise? | Think if you can do it | Promise quickly | Cross your fingers
3 Why does the hadith tell us these signs? | So that we don't let them become habits | So that we call others names | So that we stop talking

== body | Like one body | 🧍 | We care when others hurt
h body | The believers are like one body. When one part hurts, the whole body feels it.
- 🦶 | You hurt your toe. Your eyes cry, your hands hold it, and you can't sleep! All of you helps.
- 🌍 | When Muslims are hungry or hurt somewhere, we feel sad, make dua and help.
h wall | We are also like bricks in a wall. Each one holds up the other.
! tap | Your friend is hurting. What can you do? | 🤲 make a dua; 🤗 stay with them; 🩹 get help; 🎁 share something | 😂 laugh; 🚶 walk away
1 What are the believers like? | 🧍 One body | 🌧️ Rain | 🍕 A pizza
1 Your friend falls. What do you do? | 🤝 Help | 😂 Laugh | 🏃 Run away
2 When your toe hurts, who feels it? | The whole body | Only the toe | Nobody
2 What do bricks in a wall do? | 🧱 Hold each other up | 🏃 Run | 🎵 Sing
3 Muslims far away are hungry. What fits this hadith? | We make dua and send help | It is too far to matter | We wait for others
@ Make a dua for people who are hungry or not safe today.
+
- 🤲 | The Prophet ﷺ put his fingers together, like this, to show how believers hold each other up. Try it with your own fingers!
- 🧩 | In a body, the eye and the foot are different, but both are needed. In a family or a class, everyone brings something.
- 📬 | When you make a dua for someone who isn't there, an angel says: ameen, and the same for you!
3 What does the angel say when you make dua for someone? | Ameen, and the same for you | Wait | Louder
3 How did the Prophet ﷺ show the wall? | He put his fingers together | He built one | He drew it
3 What does the body teach us about people who are different? | Everyone is needed | Everyone must be the same | Only the eye is needed
~ Sahih Muslim 2732 (dua for someone who isn't there), Sahih al-Bukhari 481 (the fingers)

== friend | Choose good friends | 🌹 | The perfume seller and the blacksmith
h musk | A good friend is like someone who sells perfume. A bad friend is like someone who blows on a smoky fire.
- 🌹 | Near the perfume seller, you smell nice too. He may even give you some!
- 🔥 | Near the smoky fire, your clothes may burn, or you will smell bad.
- 🤝 | A good friend helps you to be good. So be a good friend yourself!
! sort | What kind of friend is it? | Like perfume: 🤲 says let's pray; ✅ tells the truth; 🤝 helps you | Like smoke: 🤥 says let's lie; 😈 says let's take it; 😂 laughs at others
1 What is a good friend like? | 🌹 A perfume seller | 🔥 A smoky fire | 🪨 A stone
1 What does a good friend say? | 🤲 Let's pray | 🤥 Let's lie | 🥊 Let's fight
2 What may happen near the fire? | 🔥 Your clothes may burn | 🌹 You smell nice | ❄️ You get cold
2 Your friend says: let's take the sweets. What do you say? | No, that is wrong | Yes, quickly | Take mine, too
3 Why do friends matter so much? | We become like them | They give us toys | We need someone to win against
@ Tell a friend why you like being with them.
+
- 🪞 | Another hadith says: a person follows the way of a close friend. So look carefully at whom you choose.
- 💬 | You can be kind to everybody and still choose carefully who your closest friends are.
- 📱 | Videos, games and people online are like friends, too. Ask: do they smell of perfume or of smoke?
3 What does a person follow, says the other hadith? | The way of a close friend | The way of the wind | The way of the rich
3 Can we be kind to someone who isn't a good example? | Yes, but we don't copy them | No, never | Yes, and we copy them
3 A video teaches you bad words. What is it like? | The smoky fire | The perfume | The wall
~ Sunan Abi Dawud 4833 (the way of a friend; graded hasan by al-Albani)

== hearts | Allah looks at hearts | ❤️ | Not at faces or clothes
h hearts | Allah doesn't look at your body or your face. He looks at your heart.
- 👗 | New shoes and nice clothes are fine. But they don't make a person better than others.
- ❤️ | A good heart loves Allah, wants good for others and doesn't stay angry.
- 🌈 | Tall or short, dark or light, fast or slow: Allah made us all.
! tap | What makes a heart beautiful? | 💚 loving Allah; 🤍 forgiving; 🫶 wanting good for others; ✅ being honest | 👟 expensive shoes; 😤 being proud
1 What does Allah look at? | ❤️ Our hearts | 👟 Our shoes | 💇 Our hair
1 Is a rich person better than a poor person? | No, a good heart matters | Yes | Only on Eid
2 What makes a heart good? | 🫶 Wanting good for others | 👑 A crown | 🍬 Sweets
2 A child in your class wears old clothes. What do you do? | 😊 Be a friend | 😂 Laugh | 🙈 Look away
3 Someone gives a lot, but only to be famous. What does Allah see? | What is in the heart | Only the money | Nothing
@ Say something nice about a person's heart, not about how they look.
+
- 🔎 | In another version of this hadith, it says: He looks at your hearts and your deeds. A good heart shows in what we do.
- 🫀 | The Prophet ﷺ said: there is a piece in the body. If it is good, the whole body is good. It is the heart.
- 🧼 | How do we clean a heart? We remember Allah, ask for forgiveness and stop being jealous.
3 Which part makes the whole body good? | The heart | The hand | The hair
3 How do we clean our hearts? | By remembering Allah and asking for forgiveness | With soap | By sleeping
3 Someone says: my heart is good, so I don't need to do good deeds. Is that right? | No, a good heart shows in deeds | Yes | Yes, on weekdays
~ Sahih Muslim 2564 (hearts and deeds), Sahih al-Bukhari 52 (the piece in the body)

== wipeout | Good deeds wipe away bad ones | 🧽 | What to do after a mistake
h wipe | Remember Allah wherever you are. After a bad deed, do a good one to wipe it away. And be nice to people.
- 🧽 | A sponge wipes a dirty table clean. A good deed does that for a mistake!
- 😔 | You shouted at your brother. Say sorry to him and to Allah. Then do something kind for him.
- 👀 | Wherever you are, at home, at school or alone, Allah sees you.
! match | What can you do to put it right? | 😠 I shouted = I say sorry and hug; 🥛 I spilled milk = I wipe it up; 🧸 I took a toy = I give it back
1 What can we do after a mistake? | 🧽 Do something good | 🙈 Hide | 😴 Sleep
1 How should we treat people? | 😊 Nicely | 😠 Meanly | 🙄 Rudely
2 Where should we remember Allah? | 🌍 Everywhere | Only at the mosque | Only in bed
2 You shouted at your sister. What comes first? | Say sorry | Shout again | Tell a joke
3 How many things does this hadith teach us? | Three | One | Ten
@ Did you make a mistake today? Say sorry, and do one kind thing.
+
- 🛡️ | The word in the hadith is taqwa. It means being careful to do what Allah loves and to stay away from what He doesn't.
v 41:34 | When someone does something bad to you, answer with something better.
- 📌 | If we took something or hurt someone, one more prayer isn't enough. We must also put it right with that person.
3 What is taqwa? | Being careful to do what Allah loves | Being clever | A kind of food
3 What does the Quran say about answering something bad? | Answer with something better | Answer with something worse | Never answer
3 You broke a friend's pen. What puts it right? | Say sorry and give a new one | Only say a prayer | Buy yourself a pen

== learnpath | The road to knowledge | 🎒 | Learning leads to Jannah
h road | If you go somewhere to learn, Allah makes your road to Jannah easy.
- 🎒 | When you go to school or to Quran class, you are on that road!
- ❓ | Asking a question is good. Nobody knows everything.
- 📚 | We learn about Allah, and we learn useful things like reading, numbers and how to help sick people.
! tap | How can you learn? | 📖 read a book; ❓ ask a question; 👂 listen to your teacher; ✍️ write it down | 🙉 cover my ears; 😴 sleep in class
1 What does learning help us reach? | 🏞️ Jannah | 🌑 The moon | 🏝️ An island
1 You don't understand something. What do you do? | ❓ Ask | 😢 Give up | 🤐 Hide it
2 Which of these is on the road to knowledge? | 🎒 Going to Quran class | 🛋️ Watching cartoons all day | 🥊 Fighting
2 What makes your learning a good deed? | Doing it for Allah | Being the fastest | Getting a sticker
3 You know something useful. What do you do with it? | Teach it to others | Keep it secret | Sell it
@ Teach someone at home one thing that you learned here.
+
- 🕌 | The same hadith says: when people come together to read and learn the Quran, peace comes down on them, mercy covers them and angels are around them.
- 📜 | The first word of the Quran that came down was: read!
- 🌊 | Prophet Musa travelled very far to learn from Khidr. Even a prophet wanted to learn more.
3 What is around people who learn the Quran together? | Angels | Clouds | Walls
3 What was the first word that came down? | Read | Run | Build
3 To whom did Prophet Musa travel to learn? | Khidr | Firawn | Bilal
~ Sahih Muslim 2699, Quran 96:1 and 18:60 to 18:82

# manners | Good manners | 🤝 | Being good to parents, friends and neighbours

== parents | Kind to parents | 👪 | Allah asks us to be good to them
v 17:23 | Worship only Allah, and be good to your parents.
- 👂 | When they call you, come quickly. When they talk, listen.
- 🤐 | The next words in the Quran say: don't even say uff to them. Uff is a grumpy sound.
- 🧹 | Help at home without being asked. Allah loves that.
d 17:24 | Say this dua for your parents.
! sort | Dad says it is time to tidy up. | Good: 😊 Yes, Dad!; 🧹 starting right away; 🤝 helping my brother, too | Not good: 😩 Uff!; 🙉 not listening
1 Who does Allah ask us to be good to? | 👪 our parents | 🧸 our toys | 📺 our television
1 Mum asks for help. What do you say? | 😊 Yes, Mum | 😩 Uff | 🙅 No
2 Which grumpy word must we not say to parents? | uff | salam | please
2 What can we ask Allah for our parents? | to have mercy on them | to give us sweets | to make them tired
3 In the verse, what comes right after worshipping Allah? | being good to parents | building a house | travelling far
@ Do one job at home today before anyone asks.
+
- 👂 | The Quran says: speak to them with noble words, and lower the wing of kindness. Like a bird that covers its little ones!
- 🚫 | If parents ask for something that Allah doesn't allow, we don't do it, but we still stay kind to them.
- 🤲 | We can be good to them even after they die: we make dua, give sadaqah for them and are kind to their friends.
3 What does the wing of kindness mean? | Being gentle and humble with parents | Having wings | Flying away
3 A parent asks for something haram. What do we do? | We don't do it, but we stay kind | We shout | We do it
3 How can we be good to parents who have died? | Make dua for them | Forget them | We can't
~ Quran 17:23, 17:24 and 31:15, Sahih Muslim 1631 (dua of a child), 2552 (their friends)

== tease | No teasing | 🙅 | We don't make fun of people
v 49:11 | Don't laugh at other people. They may be better than you.
- 🙅 | We don't call people bad names. It hurts their hearts.
- 🌈 | Allah made people with many colours and languages. That is beautiful.
- 🤝 | If someone is being teased, be a friend. Tell a grown-up.
! sort | Kind or teasing? | Kind: 😊 I like your drawing; 🤝 Come and play with us; 👏 Good try! | Teasing: 😝 You talk funny; 👉 pointing and laughing; 🏷️ a bad nickname
1 A boy falls down. What do you do? | 🤝 help him up | 😂 laugh at him | 📷 take a photo
1 What do we call people? | 😊 their good names | 😝 bad names | 🐒 animal names
2 Someone is being teased. What do you do? | Be a friend and tell a grown-up | Laugh too | Walk away and forget
2 Why are people different? | Allah made them that way | It is a mistake | Nobody knows
3 Why should we not laugh at others? | They may be better than us | They are always sad | They are too loud
@ Say something nice to someone who looks different from you.
~ Quran 30:22 (many languages and colours), 49:13
+
- 📖 | The same verse has more: don't point out each other's faults, and don't call each other bad names.
- 😂 | It is only a joke if everyone laughs. If one person is hurt, it isn't a joke.
- 🦸 | If you see teasing, you can do three things: sit with the person, say stop, and tell a grown-up.
3 When is a joke not a joke? | When somebody is hurt | When it is short | When I laugh
3 What can you do when you see teasing? | Sit with the person and get help | Film it | Laugh a bit
3 What else does the verse tell us not to do? | Call people bad names | Call people for dinner | Say salam
~ Quran 49:11

== thanks | Say thank you | 🙏 | Alhamdulillah and jazakallah khayr
- 🎁 | Count your gifts: eyes, food, a home, a family. They all come from Allah.
- 😊 | We thank Allah by saying alhamdulillah. It means: all praise is for Allah.
v 14:7 | If you say thank you to Allah, He will give you more.
h thanks | If you don't thank people, you haven't really thanked Allah.
- 🗣️ | To thank a person, say: jazakallahu khayran. It means: may Allah give you good.
! tap | What can we thank Allah for? Tap them all. | 👀 eyes; 🍞 food; 🏠 a home; 👪 family; 🌧️ rain; 😴 sleep
1 What do we say to thank Allah? | 😊 alhamdulillah | 👋 goodbye | 😠 not again
1 Someone gives you a gift. What do you do? | 🙏 say thank you | 🏃 run away | 😒 ask for more
2 What does alhamdulillah mean? | All praise is for Allah | Peace be on you | Good night
2 What does Allah give to thankful people? | more | less | nothing
3 If you don't thank people, who have you also not thanked? | Allah | the sun | yourself
@ At dinner, everyone says one thing they are thankful for.
+
- 🧮 | The Quran says: if you try to count the gifts of Allah, you will never finish.
- 3️⃣ | We thank Allah in three ways: with our heart, by knowing it is from Him; with our tongue, by saying alhamdulillah; and with our body, by using the gift well.
- 👀 | The Prophet ﷺ said: look at people who have less than you, not at those who have more. Then you will see your gifts.
3 How do we thank Allah for our eyes with our body? | We look at good things | We close them | We buy glasses
3 At whom should we look, to feel thankful? | At people who have less | At people who have more | At nobody
3 Can we count all the gifts of Allah? | No, never | Yes, there are ten | Yes, with a computer
~ Quran 14:34, Sahih Muslim 2963 (look at those who have less)

== knock | Knock and ask | 🚪 | We ask before we go in or take
- 🚪 | Is the door closed? Knock first. Wait until someone says come in.
v 24:27 | Don't go into other people's homes until you have asked and said salam.
- 🧸 | Do you want to play with your friend's toy? Ask first. Then give it back.
- 📵 | We don't read other people's messages or listen at doors.
! order | You visit a friend. What comes first? | ✊ knock on the door > 👋 say salam > ⏳ wait > 😊 go in when they say yes
1 The door is closed. What do you do first? | ✊ knock | 💥 push it open | 🪟 climb in
1 You want your friend's toy. What do you do? | 🗣️ ask first | 🤏 take it | 🙈 hide it
2 Nobody says come in. What do you do? | Go away and come back later | Open the door | Shout loudly
2 What do we say when we go into a home? | salam | where is the food? | nothing
3 Which one is bad manners? | listening at a door | knocking first | giving a toy back
@ Knock on every closed door today.
~ Quran 24:28 (if you are told to go back, then go back), 49:12 (don't spy)
+
- 3️⃣ | The Prophet ﷺ said: ask three times. If nobody answers, go back.
- 🗣️ | When someone asks who is it, don't say: me! Say your name. The Prophet ﷺ didn't like the answer me, me.
- 🌙 | The Quran tells children to ask before going into their parents' room at three times: before Fajr, at midday rest and after Isha.
3 How many times do we knock and ask? | Three | Ten | Once, then go in
3 Someone asks: who is it? What do you say? | My name | Me! | Guess!
3 When should children ask before going into their parents' room? | Before Fajr, at midday rest and after Isha | Never | Only on Eid
~ Sahih al-Bukhari 6245 (three times), 6250 (say your name), Quran 24:58

== share | Share and help | 🍎 | We look after each other
v 76:8 | Good people give food to others, even when they love it themselves.
- 🍕 | You have two slices, and your friend has none. Give one away!
h help | If you help someone who needs it, Allah will help you.
- 🏘️ | We share with our neighbours, too. We can bring them food and say salam.
! match | Who needs what? | 🥵 a thirsty boy = 💧 water; 😢 a sad friend = 🤗 a hug; 🎒 a heavy bag = 🤝 help to carry; 🍽️ a hungry person = 🍞 bread
1 Your friend has no snack. What do you do? | 🍎 share yours | 😋 eat it fast | 🙈 hide it
1 Someone is thirsty. What do you give? | 💧 water | 🧦 a sock | 🖍️ a crayon
2 If you help someone, who will help you? | Allah | nobody | a robot
2 What can we do for our neighbours? | share food and say salam | make a lot of noise | ignore them
3 Good people give away food even when what? | they love it themselves | they are asleep | it is old
@ Share something you really like today.
~ Sahih Muslim 2625 (share your soup with your neighbours)
+
- 🍲 | The Prophet ﷺ said: food for two is enough for three, and food for three is enough for four.
- 🌙 | A family in Madinah had food only for their children. A hungry guest came. They put the lamp out and pretended to eat, so that he could eat. Allah praised them!
- 🤫 | The best sadaqah can be secret: so secret that the left hand doesn't know what the right hand gives.
3 Food for two is enough for... | three | nobody | one
3 Why did the family put out the lamp? | So that the guest wouldn't know that they weren't eating | They were sleepy | To save oil
3 What is special about secret sadaqah? | It is only for Allah | It is bigger | It is faster
~ Sahih al-Bukhari 5392 (food for two), 3798 (the guest), 1423 (secret sadaqah)

== patience | Be patient | ⏳ | Sabr makes us strong
- ⏳ | Sabr means being patient. It means staying calm when something is hard.
v 2:153 | Ask Allah for help by being patient and by praying. Allah is with people who are patient.
- 🌱 | A seed takes time to grow. Good things take time.
- 🧩 | When something is hard to learn, don't give up. Try again.
! sort | Patient or not? | Patient: ⏳ waiting for my turn; 🧩 trying again; 🤒 staying calm when sick | Not patient: 😭 crying for a toy; 😠 pushing in line
1 It isn't your turn yet. What do you do? | ⏳ wait | 😠 push | 😭 cry
1 The puzzle is hard. What do you do? | 🧩 try again | 💥 break it | 🏃 give up
2 What does sabr mean? | being patient | being fast | being loud
2 Who is Allah with? | people who are patient | people who push | people who shout
3 Which two things does the verse tell us to use? | patience and prayer | money and toys | food and sleep
@ Let someone else go first today.
+
- 3️⃣ | There are three kinds of sabr: to keep doing what Allah asks, to stay away from what is wrong, and to stay strong when things are hard.
- 1️⃣ | The Prophet ﷺ said that real patience is at the first moment, when the bad thing happens.
- 🗣️ | When something bad happens, we say: inna lillahi wa inna ilayhi raji'un. It means: we belong to Allah, and we go back to Him.
3 When is real patience? | At the first moment | After a year | When it is over
3 Getting up for Fajr when it is cold is... | sabr in doing what Allah asks | a waste of time | not allowed
3 What do we say when something bad happens? | We belong to Allah, and we go back to Him | It isn't fair | Whose fault is it?
~ Sahih al-Bukhari 1302 (the first moment), Quran 2:155 to 2:157

== waste | Don't waste | 🚰 | Water, food and time
- 🚰 | Turn off the tap while you brush your teeth. Water is a gift from Allah.
- 🍚 | Take only as much food as you can eat. You can always take more.
v 17:27 | People who waste things are like brothers of the devils.
- 💡 | Turn off the light when you leave the room. Use both sides of the paper.
! sort | Waste or no waste? | We don't waste: 🚰 close the tap; 🍚 a small plate first; 📄 use both sides | We waste: 🚿 a very long shower; 🗑️ throw good food away; 💡 lights on all day
1 What do you do while you brush your teeth? | 🚰 Turn off the tap | Let it run | Splash
1 How much food do we take? | 🍚 What we can eat | All of it | A mountain
2 Who gave us water? | Allah | The tap | The shop
2 There is food left. What do you do? | 🥡 Save it for later | 🗑️ Throw it away | 🙈 Hide it
3 You make wudu next to a big river. Do you still save water? | Yes, wasting is never good | No, there is enough | Only at night
@ Eat everything on your plate today.
~ Quran 7:31 and 17:26 to 17:27
+
- 💧 | The Prophet ﷺ made wudu with about one mudd of water. That is less than a big bottle!
- ⚖️ | The Quran praises people who don't waste and are not mean with money, either. They stay in the middle.
- 🌾 | He also taught us: if a piece of food falls, clean it and eat it. Don't leave it for Shaytan.
3 How much water did the Prophet ﷺ use for wudu? | Less than a big bottle | A bathtub | Ten buckets
3 What is the middle way with money? | Not wasting it and not being mean | Spending it all | Never giving any
3 A clean piece of bread falls on the table. What do you do? | Pick it up, clean it and eat it | Leave it | Step on it
~ Sahih al-Bukhari 201 (one mudd), Quran 25:67, Sahih Muslim 2033 (fallen food)

== forgive | Forgive others | 🕊️ | So that Allah forgives us
- 🕊️ | Your friend broke your crayon and said sorry. You can say: I forgive you.
v 24:22 | Forgive and let it go. Don't you want Allah to forgive you?
h forgive | When you forgive someone, Allah makes you more honoured, not less.
- 🎈 | Staying angry is like carrying a heavy bag. When you forgive, you put it down.
! order | How do we make peace? | 😤 I am angry > 🧘 I take a deep breath > 👂 I listen to my friend > 🕊️ I say: I forgive you > 🤝 We play again
1 Your friend says sorry. What do you say? | 🕊️ I forgive you | 😠 Go away | 🤐 Nothing
1 What is staying angry like? | 🎒 Carrying a heavy bag | 🍦 Eating ice cream | 🎈 Holding a balloon
2 What do we want from Allah? | That He forgives us | That He forgets us | That He is angry
2 What happens when we forgive? | Allah gives us honour | We become small | We lose our friends
3 Someone keeps hurting you. What is right? | Tell a grown-up, and you can still forgive | Never tell anyone | Hurt them back
@ Forgive someone in your heart before you sleep tonight.
~ Quran 24:22, Sahih Muslim 2588
+
- 👑 | Abu Bakr used to give money to a man called Mistah. Then Mistah helped to spread a lie about Abu Bakr's daughter. Abu Bakr wanted to stop giving.
- 💚 | Then this verse came down. Abu Bakr said: yes, I want Allah to forgive me! And he gave to him again.
- ⏳ | Two Muslims shouldn't stop talking to each other for more than three days. The better one is the one who says salam first.
3 What did Abu Bakr do after the verse came down? | He gave to the man again | He moved away | He took his money back
3 For how long may two Muslims stay angry and not talk? | Not more than three days | A month | A year
3 Who is the better one after a fight? | The one who says salam first | The one who waits | The one who shouts
~ Sahih al-Bukhari 4750 (Abu Bakr and Mistah), 6077 (three days)

== backbite | No talking behind backs | 🤐 | Even if it is true
- 🤐 | Talking about someone who isn't there, in a way they wouldn't like, is called backbiting.
v 49:12 | Don't spy on each other, and don't talk badly about each other.
- 💔 | Would you like it if people talked about you like that? It hurts.
- 😊 | When others start, say something nice about the person, or talk about something else.
! sort | Your friend isn't there. What can you say? | Good to say: 😊 she is so helpful; 🎨 he draws well; 🤲 I hope he gets well | Backbiting: 👕 her clothes are ugly; 🐢 he is so slow; 😂 did you see her hair
1 What is backbiting? | Saying mean things about someone who isn't there | Biting an apple | Saying salam
1 How does it make people feel? | 💔 Hurt | 😂 Happy | 😴 Sleepy
2 Your friends talk badly about a boy in class. What do you do? | 😊 Say something nice about him | 😂 Laugh with them | 📣 Tell more
2 May we spy on others? | 🚫 No | Yes, a little | Yes, at night
3 But it is true! Is it still backbiting? | Yes, even if it is true | No, true things are fine | Only on Fridays
@ Say three nice things about someone who isn't in the room.
~ Quran 49:12, Sahih Muslim 2589 (even if it is true)
+
- 📖 | The Prophet ﷺ explained it: it is saying something about your brother that he would dislike. If it's true, it is backbiting. If it isn't true, it is even worse: a false story.
- 🆘 | It is not backbiting to tell a parent or teacher that someone is being hurt. That is getting help.
- 📱 | Writing it in a message or a group chat counts, too.
3 You tell a teacher that a child is being hit. Is that backbiting? | No, that is getting help | Yes | Yes, if it is true
3 What is worse than backbiting? | Telling something that isn't even true | Saying nothing | Asking a question
3 Your friends write mean things in a chat. Does it count? | Yes, writing counts, too | No, only talking counts | No, nobody can hear it

== trust | Look after what you are given | 🔐 | Amanah
- 🔐 | Amanah is something that you must look after. Someone trusts you with it.
v 4:58 | Allah tells us to give back what people trusted us with.
- 📚 | A library book is an amanah. So is your friend's toy, and so is a secret.
- 🐈 | Your cat is an amanah, too. It needs you to feed it.
! match | How do you look after it? | 📚 A library book = keep it clean and bring it back; 🐈 A cat = give food and water; 🤫 A secret = don't tell it; 💰 Shop change = give it to Mum or Dad
1 What is an amanah? | 🔐 Something I must look after | 🍬 A sweet | 🎵 A song
1 What do you do with a library book? | 📚 Bring it back | 🖍️ Draw in it | 🗑️ Throw it away
2 Mum gives you money for the shop. Some is left. | 💰 Give it back to her | Keep it and say nothing | Buy sweets
2 Who needs you to give it food? | 🐈 A pet | 🪑 A chair | 🪨 A stone
3 A friend tells you a secret. When may you tell a grown-up? | When someone is in danger | When it is funny | When you are bored
@ Find something you borrowed. Give it back today.
~ Quran 4:58 and 23:8
+
- 🌙 | Even people who didn't believe in the Prophet ﷺ gave him their valuable things to keep safe. Before the hijrah he told Ali to give everything back to them.
- 🧍 | Your body, your eyes and your time are an amanah from Allah. So eat well, sleep enough and use your eyes for good things.
- 👑 | A hadith says that everyone is like a shepherd and must look after their flock. A leader, a father, a mother and you, too!
3 Before the hijrah, what did the Prophet ﷺ do with things people had given him? | He had them given back | He took them with him | He sold them
3 What does the hadith compare each of us to? | A shepherd | A sheep | A wolf
3 Why is your body an amanah? | Allah gave it to you to look after | You bought it | It belongs to your school
~ Ibn Hisham (the things given to the Prophet), Sahih al-Bukhari 893 (everyone is a shepherd)

# prophets | The prophets | 🚢 | True stories from the Quran

== adam | Adam, the first man | 🌱 | He said sorry, and Allah forgave him
- 🌱 | Allah made the first man from clay. His name was Adam, peace be upon him.
- 🏷️ | Allah taught him the names of all things.
- 🏞️ | Adam and his wife Hawwa lived in a beautiful garden. They could eat anything, but not from one tree.
- 🌳 | Shaytan tricked them, and they ate from that tree. Then they felt very sorry.
v 7:23 | They said: our Lord, we did wrong. Please forgive us and be kind to us.
- 💚 | Allah forgave them. When we make a mistake, we say sorry to Allah, too.
! order | Put the story in order. | 🌱 Allah makes Adam > 🏞️ They live in the garden > 🌳 They eat from the tree > 😢 They say sorry > 💚 Allah forgives them
1 Who was the first man? | 🌱 Adam | 🚢 Nuh | 🌙 Muhammad
1 What did Adam and Hawwa say after their mistake? | 😢 sorry | 😠 go away | 😴 good night
2 What did Allah make Adam from? | clay | gold | light
2 Who tricked them? | Shaytan | a bird | a king
3 What did Allah teach Adam? | the names of all things | how to sail a ship | how to count money
@ Did you make a mistake today? Say astaghfirullah: I ask Allah to forgive me.
~ Quran 2:30 to 2:37, 7:19 to 7:23. The Quran doesn't name his wife; the name Hawwa is from the hadith.
+
- 😤 | Allah told the angels to bow down to Adam. Iblis said no: I am better than him! You made me from fire, and him from clay. That was the first showing off.
- 🧠 | Adam knew the names of things, and the angels did not. Knowledge makes people special.
- 🪞 | Adam and Iblis both did wrong. Adam said: I was wrong, forgive me. Iblis said: it's not my fault. Be like Adam!
3 Why did Iblis not bow down? | He was too proud | He was asleep | He didn't hear
3 What was the difference between Adam and Iblis? | Adam said sorry | Adam was stronger | Iblis was kinder
3 What did Adam know that the angels did not? | The names of things | How to fly | How to build a ship
~ Quran 2:31 to 2:34, 7:11 to 7:23

== nuh | Nuh and the ark | 🚢 | He trusted Allah and built a ship
- 🗣️ | Nuh, peace be upon him, told people to worship only Allah. Most people didn't listen.
- 🔨 | Allah told him to build a big ship, far away from the sea. People laughed at him.
- 🦁 | Nuh took two of each animal, and the people who believed.
v 11:41 | Nuh said: come on board! In the name of Allah it will sail, and it will stop.
- 🌊 | Water came down from the sky and up from the ground. The ship was safe.
- ⛰️ | Then the rain stopped, and the ship came to rest on a mountain.
! order | Put the story in order. | 🔨 Nuh builds the ship > 🦁 The animals go in > 🌧️ The rain comes > 🌊 The ship sails > ⛰️ It rests on a mountain
1 What did Nuh build? | 🚢 a ship | 🏰 a castle | 🚗 a car
1 Who went on the ship? | 🦁 animals and people who believed | 🐟 only fish | 👑 kings
2 How many of each animal did he take? | two | one | ten
2 What did people do when he was building? | They laughed at him | They all helped him | They fell asleep
3 Where did the ship come to rest? | on a mountain | in a river | in a forest
@ Name ten animals. Walk like each one!
~ Quran 11:25 to 11:48, 54:11 and 54:12 (water from the sky and the ground)
+
- ⏳ | Nuh called his people for 950 years! He spoke at night and in the day, in secret and out loud. He never gave up.
- 👦 | One of his sons didn't come on board. He said: I will climb a mountain. But the water was too high. Everyone must believe for themselves.
- 😂 | People laughed while Nuh was building. Do the right thing even when others laugh.
3 For how long did Nuh call his people? | 950 years | One week | 30 years
3 What did his son say? | I will climb a mountain | I will build a ship | I am sorry
3 What do we learn when people laugh at Nuh? | Do right even if others laugh | Never build anything | Laugh back
~ Quran 29:14 (950 years), 71:5 to 71:9, 11:42 and 11:43 (his son)

== hud | Hud and the strong people | 💨 | Nobody is stronger than Allah
- 🏛️ | Long after Nuh lived the people of Ad. They were tall and strong, and they built big buildings.
- ☁️ | Allah sent them Prophet Hud, peace be upon him. He said: worship only Allah, and thank Him.
- 😤 | They showed off. They said: who is stronger than us?
v 41:15 | Didn't they see that Allah, who made them, is stronger than they are?
- 💨 | They saw a dark cloud and thought it was rain. It was a very strong wind. Hud and those who believed were safe.
! order | Tell the story. | 🏛️ The people of Ad are strong > 🗣️ Hud tells them about Allah > 😤 They show off > ☁️ A dark cloud comes > 💨 A strong wind blows
1 What were the people of Ad like? | 💪 strong and tall | 🐜 tiny | 🐟 good swimmers
1 What did Hud tell them? | ☝️ Worship only Allah | 🏃 Run faster | 🏠 Build more houses
2 What did they say to show off? | Who is stronger than us? | Can you help us? | We are sorry
2 What did they think the cloud would bring? | 🌧️ rain | 🍞 bread | 🐪 camels
3 Who is stronger than everyone? | Allah | The people of Ad | The wind
@ Are you good at something? Say: Allah gave me this. Alhamdulillah.
~ Quran 7:65 to 7:72, 41:15 and 41:16, 46:24 and 46:25
+
- 🌪️ | The Quran says that the wind blew for seven nights and eight days.
- 🌧️ | Hud promised them: if you ask Allah to forgive you, He will send you rain and make you even stronger. Saying sorry brings good things.
- 🪞 | Being strong or clever is a gift and a test. The question is: do I help people with it, or do I show off?
3 How long did the wind blow? | Seven nights and eight days | One hour | A whole year
3 What did Hud promise if they asked for forgiveness? | Rain and more strength | Gold | A longer summer
3 You are the strongest in your class. What is the best use of it? | Help someone who is weaker | Scare others | Tell everyone all day
~ Quran 69:6 and 69:7 (the wind), 11:52 (the promise)

== salih | Salih and the camel | 🐪 | A special camel from Allah
- ⛰️ | The people of Thamud cut their homes into the mountains.
- 🗣️ | Allah sent them Prophet Salih, peace be upon him.
v 7:73 | He said: worship Allah. You have no other god.
- 🐪 | Allah gave them a special camel as a sign. Salih said: let her eat and drink, and don't hurt her.
- 💧 | One day the camel drank from the well, and the next day the people did.
- 💔 | But some bad people hurt the camel. So Allah punished them. Salih and the believers were safe.
! sort | How do we treat animals? | Kind: 💧 give water; 🍽️ give food; 🤲 touch gently | Not kind: 🪨 throw stones; 🦶 kick; 🙈 forget to feed
1 Which animal was a sign from Allah? | 🐪 a camel | 🐘 an elephant | 🐝 a bee
1 Where did the people of Thamud have their homes? | ⛰️ in the mountains | 🌊 in the sea | 🌳 in the trees
2 How did they share the water? | One day each | The camel got none | They sold it
2 What did Salih ask them to do? | 🐪 Leave the camel in peace | 🏃 Race the camel | 🎨 Paint the camel
3 What do we learn from this story? | Listen to Allah, and don't hurt animals | Build homes in mountains | Camels drink a lot
@ Be extra kind to an animal today. Put out water for the birds.
~ Quran 7:73 to 7:79, 11:61 to 11:68, 26:141 to 26:158
+
- 🤐 | A few people did it, but the others knew and let it happen. If we see something wrong, we don't just stay quiet.
- 🗓️ | After they hurt the camel, Salih told them that they had three days left. They still didn't say sorry.
- 🏜️ | You can still see old homes cut into the rocks at a place called al-Hijr, in Arabia. The Prophet ﷺ passed it and told his companions to go by humbly.
3 What was wrong about the other people? | They knew and let it happen | They were asleep | They lived in tents
3 How many days did Salih say they had left? | Three | Thirty | A hundred
3 You see someone hurting a cat. What do you do? | Tell them to stop, or call a grown-up | Watch | Walk away
~ Quran 11:65 (three days), Sahih al-Bukhari 4419 (passing al-Hijr)

== ibrahim | Ibrahim and the fire | 🔥 | Allah kept him safe
- ⭐ | Ibrahim, peace be upon him, looked at a star, the moon and the sun. They all went away.
- ☝️ | He showed his people: these can't be God. Allah made them all!
- 🗿 | His people prayed to statues. Statues can't hear, talk or help.
- 🔥 | He broke the statues to teach them. They got angry and threw him into a big fire.
v 21:69 | Allah said: fire, be cool and safe for Ibrahim!
- 🕋 | Later, Ibrahim and his son Ismail built the Kaaba in Makkah.
! order | Put the story in order. | 🌙 He looks at the star, the moon and the sun > 🗿 He breaks the statues > 🔥 They throw him in the fire > ❄️ Allah makes it cool > 🕋 He builds the Kaaba
1 What did Allah make the fire? | ❄️ cool and safe | 🌋 hotter | 🌈 many colours
1 Can a statue hear us? | ❌ No | ✅ Yes | 🌙 At night
2 Who helped Ibrahim build the Kaaba? | his son Ismail | Nuh | a king
2 Why can't the sun be God? | It goes away, and Allah made it | It is too hot | It is yellow
3 What did Ibrahim and Ismail build? | the Kaaba | a ship | a bridge
@ Look at the moon tonight. Say: subhanallah, Allah made it.
~ Quran 6:75 to 6:79, 21:51 to 21:70, 2:127
+
- 🪓 | He broke all the statues except the biggest one. Then he said: ask the big one! They said: you know that they can't talk. That was his point!
- 🤝 | Allah called him khalil: a very close friend.
- 👪 | He is called the father of the prophets. Ismail, Ishaq, Yaqub, Yusuf, Musa, Isa and Muhammad ﷺ all came from his family.
3 Why did Ibrahim leave the biggest statue? | To make people think | He was tired | It was the nicest
3 What does khalil mean? | A very close friend | A builder | A king
3 Why is he called the father of the prophets? | Many prophets came from his family | He was very old | He wrote books
~ Quran 21:57 to 21:67, 4:125 (khalil)

== ismail | Ismail and the water of Zamzam | 💧 | Allah never forgets us
- 🏜️ | Allah told Ibrahim to take his wife Hajar and their baby Ismail to a dry, empty valley. Peace be upon them.
- 🎒 | They had some dates and a little water. Hajar trusted Allah. She said: then He won't forget us.
- ⛰️ | The water was finished, and the baby was thirsty. Hajar ran between two hills, Safa and Marwa, seven times.
- 💧 | Then an angel came, and water came out of the ground. This water is called Zamzam.
h zamzam | The angel told her: don't be afraid. Allah never forgets His people.
- 🕋 | People came to live near the water. The place became the city of Makkah!
! order | Tell the story. | 🏜️ They come to a dry valley > 🎒 The water is finished > ⛰️ Hajar runs seven times > 💧 Zamzam comes out of the ground > 🏘️ People come to live there
1 What was the name of the baby? | Ismail | Yusuf | Musa
1 What came out of the ground? | 💧 water | 🍯 honey | 🥛 milk
2 How many times did Hajar run between the hills? | 7️⃣ Seven | 2️⃣ Two | 🔟 Ten
2 What is the water called? | Zamzam | Nile | Safa
3 Hajar trusted Allah. What else did she do? | She ran and looked for help | She went to sleep | She got angry
@ When you drink water, remember Hajar. Say bismillah and alhamdulillah.
~ Sahih al-Bukhari 3364 (the whole story), Quran 14:37
+
- 🚶 | On hajj and umrah, Muslims walk between Safa and Marwa seven times, as Hajar did. It is called sa'i. Millions of people follow the steps of a brave mother!
v 2:127 | When Ismail was older, he and his father built the Kaaba. They said: our Lord, accept this from us.
- 🤝 | The Quran says that Ismail kept his promises, and that he told his family to pray and give zakah.
3 What is the walk between Safa and Marwa called? | Sa'i | Tawaf | Wudu
3 What did Ibrahim and Ismail say while they were building? | Our Lord, accept this from us | We are so strong | This is our house
3 What does the Quran praise Ismail for? | He kept his promises | He ran fast | He was a king
~ Quran 2:158 (Safa and Marwa), 19:54 and 19:55 (Ismail)

== yaqub | Yaqub, the patient father | 👕 | He never lost hope
- 👕 | Yaqub, peace be upon him, was the father of Yusuf. He had twelve sons.
- 😢 | When Yusuf was gone, Yaqub was very, very sad. He cried so much that he could not see.
v 12:86 | He said: I tell my sadness only to Allah.
- 🌟 | He said to his sons: go and look for Yusuf. Never give up hope in the mercy of Allah!
- 💚 | Many years later they put Yusuf's shirt on his face, and Yaqub could see again. The whole family was together!
! order | Tell the story. | 😢 Yusuf is gone > 🤲 Yaqub talks to Allah > 🔎 He tells his sons to look > 👕 They bring Yusuf's shirt > 👪 The family is together
1 Who was Yaqub's son? | 🌟 Yusuf | 🚢 Nuh | 🌊 Musa
1 How did Yaqub feel when Yusuf was gone? | 😢 very sad | 😂 happy | 😴 sleepy
2 To whom did he tell his sadness? | 🤲 Allah | 👑 The king | 🐺 A wolf
2 What helped him see again? | 👕 Yusuf's shirt | 👓 new glasses | 🍎 an apple
3 Is it wrong to cry when we are sad? | No, a prophet cried, too | Yes, always | Yes, after we turn five
@ Are you sad about something? Tell Allah about it in a dua.
~ Quran 12:16 to 12:18, 12:83 to 12:87, 12:93 to 12:100
+
- 🏅 | Yaqub was the son of Ishaq and the grandson of Ibrahim. Yusuf was a prophet too: four prophets, one after the other, in one family!
- 🕊️ | Yaqub called it beautiful patience: being sad, but not angry with Allah.
- 📜 | Before he died, Yaqub asked his sons: whom will you worship after me? They said: your God, the God of Ibrahim, Ismail and Ishaq, one God.
3 What is beautiful patience? | Being sad without being angry with Allah | Never being sad | Hiding from people
3 Who was Yaqub's grandfather? | Ibrahim | Nuh | Dawud
3 What was most important to Yaqub before he died? | That his sons worship only Allah | That his sons get his money | That they build a tower
~ Quran 12:18, 2:133. Sahih al-Bukhari 3382 (Yusuf, son of Yaqub, son of Ishaq, son of Ibrahim)

== yusuf | Yusuf and his brothers | 🌟 | He forgave them
- 🌟 | Yusuf, peace be upon him, was a boy who had a special dream.
v 12:4 | He told his father: I saw eleven stars, the sun and the moon bowing down to me.
- 🕳️ | His brothers were jealous. They put him in a deep well. Travellers found him and took him to Egypt.
- 🌾 | Yusuf stayed patient and good. Later he looked after all the food in Egypt.
- 🍞 | His brothers came to ask for food. They didn't know who he was!
v 12:92 | Yusuf told them: nobody will blame you today. Allah will forgive you.
! order | Put the story in order. | 🌟 Yusuf has a dream > 🕳️ His brothers put him in a well > 🐪 He goes to Egypt > 🌾 He looks after the food > 🤗 He forgives his brothers
1 What did Yusuf see in his dream? | 🌟 stars, the sun and the moon | 🐋 a big fish | 🚢 a ship
1 What did Yusuf do to his brothers in the end? | 🤗 He forgave them | 👊 He hit them | 🏃 He ran away
2 Where did his brothers put him? | in a well | on a ship | in a tree
2 How did his brothers feel at first? | jealous | sleepy | hungry
3 What was Yusuf's job in Egypt? | looking after the food | building ships | teaching birds
@ Is there someone you need to forgive? Do it today.
~ Quran, Surah Yusuf (12), above all 12:4 to 12:20, 12:55, 12:58 and 12:88 to 12:100
+
- ⛓️ | In Egypt, people told a lie about Yusuf, and he went to prison for years. Even there he taught others about Allah.
- 🐄 | The king had a dream of seven fat cows and seven thin ones. Yusuf explained it: seven good years and then seven hungry years. So save food!
- 🧩 | A well, a prison and then a palace. Yusuf couldn't see the plan at first, but Allah was leading him all the way.
3 What did the seven thin cows mean? | Seven hungry years | Seven rivers | Seven brothers
3 What did Yusuf do in prison? | He taught people about Allah | He gave up | He ran away
3 What does his whole story show? | Allah's plan can be hidden at first | Dreams are silly | Brothers are always mean
~ Quran 12:35 to 12:41, 12:43 to 12:49

== ayyub | Ayyub, who stayed patient | 🌿 | He was ill, and he trusted Allah
- 🌿 | Ayyub, peace be upon him, was a good and thankful man.
- 🤒 | Then he became very ill, and he lost his family. It was a very hard time.
- 🤲 | Ayyub did not complain about Allah. He stayed patient and made a dua.
v 21:83 | He said: I am hurting, and You are the kindest of all.
- 💧 | Allah told him: hit the ground with your foot. Cool water came out! He washed and drank, and he was well.
- 👪 | Allah gave him back his family, and many more with them.
! order | Tell the story. | 🤒 Ayyub becomes ill > 🤲 He makes a dua > 🦶 He hits the ground with his foot > 💧 Cool water comes out > 😊 He is well again
1 What was hard for Ayyub? | 🤒 He was very ill | 🐪 He had no camel | 📚 He had too many books
1 What did he do? | 🤲 He asked Allah | 😡 He shouted | 🏃 He ran away
2 What came out of the ground? | 💧 cool water | 🔥 fire | 🌻 flowers
2 What did he call Allah in his dua? | The kindest of all | The King of Egypt | The builder
3 What does Ayyub teach us? | Be patient and ask Allah | Never be ill | Water is cold
@ Do you know someone who is ill? Make a dua for them, or draw them a card.
~ Quran 21:83 and 21:84, 38:41 to 38:44
+
v 39:10 | Allah gives patient people their reward without counting.
- 💬 | Look at the dua of Ayyub. He didn't say: why me? He said what hurt and he praised Allah. We can learn to ask like that.
- 🩺 | Being patient doesn't mean doing nothing. We see a doctor, take medicine and make dua, all together.
3 What was special about the dua of Ayyub? | He praised Allah and didn't complain | It was very long | He asked for gold
3 How does Allah reward patient people? | Without counting | With one coin | Only after a year
3 You are ill. What is the best thing to do? | Make dua and take your medicine | Only wait | Be angry
~ Sahih al-Bukhari 5678 (for every illness Allah made a treatment)

== shuayb | Shuayb and the honest shop | ⚖️ | Don't cheat
- ⚖️ | The people of Madyan were sellers. But they cheated! They gave less than people paid for.
- 🗣️ | Allah sent them Prophet Shuayb, peace be upon him.
v 11:85 | He said: my people, fill the measure and be fair. Give people what is theirs.
- 😠 | Most of them laughed at him and didn't stop. So Allah punished them. Shuayb and the believers were safe.
- 🎲 | We don't cheat in shops, in games or at school.
! sort | Is it fair or is it cheating? | Fair: ⚖️ give the full amount; 🎲 wait for my turn; ✏️ do my own work | Cheating: 👀 copy a friend's test; 🍬 pay for one and take two; 🤥 change the score
1 What did the people of Madyan do wrong? | ⚖️ They cheated | 😴 They slept too much | 🎨 They painted walls
1 What did Shuayb tell them? | Be fair | Be rich | Be loud
2 You buy ten apples, but the seller gives you eight. What is that? | Cheating | A gift | A game
2 You see your friend's answers in a test. What do you do? | ✏️ Do my own work | 👀 Copy them | 📣 Read them out
3 Why should we be fair when nobody is looking? | Allah sees us | It is quicker | People will pay us
@ Play a game today. Follow every rule, even if you lose.
~ Quran 7:85 to 7:93, 11:84 to 11:95, 26:176 to 26:191
+
- 💰 | They asked Shuayb: does your prayer tell you what to do with our money? Yes! Islam is for the mosque and for the shop, too.
- 🪞 | Shuayb said: I don't want to tell you one thing and then do it myself. A good teacher does what he teaches.
- 📖 | A surah called Al-Mutaffifin warns people who want the full amount for themselves but give less to others.
3 Does Islam tell us how to buy and sell? | Yes, we must be fair | No, only how to pray | Only on Fridays
3 What makes a good teacher, as Shuayb said? | He does what he teaches | He talks a lot | He is rich
3 Who are the people in Surah Al-Mutaffifin? | People who give less than they should | People who travel | People who fast
~ Quran 11:87 and 11:88, 83:1 to 83:3

== musa | Musa and the sea | 🌊 | Allah opened a path
- 🧺 | When Musa, peace be upon him, was a baby, a bad king called Firawn was hurting baby boys.
- 💧 | Allah told Musa's mother to put him in a chest and let the river carry it.
v 28:7 | Allah told her: don't be afraid and don't be sad. We will bring him back to you.
- 🤱 | The wife of Firawn found him and loved him. And Allah brought him back to his mother!
- 🏃 | When Musa grew up, Firawn chased him and his people to the sea.
v 26:62 | Musa said: my Lord is with me. He will show me the way.
- 🌊 | Musa hit the sea with his stick. The sea opened, and they walked across. They were safe!
! order | Put the story in order. | 🧺 Baby Musa floats on the river > 🤱 He goes back to his mother > 🏃 Firawn chases them > 🌊 The sea opens > 🎉 They are safe
1 What did the sea do for Musa? | 🌊 It opened | 🧊 It froze | 🔥 It burned
1 Where did baby Musa float? | 💧 on the river | ☁️ in the sky | 🏜️ in the desert
2 Who was the bad king? | Firawn | Dawud | Yusuf
2 What did Musa hit the sea with? | his stick | his shoe | a stone
3 What did Musa say when his people were afraid? | My Lord is with me | We are lost | Swim fast
@ When you are scared, say what Musa said: my Lord is with me.
~ Quran 28:4 to 28:13, 20:38 to 20:40, 26:52 to 26:67
+
- 🔥 | One night, Musa saw a fire on a mountain. There Allah spoke to him! That is why he is called the one who spoke with Allah.
- 🐍 | Allah turned his stick into a snake. The king's magicians saw it and knew that it wasn't a trick. They believed at once.
- 🗣️ | Musa was afraid to speak in front of Firawn. He made a dua: my Lord, open my heart and make my task easy. Allah also sent his brother Harun to help him.
3 What is Musa called? | The one who spoke with Allah | The builder | The one in the well
3 Who helped Musa to speak to Firawn? | His brother Harun | His uncle | A magician
3 You must speak in front of the class. Whose dua can you use? | The dua of Musa | The dua for rain | The dua for food
~ Quran 20:9 to 20:36, 4:164, 26:45 to 26:48

== dawud | Dawud and the giant | 🪨 | A brave boy, a king and a prophet
- 🪨 | There was a huge, strong fighter called Jalut. His army was big, and the believers were few.
- 🤲 | They asked Allah: make us patient, and help us stand firm.
- 💪 | Young Dawud, peace be upon him, was not afraid. With the help of Allah, he beat Jalut!
- 👑 | Allah made Dawud a king and a prophet, and gave him a book called the Zabur.
v 34:10 | He praised Allah so beautifully that the mountains and the birds joined in!
h hands | Dawud was a king, but he worked with his own hands for his food.
! match | What goes together? | 📜 Zabur = the book of Dawud; 🐦 Birds = praised Allah with him; 🪨 Jalut = the huge fighter; 🙌 His own hands = how he earned his food
1 Whom did Dawud beat? | Jalut | A lion | A fish
1 Who helped Dawud to win? | Allah | A giant | Nobody
2 What joined Dawud when he praised Allah? | ⛰️🐦 mountains and birds | 🚗 cars | 🐜 only ants
2 Which book did Allah give him? | The Zabur | The Injil | The Quran
3 Dawud was a king. How did he earn his food? | By working with his hands | He took it from people | He didn't eat
@ Do a job with your own hands today: wash, sweep or cook.
~ Quran 2:246 to 2:251, 34:10 and 34:11, 38:17 to 38:20
+
- ⚒️ | Allah made iron soft for Dawud. He made metal shirts that kept soldiers safe.
- 🌗 | The Prophet ﷺ said that the prayer and the fasting of Dawud were the most loved by Allah. He fasted one day and ate the next.
- 👥 | The believers in this story said: many small groups have beaten big groups, with the permission of Allah.
3 What did Dawud make from iron? | Shirts that protect soldiers | Pots | Coins
3 How did Dawud fast? | Every other day | Every day | Once a year
3 What did the believers say about small groups? | They can beat big groups if Allah allows it | They always lose | They should go home
~ Quran 21:80 (the armour), 2:249 (small groups), Sahih al-Bukhari 3420 (his prayer and fasting)

== sulayman | Sulayman and the ant | 🐜 | A king who said thank you
- 👑 | Sulayman, peace be upon him, was a prophet and a great king.
- 🐦 | Allah taught him the language of birds.
- 🐜 | One day his army came to a valley of ants. A little ant said: go into your homes, or they may step on you by mistake!
- 😊 | Sulayman heard the ant, and he smiled.
v 27:19 | He said: my Lord, help me to be thankful for the good things You gave me.
! match | Match them. | 👑 Sulayman = 🙏 a thankful king; 🐜 the ant = 🏠 told the others to go home; 🐦 the birds = 🗣️ he knew their language
1 Which tiny animal talked in this story? | 🐜 an ant | 🐘 an elephant | 🐟 a fish
1 What did Sulayman do when he heard the ant? | 😊 He smiled | 😠 He got angry | 😴 He slept
2 What did the ant tell the other ants? | Go into your homes | Run to the sea | Look for food
2 What did Sulayman ask Allah for? | help to be thankful | more gold | a bigger army
3 Whose language did Allah teach him? | the birds' | the stars' | the sea's
@ Look for ants outside. Be careful not to step on them!
~ Quran 27:15 to 27:19
+
- 🌬️ | Allah gave Sulayman the wind. In one morning it could take him as far as a month's journey! Jinn worked for him, too.
- ⚖️ | He was wise even when he was young. He and his father Dawud once judged about a field that sheep had eaten. Allah gave Sulayman the better answer.
- 🐜 | A king with an army listened to an ant. The more you have, the more gentle you should be.
3 What could take Sulayman very far in one morning? | The wind | A camel | A ship
3 Who was Sulayman's father? | Dawud | Musa | Nuh
3 What does the story of the ant teach a strong person? | Be careful with the small and weak | Ants are dangerous | Armies are big
~ Quran 34:12, 21:78 and 21:79, 27:17 to 27:19

== yunus | Yunus and the big fish | 🐋 | Allah hears us in the dark
- 🗣️ | Yunus, peace be upon him, told his people about Allah. They didn't listen, so he left them.
- 🚢 | He got on a ship. Then he had to go into the sea, and a huge fish swallowed him!
- 🌑 | It was very dark inside. Yunus was sorry that he had left. He called to Allah.
v 21:87 | He said: there is no god but You. You are perfect. I did wrong.
- 🏖️ | Allah heard him and saved him. The fish put him on the shore.
- 👥 | He went back to his people, and more than a hundred thousand of them believed!
! order | Put the story in order. | 🚢 Yunus gets on a ship > 🐋 A big fish swallows him > 🤲 He calls to Allah > 🏖️ He is safe on the shore > 👥 His people believe
1 What swallowed Yunus? | 🐋 a big fish | 🦁 a lion | 🐍 a snake
1 What did Yunus do inside the fish? | 🤲 He called to Allah | 🎵 He sang | 😴 He gave up
2 Where did the fish put him? | on the shore | in a well | on a mountain
2 Can Allah hear us in the dark? | Yes, always | No | Only when we shout
3 What happened when he went back to his people? | They believed | They laughed | They were gone
@ Learn the words of Yunus. Say them when you feel sad or sorry.
~ Quran 37:139 to 37:148, 21:87 and 21:88
+
- 📖 | The Quran says that if Yunus had not praised Allah a lot, he would have stayed inside the fish until the Last Day. The good he did before helped him when it was hard.
- 🌿 | When he lay on the shore, weak and ill, Allah made a plant with big leaves, like a pumpkin, grow over him for shade.
- 3️⃣ | It was dark in three ways: the night, the deep sea and the inside of the fish. Allah heard him through all of it.
3 What helped Yunus when it was hard? | He had praised Allah a lot before | He had a lamp | He could swim well
3 What did Allah let grow over him? | A plant with big leaves | A rose | A date palm
3 What does the darkness inside the fish teach us? | Allah hears us anywhere | Fish are dangerous | Never go on a ship
~ Quran 37:143 to 37:146

== zakariyya | Zakariyya's quiet dua | 🤫 | He asked for a child when he was old
- 🤍 | Zakariyya, peace be upon him, was a prophet. He was very old, and his hair was white.
- 🌸 | He looked after Maryam when she was a girl. Whenever he came to her, he found food with her. She said: it is from Allah!
- 🤫 | He and his wife had no children. So he asked Allah quietly for a good child.
- ✨ | The angels told him: you will have a son. His name is Yahya!
v 19:12 | Yahya became a prophet, too. Allah made him wise when he was still a child.
! order | Tell the story. | 🤍 Zakariyya is old and has no child > 🤫 He makes a quiet dua > ✨ The angels bring good news > 🎉 Yahya is born
1 What did Zakariyya ask Allah for? | a child | 🏰 a castle | 🐎 a horse
1 What was the name of his son? | Yahya | Ismail | Nuh
2 How did he make his dua? | 🤫 Quietly | 📢 With a big shout | 🎤 With a microphone
2 Whom did he look after? | 🌸 Maryam | Musa | Hajar
3 What does this story teach us about dua? | Nothing is too hard for Allah | Only young people can ask | We should ask only once
@ Make a quiet dua that only Allah can hear.
~ Quran 19:2 to 19:15, 3:37 to 3:41, 21:89 and 21:90
+
- 💚 | Yahya was gentle, clean of heart and very good to his parents. The Quran says that peace was on him the day he was born.
- 📖 | Allah told him: hold the Book strongly. That means: learn it well and live by it.
- 🏃 | The Quran tells us why the dua of this family was answered: they hurried to do good, and they called Allah with hope and with fear.
3 What does it mean to hold the Book strongly? | Learn it and live by it | Carry it in a bag | Never open it
3 How did Yahya treat his parents? | He was very good to them | He didn't know them | He argued with them
3 What did this family hurry to do? | Good deeds | Sleep | Buy things
~ Quran 19:12 to 19:15, 21:90

== isa | Isa, son of Maryam | 🌴 | The baby who talked
- 🌸 | Maryam was a very good woman who loved to worship Allah.
- 👶 | Allah gave her a baby without a father. Allah only says: be! And it is.
- 🌴 | She rested under a palm tree. Allah gave her fresh dates and water.
- 🗣️ | People asked her about the baby. Then baby Isa, peace be upon him, talked!
v 19:30 | He said: I am the servant of Allah. He gave me the Book and made me a prophet.
- 💚 | When he grew up, he made sick people well, with the permission of Allah. We love Isa. He is a prophet, not a god.
! order | Put the story in order. | 🌸 Maryam worships Allah > 🌴 She rests under a palm tree > 👶 Baby Isa is born > 🗣️ The baby talks > 💚 He grows up to be a prophet
1 Who was the mother of Isa? | 🌸 Maryam | 🌙 Khadijah | 🌱 Hawwa
1 What did baby Isa do? | 🗣️ He talked | 🏃 He ran | ✈️ He flew
2 What fruit did Maryam eat? | dates | apples | bananas
2 What did baby Isa say he was? | the servant of Allah | a king | an angel
3 How did Isa make sick people well? | with the permission of Allah | with magic | with sweets
@ Eat a date and say bismillah, like Maryam's fresh dates.
~ Quran 19:16 to 19:34, 3:45 to 3:49, 5:75
+
- 🐦 | With the permission of Allah, Isa made a bird from clay and it flew. He made a blind man see. These are miracles.
- ☁️ | Bad people wanted to kill him, but Allah saved him and raised him up. He will come back to the earth before the Last Day.
- 🌸 | A whole surah is named after his mother, Maryam. She is the only woman whose name is in the Quran.
3 Who let Isa do miracles? | Allah | A doctor | His friends
3 What did Allah do when people wanted to kill him? | He raised him up and saved him | He sent an army | Nothing
3 Which woman's name is in the Quran? | Maryam | Hajar | Khadijah
~ Quran 3:49, 4:157 and 4:158, Sahih al-Bukhari 3448 (he will come back)

# stories | Stories from the Quran | 🏔️ | The cave, the wise father, the queen and more

== cave | The sleepers in the cave | 🏔️ | Young people who trusted Allah
- 👥 | Some young people believed in Allah. But their king and their people worshipped other things.
- 🏔️ | They left and hid in a cave, with their dog.
d 18:10 | They made this dua: our Lord, be kind to us, and show us the right way.
- 😴 | Allah made them sleep, for more than three hundred years! He turned them from side to side, and their dog lay at the door.
- 🪙 | When they woke up, they thought it was one day. One went to buy food, but his coin was very, very old!
! order | Tell the story. | 🏃 They leave their people > 🏔️ They hide in a cave > 😴 They sleep for a long time > ⏰ Allah wakes them up > 🪙 They try to buy food with an old coin
1 Where did they hide? | 🏔️ in a cave | 🌳 in a tree | 🚢 on a ship
1 Which animal was with them? | 🐕 a dog | 🐈 a cat | 🐪 a camel
2 How long did they sleep? | More than 300 years | One night | A week
2 How long did they think they had slept? | A day or less | A hundred years | A month
3 What does this story show us? | Allah can bring people back to life | Caves are warm | Dogs sleep a lot
@ Make a cave with blankets. Tell the story inside.
~ Quran 18:9 to 18:26
+
v 18:13 | They were young people who believed in their Lord, and We guided them even more.
- 🔢 | They stayed for 309 years. How many people were in the cave? The Quran says: Allah knows best. We don't need to argue about it.
- ☀️ | The sun moved past the cave on the right in the morning and on the left in the evening, so it never burned them. Allah planned every little thing.
- 🕌 | The Prophet ﷺ taught us to read this surah, Al-Kahf, on Fridays.
3 How many years did they stay? | 309 | 30 | 1,000
3 How many people were in the cave? | Allah knows best | Exactly ten | Exactly two
3 On which day do we read Surah Al-Kahf? | Friday | Monday | Any birthday
~ Quran 18:22 and 18:25. Reading Al-Kahf on Friday: in Sahih al-Jami', graded sahih by al-Albani.

== luqman | Luqman's advice to his son | 💬 | A wise father
- 💬 | Luqman was a very wise man. The Quran tells us what he taught his son.
- ☝️ | He said: my dear son, never worship anything with Allah.
v 31:16 | Even if a good or bad deed is as tiny as a seed inside a rock, Allah will bring it out.
v 31:17 | My dear son, pray, tell people to do good, stop what is bad, and be patient.
- 🫏 | He also said: don't be proud, and don't shout. The ugliest sound is the voice of a donkey!
! tap | What did Luqman teach his son? | ☝️ worship only Allah; 🤲 pray; ⏳ be patient; 🤫 speak softly | 📢 shout at people; 😤 be proud
1 Who was Luqman? | A wise father | 🐘 A king with an elephant | 🚢 A sailor
1 What should we do with our voice? | 🤫 Speak softly | 📢 Shout | 🫏 Sound like a donkey
2 What is a tiny seed in a rock like? | Even a small deed that Allah knows | A big mountain | A toy
2 What did Luqman tell his son to do every day? | 🤲 Pray | 🏇 Ride a horse | 🎣 Fish
3 What was the very first thing he taught? | Don't worship anything with Allah | Don't shout | Walk nicely
@ Speak in a soft voice for one whole hour. Can you do it?
~ Quran 31:12 to 31:19
+
- 💝 | He starts with: ya bunayy. That means: my dear little son. Good advice is given with love.
- 🧱 | Look at the order. First what we believe, then prayer, then helping others, then how we walk and talk. Each step stands on the one before.
- 🚶 | He said: don't turn your face away from people, and don't walk around showing off.
3 What does ya bunayy mean? | My dear little son | Listen now | Be quiet
3 What comes first in his advice? | What we believe | How we walk | How we talk
3 How should we give advice to a friend? | With love and kind words | In front of everybody | By shouting

== garden | The brothers and the garden | 🌳 | They didn't want to share
- 🌳 | Some people had a garden full of fruit. They promised to pick it all early in the morning.
- 🤫 | They whispered: let no poor person come in today!
- 🌙 | At night, while they were asleep, Allah sent something that ruined the garden.
- 😮 | In the morning everything was black and empty. They said: we must be lost! No, this was their garden.
- 😔 | They were sorry. They said: we did wrong. We hope that our Lord gives us something better.
v 28:77 | Be good to others, as Allah has been good to you.
! order | Tell the story. | 🌳 The garden is full of fruit > 🤫 They plan not to share > 🌙 The garden is ruined at night > 😮 They see it in the morning > 😔 They say sorry to Allah
1 What was in the garden? | 🍇 fruit | 🧸 toys | 🚗 cars
1 Whom did they want to keep out? | Poor people | The king | Birds
2 What happened at night? | The garden was ruined | It snowed | They picked the fruit
2 How did they feel at the end? | 😔 Sorry | 😂 Funny | 😴 Sleepy
3 What was their mistake? | They didn't want to share | They woke up late | They planted too much
@ Share a fruit or a snack with someone today.
~ Quran 68:17 to 68:33
+
- 🤲 | They also didn't say in sha Allah, which means: if Allah wants. When we make a plan, we say in sha Allah.
- 🗣️ | One of them was wiser. He had told them to remember Allah, but they didn't listen. When a friend gives good advice, listen!
- 📈 | The Prophet ﷺ said that giving charity doesn't make your money less.
3 What did they forget to say? | In sha Allah | Good night | Thank you, garden
3 What did the wiser one tell them? | To remember Allah | To pick faster | To build a wall
3 Does charity make our money less? | No, the Prophet ﷺ said it doesn't | Yes, always | Only in summer
~ Quran 68:18 and 68:28, Sahih Muslim 2588 (charity doesn't make wealth less)

== qarun | Qarun and his keys | 🗝️ | He was rich and showed off
- 🗝️ | Qarun lived in the time of Musa. He had so much treasure that strong men could hardly carry the keys!
- 🗣️ | Good people told him: don't show off. Be good to others, as Allah was good to you.
- 😤 | He said: I got all this because I am so clever!
- ✨ | He went out in his fine clothes. Some people said: we wish we had what Qarun has!
- 🕳️ | Then the earth swallowed him and his house. His money could not help him.
v 28:77 | Be good to others, as Allah has been good to you.
! sort | You have a lot. What do you do? | A thankful person: 🎁 shares; 🤲 says alhamdulillah; 🤝 helps the poor | Qarun: 😤 shows off; 🙅 says no to the poor; 🧠 says it is all because of me
1 What did Qarun have a lot of? | 💰 treasure | 🐱 cats | 📚 books
1 What did he do with it? | 😤 He showed off | 🎁 He gave it all away | 🗺️ He lost it
2 Who did Qarun say gave him the money? | He said he got it himself | Allah | His mother
2 What were very heavy? | 🗝️ his keys | 👞 his shoes | 🎈 his balloons
3 What should Qarun have said? | Alhamdulillah, this is from Allah | I am the best | Go away
@ Choose one of your toys or books. Give it to someone who would like it.
~ Quran 28:76 to 28:82
+
- 🧠 | Being clever is also a gift from Allah. So we can't show off about that, either.
- 👀 | The people who had wished for his money changed their minds the next day. Don't be sad about what others have. You don't know the whole story.
- ⚖️ | Money is not bad. The Quran says: use it for the next life, and don't forget your share of this life.
3 Is having money bad? | No, it depends on how we use it | Yes, always | Only coins are bad
3 What did the people think the next day? | They were glad not to be like him | They wanted his keys | They built him a house
3 Who gave Qarun his clever mind? | Allah | His teacher | He bought it

== queen | The queen of Saba | 🐦 | A bird, a letter and a wise queen
- 🐦 | Prophet Sulayman, peace be upon him, had birds in his army. One day a hoopoe bird was missing.
- 👑 | The bird came back with news: I found a queen with a great throne. Her people worship the sun!
- ✉️ | Sulayman wrote a letter to invite them to worship Allah. The bird carried it.
v 27:30 | The letter began: in the name of Allah, the Most Merciful.
- 🎁 | The queen sent presents. Sulayman said: what Allah gave me is better. He didn't want gifts. He wanted them to know Allah.
- 💚 | She came to visit. When she saw the wonders that Allah had given him, she believed in Allah.
! order | Tell the story. | 🐦 The bird brings news > ✉️ Sulayman writes a letter > 🎁 The queen sends presents > 🏰 She visits Sulayman > 💚 She believes in Allah
1 Which animal brought the news? | 🐦 a bird | 🐟 a fish | 🐪 a camel
1 What did the queen's people worship? | ☀️ the sun | 🐘 an elephant | 🌊 the sea
2 How did the letter begin? | In the name of Allah | Dear friend | Happy birthday
2 What did the queen send first? | 🎁 presents | 🐘 an army | 🌧️ rain
3 Why didn't Sulayman take the presents? | He wanted her to know Allah, not to give him gifts | They were too small | He was asleep
@ Write a card or letter today. Start it with bismillah.
~ Quran 27:20 to 27:44
+
- 🤝 | The queen asked her advisers before she decided. Asking good people for advice is called shura, and it is wise.
- 🏰 | The palace had a floor of clear glass over water. She thought it was a pool! She saw that things are not always as they seem, and that the sun is not a god.
- 🔎 | Sulayman didn't just believe the bird. He said: we will see if you told the truth. We check news before we share it.
3 What is shura? | Asking others for advice | A kind of glass | A long trip
3 What did Sulayman do when he heard the news? | He checked if it was true | He told everyone at once | He got angry at the queen
3 What was the floor of the palace made of? | Clear glass | Sand | Wood

== wall | Dhul-Qarnayn's strong wall | 🧱 | A king who helped
- 🧭 | Dhul-Qarnayn was a good king. Allah gave him power, and he travelled far to the west and far to the east.
- 😟 | He came to people who were afraid. Two groups, Yajuj and Majuj, kept hurting them.
- 💰 | They said: we will pay you! Please build a wall for us.
- 🙌 | He didn't want their money. He said: what Allah gave me is better. But help me with your strength!
- 🧱 | They brought iron, blew on the fire until it was red, and poured melted copper over it. Nobody could climb it or break it.
- 🤲 | He didn't show off. He said: this is a mercy from my Lord.
! order | How did they build the wall? | 🗣️ The people ask for help > ⛓️ They bring pieces of iron > 🔥 They heat it with fire > 🟠 They pour melted copper > 🧱 The wall is ready
1 What did Dhul-Qarnayn build? | 🧱 a wall | 🚢 a ship | 🏊 a pool
1 Where did he travel? | 🧭 Far to the west and to the east | Nowhere | Only to the shop
2 Did he take money for it? | No, Allah gave him something better | Yes, a lot | Yes, one coin
2 What was the wall made of? | ⛓️ iron and copper | 🧊 ice | 🍪 cookies
3 What did he say when it was finished? | This is a mercy from my Lord | I am the greatest king | Now pay me
@ Build a wall with blocks. Work as a team.
~ Quran 18:83 to 18:98
+
- 🙌 | He didn't do it all for them. He asked them to work with him. Good helpers teach people to help themselves.
- ⚖️ | He was fair. He punished people who did wrong, and he was kind to people who believed and did good.
- 📖 | Surah Al-Kahf has four big stories: the cave, a man with two gardens, Musa and Khidr, and Dhul-Qarnayn. They are about faith, money, knowledge and power.
3 What did he ask the people to do? | Help with their own strength | Go home | Sing
3 What is this story about, in Surah Al-Kahf? | Using power well | How to cook | Growing gardens
3 How did he treat people who did wrong? | He was fair and punished them | He gave them gold | He ran away

# seerah | The life of our Prophet ﷺ | 🌙 | The story of Prophet Muhammad, peace be upon him

== child | A boy in Makkah | 🏜️ | How his life began
- 🏜️ | Prophet Muhammad ﷺ was born in Makkah, a city in the desert.
- 💔 | His father died before he was born. His mother died when he was about six years old.
v 93:6 | Allah asks him: didn't He find you an orphan, and take care of you?
- 👴 | First his grandfather looked after him. Then his kind uncle, Abu Talib, did.
- 🐑 | When he was young, he looked after sheep.
- 🤝 | He grew up honest and kind. People called him al-Amin: the one you can trust.
! match | Match them. | 🏜️ Makkah = 👶 where he was born; 👨 Abu Talib = 🤗 his kind uncle; 🤝 al-Amin = ✅ the one you can trust; 🐑 sheep = 🧒 his work when he was young
1 Where was Prophet Muhammad born? | 🏜️ Makkah | 🏙️ Toronto | 🏝️ an island
1 Which animals did he look after? | 🐑 sheep | 🦁 lions | 🐘 elephants
2 What did people call him? | the one you can trust | the fast one | the rich one
2 Who was Abu Talib? | his uncle | his son | his teacher
3 What is an orphan? | a child whose father or parents have died | a child who is tall | a child who travels
@ Be al-Amin today. If you promise something, do it.
~ Sahih al-Bukhari 2262 (he looked after sheep). His family and the name al-Amin are from the early books of his life, such as Ibn Hisham.
+
- 🍼 | As a baby he lived in the desert with Halimah, who fed him. The clean air was good for babies.
- 🪨 | When he was a young man, the leaders of Makkah fought about who should put the Black Stone in its place. He put it on a cloth, and they all lifted it together!
- 🐪 | He worked as an honest trader for Khadijah. When he was 25, they got married.
3 How did he stop the fight about the Black Stone? | They all lifted it on a cloth together | He took it home | He called an army
3 Who looked after him in the desert? | Halimah | Hajar | Asma
3 What was his work when he was a young man? | An honest trader | A soldier | A doctor
~ The books of his life, such as Ibn Hisham

== hira | The cave of Hira | ⛰️ | The first words of the Quran
- ⛰️ | When he was forty years old, the Prophet ﷺ went to a quiet cave to worship Allah. The cave was called Hira.
h cave | It was there that the angel Jibril came to him with the truth.
v 96:1 | The first words were: read, in the name of your Lord who made everything!
- 🏠 | He went home, and he was shaking. His wife Khadijah covered him up and comforted him.
- 💚 | She said: Allah will never let you down. You help the poor and you are good to your family.
- 📖 | The rest of the Quran came little by little, over about 23 years.
! order | Put the story in order. | ⛰️ He goes to the cave > ✨ The angel Jibril comes > 📖 The first words of the Quran > 🏠 He goes home > 🤗 Khadijah comforts him
1 Where did the first words of the Quran come? | ⛰️ in a cave | 🏖️ at the beach | 🏫 in a school
1 Who comforted the Prophet? | 🤗 Khadijah | 👑 a king | 🐪 a trader
2 What was the first word? | Read | Run | Sleep
2 Which angel came to him? | Jibril | Mikail | Malik
3 What was the cave called? | Hira | Arafah | Safa
@ Read one page of a book in the name of Allah. Start with bismillah.
~ Sahih al-Bukhari 3 (the whole story), Sahih al-Bukhari 3902 (forty years old)
+
- 🧓 | Khadijah took him to her cousin Waraqah, an old man who knew the older books. He said: this is the angel who came to Musa!
- ❤️ | Jibril held him tight and said: read! He said: I can't read. It happened three times. Then the first verses of Surah Al-Alaq came.
- ✏️ | Those first verses talk about reading and the pen. That shows how important learning is in Islam.
3 Who was Waraqah? | Khadijah's cousin, who knew the older books | A king | The Prophet's uncle
3 Which surah do the first verses belong to? | Al-Alaq | Al-Fatihah | An-Nas
3 Which tool is named in the first verses? | The pen | The sword | The hammer
~ Sahih al-Bukhari 3, Quran 96:1 to 96:5

== makkah | Brave and patient | 🌄 | Calling people to Allah
- 🗣️ | The Prophet ﷺ told the people of Makkah: worship only Allah. Be kind. Free the slaves. Feed the poor.
- 👥 | His wife Khadijah, his friend Abu Bakr, young Ali and others believed him.
- 😠 | Some leaders were angry. They were mean to the Muslims and hurt them.
- 💪 | Bilal was a slave who believed. They hurt him, but he kept saying: One! One! Allah is One!
v 94:5,94:6 | With every hard time, there comes something easy.
! match | Who is who? | 🤗 Khadijah = 💍 the Prophet's wife; 🤝 Abu Bakr = 👬 his close friend; 🧒 Ali = 👦 his young cousin; 💪 Bilal = ☝️ he said One! One!
1 What did the Prophet ask people to do? | ☝️ worship only Allah | 🏰 build castles | 🏃 run races
1 Who was his close friend? | 🤝 Abu Bakr | 👑 Firawn | 🚢 Nuh
2 What did Bilal keep saying? | One! One! | Help! Help! | Go! Go!
2 What comes with a hard time? | something easy | nothing | more rain
3 Who was Ali? | the Prophet's young cousin | a king of Egypt | a trader from Yemen
@ When something is hard today, say: with every hard time comes something easy.
~ Sunan Ibn Majah 150 (Bilal; graded hasan sahih by al-Albani)
+
- 🚢 | Life became so hard that some Muslims went over the sea to Abyssinia, in Africa. A fair Christian king, an-Najashi, kept them safe.
- 🍂 | For about three years, nobody in Makkah would trade with the Prophet's family. They were so hungry that they ate leaves.
- 🏘️ | In the city of Taif people threw stones at him. He was asked if they should be punished. He said: no, I hope their children will worship Allah.
3 Who kept the Muslims safe in Abyssinia? | A fair Christian king | Abrahah | Firawn
3 What did he want for the people of Taif? | That their children would worship Allah | That a mountain would fall on them | That they would pay him
3 Why did some Muslims cross the sea? | To be safe | To go fishing | To buy silk
~ Sahih al-Bukhari 3231 (Taif). Abyssinia and the three years are told in Ibn Hisham.

== isra | The night journey | ✨ | From Makkah to Jerusalem and up to the skies
- ✨ | One night, Allah took the Prophet ﷺ on an amazing journey. The angel Jibril went with him.
v 17:1 | Allah took His servant by night from the mosque in Makkah to al-Masjid al-Aqsa, to show him His signs.
h aqsa | In al-Aqsa, in Jerusalem, he prayed two rakahs.
- 🌌 | Then he went up through the seven skies. He met other prophets there, such as Adam, Isa, Yusuf and Musa.
- 🎁 | There Allah gave him a present for us: the five daily prayers!
! order | Tell the story. | 🕋 He is in Makkah > 🕌 He comes to al-Aqsa > 🤲 He prays there > 🌌 He goes up to the skies > 🎁 Allah gives us five prayers
1 Who went with the Prophet? | ✨ The angel Jibril | 🐦 A bird | 👑 A king
1 When was the journey? | 🌙 At night | ☀️ At noon | 🌅 At breakfast
2 In which city is al-Masjid al-Aqsa? | Jerusalem | Madinah | Toronto
2 What present did he bring for us? | 🤲 Five daily prayers | 💰 Gold | 🍇 Grapes
3 How could he travel so far in one night? | Allah can do anything | He had a fast car | He ran very fast
@ Find Makkah and Jerusalem on a map.
~ Sahih Muslim 162 (the whole journey), Quran 17:1 and 53:13 to 53:18
+
h fifty | First Allah asked for fifty prayers. Then He made it five, but five count like fifty!
- 🐎 | He rode a special white animal called al-Buraq. With one step it reached as far as the eye can see.
- 🗣️ | The part to Jerusalem is called al-Isra. The part up to the skies is called al-Mi'raj.
- 🤔 | In the morning, some people laughed at him. Abu Bakr said: if he said it, then it is true.
3 How many prayers do our five count for? | Fifty | Ten | A hundred
3 What is al-Mi'raj? | The part up through the skies | The part to Jerusalem | The way home
3 What did Abu Bakr say when he heard it? | If he said it, it is true | That is impossible | Show me a picture
~ Sahih al-Bukhari 349 (five that count as fifty). Abu Bakr's answer is in al-Hakim, al-Mustadrak.

== hijrah | The journey to Madinah | 🐪 | Allah is with us
- 🐪 | Life in Makkah was too hard. Allah told the Prophet ﷺ to move to another city, Madinah.
- 🌙 | He left with his friend Abu Bakr. They hid in a cave, and the bad men came very close.
v 9:40 | The Prophet told his friend: don't be sad. Allah is with us.
- 🎉 | They were safe! The people of Madinah were so happy to see him.
- 🕌 | They built a mosque together. The Prophet carried bricks, too.
- 🤝 | The people of Madinah shared their homes and food with the people from Makkah.
! order | Put the journey in order. | 🏜️ They leave Makkah > ⛰️ They hide in a cave > 🐪 They ride across the desert > 🎉 They come to Madinah > 🕌 They build a mosque
1 Which city did the Prophet move to? | 🕌 Madinah | 🗼 Paris | 🏜️ Makkah
1 Who went with him? | 🤝 Abu Bakr | 🌊 Musa | 👑 a king
2 Where did they hide? | in a cave | on a ship | in a tree
2 What did they build in Madinah? | a mosque | a ship | a zoo
3 What did the Prophet say in the cave? | Don't be sad, Allah is with us | Let's go home | Be very loud
@ The next time a friend is worried, say: don't be sad, Allah is with us.
~ Sahih al-Bukhari 3653 (in the cave), Sahih al-Bukhari 3906 (the journey, the welcome and the mosque). The journey is called the hijrah.
+
- 👩 | Asma, Abu Bakr's daughter, brought them food. She tore her belt in two to tie the bags, so she is called the one with the two belts.
- 🐎 | A man called Suraqah chased them to win a hundred camels. His horse sank in the sand again and again. He understood, and he asked for peace.
- 🏙️ | The city's old name was Yathrib. Then it was called Madinah, the city of the Prophet.
3 Why is Asma called the one with the two belts? | She tore hers to tie the food | She liked belts | She sold them
3 What happened to Suraqah's horse? | It sank in the sand | It ran home | It talked
3 What was Madinah's old name? | Yathrib | Taif | Saba
~ Sahih al-Bukhari 3905 and 3906

== brothers | Brothers in Madinah | 🫂 | They shared everything
- 🎒 | The Muslims from Makkah left their homes and money behind. They are called the Muhajirun.
- 🏡 | The Muslims of Madinah welcomed them. They are called the Ansar, the helpers.
- 🫂 | The Prophet ﷺ made pairs. Each helper got a new brother from Makkah!
- 🎁 | Sad said to his new brother Abdur-Rahman: take half of all I have.
- 🏪 | Abdur-Rahman said: may Allah bless what you have. Just show me the market! He worked hard and soon had enough.
v 59:9 | The Ansar gave to others first, even when they needed it themselves.
! match | What goes together? | 🎒 Muhajirun = the people from Makkah; 🏡 Ansar = the helpers in Madinah; 🎁 Sad = he offered half; 🏪 Abdur-Rahman = he went to work
1 What did the helpers in Madinah do? | 🎁 They shared | 🚪 They closed their doors | 😴 They slept
1 What does Ansar mean? | The helpers | The kings | The sleepers
2 What did Sad offer? | Half of all he had | One date | Nothing
2 What did Abdur-Rahman ask for? | 🏪 The way to the market | 🏰 A big house | 🐪 Ten camels
3 What do the two men teach us? | Give gladly, and work hard | Never share | Always ask for more
@ Is there a new child in your class or street? Welcome them.
~ Sahih al-Bukhari 3780 and 3781, Quran 59:9
+
v 3:103 | Hold on to the rope of Allah, all together, and don't split up.
- 🤝 | Before Islam, two big families in Madinah, the Aws and the Khazraj, had fought for years. Islam made them brothers.
- 📜 | The Prophet ﷺ also made an agreement with everyone in Madinah, Muslims and Jews, to live side by side and protect the city.
3 Who were the Aws and the Khazraj? | Two families who stopped fighting | Two mountains | Two camels
3 What is the rope of Allah? | The Quran and Islam, which hold us together | A rope for camels | A long road
3 Who lived in Madinah side by side? | Muslims and Jews | Only traders | Nobody
~ Quran 3:103. The agreement is in Ibn Hisham.

== conquest | Coming home to Makkah | 🕋 | The Kaaba is clean again
- 🐪 | Eight years after the hijrah, the Prophet ﷺ came back to Makkah with ten thousand Muslims.
- 🙇 | He didn't come in proudly. He bent his head low to thank Allah.
- 🗿 | There were 360 statues around the Kaaba. He took them all away.
h conquest | He said: the truth has come, and the false things are gone.
- 🤍 | The people of Makkah had hurt him for years. They were afraid. But he forgave them!
! order | Tell the story. | 🐪 The Muslims come to Makkah > 🙇 The Prophet thanks Allah > 🗿 He takes the statues away > 🤍 He forgives the people
1 Where did the Prophet come back to? | 🕋 Makkah | 🏔️ A cave | 🚢 A ship
1 What did he take away from the Kaaba? | 🗿 Statues | 🪑 Chairs | 🌳 Trees
2 What did he do with the people who had hurt him? | 🤍 He forgave them | 😡 He shouted | 🏃 He ran away
2 How many statues were there? | 360 | 3 | 12
3 He had won. Why did he bend his head? | To thank Allah and stay humble | He was tired | He was looking for something
@ Is there someone who hurt you? Try to forgive them today.
~ Sahih al-Bukhari 4287 (the statues), 4276 (ten thousand). His bowed head and his forgiveness are from the early books of his life, such as Ibn Hisham.
+
- 📜 | Two years before, he had made a promise of peace with Makkah, at Hudaybiyyah. Makkah broke it. The Prophet ﷺ always kept his promises.
- 👣 | Many people of Makkah became Muslims, because they saw how kind he was.
- 🧠 | Forgiving when you could punish is the hardest kind of forgiving. It is also the best.
3 What is the name of the peace agreement? | Hudaybiyyah | Badr | Hira
3 Who broke the promise? | The leaders of Makkah | The Muslims | The people of Madinah
3 What is the best time to forgive? | When you could punish, but you don't | Never | Only when you lose
~ Hudaybiyyah: Sahih al-Bukhari 2731

== gentle | Kind to children | 🐦 | How he treated the people around him
v 68:4 | Allah tells the Prophet: you have the very best character.
- 🐦 | A little boy had a pet bird, and it died. The Prophet ﷺ sat with him and asked about it.
h bird | He asked the boy: what happened to the little bird?
h uff | Anas worked for him for ten years. The Prophet never even said uff to him.
- 🧹 | At home, he helped his family with the housework.
! tap | What did the Prophet do? | 🧹 He helped at home; 💛 He was kind to children; 🗣️ He told the truth; 👋 He said salam to children | 📣 He shouted at helpers; 🙈 He forgot the poor
1 What pet did the little boy have? | 🐦 a bird | 🐟 a fish | 🐢 a turtle
1 What did the Prophet do at home? | 🧹 He helped with the housework | 😴 He only slept | 📣 He shouted
2 What did he never say to Anas? | uff | salam | thank you
2 How many years did Anas work for him? | ten | one | fifty
3 What does the Quran say about the Prophet? | He has the best character | He was very rich | He was very tall
@ Ask a friend about something they care about, and really listen.
~ Sahih al-Bukhari 676 (helping at home), Sahih al-Bukhari 6247 (salam to children), Sunan Abi Dawud 4969 (the bird had died; graded sahih by al-Albani)
+
- 🕌 | Once he stayed in sujud for a very long time. His grandson was on his back, and he didn't want to hurry him!
- 🏃 | He raced with his wife Aisha for fun. First she won, and some years later he won.
- 🍞 | He mended his own shoes and sewed his clothes. The greatest man was happy to do small jobs.
3 Why was his sujud so long? | His grandson was on his back | He fell asleep | He lost something
3 With whom did he race? | Aisha | Suraqah | Abu Talib
3 What does it show that he mended his own shoes? | He was humble | He was poor at it | He had no friends
~ Sunan an-Nasa'i 1141 (the long sujud), Sunan Abi Dawud 2578 (the race); both graded sahih by al-Albani. Musnad Ahmad (shoes and clothes).

== farewell | His last talk to everyone | 🏜️ | Words for all of us
- 🕋 | The Prophet ﷺ made one hajj after he moved to Madinah. More people than ever came with him.
- 🗣️ | He gave a talk. It is called the farewell sermon, because he died a few months later.
h sermon | He said: never hurt each other. Every person's life, things and good name are special.
- ⚖️ | He told people to be good to their wives and to be fair with money.
- 😢 | When he died, everyone was very sad. But he left us the Quran and his example.
v 33:21 | The Messenger of Allah is the best example for you.
! tap | What did the Prophet ﷺ teach in his last talks? | 🕊️ don't hurt anyone; 💼 leave other people's things alone; 👪 be good to your family; 📣 pass these words on | 😤 show off; 🥊 fight each other
1 On which trip did he give this talk? | 🕋 On hajj | 🏖️ At the beach | 🎒 On the way to school
1 What did he say about people's things? | Don't take them | Take what you like | Break them
2 Why is it called the farewell sermon? | He died a few months later | It was in the morning | It was very loud
2 What did he leave for us? | 📖 The Quran and his example | 🏰 A castle | 💰 Gold
3 He asked people to tell others. Who gets his words today? | All of us | Only kings | Nobody
@ Tell one person something that the Prophet ﷺ taught.
~ Sahih al-Bukhari 1739 and 1741, Sahih Muslim 1218
+
- 📣 | He asked the people: have I told you the message? They said yes. He said: O Allah, be my witness! Then he said: whoever is here should tell those who are not here.
- 📖 | On that hajj a verse came: today I have made your religion complete. So nothing needs to be added to Islam.
- 🌙 | He died in Madinah, in Aisha's room. Abu Bakr told the people: Muhammad has died, but Allah lives forever.
3 What did the verse on that hajj say? | Your religion is complete | Build a new city | Travel to Egypt
3 What did Abu Bakr remind the people of? | Allah lives forever | The hajj is long | Madinah is big
3 What does it mean that Islam is complete? | Nothing needs to be added | We can stop praying | It was only for that time
~ Quran 5:3, Sahih al-Bukhari 45 (the verse), 3668 (Abu Bakr's words)

# companions | Friends of the Prophet ﷺ | 🌟 | The companions, who learned from him

== sahabah | Who were the companions? | 🌟 | They met the Prophet and believed
- 🌟 | A companion is someone who met Prophet Muhammad ﷺ, believed in him and died as a Muslim.
- 👥 | They were men, women and children. Some were rich and some were poor. They came from many places.
- 📖 | They learned the Quran from him. They remembered what he said and taught others. That is how we know it today!
v 59:9 | They gave to others, even when they needed things themselves.
- 💚 | After a companion's name we say: may Allah be pleased with him, or with her.
! tap | What did the companions do? | 📖 learned the Quran; 👂 listened to the Prophet; 🎁 shared; 🗣️ taught others | 😴 slept all day; 🙉 didn't listen
1 Whom did the companions meet? | Prophet Muhammad ﷺ | Prophet Nuh | Prophet Adam
1 What did they learn from him? | 📖 The Quran | 🎮 A game | 🚗 How to drive
2 What do we say after a companion's name? | May Allah be pleased with them | Happy birthday | Good luck
2 Who could be a companion? | Men, women and children | Only kings | Only old men
3 Why are the companions important to us? | They passed on what the Prophet taught | They built our school | They were famous singers
@ Learn the name of one companion. Tell your family about them.
~ The meaning of the word companion is from Ibn Hajar, al-Isabah.
+
- 🗣️ | For a man we say radiyallahu anhu. For a woman we say radiyallahu anha.
- 🧭 | They didn't agree on everything, but they loved each other. We speak well of all of them.
- 🏅 | The Prophet ﷺ said: the best people are those of my time, then those who come after them, then those who come after them.
3 What do we say after a woman companion's name? | Radiyallahu anha | Alayhis-salam | Bismillah
3 Which people did the Prophet ﷺ call the best? | The people of his time | The richest people | The people of Egypt
3 How do we speak about the companions? | With love and respect | We make jokes | We never name them
~ Sahih al-Bukhari 2652 (the best people)

== khadijah | Khadijah | 🌹 | The first to believe
- 🌹 | Khadijah was a clever and honest trader in Makkah. She became the wife of Prophet Muhammad ﷺ.
- ⛰️ | When he came home from the cave of Hira, he was afraid. She covered him and said: Allah will never let you down!
- 1️⃣ | She was the very first person to believe in him.
- 💰 | She used her money to help the Muslims when life was hard.
h khadijah | Allah sent her His salam with the angel Jibril, and promised her a house in Jannah.
! tap | What was Khadijah like? | 💚 kind; 🧠 clever; 💪 brave; 🎁 generous | 😠 mean; 🤥 a liar
1 Who was Khadijah? | The Prophet's wife | A queen of Egypt | The Prophet's sister
1 Who was the first person to believe in the Prophet? | Khadijah | A king | Musa
2 What did she do when he was afraid? | 🤗 She comforted him | 🚪 She closed the door | 😂 She laughed
2 Who sent her salam? | Allah and Jibril | The king of Rome | Her neighbour
3 What did she use her money for? | To help the Muslims | To buy a palace | To build a ship
@ Comfort someone who is sad or afraid today, as Khadijah did.
~ Sahih al-Bukhari 3 (she comforted him), Sahih al-Bukhari 3820 (the salam)
+
- 💬 | She told him why Allah would never let him down: you are good to your family, you help the weak, you feed guests and you stand by people in trouble.
- 🏠 | The house in Jannah has no noise and nobody gets tired there. In Makkah she had looked after her home in a hard and noisy time.
- 💛 | Long after she died, the Prophet ﷺ still talked about her and sent food to her friends.
3 Why did she say Allah would never let him down? | He helped people and was good to his family | He was rich | He was tall
3 What will not be in her house in Jannah? | Noise and tiredness | Rooms | Friends
3 How did the Prophet ﷺ remember her later? | He sent food to her friends | He forgot her | He sold her house
~ Sahih al-Bukhari 3818 (sending food to her friends)

== abubakr | Abu Bakr | 🤝 | The Prophet's best friend
- 🤝 | Abu Bakr was the best friend of the Prophet ﷺ. He believed him at once.
- ✅ | People called him as-Siddiq. It means: the one who always believes the truth.
- 🏔️ | He travelled with the Prophet to Madinah. They hid in a cave, and he was afraid for his friend.
h two | The Prophet said: what do you think of two people, when Allah is the third with them?
- 🕌 | After the Prophet died, the Muslims chose Abu Bakr as their first leader, the first khalifah.
! match | What goes together? | ✅ as-Siddiq = the one who believes the truth; 🏔️ The cave = where they hid; 👑 The first khalifah = Abu Bakr
1 Who was the best friend of the Prophet? | Abu Bakr | Abrahah | Qarun
1 Where did they hide? | 🏔️ in a cave | 🏫 in a school | 🌳 in a tree
2 What does as-Siddiq mean? | The one who always believes the truth | The tall one | The rich one
2 What did he become after the Prophet died? | 1️⃣ The first khalifah | A baker | A prophet
3 What does the hadith about the cave teach us? | Allah is with us, so we don't need to be afraid | Caves are dark | Friends should race
@ Be a good friend today. Keep a promise.
~ Sahih al-Bukhari 3653, 3661 and 3668
+
- 🌅 | One day the Prophet ﷺ asked: who is fasting today? Who fed a poor person? Who visited a sick person? Who went to a funeral? Each time, Abu Bakr said: I did!
- ⛓️ | He used his money to buy slaves and set them free. One of them was Bilal.
- 📚 | When he was khalifah, the pages of the Quran were collected together for the first time.
3 What did Abu Bakr do with his money? | He set slaves free | He bought a castle | He hid it
3 Which good deeds did he do in one day? | He fasted, fed the poor, visited the sick and went to a funeral | He only slept | He bought a camel
3 What was done with the Quran when he was khalifah? | It was collected together | It was put away | It was made shorter
~ Sahih Muslim 1028 (one day), Sahih al-Bukhari 3754 (Bilal), Sahih al-Bukhari 4986 (collecting the Quran)

== umar | Umar | ⚖️ | Strong and fair
- 💪 | Umar was very strong. At first he was against Islam.
- 💚 | Then Allah opened his heart. When Umar became a Muslim, the Muslims felt stronger.
h calls | It was Umar's idea that a person should call people to prayer!
- ⚖️ | He became the second khalifah. He was famous for being fair to everybody.
- 🌙 | He lived in a simple way, even when he was the leader of many lands.
! sort | What does a fair leader do? | Fair: 👂 listens to everyone; ⚖️ same rules for all; 🍞 helps the poor | Not fair: 👑 helps only his friends; 💰 keeps all the money; 🙉 doesn't listen
1 What was Umar like? | 💪 Strong and fair | 😴 Lazy | 🙈 Shy
1 Which khalifah was he? | 2️⃣ The second | 1️⃣ The first | 4️⃣ The fourth
2 What was his good idea? | 📢 A person should call to prayer | 🔔 To ring a bell | 🎺 To blow a horn
2 How did he live when he was the leader? | In a simple way | In a golden palace | On a ship
3 Umar was against Islam and then loved it. What does that teach us? | People can change | People never change | Strong people are bad
@ Are you sharing something? Be fair, and give equal parts.
~ Sahih al-Bukhari 604 (the call), 3684 (stronger after Umar became a Muslim)
+
- 🏙️ | In his time Islam reached Syria, Egypt and Persia. The keys of Jerusalem were given to him.
- 🗓️ | Umar started the Islamic calendar. Year 1 is the year of the hijrah.
- 🥛 | In a dream, the Prophet ﷺ drank milk and gave the rest to Umar. He explained that the milk was knowledge.
3 Which year is Year 1 in the Islamic calendar? | The year of the hijrah | The year Umar was born | The year of the elephant
3 In the Prophet's dream, what was the milk? | Knowledge | Rain | Money
3 Who started the Islamic calendar? | Umar | Abrahah | Ibrahim
~ Sahih al-Bukhari 3681 (the milk), 3934 (counting from the hijrah)

== uthman | Uthman | 📖 | Shy, generous and a friend of the Quran
- 😊 | Uthman was gentle, shy and very generous. He was married to a daughter of the Prophet ﷺ.
- 💧 | In Madinah people needed water, but a well belonged to a man who sold it.
h well | Uthman bought the well of Rumah and gave its water to everyone for free.
- 📖 | He became the third khalifah. He had copies of the Quran written and sent them to many lands.
- 🌍 | So people everywhere could read the same Quran. We still read it today!
! order | How did the Quran reach many lands? | 📜 Hafsah keeps the pages > ✍️ Writers copy them carefully > 📚 Many books are ready > 🐪 Uthman sends them to many lands
1 What did Uthman buy for everyone? | 💧 a well | 🚗 a car | 🏰 a castle
1 What did people pay for the water after that? | Nothing | Ten coins | A camel
2 What did he send to many lands? | 📖 Copies of the Quran | 🍞 Bread | 🧸 Toys
2 Which khalifah was he? | 3️⃣ The third | 1️⃣ The first | 5️⃣ The fifth
3 Why did he send out copies of the Quran? | So that everyone reads the same Quran | To sell them | Because he was bored
@ Give someone a drink of water today.
~ Sahih al-Bukhari 2778 (the well), 4987 (the copies)
+
- 😇 | The Prophet ﷺ said that even the angels were shy in front of Uthman. Being shy to do something bad is part of faith.
- 💡 | Giving something that goes on helping people is called sadaqah jariyah. A well, a school or a book can help people for years.
- ✍️ | The leader of the writers was Zayd ibn Thabit. He had been a young writer for the Prophet ﷺ, and he knew the whole Quran.
3 What is sadaqah jariyah? | A gift that goes on helping | A gift for one day | A kind of prayer
3 Who led the writers of the copies? | Zayd ibn Thabit | Bilal | Abu Talib
3 When is it good to be shy? | When you want to do something bad | When you want to say salam | When you want to learn
~ Sahih Muslim 2401 (the angels), Sahih Muslim 1631 (sadaqah jariyah), Sahih al-Bukhari 24 (shyness is part of faith)

== ali | Ali | 🦁 | A brave boy who believed
- 🏠 | Ali was the young cousin of the Prophet ﷺ. He grew up in his house.
- 1️⃣ | He was one of the very first to believe, and he was still a boy!
- 🛏️ | On the night of the hijrah, Ali slept in the Prophet's bed so that the bad men would be tricked. That was very brave.
h flag | At Khaybar the Prophet gave the flag to a man who loves Allah and His Messenger. It was Ali!
- 👪 | He married Fatimah, the Prophet's daughter. Later he became the fourth khalifah.
! match | What goes together? | 🌱 A boy = when he became a Muslim; 🛏️ The Prophet's bed = where he slept on the night of the hijrah; 🚩 The flag = given to him at Khaybar; 4️⃣ The fourth = khalifah
1 How old was Ali when he believed? | He was a boy | He was very old | He was a baby
1 What was Ali like? | 🦁 Brave | 😨 Afraid of everything | 😴 Lazy
2 Whose bed did he sleep in on the night of the hijrah? | The Prophet's | A king's | Bilal's
2 Whom did he marry? | Fatimah | Khadijah | Maryam
3 Ali was a child when he believed. What does this tell you? | Children can do big things for Allah | Children should wait | Only boys can be brave
@ Do something good that needs a little courage today.
~ Sahih al-Bukhari 2975 (the flag). His childhood and the night of the hijrah are from the early books of the Prophet's life, such as Ibn Hisham.
+
- 🩹 | At Khaybar his eyes hurt. The Prophet ﷺ made a dua for him, and they were well at once.
- 🧠 | Ali was known for his deep knowledge and his fair judgements. Many scholars learned from his students.
- 4️⃣ | Abu Bakr, Umar, Uthman and Ali are called the four rightly guided khalifahs. Remember them in this order!
3 What is the right order? | Abu Bakr, Umar, Uthman, Ali | Ali, Umar, Uthman, Abu Bakr | Umar, Abu Bakr, Ali, Uthman
3 What was wrong with Ali at Khaybar? | His eyes hurt | He broke his leg | He was hungry
3 What do we call the first four khalifahs? | Rightly guided | The four kings | The writers
~ Sahih al-Bukhari 3701 (his eyes)

== bilal | Bilal | 📢 | The voice of the adhan
- ⛓️ | Bilal came from a family from Abyssinia, in Africa. He was a slave in Makkah.
- ☝️ | He believed in Allah. His master hurt him to make him stop, but he kept saying: One! One!
- 🤝 | Abu Bakr bought him and set him free. Now Bilal was free!
- 📢 | He had a beautiful, strong voice. The Prophet ﷺ chose him to call the adhan.
h bilal | He did a special good deed: each time he made wudu, he prayed a little.
! order | Tell the story of Bilal. | ⛓️ Bilal is a slave in Makkah > ☝️ He says: One! One! > 🤝 Abu Bakr sets him free > 📢 He calls the adhan in Madinah
1 What did Bilal call? | 📢 the adhan | 🐪 the camels | 🚕 a taxi
1 What did he say when they hurt him? | One! One! | Stop! Stop! | Nothing
2 Who set him free? | Abu Bakr | Abu Lahab | Firawn
2 What did he do after wudu? | 🤲 He prayed | 😴 He slept | 🍽️ He ate
3 What do we learn from Bilal? | Your faith matters, not your colour or money | A loud voice is best | Only rich people matter
@ Listen to an adhan today and repeat the words quietly.
~ Sunan Ibn Majah 150 (One! One!), Sahih al-Bukhari 604 (the adhan), 1149 (his prayer), 3754 (set free)
+
- 👣 | The Prophet ﷺ told Bilal that he had heard his footsteps in Jannah. That was because of his prayer after wudu, a small deed that he always did.
- 🌍 | In Islam no colour is better than another. Allah looks at hearts and deeds.
- 🕋 | The books of the Prophet's life tell us that when the Muslims came back to Makkah, Bilal called the adhan from the top of the Kaaba.
3 What did the Prophet ﷺ hear in Jannah? | Bilal's footsteps | A drum | A horse
3 Why was Bilal's deed so great? | He did it every time | It was very long | Everybody saw it
3 From where did Bilal call the adhan in Makkah? | The top of the Kaaba | A mountain | A ship
~ Sahih al-Bukhari 1149 (the footsteps), Quran 49:13

== aisha | Aisha | 📚 | A great teacher
- 📚 | Aisha was the wife of the Prophet ﷺ and the daughter of Abu Bakr.
- 🧠 | She was very clever, and she remembered a lot. She asked many questions!
- 🗣️ | She taught men and women. We know more than two thousand hadith from her.
h greet | The angel Jibril sent her his salam.
h onedate | Once a poor mother came with two girls. Aisha had only one date, and she gave it to them.
! tap | What can we learn from Aisha? | ❓ ask good questions; 📚 learn a lot; 🗣️ teach others; 🎁 give, even if it is small | 😴 never study; 🙊 keep knowledge secret
1 Who was the father of Aisha? | Abu Bakr | Abu Talib | Umar
1 What did she love to do? | 📚 Learn and teach | 🎣 Fish | 🏗️ Build towers
2 How many dates did she have to give? | 1️⃣ One | 🔟 Ten | 💯 A hundred
2 Who sent her salam? | The angel Jibril | The king of Persia | Her brother
3 Aisha gave one single date. What does that teach us? | Small gifts count, too | Dates are small | Never give your last food
@ Ask one good question about Islam today. Find the answer together.
~ Sahih al-Bukhari 3217 (the salam), 1418 (the date)
+
- 🍽️ | The poor mother split the date between her two girls and ate nothing. The Prophet ﷺ said that being good to daughters keeps a person safe from the Fire.
- 👩‍🏫 | After the Prophet died, big companions came to ask Aisha when they weren't sure about something.
- 👩‍👧‍👦 | The wives of the Prophet ﷺ are called the Mothers of the Believers.
3 What are the wives of the Prophet ﷺ called? | The Mothers of the Believers | The queens | The teachers of Makkah
3 What did the poor mother do with the date? | She gave it all to her girls | She ate it | She sold it
3 Who asked Aisha when they weren't sure? | Even big companions | Nobody | Only children
~ Quran 33:6 (Mothers of the Believers), Jami' at-Tirmidhi 3883 (companions asked her)

== fatimah | Fatimah | 🌷 | The Prophet's dear daughter
- 🌷 | Fatimah was the youngest daughter of the Prophet ﷺ and Khadijah. She walked just like her father.
- 🤗 | When she came in, he said: welcome, my daughter! And he sat her next to him.
h fatimah | He said: Fatimah is a part of me.
- 🧺 | She worked hard at home. Her hands hurt from grinding flour, so she asked her father for a helper.
h bed33 | He taught her something better: words to say in bed, 33 times each.
! match | What do the words mean? | Subhanallah = Allah is perfect; Alhamdulillah = all praise is for Allah; Allahu Akbar = Allah is the greatest
1 Whose daughter was Fatimah? | The Prophet's | Umar's | Bilal's
1 What did the Prophet say when she came in? | 👋 Welcome! | Go away! | Be quiet!
2 Why did her hands hurt? | 🌾 From grinding flour | 🎾 From playing ball | ❄️ From snow
2 When do we say these words? | 🛏️ In bed, before we sleep | 🏊 In the pool | 🛒 At the shop
3 What was better than a helper? | Remembering Allah | Money | A new house
@ Say subhanallah, alhamdulillah and Allahu Akbar in bed tonight.
~ Sahih al-Bukhari 3623 (welcome, my daughter), 6318 (the words in bed)
+
- 🤫 | Near the end of his life, the Prophet ﷺ told her a secret. First she cried, and then she smiled. When someone asked, she said: I won't tell his secret.
- 👑 | Later she told it. He had said that he would soon die, and that she would be the leader of the women of Jannah.
- 💞 | Her sons were Hasan and Husayn. Their grandfather, the Prophet ﷺ, kissed them and carried them.
3 What did Fatimah do with the secret? | She kept it while he was alive | She told everyone | She forgot it
3 Who were her sons? | Hasan and Husayn | Yusuf and Yahya | Umar and Uthman
3 What did the good news say about Fatimah? | She will be the leader of the women of Jannah | She will be a queen in Rome | She will travel far
~ Sahih al-Bukhari 3623 and 3624, 5997 (kissing Hasan)

== anas | Anas, the young helper | 🌴 | Ten years with the Prophet
- 🌴 | Anas was about ten years old when his mother brought him to the Prophet ﷺ. She said: Anas will help you.
h anas | The Prophet made a dua for him: O Allah, give him a lot, and bless it for him.
- 😊 | Anas helped him for ten years. The Prophet never shouted at him and never even said uff.
- 📚 | Anas saw how the Prophet ate, prayed and smiled. He told us more than two thousand hadith!
! tap | How did the Prophet ﷺ treat Anas? | 😊 kindly; 🤲 he made dua for him; 🌿 gently | 😡 he shouted at him; 😒 he said uff
1 How old was Anas when he came? | About ten | About sixty | One
1 What did Anas do for the Prophet? | 🤝 He helped him | 🐎 He raced him | 🍞 He sold him bread
2 How long did he help him? | Ten years | One day | A month
2 What did the Prophet never say to him? | Uff | Salam | Thank you
3 What was better for Anas than any pay? | Learning from the Prophet every day | Gold coins | A horse
@ Help at home today without being asked.
~ Sahih al-Bukhari 6334 (the dua), 6038 (never uff)
+
- 🌴 | The dua came true. Anas lived a very long time, had many children, and his garden gave fruit twice a year.
- 🤐 | Once the Prophet ﷺ sent him on a secret errand. His mother asked about it. Anas said: it's a secret. And she said: then keep it!
- 🎯 | Anas learned by being close and watching. Watch good people, and you will become like them.
3 How did the dua for Anas come true? | A long life, many children and lots of fruit | He became a king | He could fly
3 What did his mother say about the secret? | Keep it | Tell me now | Tell your father
3 How did Anas learn so much? | He watched and listened every day | He read one book | He asked a stranger
~ Jami' at-Tirmidhi 3833 (his garden), Sahih Muslim 2482 (the secret)

# days | Special days | 🎉 | Friday, Ramadan, Eid and the Islamic year

== friday | Friday, the best day | 🕌 | Jumu'ah
h friday | The best day of the week is Friday.
- 🕌 | On Friday, Muslims go to the mosque for the Friday prayer. It is called Jumu'ah.
- 🗣️ | First we sit quietly and listen to a talk, the khutbah. Then we pray 2 rakahs together.
v 62:9 | When you hear the call on Friday, go and remember Allah.
- 🚿 | We take a bath, wear nice clothes and go early.
! order | Get ready for Jumu'ah. | 🚿 take a bath > 👕 wear nice clothes > 🚶 walk to the mosque > 👂 listen to the talk > 🤲 pray together
1 What is the best day of the week? | 🕌 Friday | 🛒 Monday | 🎮 Tuesday
1 Where do we go on Friday? | 🕌 to the mosque | 🎡 to the fair | 🏖️ to the beach
2 What do we do during the khutbah? | sit and listen | talk to friends | eat lunch
2 What is good to do before we go? | take a bath | roll in mud | stay up late
3 What is the Friday prayer called? | Jumu'ah | Fajr | Hajj
@ This Friday, put on your nicest clean clothes.
~ Sahih al-Bukhari 877 (a bath on Friday), Sahih al-Bukhari 934 (don't talk during the khutbah)
+
- ⏰ | On Friday there is a special hour. When a Muslim asks Allah for something good in it, He gives it. Many scholars say that it is the last hour before Maghrib.
- 🐪 | Going early is like giving a big gift: the first ones are like people who gave a camel, then a cow, and later only an egg!
- 💬 | On Fridays we send many blessings on the Prophet ﷺ, and we read Surah Al-Kahf.
3 What is special about one hour on Friday? | Dua is answered in it | The mosque is closed | It is the hottest
3 The first ones to come are like people who gave... | a camel | an egg | nothing
3 What do we say a lot on Fridays? | Blessings on the Prophet ﷺ | Goodbye | The names of cities
~ Sahih al-Bukhari 935 (the hour), 881 (going early), Sunan Abi Dawud 1047 (blessings; graded sahih by al-Albani)

== ramadan | Ramadan | 🌙 | The month of the Quran
- 🌙 | When we see the new moon of Ramadan, the best month begins!
v 2:185 | Ramadan is the month when the Quran was sent down.
h suhur | Eat a meal before dawn, called suhur. There is a blessing in it.
- 🌴 | At sunset we break our fast. This meal is iftar. We like to start with dates and water.
- 🕌 | At night, many people pray extra prayers, called tarawih.
v 97:1,97:3 | One night in Ramadan is Laylatul-Qadr. It is better than a thousand months!
! order | Put a day of Ramadan in order. | 🍳 eat suhur > 🌅 the fast begins at dawn > 📖 read Quran and be kind > 🌇 the sun sets > 🌴 eat iftar
1 What do we see in the sky when Ramadan starts? | 🌙 the new moon | 🌈 a rainbow | ⚡ lightning
1 What do we often eat first at iftar? | 🌴 dates | 🍟 chips | 🍬 sweets
2 What is the meal before dawn called? | suhur | iftar | tarawih
2 Which book was sent down in Ramadan? | the Quran | a story book | a cook book
3 Laylatul-Qadr is better than how many months? | a thousand | ten | twelve
@ Make a Ramadan good-deed chart with 30 stars.
~ Quran 97:1 to 97:5, Sunan Abi Dawud 2356 (dates or water at sunset; graded hasan sahih by al-Albani)
+
- 🚪 | When Ramadan comes, the doors of Jannah are opened, the doors of the Fire are closed and the devils are chained up.
- 🕌 | At night many Muslims pray a long prayer together. It is called tarawih.
- 📖 | Every Ramadan, Jibril came and went over the Quran with the Prophet ﷺ. That is why we read more of it in this month.
3 What is tarawih? | A night prayer in Ramadan | A sweet | A day of rest
3 What did Jibril do with the Prophet ﷺ every Ramadan? | He went over the Quran | He travelled | He built a mosque
3 What happens to the devils in Ramadan? | They are chained up | They sleep | They get stronger
~ Sahih al-Bukhari 1899 (the doors), 3220 (Jibril), 2009 (praying at night)

== lastten | The last ten nights | 🌌 | Looking for Laylat al-Qadr
- 🌌 | The last ten nights of Ramadan are the best nights of the year.
h odd | Look for Laylat al-Qadr in the odd nights, like the 21st, 23rd, 25th, 27th and 29th.
h nightqadr | Whoever prays on that night, believing and hoping for a reward, is forgiven.
- 👪 | The Prophet ﷺ prayed a lot on these nights, and he woke up his family.
! tap | Which nights are odd nights? | 2️⃣1️⃣ the 21st; 2️⃣3️⃣ the 23rd; 2️⃣7️⃣ the 27th; 2️⃣9️⃣ the 29th | 2️⃣2️⃣ the 22nd; 2️⃣4️⃣ the 24th
1 In which month are these nights? | 🌙 Ramadan | 🍂 October | ❄️ January
1 What do we do on these nights? | 🤲 Pray and read Quran | 🎮 Play games all night | 😴 Only sleep
2 Which night are we looking for? | Laylat al-Qadr | Eid night | The first night
2 Whom did the Prophet ﷺ wake up? | 👪 His family | The whole city | His camel
3 Why don't we know exactly which night it is? | So that we try hard on many nights | Nobody was awake | It isn't important
@ In Ramadan, choose one night to stay up a little and make dua.
~ Sahih al-Bukhari 2017, 1901 and 2024 (waking his family)
+
- 🕌 | Some people stay in the mosque for these ten days, only to worship. It is called i'tikaf.
- 🤲 | Aisha asked what to say on that night. The Prophet ﷺ taught her: O Allah, You forgive, and You love to forgive, so forgive me.
- 🔢 | Islamic days begin at sunset. So the 27th night comes before the 27th day!
3 What is i'tikaf? | Staying in the mosque to worship | A special meal | A long walk
3 What does the dua of that night ask for? | That Allah forgives us | A new house | A long holiday
3 When does an Islamic day begin? | At sunset | At midnight | At noon
~ Sahih al-Bukhari 2026 (i'tikaf), Jami' at-Tirmidhi 3513 (the dua; graded sahih by al-Albani)

== fitr | Eid al-Fitr | 🎉 | The feast after Ramadan
- 🎉 | Ramadan is over. It is Eid al-Fitr!
- 🌾 | Before the prayer, families give food to the poor, so everyone can enjoy Eid. It is called zakat al-fitr.
h dates | The Prophet ate some dates before he went to the Eid prayer.
- 🗣️ | We say Allahu Akbar on the way. We pray Eid together in the morning.
- 🤗 | We say Eid Mubarak, visit family, and eat good food. We don't fast on Eid.
! order | Put Eid morning in order. | 🚿 take a bath > 👗 wear your best clothes > 🌴 eat some dates > 🕌 pray the Eid prayer > 🤗 visit family
1 What do we say on Eid? | 🎉 Eid Mubarak | 😴 good night | 🎂 happy birthday
1 Which month is just before Eid al-Fitr? | 🌙 Ramadan | ☀️ a summer month | 🎒 the school month
2 What did the Prophet eat before the Eid prayer? | dates | soup | nothing
2 Do we fast on the day of Eid? | No | Yes | Only at night
3 Why do we give food before the Eid prayer? | So the poor can enjoy Eid, too | So we have less to carry | So we can sleep
@ Draw an Eid card for someone you love.
~ Sahih al-Bukhari 1503 (food for the poor before the prayer), Sahih al-Bukhari 1990 (no fasting on Eid)
+
- 🍚 | Zakat al-Fitr is given for each person in the family, even for a baby. It is one measure of food, called a sa'.
- 📢 | On the way to the prayer we say: Allahu Akbar, Allahu Akbar, la ilaha illallah.
- 🛣️ | The Prophet ﷺ went to the Eid prayer by one road and came back by another. More people to greet!
3 For whom is zakat al-fitr given? | For everyone in the family | Only for the father | Only for rich people
3 How did the Prophet ﷺ go home from the Eid prayer? | By another road | On a ship | By the same road
3 Why do we give zakat al-fitr before the prayer? | So that the poor can enjoy Eid, too | So that we don't forget our shoes | To buy toys
~ Sahih al-Bukhari 1503, 986 (another road)

== adha | Eid al-Adha | 🐑 | Remembering Ibrahim
- 🕋 | Eid al-Adha comes in the days of hajj.
- 💚 | We remember Prophet Ibrahim, peace be upon him. He loved Allah more than anything.
- 🐑 | Allah asked him to do something very hard: to give up his son. They both said yes. Then Allah saved the boy and sent a big sheep.
v 37:107 | Allah gave a great animal in place of his son.
- 🍖 | Families who can give a sheep, a goat, a cow or a camel. They share the meat with family and with poor people.
h eids | Allah gave Muslims two days of joy: Eid al-Adha and Eid al-Fitr.
! sort | Which Eid is it? | Eid al-Fitr: 🌙 after Ramadan; 🌾 food for the poor before the prayer | Eid al-Adha: 🕋 in the days of hajj; 🐑 sharing meat; 💚 remembering Ibrahim
1 Which animal did Allah send to Ibrahim? | 🐑 a sheep | 🦁 a lion | 🐘 an elephant
1 How many Eids do Muslims have in a year? | ✌️ two | ☝️ one | 🔟 ten
2 Who do we remember on Eid al-Adha? | Ibrahim | Yunus | Nuh
2 What do families do with the meat? | share it | hide it | sell it all
3 Eid al-Adha comes at the time of what? | hajj | Ramadan | the new school year
@ Ask your family how they share at Eid al-Adha.
~ Quran 37:100 to 37:111. The Quran doesn't name the son there; most scholars say that he was Ismail. That the animal was a sheep is from the scholars' explanations.
+
- 🌙 | Ibrahim saw in a dream that he should give up his son. He told him. His son said: father, do what you are told. You will find me patient, in sha Allah.
- 💚 | Allah didn't want the boy to be hurt. It was a test, and they both passed. Allah sent a big ram instead.
v 22:37 | Allah doesn't need the meat. What reaches Him is our good heart.
3 What did Ibrahim's son answer? | You will find me patient, in sha Allah | No, never | Let me sleep
3 What reaches Allah from the sacrifice? | Our good heart | The meat | The smell
3 Why did Allah ask this of Ibrahim? | It was a test | He needed food | It was a mistake
~ Quran 37:102 to 37:107, 22:37

== arafah | The day of Arafah | ⛰️ | The best ten days
- 🗓️ | The first ten days of the month of hajj are very special.
h tendays | No good deeds on other days are better than good deeds on these days.
- ⛰️ | On day nine, the people on hajj stand at Arafah and make dua until sunset.
h arafah | If you fast on the day of Arafah, Allah forgives the mistakes of two years.
- 🐑 | The next day is Eid al-Adha!
! order | Put the days in order. | 🌙 The month of hajj begins > 🤲 Days of good deeds > ⛰️ Day 9: Arafah > 🐑 Day 10: Eid al-Adha
1 What do the people on hajj do at Arafah? | 🤲 They make dua | 🏊 They swim | 🎨 They paint
1 What comes the day after Arafah? | 🐑 Eid al-Adha | 🌙 Ramadan | 🎒 School
2 How many special days are there? | 🔟 Ten | 2️⃣ Two | 💯 A hundred
2 What can people who are not on hajj do on that day? | Fast | Sleep all day | Nothing
3 What do we do more of in these ten days? | Every kind of good deed | Shopping | Watching films
@ In these ten days, do one extra good deed each day.
~ Sahih al-Bukhari 969, Sahih Muslim 1162
+
- 🧳 | People on hajj don't fast on that day, so that they have strength for dua.
- 🗣️ | In these days we say: Allahu Akbar, la ilaha illallah and alhamdulillah, many times.
v 22:37 | On Eid, the meat doesn't reach Allah. What reaches Him is our good heart.
3 Do the people on hajj fast on the day of Arafah? | No, they need strength for dua | Yes, all of them | Only children
3 On Eid, what reaches Allah? | Our good heart | The meat | The money
3 What do we say a lot in these days? | Allahu Akbar | Good morning | Happy new year
~ Sahih al-Bukhari 1988 (the Prophet drank milk at Arafah)

== year | The Islamic year | 🗓️ | Twelve months of the moon
- 🗓️ | The Islamic year has twelve months, too. Each month starts with a new moon.
v 9:36 | Allah made twelve months in the year.
- 1️⃣ | The first month is Muharram. The ninth is Ramadan.
- 🔟 | Eid al-Fitr is on the first day of Shawwal, the tenth month.
- 🕋 | The last month is Dhul-Hijjah. That is the month of hajj and Eid al-Adha.
- 🐪 | We count the years from the hijrah, when the Prophet ﷺ moved to Madinah.
! match | Match the month. | 🥇 Muharram = 1️⃣ the first month; 🌙 Ramadan = 🍽️ the month of fasting; 🎉 Shawwal = 🌴 starts with Eid al-Fitr; 🕋 Dhul-Hijjah = 🐑 the month of hajj
1 What does each Islamic month start with? | 🌙 a new moon | ☀️ a hot day | ❄️ snow
1 In which month do we fast? | 🌙 Ramadan | 🥇 Muharram | 🎉 Shawwal
2 How many months are in the Islamic year? | twelve | ten | seven
2 Which month is the first? | Muharram | Ramadan | Shawwal
3 What do we count the Islamic years from? | the journey to Madinah | the building of the Kaaba | the ark of Nuh
@ Look at the moon tonight. Is it thin, half or full?
+
- 🌙 | A moon month has 29 or 30 days. So the Islamic year is about 11 days shorter than the other calendar. That is why Ramadan comes earlier each year!
- 🕊️ | Four months are sacred: Muharram, Rajab, Dhul-Qadah and Dhul-Hijjah. We try extra hard not to do wrong in them.
- 📅 | Year 1 is the year of the hijrah. So we write AH after the year.
3 Why does Ramadan come earlier each year? | The moon year is about 11 days shorter | People choose it | The sun moves faster
3 How many months are sacred? | Four | One | Twelve
3 What happened in Year 1? | The hijrah | The first Ramadan fast | The Prophet ﷺ was born
~ Quran 9:36, Sahih al-Bukhari 4662 (the four months), 1907 (29 or 30 days)

== ashura | The day of Ashura | 🌊 | The day Allah saved Musa
- 🗓️ | The first Islamic month is Muharram. Its tenth day is called Ashura.
- 🌊 | On this day Allah saved Prophet Musa and his people from Firawn.
h ashura | Musa fasted to say thank you. The Prophet ﷺ said: we are close to Musa, too. And he fasted.
- 🤲 | Many Muslims fast on this day. We say thank you to Allah when He helps us.
! order | How did Ashura begin? | 🌊 Allah saves Musa at the sea > 🤲 Musa fasts to say thank you > 🌙 The Prophet ﷺ hears about it in Madinah > 😊 The Muslims fast, too
1 Whom did Allah save on this day? | 🌊 Musa and his people | 🚢 Nuh | 🐋 Yunus
1 What do many Muslims do on this day? | Fast | Paint | Travel
2 In which month is Ashura? | Muharram | Ramadan | The month of hajj
2 Which day of the month is it? | 🔟 The tenth | 1️⃣ The first | The last
3 Why did Musa fast? | To thank Allah | He had no food | He was ill
@ Tell the story of Musa and the sea. Say alhamdulillah together.
~ Sahih al-Bukhari 2004, Sahih Muslim 1130 and 1134
+
- 2️⃣ | The Prophet ﷺ wanted to fast on the ninth day as well. So many Muslims fast on two days.
- 📅 | A hadith says that fasting on Ashura makes up for the mistakes of the year before.
- 💚 | Musa is a prophet for us, too. We love and believe in all of them.
3 Which day did the Prophet ﷺ want to add? | The ninth | The first | The twentieth
3 What does fasting on Ashura make up for? | Small mistakes of the year before | Missed school | Lost toys
3 Why do Muslims care about Musa's story? | He is a prophet for us, too | He lived in Madinah | He was the last prophet
~ Sahih Muslim 1134 (the ninth), 1162 (the year before)

# duas | My daily duas | 🤲 | Short prayers for every part of the day

== food | When we eat | 🍽️ | Before and after food
- 🍽️ | Before we eat, we say: bismillah. It means: in the name of Allah.
h eat | Say the name of Allah, eat with your right hand, and eat what is near you.
- 🧒 | The Prophet ﷺ said this to a boy who was eating with him.
d eaten | After you eat, say this.
- 😊 | If that is too long for now, start with: alhamdulillah.
! sort | Before or after eating? | Before: 🧼 wash hands; 🗣️ say bismillah | After: 😊 say alhamdulillah; 🧽 help clean the table
1 What do we say before we eat? | 🍽️ bismillah | 👋 goodbye | 😴 good night
1 What do we say after we eat? | 😊 alhamdulillah | 😠 yuck | 📣 more!
2 Which hand do we eat with? | the right hand | the left hand | our feet
2 What does bismillah mean? | In the name of Allah | All praise is for Allah | Peace be on you
3 Which part of the dish do we eat from? | the part near us | the part near our friend | the middle, always
@ Say bismillah out loud at every meal today.
+
- 🍽️ | Did you forget bismillah? Say it when you remember: bismillahi awwalahu wa akhirahu. It means: in the name of Allah, at the start and at the end.
- 🥄 | The Prophet ﷺ never said that food was bad. If he liked it, he ate it. If not, he left it quietly.
- 🫃 | He taught us not to fill up completely: one third for food, one third for drink and one third for air.
3 You remember bismillah in the middle of your meal. What do you do? | Say it with: at the start and at the end | Stop eating | Start a new meal
3 What did the Prophet ﷺ do with food he didn't like? | He left it quietly | He complained | He threw it
3 How should we fill our stomach? | A third food, a third drink, a third air | All the way with food | Only with drinks
~ Sunan Abi Dawud 3767 (forgetting bismillah), Jami' at-Tirmidhi 2380 (the thirds); both graded sahih by al-Albani. Sahih al-Bukhari 5409 (he never complained).

== bed | When we sleep and wake up | 🛏️ | The last words and the first words of the day
- 🌙 | At night, brush your teeth, make wudu and lie down.
d sleep | Say this when you go to bed.
- ☀️ | In the morning, open your eyes and thank Allah for a new day.
d wake | Say this when you wake up.
- 💚 | So the name of Allah is your last word at night and your first word in the morning.
! sort | Night or morning? | At night: 🪥 brush, then go to bed; 🌙 Bismika amutu wa ahya; 😴 close my eyes | In the morning: ☀️ thank Allah for a new day; 👕 get dressed; 🍳 eat breakfast
1 When do we say the sleeping dua? | 🌙 at bedtime | 🍽️ at lunch | 🚌 on the bus
1 What do we do first when we wake up? | 🤲 thank Allah | 📺 turn on the television | 😠 shout
2 What does Bismika mean? | In Your name | Good morning | Thank you
2 The morning dua starts with which word? | alhamdulillah | salam | ameen
3 What is good to do before bed, besides brushing? | make wudu | eat sweets | run around
@ Say the sleeping dua tonight with someone who tucks you in.
~ Sahih al-Bukhari 247 (wudu before bed)
+
- 🧹 | Before lying down, the Prophet ﷺ told us to dust off the bed. Then lie on your right side.
- 🛡️ | Read Ayat al-Kursi, and the last three surahs. Then say subhanallah, alhamdulillah and Allahu Akbar, 33 times each.
- 😱 | A bad dream? Ask Allah to keep you safe from Shaytan, turn to your other side, and don't tell people about it. It can't hurt you.
3 On which side did the Prophet ﷺ teach us to sleep? | The right side | The left side | On the stomach
3 You had a bad dream. What do you do? | Ask Allah for safety and turn over | Tell everyone | Stay awake all week
3 What can you read in bed to be safe all night? | Ayat al-Kursi | A scary story | A shopping list
~ Sahih al-Bukhari 6320 (dusting the bed), 247 (the right side), 6318 (the words in bed), Sahih Muslim 2262 (bad dreams)

== morning | In the morning and evening | 🌅 | Asking Allah to keep us safe
- 🌅 | In the morning and in the evening, we remember Allah. These words are called adhkar.
d safe | Say this three times in the morning and three times in the evening.
- 🛡️ | The Prophet ﷺ said that nothing sudden will harm the one who says it.
- 📖 | We also read Al-Ikhlas, Al-Falaq and An-Nas three times.
v 33:41 | Remember Allah a lot!
! match | When do we say it? | 🌅 Morning = when I get ready for the day; 🌇 Evening = when the sun goes down; 🍽️ Bismillah = before I eat; 🛏️ Bismika amutu wa ahya = when I go to sleep
1 When do we say these words? | 🌅🌇 In the morning and evening | Only at lunch | Once a year
1 Whom do we ask to keep us safe? | Allah | A lucky stone | The moon
2 How many times do we say the dua? | 3️⃣ Three | 1️⃣ One | 🔟 Ten
2 Which surahs do we read, too? | Al-Ikhlas, Al-Falaq and An-Nas | Al-Baqarah | Al-Fil and Quraysh
3 Does a lucky charm keep us safe? | No, only Allah does | Yes | Yes, if it is blue
@ Say the dua three times tomorrow morning, before school.
~ Sunan Abi Dawud 5088, Jami' at-Tirmidhi 3575 (the three surahs; graded hasan by al-Albani)
+
- 🌇 | Good times are after Fajr and before Maghrib. Choose a time that you won't forget, like on the way to school.
- 💚 | The Quran says that hearts become calm when they remember Allah.
- 🧷 | Some people wear a charm or a blue eye for good luck. We don't, because only Allah can protect us.
3 What happens to hearts that remember Allah? | They become calm | They become tired | They become heavy
3 A friend wears a blue eye for luck. What do we believe? | Only Allah protects us | It works | It works on trips
3 How can you remember your adhkar each day? | Say them at the same time every day | Wait until you are old | Only when you are scared
~ Quran 13:28, Jami' at-Tirmidhi 2072 (wearing charms)

== afterprayer | After the prayer | 📿 | Don't jump up yet
- 📿 | When the prayer is finished, we stay sitting for a moment and remember Allah.
- 🤍 | First we say astaghfirullah three times.
h after | Then we say: subhanallah 33 times, alhamdulillah 33 times and Allahu Akbar 33 times.
d helpme | The Prophet ﷺ taught this to his friend Muadh, because he loved him. Say it at the end of every prayer.
! order | What do we say after the prayer? | 👋 The salam ends the prayer > 🤍 Astaghfirullah, 3 times > 📿 Subhanallah, 33 times > 💚 Alhamdulillah, 33 times > ☝️ Allahu Akbar, 33 times
1 What do we do after the prayer? | 📿 Remember Allah | 🏃 Run away | 😴 Sleep
1 What does subhanallah mean? | Allah is perfect | Good night | Thank you, Mum
2 How many times do we say each one? | 33 | 3 | 100
2 What can you use to count? | 🖐️ My fingers | 🦶 My shoes | 🚗 Cars
3 Why did the Prophet teach Muadh this dua? | Because he loved him | Because he was late | Because he was a king
@ After one prayer today, count to 33 on your fingers.
~ Sahih Muslim 597, 591 (astaghfirullah three times), Sunan Abi Dawud 1522
+
- 💯 | 33 and 33 and 33 is 99. To make a hundred we say: la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa ala kulli shay'in qadir.
- 🌊 | Then our mistakes are forgiven, even if they are as many as the foam on the sea.
- 🖐️ | Each finger has three parts. So one hand counts to 15!
3 What makes it a hundred? | La ilaha illallah, with the rest of it | One more bow | A long sleep
3 How big can the mistakes be that are forgiven? | Like the foam on the sea | Like a drop | Only tiny ones
3 33 and 33 and 33 is... | 99 | 100 | 66
~ Sahih Muslim 597 (the words that make a hundred)

== out | Leaving home and travelling | 🚗 | Allah keeps us safe on the way
- 🚪 | When we go out of the door, we ask Allah to look after us.
d out | Say this when you leave home.
- 🚗 | In the car, on the bus or on a plane, there is another dua.
d 43:13,43:14 | Say this when you start to travel.
- 👋 | When you come back home, say salam to everyone.
! match | Where do we say it? | 🚪 leaving home = 🤲 I trust in Allah; 🚗 in the car = ✨ the dua for travelling; 🏠 coming home = 👋 as-salamu alaykum
1 Where do we say the dua for leaving? | 🚪 at the door | 🛏️ in bed | 🍽️ at the table
1 You come back home. What do you say? | 👋 as-salamu alaykum | 😠 I'm hungry | 🤫 nothing
2 Who do we trust to look after us? | Allah | the car | the road
2 Which one has its own dua? | travelling | drawing | counting
3 In the dua for leaving, power and strength come from who? | Allah | our arms | our friends
@ Say the travelling dua the next time you get in a car.
+
- 🗣️ | When you say the dua for leaving home, an angel answers: you are guided, you are looked after and you are safe. And Shaytan goes away from you!
- 🧳 | On a trip, the Prophet's companions said Allahu Akbar when going up a hill and subhanallah when going down. Try it in the car!
- 🤲 | The dua of a traveller is one of the duas that Allah answers. So make lots of dua on the way.
3 What do we say when we go down a hill? | Subhanallah | Allahu Akbar | Ameen
3 Whose dua does Allah answer? | A traveller's | Nobody's | Only a king's
3 What happens when you say the dua for leaving home? | You are guided and kept safe | You get rich | The car goes faster
~ Sunan Abi Dawud 5095 (guided and safe; graded sahih by al-Albani), Sahih al-Bukhari 2993 (hills), Jami' at-Tirmidhi 1905 (the traveller; graded hasan by al-Albani)

== places | The bathroom and the mosque | 🕌 | Going in and coming out
d toilet | Say this before you go into the bathroom.
d washed | Say this one word when you come out.
- 🦶 | We go into the bathroom with the left foot, and into the mosque with the right foot.
d mosque | Say this when you go into the mosque.
d leave | Say this when you come out of the mosque.
! sort | Where do we say it? | Bathroom: 🚽 keep me safe from bad things; 🚿 Ghufranak | Mosque: 🕌 open the doors of Your mercy; 🚶 I ask You for Your good gifts
1 Where do we say: open the doors of Your mercy? | 🕌 the mosque | 🚽 the bathroom | 🚗 the car
1 Which foot goes into the mosque first? | 🦶 the right foot | 👣 the left foot | 🤸 both, with a jump
2 What do we say when we come out of the bathroom? | Ghufranak | Eid Mubarak | Bismillah
2 What does Ghufranak ask for? | that Allah forgives us | food | good weather
3 Going into the bathroom, we ask Allah to keep us safe from what? | bad and harmful things | the rain | loud noise
@ Put a small picture on the bathroom door to help you remember the dua.
~ Starting with the right for good places comes from Sahih al-Bukhari 168. The scholars say to use the left foot first for the bathroom.
+
- 🦶 | Left foot first into the bathroom, right foot first when you come out. For the mosque it is the other way around: right foot in, left foot out.
- 🤫 | We don't talk about Allah or read Quran on the toilet. We use only the water we need, and we leave it clean for the next person.
- 👣 | Every step to the mosque counts: one takes away a mistake, and the next one lifts you up.
3 Which foot goes into the bathroom first? | The left | The right | Both together
3 What does each step to the mosque do? | It takes away a mistake or lifts me up | Nothing | It makes me late
3 Why do we leave the bathroom clean? | For the next person | For a prize | We don't have to
~ Sahih al-Bukhari 647 (the steps)

== sneeze | When we sneeze | 🤧 | A little talk of kind words
- 🤧 | Achoo! Did you know there is a dua for sneezing?
- 😊 | The one who sneezes says: alhamdulillah.
- 💚 | The friend who hears it says: yarhamukallah. It means: may Allah have mercy on you.
- 🤝 | Then the first one says: yahdikumullahu wa yuslihu balakum. It means: may Allah guide you and make things good for you.
d sneeze | Here are all three together.
! order | Put the sneeze in order. | 🤧 achoo! > 😊 alhamdulillah > 💚 yarhamukallah > 🤝 yahdikumullahu wa yuslihu balakum
1 You sneeze. What do you say? | 😊 alhamdulillah | 👋 goodbye | 😠 not again
1 Your friend sneezes and says alhamdulillah. What do you say? | 💚 yarhamukallah | 😝 yuck | 🤫 nothing
2 What does yarhamukallah mean? | May Allah have mercy on you | Good morning | Time to eat
2 Who says alhamdulillah? | the one who sneezed | the friend | nobody
3 How many people speak in this dua? | two | one | five
@ Pretend to sneeze and play it with a friend.
+
- 🤧 | When you sneeze, cover your face and keep your voice low. That is what the Prophet ﷺ did.
- 🤐 | If the person who sneezed doesn't say alhamdulillah, we don't say yarhamukallah. We can kindly remind little ones!
- 🥱 | When you have to yawn, try to hold it back, and put your hand over your mouth.
3 Someone sneezes and doesn't say alhamdulillah. What then? | We don't have to say yarhamukallah | We get angry | We sneeze, too
3 What did the Prophet ﷺ do when he sneezed? | He covered his face | He shouted | He ran out
3 What do you do when you yawn? | Cover my mouth | Open it wide | Make a loud sound
~ Sunan Abi Dawud 5029 (covering the face; graded hasan sahih by al-Albani), Sahih al-Bukhari 6225 (if they don't say it), Sahih Muslim 2995 (yawning)

== rainy | When it rains | 🌧️ | Rain is a gift
- 🌧️ | Rain comes from Allah. It makes the plants grow and gives us water.
d rain | When it rains, say this.
- 💧 | The Prophet ﷺ let some rain fall on him. He said that it had just come from its Lord.
- 🌩️ | Is the thunder loud? Allah is in charge of it. We remember Allah, and we stay inside.
! tap | What does rain do? | 🌱 helps plants grow; 🚰 gives us water; 🌊 fills the rivers; 🐸 makes frogs happy | 🍪 bakes cookies; 📚 reads books
1 Who sends the rain? | Allah | The birds | The mountains
1 What do we ask for when it rains? | Rain that does good | Snow | Sweets
2 What did the Prophet ﷺ do when it rained? | He let some fall on him | He ran away | He was angry
2 What does rain do for plants? | 🌱 Helps them grow | Paints them | Moves them
3 Why do we ask for rain that does good? | Too much rain can hurt people | Rain is always bad | We like umbrellas
@ When it rains, put out your hand and say the dua.
~ Sahih al-Bukhari 1032, Sahih Muslim 898 (rain on his skin)
+
- 🏜️ | When there is no rain for a long time, Muslims pray a special prayer for rain. It is called salat al-istisqa.
- ☔ | After the rain, the Prophet ﷺ said: we were given rain by the kindness and mercy of Allah.
- 🌱 | The Quran says: look at how Allah brings dry land back to life. In the same way, He will bring people back to life.
3 What is salat al-istisqa? | A prayer for rain | A prayer for travel | The Eid prayer
3 What do we say after the rain? | It came by the kindness and mercy of Allah | It came from the wind | We were lucky
3 What does dry land that becomes green remind us of? | Allah will bring people back to life | It is time to swim | Summer is near
~ Sahih al-Bukhari 1005 (the prayer for rain), 846 (after the rain), Quran 30:50

== visitsick | When someone is ill | 🤒 | Visit, and make dua
- 🤒 | When someone is ill, we visit them or call them. It makes them happy.
h visit | While you visit a sick person, you are like someone in a garden of Jannah.
d sick | The Prophet ﷺ said this for people who were ill.
v 26:80 | Prophet Ibrahim said: when I am ill, Allah makes me well.
- 💊 | The doctor and the medicine help. But it is Allah who makes us well.
! tap | How do we visit a sick person? | 🤲 make a dua; 🤫 be quiet; 💐 bring something nice; ⏱️ stay a short time | 📢 be loud; 🎮 ask to play all day
1 What do we do when someone is ill? | 🤲 Visit and make dua | 🙈 Forget them | 😂 Laugh
1 Who makes us well? | Allah | The bed | The clock
2 What is visiting the sick like? | Being in a garden of Jannah | Going to the shop | Playing ball
2 How long should you stay with a sick person? | ⏱️ A short time | All week | Until midnight
3 Do we take medicine or make dua? | We do both | Only dua | Only medicine
@ Call or visit someone who is ill or old this week.
~ Sahih Muslim 2568, Sahih al-Bukhari 5675, Quran 26:80
+
- 😷 | If the illness can be passed on, we call or write instead. The Prophet ﷺ told people not to go into a place that has a plague, and not to leave it.
- 🌿 | When a Muslim is ill or hurt, even by a thorn, Allah takes away some of their mistakes.
- 🗣️ | A nice thing to say is: la ba's, tahurun in sha Allah. It means: don't worry, it will make you clean, if Allah wants.
3 A friend has the flu. What is a wise way to visit? | Call them | Share their cup | Stay all night
3 What does Allah do when a believer is hurt by a thorn? | He takes away some mistakes | Nothing | He is angry
3 What does tahurun in sha Allah mean? | It will make you clean, if Allah wants | Goodbye | Drink some water
~ Sahih al-Bukhari 5728 (plague), 5641 (the thorn), 5656 (tahurun)

== worried | When I am worried or sad | 😟 | Allah listens
- 😟 | Everyone feels worried or sad sometimes. The prophets did, too.
d worry | The Prophet ﷺ said this when he was worried.
- 🤲 | Tell Allah what is wrong. Use your own words. He understands you.
- 🤗 | Then tell someone you trust, like your mum, your dad or your teacher.
d 2:201 | You can also ask for good things in this life and the next.
! order | I am worried. What can I do? | 🧘 I take a slow breath > 🤲 I tell Allah > 🤗 I tell a grown-up I trust > 💚 I trust Allah
1 You feel sad. Who always listens? | Allah | Nobody | My shoes
1 Is it all right to feel sad? | Yes, everyone does sometimes | No, never | Only for babies
2 Whom can you talk to, after Allah? | 🤗 A grown-up I trust | A stranger | Nobody at all
2 Did the prophets feel sad sometimes? | Yes | No | Only one
3 What does the dua say about Allah? | He is Lord of the skies and the earth, so nothing is too big for Him | He lives far away | He is busy
@ Tell a grown-up one thing you worry about. Make a dua together.
~ Sahih al-Bukhari 6345, Quran 12:86
+
v 13:28 | Hearts become calm when they remember Allah.
- 🌗 | A hard time doesn't last forever. The Quran says it two times: with the hard thing comes something easy.
- 🐋 | The Prophet ﷺ said that if a Muslim uses the dua of Yunus from inside the fish, Allah will answer.
3 Whose dua helps in hard times, says the hadith? | Yunus | Firawn | Qarun
3 What comes with every hard thing? | Something easy | Something harder | Nothing
3 What helps a heart to become calm? | Remembering Allah | Shouting | Staying up late
~ Quran 94:5 and 94:6, Jami' at-Tirmidhi 3505 (the dua of Yunus; graded sahih by al-Albani)

== ask | Ask Allah for anything | 🌟 | Duas from the Quran
- 🤲 | Dua means asking Allah. You can ask Him anytime, in any language.
d 20:114 | Say this when you want to learn.
d 2:201 | This dua asks for everything good.
- 🧒 | You can use your own words, too. Ask Allah for help, for your family and for your friends.
h easy | Two short sentences are easy to say, and Allah loves them: subhanallahi wa bihamdihi, subhanallahil-azim.
! tap | What can you ask Allah for? | 📚 to help me learn; 👪 to look after my family; 🤒 to make a friend well; 💚 to forgive me; 🏞️ Jannah | 😠 something bad for someone
1 What does dua mean? | 🤲 asking Allah | 🏃 running | 🍽️ eating
1 When can we make dua? | 🕰️ anytime | 🎂 only on a birthday | 🌙 only at night
2 What do we ask for with: my Lord, give me more knowledge? | to learn more | to eat more | to sleep more
2 Can you use your own words? | Yes, in any language | No, never | Only in Arabic
3 The dua from the Quran asks for good in this life and where else? | in the next life | in the sea | at school
@ Make your own dua now. Ask Allah for one thing for you and one thing for someone else.
~ Quran 2:186 and 40:60 (Allah answers us)
+
- 🪜 | A good way to make dua: first praise Allah, then send blessings on the Prophet ﷺ, then ask, and at the end say ameen.
d blessing | This is how to send blessings on the Prophet ﷺ. The full words are longer.
- ⏳ | Don't give up. The Prophet ﷺ said that Allah answers as long as we don't rush and say: I asked, and nothing came!
3 What do we do first in a good dua? | Praise Allah | Ask for toys | Say goodbye
3 You asked many times and it hasn't come. What do you do? | Keep asking | Give up | Get angry
3 What does ameen mean? | O Allah, please answer | The end | Good night
~ Jami' at-Tirmidhi 3477 (how to start; graded sahih by al-Albani), Sahih al-Bukhari 6340 (don't rush)
`;
