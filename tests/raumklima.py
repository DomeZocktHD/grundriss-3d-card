import pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e))); pg.on("console",lambda m:m.type=="error" and msgs.append(m.text))
    pg.goto(DEMO); pg.wait_for_timeout(1800)
    def choose(k,v): pg.locator(f'label:has([data-k="{k}"]) + .combo .cbtn').click(); pg.locator(f'.combo.open [data-value="{v}"]').click(); pg.wait_for_timeout(100)
    pill=lambda r:(pg.locator(f'.roomlabel[data-room="{r}"] small').inner_text().replace("\n"," ") if pg.locator(f'.roomlabel[data-room="{r}"] small').count() else "")
    pg.screenshot(path=OUT+"klima_plan.png"); print({r:pill(r) for r in ["Wohnzimmer","Garten","Garage","Küche","Bad"]})
    assert pill("Garten").replace("\n"," ").startswith("-1° 81%"); assert pill("Wohnzimmer").startswith("20°") 
    pg.evaluate("demoSet('sensor.garten_temperatur','7.2')"); pg.wait_for_timeout(200); assert pill("Garten").startswith("7°")
    pg.evaluate("demoSet('sensor.garten_feuchte','unavailable')"); pg.wait_for_timeout(200); assert "%" not in pill("Garten")
    pg.evaluate("demoSet('sensor.garten_feuchte','81')")
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(800)
    E=lambda s:pg.evaluate(s.replace("ED","document.querySelector('grundriss-3d-card').editor"))
    E("ED.sel={type:'rooms',id:'w'};ED.refresh()"); print(pg.locator('[data-k="temp"] option').all_inner_texts()[:5])
    choose("temp","sensor.wz_temperatur"); choose("hum","sensor.wz_feuchte"); pg.screenshot(path=OUT+"klima_editor.png")
    E("ED.sel={type:'rooms',id:'ga'};ED.refresh()"); choose("temp","weather.zuhause")
    E("ED.sel={type:'rooms',id:'s'};ED.refresh()"); choose("temp","none")
    pg.locator('[data-a="save"]').click(); pg.wait_for_timeout(700)
    print({r:pill(r) for r in ["Wohnzimmer","Garage","Schlafzimmer"]})
    assert pill("Wohnzimmer").replace("\n"," ").startswith("20° 46%") and pill("Garage").startswith("-1°") and "°" not in pill("Schlafzimmer")
    pg.locator('.roomlabel[data-room="Wohnzimmer"]').click(); pg.wait_for_timeout(1000); print(pg.locator('.rclimate').inner_text()); pg.screenshot(path=OUT+"klima_raum.png")
    assert "20,4 °C" in pg.locator('.rclimate').inner_text() and "Ideal" in pg.locator('.rclimate').inner_text()
    assert not msgs,msgs
    print("Raumklima ok"); b.close()
