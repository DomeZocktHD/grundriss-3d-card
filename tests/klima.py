import os, pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e)))
    pg.on("console",lambda m:m.type in("error","warning") and "ReadPixels" not in m.text and msgs.append(m.text[:300]))
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    pg.evaluate("demoSet('climate.wohnzimmer','off');demoAttr('climate.wohnzimmer',{hvac_action:'off'})")
    def mode(state,action,shot=None,**extra):
        pg.evaluate("([s,a,x])=>{demoSet('climate.klima',s);demoAttr('climate.klima',{hvac_action:a,...x})}",[state,action,extra]); pg.wait_for_timeout(200)
        cls=pg.evaluate("[...document.querySelector('grundriss-3d-card').root.querySelectorAll('.roomlabel[data-room=Wohnzimmer] em')].map(e=>e.className)")
        if shot:
            pg.locator('.roomlabel[data-room="Wohnzimmer"]').click(); pg.wait_for_timeout(1600); pg.screenshot(path=OUT+shot); pg.locator('[data-a="back"]').click(); pg.wait_for_timeout(300)
        return [c for c in cls if c in("cool","heat")]
    assert mode("cool",None,"kalt.png")==["cool"]
    assert mode("cool","idle")==["cool"]
    assert mode("heat","heating","warm.png")==["heat"]
    assert mode("auto",None,temperature=22,current_temperature=26)==["cool"]
    assert mode("auto",None,temperature=22,current_temperature=18)==["heat"]
    assert mode("fan_only",None)==[] and mode("dry",None)==[] and mode("off","off")==[]
    # Heizkörper: nur wenn er wirklich heizt
    pg.evaluate("demoSet('climate.wohnzimmer','heat');demoAttr('climate.wohnzimmer',{hvac_action:'idle'})"); assert mode("off","off")==[]
    pg.evaluate("demoAttr('climate.wohnzimmer',{hvac_action:'heating'})"); assert mode("off","off")==["heat"]
    assert not msgs, msgs
    print("Klima ok"); b.close()
