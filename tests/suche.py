import pathlib, tempfile
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
OUT = tempfile.gettempdir() + "/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e))); pg.on("console",lambda m:m.type=="error" and msgs.append(m.text))
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    # viele Sensoren wie in einer echten Installation
    pg.evaluate("""()=>{const c=document.querySelector('grundriss-3d-card'),t={...c._hass.states};for(let i=0;i<600;i++)t['sensor.test_'+i]={entity_id:'sensor.test_'+i,state:'1',attributes:{friendly_name:'Aaa Test '+i}};c.hass={...c._hass,states:t}}""")
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('.panel [data-a="edit"]').click(); pg.wait_for_timeout(800)
    E=lambda s:pg.evaluate(s.replace("ED","document.querySelector('grundriss-3d-card').editor"))
    E("ED.sel={type:'openings',id:'f3'};ED.refresh()")
    combo=lambda k:pg.locator(f'label:has([data-k="{k}"]) + .combo')
    combo("entity").locator('.cbtn').click(); first=pg.locator('.combo.open .clist button b').all_inner_texts()[:4]; print(first); assert first[0]=="– keiner –" and all("Fenster" in x for x in first[1:4])
    assert pg.evaluate("document.querySelector('grundriss-3d-card').root.activeElement.type")=="search"
    pg.keyboard.type("fenster küch"); assert pg.locator('.combo.open .clist button').all_inner_texts()[0].startswith("Fenster Küche") and pg.locator('.combo.open .clist button').count()==1
    pg.screenshot(path=OUT+"suche.png"); pg.keyboard.press("Enter"); pg.wait_for_timeout(150)
    assert E("ED.selected.entity")=="binary_sensor.fenster_kueche" and "Fenster Küche" in combo("entity").locator('.cbtn').inner_text()
    # Entität statt Name, Löschen-Taste im Suchfeld löscht nicht das Fenster, Escape schließt
    combo("entity").locator('.cbtn').click(); pg.keyboard.type("test_599"); pg.keyboard.press("Backspace"); pg.keyboard.press("Delete"); assert E("!!ED.selected"); assert pg.locator('.combo.open .clist button').count()==11
    pg.keyboard.press("Escape"); assert pg.locator('.combo.open').count()==0 and E("ED.selected.entity")=="binary_sensor.fenster_kueche"
    combo("cover").locator('.cbtn').click(); combo("entity").locator('.cbtn').click(); assert pg.locator('.combo.open').count()==1
    pg.keyboard.press("ArrowDown"); pg.keyboard.press("Enter"); pg.wait_for_timeout(150); assert E("ED.selected.entity")=="", E("ED.selected.entity")
    E("ED.sel={type:'openings',id:'t5'};ED.refresh()"); combo("lock").locator('.cbtn').click(); pg.locator('.combo.open [data-value=""]').click(); pg.wait_for_timeout(150); assert not E("ED.selected.lock")
    for s,k in [("{type:'furniture',id:ED.floor.furniture.find(f=>f.type==='xmastree').id}","entity"),("{type:'rooms',id:'w'}","temp"),("{type:'rooms',id:'w'}","area"),("{type:'devices',id:'light.flur'}","entity")]:
        E(f"ED.sel={s};ED.refresh()"); assert combo(k).count()==1,k
    assert not msgs,msgs
    print("Suche ok"); b.close()
