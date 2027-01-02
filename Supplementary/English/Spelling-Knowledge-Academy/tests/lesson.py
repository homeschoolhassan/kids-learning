"""The 15-minute lesson: a real recording, going on from a saved part, then the device's voice when it can't load.
Run with Python Playwright and a repo-root HTTP server on port 8031."""
from playwright.sync_api import sync_playwright
import shutil
URL='http://127.0.0.1:8031/Supplementary/English/Spelling-Knowledge-Academy/#read'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox"])
    def start(script):
        page=browser.new_page(viewport={"width":375,"height":800})
        page.set_default_timeout(15000)
        page.on("pageerror",lambda e:"ViewTransition opt-in" in str(e) or errors.append(str(e)))
        page.route("https://**",lambda r:r.abort())
        page.add_init_script(script)
        page.goto(URL)
        return page
    errors=[]
    state=lambda page:page.evaluate("JSON.parse(localStorage['academy-v1']).profiles[0].topics.seed")
    button=lambda page,name:page.get_by_role("button",name=name,exact=True)
    page=start("""const play=HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play=function(){window.player=this;return play.call(this)}""")
    button(page,"15-minute lesson").click()
    page.wait_for_function("window.player?.currentTime>.5 && player.src.includes('/audio/seed.mp3')")
    page.wait_for_selector("article span.now")
    parts=page.evaluate("import('./data/timing.mjs').then(m=>m.default.seed.length)")
    assert f"Part 1 of {parts}" in page.inner_text("main")
    button(page,"Pause").click()
    page.wait_for_function("player.paused")
    button(page,"Keep reading").click()
    page.wait_for_function("!player.paused")
    button(page,"Next part").click()
    button(page,"Read to me").click()
    begin=page.evaluate("import('./data/timing.mjs').then(m=>m.default.seed[1][0])")
    page.wait_for_function("t=>!player.paused && player.currentTime>=t && player.currentTime<t+5",arg=begin)
    page.evaluate("import('./data/timing.mjs').then(m=>{player.currentTime=m.default.seed.at(-1)[0]})")
    page.wait_for_selector(f"text=Part {parts} of {parts}")
    assert page.evaluate("!player.paused"),"the sound goes on when the page turns"
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    saved=state(page)
    assert saved["long"] and saved["para"]==parts-1 and saved["seconds"]==0,saved
    page.evaluate("import('./backup.mjs').then(m=>m.validateProfile(JSON.parse(localStorage['academy-v1']).profiles[0]))")
    page.evaluate("player.currentTime=player.duration-.3")
    page.wait_for_selector("aside:has-text('reached the end')")
    button(page,"Short reading").click()
    assert "Part 1 of 8" in page.inner_text("main")
    print("Recording played, turned its pages and went on from a saved part")
    page.close()
    page=start("""window.spoken=[]
    Object.defineProperty(window,'speechSynthesis',{value:{
    getVoices:()=>[],addEventListener(){},cancel(){},pause(){},resume(){},
    speak(u){spoken.push(u.text);setTimeout(()=>u.onend(),5)}}})""")
    page.route("**/audio/*.mp3",lambda route:route.abort())
    button(page,"15-minute lesson").click()
    page.wait_for_selector("aside:has-text('reached the end')")
    actual=page.evaluate('spoken.join(" ")')
    expected=page.evaluate("""async()=>[...(await import('./data/lessons.mjs')).default[0].text,...(await import('./data/extended.mjs')).default.seed].join(" ")""")
    assert actual==expected
    assert not errors,errors
    print('The device read all',len(actual.split()),'words')
