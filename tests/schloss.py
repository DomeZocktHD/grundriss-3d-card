import os, pathlib, tempfile
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]; dlg=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e)))
    pg.on("console",lambda m:m.type in("error","warning") and "ReadPixels" not in m.text and msgs.append(m.text[:300]))
    pg.on("dialog",lambda d:(dlg.append(d.message),d.accept()))
    st=lambda:pg.evaluate("document.querySelector('grundriss-3d-card')._hass.states['lock.haustuer'].state")
    pg.goto(DEMO); pg.wait_for_timeout(2000)
    print("Karte:",pg.locator('.tile-safe small').inner_text())
    pg.locator('.lockpin').click(); pg.wait_for_timeout(700); pg.screenshot(path=OUT+"l1.png"); print(pg.locator('.lstate').inner_text(),pg.locator('.lchips').inner_text())
    bx=pg.locator('.slide:not(.latch)').bounding_box(); y=bx["y"]+28
    def slide(to): pg.mouse.move(bx["x"]+20,y); pg.mouse.down(); pg.mouse.move(bx["x"]+bx["width"]*to,y,steps=12); pg.mouse.up(); pg.wait_for_timeout(450)
    slide(.6); print("halb:",st()); slide(1.0); print("ganz:",st()); pg.screenshot(path=OUT+"l2.png")
    pg.wait_for_timeout(1500); print(st()); pg.screenshot(path=OUT+"l3.png")
    pg.evaluate("demoSet('binary_sensor.haustuer','on')"); pg.locator('.lockbtn').click(); pg.wait_for_timeout(1700); print("verriegeln:",st(),dlg)
    pg.evaluate("demoSet('lock.haustuer','jammed')"); pg.wait_for_timeout(300); print(pg.locator('.lstate b').inner_text())
    pg.evaluate("demoSet('binary_sensor.haustuer','off');demoSet('lock.haustuer','locked')"); pg.locator('[data-a="close"]').click()
    pg.locator('.rail [data-nav="security"]').click(); pg.locator('.panel .lockmini').click(); print("aus Sicherheit:",pg.locator('.lockhero').count())
    # Code nötig
    pg.evaluate("demoAttr('lock.haustuer',{code_format:'number'})"); pg.locator('[data-a="close"]').click(); pg.locator('.lockpin').click(); pg.wait_for_timeout(300)
    bx=pg.locator('.slide:not(.latch)').bounding_box(); y=bx["y"]+28; slide(1.0); print("ohne Code:",st(),"|",pg.locator('.toast').inner_text()); pg.locator('.lcode').fill('1234'); slide(1.0); print("mit Code:",st())
    pg.wait_for_timeout(1500); pg.locator('[data-a="close"]').click(); pg.locator('.roomlabel[data-room="Flur"]').click(); pg.wait_for_timeout(900); pg.screenshot(path=OUT+"l4.png")
    print("Flur-Liste:",pg.locator('.roomlist h3').all_inner_texts()); print("Meldungen",msgs); b.close()
