"""Makes sources.js: every Quran verse, hadith and dua the lessons show, copied from its source and never typed by hand.

  python3 sources.py FOLDER      (needed only after adding a source below)

FOLDER holds these files, from https://github.com/fawazahmed0/hadith-api (branch 1, editions/<name>.min.json, the
collections and numbering of sunnah.com) and https://github.com/fawazahmed0/quran-api (branch 1), saved as <name>.json:
  eng- and ara- bukhari, muslim, abudawud, tirmidhi     eng-ummmuhammad (the Saheeh International translation)
The Arabic of the Quran and the times of Sheikh Husary's words come from ../noor-path/data.
"""
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).parent
SRC = pathlib.Path(sys.argv[1])
NAMES = {"bukhari": "Sahih al-Bukhari", "muslim": "Sahih Muslim", "abudawud": "Sunan Abi Dawud", "tirmidhi": "Jami` at-Tirmidhi"}

# Verses. "2:43" is the whole verse. The others show only words a to b, a complete thought,
# with the same part of the translation.
VERSES = {k: None for k in """1:1 1:2 1:3 1:4 1:5 1:6 1:7 112:1 112:2 112:3 112:4 21:107 54:17 2:43 2:183 22:27 82:10 82:11 82:12 21:25
99:7 99:8 54:49 72:18 22:77 2:153 76:8 21:69 11:41 26:62 21:88 93:6 96:1 94:5 94:6 68:4 97:1 97:3 108:2 37:107 12:4 19:30""".split()}
VERSES.update({k: None for k in ["39:62", "24:27", "12:92", "43:14", "7:23", "3:3", "4:86", "33:56"]})
VERSES.update({
    "42:11": (14, 19, "There is nothing like unto Him, and He is the Hearing, the Seeing"),
    "2:222": (22, 27, "Indeed, Allah loves those who are constantly repentant and loves those who purify themselves"),
    "5:6": (1, 17, "O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles"),
    "4:103": (14, 20, "Indeed, prayer has been decreed upon the believers a decree of specified times"),
    "7:31": (1, 7, "O children of Adam, take your adornment at every masjid"),
    "2:168": (1, 8, "O mankind, eat from whatever is on earth [that is] lawful and good"),
    "14:7": (4, 6, "If you are grateful, I will surely increase you [in favor]"),
    "17:23": (1, 8, "And your Lord has decreed that you not worship except Him, and to parents, good treatment"),
    "49:11": (1, 13, "O you who have believed, let not a people ridicule [another] people; perhaps they may be better than them"),
    "28:7": (13, 19, "do not fear and do not grieve. Indeed, We will return him to you"),
    "21:87": (15, 23, "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers"),
    "27:19": (6, 13, "My Lord, enable me to be grateful for Your favor which You have bestowed upon me"),
    "9:40": (19, 23, "Do not grieve; indeed Allah is with us"),
    "2:185": (1, 6, "The month of Ramadhan [is that] in which was revealed the Qur'an"),
    "9:36": (1, 8, "Indeed, the number of months with Allah is twelve [lunar] months"),
    "20:114": (15, 17, "My Lord, increase me in knowledge"),
    "17:24": (8, 12, "My Lord, have mercy upon them as they brought me up [when I was] small"),
    "2:201": (4, 14, "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire"),
    "43:13": (12, 20, "Exalted is He who has subjected this to us, and we could not have [otherwise] subdued it"),
    "62:9": (1, 13, "O you who have believed, when [the adhan] is called for the prayer on the day of Jumu'ah [Friday], then proceed to the remembrance of Allah"),
})
VERSES.update({k: None for k in """2:32 2:127 2:255 12:86 15:9 17:1 17:27 18:10 18:13 19:12 21:83 26:80 85:14 27:30 33:41 39:53 51:58 59:24
13:28 97:4 97:5 97:2 103:1 103:2 103:3 105:1 105:2 105:3 105:4 105:5 106:1 106:2 106:3 106:4 107:1 107:2 107:3 107:4 107:5 107:6 107:7 108:1 108:3
109:1 109:2 109:3 109:4 109:5 109:6 110:1 110:2 110:3 113:1 113:2 113:3 113:4 113:5 114:1 114:2 114:3 114:4 114:5 114:6""".split()})
VERSES.update({
    "7:180": (1, 5, "And to Allah belong the best names, so invoke Him by them"),
    "2:186": (1, 11, "And when My servants ask you, [O Muhammad], concerning Me - indeed I am near. I respond to the invocation of the supplicant when he calls upon Me"),
    "11:6": (1, 9, "And there is no creature on earth but that upon Allah is its provision"),
    "6:59": (13, 18, "Not a leaf falls but that He knows it"),
    "57:4": (28, 32, "and He is with you wherever you are"),
    "11:85": (1, 9, "And O my people, give full measure and weight in justice and do not deprive the people of their due"),
    "7:73": (5, 13, "He said, \"O my people, worship Allah; you have no deity other than Him"),
    "41:15": (13, 22, "Did they not consider that Allah who created them was greater than them in strength"),
    "34:10": (6, 9, "O mountains, repeat [Our] praises with him, and the birds [as well]"),
    "31:17": (1, 12, "O my son, establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you"),
    "31:16": (1, 20, "O my son, indeed if wrong should be the weight of a mustard seed and should be within a rock or [anywhere] in the heavens or in the earth, Allah will bring it forth"),
    "28:77": (12, 16, "And do good as Allah has done good to you"),
    "59:9": (18, 24, "but give [them] preference over themselves, even though they are in privation"),
    "3:103": (1, 6, "And hold firmly to the rope of Allah all together and do not become divided"),
    "4:43": (35, 43, "find no water, then seek clean earth and wipe over your faces and your hands [with it]"),
    "24:22": (16, 26, "and let them pardon and overlook. Would you not like that Allah should forgive you? And Allah is Forgiving and Merciful"),
    "4:58": (1, 8, "Indeed, Allah commands you to render trusts to whom they are due"),
    "49:12": (12, 17, "And do not spy or backbite each other"),
    "41:34": (6, 9, "Repel [evil] by that [deed] which is better"),
    "2:216": (21, 25, "And Allah Knows, while you know not"),
    "22:37": (1, 10, "Their meat will not reach Allah, nor will their blood, but what reaches Him is piety from you"),
    "39:10": (16, 21, "Indeed, the patient will be given their reward without account"),
    "33:21": (1, 8, "There has certainly been for you in the Messenger of Allah an excellent pattern"),
    "2:286": (1, 6, "Allah does not charge a soul except [with that within] its capacity"),
})

# Hadith: key: (book, number in the file, English part shown, Arabic part shown or ""). "..." joins two parts.
HADITH = {
    "five": ("bukhari", 8, "Islam is based on (the following) five (principles): 1. To testify that none has the right to be worshipped but Allah and Muhammad is Allah's Messenger (ﷺ). 2. To offer the (compulsory congregational) prayers dutifully and perfectly. 3. To pay Zakat (i.e. obligatory charity) . 4. To perform Hajj. (i.e. Pilgrimage to Mecca) 5. To observe fast during the month of Ramadan", "بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ"),
    "learn": ("bukhari", 5027, "The best among you (Muslims) are those who learn the Qur'an and teach it", "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ"),
    "salam": ("muslim", 194, "Should I not direct you to a thing which, if you do, will foster love amongst you: (i. e.) give currency to (the practice of paying salutation to one another by saying) as-salamu alaikum", "أَفْشُوا السَّلاَمَ بَيْنَكُمْ"),
    "zakat": ("bukhari", 1496, "Allah has made it obligatory on them to pay the Zakat which will be taken from the rich among them and given to the poor among them", ""),
    "jibril": ("muslim", 93, "That you affirm your faith in Allah, in His angels, in His Books, in His Apostles, in the Day of Judgment, and you affirm your faith in the Divine Decree about good and evil", "أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ"),
    "light": ("muslim", 7495, "The Angels were born out of light", ""),
    "half": ("muslim", 534, "Cleanliness is half of faith", "الطُّهُورُ شَطْرُ الإِيمَانِ"),
    "wudu": ("bukhari", 159, "he poured water over his hands and washed them thrice and then put his right hand in the water container and rinsed his mouth, washed his nose by putting water in it and then blowing it out. then he washed his face and forearms up to the elbows thrice, passed his wet hands over his head and washed his feet up to the ankles thrice", ""),
    "seen": ("bukhari", 631, "Pray as you have seen me praying", "وَصَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي"),
    "teach": ("bukhari", 757, "When you stand for Prayer say Takbir and then recite from the Holy Qur'an (of what you know by heart) and then bow till you feel at ease. Then raise your head and stand up straight, then prostrate till you feel at ease during your prostration, then sit with calmness till you feel at ease (do not hurry) and do the same in all your prayers", ""),
    "river": ("bukhari", 528, "If there was a river at the door of anyone of you and he took a bath in it five times a day would you notice any dirt on him?\" They said, \"Not a trace of dirt would be left.\" The Prophet (ﷺ) added, \"That is the example of the five prayers with which Allah blots out (annuls) evil deeds", ""),
    "eat": ("bukhari", 5376, "O boy! Mention the Name of Allah and eat with your right hand, and eat of the dish what is nearer to you", "يَا غُلاَمُ سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ وَكُلْ مِمَّا يَلِيكَ"),
    "intent": ("bukhari", 1, "The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended", "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ"),
    "smile": ("tirmidhi", 1956, "Your smiling in the face of your brother is charity", "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ"),
    "brother": ("bukhari", 13, "None of you will have faith till he wishes for his (Muslim) brother what he likes for himself", "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ"),
    "mercy": ("bukhari", 6013, "He who is not merciful to others, will not be treated mercifully", "مَنْ لاَ يَرْحَمُ لاَ يُرْحَمُ"),
    "word": ("bukhari", 6018, "anybody who believes in Allah and the Last Day should talk what is good or keep quiet", "فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ"),
    "truth": ("bukhari", 6094, "Truthfulness leads to righteousness, and righteousness leads to Paradise", "إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ"),
    "strong": ("bukhari", 6114, "The strong is not the one who overcomes the people by his strength, but the strong is the one who controls himself while in anger", "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ"),
    "mother": ("bukhari", 5971, "Who is more entitled to be treated with the best companionship by me?\" The Prophet (ﷺ) said, \"Your mother.\" The man said. \"Who is next?\" The Prophet said, \"Your mother.\" The man further said, \"Who is next?\" The Prophet (ﷺ) said, \"Your mother.\" The man asked for the fourth time, \"Who is next?\" The Prophet (ﷺ) said, \"Your father", ""),
    "dog": ("bukhari", 2363, "Yes, there is a reward for serving any animate", "فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ"),
    "path": ("bukhari", 2989, "to remove a harmful thing from the way is also Sadaqa", ""),
    "tree": ("bukhari", 2320, "There is none amongst the Muslims who plants a tree or sows seeds, and then a bird, or a person or an animal eats from it, but is regarded as a charitable gift for him", ""),
    "little": ("bukhari", 6464, "the most beloved deed to Allah is the most regular and constant even if it were little", ""),
    "thanks": ("abudawud", 4811, "He who does not thank the people is not thankful to Allah", "لاَ يَشْكُرُ اللَّهَ مَنْ لاَ يَشْكُرُ النَّاسَ"),
    "help": ("bukhari", 2442, "Whoever fulfilled the needs of his brother, Allah will fulfill his needs", ""),
    "cave": ("bukhari", 3, "suddenly the Truth descended upon him while he was in the cave of Hira", ""),
    "bird": ("bukhari", 6203, "O Abu `Umar! What did Al-Nughair (nightingale) (do)?", "يَا أَبَا عُمَيْرٍ مَا فَعَلَ النُّغَيْرُ"),
    "uff": ("bukhari", 6038, "I served the Prophet (ﷺ) for ten years, and he never said to me, \"Uf\"", ""),
    "friday": ("muslim", 1976, "The best day on which the sun has risen is Friday", "خَيْرُ يَوْمٍ طَلَعَتْ عَلَيْهِ الشَّمْسُ يَوْمُ الْجُمُعَةِ"),
    "bath": ("bukhari", 877, "Anyone of you attending the Friday (prayers) should take a bath", ""),
    "suhur": ("bukhari", 1923, "Take Suhur as there is a blessing in it", "تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً"),
    "dates": ("bukhari", 953, "never proceeded (for the prayer) on the Day of `Id-ul-Fitr unless he had eaten some dates", ""),
    "eids": ("abudawud", 1134, "Allah has substituted for them something better than them, the day of sacrifice and the day of the breaking of the fast", ""),
    "fitr": ("bukhari", 1503, "he ordered that it be paid before the people went out to offer the `Id prayer", ""),
    "easy": ("bukhari", 6406, "There are two expressions which are very easy for the tongue to say, but they are very heavy in the balance and are very dear to The Beneficent (Allah)", ""),
    "ninetynine": ("bukhari", 2736, "Allah has ninety-nine names, i.e. one-hundred minus one", "إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمًا"),
    "hundred": ("muslim", 6972, "Allah created mercy in one hundred parts and He retained with Him ninety-nine parts, and He has sent down upon the earth one part", ""),
    "third": ("bukhari", 5013, "this Surah is equal to one-third of the Qur'an", ""),
    "cup": ("bukhari", 5017, "Whenever the Prophet (ﷺ) went to bed every night, he used to cup his hands together and blow over it after reciting Surat Al-Ikhlas, Surat Al-Falaq and Surat An-Nas", ""),
    "kursi": ("bukhari", 5010, "When you go to your bed, recite Ayat-al-Kursi, (2.255) for then there will be a guard from Allah who will protect you all night long", ""),
    "kawthar": ("muslim", 894, "It (Kauthar) is a canal which my Lord, the Exalted and Glorious has promised me, and there is an abundance of good in it", ""),
    "hands": ("bukhari", 2072, "Nobody has ever eaten a better meal than that which one has earned by working with one's own hands. The Prophet of Allah, David (ﷺ) used to eat from the earnings of his manual labor", ""),
    "zamzam": ("bukhari", 3364, "Don't be afraid of being neglected, for this is the House of Allah which will be built by this boy and his father, and Allah never neglects His people", ""),
    "khadijah": ("bukhari", 3820, "greet her on behalf of her Lord (i.e. Allah) and on my behalf, and give her the glad tidings of having a Qasab palace in Paradise wherein there will be neither any noise nor any fatigue (trouble)", ""),
    "two": ("bukhari", 3653, "O Abu Bakr! What do you think of two (persons) the third of whom is Allah", "مَا ظَنُّكَ يَا أَبَا بَكْرٍ بِاثْنَيْنِ اللَّهُ ثَالِثُهُمَا"),
    "calls": ("bukhari", 604, "`Umar was the first to suggest that a man should call (the people) for the prayer; so Allah's Messenger (ﷺ) ordered Bilal to get up and pronounce the Adhan for prayers", ""),
    "well": ("bukhari", 2778, "'Whoever will (buy and) dig the well of Ruma will be granted Paradise,' and I (bought and) dug it", ""),
    "flag": ("bukhari", 2975, "tomorrow, a man whom Allah and His Apostle love or who loves Allah and His apostle will take the flag", ""),
    "bilal": ("bukhari", 1149, "whenever I performed ablution during the day or night, I prayed after that ablution as much as was written for me", ""),
    "greet": ("bukhari", 3217, "This is Gabriel and he sends his (greetings) salutations to you", ""),
    "onedate": ("bukhari", 1418, "she found nothing with me except one date which I gave to her and she divided it between her two daughters", ""),
    "fatimah": ("bukhari", 3714, "Fatima is a part of me", "فَاطِمَةُ بَضْعَةٌ مِنِّي"),
    "bed33": ("bukhari", 6318, "When you (both) go to your beds, say 'Allahu Akbar' thirty-three times, and 'Subhan Allah' thirty-three times, 'Al hamdu 'illah' thirty-three times", ""),
    "anas": ("bukhari", 6334, "O Allah! increase his wealth and offspring, and bless (for him) what ever you give him", ""),
    "neighbour": ("bukhari", 6015, "Gabriel kept on recommending me about treating the neighbors in a kind and polite manner, so much so that I thought that he would order (me) to make them (my) heirs", "مَا زَالَ جِبْرِيلُ يُوصِينِي بِالْجَارِ حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ"),
    "makeeasy": ("bukhari", 69, "Facilitate things to people (concerning religious matters), and do not make it hard for them and give them good tidings", "يَسِّرُوا وَلاَ تُعَسِّرُوا، وَبَشِّرُوا وَلاَ تُنَفِّرُوا"),
    "promise": ("bukhari", 33, "The signs of a hypocrite are three: 1. Whenever he speaks, he tells a lie. 2. Whenever he promises, he always breaks it (his promise ). 3. If you trust him, he proves to be dishonest", "آيَةُ الْمُنَافِقِ ثَلاَثٌ إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ"),
    "body": ("muslim", 6586, "The similitude of believers in regard to mutual love, affection, fellow-feeling is that of one body; when any limb of it aches, the whole body aches", ""),
    "wall": ("bukhari", 481, "A faithful believer to a faithful believer is like the bricks of a wall, enforcing each other", "إِنَّ الْمُؤْمِنَ لِلْمُؤْمِنِ كَالْبُنْيَانِ، يَشُدُّ بَعْضُهُ بَعْضًا"),
    "musk": ("bukhari", 2101, "The example of a good companion (who sits with you) in comparison with a bad one, is like that of the musk seller and the blacksmith's bellows", ""),
    "hearts": ("muslim", 6542, "Verily Allah does not look to your bodies nor to your faces but He looks to your hearts", "إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى أَجْسَادِكُمْ وَلاَ إِلَى صُوَرِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ"),
    "wipe": ("tirmidhi", 1987, "Have Taqwa of Allah wherever you are, and follow an evil deed with a good one to wipe it out, and treat the people with good behavior", "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ"),
    "bright": ("muslim", 6690, "Don't consider anything insignificant out of good things even if it is that you meet your brother with a cheerful countenance", "لاَ تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ"),
    "road": ("muslim", 6853, "he who treads the path in search of knowledge, Allah would make that path easy, leading to Paradise for him", ""),
    "aqsa": ("muslim", 411, "I entered the mosque and prayed two rak'ahs in it", ""),
    "fifty": ("bukhari", 349, "These are five prayers and they are all (equal to) fifty (in reward)", ""),
    "sermon": ("bukhari", 1739, "Your blood, your properties, and your honor are sacred to one another", ""),
    "conquest": ("bukhari", 4287, "Truth has come and Falsehood will neither start nor will it reappear", ""),
    "together": ("bukhari", 645, "The prayer in congregation is twenty seven times superior to the prayer offered by a person alone", "صَلاَةُ الْجَمَاعَةِ تَفْضُلُ صَلاَةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً"),
    "sure": ("bukhari", 137, "He should not leave his prayers unless he hears sound or smells something", ""),
    "earth": ("bukhari", 335, "The earth has been made for me (and for my followers) a place for praying and a thing to perform Tayammum", ""),
    "sit": ("bukhari", 444, "If anyone of you enters a mosque, he should pray two rak`at before sitting", "إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَرْكَعْ رَكْعَتَيْنِ قَبْلَ أَنْ يَجْلِسَ"),
    "sickpray": ("bukhari", 1117, "Pray while standing and if you can't, pray while sitting and if you cannot do even that, then pray Lying on your side", "صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ"),
    "forgive": ("muslim", 6592, "no one forgives another except that Allah increases his honor", ""),
    "odd": ("bukhari", 2017, "Search for the Night of Qadr in the odd nights of the last ten days of Ramadan", ""),
    "nightqadr": ("bukhari", 1901, "Whoever established prayers on the night of Qadr out of sincere faith and hoping for a reward from Allah, then all his previous sins will be forgiven", ""),
    "ashura": ("bukhari", 2004, "This is a good day, the day on which Allah rescued Bani Israel from their enemy. So, Moses fasted this day.\" The Prophet (ﷺ) said, \"We have more claim over Moses than you", ""),
    "arafah": ("muslim", 2746, "Arafa may atone for the sins of the preceding and the coming years", ""),
    "tendays": ("bukhari", 969, "No good deeds done on other days are superior to those done on these (first ten days of Dhul Hijja)", ""),
    "after": ("muslim", 1352, "If anyone extols Allah after every prayer thirty-three times, and praises Allah thirty-three times, and declares His Greatness thirty-three times", ""),
    "visit": ("muslim", 6552, "He who visits the sick continues to remain in the fruit garden of Paradise until he returns", ""),
}

# Duas from the hadith: key: (book, number in the file, Arabic, how it is said, what it means)
DUAS = {
    "shahadah": ("abudawud", 499, ["أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ", "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ"], "Ashhadu an la ilaha illallah. Ashhadu anna Muhammadan rasulullah.", "I say and believe that nobody should be worshipped but Allah, and that Muhammad is the Messenger of Allah."),
    "eaten": ("tirmidhi", 3458, ["الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ"], "Alhamdu lillahil-ladhi at`amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.", "All praise is for Allah, who fed me this and gave it to me, with no strength or power from me."),
    "sleep": ("bukhari", 6312, ["بِاسْمِكَ أَمُوتُ وَأَحْيَا"], "Bismika amutu wa ahya.", "In Your name I die and I live."),
    "wake": ("bukhari", 6312, ["الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ"], "Alhamdu lillahil-ladhi ahyana ba`da ma amatana wa ilayhin-nushur.", "All praise is for Allah, who gave us life again after sleep, and who will raise us all up again."),
    "toilet": ("bukhari", 142, ["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ"], "Allahumma inni a`udhu bika minal-khubuthi wal-khaba'ith.", "O Allah, keep me safe from all bad and harmful things."),
    "washed": ("abudawud", 30, ["غُفْرَانَكَ"], "Ghufranak.", "O Allah, I ask You to forgive me."),
    "sneeze": ("bukhari", 6224, ["الْحَمْدُ لِلَّهِ", "يَرْحَمُكَ اللَّهُ", "يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ"], "Alhamdulillah. Yarhamukallah. Yahdikumullahu wa yuslihu balakum.", "All praise is for Allah. May Allah have mercy on you. May Allah guide you and make things good for you."),
    "mosque": ("muslim", 1652, ["اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ"], "Allahummaftah li abwaba rahmatik.", "O Allah, open the doors of Your mercy for me."),
    "leave": ("muslim", 1652, ["اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ"], "Allahumma inni as'aluka min fadlik.", "O Allah, I ask You for Your good gifts."),
    "out": ("tirmidhi", 3426, ["بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ"], "Bismillah, tawakkaltu `alallah, la hawla wa la quwwata illa billah.", "In the name of Allah. I trust in Allah. There is no power or strength except from Allah."),
    "rain": ("bukhari", 1032, ["صَيِّبًا نَافِعًا"], "Sayyiban nafi`a.", "O Allah, let it be rain that does good."),
    "sick": ("bukhari", 5675, ["أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ", "اشْفِ وَأَنْتَ الشَّافِي", "لاَ شِفَاءَ إِلاَّ شِفَاؤُكَ، شِفَاءً لاَ يُغَادِرُ سَقَمًا"], "Adhhibil-ba's, rabban-nas. Ishfi wa antash-shafi. La shifa'a illa shifa'uk, shifa'an la yughadiru saqama.", "Take the illness away, Lord of all people. Make them well. You are the One who heals. Only You can heal, so heal them until no illness is left."),
    "worry": ("bukhari", 6345, ["لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ", "لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَوَاتِ وَالأَرْضِ، رَبُّ الْعَرْشِ الْعَظِيمِ"], "La ilaha illallahul-`Azimul-Halim. La ilaha illallahu rabbus-samawati wal-ard, rabbul-`arshil-`azim.", "There is no god but Allah, the Great, the Gentle. There is no god but Allah, Lord of the skies and the earth, Lord of the great throne."),
    "safe": ("abudawud", 5088, ["بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَىْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ"], "Bismillahil-ladhi la yadurru ma`as-mihi shay'un fil-ardi wa la fis-sama'i wa huwas-Sami`ul-`Alim.", "In the name of Allah. With His name, nothing on earth or in the sky can harm. He hears everything and knows everything."),
    "helpme": ("abudawud", 1522, ["اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ"], "Allahumma a`inni `ala dhikrika wa shukrika wa husni `ibadatik.", "O Allah, help me to remember You, to thank You and to worship You well."),
    "ruku": ("muslim", 1814, ["سُبْحَانَ رَبِّيَ الْعَظِيمِ"], "Subhana Rabbiyal-`Azim.", "Glory to my Lord, the Great."),
    "sujud": ("muslim", 1814, ["سُبْحَانَ رَبِّيَ الأَعْلَى"], "Subhana Rabbiyal-A`la.", "Glory to my Lord, the Most High."),
    "rise": ("muslim", 1814, ["سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ"], "Sami`allahu liman hamidah.", "Allah hears the one who praises Him."),
    "praise": ("bukhari", 795, ["رَبَّنَا وَلَكَ الْحَمْدُ"], "Rabbana wa lakal-hamd.", "Our Lord, all praise is for You."),
    "blessing": ("bukhari", 3370, ["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ"], "Allahumma salli `ala Muhammad, wa `ala ali Muhammad.", "O Allah, send Your blessings on Muhammad and on the family of Muhammad."),
}

books = {}


def hadith(book, number):
    for lang in ("eng", "ara"):
        if (lang, book) not in books:
            books[lang, book] = {str(h["hadithnumber"]): h for h in json.loads((SRC / f"{lang}-{book}.json").read_text())["hadiths"]}
    return books["eng", book][str(number)], books["ara", book][str(number)]["text"]


def bare(arabic):
    """The letters only, so that a text matches however its vowel signs are ordered."""
    return re.sub(r"[^\u0621-\u063a\u0641-\u064a]", "", arabic.replace("ٱ", "ا"))


def copy(arabic, full):
    """The same words as they stand in the source, with its own vowel signs."""
    want, at, letters = bare(arabic), [], []
    for i, ch in enumerate(full):
        if bare(ch):
            at.append(i)
            letters.append(bare(ch))
    k = "".join(letters).find(want)
    if not want or k < 0:
        return ""
    last = at[k + len(want) - 1] + 1
    while last < len(full) and "\u064b" <= full[last] <= "\u0652":
        last += 1
    return re.sub(r"\s+", " ", re.sub(r"[^\u0621-\u0652\u0670\u0671،\s]", "", full[at[k]:last]))


def ref(book, h):
    n = str(h.get("arabicnumber") or h["hadithnumber"]).split(".")[0] if book == "muslim" else str(h["hadithnumber"])
    out = {"ref": f"{NAMES[book]} {n}", "url": f"https://sunnah.com/{book}:{n}"}
    if book in ("bukhari", "muslim"):
        out["grade"] = "Sahih (authentic)"
    else:
        grade = [g["grade"] for g in h["grades"] if g["name"] == "Al-Albani"][0]
        out["grade"] = f"{grade}, graded by al-Albani"
    return out


missing = []


def check(ok, what):
    if not ok:
        missing.append(what)


out = {"verses": {}, "hadith": {}, "duas": {}}
english = {f"{v['chapter']}:{v['verse']}": v["text"] for v in json.loads((SRC / "eng-ummmuhammad.json").read_text())["quran"]}
for key, part in sorted(VERSES.items(), key=lambda x: [int(n) for n in x[0].split(":")]):
    c, n = map(int, key.split(":"))
    surah = json.loads((HERE.parent / f"noor-path/data/s/{c:03d}.json").read_text())
    v = surah["v"][n - 1]
    a, b, text = part or (1, len(v["w"]), english[key])
    check(text in english[key], key)
    start, end = v["a"]
    if part:  # a word can be listed twice when the reader goes back; take the last run from a to b
        starts = [s for s in v["sg"] if s[0] == a]
        ends = [s for s in v["sg"] if s[0] == b]
        check(starts and ends, "the times of " + key)
        end = v["a"][1] if b == len(v["w"]) else ends[0][2]
        start = v["a"][0] if a == 1 else [s for s in starts if s[1] < end][0][1]
    out["verses"][key] = {"ar": " ".join(w["t"] for w in v["w"][a - 1:b]).replace("۞", ""), "en": text, "part": bool(part), "audio": surah["audio"], "from": start, "to": end}
for key, (book, n, text, arabic) in HADITH.items():
    h, full = hadith(book, n)
    check(text in h["text"], key)
    check(not arabic or copy(arabic, full), key + " in Arabic")
    out["hadith"][key] = {**ref(book, h), "ar": copy(arabic, full), "en": text}
for key, (book, n, arabic, said, means) in DUAS.items():
    h, full = hadith(book, n)
    lines = [copy(line, full) for line in arabic]
    check(all(lines), key + " in Arabic")
    out["duas"][key] = {**ref(book, h), "ar": lines, "say": said, "means": means}

if missing:
    sys.exit("Not found in the source: " + ", ".join(missing))
rows = lambda d: "{\n" + ",\n".join(f"  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}" for k, v in d.items()) + "\n}"
(HERE / "sources.js").write_text("/* Made by sources.py from the sources named there. Don't edit by hand. */\nwindow.SOURCES = {\n" + ",\n".join(f"{k}: {rows(v)}" for k, v in out.items()) + "\n};\n")
print(len(out["verses"]), "verses,", len(out["hadith"]), "hadith,", len(out["duas"]), "duas")
