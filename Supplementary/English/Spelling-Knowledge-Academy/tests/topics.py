"""The topics in data/topics, the word ladder and the spelling bee contest.
Run with Python Playwright and a repo-root HTTP server on port 8031."""
from playwright.sync_api import sync_playwright
import shutil
URL="http://127.0.0.1:8031/Supplementary/English/Spelling-Knowledge-Academy/"
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox"])
    page=browser.new_page(viewport={"width":390,"height":844})
    errors=[]; asked=[]
    page.on("pageerror",lambda e:"ViewTransition opt-in" in str(e) or errors.append(str(e)))
    page.on("request",lambda r:asked.append(r.url))
    page.set_default_timeout(4000)
    page.route("https://**",lambda r:r.abort())
    # Sounds are simulated: `device` lists what the device's voice said and in which language.
    page.add_init_script("""window.device=[]
    HTMLMediaElement.prototype.play=function(){setTimeout(()=>this.onended?.(),5);return Promise.resolve()}
    Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],addEventListener(){},cancel(){},pause(){},resume(){},
    speak(u){device.push([u.lang,u.text]);setTimeout(()=>u.onend?.(),5)}}})""")
    state=lambda: page.evaluate("JSON.parse(localStorage['academy-v1']).profiles[0]")
    text=lambda: page.inner_text("main")
    def click(label): page.get_by_role("button",name=label,exact=True).first.click()
    def grade(g,subject="All"):
        page.goto(URL+"#parents"); page.wait_for_selector(".kl-crumb")
        page.get_by_label("Grade",exact=True).select_option(str(g))
        page.get_by_label("Subject").select_option(subject)
    def tile(slug):
        page.goto(URL+"#"+slug); page.wait_for_selector(".kl-crumb")

    # Only the list is fetched at first, not the topics or the words.
    page.goto(URL); page.wait_for_selector(".kl-hero")
    assert any("index.json" in u for u in asked)
    assert not any("data/words/" in u or "/g1-a.txt" in u for u in asked),asked
    print("Opens without fetching topics")

    # Grade 3 begins with a topic that has to be fetched. Read it, pass the check, write and play with its words.
    grade(3,"Science")
    tile("read")
    page.wait_for_selector("article")
    title=page.inner_text("h1")
    assert "How seeds travel"==title,title
    assert any("/g3-a.txt" in u for u in asked)
    click("Read to me"); page.wait_for_function("device.length>0 || !document.querySelector('article .now')")
    while page.get_by_role("button",name="Next part",exact=True).count(): click("Next part")
    click("Finish reading")
    for answer in ["So they are not crowded","It spins in the wind","Hook and loop tape","They forget some acorns","Its thick husk"]:
        click(answer); assert "That’s right" in text(); click("Continue")
    assert state()["topics"]["g3-seeds"]["times"]==1
    tile("write"); page.wait_for_selector("#goal")
    tile("meanings"); page.wait_for_selector(".kl-opts")
    tile("spelling-bee"); click("Cover it and spell"); page.fill("#answer","nope"); click("Check")
    missed=page.evaluate("Object.entries(JSON.parse(localStorage['academy-v1']).profiles[0].bank).find(([,w])=>w.wrong)")
    assert missed[1]["from"]=="g3-seeds",missed
    # Missed words from a topic come back with their meaning, in a page that has not opened the topic yet.
    page.reload(); tile("practise"); page.wait_for_selector("#answer")
    click("Give me a hint"); assert len(page.inner_text(".kl-say"))>10
    print("A topic, from reading to missed words")

    # The reading list is under More, can show one subject, and is still the reading list after a refresh.
    grade(4)
    tile("more"); page.locator(".kl-card",has_text="Choose what to read").click()
    assert "Choose what to read"==page.inner_text("h1"); assert page.locator(".kl-card").count()<9
    page.reload(); page.wait_for_selector(".kl-crumb"); assert "Choose what to read"==page.inner_text("h1"),page.inner_text("h1")
    page.locator(".kl-card",has_text="French").click()
    page.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
    page.locator(".kl-card",has_text="Ma famille").click()
    page.wait_for_selector("article")
    page.evaluate("device.length=0"); asked.clear(); click("Read to me")
    page.wait_for_function("!document.querySelector('article .now')"); page.wait_for_timeout(1500)
    assert any("/voice/french/" in u for u in asked) and not any("/voice/woman/" in u for u in asked),asked
    assert not page.evaluate("device"),"a recorded topic does not use the device's voice"
    print("Subjects and French")

    # The ladder: right answers climb, misses are remembered with their level.
    grade(1); tile("ladder"); page.wait_for_selector("#answer")
    word=lambda who="ladder": state()[who]["entry"][0]
    assert state()["ladder"]["level"]==14,"begun in Grade 4, when More was opened, and kept"
    start=state()["ladder"]["level"]
    for i in range(5):
        assert f" {word()} " not in " "+page.locator("main .kl-say").inner_text().lower().replace("."," ")+" " if page.locator("main .kl-say").count() else True
        page.fill("#answer",word()); page.press("#answer","Enter"); assert "Well done" in text()
        if i<4: click("Next word")
    assert "You climbed to level" in text() and state()["ladder"]["level"]==start+1
    click("Next word"); page.wait_for_selector("#answer")
    click("Unscramble")
    want=word(); tiles=page.locator(".tiles button")
    assert sorted(tiles.all_inner_texts())==sorted(want)
    for c in want: page.locator(".tiles button:enabled",has_text=c).first.click()
    click("Check"); assert "Well done" in text()
    click("Next word"); bad=word(); page.fill("#answer","zzz"); click("Check")
    assert "It is spelled" in text() and state()["bank"][bad]["from"].startswith("level-")
    for _ in range(3): click("Next word"); page.fill("#answer",word()); click("Check")
    assert "That is 10 words today" in text() and 12 in state()["days"][page.evaluate("Object.keys(JSON.parse(localStorage['academy-v1']).profiles[0].days)[0]")]["done"]
    tile("more"); assert "You can spell" in text()
    print("Word ladder")

    tile("contest"); click("Start the contest"); page.wait_for_selector("#answer")
    level=state()["contest"]["level"]
    for ok in [1,1,0,0,0]:
        page.wait_for_selector("#answer"); w=word("contest")
        page.fill("#answer",w if ok else "zzz"); click("Check")
        click("Next word" if page.get_by_role("button",name="Next word",exact=True).count() else "See how you did")
    assert "You spelled 2 words right" in text() and state()["contest"]["best"]==2 and state()["contest"]["level"]==level+2
    print("Contest")

    # A backup with all of this can be brought back.
    grade(3)
    with page.expect_download() as out: click("Download a backup")
    page.once("dialog",lambda d:d.accept())
    with page.expect_navigation(): page.set_input_files("#file",out.value.path())
    page.wait_for_selector(".kl-crumb"); assert state()["contest"]["best"]==2
    print("Backup")

    # With no internet the page says so and can be tried again.
    page.route("**/data/words/*",lambda r:r.abort())
    page.reload(); tile("ladder"); page.wait_for_selector("text=could not open")
    page.unroute("**/data/words/*"); click("Try again"); page.wait_for_selector("#answer")
    assert not errors,errors
    print("No internet")
