import os, pathlib, tempfile
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e)))
    pg.on("console",lambda m:m.type in("error","warning") and "ReadPixels" not in m.text and msgs.append(m.text[:300]))
    pg.on("dialog",lambda d:d.accept())
    pg.goto(DEMO); pg.wait_for_timeout(2500); pg.screenshot(path=OUT+"g1.png")
    pg.locator('.roomlabel[data-room="Bad"]').click(); pg.wait_for_timeout(900); pg.screenshot(path=OUT+"g2.png"); pg.locator('[data-a="back"]').click()
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(1500)
    ed="document.querySelector('grundriss-3d-card').editor"
    def look(v): pg.locator('label:has([data-k="look"]) + .combo .cbtn').click(); pg.locator(f'.combo.open [data-value="{v}"]').click(); pg.wait_for_timeout(120)
    E=lambda s:pg.evaluate(s.replace("ED",ed))
    # Schlafzimmer-Thermostat (Entität) -> Fußbodenheizung -> Klimaanlage -> Automatik
    E("ED.sel={type:'devices',id:'climate.schlafzimmer'};ED.refresh()")
    print("Auswahl:",pg.locator('[data-k="look"] option').all_inner_texts())
    look("underfloor"); print(E("JSON.stringify(ED.selected)"))
    look("ac"); pg.wait_for_timeout(700); print(E("JSON.stringify(ED.selected)")); pg.locator('[data-angle="side"]').click(); pg.wait_for_timeout(300); pg.screenshot(path=OUT+"g3.png")
    look(""); print(E("JSON.stringify(ED.selected)"))
    for i in range(3): pg.locator('[data-a="undo"]').click()
    print("Rückgängig:",E("JSON.stringify([ED.floor.devices.some(d=>d.id=='climate.schlafzimmer'),ED.history.length])"))
    # im 3D-Bild ziehen
    pt=E("(()=>{const e=ED,m=e.floor.furniture.find(f=>f.type=='sofa');const v=e.view,V=v.camera.position.clone().set(m.x,0.45,m.y).project(v.camera),r=v.renderer.domElement.getBoundingClientRect();return [r.left+(V.x+1)/2*r.width,r.top+(1-V.y)/2*r.height,m.x,m.y]})()")
    pg.mouse.move(pt[0],pt[1]); pg.mouse.down(); pg.mouse.move(pt[0]+30,pt[1]+5,steps=6); pg.mouse.up(); pg.wait_for_timeout(300)
    print("gezogen:",E("JSON.stringify([ED.selected.type,ED.selected.x,ED.selected.y])"),"vorher",pt[2:])
    pg.locator('[data-tool="furniture"]').click(); pg.wait_for_timeout(6000); pg.screenshot(path=OUT+"g4.png"); print("Bilder offen:",pg.locator('img[data-thumb]').count())
    pg.locator('.search').fill('konsole'); pg.wait_for_timeout(300); print(pg.locator('[data-furn]').all_inner_texts())
    for m in ["plan","d3","both"]: pg.locator(f'button[data-mode="{m}"]').click(); pg.wait_for_timeout(300)
    # alle Typen groß rendern
    E("window.__c=1")
    pg.locator('[data-a="save"]').click(); pg.wait_for_timeout(1000)
    print("gespeichert, Editor zu:",pg.locator('.editor').count()==0)
    pg.set_viewport_size({"width":390,"height":844}); pg.wait_for_timeout(500); pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(700); pg.screenshot(path=OUT+"g5.png")
    print("Meldungen",msgs); b.close()
