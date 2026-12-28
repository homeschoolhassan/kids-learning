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
    slugs=["read","write","spelling-bee","meanings","scramble","check","practise","starter","progress","parents","library","add","ladder","contest","written","more"]
    def tile(n):
        page.goto("http://127.0.0.1:8031/Supplementary/English/Spelling-Knowledge-Academy/index.html#"+slugs[n])
        page.wait_for_selector(".kl-crumb")
    def state():
        return page.evaluate("JSON.parse(localStorage['academy-v1']).profiles[0]")
    def home():
        page.locator(".kl-crumb button").first.click()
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
    # The dictation has its own checks in dictation.cjs. Here it is only written, with one word to fix.
    words=0
    for _ in range(400):
        if page.get_by_role("button",name="Finish",exact=True).count(): break
        for b in ["Next sentence","Check my sentence","Next word","Start writing"]:
            if page.get_by_role("button",name=b,exact=True).count(): click(b); break
        if words==0 and page.locator(".paper").count():
            words=1; page.locator(".paper button",has_text="wet").click()
    click("Finish"); click("Show me the word"); click("Yes, it is")
    assert "Well done" in page.inner_text("main")
    assert state()['bank']['wet']['wrong']==1 and state()['bank']['bean']['right']>=1
    print("Dictation")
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
    assert not errors,errors
    print("Vocabulary, scramble, starter check, and sequencing")
    for path in ['Islam/noor-path/','Supplementary/Mathemathics/Compare%20Bars.html']:
        page.goto("http://127.0.0.1:8031/"+path)
        page.wait_for_timeout(500)
        assert len(page.inner_text('body'))>50
    assert not errors,errors
    print("Existing apps rendered")
