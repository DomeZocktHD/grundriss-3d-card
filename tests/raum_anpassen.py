import pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e))); pg.on("console",lambda m:m.type=="error" and msgs.append(m.text))
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    op=lambda r:(pg.locator(f'.roomlabel[data-room="{r}"]').click(),pg.wait_for_timeout(600))
    names=lambda:pg.locator('.roomlist .ename b').all_inner_texts()
    C="document.querySelector('grundriss-3d-card')"
    # Garten: beide Sensoren stehen oben und nicht doppelt unten
    op("Garten"); assert pg.locator('.gauge').count()==2 and not any("Garten" in n and ("Temperatur" in n or "feuchte" in n) for n in names()),names()
    pg.locator('[data-a="roomedit"]').click(); pg.wait_for_timeout(200); pg.screenshot(path=OUT+"anp1.png"); print(names())
    pg.locator('[data-vis="sensor.garten_temperatur"]').click(); pg.wait_for_timeout(150); pg.locator('[data-vis="light.garten"]').click(); pg.wait_for_timeout(150); pg.locator('[data-vis="@hum"]').click(); pg.wait_for_timeout(150)
    assert pg.evaluate("demoSet('light.flur','on')") is None and pg.locator('.gauge').count()==2
    pg.locator('[data-a="roomedit"]').click(); pg.wait_for_timeout(200); n=names(); print(n)
    # Ring Feuchte aus -> Sensor erscheint automatisch unten
    assert "Temperatur Garten" in n and "Licht Garten" not in n and "Luftfeuchte Garten" in n and pg.locator('.gauge').count()==1
    saved=pg.evaluate(f"(async()=>(await {C}._hass.callWS({{type:'get',key:'grundriss_3d'}})).value.floors[0].rooms.find(r=>r.name==='Garten').ents)()"); print(saved); assert saved=={"sensor.garten_temperatur":True,"light.garten":False,"@hum":False}
    # im Anpassen-Modus schaltet ein Tipp keine Geräte
    pg.locator('[data-a="back"]').click(); op("Wohnzimmer"); pg.locator('[data-a="roomedit"]').click(); before=pg.evaluate(C+"._hass.states['light.wohnzimmer'].state"); pg.locator('[data-vis="light.wohnzimmer"]').click(); pg.wait_for_timeout(150); assert pg.evaluate(C+"._hass.states['light.wohnzimmer'].state")==before
    pg.locator('[data-vis="light.wohnzimmer"]').click(); pg.wait_for_timeout(150); assert pg.evaluate(C+".plan.floors[0].rooms[0].ents||null") is None
    # Fehler beim Speichern: zurück auf den alten Stand
    r=pg.evaluate(f"(async()=>{{const c={C},o=c.save;c.save=async()=>{{throw {{message:'kaputt'}}}};c.toggleVisible('light.wohnzimmer');await new Promise(r=>setTimeout(r,100));c.save=o;return [c.plan.floors[0].rooms[0].ents||null,c.root.querySelector('.toast').textContent]}})()"); print(r); assert r[0] is None
    # Editor zeigt denselben Stand; Nicht-Admins haben keinen Knopf
    pg.evaluate(f"(()=>{{const c={C};c.hass={{...c._hass,user:{{is_admin:false}}}};c.update()}})()"); assert pg.locator('[data-a="roomedit"]').count()==0 and pg.locator('.eye').count()==0
    assert not msgs,msgs
    print("Raum anpassen ok"); b.close()
