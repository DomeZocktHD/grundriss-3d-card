import pathlib
from playwright.sync_api import sync_playwright
DEMO = (pathlib.Path(__file__).parent.parent / "demo/demo.html").resolve().as_uri()
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1280,"height":860}); msgs=[]
    pg.on("pageerror",lambda e:msgs.append("ERR "+str(e)))
    pg.goto(DEMO); pg.wait_for_timeout(1500)
    pg.evaluate("""()=>{const c=document.querySelector('grundriss-3d-card'),h=c._hass,L=(id,n,s)=>({entity_id:id,state:s,attributes:{friendly_name:n}});
      const t={...h.states};
      for(const [id,n,s] of [['lock.heizung_bad_bediensperre','Heizung Bad Bediensperre','unlocked'],['lock.trv_child_lock','TRV Child lock','unlocked'],['lock.wandthermostat','Wandthermostat','unlocked'],['lock.keller','Kellertür','unlocked']])t[id]=L(id,n,s);
      c.hass={...h,states:t,entities:{'lock.wandthermostat':{entity_id:'lock.wandthermostat',device_id:'d1'},'climate.flur':{entity_id:'climate.flur',device_id:'d1'}}}}""")
    pg.wait_for_timeout(300)
    sub=lambda:pg.locator('.tile-safe small').inner_text()
    assert sub()=="Kellertür entriegelt",sub()
    pg.locator('.rail [data-nav="security"]').click(); print(pg.locator('.panel .lockmini').count(),"Schlösser"); assert pg.locator('.panel .lockmini').count()==2
    pg.locator('.rail [data-nav="settings"]').click(); pg.locator('[data-sub="show"]').click(); pg.locator('[data-hide="lock.keller"]').click(); pg.wait_for_timeout(200)
    assert sub()=="Haustür verriegelt",sub()
    assert not msgs,msgs
    print("Bediensperre ok"); b.close()
