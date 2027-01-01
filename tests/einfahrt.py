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
    E("ED.sel={type:'rooms',id:'w'};ED.refresh()"); assert pg.locator('[data-k="floor"] optgroup').first.get_attribute("label")=="Innen"
    # acht Einfahrten nebeneinander, je ein Belag
    E("ED.addRoom([[9.8,9.2],[13.2,9.2],[13.2,12.5],[9.8,12.5]])"); pg.locator('[data-k="kind"]').select_option("driveway")
    assert pg.locator('[data-k="floor"] optgroup').first.get_attribute("label")=="Außen" and pg.locator('[data-swatch^="wall:"]').count()==0
    for f in ["cobble","asphalt","concrete","gravel","grasspaver","sand","stone","paver"]:
        pg.locator('[data-k="floor"]').select_option(f); pg.wait_for_timeout(60); assert E("ED.selected.floor")==f
    E("(()=>{const R=ED.floor.rooms;['cobble','asphalt','gravel','grasspaver','sand','concrete'].forEach((f,i)=>R.push({id:'e'+i,name:f,kind:'driveway',floor:f,points:[[0+i*2.3,10],[2.1+i*2.3,10],[2.1+i*2.3,12.5],[0+i*2.3,12.5]].map(([x,y])=>i>3?[x+5,y]:[x,y])}));R.find(r=>r.kind==='driveway').name='Einfahrt';ED.sel=null;ED.refresh();ED.fit()})()")
    pg.wait_for_timeout(700); pg.screenshot(path=OUT+"ein1.png")
    assert pg.locator('.tools').bounding_box()["height"]<60
    pg.locator('[data-a="save"]').click(); pg.wait_for_timeout(1200); pg.evaluate("document.querySelector('grundriss-3d-card').wrap.classList.add('no-pills')"); pg.screenshot(path=OUT+"ein2.png")
    pg.evaluate("document.querySelector('grundriss-3d-card').wrap.classList.remove('no-pills')")
    pg.evaluate("document.querySelector('grundriss-3d-card').openRoom({floor:'eg',id:'w'})"); pg.locator('[data-a="roomedit"]').click(); pg.wait_for_timeout(300); pg.screenshot(path=OUT+"anp2.png")
    assert not msgs,msgs
    print("Einfahrt ok"); b.close()
