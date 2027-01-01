import pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e))); pg.on("console",lambda m:m.type in("error","warning") and "ReadPixels" not in m.text and msgs.append(m.text[:300]))
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(800)
    E=lambda s:pg.evaluate(s.replace("ED","document.querySelector('grundriss-3d-card').editor"))
    combo=pg.locator('label:has([data-k="look"]) + .combo')
    # Lampen-Entität über die Suche zur Deckenlampe machen
    E("ED.sel={type:'devices',id:'light.wohnzimmer'};ED.refresh()"); combo.locator('.cbtn').click(); pg.keyboard.type("decken")
    hits=pg.locator('.combo.open .clist b').all_inner_texts(); print(hits); assert hits[:2]==["Deckenlampe","Deckenspots"]; pg.screenshot(path=OUT+"lamp1.png")
    pg.keyboard.press("Enter"); pg.wait_for_timeout(200); assert E("ED.selected.type")=="ceilinglamp" and E("ED.selected.entity")=="light.wohnzimmer"
    combo.locator('.cbtn').click(); pg.keyboard.type("lampen"); assert pg.locator('.combo.open .clist button').count()>=11; pg.keyboard.press("Escape")
    for dev,look in [("light.kueche","pendantbar"),("light.schlafzimmer","chandelier"),("light.flur","spots"),("light.bad","ceilinglamp")]:
        E(f"ED.sel={{type:'devices',id:'{dev}'}};ED.refresh();ED.setLook('{look}')"); assert E("ED.selected.type")==look
    E("ED.sel={type:'devices',id:'fan.bad'};ED.refresh();ED.setLook('ceilingfan')")
    E("(()=>{ED.floor.furniture.push({id:'tl',type:'tracklight',x:1.3,y:1.2,w:1.2,d:.14,rot:0,entity:'light.wohnzimmer'},{id:'p1',type:'pendant',x:11.5,y:7.2,w:.42,d:.42,rot:0,entity:'light.garage'});ED.sel={type:'furniture',id:'wl'};ED.floor.furniture.push({id:'wl',type:'walllamp',x:4.5,y:5.9,w:.2,d:.16,rot:0,entity:'light.schlafzimmer'});ED.settle(ED.selected);ED.refresh()})()")
    assert E("ED.stuck().filter(o=>['wl','tl','p1'].includes(o.id)).length")==0
    pg.locator('[data-a="save"]').click(); pg.wait_for_timeout(800)
    for l in ["kueche","flur","bad","garage"]: pg.evaluate(f"demoSet('light.{l}','on')")
    pg.evaluate("demoSet('sun.sun','below_horizon')"); pg.wait_for_timeout(900); pg.screenshot(path=OUT+"lamp2.png")
    assert "5 von 5" in pg.locator('.greet-sub').inner_text(),pg.locator('.greet-sub').inner_text()
    pg.locator('.roomlabel[data-room="Küche"]').click(); pg.wait_for_timeout(1000); pg.screenshot(path=OUT+"lamp3.png"); assert pg.locator('.marker[data-entity="light.kueche"]').count()==1
    pg.locator('[data-a="back"]').click(); pg.locator('.roomlabel[data-room="Schlafzimmer"]').click(); pg.wait_for_timeout(1000); pg.screenshot(path=OUT+"lamp4.png")
    assert not msgs,msgs
    print("Lampen ok"); b.close()
