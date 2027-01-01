import os, pathlib, tempfile
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m:m.type=="error" and errs.append(m.text))
    pg.on("dialog",lambda d:d.accept())
    pg.goto(DEMO); pg.wait_for_timeout(2500); pg.screenshot(path=OUT+"n_day.png")
    pg.evaluate("demoSet('sun.sun','below_horizon')"); pg.wait_for_timeout(700); pg.screenshot(path=OUT+"n_night.png")
    print("sub",pg.locator('.greet-sub').inner_text())
    pg.locator('.action:has-text("Ich gehe")').click(); pg.wait_for_timeout(500); print("sub",pg.locator('.greet-sub').inner_text())
    for k in ["media","light","security","cover","calendar","climate","settings"]:
        pg.locator(f'.rail [data-nav="{k}"]').click(); pg.wait_for_timeout(150); print(k, pg.locator('.panel h3').inner_text(), pg.locator('.panel .device').count())
    pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(500); print("editor",pg.locator('.editor').count()); pg.locator('[data-a="cancel"]').click()
    pg.locator('.rail [data-nav="home"]').click(); pg.locator('.action:has-text("Guten Morgen")').click(); pg.wait_for_timeout(500)
    pg.locator('.roomlabel[data-room="Wohnzimmer"]').click(); pg.wait_for_timeout(900); pg.screenshot(path=OUT+"n_room.png"); print("room",pg.locator('.roomlist .device').count(),pg.locator('.marker').count())
    pg.locator('[data-a="back"]').click(); pg.set_viewport_size({"width":390,"height":844}); pg.wait_for_timeout(900); pg.screenshot(path=OUT+"n_mobile.png")
    print("errors",errs); b.close()
