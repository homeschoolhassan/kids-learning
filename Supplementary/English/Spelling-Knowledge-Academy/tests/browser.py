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
    page.wait_for_selector(".tile")
    print("English route, native voice count",page.evaluate("speechSynthesis.getVoices().length"))
    page.add_init_script("""window.spoken=[]
    Object.defineProperty(window,'speechSynthesis',{value:{
    getVoices:()=>[],addEventListener(){},cancel(){},pause(){},resume(){},
    speak(u){spoken.push(u.text);setTimeout(()=>u.onend(),5)}}})""")
    page.reload()
    def click(label):
        page.get_by_role("button",name=label,exact=True).first.click()
    def tile(n):
        page.locator(".tile").nth(n).click()
    def state():
        return page.evaluate("JSON.parse(localStorage['academy-v1']).profiles[0]")
    def home():
        click("‹ Home")
    for width in [375,768,1280]:
        page.set_viewport_size({"width":width,"height":900})
        for i in range(10):
            tile(i)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(i,width)
            home()
    print("All ten views at three widths")
    tile(0)
    click("▶ Read aloud")
    page.wait_for_timeout(1700)
    assert state()['topics']['seed']['seconds']>=1
    click("Next paragraph →")
    page.reload()
    tile(0)
    assert 'Section 2' in page.inner_text('main')
    for _ in range(6): click("Next paragraph →")
    click("Finish reading →")
    assert not state()['topics']['seed']['passed']
    for ans in ['To see the root','A root','The seed needs air','Inside the seed','A trunk']:
        click(ans)
        click("Continue")
    assert state()['topics']['seed']['passed']
    print("Reading recovery and assessment")
    home()
    tile(1)
    click('Start dictation')
    page.wait_for_timeout(100)
    assert page.evaluate("spoken.at(-1)")=="A bean is a seed."
    click("First word")
    click("Next word")
    click("Previous word")
    click("Repeat word")
    assert page.evaluate('spoken.slice(-2)')==['Capital A, A']*2
    for _ in range(6):
        assert 'bean' not in page.inner_text("main")
        click("Next word")
    page.wait_for_timeout(100)
    assert page.evaluate('spoken.slice(-2)')==['Full stop','A bean is a seed.']
    click("Finish session")
    click("bean · Skipped")
    click("bean · Correct")
    click("Save review")
    assert state()['bank']['bean']['wrong']==1
    print("Dictation sequence and manual review")
    home()
    tile(2)
    page.fill("#answer","wrong")
    click("Check")
    assert state()['bank']['seed']['wrong']==1
    click("Next →")
    page.fill("#answer","root")
    click("Check")
    assert state()['bank']['root']['right']==1
    home()
    tile(9)
    page.get_by_label('Subject').select_option("Mathematics")
    assert 'bridge' in page.inner_text('main')
    page.get_by_label('Practice grade').select_option("8")
    assert 'No lessons' in page.inner_text('main')
    page.get_by_label('Practice grade').select_option("2")
    assert 'puddle' in page.inner_text('main')
    with page.expect_download() as out: click("Export all profiles")
    page.once("dialog",lambda dialog:dialog.accept("Sam"))
    click("Add child")
    assert page.evaluate("JSON.parse(localStorage['academy-v1']).profiles[1].bank")=={}
    page.once("dialog",lambda dialog:dialog.accept())
    page.set_input_files("#file",out.value.path())
    page.wait_for_selector(".tile")
    assert state()['topics']['seed']['passed'] and 'Explorer' in page.inner_text('header')
    assert not errors,errors
    print("Spelling, subject, grade, profiles and restore")
    tile(3)
    click("A pattern that happens again and again")
    assert 'Well done' in page.inner_text('main')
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
    page.get_by_label("Practice grade").select_option("1")
    assert 'bridge' in page.inner_text('main')
    home()
    tile(1)
    assert page.locator("#advance").is_disabled()
    page.evaluate("()=>{speechSynthesis.speak=u=>u.onerror()}")
    click('Start dictation')
    assert 'Could not play audio' in page.inner_text("aside")
    assert page.locator("#advance").is_disabled()
    assert not errors,errors
    print("Vocabulary, scramble, starter check, sequencing and audio errors")
    for path in ['Islam/noor-path/','Supplementary/Mathemathics/Compare%20Bars.html']:
        page.goto("http://127.0.0.1:8031/"+path)
        page.wait_for_timeout(500)
        assert len(page.inner_text('body'))>50
    assert not errors,errors
    print("Existing apps rendered")
