"""Builds the word ladder: every plain word of a large Canadian word list, easiest and most useful first.

Each file holds 1,000 words (ten levels of 100), one to a line: word, meaning, example, separated by tabs.
Sources: SCOWL's Canadian list, size "huge" (Debian package wcanadian-huge), WordNet 3.1 for meanings
(npm package wordnet-db) and wordfreq for how common a word is. Their licences are in LICENCES.txt.
  pip install wordfreq better-profanity
  python make.py canadian-english-huge FOLDER_OF_WORDNET_FILES FOLDER_OF_SMALL_LISTS   (npm package wordlist-english)
"""
import collections, json, pathlib, re, sys
from better_profanity import profanity
from wordfreq import zipf_frequency

here = pathlib.Path(__file__).parent
listed = {w.strip() for w in open(sys.argv[1], encoding="utf8")}
wordnet = pathlib.Path(sys.argv[2])
# Everyday words only (SCOWL sizes 10 to 50): used to tell a short word from an abbreviation.
everyday = {w for f in pathlib.Path(sys.argv[3]).glob("english*-words-*.json") if int(f.stem[-2:]) <= 50 for w in json.load(open(f))}
core = {w for n in (10, 20) for w in json.load(open(pathlib.Path(sys.argv[3]) / f"english-words-{n}.json"))}
irregular = {}
for f in wordnet.glob("*.exc"):  # children -> child, bought -> buy
    for line in open(f):
        irregular.setdefault(line.split()[0], line.split()[1])
everyday |= {w for f in pathlib.Path(sys.argv[3]).glob("canadian-words-*.json") if int(f.stem[-2:]) <= 50 for w in json.load(open(f))}
LEAVE_OUT = set("""butt butts thong thongs gun guns ion bin cons din sect opt stripper strippers bra bras panties lingerie killer killers
kill killed kills killing bomb bombs assault grenade corpse corpses noose bullet bullets rifle rifles pistol pistols shotgun shotguns
playboy pimp pimps escort escorts virgin virgins virginity casino casinos gambling poker betting weed bong stoned hash crack junkie
idiot idiots stupid dumb moron morons imbecile retard retarded cripple crippled spastic savage savages gypsy gypsies oriental massacre
massacred bloody assassin assassinate hanged strangle strangled stab stabbed stabbing slit pee peeing groin crotch loin loins stoner
aryan arab arabs jew jews jewess gipsy eskimo eskimos redskin redskins papoose heathen heathens infidel infidels devil devils demon
demons yang trio mac con bash con dame babe babes hack mob suck sucks sucking sucker addict addicts addicted addicting char chars cs prog url sexes hang hangs hanging tho yea german yeah guy guys texas arse hooters""".split())

# ---- meanings: the most common sense of each word, in short ----
glosses = {}
for part in ("noun", "verb", "adj", "adv"):
    for line in open(wordnet / f"data.{part}", encoding="utf8"):
        if line.startswith("  "):
            continue
        head, _, gloss = line.partition(" | ")
        glosses[part, head[:8]] = gloss.strip()
senses = collections.defaultdict(list)
for part in ("noun", "verb", "adj", "adv"):
    for line in open(wordnet / f"index.{part}", encoding="utf8"):
        if line.startswith("  "):
            continue
        bits = line.split()
        offsets = [b for b in bits[4:] if re.fullmatch(r"\d{8}", b)]
        used = int(bits[bits.index(offsets[0]) - 1]) if offsets else 0
        senses[bits[0]].append((part, offsets))
counts = collections.Counter()
for line in open(wordnet / "index.sense", encoding="utf8"):
    key, offset, number, count = line.split()
    part = {"1": "noun", "2": "verb", "3": "adj", "4": "adv", "5": "adj"}[key.split("%")[1][0]]
    counts[key.split("%")[0], part, offset] += int(count)

RUDE = re.compile(
    r"\b(sex\w*|genital\w*|penis\w*|vagina\w*|vulva\w*|erotic\w*|orgasm\w*|prostitut\w*|brothel|intercourse|copulat\w*|masturbat\w*|"
    r"obscen\w*|vulgar|offensive|slur|disparaging|derogatory|ethnic slang|naked|nude|semen|sperm\w*|testic\w*|scrot\w*|anus|anal|rectum|"
    r"lesbian|homosexual\w*|incest\w*|rape|rapist|molest\w*|pornograph\w*|breasts?|nipple|buttocks|feces|excrement|urin\w*|fart|"
    r"heroin|cocaine|marijuana|cannabis|narcotic\w*|hallucinogen\w*|opium|suicide|murder\w*|tortur\w*|slaughter|lust\w*|seduc\w*|"
    r"adulter\w*|concubine|alcoholic|beers?|wines?|liquor|whisk(?:e)?y|brandy|contracepti\w*|condom|aborti\w*|menstru\w*|puberty|castrat\w*|defecat\w*|drunk\w*)\b", re.I)
ROOTS = re.compile(
    r"fuck|^shit|[^i]shit|cunt|nigg|fagg|whor|^slut|bitch|bastard|^wank|^piss|^cock(s|head|suck|y$)|^dick(s|head)|pussy|^tits|^titt|"
    r"^arse(s|hole)?$|^ass(es|hole)?$|penis|vagin|vulv|clitor|scrot|testic|phall|orgasm|porn|erotic|sodom|incest|^rapist|"
    r"^rap(e|ed|es|ing)$|masturb|fornic|copulat|^coit|ejacul|^sperm|^semen|prostitut|brothel|harlot|strumpet|concubin|^sex|sex(ual|es|ed|is[mt]|ing)|^(anti|super|uni)sex$|lesbi|"
    r"homosex|pederast|paedoph|pedoph|necroph|bestial|pubic|genital|^anus|rectal|buttock|nipple|negro|^darky|^darkie|^coon(s)?$|"
    r"^spic(s)?$|^kike|chink(s|y)?$|gook|wetback|honky|^dago|^wop(s)?$|squaw|mulatt|paki|golliwog|^heroin(s)?$|cocain|marijuan|"
    r"cannabi|^cum(s|med|ming)?$|hashish|suicid|murder|tortur|genocid|lynch|behead|disembowel|mutilat|castrat|abort|condom|bdsm|"
    r"fetish|^turd|^crap|^fart|poop|faec|feces|urinat|defecat|damn|^hell$|goddam|bugger|bollock|boob|bosom|bimbo|hooker|striptea|"
    r"nud(e|ist|ism|ity)|^orgy|orgies|orgiast|nazi|jihad|terroris|satan|^lust|seduc|adulter|slaver|drunk|alcohol|whisk(e)?y|vodka|"
    r"^booze|^beer|^wine(s|ry|ries)?$|liquor|brandy|^cigar|tobacc|nicotin|bisex|unsex|dipshit|bullshit")
profanity.load_censor_words()
profane = {str(w).lower() for w in profanity.CENSOR_WORDSET} 


CANADIAN = [(r"\b(col|fav|hon|lab|vap|flav|harb|neighb|behavi|arm|hum|rum|val|vig|od|sav|parl|splend)or(s|ed|ing|ful|less|able|ably|ite|hood|y)?\b", r"\1our\2"),
            (r"\b(cent|met|theat|fib|lit|kilomet|millimet|centimet|sab|spect|meag|somb)er(s|ed)?\b", r"\1re\2"), (r"\bgray", "grey")]


# colour -> color, to look up the meaning.
AMERICAN = {}
for w in list(senses):
    for us, ca in CANADIAN:
        if re.sub(us, ca, w) != w:
            AMERICAN[re.sub(us, ca, w)] = w

# Also names, but well worth learning as words.
KEEP = set("""turkey china march may rose polish lily daisy violet ivy holly robin jade ruby pearl amber olive ginger iris jasmine poppy bill mark
jack art grace hope faith joy dawn eve summer autumn star sky lane dale glen cliff heath brook forest woods stone rock frank grant wade chase
hunter mason cooper carpenter taylor baker cook butler parker porter potter shepherd archer fisher miller weaver barber smith king prince duke
bishop pope mercury mars earth venus java jersey guinea cologne sandwich hamburger champagne cheddar canary jordan lance miles rob sue pat drew
penny buck chuck nick rusty sandy misty stormy crystal melody harmony carol bell belle bush reed rice pike perch crow swan finch wolf fox lamb
hart buffalo cork reading bath derby lent mercy patience victor will trinity virtue august rowan hazel heather laurel myrtle clay wren""".split())


def meaning(word, core=False):
    """(meaning, example, rude) from the sense people use most that gives a fair clue.
    A core word such as "bottle" stays even if one of its senses is unsuitable, and that sense is skipped."""
    listing = word if word in senses else AMERICAN.get(word, word)
    found = []
    for part, offsets in senses.get(listing, []):
        found += [(-counts[listing, part, o], rank, glosses[part, o]) for rank, o in enumerate(offsets)
                  if not RUDE.search(glosses[part, o])]
        if not core and any(RUDE.search(glosses[part, o]) for o in offsets[:3]):
            return "", "", True
    for _, _, text in sorted(found):
        first = re.sub(r"\([^)]*\)", "", text.split('"')[0].strip(" ;"))
        first = re.sub(r"\s+", " ", first.split(";")[0]).strip(" ,.:")
        said = re.findall(r'"([^"]+)"', text)
        for us, ca in CANADIAN:
            first, said = re.sub(us, ca, first), [re.sub(us, ca, x) for x in said]
        said = [x for x in said if len(x) < 100 and re.search(rf"\b{word}\b", x, re.I)]
        # A meaning that gives the word away is no use as a clue.
        if re.search(rf"\b{re.escape(word[: max(4, len(word) - 2)])}", first, re.I) or len(first) > 130:
            first = ""
        if first or said:
            return first, said[0] if said else "", False
    return "", "", False


def stem(word):
    """The dictionary form of a plural or a verb ending, and how it was made."""
    tries = [irregular[word]] if word in irregular else []
    if word.endswith("ies"): tries.append(word[:-3] + "y")
    if word.endswith("es"): tries.append(word[:-2])
    if word.endswith("s") and not word.endswith("ss"): tries.append(word[:-1])
    if word.endswith("ied"): tries.append(word[:-3] + "y")
    for end in ("ed", "ing", "er", "est"):
        if word.endswith(end):
            root = word[: -len(end)]
            tries += [root + "e", root] + ([root[:-1]] if len(root) > 2 and root[-1] == root[-2] else [])
    for t in tries:
        if len(t) > 2 and t in senses and t in listed:
            return t
    return ""


# Small words that a dictionary explains badly, and words that sound alike.
SAY = dict(line.split("\t") for line in open(here / "small-words.txt", encoding="utf8").read().strip().split("\n"))
rows = []
for word in listed:
    if not re.fullmatch("[a-z]{2,20}", word) and word not in ("a", "i"):
        continue
    if word in ("a", "i") or ROOTS.search(word) or word in profane:
        continue
    if any(re.sub(us, ca, word) != word and re.sub(us, ca, word) in listed for us, ca in CANADIAN):
        continue  # the American spelling of a word that is here in Canadian
    common = zipf_frequency(word, "en")
    if len(word) == 2 and (word not in SAY):
        continue  # mostly abbreviations
    means, example, rude = meaning(word, word in core)
    if rude:
        continue
    if word in SAY:
        means, example = "", SAY[word]
    elif not means and not example:
        root = stem(word)
        if root:
            m, _, rude = meaning(root, word in core)
            if rude or ROOTS.search(root):
                continue
            # The clue must not spell the answer, so it doesn't name the root.
            means = (f"{m} (in another form)") if m else ""
    if word in LEAVE_OUT or (len(word) < 5 and common >= 2.5 and word not in everyday):
        continue
    if word.capitalize() in listed and word not in SAY and word not in KEEP and max((counts[word, p, o] for p, os in senses.get(word, []) for o in os), default=0) < 8 and word not in core:
        continue  # mostly met as a name
    if len(word) == 3 and not means and not example and word not in core:
        continue
    if common >= 3 and not means and not example and word not in core:
        continue  # a common word with no clue is usually a name or a short form
    hard = (8 - common) + 0.22 * max(0, len(word) - 4) + (0 if means or example else 1.5)
    if re.search(r"(gh|kn|wr|ph|mn$|mb$|psy|rh|eau|eigh|ough|sci|xc|cqu|ieu)", word): hard += 0.5
    rows.append((round(hard, 3), word, means, example))
rows.sort()
rows = rows[: len(rows) // 100 * 100]
for old in here.glob("[0-9]*.txt"):
    old.unlink()
for i in range(0, len(rows), 1000):
    (here / f"{i // 1000}.txt").write_text("\n".join("\t".join(r[1:]) for r in rows[i : i + 1000]) + "\n", encoding="utf8")
print(len(rows), "words,", len(rows) // 100, "levels,", sum(bool(r[2] or r[3]) for r in rows), "with a clue")
