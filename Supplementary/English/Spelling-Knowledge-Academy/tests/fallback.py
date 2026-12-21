"""Force the device fallback and check that every paragraph is spoken in order."""
from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox"])
    page=browser.new_page()
    page.set_default_timeout(15000)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.route("**/audio/*.mp3",lambda route:route.abort())
    page.add_init_script("""window.spoken=[]
    Object.defineProperty(window,'speechSynthesis',{value:{
    getVoices:()=>[],addEventListener(){},cancel(){},pause(){},resume(){},
    speak(u){spoken.push(u.text);setTimeout(()=>u.onend(),5)}}})""")
    page.goto('http://127.0.0.1:8031/Supplementary/English/Spelling-Knowledge-Academy/')
    page.locator('.tile').nth(0).click()
    page.get_by_text('▶ Read aloud',exact=True).click()
    page.wait_for_selector("aside:has-text('reached the end')")
    actual=page.evaluate('spoken.join(" ")')
    expected=page.evaluate("""async()=>[...(await import('./data/lessons.mjs')).default[0].text,...(await import('./data/extended.mjs')).default.seed].join(" ")""")
    assert actual==expected
    assert not errors,errors
    print('Device fallback covered all',len(actual.split()),'words')
