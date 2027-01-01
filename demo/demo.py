import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
js=open('../dist/grundriss-3d-card.js').read().replace('</script','<\\/script')
rect=lambda x,y,w,d:[[x,y],[x+w,y],[x+w,y+d],[x,y+d]]
def room(i,n,*r): return {"id":i,"name":n,"points":rect(*r)}
dev=lambda e,x,y,h:{"id":e,"entity":e,"x":x,"y":y,"h":h}
op=lambda i,t,x,y,w,e="",c="":{"id":i,"type":t,"x":x,"y":y,"width":w,"entity":e,"cover":c}
plan={"version":1,"floors":[{"id":"eg","name":"Wohnung","rooms":[{**room("w","Wohnzimmer",0,0,5,4),"area":"wz","hum":"sensor.wz_feuchte"},{**room("k","Küche",5,0,3,4),"temp":"sensor.kueche_temperatur","hum":"sensor.kueche_feuchte"},room("f","Flur",0,4,8,1.4),room("s","Schlafzimmer",0,5.4,4.5,3.6),{**room("b","Bad",4.5,5.4,3.5,3.6),"hum":"sensor.bad_feuchte"},{**room("ga","Garage",9.8,5.4,3.4,3.6),"kind":"garage"},{**room("gd","Garten",9,0,5,4.6),"kind":"garden","temp":"sensor.garten_temperatur","hum":"sensor.garten_feuchte"},{**room("cp","Carport",13.6,5.4,3,3.6),"kind":"carport"},{**room("te","Terrasse",0,-2,5,2),"kind":"terrace"}],
"furniture":[{"id":t+str(x),"type":t,"x":x,"y":y,"w":w,"d":de,"rot":r,"entity":e} for t,x,y,w,de,r,e in [("underfloor",7.2,6.9,0.6,0.6,0,"climate.bad"),("console",3.45,0.35,0.14,0.3,0,"media_player.konsole"),("soundbar",2.85,0.48,0.95,0.1,0,""),("ac",3.9,0.16,0.9,0.22,0,"climate.klima"),("vacuum",0.35,1.3,0.38,0.5,-90,"vacuum.robi"),("coffee",7.65,3.2,0.26,0.38,90,"switch.kaffee2"),("washer",7.6,6.0,0.6,0.6,90,"sensor.waschmaschine"),("standfan",4.0,5.9,0.45,0.45,0,""),("mower",13.4,3.6,0.6,0.85,0,"lawn_mower.maehi"),("bicycle",15.2,7.2,0.5,1.7,0,""),("car",11.5,7.2,1.7,3.2,0,""),("tree",13,1,2,2,0,""),("gardenlamp",10,3.6,0.25,0.25,0,"switch.gartenlicht"),("xmastree",1.0,2.8,1,1,0,"switch.lichterkette"),("rug",2.5,2.4,2,1.4,0,""),("sofa",2.5,3.4,2,0.9,180,""),("coffeetable",2.5,2.3,1,0.6,0,""),("tv",2.9,0.35,1.6,0.45,0,"media_player.tv"),("floorlamp",4.5,0.6,0.45,0.45,0,""),("kitchen",7.6,2.4,2.4,0.6,90,""),("table",5.9,2.6,1.2,0.8,0,""),("bed",1.1,7.3,1.6,2.1,90,""),("wardrobe",4.1,7.6,1.8,0.6,90,""),("bathtub",6.4,8.55,1.7,0.75,180,""),("toilet",4.9,8.5,0.4,0.65,180,"")]],
"openings":[op("g1","garage",11.5,9,2.6,"binary_sensor.garagentor"),op("f1","window",2.2,0,1.8,"binary_sensor.fenster_wz","cover.rollo_wz"),op("f2","window",6.5,0,1.2,"binary_sensor.fenster_kueche"),op("f3","window",2,9,1.4,"binary_sensor.fenster_sz"),op("t1","door",3.8,4,0.9),op("t2","door",6,4,0.9),op("t3","door",2,5.4,0.9),op("t4","door",6,5.4,0.9),{**op("t5","door",0,4.7,0.9,"binary_sensor.haustuer"),"lock":"lock.haustuer"}],
"devices":[dev("light.garage",11.5,6.9,2.2),dev("light.garten",11,2,1.0),dev("light.wohnzimmer",2.6,2,2.2),dev("media_player.wohnzimmer",0.6,0.6,0.9),dev("climate.wohnzimmer",4.6,2.8,1.1),dev("light.kueche",6.5,2,2.2),dev("switch.kaffee",7.4,0.8,1.1),dev("light.flur",4,4.7,2.2),dev("light.schlafzimmer",2.2,7.2,2.2),dev("climate.schlafzimmer",0.5,8,1.1),dev("fan.bad",6.8,7.8,2),dev("light.bad",5.8,6.8,2.2)]}]}
def s(state,name,**a): return {"state":state,"attributes":{"friendly_name":name,**a}}
cl=lambda n,t,c,act:s("heat",n,temperature=t,current_temperature=c,hvac_modes=["off","heat","auto"],hvac_action=act)
lt=lambda st,n,**a:s(st,n,supported_color_modes=["color_temp","xy"],brightness=210,**a)
states={"light.wohnzimmer":lt("on","Licht Wohnzimmer",color_temp_kelvin=2700),"light.kueche":lt("off","Licht Küche"),"light.flur":lt("off","Licht Flur"),"light.schlafzimmer":lt("on","Licht Schlafzimmer",rgb_color=[150,90,255]),"light.bad":lt("off","Licht Bad"),
"media_player.wohnzimmer":s("playing","Lautsprecher",volume_level=0.35,media_title="Demo-Titel",source_list=["Radio","Spotify"],source="Radio"),
"climate.wohnzimmer":cl("Thermostat Wohnzimmer",21.5,20.4,"heating"),"climate.schlafzimmer":cl("Thermostat Schlafzimmer",18,18.6,"idle"),
"switch.kaffee":s("off","Kaffeemaschine"),"light.garage":lt("off","Licht Garage"),"light.garten":lt("off","Licht Garten"),"switch.gartenlicht":s("on","Gartenleuchte"),"binary_sensor.garagentor":s("off","Garagentor",device_class="garage_door"),"sun.sun":s("above_horizon","Sonne"),"weather.zuhause":s("snowy","Zuhause",temperature=-1,humidity=84,supported_features=1),
"person.anna":s("home","Anna"),"person.ben":s("not_home","Ben"),"person.mia":s("home","Mia"),
"calendar.familie":s("off","Familie"),"scene.gemuetlich":s("x","Gemütlich"),"scene.alles_aus":s("x","Alles aus"),"scene.kino":s("x","Kino"),"scene.morgen":s("x","Morgen"),"scene.zuhause":s("x","Bin zuhause"),"scene.nacht":s("x","Gute Nacht"),
"media_player.konsole":s("playing","Spielkonsole"),"sensor.bad_feuchte":s("74","Luftfeuchte Bad",device_class="humidity",unit_of_measurement="%"),"sensor.kueche_temperatur":s("25.6","Temperatur Küche",device_class="temperature",unit_of_measurement="°C"),"sensor.kueche_feuchte":s("36","Luftfeuchte Küche",device_class="humidity",unit_of_measurement="%"),"sensor.garten_temperatur":s("-0.6","Temperatur Garten",device_class="temperature",unit_of_measurement="°C"),"sensor.garten_feuchte":s("81","Luftfeuchte Garten",device_class="humidity",unit_of_measurement="%"),"lock.haustuer":{**s("locked","Haustür",battery_level=78,supported_features=1),"last_changed":"2027-01-01T13:12:00+00:00"},"sensor.wz_temperatur":s("20.4","Temperatur Wohnzimmer",device_class="temperature",unit_of_measurement="°C"),"sensor.wz_feuchte":s("46","Luftfeuchte Wohnzimmer",device_class="humidity",unit_of_measurement="%"),"binary_sensor.wz_bewegung":s("off","Bewegung Wohnzimmer",device_class="motion"),"sensor.wz_batterie":s("88","Sensor Batterie",device_class="battery",unit_of_measurement="%"),"climate.bad":s("heat","Fußbodenheizung Bad",temperature=23,current_temperature=22,hvac_modes=["off","heat"],hvac_action="heating"),"climate.klima":s("cool","Klimaanlage",temperature=22,current_temperature=24,hvac_modes=["off","cool","heat"],hvac_action="cooling"),"vacuum.robi":s("cleaning","Robi"),"switch.kaffee2":s("on","Kaffeevollautomat"),"sensor.waschmaschine":s("412","Waschmaschine Leistung",unit_of_measurement="W"),"lawn_mower.maehi":s("mowing","Mähi"),
"switch.lichterkette":s("on","Lichterkette"),"media_player.tv":s("on","Fernseher"),"fan.bad":s("on","Lüfter Bad",percentage=60),
"cover.rollo_wz":s("open","Rollladen Wohnzimmer",current_position=65),
"binary_sensor.fenster_wz":s("off","Fenster Wohnzimmer",device_class="window"),"binary_sensor.fenster_kueche":s("on","Fenster Küche",device_class="window"),"binary_sensor.fenster_sz":s("off","Fenster Schlafzimmer",device_class="window"),"binary_sensor.haustuer":s("off","Haustür",device_class="door")}
for k,v in states.items(): v['entity_id']=k
mock=r'''
customElements.define("ha-card",class extends HTMLElement{});
const P=ICONS;
customElements.define("ha-icon",class extends HTMLElement{connectedCallback(){const n=this.getAttribute("icon").replace("mdi:","");this.style.display="inline-flex";this.innerHTML=`<svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);fill:currentColor"><path d="${P[n]||P["help-circle-outline"]}"/></svg>`}});
const ENTS={"sensor.wz_temperatur":{entity_id:"sensor.wz_temperatur",area_id:"wz"},"sensor.wz_feuchte":{entity_id:"sensor.wz_feuchte",device_id:"d1"},"binary_sensor.wz_bewegung":{entity_id:"binary_sensor.wz_bewegung",area_id:"wz"},"sensor.wz_batterie":{entity_id:"sensor.wz_batterie",device_id:"d1",entity_category:"diagnostic"}};
let states=STATES, stores={grundriss_3d:PLAN};
const card=document.createElement("grundriss-3d-card"); card.setConfig({height:"100vh",actions:[{name:"Guten Morgen",subtitle:"Licht und Musik",entity:"scene.morgen"},{name:"Ich gehe",subtitle:"Alles aus",entity:"scene.alles_aus"},{name:"Bin zuhause",subtitle:"Flur an, 21 Grad",entity:"scene.zuhause"},{name:"Film",subtitle:"Licht gedimmt",entity:"scene.kino"},{name:"Gute Nacht",subtitle:"Alles aus, 18 Grad",entity:"scene.nacht"}]});
const push=()=>{card.hass={states:{...states},areas:{wz:{area_id:"wz",name:"Wohnzimmer"}},entities:ENTS,devices:{d1:{area_id:"wz"}},user:{is_admin:true,name:"Anna"},themes:{darkMode:matchMedia("(prefers-color-scheme: dark)").matches},
 connection:{subscribeMessage:async(cb,m)=>{if(m.type==="weather/subscribe_forecast"){const c=["snowy","cloudy","partlycloudy","sunny","rainy"];setTimeout(()=>cb({forecast:c.map((x,i)=>({datetime:new Date(Date.now()+i*864e5).toISOString(),condition:x,temperature:i,templow:i-5}))}),50)}return()=>{}}},
 callApi:async()=>{const at=h=>new Date(Date.now()+h*36e5).toISOString();return [{summary:"Neujahrsbrunch bei Oma",start:{dateTime:at(2)}},{summary:"Müllabfuhr Papier",start:{date:at(72).slice(0,10)}}]},
 callWS:async m=>{if(m.type.includes("set_")){stores[m.key]=JSON.parse(JSON.stringify(m.value));return}return {value:stores[m.key]??null}},
 callService:async(d,svc,data)=>{if(d==="lock"){const id=data.entity_id,go=st=>{states[id]={...states[id],state:st,last_changed:new Date().toISOString()};push()};go({lock:"locking",unlock:"unlocking",open:"opening"}[svc]);await new Promise(r=>setTimeout(r,1200));go({lock:"locked",unlock:"unlocked",open:"open"}[svc]);return}
if(d==="scene"&&svc==="apply"){for(const[k,v]of Object.entries(data.entities)){const{state,...at}=v;if("current_position"in at)0;states[k]={...states[k],state,attributes:{...states[k].attributes,...at}}}push();return}
 if(d==="scene"){const set=(p,st)=>Object.keys(states).filter(k=>k.startsWith(p)).forEach(k=>states[k]={...states[k],state:st});const id=data.entity_id;
 if(id==="scene.alles_aus"||id==="scene.nacht"){set("light.","off");set("media_player.","off")}
 if(id==="scene.morgen"){set("light.","on");states["media_player.wohnzimmer"]={...states["media_player.wohnzimmer"],state:"playing"}}
 if(id==="scene.zuhause")states["light.flur"]={...states["light.flur"],state:"on"};
 if(id==="scene.kino"){states["light.wohnzimmer"]={state:"on",attributes:{...states["light.wohnzimmer"].attributes,brightness:50}};states["media_player.tv"]={...states["media_player.tv"],state:"on"}}
 push();return}for(const id of [].concat(data.entity_id)){const o=states[id],a={...o.attributes};let st=o.state;
  if(svc==="toggle"){st=id.startsWith("media")?(st==="off"?"idle":"off"):(st==="on"?"off":"on")}
  if(svc==="turn_off")st="off"; if(svc==="turn_on")st="on";
  if(svc==="media_play_pause")st=st==="playing"?"paused":"playing";
  if("brightness_pct" in data)a.brightness=data.brightness_pct*2.55;
  if("rgb_color" in data)a.rgb_color=data.rgb_color;
  if("color_temp_kelvin" in data){a.color_temp_kelvin=data.color_temp_kelvin;delete a.rgb_color}
  for(const k of ["temperature","volume_level","percentage","source"])if(k in data)a[k]=data[k];
  if("position" in data){a.current_position=data.position;st=data.position?"open":"closed"}
  if(svc==="open_cover"){a.current_position=100;st="open"} if(svc==="close_cover"){a.current_position=0;st="closed"}
  if("hvac_mode" in data)st=data.hvac_mode;
  states[id]={entity_id:id,state:st,attributes:a};} push()}}};
document.body.append(card); push();
window.demoAttr=(id,a)=>{states[id]={...states[id],attributes:{...states[id].attributes,...a}};push()};
window.demoSet=(id,state)=>{states[id]={...states[id],state};push()};
'''.replace("ICONS",open("icons.json").read()).replace("STATES",json.dumps(states)).replace("PLAN",json.dumps(plan))
open('demo.html','w').write(f'<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>3D-Grundriss Demo</title><style>body{{margin:0;background:#fff;color:#1f2933}}@media(prefers-color-scheme:dark){{body{{background:#111418;color:#e5e7eb;--primary-text-color:#e5e7eb;--card-background-color:#1c1f24;--secondary-background-color:#2a2f37;--divider-color:#3b414b;--secondary-text-color:#9ca3af}}}}</style><body><script type="module">{js}\n{mock}</script></body></html>')
