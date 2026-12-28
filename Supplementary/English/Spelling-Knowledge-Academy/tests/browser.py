"""Run with Python Playwright and a repo-root HTTP server on port 8031."""
from playwright.sync_api import sync_playwright
import shutil, re
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox"])
    page=browser.new_page()
    errors=[]
    # Blocking the web fonts below makes Chromium skip the fade between pages, which it reports as an error.
    page.on("pageerror",lambda e:"ViewTransition opt-in" in str(e) or errors.append(str(e)))
    page.set_default_timeout(3000)
    page.route("https://**",lambda r:r.abort())
    page.goto("http://127.0.0.1:8031")
    page.locator('.village a[href="#/english"]').click()
    page.locator(".cards a",has_text="Spelling and Knowledge").last.click()
    page.wait_for_selector(".kl-hero")
    print("English route")
    # A real recording plays to its end.
    page.goto("http://127.0.0.1:8031/Supplementary/English/Spelling-Knowledge-Academy/#spelling-bee")
    page.evaluate("""()=>{const play=HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play=function(){window.player=this;return play.call(this)}}""")
    page.get_by_role("button",name="Hear the word",exact=True).click()
    page.wait_for_function("window.player?.ended && player.duration>.3 && player.src.includes('/voice/seed-')")
    print("Recording played")
    # From here sounds are simulated: `spoken` lists the recordings, `device` what the device's voice said.
    page.add_init_script("""window.spoken=[];window.device=[]
    HTMLMediaElement.prototype.play=function(){spoken.push(this.src.split('/').pop())
    setTimeout(()=>window.broken?this.onerror?.():this.onended?.(),5);return Promise.resolve()}
    Object.defineProperty(window,'speechSynthesis',{value:{
    getVoices:()=>[],addEventListener(){},cancel(){},pause(){},resume(){},
    speak(u){device.push(u.text);setTimeout(()=>u.onend(),5)}}})""")
    page.reload()
    clip=lambda text,slow=False: page.evaluate("async([t,s])=>(await import('/Supplementary/English/Spelling-Knowledge-Academy/voice.mjs')).clip(t,s)",[text,slow])
    def click(label):
        page.get_by_role("button",name=label,exact=True).first.click()
    slugs=["read","write","spelling-bee","meanings","scramble","check","practise","starter","progress","parents","library","add","ladder","contest"]
    def tile(n):
        page.goto("http://127.0.0.1:8031/Supplementary/English/Spelling-Knowledge-Academy/index.html#"+slugs[n])
        page.wait_for_selector(".kl-crumb")
    def state():
        return page.evaluate("JSON.parse(localStorage['academy-v1']).profiles[0]")
    def home():
        click("‹ Today’s plan")
    for width in [375,768,1280]:
        page.set_viewport_size({"width":width,"height":900})
        for i in range(len(slugs)):
            tile(i)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(i,width)
            home()
    print("Every view at three widths")
    tile(0)
    click("Read to me")
    page.wait_for_timeout(1700)
    assert state()['topics']['seed']['seconds']>=1
    click("Next part")
    page.reload()
    tile(0)
    assert 'Part 2' in page.inner_text('main')
    for _ in range(6): click("Next part")
    click("Finish reading")
    assert not state()['topics']['seed']['passed']
    for ans in ['To see the root','A root','The seed needs air','Inside the seed','A trunk']:
        click(ans)
        click("Continue")
    assert state()['topics']['seed']['passed']
    print("Reading recovery and assessment")
    home()
    tile(1)
    # First the idea and its words, then the same paragraph from dictation.
    assert "A seed needs water to start to grow." in page.inner_text("main") and "A little wet" in page.inner_text("main")
    click("I am ready to write")
    page.wait_for_timeout(100)
    assert page.evaluate("spoken.at(-1)")==clip("Why use wet paper?")
    click("Start writing")
    click("Next word")
    click("Back a word")
    click("Hear the word")
    assert page.evaluate('spoken.slice(-2)')==[clip('why')]*2
    assert 'Start with a capital letter' in page.inner_text("main")
    click("Say it slowly")
    assert page.evaluate('spoken.at(-1)')==clip('why',True)
    for _ in range(4):
        assert 'paper' not in page.inner_text("main")
        assert ('Question mark after it' in page.inner_text("main"))==(_==3)
        click("Next word")
    page.wait_for_timeout(100)
    # The mark is shown with the last word and never said.
    assert page.evaluate('spoken.slice(-2)')==[clip('paper'),clip('Why use wet paper?')]
    assert not page.evaluate("spoken.some(x=>/full-stop|capital/.test(x))")
    assert page.evaluate('device.length')==0
    # Every sitting is 90 to 100 words, and it is checked when all of it is written.
    assert page.get_by_role("button",name="Done, all of it is written").count()==0
    # Each sentence is shown on handwriting lines and checked. A word tapped here is a word to practise.
    assert "Why use wet paper?" in page.inner_text(".ruled")
    page.locator(".marks button",has_text="wet").click()
    while page.get_by_role("button",name="Next sentence",exact=True).count():
        click("Next sentence"); page.wait_for_timeout(30); click("Start writing")
        while page.get_by_role("button",name="Next word",exact=True).count(): click("Next word")
        page.wait_for_timeout(100)
    click("Done, all of it is written")
    assert "Your best handwriting" in page.inner_text("main")
    click("I wrote it neatly")
    while page.locator(".kl-opt").count():
        page.locator(".kl-opt").first.click()
        click("Continue")
    click("Check my writing")
    assert 90<=page.locator(".marks button").count()<=100
    assert page.locator(".marks .wrong").count()==1
    click("Save")
    assert state()['bank']['wet']['wrong']==1 and state()['bank']['bean']['right']>=1
    print("Dictation sequence and manual review")
    tile(2)
    # It was in the paragraph just written, so it is tested at once.
    assert page.locator(".word").count()==0
    page.fill("#answer","wrong")
    click("Check")
    assert state()['bank']['seed']['wrong']==1
    click("Next word")
    page.fill("#answer","root")
    click("Check")
    assert state()['bank']['root']['right']>=2
    click("Next word")
    # A word that is new is learned before it is tested.
    assert page.locator(".word").inner_text()=="stem"
    click("Cover it and spell")
    assert page.locator(".word").count()==0
    home()
    tile(9)
    page.get_by_label('Subject').select_option("Mathematics")
    assert 'bridge' in page.inner_text('main')
    page.get_by_label('Grade',exact=True).select_option("8")
    assert 'No passages' in page.inner_text('main')
    page.get_by_label('Grade',exact=True).select_option("2")
    assert 'puddle' in page.inner_text('main')
    with page.expect_download() as out: click("Download a backup")
    page.once("dialog",lambda dialog:dialog.accept("Sam"))
    click("Add a child")
    assert page.evaluate("JSON.parse(localStorage['academy-v1']).profiles[1].bank")=={}
    page.once("dialog",lambda dialog:dialog.accept())
    with page.expect_navigation(): page.set_input_files("#file",out.value.path())
    page.wait_for_selector(".kl-crumb")
    assert state()['topics']['seed']['passed'] and page.evaluate("JSON.parse(localStorage['academy-v1']).profiles.length")==1
    assert not errors,errors
    print("Spelling, subject, grade, profiles and restore")
    tile(3)
    click("A pattern that happens again and again")
    assert 'That’s right' in page.inner_text('main') or 'Well done' in page.inner_text('main')
    home()
    tile(4)
    page.fill("#answer","cycle")
    click("Check")
    assert 'Well done' in page.inner_text('main')
    home()
    tile(7)
    for answer in ['A bean grows.','seed','A little wet','Water','grow','Water vapour']:
        click(answer)
    assert state()['suggestion']==2
    home()
    tile(9)
    page.get_by_label("Grade",exact=True).select_option("1")
    assert 'bridge' in page.inner_text('main')
    home()
    tile(1)
    click("I am ready to write")
    # The way on never waits for a sound.
    assert page.locator("#advance").is_enabled()
    # A recording that can't load falls back to the device's voice, and says so if that fails too.
    page.evaluate("()=>{window.broken=true;window.speakOk=speechSynthesis.speak;speechSynthesis.speak=u=>u.onerror()}")
    page.locator('main button',has_text=re.compile('Play the sentence|Hear it again')).first.click()
    page.wait_for_function("document.querySelector('aside').textContent.includes('Could not play')")
    # The way on never waits for a sound.
    assert page.locator("#advance").is_enabled()
    page.evaluate("()=>{speechSynthesis.speak=speakOk}")
    page.locator('main button',has_text=re.compile('Play the sentence|Hear it again')).first.click()
    page.wait_for_function("!document.querySelector('#advance').disabled")
    page.wait_for_function("device.length")
    assert page.evaluate("device")[-1]=="Sam puts a row of red blocks across the mat."
    assert not errors,errors
    print("Vocabulary, scramble, starter check, sequencing and audio errors")
    for path in ['Islam/noor-path/','Supplementary/Mathemathics/Compare%20Bars.html']:
        page.goto("http://127.0.0.1:8031/"+path)
        page.wait_for_timeout(500)
        assert len(page.inner_text('body'))>50
    assert not errors,errors
    print("Existing apps rendered")
