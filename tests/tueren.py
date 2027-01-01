import pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e))); pg.on("console",lambda m:m.type in("error","warning") and "ReadPixels" not in m.text and msgs.append(m.text[:300]))
    pg.on("dialog",lambda d:d.accept())
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(800)
    E=lambda s:pg.evaluate(s.replace("ED","document.querySelector('grundriss-3d-card').editor"))
    sel=lambda i:E(f"ED.sel={{type:'openings',id:'{i}'}};ED.refresh()")
    title=lambda:pg.locator('.props h4').first.inner_text()
    sel("t5"); assert title()=="Haustür"; sel("t1"); assert title()=="Raumtür"; sel("f1"); assert title()=="Fenster zweiflügelig"
    # Richtung: Auswahl links, Knöpfe im Plan
    sel("t1"); print(pg.locator('.dirs .flabel').inner_text()); start=pg.locator('.dirs b').inner_text()
    assert start=="Wohnzimmer",start  # innen ins Zimmer, nicht in den Flur
    sel("t5"); assert pg.locator('.dirs b').inner_text()=="Flur"; sel("f3"); assert pg.locator('.dirs b').inner_text()=="Schlafzimmer"; sel("t1")
    pg.locator('[data-dir="01"]').click(); assert pg.locator('.dirs b').inner_text()=="Flur"
    pg.locator('[data-dir="11"]').click(); assert E("[!!ED.selected.flip,!!ED.selected.mirror]")==[True,True]
    def knob(k):
        x,y=E(f"(()=>{{const b=ED.openingButtons().find(b=>b.key==='{k}'),r=ED.canvas.getBoundingClientRect();return [b.x+r.left,b.y+r.top]}})()"); pg.mouse.click(x,y)
    knob("mirror"); assert E("[!!ED.selected.flip,!!ED.selected.mirror]")==[True,False]; knob("flip"); assert E("[!!ED.selected.flip,!!ED.selected.mirror]")==[False,False]
    assert E("ED.sel.id")=="t1"
    pg.locator('[data-swatch="color:#35557a"]').click(); pg.locator('[data-a="openall"]').click(); assert E("ED.floor.openings.filter(o=>o.color==='#35557a').length")==4
    pg.wait_for_timeout(1500); pg.screenshot(path=OUT+"tuer1.png")
    # alle Arten durchschalten, offen und zu
    for i,styles in [("t1",["glass","double","sliding","passage","room","front","frontside","terrace","terrace2","terraceslide"]),("f1",["single","slide","fixed","double"])]:
        sel(i)
        for s in styles: pg.locator(f'[data-style="{s}"]').click(); pg.wait_for_timeout(60); assert E("ED.selected.style")==s
    E("(()=>{const f=ED.floor.openings,g=i=>f.find(o=>o.id===i);Object.assign(g('t1'),{style:'double',width:1.5});Object.assign(g('t2'),{style:'glass'});Object.assign(g('t3'),{style:'sliding',color:'#f4f2ec'});Object.assign(g('t5'),{color:'#9c3a34'});f.push({id:'tt',type:'door',style:'terrace2',x:3.9,y:0,width:1.6,entity:'',cover:''});ED.sel=null;ED.refresh()})()")
    pg.wait_for_timeout(700); pg.screenshot(path=OUT+"tuer2.png")
    pg.locator('[data-a="save"]').click(); pg.wait_for_timeout(900)
    pg.evaluate("demoSet('binary_sensor.haustuer','on')"); pg.wait_for_timeout(300)
    for r in ["Wohnzimmer","Flur"]: pg.locator(f'.roomlabel[data-room="{r}"]').click(); pg.wait_for_timeout(1000); pg.screenshot(path=OUT+f"tuer_{r}.png"); pg.locator('[data-a="back"]').click(); pg.wait_for_timeout(400)
    assert not msgs,msgs
    print("Türen ok"); b.close()
