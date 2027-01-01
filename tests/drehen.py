import os, pathlib, tempfile, math
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e)))
    pg.on("console",lambda m:m.type in("error","warning") and "ReadPixels" not in m.text and msgs.append(m.text[:300]))
    pg.goto(DEMO); pg.wait_for_timeout(2000)
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(1200)
    def look(v): pg.locator('label:has([data-k="look"]) + .combo .cbtn').click(); pg.locator(f'.combo.open [data-value="{v}"]').click(); pg.wait_for_timeout(120)
    E=lambda s:pg.evaluate(s.replace("ED","document.querySelector('grundriss-3d-card').editor"))
    rot=lambda:E("ED.selected.rot||0")
    def drag(deg,shift=False,shot=None):
        h=E("(()=>{const e=ED,h=e.rotHandle(),r=e.canvas.getBoundingClientRect();return [h.x+r.left,h.y+r.top,h.cx+r.left,h.cy+r.top]})()")
        R=math.hypot(h[0]-h[2],h[1]-h[3]); a=math.radians(deg)
        pg.mouse.move(h[0],h[1]); pg.mouse.down()
        if shift: pg.keyboard.down("Shift")
        pg.mouse.move(h[2]-math.sin(a)*R,h[3]+math.cos(a)*R,steps=8)
        if shot: pg.wait_for_timeout(400); pg.screenshot(path=OUT+shot)
        pg.mouse.up()
        if shift: pg.keyboard.up("Shift")
        pg.wait_for_timeout(150)
    E("ED.snapOn=false")  # hier nur das Drehen prüfen
    sofa="ED.floor.furniture.find(f=>f.type==='sofa').id"
    E(f"ED.sel={{type:'furniture',id:{sofa}}};ED.refresh()"); pos=E("[ED.selected.x,ED.selected.y]")
    drag(92,shot="dreh1.png"); assert rot()==90,rot()
    drag(37,True); assert abs(rot()-37)<=1,rot()
    assert E("[ED.selected.x,ED.selected.y]")==pos
    E("ED.canvas.focus&&ED.el.focus()"); r=rot(); pg.keyboard.press("r"); assert rot()==r+45
    pg.locator('[data-a="undo"]').click(); E(f"ED.sel={{type:'furniture',id:{sofa}}};ED.refresh()"); assert rot()==r
    # Entität (Thermostat) drehen, Darstellung wechseln: Drehung bleibt
    E("ED.sel={type:'devices',id:'climate.wohnzimmer'};ED.refresh()"); drag(270,shot="dreh2.png"); assert rot()==270,rot()
    pg.locator('.rot3d [data-a="rotr"]').click(); assert rot()==315,rot()
    look("ac"); assert rot()==315
    look(""); assert rot()==315 and E("ED.sel.type")=="devices"
    E("ED.sel={type:'openings',id:ED.floor.openings[0].id};ED.refresh()"); assert pg.locator('.rot3d').is_hidden() and E("ED.rotHandle()") is None
    pg.locator('[data-a="save"]').click(); pg.wait_for_timeout(800)
    assert pg.evaluate("document.querySelector('grundriss-3d-card').plan.floors[0].devices.find(d=>d.id==='climate.wohnzimmer').rot")==315
    assert not msgs, msgs
    print("Drehen ok"); b.close()
