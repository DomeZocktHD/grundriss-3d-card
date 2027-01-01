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
    pg.goto(DEMO); pg.wait_for_timeout(2000)
    names=lambda:pg.locator('.quick .action b').all_inner_texts()
    st=lambda i:pg.evaluate(f"JSON.stringify(document.querySelector('grundriss-3d-card')._hass.states['{i}'])")
    L=lambda s:pg.locator('.panel '+s)
    print(names())
    pg.locator('.rail [data-nav="settings"]').click(); L('[data-sub="tiles"]').click(); pg.screenshot(path=OUT+"k1.png")
    L('[data-tile="off"][data-i="3"]').click(); print("ohne Film",names())
    L('[data-tile="del"][data-i="1"]').click(); print("ohne Ich gehe",names())
    L('[data-tile="down"][data-i="0"]').click(); print("sortiert",names())
    L('[data-tile="new"]').click(); L('[data-tile="save"]').click(); print("leer:",L('.ferr').inner_text())
    L('[data-f="name"]').fill('Lesen <b>'); pg.evaluate("demoSet('light.bad','on')"); pg.wait_for_timeout(200); print("Eingabe bleibt:",L('[data-f="name"]').input_value())
    L('[data-icon="book-open-variant"]').click(); pg.screenshot(path=OUT+"k2.png"); L('[data-tile="save"]').click(); print("neu",names())
    before=st('light.wohnzimmer')
    pg.evaluate("demoSet('light.wohnzimmer','off')"); L('[data-a="close"]').click()
    pg.locator('.action',has_text="Lesen").click(); pg.wait_for_timeout(300)
    print("Szene stellt her:",'"state":"on"' in st('light.wohnzimmer') and '"state":"on"' in before)
    # Umschalt-Kachel + Aendern
    pg.locator('.rail [data-nav="settings"]').click(); L('[data-sub="tiles"]').click(); L('[data-tile="new"]').click()
    L('[data-f="name"]').fill('Kaffee'); L('.cbtn').click(); L('.cbox input').fill('kaffeemasch'); pg.keyboard.press('Enter'); print("Liste weg:",L('.snap').is_hidden()); L('[data-tile="save"]').click()
    pg.evaluate("1"); L('[data-tile="edit"]').last.click(); print("vorbelegt",L('[data-f="what"]').input_value()); L('[data-sub="tiles"]').click()
    L('[data-sub=""]').click(); L('[data-sub="show"]').click(); pg.screenshot(path=OUT+"k3.png")
    checks={"title":".greet-title","date":".greet-sub","presence":".presence","event":".tile-event","safe":".tile-safe","clock":".time","weather":".weather","forecast":".day","pills":".roomlabel","quick":".quick","nav_media":'.rail [data-nav="media"]'}
    for k,s in checks.items():
        v=pg.locator(s).first.is_visible(); L(f'[data-hide="{k}"]').click(); h=pg.locator(s).first.is_visible()
        if k not in("forecast",) and not(v and not h): print("PROBLEM",k,v,h)
    L('[data-hide="person.ben"]').click(); L('[data-a="close"]').click(); pg.wait_for_timeout(600); pg.screenshot(path=OUT+"k4.png")
    print("gespeichert:",pg.evaluate("(async()=>{const c=document.querySelector('grundriss-3d-card');const v=(await c._hass.callWS({type:'get',key:'grundriss_3d_ui'})).value;return [v.actions.length,Object.keys(v.hide).length]})()"))
    # neue Karte laedt die gespeicherten Werte
    print("nach Neuladen:",pg.evaluate("(async()=>{const o=document.querySelector('grundriss-3d-card');const n=document.createElement('grundriss-3d-card');n.setConfig(o.config);o.after(n);n.hass=o._hass;await new Promise(r=>setTimeout(r,800));const r=[n.root.querySelectorAll('.action').length,n.root.querySelector('.time').classList.contains('gone')];n.remove();return r})()"))
    # Fehler beim Speichern macht die Aenderung rueckgaengig
    print("Fehlerfall:",pg.evaluate("(async()=>{const c=document.querySelector('grundriss-3d-card');c._hass.callWS=async()=>{throw {code:'x',message:'kaputt'}};await c.changeUi(u=>{u.hide={}});return [c.root.querySelector('.time').classList.contains('gone'),c.root.querySelector('.toast').textContent]})()"))
    print("Meldungen",msgs); b.close()
