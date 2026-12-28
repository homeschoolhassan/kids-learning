"""A parent's own passage, new and repeated reading, and punctuation settings.
Run like browser.py: Python Playwright and a repo-root HTTP server on port 8031.
Give a folder to save screenshots there."""
from playwright.sync_api import sync_playwright
import re, shutil, sys
SHOTS=sys.argv[1] if len(sys.argv)>1 else ""
BASE="http://127.0.0.1:8031/Supplementary/English/Spelling-Knowledge-Academy/index.html"
TEXT="""Zara & the <b>kite</b>. The wind was strong at the beach. Zara held the string with both hands. "Will it fly?" asked her brother.
Up went the kite, over the water, past the boats, and higher than the tall lighthouse on the rocks. Zara laughed because it danced in the wind."""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox"])
    page=browser.new_page(viewport={"width":390,"height":844} if "phone" in SHOTS else {"width":1100,"height":850})
    errors=[]
    page.on("pageerror",lambda e:"ViewTransition opt-in" in str(e) or errors.append(str(e)))
    page.set_default_timeout(8000)
    page.route("https://**",lambda r:r.abort())
    page.add_init_script("""window.spoken=[];window.device=[]
    HTMLMediaElement.prototype.play=function(){spoken.push(this.src.split('/').pop())
    setTimeout(()=>this.onended(),5);return Promise.resolve()}
    Object.defineProperty(window,'speechSynthesis',{value:{
    getVoices:()=>[],addEventListener(){},cancel(){},pause(){},resume(){},
    speak(u){device.push(u.text);setTimeout(()=>u.onend(),5)}}})""")
    click=lambda label:page.get_by_role("button",name=label,exact=True).first.click()
    def go(slug=""):
        page.goto("about:blank"); page.goto(BASE+("#"+slug if slug else ""))
        page.wait_for_selector(".kl-crumb" if slug else ".kl-hero")
    db=lambda:page.evaluate("JSON.parse(localStorage['academy-v1'])")
    state=lambda:db()["profiles"][0]
    def shot(name):
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),name
        if SHOTS: page.screenshot(path=f"{SHOTS}/{name}.png",full_page=True)
    def answer(right=True):
        """Answers the check from the lesson data and returns the questions it asked."""
        asked=[]
        while page.locator(".ask").count():
            q=page.locator(".ask").inner_text(); asked.append(q)
            a=page.evaluate("""async q=>{const o='/Supplementary/English/Spelling-Knowledge-Academy/'
              const all=[...(await import(o+'data/lessons.mjs')).default,...(JSON.parse(localStorage['academy-v1']).own).map((await import(o+'own.mjs')).makeLesson)]
              return all.flatMap(l=>l.questions).find(x=>x[0].replace(/\\s+/g,' ')===q.replace(/\\s+/g,' ')).slice(1,3)}""",q)
            page.locator(".kl-opt").get_by_text(a[0 if right else 1],exact=True).click(); click("Continue")
        return asked
    def read():
        while page.get_by_role("button",name="Next part",exact=True).count(): click("Next part")
        click("Finish reading")
    # First passage, and then a new one because reading time is left.
    go(); shot("home")
    go("read"); assert "New" in page.locator(".tag").inner_text(); shot("read")
    read(); first=answer(); assert len(first)==5
    assert "The next passage is new" in page.inner_text("main"); shot("passed")
    assert 0 not in state()["days"][list(state()["days"])[0]]["done"]
    click("Read the next one"); assert "How long is our bridge?" in page.inner_text("h1")
    page.reload(); assert "How long is our bridge?" in page.inner_text("h1")
    # Reading fills the day's minutes: Read is ticked and the topic to write about stays the first one.
    page.evaluate("()=>{const d=JSON.parse(localStorage['academy-v1']);Object.values(d.profiles[0].days)[0].time[0]=900;localStorage['academy-v1']=JSON.stringify(d)}")
    go(); assert "1 passage read today" in page.inner_text("main"); assert "A garden in a cup" in page.inner_text(".kl-hero")
    # The same passage on a later day is marked, and asks other questions.
    page.evaluate("()=>{const d=JSON.parse(localStorage['academy-v1']),p=d.profiles[0];p.topics.seed.completedOn='2020-01-01';p.results.forEach(r=>r.day='2020-01-01');p.days={};localStorage['academy-v1']=JSON.stringify(d)}")
    go(); assert "How long is our bridge?" in page.inner_text(".kl-hero")
    go("library"); shot("library"); main=page.inner_text("main"); assert " done" in main
    done=page.locator(".kl-card",has_not_text="0 of").first; done.click(); page.get_by_role("button",name=re.compile("^Done")).click()
    assert "read once" in page.inner_text("main") and "right" in page.inner_text("main"); shot("library-done")
    page.get_by_role("button",name=re.compile("A garden in a cup")).click()
    assert "read this once" in page.locator(".tag").inner_text()
    read(); second=answer(); assert not set(first)&set(second)
    assert "not the same questions" in page.inner_text("main")
    go("progress"); assert "read twice" in page.inner_text(".log") and "first time" in page.inner_text(".log"); shot("progress")
    print("New and repeated reading")
    # A parent's own passage, with markup and quotes in it.
    go("add"); shot("add")
    click("Next: choose the spelling words"); assert "Type or paste" in page.inner_text("aside")
    page.fill("#own-text",TEXT); click("Next: choose the spelling words"); shot("words")
    assert "lighthouse" in page.inner_text(".mean") and page.locator("main b").count()==0
    n=page.locator(".mean input").count()
    page.locator(".pick").get_by_text("with",exact=True).first.click(); assert page.locator(".mean input").count()==n+1
    page.locator(".pick").get_by_text("with",exact=True).first.click(); assert page.locator(".mean input").count()==n
    page.get_by_label("lighthouse").fill("A tower with a light")
    click("Save and read it today")
    own=db()["own"][0]; assert own["title"]=="Zara & the <b>kite</b>",own["title"]
    assert own["title"] in page.inner_text(".kl-hero"); shot("own-home")
    go("read"); click("Read to me"); page.wait_for_function("device.length>=3")
    assert page.evaluate("spoken.length")==0 and page.locator("article b").count()==0; shot("own-read")
    read(); answer(); assert "You passed" in page.inner_text("main")
    go("spelling-bee"); shot("own-learn"); word=page.inner_text(".word"); click("Cover it and spell"); shot("own-spell")
    page.fill("#answer",word); click("Check"); assert "Well done" in page.inner_text("main")
    for s in ["scramble","meanings"]: go(s); shot("own-"+s)
    # Writing: marks are shown, never said.
    go("write"); shot("own-write")
    def write(until):
        if page.get_by_role("button",name="I am ready to write",exact=True).count(): click("I am ready to write")
        click("Start writing"); seen=[]
        for _ in range(40):
            seen.append(page.inner_text(".mark-row") if page.locator(".mark-row").count() else "")
            if until in seen[-1]: return seen
            click("Next word")
    write("Full stop after it"); shot("own-mark")
    assert not [x for x in page.evaluate("device") if "stop" in x.lower() or "capital" in x.lower()]
    go("parents"); page.get_by_label("Capitals and marks").select_option("say"); shot("parents")
    go("write"); click("Hear the word"); page.wait_for_function("device.includes('Full stop')")
    go("parents"); page.get_by_label("Capitals and marks").select_option("hide")
    go("write"); assert page.locator(".mark-row").count()==0 and "Does it need" in page.inner_text("main")
    # The spelling words, then sentences.
    page.evaluate("()=>{const d=JSON.parse(localStorage['academy-v1']);Object.values(d.profiles[0].topics).forEach(t=>delete t.dict);localStorage['academy-v1']=JSON.stringify(d)}")
    go("write"); click("Spelling words first"); shot("own-just-words"); click("I am ready to write")
    while page.get_by_role("button",name="Next word",exact=True).count(): click("Next word")
    click("Now the sentences")
    while True:
        page.get_by_role("button",name="Start writing",exact=True).and_(page.locator(":enabled")).wait_for(); click("Start writing")
        while page.get_by_role("button",name="Next word",exact=True).count(): click("Next word")
        page.wait_for_function("[...document.querySelectorAll('button')].some(b=>/^(Next sentence|Done, all of it is written)$/.test(b.textContent.trim()))")
        if not page.get_by_role("button",name="Next sentence",exact=True).count(): break
        click("Next sentence")
    click("Done, all of it is written"); click("I wrote it neatly")
    while page.locator(".kl-opt").count(): page.locator(".kl-opt").first.click(); click("Continue")
    if page.get_by_role("button",name="Check my writing").count(): click("Check my writing")
    click("All of it is right"); assert "100% right" in page.inner_text("main"); shot("own-check"); click("Save")
    # The backup carries it to another browser, and a bad one is refused.
    go("parents")
    with page.expect_download() as out: click("Download a backup")
    page.evaluate("localStorage.clear()"); go("parents")
    page.once("dialog",lambda x:x.accept())
    with page.expect_navigation(): page.set_input_files("#file",out.value.path())
    page.wait_for_selector(".kl-crumb"); assert db()["own"]==[own]
    page.set_input_files("#file",{"name":"x.json","mimeType":"application/json","buffer":open(out.value.path(),"rb").read().replace(b'["lighthouse"',b'["<img src=x>"')})
    page.wait_for_function("document.querySelector('aside').textContent.includes('Could not load')")
    # Change it, then delete it.
    go("add"); shot("your-passages"); click("Change"); page.fill("#own-text","A crab ran home."); click("Next: choose the spelling words"); click("Save and read it today")
    assert db()["own"][0]["text"]=="A crab ran home." and db()["own"][0]["id"]==own["id"]
    go("read"); assert "You have read this once" in page.inner_text("main"); read()
    assert "You finished it" in page.inner_text("main") or page.locator(".ask").count()
    go("add"); page.once("dialog",lambda x:x.accept()); click("Delete"); assert db()["own"]==[]
    go(); go("progress"); assert "A passage you deleted" in page.inner_text("main")
    assert not errors,errors
    print("A parent's own passage, spelling, writing, marks and backup")
