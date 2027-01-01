import pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e))); pg.on("console",lambda m:m.type=="error" and msgs.append(m.text))
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(1000)
    E=lambda s:pg.evaluate(s.replace("ED","document.querySelector('grundriss-3d-card').editor"))
    def at(x,y): return E(f"(()=>{{const s=ED.screen([{x},{y}]),r=ED.canvas.getBoundingClientRect();return [s[0]+r.left,s[1]+r.top]}})()")
    pos=lambda:E("[ED.selected.x,ED.selected.y,ED.selected.rot||0]")
    def drag(x,y,shot=None,alt=False):
        a=at(*pos()[:2]); c=at(x,y); pg.mouse.move(*a); pg.mouse.down()
        if alt: pg.keyboard.down("Alt")
        pg.mouse.move(*c,steps=10)
        if shot: pg.wait_for_timeout(400); pg.screenshot(path=OUT+shot)
        pg.mouse.up()
        if alt: pg.keyboard.up("Alt")
        pg.wait_for_timeout(120)
    near=lambda a,b,tol=.02:abs(a-b)<tol
    # Plan ausräumen, damit nur das gezogene Teil getroffen wird
    print("steckt zu Beginn:",E("ED.stuck().map(o=>o.type||o.entity)"))
    E("(()=>{const f=ED.floor;f.furniture=[];f.devices=f.devices.filter(d=>d.id==='climate.wohnzimmer');ED.sel=null;ED.refresh()})()")
    def add(t,x,y,w,d,rot=0): E(f"(()=>{{ED.floor.furniture=[{{id:'x',type:'{t}',x:{x},y:{y},w:{w},d:{d},rot:{rot},entity:''}}];ED.sel={{type:'furniture',id:'x'}};ED.refresh()}})()")
    # Wohnzimmer: x 0..5, y 0..4; Wand halb 0,07
    add("wardrobe",2.5,2,1.8,.6); drag(2.5,.15,"rast1.png"); x=pos(); print("Schrank oben",x); assert near(x[1],.374) and x[2]==0
    drag(2.5,.5); assert near(pos()[1],.374)            # in der Nähe: rastet ein
    drag(2.5,1.2); assert near(pos()[1],1.2,.06)        # weiter weg: frei
    drag(.4,.2); x=pos(); print("Ecke",x); assert near(x[0],.974) and near(x[1],.374)
    drag(2.5,.15,alt=True); assert pos()[1]<.3          # Alt: kein Einrasten
    # Wandgeräte drehen sich an jeder Wand richtig: Vorderseite schaut in den Raum
    for (tx,ty,rot) in [(2.5,.2,0),(4.8,2,90),(2.5,3.8,180),(.2,2,270)]:
        add("radiator",2.5,2,.9,.12); drag(tx,ty); x=pos(); print("Heizkörper",x); assert x[2]==rot,(x,rot); assert E("ED.stuck().length")==0
    # Entität (Thermostat) ebenso
    E("ED.floor.furniture=[];ED.sel={type:'devices',id:'climate.wohnzimmer'};ED.refresh()"); drag(.1,2.5); x=pos(); print("Entität",x); assert near(x[0],.134) and x[2]==270
    # Drehen und Größe ändern schieben aus der Wand
    add("sofa",2.5,3.47,2,.9,180); E("ED.rotateBy(90)"); assert E("ED.stuck().length")==0,pos()
    add("shelf",.6,2,1,.35,0); E("ED.setProp('w','2')"); assert E("ED.stuck().length")==0,pos()
    # Gedrehte Möbel und Zwischenwand: nie in der Wand, egal wohin gezogen
    import random; random.seed(4)
    for _ in range(25):
        add("table",2.5,2,1.0,.6,random.choice([0,30,45,90,200])); drag(random.uniform(.1,7.9),random.uniform(.1,8.9))
        assert E("ED.stuck().length")==0,pos()
    # aus dem Katalog: Bett an die linke Wand gesetzt, Kopfteil zur Wand
    E("ED.floor.furniture=[];ED.tool='furniture';ED.furnPick='bed';ED.place([0.5,7.2])"); x=pos(); print("Bett",x); assert x[2]==270 and near(x[0],1.124)
    # alte Pläne: Meldung und Knopf
    E("(()=>{ED.floor.furniture=[{id:'a',type:'sofa',x:2.5,y:3.9,w:2,d:.9,rot:180,entity:''},{id:'b',type:'radiator',x:0,y:7,w:.9,d:.12,rot:270,entity:''}];ED.sel=null;ED.refresh()})()")
    assert pg.locator('.stuck').inner_text().startswith("2 Gegen"); pg.screenshot(path=OUT+"rast2.png"); pg.locator('[data-a="freeall"]').click(); assert pg.locator('.stuck').count()==0 and E("ED.stuck().length")==0
    # Schalter
    pg.locator('[data-a="snap"]').click(); add("wardrobe",2.5,2,1.8,.6); drag(2.5,.1); assert pos()[1]<.2; pg.locator('[data-a="snap"]').click()
    assert not msgs,msgs
    print("Einrasten ok"); b.close()
