import pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e))); pg.on("console",lambda m:m.type=="error" and msgs.append(m.text))
    pg.on("dialog",lambda d:d.accept())
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    icon=lambda e:pg.locator(f'.roomlist [data-iconfor="{e}"] ha-icon').get_attribute("icon")
    mark=lambda e:pg.locator(f'.marker[data-entity="{e}"] ha-icon').get_attribute("icon")
    pg.locator('.roomlabel[data-room="Wohnzimmer"]').click(); pg.wait_for_timeout(800); pg.screenshot(path=OUT+"sym0.png")
    lamp="light.wohnzimmer"; before=icon(lamp)
    pg.locator(f'.roomlist [data-iconfor="{lamp}"]').click(); pg.wait_for_timeout(200)
    pg.locator('[data-filter="pick"]').fill("deckenl"); vis=pg.locator('.panel .icons button:visible').evaluate_all("e=>e.map(x=>x.dataset.seticon)"); print(vis); assert set(vis)=={"mdi:ceiling-light","mdi:ceiling-light-multiple"}
    pg.evaluate("demoSet('light.flur','on')"); pg.wait_for_timeout(150); assert pg.locator('[data-filter="pick"]').input_value()=="deckenl"
    pg.screenshot(path=OUT+"sym1.png")
    pg.locator('[data-seticon="mdi:ceiling-light"]').click(); pg.wait_for_timeout(300)
    assert icon(lamp)=="mdi:ceiling-light"==mark(lamp) and pg.locator('.panel').is_hidden()
    # Möbel mit eigenem Typ-Symbol (Saugroboter) ebenfalls
    pg.locator('.roomlist [data-iconfor="vacuum.robi"]').click(); pg.locator('[data-iconname]').fill("äöü!"); pg.locator('[data-iconsave]').click(); assert pg.locator('.ferr').is_visible()
    pg.locator('[data-iconname]').fill("heart"); pg.locator('[data-iconsave]').click(); pg.wait_for_timeout(200); assert mark("vacuum.robi")=="mdi:heart"
    pg.locator('[data-a="back"]').click()
    # aus der Leiste: nach der Wahl zurück zur Liste
    pg.locator('.rail [data-nav="media"]').click(); pg.locator('.panel [data-iconfor="media_player.wohnzimmer"]').click(); pg.locator('[data-seticon="mdi:radio"]').click(); pg.wait_for_timeout(200)
    assert pg.locator('.panel h3').first.inner_text()=="Musik und Medien" and pg.locator('.panel [data-iconfor="media_player.wohnzimmer"] ha-icon').get_attribute("icon")=="mdi:radio"
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('[data-sub="icons"]').click(); assert pg.locator('.iconrows em').count()==3
    pg.locator('[data-filter="icons"]').fill("feuchte bad"); assert pg.locator('.iconrows button:visible').count()==1; pg.screenshot(path=OUT+"sym2.png")
    saved=pg.evaluate("(async()=>(await document.querySelector('grundriss-3d-card')._hass.callWS({type:'get',key:'grundriss_3d_ui'})).value.icons)()"); print(saved); assert len(saved)==3
    # Fehler beim Speichern: altes Symbol zurück
    pg.evaluate("(async()=>{const c=document.querySelector('grundriss-3d-card');const o=c.save;c.save=async()=>{throw {message:'kaputt'}};c.setIcon('light.wohnzimmer','mdi:star');await new Promise(r=>setTimeout(r,100));c.save=o})()"); assert pg.evaluate("document.querySelector('grundriss-3d-card').ui.icons['light.wohnzimmer']")=="mdi:ceiling-light"
    pg.locator('[data-seticon=""][data-id="*"]').click(); pg.wait_for_timeout(200); assert pg.locator('.iconrows em').count()==0
    pg.locator('[data-a="close"]').click(); pg.locator('.roomlabel[data-room="Wohnzimmer"]').click(); pg.wait_for_timeout(400); assert icon(lamp)==before
    # Nicht-Administratoren können nichts ändern
    pg.evaluate("(()=>{const c=document.querySelector('grundriss-3d-card');c.hass={...c._hass,user:{is_admin:false,name:'Gast'}};c.update()})()"); assert pg.locator('.roomlist [data-iconfor]').count()==0 and pg.locator('.roomlist .eicon').count()>0
    assert not msgs,msgs
    print("Symbole ok"); b.close()
