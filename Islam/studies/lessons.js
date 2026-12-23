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
3 Which one is not good manners? | listening at a door | knocking first | giving a toy back
@ Knock on every closed door today.
~ Quran 24:28 (if you are told to go back, then go back), 49:12 (don't spy)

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
`;
