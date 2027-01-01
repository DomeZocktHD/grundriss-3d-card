import pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e))); pg.on("console",lambda m:m.type=="error" and msgs.append(m.text))
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    def names():
        pg.locator('.roomlabel[data-room="Wohnzimmer"]').click(); pg.wait_for_timeout(500)
        r=pg.locator('.roomlist .device b').all_inner_texts(); return r
    a=names(); assert "Bewegung Wohnzimmer" in a and "Luftfeuchte Wohnzimmer" not in a and "Lautsprecher" in a and "Sensor Batterie" not in a, a
    pg.locator('[data-a="back"]').click(); pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(800)
    E=lambda s:pg.evaluate(s.replace("ED","document.querySelector('grundriss-3d-card').editor"))
    E("ED.sel={type:'rooms',id:'w'};ED.refresh()"); n=pg.locator('.entcount').inner_text(); print(n)
    sw=lambda i:pg.locator(f'[data-ent="{i}"]')
    sw("sensor.wz_temperatur").click(); sw("media_player.wohnzimmer").click(); sw("sensor.wz_batterie").click()
    assert E("ED.selected.ents")=={"sensor.wz_temperatur":False,"media_player.wohnzimmer":False,"sensor.wz_batterie":True}
    sw("sensor.wz_batterie").click(); sw("sensor.wz_batterie").click()
    pg.locator('.entsearch').scroll_into_view_if_needed(); pg.screenshot(path=OUT+"ents.png")
    pg.locator('.entsearch').fill("bewegung"); assert pg.locator('[data-ent]').count()==1; pg.locator('[data-entall="off"]').click(); pg.locator('.entsearch').fill("")
    assert sw("light.wohnzimmer").get_attribute("aria-checked")=="true"
    pg.locator('[data-a="save"]').click(); pg.wait_for_timeout(700)
    c=names(); print(c); assert "Sensor Batterie" in c and not {"Temperatur Wohnzimmer","Lautsprecher","Bewegung Wohnzimmer"}&set(c)
    assert pg.locator('.marker[data-entity="media_player.wohnzimmer"]').count()==1
    assert not msgs,msgs
    print("Raum-Entitäten ok"); b.close()
