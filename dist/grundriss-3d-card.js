var Bn=()=>Math.random().toString(36).slice(2,9),nt=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Wa=()=>({version:1,floors:[{id:Bn(),name:"Erdgeschoss",rooms:[],openings:[],devices:[],furniture:[]}]});function Ss(s){for(let t of s.floors)t.furniture||=[];return s}var Nt=s=>(s||"").split(".")[0],yr=["light","switch","climate","media_player","cover","fan","lock","vacuum","lawn_mower","binary_sensor","sensor","camera","input_boolean","scene","script","humidifier","siren","valve"],Ii=["on","open","opening","playing","unlocked","cleaning","mowing","heat","cool","heat_cool","auto","dry","fan_only","tilted","gekippt","offen"];function zn(s){return!!s&&["on","open","opening","tilted","gekippt","offen","kipp"].includes(s.state)}var hd=s=>!!s&&["tilted","gekippt","kipp"].includes(s.state),Ga={},ud=s=>Ga=s||{},dd=s=>Ga[s]||null,fd=s=>{let t=String(s||"").trim().toLowerCase();return t?/^[a-z0-9_-]+:[a-z0-9_-]+$/.test(t)?t:/^[a-z0-9-]+$/.test(t)?`mdi:${t}`:null:""};function di(s,t){if(Ga[s])return Ga[s];if(t?.attributes?.icon)return t.attributes.icon;let e=Nt(s),n=t?.attributes?.device_class,i=t&&Ii.includes(t.state);return e==="binary_sensor"?{motion:"mdi:motion-sensor",occupancy:"mdi:motion-sensor",window:"mdi:window-open",door:"mdi:door",smoke:"mdi:smoke-detector",moisture:"mdi:water-alert"}[n]||"mdi:checkbox-blank-circle-outline":e==="sensor"?{temperature:"mdi:thermometer",humidity:"mdi:water-percent",power:"mdi:flash",energy:"mdi:meter-electric",battery:"mdi:battery",illuminance:"mdi:brightness-5",carbon_dioxide:"mdi:molecule-co2",pressure:"mdi:gauge",moisture:"mdi:sprout"}[n]||"mdi:eye":{light:i?"mdi:lightbulb-on":"mdi:lightbulb-outline",switch:"mdi:power-socket-de",climate:"mdi:thermostat",media_player:"mdi:speaker",cover:"mdi:window-shutter",fan:"mdi:fan",lock:i?"mdi:lock-open":"mdi:lock",vacuum:"mdi:robot-vacuum",lawn_mower:"mdi:robot-mower",device_tracker:"mdi:map-marker",water_heater:"mdi:water-boiler",remote:"mdi:remote",button:"mdi:gesture-tap-button",camera:"mdi:cctv",scene:"mdi:palette",script:"mdi:script-text-play",input_boolean:"mdi:toggle-switch",humidifier:"mdi:air-humidifier",siren:"mdi:alarm-light",valve:"mdi:valve"}[e]||"mdi:help-circle-outline"}function $a(s){return{light:2.2,climate:1.1,media_player:.9,camera:2.2,fan:2,vacuum:.2}[Nt(s)]??1.1}function Xa(s){let t=s?.attributes||{};if(t.rgb_color)return t.rgb_color;let e=t.color_temp_kelvin;if(e){let n=Math.min(1,Math.max(0,(e-2200)/4300));return[255,Math.round(170+75*n),Math.round(80+175*n)]}return[255,200,110]}var vr=s=>(s?.attributes?.brightness??255)/255;function ws([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let[a,o]=e[i],[l,c]=e[r];o>t!=c>t&&s<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function br(s){let t=0,e=0,n=0;for(let i=0;i<s.length;i++){let[r,a]=s[i],[o,l]=s[(i+1)%s.length],c=r*l-o*a;t+=c,e+=(r+o)*c,n+=(a+l)*c}return Math.abs(t)<1e-6?s[0]:[e/(3*t),n/(3*t)]}function _n([s,t],[e,n],[i,r]){let a=i-e,o=r-n,l=a*a+o*o||1e-9,c=Math.max(0,Math.min(1,((s-e)*a+(t-n)*o)/l)),u=e+c*a,m=n+c*o;return{x:u,y:m,t:c,dist:Math.hypot(s-u,t-m),len:Math.sqrt(l),angle:Math.atan2(o,a)}}function Li(s){let t=[];for(let n of s.rooms)for(let i=0;i<n.points.length;i++){let r=n.points[i],a=n.points[(i+1)%n.points.length],o=Math.atan2(a[1]-r[1],a[0]-r[0]);o<-1e-6&&(o+=Math.PI),o>=Math.PI-1e-6&&(o-=Math.PI);let l=Math.cos(o),c=Math.sin(o),u=-r[0]*c+r[1]*l,m=r[0]*l+r[1]*c,g=a[0]*l+a[1]*c,p=t.find(f=>Math.abs(f.ang-o)<.01&&Math.abs(f.off-u)<.08);p||t.push(p={ang:o,off:u,ux:l,uy:c,iv:[]}),p.iv.push([Math.min(m,g),Math.max(m,g)])}let e=[];for(let n of t){n.iv.sort((a,o)=>a[0]-o[0]);let i=[];for(let[a,o]of n.iv){let l=i[i.length-1];l&&a<=l[1]+.02?l[1]=Math.max(l[1],o):i.push([a,o])}let r=a=>[a*n.ux-n.off*n.uy,a*n.uy+n.off*n.ux];for(let[a,o]of i)e.push({a:r(a),b:r(o),len:o-a,ang:n.ang})}return e}var pd={room:"Zimmer",garage:"Garage",carport:"Carport",terrace:"Terrasse / Balkon",garden:"Garten",driveway:"Einfahrt / Hof"},an=s=>s.kind||"room",Ae=s=>["room","garage"].includes(an(s)),gr=s=>Math.abs(s.reduce((t,[e,n],i)=>{let[r,a]=s[(i+1)%s.length];return t+e*a-r*n},0))/2;function Ce(s,t){return s.rooms.filter(e=>ws(t,e.points)).sort((e,n)=>Ae(n)-Ae(e)||gr(e.points)-gr(n.points))[0]||null}var z0=["candle","snowman","starlight","pumpkin","pumpkins","ghost","skeleton","cauldron","candlearch","pyramid","adventwreath","reindeer","candycane","icicles","cake","discoball","heart","lantern","firebowl","bats","web"],Va={ceilinglamp:[2.1,1],pendant:[1.42,1],pendantbar:[1.42,1],chandelier:[1.6,1],spots:[2.1,1],tracklight:[2.05,1],walllamp:[1.2,.8],floorlamp:[1.4,1],gardenlamp:[.8,.8],tablelamp:[1,.7],ledstrip:[1,.7],stringlights:[1.6,.7]};function qa(s,t){let e=[],n=(i,r,a=1,o=!1)=>{let l=i.entity&&t[i.entity];if(l?.state!=="on")return;let c=vr(l);e.push({x:i.x,y:i.y,h:r,level:c,color:Xa(l),strength:a,noRays:o})};for(let i of s.devices)(Nt(i.entity)==="light"||i.lamp)&&n(i,Math.min(i.h,2.4));for(let i of s.furniture)Va[i.type]?n(i,...Va[i.type]):z0.includes(i.type)?n(i,.8,.2,!0):i.type==="xmastree"&&n(i,1,.3);for(let i of s.furniture){let r=["tv","walltv","projscreen"].includes(i.type)&&i.entity&&t[i.entity];r&&!["off","standby","unavailable","unknown"].includes(r.state)&&e.push({x:i.x,y:i.y,h:.9,level:.1,color:[120,170,255],strength:.8,noRays:!0})}return e}function md(s,t="auto",e=new Date){if(t==="day")return 1;if(t==="night")return 0;let n=s["sun.sun"];if(n?.attributes.elevation!=null)return Math.max(0,Math.min(1,(n.attributes.elevation+4)/10));if(n)return n.state==="above_horizon"?1:0;let i=e.getHours()+e.getMinutes()/60;return i>=7&&i<18?1:0}function gd(s,t,e,n=()=>!1){let i=0;for(let r of s.openings){if(!t.points.some((c,u)=>_n([r.x,r.y],c,t.points[(u+1)%t.points.length]).dist<.15))continue;let o=r.cover&&e[r.cover],l=o?o.attributes.current_position??(o.state==="closed"?0:100):100;r.type==="window"||n(r)?i=Math.max(i,.08+.92*(l/100)):r.type==="garage"&&(zn(e[r.entity])||o&&l>0)&&(i=Math.max(i,o?l/100:1))}return i}function Es(s,t){if(!s?.area)return[];let{entities:e={},devices:n={},states:i}=t;return Object.values(e).filter(r=>(r.area_id||n[r.device_id]?.area_id)===s.area&&i[r.entity_id]).map(r=>r.entity_id)}function Fc(s,t,e){if(t.ents&&s in t.ents)return t.ents[s];let n=e.entities?.[s];return!n?.hidden&&!n?.entity_category}function xd(s,t){let e=r=>Ce(s,[r.x,r.y])===t,n=t.points,i=r=>n.some((a,o)=>_n([r.x,r.y],a,n[(o+1)%n.length]).dist<.15);return[...s.devices.filter(e).map(r=>r.entity),...s.furniture.filter(e).map(r=>r.entity),...s.openings.filter(i).flatMap(r=>[r.entity,r.cover,r.lock])].filter(Boolean)}function xr(s,t,e){let n=s&&t.states[s];if(!n||["unavailable","unknown"].includes(n.state))return null;let i=n.attributes,r=Nt(s),a=r==="weather"?i[e==="temp"?"temperature":"humidity"]:["climate","water_heater","humidifier"].includes(r)?i[e==="temp"?"current_temperature":"current_humidity"]:n.state,o=a==null||a===""?NaN:Number(a);return Number.isNaN(o)?null:o}function Bc(s,t,e){let n=t.states[s]?.attributes||{},i=Nt(s);return i==="sensor"?n.device_class?n.device_class===(e==="temp"?"temperature":"humidity"):e==="temp"&&["\xB0C","\xB0F"].includes(n.unit_of_measurement):i==="weather"?!0:i==="climate"&&n[e==="temp"?"current_temperature":"current_humidity"]!=null}function _r(s,t,e,n,i=!1){let r=i?"":t[n];return r==="none"?null:r||[e.areas?.[t.area]?.[n==="temp"?"temperature_entity_id":"humidity_entity_id"],...xd(s,t).filter(o=>Nt(o)!=="weather"&&Bc(o,e,n))].find(o=>xr(o,e,n)!=null)||null}function Ya(s,t,e){let n=_r(s,t,e,"temp"),i=_r(s,t,e,"hum");return{temp:xr(n,e,"temp"),hum:xr(i,e,"hum"),ids:[n,i].filter(Boolean)}}function Mr(s,t,e){let n=new Set(xd(s,t)),i=[],r=new Set;for(let a of["temp","hum"]){let o=_r(s,t,e,a);!o||o.startsWith("weather.")||!e.states[o]||(i.push(o),t.ents?.[`@${a}`]!==!1&&o.startsWith("sensor.")&&r.add(o))}return[...new Set([...n,...i,...Es(t,e)])].filter(a=>e.states[a]).map(a=>{let o=r.has(a)?!1:n.has(a)||i.includes(a)||Fc(a,{...t,ents:null},e);return{id:a,standard:o,above:r.has(a),on:t.ents?.[a]??o}})}function Za(s,t,e,n){let i={...s.ents};delete i[t],e!==n&&(i[t]=e),Object.keys(i).length?s.ents=i:delete s.ents}var zc=120,_d=s=>{let t=` (${s.value})`,e=s.textContent;return e.endsWith(t)?e.slice(0,-t.length):e};function Ka(s){if(s.dataset.combo)return;s.dataset.combo="1";let t=s.closest("label")||s,e=t.querySelector?.("span")?.textContent||"Auswahl",n=document.createElement("div");n.className="combo",n.innerHTML=`<button type="button" class="cbtn" aria-haspopup="listbox" aria-expanded="false" aria-label="${nt(e)}"></button><div class="cbox" hidden><input type="search" placeholder="Suchen\u2026" aria-label="${nt(e)} suchen" autocomplete="off"><div class="clist" role="listbox" aria-label="${nt(e)}"></div></div>`,t.after(n),s.hidden=!0;let[i,r]=n.children,a=r.querySelector("input"),o=r.querySelector(".clist"),l=()=>{let g=s.selectedOptions[0];i.innerHTML=`<span>${nt(g?_d(g):"\u2013 keiner \u2013")}</span><i></i>`,i.title=s.value},c=()=>{let g=a.value.toLowerCase().split(/\s+/).filter(Boolean),p="",f=null,_=0;for(let h of s.options){if(g.length&&!h.value)continue;let d=_d(h);if(!g.every(M=>`${d} ${h.value} ${h.parentElement.label||""}`.toLowerCase().includes(M))||++_>zc)continue;let v=h.parentElement.label||"";v!==f&&(f=v,v&&(p+=`<h6>${nt(v)}</h6>`)),p+=`<button type="button" role="option" aria-selected="${h.selected}" class="${h.selected?"active":""}" data-value="${nt(h.value)}"><b>${nt(d)}</b>${/^(entity:)?[a-z_]+\./.test(h.value)?`<small>${nt(h.value.replace("entity:",""))}</small>`:""}</button>`}o.innerHTML=p+(_>zc?`<p>${_-zc} weitere, bitte genauer suchen.</p>`:"")||"<p>Nichts gefunden.</p>"},u=g=>{g&&n.getRootNode().querySelectorAll?.(".combo.open").forEach(p=>p!==n&&p.querySelector(".cbtn").click()),n.classList.toggle("open",g),r.hidden=!g,i.setAttribute("aria-expanded",g),g&&(a.value="",c(),o.scrollTop=Math.max(0,(o.querySelector(".active")?.offsetTop||0)-o.offsetTop-60),a.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"}))},m=g=>{u(!1),i.focus({preventScroll:!0}),g!==s.value&&(s.value=g,l(),s.dispatchEvent(new Event("change",{bubbles:!0})))};i.addEventListener("click",()=>u(r.hidden)),a.addEventListener("input",g=>{g.stopPropagation(),c()}),o.addEventListener("click",g=>{let p=g.target.closest("button");p&&m(p.dataset.value)}),n.addEventListener("click",g=>g.stopPropagation()),n.addEventListener("change",g=>g.stopPropagation()),n.addEventListener("keydown",g=>{let p=[...o.querySelectorAll("button")],f=p.indexOf(n.getRootNode().activeElement);if(g.key==="Escape"&&!r.hidden)u(!1),i.focus();else if(g.key==="ArrowDown"&&!r.hidden)p[Math.min(p.length-1,f+1)]?.focus();else if(g.key==="ArrowUp"&&!r.hidden)(f>0?p[f-1]:a).focus();else if(g.key==="Enter"&&g.target===a)a.value&&p[0]&&m(p[0].dataset.value);else return;g.preventDefault(),g.stopPropagation()}),l()}var $i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hf=0,Rh=1,uf=2;var da=1,df=2,rr=3,qi=0,dn=1,xe=2,xs=0,ar=1,Ch=2,Ph=3,Ih=4,ff=5;var _s=100,pf=101,mf=102,gf=103,xf=104,_f=200,yf=201,vf=202,bf=203,Lh=204,Dh=205,Mf=206,Sf=207,wf=208,Ef=209,Tf=210,Af=211,Rf=212,Cf=213,Pf=214,Fo=0,Bo=1,zo=2,$s=3,Ho=4,Go=5,Vo=6,Wo=7,Ml=0,If=1,Lf=2,ai=0,Nh=1,kh=2,Uh=3,Oh=4,Fh=5,Bh=6,zh=7;var Hh=300,wi=301,Yi=302,fa=303,pa=304,Xs=1e3,ei=1001,$o=1002,Le=1003,Sl=1004;var Gh=1005;var cn=1006,Df=1007;var ys=1008;var mn=1009,Vh=1010,Wh=1011,or=1012,wl=1013,Yn=1014,Dn=1015,Zn=1016,El=1017,Tl=1018,vs=1020,$h=35902,Xh=35899,qh=1021,Yh=1022,Kn=1023,si=1026,oi=1027,Zh=1028,Al=1029,Zi=1030,Rl=1031;var Cl=1033,ma=33776,ga=33777,xa=33778,_a=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,kl=37492,Ul=37496,Ol=37488,Fl=37489,ya=37490,Bl=37491,zl=37808,Hl=37809,Gl=37810,Vl=37811,Wl=37812,$l=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Kl=37818,jl=37819,Jl=37820,Ql=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,va=36285,rc=36286;var kr=2300,Xo=2301,Uo=2302,mh=2303,gh=2400,xh=2401,_h=2402;var Nf=3200;var ac=0,kf=1,Ei="",Pe="srgb",Ur="srgb-linear",Or="linear",ge="srgb";var Oo=7680;var Uf=519,Of=512,Ff=513,Bf=514,Kh=515,zf=516,Hf=517,jh=518,Jh=519,Qh=35044;var tu="300 es",In=2e3,qs=2001;function H0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var G0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(G0.Float16Array=Float16Array);function V0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gf(){let s=Fr("canvas");return s.style.display="block",s}var yd={},Ys=null;function Br(...s){let t="THREE."+s.shift();Ys?Ys("log",t,...s):console.log(t,...s)}function Vf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Vf(s);let t="THREE."+s.shift();if(Ys)Ys("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Bt(...s){s=Vf(s);let t="THREE."+s.shift();if(Ys)Ys("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ni(...s){let t=s.join(" ");t in yd||(yd[t]=!0,zt(...s))}function Wf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $f={[Fo]:Fo,[zo]:Vo,[Ho]:Ho,[$s]:Go,[Bo]:Bo,[Vo]:zo,[Wo]:Wo,[Go]:$s},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,Vs=Math.PI/180,Zs=180/Math.PI;function Ti(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function eu(s,t){return(s%t+t)%t}function W0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function $0(s,t,e){return s!==t?(e-s)/(t-s):0}function Lr(s,t,e){return(1-e)*s+e*t}function X0(s,t,e,n){return Lr(s,t,1-Math.exp(-e*n))}function q0(s,t=1){return t-Math.abs(eu(s,t*2)-t)}function Y0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Z0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function K0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function j0(s,t){return s+Math.random()*(t-s)}function J0(s){return s*(.5-Math.random())}function Q0(s){s!==void 0&&(vd=s);let t=vd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tm(s){return s*Vs}function em(s){return s*Zs}function nm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function im(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ba(s){return Math.pow(2,Math.floor(Math.log2(s)))}function sm(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),m=r((t-n)/2),g=a((t-n)/2),p=r((n-t)/2),f=a((n-t)/2);switch(i){case"XYX":s.set(o*u,l*m,l*g,o*c);break;case"YZY":s.set(l*g,o*u,l*m,o*c);break;case"ZXZ":s.set(l*m,l*g,o*u,o*c);break;case"XZX":s.set(o*u,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*u,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*u,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function iu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var su={DEG2RAD:Vs,RAD2DEG:Zs,generateUUID:Ti,clamp:jt,euclideanModulo:eu,mapLinear:W0,inverseLerp:$0,lerp:Lr,damp:X0,pingpong:q0,smoothstep:Y0,smootherstep:Z0,randInt:K0,randFloat:j0,randFloatSpread:J0,seededRandom:Q0,degToRad:tm,radToDeg:em,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:ba,setQuaternionFromProperEuler:sm,normalize:iu,denormalize:nu},J=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],m=n[i+3],g=r[a+0],p=r[a+1],f=r[a+2],_=r[a+3];if(m!==_||l!==g||c!==p||u!==f){let h=l*g+c*p+u*f+m*_;h<0&&(g=-g,p=-p,f=-f,_=-_,h=-h);let d=1-o;if(h<.9995){let v=Math.acos(h),M=Math.sin(v);d=Math.sin(d*v)/M,o=Math.sin(o*v)/M,l=l*d+g*o,c=c*d+p*o,u=u*d+f*o,m=m*d+_*o}else{l=l*d+g*o,c=c*d+p*o,u=u*d+f*o,m=m*d+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=v,c*=v,u*=v,m*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],m=r[a],g=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+u*m+l*p-c*g,t[e+1]=l*f+u*g+c*m-o*p,t[e+2]=c*f+u*p+o*g-l*m,t[e+3]=u*f-o*m-l*g-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),m=o(r/2),g=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=g*u*m+c*p*f,this._y=c*p*m-g*u*f,this._z=c*u*f+g*p*m,this._w=c*u*m-g*p*f;break;case"YXZ":this._x=g*u*m+c*p*f,this._y=c*p*m-g*u*f,this._z=c*u*f-g*p*m,this._w=c*u*m+g*p*f;break;case"ZXY":this._x=g*u*m-c*p*f,this._y=c*p*m+g*u*f,this._z=c*u*f+g*p*m,this._w=c*u*m-g*p*f;break;case"ZYX":this._x=g*u*m-c*p*f,this._y=c*p*m+g*u*f,this._z=c*u*f-g*p*m,this._w=c*u*m+g*p*f;break;case"YZX":this._x=g*u*m+c*p*f,this._y=c*p*m+g*u*f,this._z=c*u*f-g*p*m,this._w=c*u*m-g*p*f;break;case"XZY":this._x=g*u*m-c*p*f,this._y=c*p*m-g*u*f,this._z=c*u*f+g*p*m,this._w=c*u*m+g*p*f;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],m=e[10],g=n+o+m;if(g>0){let p=.5/Math.sqrt(g+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(u-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*u,this.y=n+l*u+o*c-r*m,this.z=i+l*m+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new k,bd=new bn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],g=n[2],p=n[5],f=n[8],_=i[0],h=i[3],d=i[6],v=i[1],M=i[4],w=i[7],T=i[2],S=i[5],y=i[8];return r[0]=a*_+o*v+l*T,r[3]=a*h+o*M+l*S,r[6]=a*d+o*w+l*y,r[1]=c*_+u*v+m*T,r[4]=c*h+u*M+m*S,r[7]=c*d+u*w+m*y,r[2]=g*_+p*v+f*T,r[5]=g*h+p*M+f*S,r[8]=g*d+p*w+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],m=u*a-o*c,g=o*l-u*r,p=c*r-a*l,f=e*m+n*g+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=m*_,t[1]=(i*c-u*n)*_,t[2]=(o*n-i*a)*_,t[3]=g*_,t[4]=(u*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new Yt,Md=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let s={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ur]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Md,fromXYZ:Sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Md,fromXYZ:Sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),s}var oe=rm();function _i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ts,qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Fr("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Vc(i[a].image)):r.push(Vc(i[a]))}else r=Vc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var om=0,Wc=new k,hn=class s extends $n{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ei,i=ei,r=cn,a=ys,o=Kn,l=mn,c=s.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ti(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Hh;hn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],m=l[8],g=l[1],p=l[5],f=l[9],_=l[2],h=l[6],d=l[10];if(Math.abs(u-g)<.01&&Math.abs(m-_)<.01&&Math.abs(f-h)<.01){if(Math.abs(u+g)<.1&&Math.abs(m+_)<.1&&Math.abs(f+h)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,w=(p+1)/2,T=(d+1)/2,S=(u+g)/4,y=(m+_)/4,E=(f+h)/4;return M>w&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=y/n):w>T?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=S/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=y/r,i=E/r),this.set(n,i,r,e),this}let v=Math.sqrt((h-f)*(h-f)+(m-_)*(m-_)+(g-u)*(g-u));return Math.abs(v)<.001&&(v=1),this.x=(h-f)/v,this.y=(m-_)/v,this.z=(g-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _e=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,u,m,g,p,f,_,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,m,g,p,f,_,h)}set(t,e,n,i,r,a,o,l,c,u,m,g,p,f,_,h){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=m,d[14]=g,d[3]=p,d[7]=f,d[11]=_,d[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let g=a*u,p=a*m,f=o*u,_=o*m;e[0]=l*u,e[4]=-l*m,e[8]=c,e[1]=p+f*c,e[5]=g-_*c,e[9]=-o*l,e[2]=_-g*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let g=l*u,p=l*m,f=c*u,_=c*m;e[0]=g+_*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*m,e[5]=a*u,e[9]=-o,e[2]=p*o-f,e[6]=_+g*o,e[10]=a*l}else if(t.order==="ZXY"){let g=l*u,p=l*m,f=c*u,_=c*m;e[0]=g-_*o,e[4]=-a*m,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*u,e[9]=_-g*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let g=a*u,p=a*m,f=o*u,_=o*m;e[0]=l*u,e[4]=f*c-p,e[8]=g*c+_,e[1]=l*m,e[5]=_*c+g,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let g=a*l,p=a*c,f=o*l,_=o*c;e[0]=l*u,e[4]=_-g*m,e[8]=f*m+p,e[1]=m,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*m+f,e[10]=g-_*m}else if(t.order==="XZY"){let g=a*l,p=a*c,f=o*l,_=o*c;e[0]=l*u,e[4]=-m,e[8]=c*u,e[1]=g*m+_,e[5]=a*u,e[9]=p*m-f,e[2]=f*m-p,e[6]=o*u,e[10]=_*m+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,cm)}lookAt(t,e,n){let i=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Di.crossVectors(n,yn),Di.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Di.crossVectors(n,yn)),Di.normalize(),ja.crossVectors(yn,Di),i[0]=Di.x,i[4]=ja.x,i[8]=yn.x,i[1]=Di.y,i[5]=ja.y,i[9]=yn.y,i[2]=Di.z,i[6]=ja.z,i[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],g=n[9],p=n[13],f=n[2],_=n[6],h=n[10],d=n[14],v=n[3],M=n[7],w=n[11],T=n[15],S=i[0],y=i[4],E=i[8],L=i[12],I=i[1],B=i[5],F=i[9],O=i[13],x=i[2],b=i[6],A=i[10],R=i[14],U=i[3],D=i[7],V=i[11],Q=i[15];return r[0]=a*S+o*I+l*x+c*U,r[4]=a*y+o*B+l*b+c*D,r[8]=a*E+o*F+l*A+c*V,r[12]=a*L+o*O+l*R+c*Q,r[1]=u*S+m*I+g*x+p*U,r[5]=u*y+m*B+g*b+p*D,r[9]=u*E+m*F+g*A+p*V,r[13]=u*L+m*O+g*R+p*Q,r[2]=f*S+_*I+h*x+d*U,r[6]=f*y+_*B+h*b+d*D,r[10]=f*E+_*F+h*A+d*V,r[14]=f*L+_*O+h*R+d*Q,r[3]=v*S+M*I+w*x+T*U,r[7]=v*y+M*B+w*b+T*D,r[11]=v*E+M*F+w*A+T*V,r[15]=v*L+M*O+w*R+T*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],m=t[6],g=t[10],p=t[14],f=t[3],_=t[7],h=t[11],d=t[15],v=l*p-c*g,M=o*p-c*m,w=o*g-l*m,T=a*p-c*u,S=a*g-l*u,y=a*m-o*u;return e*(_*v-h*M+d*w)-n*(f*v-h*T+d*S)+i*(f*M-_*T+d*y)-r*(f*w-_*S+h*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],m=t[9],g=t[10],p=t[11],f=t[12],_=t[13],h=t[14],d=t[15],v=e*o-n*a,M=e*l-i*a,w=e*c-r*a,T=n*l-i*o,S=n*c-r*o,y=i*c-r*l,E=u*_-m*f,L=u*h-g*f,I=u*d-p*f,B=m*h-g*_,F=m*d-p*_,O=g*d-p*h,x=v*O-M*F+w*B+T*I-S*L+y*E;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=(o*O-l*F+c*B)*b,t[1]=(i*F-n*O-r*B)*b,t[2]=(_*y-h*S+d*T)*b,t[3]=(g*S-m*y-p*T)*b,t[4]=(l*I-a*O-c*L)*b,t[5]=(e*O-i*I+r*L)*b,t[6]=(h*w-f*y-d*M)*b,t[7]=(u*y-g*w+p*M)*b,t[8]=(a*F-o*I+c*E)*b,t[9]=(n*I-e*F-r*E)*b,t[10]=(f*S-_*w+d*v)*b,t[11]=(m*w-u*S-p*v)*b,t[12]=(o*L-a*B-l*E)*b,t[13]=(e*B-n*L+i*E)*b,t[14]=(_*M-f*T-h*v)*b,t[15]=(u*T-m*M+g*v)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,m=o+o,g=r*c,p=r*u,f=r*m,_=a*u,h=a*m,d=o*m,v=l*c,M=l*u,w=l*m,T=n.x,S=n.y,y=n.z;return i[0]=(1-(_+d))*T,i[1]=(p+w)*T,i[2]=(f-M)*T,i[3]=0,i[4]=(p-w)*S,i[5]=(1-(g+d))*S,i[6]=(h+v)*S,i[7]=0,i[8]=(f+M)*y,i[9]=(h-v)*y,i[10]=(1-(g+_))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=As.set(i[0],i[1],i[2]).length(),o=As.set(i[4],i[5],i[6]).length(),l=As.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,u=1/o,m=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=m,Hn.elements[9]*=m,Hn.elements[10]*=m,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=In,l=!1){let c=this.elements,u=2*r/(e-t),m=2*r/(n-i),g=(e+t)/(e-t),p=(n+i)/(n-i),f,_;if(l)f=r/(a-r),_=a*r/(a-r);else if(o===In)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===qs)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=In,l=!1){let c=this.elements,u=2/(e-t),m=2/(n-i),g=-(e+t)/(e-t),p=-(n+i)/(n-i),f,_;if(l)f=1/(a-r),_=a/(a-r);else if(o===In)f=-2/(a-r),_=-(a+r)/(a-r);else if(o===qs)f=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new k,Hn=new _e,lm=new k(0,0,0),cm=new k(1,1,1),Di=new k,ja=new k,yn=new k,wd=new _e,Ed=new bn,yi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],m=i[2],g=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hm=0,Td=new k,Rs=new bn,fi=new _e,Ja=new k,Sr=new k,um=new k,dm=new bn,Ad=new k(1,0,0),Rd=new k(0,1,0),Cd=new k(0,0,1),Pd={type:"added"},fm={type:"removed"},Cs={type:"childadded",child:null},$c={type:"childremoved",child:null},Xc=!0,qc=!0,Ge=class s extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new yi,n=new bn,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new Yt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Xc,this.matrixWorldAutoUpdate=qc,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Sr,Ja,this.up):fi.lookAt(Ja,Sr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(fi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),m=a(t.shapes),g=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),g.length>0&&(n.skeletons=g),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc=t}};Ge.DEFAULT_UP=new k(0,1,0);var Ht=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let h=e.getJointPose(_,n),d=this._getHandJoint(c,_);h!==null&&(d.matrix.fromArray(h.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=h.radius),d.visible=h!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],g=u.position.distanceTo(m.position),p=.02,f=.005;c.inputState.pinching&&g>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},is={h:0,s:0,l:0};function Yc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=eu(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yc(a,r,t+1/3),this.g=Yc(a,r,t),this.b=Yc(a,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Xf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return oe.workingToColorSpace(tn.copy(this),t),Math.round(jt(tn.r*255,0,255))*65536+Math.round(jt(tn.g*255,0,255))*256+Math.round(jt(tn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(tn.copy(this),e);let n=tn.r,i=tn.g,r=tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(i-r)/m+(i<r?6:0);break;case i:l=(r-n)/m+2;break;case r:l=(n-i)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Pe){oe.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,i=tn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(is),Gn.s===0&&(Gn.h=is.h),is.s===0&&(is.h=Gn.h);let n=Lr(Gn.h,is.h,e),i=Lr(Gn.s,is.s,e),r=Lr(Gn.l,is.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Dt;Dt.NAMES=Xf;var ls=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new k,pi=new k,Zc=new k,mi=new k,Ps=new k,Is=new k,Id=new k,Kc=new k,jc=new k,Jc=new k,Qc=new we,th=new we,eh=new we,cs=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Vn.subVectors(t,e),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Vn.subVectors(i,e),pi.subVectors(n,e),Zc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(pi),l=Vn.dot(Zc),c=pi.dot(pi),u=pi.dot(Zc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let g=1/m,p=(c*l-o*u)*g,f=(a*u-o*l)*g;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,n),eh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(th,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(t,e,n,i){return Vn.subVectors(n,e),pi.subVectors(t,e),Vn.cross(pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Vn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ps.subVectors(i,n),Is.subVectors(r,n),Kc.subVectors(t,n);let l=Ps.dot(Kc),c=Is.dot(Kc);if(l<=0&&c<=0)return e.copy(n);jc.subVectors(t,i);let u=Ps.dot(jc),m=Is.dot(jc);if(u>=0&&m<=u)return e.copy(i);let g=l*m-u*c;if(g<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ps,a);Jc.subVectors(t,r);let p=Ps.dot(Jc),f=Is.dot(Jc);if(f>=0&&p<=f)return e.copy(r);let _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Is,o);let h=u*f-p*m;if(h<=0&&m-u>=0&&p-f>=0)return Id.subVectors(r,i),o=(m-u)/(m-u+(p-f)),e.copy(i).addScaledVector(Id,o);let d=1/(h+_+g);return a=_*d,o=g*d,e.copy(n).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wr),to.subVectors(this.max,wr),Ls.subVectors(t.a,wr),Ds.subVectors(t.b,wr),Ns.subVectors(t.c,wr),!nh(mm,Ls,Ds,Ns,to)))return!1;Ni.subVectors(Ds,Ls),ki.subVectors(Ns,Ds),ss.subVectors(Ls,Ns);let e=[0,-Ni.z,Ni.y,0,-ki.z,ki.y,0,-ss.z,ss.y,Ni.z,0,-Ni.x,ki.z,0,-ki.x,ss.z,0,-ss.x,-Ni.y,Ni.x,0,-ki.y,ki.x,0,-ss.y,ss.x,0];return nh(e,Ls,Ds,Ns,to)?(eo.crossVectors(Ni,ki),e=[eo.x,eo.y,eo.z],nh(e,Ls,Ds,Ns,to)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new k,new k,new k,new k,new k,new k,new k,new k],Wn=new k,Qa=new Sn,Ls=new k,Ds=new k,Ns=new k,Ni=new k,ki=new k,ss=new k,wr=new k,to=new k,eo=new k,rs=new k,mm=[1,0,0,0,1,0,0,0,1];function nh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){rs.fromArray(s,r);let o=i.x*Math.abs(rs.x)+i.y*Math.abs(rs.y)+i.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ze=new k,no=new J,gm=0,en=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.array)}};var Hr=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=new Sn,Er=new k,ih=new k,Oi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Er,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(ih)),this.expandByPoint(Er.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_m=0,Pn=new _e,sh=new Ge,ks=new k,vn=new Sn,Tr=new Sn,Qn=new k,io=new k,so=new k,le=class s extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(H0(t)?Gr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,vn.min),so.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(io.addVectors(vn.min,Tr.min),so.addVectors(vn.max,Tr.max),vn.expandByPoint(io),vn.expandByPoint(so)):(vn.expandByPoint(Tr.min),vn.expandByPoint(Tr.max))}vn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Qn.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(t,c),Qn.add(ks)),i=Math.max(i,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new k,l[L]=new k;let u=new k,m=new k,g=new k,p=new J,f=new J,_=new J,h=new k,d=new k;function v(L,I,B){c[L]=c[I]=c[B]=1,u.fromBufferAttribute(n,L),m.fromBufferAttribute(n,I),g.fromBufferAttribute(n,B),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,I),_.fromBufferAttribute(r,B),m.sub(u),g.sub(u),f.sub(p),_.sub(p);let F=1/(f.x*_.y-_.x*f.y);isFinite(F)&&(h.copy(m).multiplyScalar(_.y).addScaledVector(g,-f.y).multiplyScalar(F),d.copy(g).multiplyScalar(f.x).addScaledVector(m,-_.x).multiplyScalar(F),o[L].add(h),o[I].add(h),o[B].add(h),l[L].add(d),l[I].add(d),l[B].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,I=M.length;L<I;++L){let B=M[L],F=B.start,O=B.count;for(let x=F,b=Math.min(t.count,F+O);x<b;x+=3)v(t.getX(x+0),t.getX(x+1),t.getX(x+2))}let w=new k,T=new k,S=new k,y=new k;function E(L){S.fromBufferAttribute(i,L),y.copy(S);let I=o[L];w.copy(I),w.sub(S.multiplyScalar(S.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(y.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(y,w).normalize()),T.crossVectors(y,I);let F=T.dot(l[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,F)}for(let L=0,I=n.count;L<I;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,p=n.count;g<p;g++)n.setXYZ(g,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,m=new k;if(t)for(let g=0,p=t.count;g<p;g+=3){let f=t.getX(g+0),_=t.getX(g+1),h=t.getX(g+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,h),u.subVectors(a,r),m.subVectors(i,r),u.cross(m),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,h),o.add(u),l.add(u),c.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let g=0,p=e.count;g<p;g+=3)i.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),u.subVectors(a,r),m.subVectors(i,r),u.cross(m),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,m=o.normalized,g=new c.constructor(l.length*u),p=0,f=0;for(let _=0,h=l.length;_<h;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let d=0;d<u;d++)g[f++]=c[p++]}return new en(g,u,m)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){let g=c[u],p=t(g,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,g=c.length;m<g;m++){let p=c[m];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],m=r[c];for(let g=0,p=m.length;g<p;g++)u.push(m[g].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ko=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ld(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ti()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var on=new k,Vr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.data.array)}},rh=new k,ym=new k,vm=new Yt,ln=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=rh.subVectors(n,e).cross(ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(rh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vm.getNormalMatrix(t),i=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bm=0,Xn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=ar,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new J().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vi=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,Ar=new k,Os=new k,Fs=new k,Bs=new J,Rr=new J,qf=new _e,ro=new k,Cr=new k,ao=new k,Dd=new J,ah=new J,Nd=new J,Fi=class extends Ge{constructor(t=new vi){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ko(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Vr(n,3,0,!1)),Us.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new J(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Fs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;oo(ro.set(-.5,-.5,0),Fs,a,Os,i,r),oo(Cr.set(.5,-.5,0),Fs,a,Os,i,r),oo(ao.set(.5,.5,0),Fs,a,Os,i,r),Dd.set(0,0),ah.set(1,0),Nd.set(1,1);let o=t.ray.intersectTriangle(ro,Cr,ao,!1,Ar);if(o===null&&(oo(Cr.set(-.5,.5,0),Fs,a,Os,i,r),ah.set(0,1),o=t.ray.intersectTriangle(ro,ao,Cr,!1,Ar),o===null))return;let l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:cs.getInterpolation(Ar,ro,Cr,ao,Dd,ah,Nd,new J),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function oo(s,t,e,n,i,r){Bs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Rr.x=r*Bs.x-i*Bs.y,Rr.y=i*Bs.x+r*Bs.y):Rr.copy(Bs),s.copy(t),s.x+=Rr.x,s.y+=Rr.y,s.applyMatrix4(qf)}var xi=new k,oh=new k,lo=new k,co=new k,bi=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){oh.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),u=Math.abs(1-a*a),m,g,p,f;if(u>0)if(m=a*l-o,g=a*o-l,f=r*u,m>=0)if(g>=-f)if(g<=f){let _=1/u;m*=_,g*=_,p=m*(m+a*g+2*o)+g*(a*m+g+2*l)+c}else g=r,m=Math.max(0,-(a*g+o)),p=-m*m+g*(g+2*l)+c;else g=-r,m=Math.max(0,-(a*g+o)),p=-m*m+g*(g+2*l)+c;else g<=-f?(m=Math.max(0,-(-a*r+o)),g=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+g*(g+2*l)+c):g<=f?(m=0,g=Math.min(Math.max(-r,-l),r),p=g*(g+2*l)+c):(m=Math.max(0,-(a*r+o)),g=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+g*(g+2*l)+c);else g=a>0?-r:r,m=Math.max(0,-(a*g+o)),p=-m*m+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),i&&i.copy(oh).addScaledVector(lo,g),p}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,i=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,i=(t.min.x-g.x)*c),u>=0?(r=(t.min.y-g.y)*u,a=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,a=(t.min.y-g.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),m>=0?(o=(t.min.z-g.z)*m,l=(t.max.z-g.z)*m):(o=(t.max.z-g.z)*m,l=(t.min.z-g.z)*m),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=t.x-a.x,g=t.y-a.y,p=t.z-a.z,f=e.x-a.x,_=e.y-a.y,h=e.z-a.z,d=n.x-a.x,v=n.y-a.y,M=n.z-a.z,w=Math.abs(l),T=Math.abs(c),S=Math.abs(u),y,E,L,I,B,F,O,x,b,A,R,U;if(w>=T&&w>=S?(L=l,F=m,b=f,U=d,l>=0?(y=c,E=u,I=g,B=p,O=_,x=h,A=v,R=M):(y=u,E=c,I=p,B=g,O=h,x=_,A=M,R=v)):T>=S?(L=c,F=g,b=_,U=v,c>=0?(y=u,E=l,I=p,B=m,O=h,x=f,A=M,R=d):(y=l,E=u,I=m,B=p,O=f,x=h,A=d,R=M)):(L=u,F=p,b=h,U=M,u>=0?(y=l,E=c,I=m,B=g,O=f,x=_,A=d,R=v):(y=c,E=l,I=g,B=m,O=_,x=f,A=v,R=d)),L===0)return null;let D=y/L,V=E/L,Q=1/L,it=I-D*F,Ct=B-V*F,Y=O-D*b,gt=x-V*b,Et=A-D*U,Ot=R-V*U,yt=Et*gt-Ot*Y,Ft=it*Ot-Ct*Et,Ee=Y*Ct-gt*it;if(i){if(yt<0||Ft<0||Ee<0)return null}else if((yt<0||Ft<0||Ee<0)&&(yt>0||Ft>0||Ee>0))return null;let Gt=yt+Ft+Ee;if(Gt===0)return null;let ee=Q*(yt*F+Ft*b+Ee*U);return(Gt>0?ee<0:ee>0)?null:this.at(ee/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kd=new _e,as=new bi,ho=new Oi,Ud=new k,uo=new k,fo=new k,po=new k,Od=new k,Fd=new k,Bd=new k,mo=new J,go=new J,xo=new J,lh=new we,_o=new we,zd=new k,yo=new k,Kt=class extends Ge{constructor(t=new le,e=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){_o.setScalar(0);for(let c=0,u=a.length;c<u;c++){let m=l[c];m!==0&&(lh.fromBufferAttribute(a[c],e),o?_o.addScaledVector(lh,m):_o.addScaledVector(lh.sub(n),m))}n.add(_o)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(ho.containsPoint(as.origin)===!1&&(as.intersectSphere(ho,Ud)===null||as.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(kd.copy(r).invert(),as.copy(t.ray).applyMatrix4(kd),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,g=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=g.length;f<_;f++){let h=g[f],d=a[h.materialIndex],v=Math.max(h.start,p.start),M=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let w=v,T=M;w<T;w+=3){let S=o.getX(w),y=o.getX(w+1),E=o.getX(w+2);i=vo(this,d,t,n,c,u,m,S,y,E),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=h.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let h=f,d=_;h<d;h+=3){let v=o.getX(h),M=o.getX(h+1),w=o.getX(h+2);i=vo(this,a,t,n,c,u,m,v,M,w),i&&(i.faceIndex=Math.floor(h/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=g.length;f<_;f++){let h=g[f],d=a[h.materialIndex],v=Math.max(h.start,p.start),M=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let w=v,T=M;w<T;w+=3){let S=w,y=w+1,E=w+2;i=vo(this,d,t,n,c,u,m,S,y,E),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=h.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let h=f,d=_;h<d;h+=3){let v=h,M=h+1,w=h+2;i=vo(this,a,t,n,c,u,m,v,M,w),i&&(i.faceIndex=Math.floor(h/3),e.push(i))}}}};function Mm(s,t,e,n,i,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===qi,o),l===null)return null;yo.copy(o),yo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(yo);return c<e.near||c>e.far?null:{distance:c,point:yo.clone(),object:s}}function vo(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,uo),s.getVertexAttribute("position",l,fo),s.getVertexAttribute("position",c,po);let u=Mm(s,t,e,n,uo,fo,po,zd);if(u){let m=new k;cs.getBarycoord(zd,uo,fo,po,m),i&&(s.getVertexAttribute("uv",o,mo),s.getVertexAttribute("uv",l,go),s.getVertexAttribute("uv",c,xo),u.uv=new J().addScaledVector(mo,m.x).addScaledVector(go,m.y).addScaledVector(xo,m.z)),r&&(s.getVertexAttribute("uv1",o,mo),s.getVertexAttribute("uv1",l,go),s.getVertexAttribute("uv1",c,xo),u.uv1=new J().addScaledVector(mo,m.x).addScaledVector(go,m.y).addScaledVector(xo,m.z)),a&&(s.getVertexAttribute("normal",o,Od),s.getVertexAttribute("normal",l,Fd),s.getVertexAttribute("normal",c,Bd),u.normal=new k().addScaledVector(Od,m.x).addScaledVector(Fd,m.y).addScaledVector(Bd,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let g={a:o,b:l,c,normal:new k,materialIndex:0};cs.getNormal(uo,fo,po,g.normal),u.face=g,u.barycoord=m}return u}var jo=class extends hn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Le,u=Le,m,g){super(null,a,o,l,c,u,i,r,m,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=new Oi,Sm=new J(.5,.5),bo=new k,Bi=class{constructor(t=new ln,e=new ln,n=new ln,i=new ln,r=new ln,a=new ln){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],g=r[6],p=r[7],f=r[8],_=r[9],h=r[10],d=r[11],v=r[12],M=r[13],w=r[14],T=r[15];if(i[0].setComponents(c-a,p-u,d-f,T-v).normalize(),i[1].setComponents(c+a,p+u,d+f,T+v).normalize(),i[2].setComponents(c+o,p+m,d+_,T+M).normalize(),i[3].setComponents(c-o,p-m,d-_,T-M).normalize(),n)i[4].setComponents(l,g,h,w).normalize(),i[5].setComponents(c-l,p-g,d-h,T-w).normalize();else if(i[4].setComponents(c-l,p-g,d-h,T-w).normalize(),e===In)i[5].setComponents(c+l,p+g,d+h,T+w).normalize();else if(e===qs)i[5].setComponents(l,g,h,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Sm.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(bo.x=i.normal.x>0?t.max.x:t.min.x,bo.y=i.normal.y>0?t.max.y:t.min.y,bo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hd=new _e,Jo=class s{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Bi),n[i].setFromProjectionMatrix(Hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Bi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var un=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qo=new k,tl=new k,Gd=new _e,Pr=new bi,Mo=new Oi,ch=new k,Vd=new k,Mi=class extends Ge{constructor(t=new le,e=new un){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Qo.fromBufferAttribute(e,i-1),tl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Qo.distanceTo(tl);t.setAttribute("lineDistance",new $t(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;Gd.copy(i).invert(),Pr.copy(t.ray).applyMatrix4(Gd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,g=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=p,h=f-1;_<h;_+=c){let d=u.getX(_),v=u.getX(_+1),M=So(this,t,Pr,l,d,v,_);M&&e.push(M)}if(this.isLineLoop){let _=u.getX(f-1),h=u.getX(p),d=So(this,t,Pr,l,_,h,f-1);d&&e.push(d)}}else{let p=Math.max(0,a.start),f=Math.min(g.count,a.start+a.count);for(let _=p,h=f-1;_<h;_+=c){let d=So(this,t,Pr,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=So(this,t,Pr,l,f-1,p,f-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function So(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Qo.fromBufferAttribute(o,i),tl.fromBufferAttribute(o,r),e.distanceSqToSegment(Qo,tl,ch,Vd)>n)return;ch.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ch);if(!(c<t.near||c>t.far))return{distance:c,point:Vd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Wd=new k,$d=new k,zi=class extends Mi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Wd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wd.distanceTo($d);t.setAttribute("lineDistance",new $t(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wr=class extends Mi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Qs=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xd=new _e,yh=new bi,wo=new Oi,Eo=new k,$r=class extends Ge{constructor(t=new le,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;Xd.copy(i).invert(),yh.copy(t.ray).applyMatrix4(Xd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let g=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=g,_=p;f<_;f++){let h=c.getX(f);Eo.fromBufferAttribute(m,h),qd(Eo,h,l,i,t,e,this)}}else{let g=Math.max(0,a.start),p=Math.min(m.count,a.start+a.count);for(let f=g,_=p;f<_;f++)Eo.fromBufferAttribute(m,f),qd(Eo,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qd(s,t,e,n,i,r,a){let o=yh.distanceSqToPoint(s);if(o<e){let l=new k;yh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends hn{constructor(t=[],e=wi,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ri=class extends hn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends hn{constructor(t,e,n=Yn,i,r,a,o=Le,l=Le,c,u=si,m=1){if(u!==si&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:m};super(g,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends Si{constructor(t,e=Yn,n=wi,i,r,a=Le,o=Le,l,c=si){let u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},be=class s extends le{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],m=[],g=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(m,2));function f(_,h,d,v,M,w,T,S,y,E,L){let I=w/y,B=T/E,F=w/2,O=T/2,x=S/2,b=y+1,A=E+1,R=0,U=0,D=new k;for(let V=0;V<A;V++){let Q=V*B-O;for(let it=0;it<b;it++){let Ct=it*I-F;D[_]=Ct*v,D[h]=Q*M,D[d]=x,c.push(D.x,D.y,D.z),D[_]=0,D[h]=0,D[d]=S>0?1:-1,u.push(D.x,D.y,D.z),m.push(it/y),m.push(1-V/E),R+=1}}for(let V=0;V<E;V++)for(let Q=0;Q<y;Q++){let it=g+Q+b*V,Ct=g+Q+b*(V+1),Y=g+(Q+1)+b*(V+1),gt=g+(Q+1)+b*V;l.push(it,Ct,gt),l.push(Ct,Y,gt),U+=6}o.addGroup(p,U,L),p+=U,g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zr=class s extends le{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,m=Math.PI/2*t,g=e,p=2*m+g,f=n*2+r,_=i+1,h=new k,d=new k;for(let v=0;v<=f;v++){let M=0,w=0,T=0,S=0;if(v<=n){let L=v/n,I=L*Math.PI/2;w=-u-t*Math.cos(I),T=t*Math.sin(I),S=-t*Math.cos(I),M=L*m}else if(v<=n+r){let L=(v-n)/r;w=-u+L*e,T=t,S=0,M=m+L*g}else{let L=(v-n-r)/n,I=L*Math.PI/2;w=u+t*Math.sin(I),T=t*Math.cos(I),S=t*Math.sin(I),M=m+g+L*m}let y=Math.max(0,Math.min(1,M/p)),E=0;v===0?E=-.5/i:v===f&&(E=.5/i);for(let L=0;L<=i;L++){let I=L/i,B=I*Math.PI*2,F=Math.sin(B),O=Math.cos(B);d.x=-T*O,d.y=w,d.z=T*F,o.push(d.x,d.y,d.z),h.set(-T*O,S,T*F),h.normalize(),l.push(h.x,h.y,h.z),c.push(I+E,y)}if(v>0){let L=(v-1)*_;for(let I=0;I<i;I++){let B=L+I,F=L+I+1,O=v*_+I,x=v*_+I+1;a.push(B,F,O),a.push(F,x,O)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Hi=class s extends le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,u=new J;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,g=3;m<=e;m++,g+=3){let p=n+m/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[g]/t+1)/2,u.y=(a[g+1]/t+1)/2,l.push(u.x,u.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ve=class s extends le{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],m=[],g=[],p=[],f=0,_=[],h=n/2,d=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(p,2));function v(){let w=new k,T=new k,S=0,y=(e-t)/n;for(let E=0;E<=r;E++){let L=[],I=E/r,B=I*(e-t)+t;for(let F=0;F<=i;F++){let O=F/i,x=O*l+o,b=Math.sin(x),A=Math.cos(x);T.x=B*b,T.y=-I*n+h,T.z=B*A,m.push(T.x,T.y,T.z),w.set(b,y,A).normalize(),g.push(w.x,w.y,w.z),p.push(O,1-I),L.push(f++)}_.push(L)}for(let E=0;E<i;E++)for(let L=0;L<r;L++){let I=_[L][E],B=_[L+1][E],F=_[L+1][E+1],O=_[L][E+1];(t>0||L!==0)&&(u.push(I,B,O),S+=3),(e>0||L!==r-1)&&(u.push(B,F,O),S+=3)}c.addGroup(d,S,0),d+=S}function M(w){let T=f,S=new J,y=new k,E=0,L=w===!0?t:e,I=w===!0?1:-1;for(let F=1;F<=i;F++)m.push(0,h*I,0),g.push(0,I,0),p.push(.5,.5),f++;let B=f;for(let F=0;F<=i;F++){let x=F/i*l+o,b=Math.cos(x),A=Math.sin(x);y.x=L*A,y.y=h*I,y.z=L*b,m.push(y.x,y.y,y.z),g.push(0,I,0),S.x=b*.5+.5,S.y=A*.5*I+.5,p.push(S.x,S.y),f++}for(let F=0;F<i;F++){let O=T+F,x=B+F;w===!0?u.push(x,x+1,O):u.push(x+1,x,O),E+=3}c.addGroup(d,E,w===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},We=class s extends Ve{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class s extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new k,w=new k,T=new k;for(let S=0;S<e.length;S+=3)p(e[S+0],M),p(e[S+1],w),p(e[S+2],T),l(M,w,T,v)}function l(v,M,w,T){let S=T+1,y=[];for(let E=0;E<=S;E++){y[E]=[];let L=v.clone().lerp(w,E/S),I=M.clone().lerp(w,E/S),B=S-E;for(let F=0;F<=B;F++)F===0&&E===S?y[E][F]=L:y[E][F]=L.clone().lerp(I,F/B)}for(let E=0;E<S;E++)for(let L=0;L<2*(S-E)-1;L++){let I=Math.floor(L/2);L%2===0?(g(y[E][I+1]),g(y[E+1][I]),g(y[E][I])):(g(y[E][I+1]),g(y[E+1][I+1]),g(y[E+1][I]))}}function c(v){let M=new k;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(v),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function u(){let v=new k;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let w=h(v)/2/Math.PI+.5,T=d(v)/Math.PI+.5;a.push(w,1-T)}f(),m()}function m(){for(let v=0;v<a.length;v+=6){let M=a[v+0],w=a[v+2],T=a[v+4],S=Math.max(M,w,T),y=Math.min(M,w,T);S>.9&&y<.1&&(M<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function g(v){r.push(v.x,v.y,v.z)}function p(v,M){let w=v*3;M.x=t[w+0],M.y=t[w+1],M.z=t[w+2]}function f(){let v=new k,M=new k,w=new k,T=new k,S=new J,y=new J,E=new J;for(let L=0,I=0;L<r.length;L+=9,I+=6){v.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),w.set(r[L+6],r[L+7],r[L+8]),S.set(a[I+0],a[I+1]),y.set(a[I+2],a[I+3]),E.set(a[I+4],a[I+5]),T.copy(v).add(M).add(w).divideScalar(3);let B=h(T);_(S,I+0,v,B),_(y,I+2,M,B),_(E,I+4,w,B)}}function _(v,M,w,T){T<0&&v.x===1&&(a[M]=v.x-1),w.x===0&&w.z===0&&(a[M]=T/2/Math.PI+.5)}function h(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var To=new k,Ao=new k,hh=new k,Ro=new cs,jr=class extends le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Vs*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],m=new Array(3),g=new Map,p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:h,c:d}=Ro;if(_.fromBufferAttribute(o,c[0]),h.fromBufferAttribute(o,c[1]),d.fromBufferAttribute(o,c[2]),Ro.getNormal(hh),m[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,m[1]=`${Math.round(h.x*i)},${Math.round(h.y*i)},${Math.round(h.z*i)}`,m[2]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let v=0;v<3;v++){let M=(v+1)%3,w=m[v],T=m[M],S=Ro[u[v]],y=Ro[u[M]],E=`${w}_${T}`,L=`${T}_${w}`,I=g.get(L);I?(hh.dot(I.normal)<=r&&(p.push(S.x,S.y,S.z),p.push(y.x,y.y,y.z)),g.set(L,null)):g.has(E)||g.set(E,{index0:c[v],index1:c[M],normal:hh.clone()})}}for(let f of g.values())if(f){let{index0:_,index1:h}=f;To.fromBufferAttribute(o,_),Ao.fromBufferAttribute(o,h),p.push(To.x,To.y,To.z),p.push(Ao.x,Ao.y,Ao.z)}this.setAttribute("position",new $t(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],g=n[i+1]-u,p=(a-u)/g;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new J:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,i=[],r=[],a=[],o=new k,l=new _e;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),m=Math.abs(i[0].y),g=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),g<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(jt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends wn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new J){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),g=l-this.aX,p=c-this.aY;l=g*u-p*m+this.aX,c=g*m+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends tr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,m){let g=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+m)+(l-o)/m;g*=u,p*=u,i(a,o,g,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Yd=new k,Zd=new k,uh=new ru,dh=new ru,fh=new ru,nl=class extends wn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Zd.subVectors(i[0],i[1]).add(i[0]),c=Zd);let m=i[o%r],g=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Yd.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Yd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(m),p),_=Math.pow(m.distanceToSquared(g),p),h=Math.pow(g.distanceToSquared(u),p);_<1e-4&&(_=1),f<1e-4&&(f=_),h<1e-4&&(h=_),uh.initNonuniformCatmullRom(c.x,m.x,g.x,u.x,f,_,h),dh.initNonuniformCatmullRom(c.y,m.y,g.y,u.y,f,_,h),fh.initNonuniformCatmullRom(c.z,m.z,g.z,u.z,f,_,h)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,m.x,g.x,u.x,this.tension),dh.initCatmullRom(c.y,m.y,g.y,u.y,this.tension),fh.initCatmullRom(c.z,m.z,g.z,u.z,this.tension));return n.set(uh.calc(l),dh.calc(l),fh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kd(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function wm(s,t){let e=1-s;return e*e*t}function Em(s,t){return 2*(1-s)*s*t}function Tm(s,t){return s*s*t}function Dr(s,t,e,n){return wm(s,t)+Em(s,e)+Tm(s,n)}function Am(s,t){let e=1-s;return e*e*e*t}function Rm(s,t){let e=1-s;return 3*e*e*s*t}function Cm(s,t){return 3*(1-s)*s*s*t}function Pm(s,t){return s*s*s*t}function Nr(s,t,e,n,i){return Am(s,t)+Rm(s,e)+Cm(s,n)+Pm(s,i)}var Jr=class extends wn{constructor(t=new J,e=new J,n=new J,i=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new J){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,i.x,r.x,a.x,o.x),Nr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends wn{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,i.x,r.x,a.x,o.x),Nr(t,i.y,r.y,a.y,o.y),Nr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends wn{constructor(t=new J,e=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends wn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends wn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,i.x,r.x,a.x),Dr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends wn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,i.x,r.x,a.x),Dr(t,i.y,r.y,a.y),Dr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new J){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],m=i[a>i.length-3?i.length-1:a+2];return n.set(Kd(o,l.x,c.x,u.x,m.x),Kd(o,l.y,c.y,u.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new J().fromArray(i))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:nl,CubicBezierCurve:Jr,CubicBezierCurve3:il,EllipseCurve:tr,LineCurve:Qr,LineCurve3:sl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:rl,SplineCurve:ea}),al=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new vh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},hs=class extends al{constructor(t){super(),this.type="Path",this.currentPoint=new J,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qr(this.currentPoint.clone(),new J(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ta(this.currentPoint.clone(),new J(t,e),new J(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Jr(this.currentPoint.clone(),new J(t,e),new J(n,i),new J(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new tr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nn=class extends hs{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new hs().fromJSON(i))}return this}};function Im(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Yf(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Um(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,m=l;for(let g=e;g<i;g+=e){let p=s[g],f=s[g+1];p<o&&(o=p),f<l&&(l=f),p>u&&(u=p),f>m&&(m=f)}c=Math.max(u-o,m-l),c=c!==0?32767/c:0}return na(r,a,e,o,l,c,0),a}function Yf(s,t,e,n,i){let r;if(i===qm(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=jd(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=jd(a/n|0,s[a],s[a+1],r);return r&&er(r,r.next)&&(sa(r),r=r.next),r}function us(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(er(e,e.next)||Ie(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function na(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Hm(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Dm(s,n,i,r):Lm(s)){t.push(l.i,s.i,c.i),sa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Nm(us(s),t),na(s,t,e,n,i,r,2)):a===2&&km(s,t,e,n,i,r):na(us(s),t,e,n,i,r,1);break}}}function Lm(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),m=Math.min(o,l,c),g=Math.max(i,r,a),p=Math.max(o,l,c),f=n.next;for(;f!==t;){if(f.x>=u&&f.x<=g&&f.y>=m&&f.y<=p&&Ir(i,o,r,l,a,c,f.x,f.y)&&Ie(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Dm(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ie(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,m=r.y,g=a.y,p=Math.min(o,l,c),f=Math.min(u,m,g),_=Math.max(o,l,c),h=Math.max(u,m,g),d=bh(p,f,t,e,n),v=bh(_,h,t,e,n),M=s.prevZ,w=s.nextZ;for(;M&&M.z>=d&&w&&w.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=f&&M.y<=h&&M!==i&&M!==a&&Ir(o,u,l,m,c,g,M.x,M.y)&&Ie(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=p&&w.x<=_&&w.y>=f&&w.y<=h&&w!==i&&w!==a&&Ir(o,u,l,m,c,g,w.x,w.y)&&Ie(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=_&&M.y>=f&&M.y<=h&&M!==i&&M!==a&&Ir(o,u,l,m,c,g,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=_&&w.y>=f&&w.y<=h&&w!==i&&w!==a&&Ir(o,u,l,m,c,g,w.x,w.y)&&Ie(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Nm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!er(n,i)&&Kf(n,e,e.next,i)&&ia(n,i)&&ia(i,n)&&(t.push(n.i,e.i,i.i),sa(e),sa(e.next),e=s=i),e=e.next}while(e!==s);return us(e)}function km(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wm(a,o)){let l=jf(a,o);a=us(a,a.next),l=us(l,l.next),na(a,t,e,n,i,r,0),na(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Um(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Yf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Vm(c))}i.sort(Om);for(let r=0;r<i.length;r++)e=Fm(i[r],e);return e}function Om(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Fm(s,t){let e=Bm(s,t);if(!e)return t;let n=jf(e,s);return us(n,n.next),us(e,e.next)}function Bm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(er(s,e))return e;do{if(er(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let m=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Zf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let m=Math.abs(i-e.y)/(n-e.x);ia(e,s)&&(m<u||m===u&&(e.x>a.x||e.x===a.x&&zm(a,e)))&&(a=e,u=m)}e=e.next}while(e!==o);return a}function zm(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function Hm(s,t,e,n){let i=s;do i.z===0&&(i.z=bh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Gm(i)}function Gm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function bh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Vm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Zf(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Ir(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Zf(s,t,e,n,i,r,a,o)}function Wm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!$m(s,t)&&(ia(s,t)&&ia(t,s)&&Xm(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||er(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function er(s,t){return s.x===t.x&&s.y===t.y}function Kf(s,t,e,n){let i=Po(Ie(s,t,e)),r=Po(Ie(s,t,n)),a=Po(Ie(e,n,s)),o=Po(Ie(e,n,t));return!!(i!==r&&a!==o||i===0&&Co(s,e,t)||r===0&&Co(s,n,t)||a===0&&Co(e,s,n)||o===0&&Co(e,t,n))}function Co(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Po(s){return s>0?1:s<0?-1:0}function $m(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Kf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ia(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function Xm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function jf(s,t){let e=Mh(s.i,s.x,s.y),n=Mh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jd(s,t,e,n){let i=Mh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function sa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Sh=class{static triangulate(t,e,n=2){return Im(t,e,n)}},ii=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Jd(t),Qd(n,t);let a=t.length;e.forEach(Jd);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Qd(n,e[l]);let o=Sh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Qd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var En=class s extends le{constructor(t=new nn([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,h=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ym,M,w=!1,T,S,y,E;if(d){M=d.getSpacedPoints(u),w=!0,g=!1;let et=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(u,et),S=new k,y=new k,E=new k}g||(h=0,p=0,f=0,_=0);let L=o.extractPoints(c),I=L.shape,B=L.holes;!ii.isClockWise(I)&&(I=I.reverse());for(let et=0,ut=B.length;et<ut;et++){let lt=B[et];ii.isClockWise(lt)&&(B[et]=lt.reverse())}function O(et){let lt=10000000000000001e-36,wt=et[0];for(let xt=1;xt<=et.length;xt++){let Zt=xt%et.length,Lt=et[Zt],ne=Lt.x-wt.x,re=Lt.y-wt.y,de=ne*ne+re*re,G=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(wt.x),Math.abs(wt.y)),Fe=lt*G*G;if(de<=Fe){et.splice(Zt,1),xt--;continue}wt=Lt}}O(I),B.forEach(O);let x=B.length,b=I;for(let et=0;et<x;et++){let ut=B[et];I=I.concat(ut)}function A(et,ut,lt){return ut||Bt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ut,lt)}let R=I.length;function U(et,ut,lt){let wt,xt,Zt,Lt=et.x-ut.x,ne=et.y-ut.y,re=lt.x-et.x,de=lt.y-et.y,G=Lt*Lt+ne*ne,Fe=Lt*de-ne*re;if(Math.abs(Fe)>Number.EPSILON){let ie=Math.sqrt(G),ye=Math.sqrt(re*re+de*de),ct=ut.x-ne/ie,Ne=ut.y+Lt/ie,Vt=lt.x-de/ye,qt=lt.y+re/ye,N=((Vt-ct)*de-(qt-Ne)*re)/(Lt*de-ne*re);wt=ct+Lt*N-et.x,xt=Ne+ne*N-et.y;let C=wt*wt+xt*xt;if(C<=2)return new J(wt,xt);Zt=Math.sqrt(C/2)}else{let ie=!1;Lt>Number.EPSILON?re>Number.EPSILON&&(ie=!0):Lt<-Number.EPSILON?re<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(de)&&(ie=!0),ie?(wt=-ne,xt=Lt,Zt=Math.sqrt(G)):(wt=Lt,xt=ne,Zt=Math.sqrt(G/2))}return new J(wt/Zt,xt/Zt)}let D=[];for(let et=0,ut=b.length,lt=ut-1,wt=et+1;et<ut;et++,lt++,wt++)lt===ut&&(lt=0),wt===ut&&(wt=0),D[et]=U(b[et],b[lt],b[wt]);let V=[],Q,it=D.concat();for(let et=0,ut=x;et<ut;et++){let lt=B[et];Q=[];for(let wt=0,xt=lt.length,Zt=xt-1,Lt=wt+1;wt<xt;wt++,Zt++,Lt++)Zt===xt&&(Zt=0),Lt===xt&&(Lt=0),Q[wt]=U(lt[wt],lt[Zt],lt[Lt]);V.push(Q),it=it.concat(Q)}let Ct;if(h===0)Ct=ii.triangulateShape(b,B);else{let et=[],ut=[];for(let lt=0;lt<h;lt++){let wt=lt/h,xt=p*Math.cos(wt*Math.PI/2),Zt=f*Math.sin(wt*Math.PI/2)+_;for(let Lt=0,ne=b.length;Lt<ne;Lt++){let re=A(b[Lt],D[Lt],Zt);Ft(re.x,re.y,-xt),wt===0&&et.push(re)}for(let Lt=0,ne=x;Lt<ne;Lt++){let re=B[Lt];Q=V[Lt];let de=[];for(let G=0,Fe=re.length;G<Fe;G++){let ie=A(re[G],Q[G],Zt);Ft(ie.x,ie.y,-xt),wt===0&&de.push(ie)}wt===0&&ut.push(de)}}Ct=ii.triangulateShape(et,ut)}let Y=Ct.length,gt=f+_;for(let et=0;et<R;et++){let ut=g?A(I[et],it[et],gt):I[et];w?(y.copy(T.normals[0]).multiplyScalar(ut.x),S.copy(T.binormals[0]).multiplyScalar(ut.y),E.copy(M[0]).add(y).add(S),Ft(E.x,E.y,E.z)):Ft(ut.x,ut.y,0)}for(let et=1;et<=u;et++)for(let ut=0;ut<R;ut++){let lt=g?A(I[ut],it[ut],gt):I[ut];w?(y.copy(T.normals[et]).multiplyScalar(lt.x),S.copy(T.binormals[et]).multiplyScalar(lt.y),E.copy(M[et]).add(y).add(S),Ft(E.x,E.y,E.z)):Ft(lt.x,lt.y,m/u*et)}for(let et=h-1;et>=0;et--){let ut=et/h,lt=p*Math.cos(ut*Math.PI/2),wt=f*Math.sin(ut*Math.PI/2)+_;for(let xt=0,Zt=b.length;xt<Zt;xt++){let Lt=A(b[xt],D[xt],wt);Ft(Lt.x,Lt.y,m+lt)}for(let xt=0,Zt=B.length;xt<Zt;xt++){let Lt=B[xt];Q=V[xt];for(let ne=0,re=Lt.length;ne<re;ne++){let de=A(Lt[ne],Q[ne],wt);w?Ft(de.x,de.y+M[u-1].y,M[u-1].x+lt):Ft(de.x,de.y,m+lt)}}}Et(),Ot();function Et(){let et=i.length/3;if(g){let ut=0,lt=R*ut;for(let wt=0;wt<Y;wt++){let xt=Ct[wt];Ee(xt[2]+lt,xt[1]+lt,xt[0]+lt)}ut=u+h*2,lt=R*ut;for(let wt=0;wt<Y;wt++){let xt=Ct[wt];Ee(xt[0]+lt,xt[1]+lt,xt[2]+lt)}}else{for(let ut=0;ut<Y;ut++){let lt=Ct[ut];Ee(lt[2],lt[1],lt[0])}for(let ut=0;ut<Y;ut++){let lt=Ct[ut];Ee(lt[0]+R*u,lt[1]+R*u,lt[2]+R*u)}}n.addGroup(et,i.length/3-et,0)}function Ot(){let et=i.length/3,ut=0;yt(b,ut),ut+=b.length;for(let lt=0,wt=B.length;lt<wt;lt++){let xt=B[lt];yt(xt,ut),ut+=xt.length}n.addGroup(et,i.length/3-et,1)}function yt(et,ut){let lt=et.length;for(;--lt>=0;){let wt=lt,xt=lt-1;xt<0&&(xt=et.length-1);for(let Zt=0,Lt=u+h*2;Zt<Lt;Zt++){let ne=R*Zt,re=R*(Zt+1),de=ut+wt+ne,G=ut+xt+ne,Fe=ut+xt+re,ie=ut+wt+re;Gt(de,G,Fe,ie)}}}function Ft(et,ut,lt){l.push(et),l.push(ut),l.push(lt)}function Ee(et,ut,lt){ee(et),ee(ut),ee(lt);let wt=i.length/3,xt=v.generateTopUV(n,i,wt-3,wt-2,wt-1);ce(xt[0]),ce(xt[1]),ce(xt[2])}function Gt(et,ut,lt,wt){ee(et),ee(ut),ee(wt),ee(ut),ee(lt),ee(wt);let xt=i.length/3,Zt=v.generateSideWallUV(n,i,xt-6,xt-3,xt-2,xt-1);ce(Zt[0]),ce(Zt[1]),ce(Zt[3]),ce(Zt[1]),ce(Zt[2]),ce(Zt[3])}function ee(et){i.push(l[et*3+0]),i.push(l[et*3+1]),i.push(l[et*3+2])}function ce(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vh[i.type]().fromJSON(i)),new s(n,t.options)}},Ym={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new J(r,a),new J(o,l),new J(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],m=t[n*3+2],g=t[i*3],p=t[i*3+1],f=t[i*3+2],_=t[r*3],h=t[r*3+1],d=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new J(a,1-l),new J(c,1-m),new J(g,1-f),new J(_,1-d)]:[new J(o,1-l),new J(u,1-m),new J(p,1-f),new J(h,1-d)]}};function Zm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qn=class s extends Kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ds=class s extends le{constructor(t=[new J(0,-.5),new J(.5,0),new J(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=jt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,m=new k,g=new J,p=new k,f=new k,_=new k,h=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:h=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-h,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:h=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-h,p.z=d*0,f.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(f)}for(let v=0;v<=e;v++){let M=n+v*u*i,w=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*w,m.y=t[S].y,m.z=t[S].x*T,a.push(m.x,m.y,m.z),g.x=v/e,g.y=S/(t.length-1),o.push(g.x,g.y);let y=l[3*S+0]*w,E=l[3*S+1],L=l[3*S+0]*T;c.push(y,E,L)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let w=M+v*t.length,T=w,S=w+t.length,y=w+t.length+1,E=w+1;r.push(T,S,E),r.push(y,E,S)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ra=class s extends Kr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ue=class s extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,m=t/o,g=e/l,p=[],f=[],_=[],h=[];for(let d=0;d<u;d++){let v=d*g-a;for(let M=0;M<c;M++){let w=M*m-r;f.push(w,-v,0),_.push(0,0,1),h.push(M/o),h.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let M=v+c*d,w=v+c*(d+1),T=v+1+c*(d+1),S=v+1+c*d;p.push(M,w,S),p.push(w,T,S)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},fs=class s extends le{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],m=t,g=(e-t)/i,p=new k,f=new J;for(let _=0;_<=i;_++){for(let h=0;h<=n;h++){let d=r+h/n*a;p.x=m*Math.cos(d),p.y=m*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,u.push(f.x,f.y)}m+=g}for(let _=0;_<i;_++){let h=_*(n+1);for(let d=0;d<n;d++){let v=d+h,M=v,w=v+n+1,T=v+n+2,S=v+1;o.push(M,w,S),o.push(w,T,S)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ps=class s extends le{constructor(t=new nn([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(i,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function c(u){let m=i.length/3,g=u.extractPoints(e),p=g.shape,f=g.holes;ii.isClockWise(p)===!1&&(p=p.reverse());for(let h=0,d=f.length;h<d;h++){let v=f[h];ii.isClockWise(v)===!0&&(f[h]=v.reverse())}let _=ii.triangulateShape(p,f);for(let h=0,d=f.length;h<d;h++){let v=f[h];p=p.concat(v)}for(let h=0,d=p.length;h<d;h++){let v=p[h];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let h=0,d=_.length;h<d;h++){let v=_[h],M=v[0]+m,w=v[1]+m,T=v[2]+m;n.push(M,w,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Km(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Km(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ue=class s extends le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],m=new k,g=new k,p=[],f=[],_=[],h=[];for(let d=0;d<=n;d++){let v=[],M=d/n,w=a+M*o,T=t*Math.cos(w),S=Math.sqrt(t*t-T*T),y=0;d===0&&a===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let L=E/e,I=i+L*r;m.x=-S*Math.cos(I),m.y=T,m.z=S*Math.sin(I),f.push(m.x,m.y,m.z),g.copy(m).normalize(),_.push(g.x,g.y,g.z),h.push(L+y,1-M),v.push(c++)}u.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let M=u[d][v+1],w=u[d][v],T=u[d+1][v],S=u[d+1][v+1];(d!==0||a>0)&&p.push(M,w,S),(d!==n-1||l<Math.PI)&&p.push(w,T,S)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var De=class s extends le{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],m=[],g=new k,p=new k,f=new k;for(let _=0;_<=n;_++){let h=a+_/n*o;for(let d=0;d<=i;d++){let v=d/i*r;p.x=(t+e*Math.cos(h))*Math.cos(v),p.y=(t+e*Math.cos(h))*Math.sin(v),p.z=e*Math.sin(h),c.push(p.x,p.y,p.z),g.x=t*Math.cos(v),g.y=t*Math.sin(v),f.subVectors(p,g).normalize(),u.push(f.x,f.y,f.z),m.push(d/i),m.push(_/n)}}for(let _=1;_<=n;_++)for(let h=1;h<=i;h++){let d=(i+1)*_+h-1,v=(i+1)*(_-1)+h-1,M=(i+1)*(_-1)+h,w=(i+1)*_+h;l.push(d,v,w),l.push(v,M,w)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(tf(i))i.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(tf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function sn(s){let t={};for(let e=0;e<s.length;e++){let n=bs(s[e]);for(let i in n)t[i]=n[i]}return t}function tf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function au(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Jf={clone:bs,merge:sn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(i.value);break;case"v2":this.uniforms[n].value=new J().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pn=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ll=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Io(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Gi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends Gi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case xh:r=t,o=2*e-n;break;case _h:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:a=t,l=2*n-e;break;case _h:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),_=f*f,h=_*f,d=-g*h+2*g*_-g*f,v=(1+g)*h+(-1.5-2*g)*_+(-.5+g)*f+1,M=(-1-p)*h+(1.5+p)*_+.5*f,w=p*h-p*_;for(let T=0;T!==o;++T)r[T]=d*a[u+T]+v*a[c+T]+M*a[l+T]+w*a[m+T];return r}},ul=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),m=1-u;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*u;return r}},dl=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends Gi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let f=(n-e)/(i-e),_=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*_+a[l+h]*f;return r}let g=o*2,p=t-1;for(let f=0;f!==o;++f){let _=a[c+f],h=a[l+f],d=p*g+f*2,v=m[d],M=m[d+1],w=t*g+f*2,T=u[w],S=u[w+1],y=eg(n,e,v,T,i);r[f]=Qf(y,_,M,S,h)}return r}};function Qf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function tg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function eg(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Qf(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=tg(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Io(t.settings)&&(n.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Io(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Io(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&V0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let m=o*n,g=m-n,p=m+n;for(let f=0;f!==n;++f){let _=e[m+f];if(_!==e[g+f]||_!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,g=a*n;for(let p=0;p!==n;++p)e[g+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Io(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ef(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function nf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Xo;var Vi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=kr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};pl.prototype.ValueTypeName="color";var ml=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};ml.prototype.ValueTypeName="number";var gl=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},aa=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=kr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};xl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,g=c.length;m<g;m+=2){let p=c[m],f=c[m+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new _l,yl=class{constructor(t){this.manager=t!==void 0?t:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ms=class extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ph=new _e,sf=new k,rf=new k,vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lo=new k,Do=new bn,ti=new k,la=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lo,Do,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lo,Do,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,ti.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ui=new k,af=new J,of=new J,Ke=class extends la{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,af,of),e.subVectors(of,af)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ca=class extends la{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wh=class extends vl{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hs=-90,Gs=1,nr=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ke(Hs,Gs,t,e);i.layers=this.layers,this.add(i);let r=new Ke(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,m=t.getRenderTarget(),g=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,g,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},bl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ou="\\[\\]\\.:\\/",ng=new RegExp("["+ou+"]","g"),lu="[^"+ou+"]",ig="[^"+ou.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",lu),rg=/(WCOD+)?/.source.replace("WCOD",ig),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),lg=new RegExp("^"+sg+rg+ag+og+"$"),cg=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],Eh=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(t){let e=lg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(n)||No.includes(e.objectIndex)||No.includes(i)||No.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Eh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bb=new Float32Array(1);var lf=new _e,ir=class{constructor(t,e,n=0,i=1/0){this.ray=new bi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Bt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(t,e=!0,n=[]){return Th(t,this,n,e),n.sort(cf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Th(t[i],this,n,e);return n.sort(cf),n}};function cf(s,t){return s.distance-t.distance}function Th(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Th(r[a],t,e,!0)}}var sr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ah=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};var ko=new Sn,ha=class extends zi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new le;r.setIndex(new en(n,1)),r.setAttribute("position",new en(i,3)),super(r,new un({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ko.setFromObject(this.object),ko.isEmpty())return;let t=ko.min,e=ko.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ua=class extends $n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function cu(s,t,e,n){let i=hg(n);switch(e){case qh:return s*t;case Zh:return s*t/i.components*i.byteLength;case Al:return s*t/i.components*i.byteLength;case Zi:return s*t*2/i.components*i.byteLength;case Rl:return s*t*2/i.components*i.byteLength;case Yh:return s*t*3/i.components*i.byteLength;case Kn:return s*t*4/i.components*i.byteLength;case Cl:return s*t*4/i.components*i.byteLength;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xa:case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(s,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(s,8)*Math.max(t,8)/2;case Nl:case kl:case Ol:case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ul:case ya:case Bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case va:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hg(s){switch(s){case mn:case Vh:return{byteLength:1,components:1};case or:case Wh:case Zn:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Yn:case wl:case Dn:return{byteLength:4,components:1};case $h:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function dg(s){let t=new WeakMap;function e(l,c){let u=l.array,m=l.usage,g=u.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,u,m),l.onUploadCallback();let f;if(u instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=s.HALF_FLOAT;else if(u instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=s.SHORT;else if(u instanceof Uint32Array)f=s.UNSIGNED_INT;else if(u instanceof Int32Array)f=s.INT;else if(u instanceof Int8Array)f=s.BYTE;else if(u instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,c,u){let m=c.array,g=c.updateRanges;if(s.bindBuffer(u,l),g.length===0)s.bufferSubData(u,0,m);else{g.sort(i);let p=0;for(let f=1;f<g.length;f++){let _=g[p],h=g[f];h.start<=_.start+_.count+1?_.count=Math.max(_.count,h.start+h.count-_.start):(++p,g[p]=h)}g.length=p+1;for(let f=0,_=g.length;f<_;f++){let h=g[f];s.bufferSubData(u,h.start*m.BYTES_PER_ELEMENT,m,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ag=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ug=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Og=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ux=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,o_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,y_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,b_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,A_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,I_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,D_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,O_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,H_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:fg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:xg,alphatest_pars_fragment:_g,aomap_fragment:yg,aomap_pars_fragment:vg,batching_pars_vertex:bg,batching_vertex:Mg,begin_vertex:Sg,beginnormal_vertex:wg,bsdfs:Eg,iridescence_fragment:Tg,bumpmap_pars_fragment:Ag,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Ig,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:Ng,color_vertex:kg,common:Ug,defaultnormal_vertex:Og,displacementmap_pars_vertex:Fg,displacementmap_vertex:Bg,emissivemap_fragment:zg,emissivemap_pars_fragment:Hg,colorspace_fragment:Gg,colorspace_pars_fragment:Vg,envmap_fragment:Wg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:sx,envmap_vertex:Yg,fog_vertex:Zg,fog_pars_vertex:Kg,fog_fragment:jg,fog_pars_fragment:Jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:tx,lights_lambert_fragment:ex,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ax,lights_phong_fragment:ox,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:ux,lights_fragment_maps:dx,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:xx,logdepthbuf_vertex:_x,map_fragment:yx,map_pars_fragment:vx,map_particle_fragment:bx,map_particle_pars_fragment:Mx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Ex,morphcolor_vertex:Tx,morphnormal_vertex:Ax,morphtarget_pars_vertex:Rx,morphtarget_vertex:Cx,normal_fragment_begin:Px,normal_fragment_maps:Ix,normal_pars_fragment:Lx,normal_pars_vertex:Dx,normal_vertex:Nx,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Bx,opaque_fragment:zx,packing:Hx,premultiplied_alpha_fragment:Gx,project_vertex:Vx,dithering_fragment:Wx,dithering_pars_fragment:$x,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Zx,shadowmap_vertex:Kx,shadowmask_pars_fragment:jx,skinbase_vertex:Jx,skinning_pars_vertex:Qx,skinning_vertex:t_,skinnormal_vertex:e_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:a_,transmission_pars_fragment:o_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:h_,worldpos_vertex:u_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:x_,depth_vert:__,depth_frag:y_,distance_vert:v_,distance_frag:b_,equirect_vert:M_,equirect_frag:S_,linedashed_vert:w_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:P_,meshmatcap_frag:I_,meshnormal_vert:L_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:k_,meshphysical_vert:U_,meshphysical_frag:O_,meshtoon_vert:F_,meshtoon_frag:B_,points_vert:z_,points_frag:H_,shadow_vert:G_,shadow_frag:V_,sprite_vert:W_,sprite_frag:$_},wa=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new be(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:xs});r.uniforms.tEquirect.value=e;let a=new Kt(i,r),o=e.minFilter;return e.minFilter===ys&&(e.minFilter=cn),new nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new nr(1,10,null),this._boxMesh=new Kt(new be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uc(s,t,e){return new wa(s,{minFilter:ys,generateMipmaps:t,type:Zn,colorSpace:Ur,depthBuffer:e})}function hr(s,t,e){return new Ln({name:s,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:dn,blending:xs,depthTest:!1,depthWrite:!1})}function ep(s){return hr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function np(s){return hr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var X_=256,ip=256,q_=512,du=class{constructor(t){this._cubeMapGenerator=new hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ba(6/r),16),X_),o=Math.min(2*a,ip),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uc(a,!1,!1),n.texture.minFilter=cn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Y_());let g=this._blurMaterial.uniforms;return g.envMap.value=m.texture,g.falloff.value=-.5/(u*u),g.level.value=Math.log2(m.width/o),g.sourceSize.value=o,g.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===wi||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ba(i),ip),q_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Y_(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Mt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ci={basic:{uniforms:sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:sn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:sn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:sn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:sn([Mt.points,Mt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:sn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:sn([Mt.common,Mt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:sn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:sn([Mt.sprite,Mt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:sn([Mt.common,Mt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:sn([Mt.lights,Mt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ci.physical={uniforms:sn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var lc={r:0,b:0,g:0},Z_=new _e,Sp=new Yt;Sp.set(-1,0,0,0,1,0,0,0,1);function K_(s,t,e,n,i,r){let a=new Dt(0),o=i===!0?0:1,l,c,u=null,m=0,g=null,p=new WeakMap,f=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let y=S.mapping;(y===wi||y===Yi||y===fa||y===pa)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=h(T):S=t.get(S)}return S}function h(T){let S=T.background,y=p.get(T);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(T,y));let E=T.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==E){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;f===null&&(f=new du(s)),y.renderTarget=f.fromTexture(S,E,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=E}return y.renderTarget.texture}function d(T){let S=!1,y=_(T);y===null?M(a,o):y&&y.isColor&&(M(y,1),S=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(T,S){let y=_(S);y&&y.isCubeTexture?(c===void 0&&(c=new Kt(new be(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:bs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sp),c.material.toneMapped=oe.getTransfer(y.colorSpace)!==ge,(u!==y||m!==y.version||g!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,m=y.version,g=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Kt(new Ue(2,2),new Ln({name:"BackgroundMaterial",uniforms:bs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=oe.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||m!==y.version||g!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,m=y.version,g=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,S){T.getRGB(lc,au(s)),e.buffers.color.setClear(lc.r,lc.g,lc.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:d,addToRenderList:v,dispose:w}}function j_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=g(null),r=i,a=!1;function o(B,F,O,x,b){let A=!1,R=m(B,x,O,F);r!==R&&(r=R,c(r.object)),A=p(B,x,O,b),A&&f(B,x,O,b),b!==null&&t.update(b,s.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,w(B,F,O,x),b!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function u(B){return s.deleteVertexArray(B)}function m(B,F,O,x){let b=x.wireframe===!0,A=n[F.id];A===void 0&&(A={},n[F.id]=A);let R=B.isInstancedMesh===!0?B.id:0,U=A[R];U===void 0&&(U={},A[R]=U);let D=U[O.id];D===void 0&&(D={},U[O.id]=D);let V=D[b];return V===void 0&&(V=g(l()),D[b]=V),V}function g(B){let F=[],O=[],x=[];for(let b=0;b<e;b++)F[b]=0,O[b]=0,x[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:x,object:B,attributes:{},index:null}}function p(B,F,O,x){let b=r.attributes,A=F.attributes,R=0,U=O.getAttributes();for(let D in U)if(U[D].location>=0){let Q=b[D],it=A[D];if(it===void 0&&(D==="instanceMatrix"&&B.instanceMatrix&&(it=B.instanceMatrix),D==="instanceColor"&&B.instanceColor&&(it=B.instanceColor)),Q===void 0||Q.attribute!==it||it&&Q.data!==it.data)return!0;R++}return r.attributesNum!==R||r.index!==x}function f(B,F,O,x){let b={},A=F.attributes,R=0,U=O.getAttributes();for(let D in U)if(U[D].location>=0){let Q=A[D];Q===void 0&&(D==="instanceMatrix"&&B.instanceMatrix&&(Q=B.instanceMatrix),D==="instanceColor"&&B.instanceColor&&(Q=B.instanceColor));let it={};it.attribute=Q,Q&&Q.data&&(it.data=Q.data),b[D]=it,R++}r.attributes=b,r.attributesNum=R,r.index=x}function _(){let B=r.newAttributes;for(let F=0,O=B.length;F<O;F++)B[F]=0}function h(B){d(B,0)}function d(B,F){let O=r.newAttributes,x=r.enabledAttributes,b=r.attributeDivisors;O[B]=1,x[B]===0&&(s.enableVertexAttribArray(B),x[B]=1),b[B]!==F&&(s.vertexAttribDivisor(B,F),b[B]=F)}function v(){let B=r.newAttributes,F=r.enabledAttributes;for(let O=0,x=F.length;O<x;O++)F[O]!==B[O]&&(s.disableVertexAttribArray(O),F[O]=0)}function M(B,F,O,x,b,A,R){R===!0?s.vertexAttribIPointer(B,F,O,b,A):s.vertexAttribPointer(B,F,O,x,b,A)}function w(B,F,O,x){_();let b=x.attributes,A=O.getAttributes(),R=F.defaultAttributeValues;for(let U in A){let D=A[U];if(D.location>=0){let V=b[U];if(V===void 0&&(U==="instanceMatrix"&&B.instanceMatrix&&(V=B.instanceMatrix),U==="instanceColor"&&B.instanceColor&&(V=B.instanceColor)),V!==void 0){let Q=V.normalized,it=V.itemSize,Ct=t.get(V);if(Ct===void 0)continue;let Y=Ct.buffer,gt=Ct.type,Et=Ct.bytesPerElement,Ot=gt===s.INT||gt===s.UNSIGNED_INT||V.gpuType===wl;if(V.isInterleavedBufferAttribute){let yt=V.data,Ft=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ee=V.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Gt=0;Gt<D.locationSize;Gt++)d(D.location+Gt,yt.meshPerAttribute);B.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Gt=0;Gt<D.locationSize;Gt++)h(D.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Gt=0;Gt<D.locationSize;Gt++)M(D.location+Gt,it/D.locationSize,gt,Q,Ft*Et,(Ee+it/D.locationSize*Gt)*Et,Ot)}else{if(V.isInstancedBufferAttribute){for(let yt=0;yt<D.locationSize;yt++)d(D.location+yt,V.meshPerAttribute);B.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let yt=0;yt<D.locationSize;yt++)h(D.location+yt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let yt=0;yt<D.locationSize;yt++)M(D.location+yt,it/D.locationSize,gt,Q,it*Et,it/D.locationSize*yt*Et,Ot)}}else if(R!==void 0){let Q=R[U];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(D.location,Q);break;case 3:s.vertexAttrib3fv(D.location,Q);break;case 4:s.vertexAttrib4fv(D.location,Q);break;default:s.vertexAttrib1fv(D.location,Q)}}}}v()}function T(){L();for(let B in n){let F=n[B];for(let O in F){let x=F[O];for(let b in x){let A=x[b];for(let R in A)u(A[R].object),delete A[R];delete x[b]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let F=n[B.id];for(let O in F){let x=F[O];for(let b in x){let A=x[b];for(let R in A)u(A[R].object),delete A[R];delete x[b]}}delete n[B.id]}function y(B){for(let F in n){let O=n[F];for(let x in O){let b=O[x];if(b[B.id]===void 0)continue;let A=b[B.id];for(let R in A)u(A[R].object),delete A[R];delete b[B.id]}}}function E(B){for(let F in n){let O=n[F],x=B.isInstancedMesh===!0?B.id:0,b=O[x];if(b!==void 0){for(let A in b){let R=b[A];for(let U in R)u(R[U].object),delete R[U];delete b[A]}delete O[x],Object.keys(O).length===0&&delete n[F]}}}function L(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:h,disableUnusedAttributes:v}}function J_(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let g=0;for(let p=0;p<u;p++)g+=c[p];e.update(g,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Kn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==mn&&y!==Dn&&!E&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),h=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:w,maxSamples:T,samples:S}}function ty(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ln,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let p=m.length!==0||g||n!==0||i;return i=g,n=m.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,g){e=u(m,g,0)},this.setState=function(m,g,p){let f=m.clippingPlanes,_=m.clipIntersection,h=m.clipShadows,d=s.get(m);if(!i||f===null||f.length===0||r&&!h)r?u(null):c();else{let v=r?0:n,M=v*4,w=d.clippingState||null;l.value=w,w=u(f,g,M,p);for(let T=0;T!==M;++T)w[T]=e[T];d.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,g,p,f){let _=m!==null?m.length:0,h=null;if(_!==0){if(h=l.value,f!==!0||h===null){let d=p+_*4,v=g.matrixWorldInverse;o.getNormalMatrix(v),(h===null||h.length<d)&&(h=new Float32Array(d));for(let M=0,w=p;M!==_;++M,w+=4)a.copy(m[M]).applyMatrix4(v,o),a.normal.toArray(h,w),h[w+3]=a.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,h}}var sp=256,ey=3,ny=20,wp=256,Ep=16,iy=3,sy=new k,ry=new Dt,dc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=sy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,g=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ry));let h=new nr(n,i,u);return h.position.copy(o),h.update(l,t),l.autoClear=m,l.autoClearColor=g,l.autoClearDepth=p,l.autoClearStencil=f,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sp,ba(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===Yi?this._setSize(t.image.length===0?sp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uc(t,!1,!1),n=Math.log2(t)-ey;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ay(),this._integrationMaterial=oy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ep);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-iy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ly());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ay(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function oy(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ly(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(g,p=!1){return g==null?null:p?a(g):r(g)}function r(g){if(g&&g.isTexture){let p=g.mapping;if(p===fa||p===pa)if(t.has(g)){let f=t.get(g).texture;return o(f,g.mapping)}else{let f=g.image;if(f&&f.height>0){let _=new wa(f.height);return _.fromEquirectangularTexture(s,g),t.set(g,_),g.addEventListener("dispose",c),o(_.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let p=g.mapping,f=p===fa||p===pa,_=p===wi||p===Yi;if(f||_){let h=e.get(g),d=h!==void 0?h.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==d)return n===null&&(n=new dc(s)),h=f?n.fromEquirectangular(g,h):n.fromCubemap(g,h),h.texture.pmremVersion=g.pmremVersion,e.set(g,h),h.texture;if(h!==void 0)return h.texture;{let v=g.image;return f&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new dc(s)),h=f?n.fromEquirectangular(g):n.fromCubemap(g),h.texture.pmremVersion=g.pmremVersion,e.set(g,h),g.addEventListener("dispose",u),h.texture):null}}}return g}function o(g,p){return p===fa?g.mapping=wi:p===pa&&(g.mapping=Yi),g}function l(g){let p=0,f=6;for(let _=0;_<f;_++)g[_]!==void 0&&p++;return p===f}function c(g){let p=g.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(g){let p=g.target;p.removeEventListener("dispose",u);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:m}}function hy(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ni("WebGLRenderer: "+n+" extension not supported."),i}}}function uy(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(f=>delete i[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let h in f.attributes)t.remove(f.attributes[h]);f.removeEventListener("dispose",o),delete i[f.id],a.unregister(f);let _=r.get(f);_&&(t.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(f){let _=f.attributes;for(let h in _)t.update(_[h],s.ARRAY_BUFFER)}function m(f){let _=f.index,h=f.attributes.position,d=0;if(h===void 0)return;let v=_!==null?_.count:h.count-1,M=h.count>=65535?Gr:Hr,w=new M(Math.ceil(v/3)*6,1),T=w.array;if(_!==null){let y=_.array;d=_.version;for(let E=0,L=0;E<v;E+=3){let I=y[E+0],B=y[E+1],F=y[E+2];T[L++]=I,T[L++]=B,T[L++]=B,T[L++]=F,T[L++]=F,T[L++]=I}}else{d=h.version;for(let y=0,E=0;y<v;y+=3){let L=y+0,I=y+1,B=y+2;T[E++]=L,T[E++]=I,T[E++]=I,T[E++]=B,T[E++]=B,T[E++]=L}}w.version=d;let S=r.get(f);S&&t.remove(S),r.set(f,w)}function g(f){let _=r.get(f);if(_){let h=f.index;h!==null&&_.version<h.version&&m(f)}else m(f);return r.get(f)}function p(){for(let f in i){let _=i[f].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:g,dispose:p}}function dy(s,t,e){let n;function i(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,g){s.drawElements(n,g,r,m*a),e.update(g,n,1)}function c(m,g,p){p!==0&&(s.drawElementsInstanced(n,g,r,m*a,p),e.update(g,n,p))}function u(m,g,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,m,0,p);let _=0;for(let h=0;h<p;h++)_+=g[h];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function fy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function py(s,t,e){let n=new WeakMap,i=new we;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,g=n.get(o);if(g===void 0||g.count!==m){let L=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",L)};g!==void 0&&g.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),_===!0&&(M=3);let w=o.attributes.position.count*M,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*T*4*m),y=new zr(S,w,T,m);y.type=Dn,y.needsUpdate=!0;let E=M*4;for(let I=0;I<m;I++){let B=h[I],F=d[I],O=v[I],x=w*T*4*I;for(let b=0;b<B.count;b++){let A=b*E;p===!0&&(i.fromBufferAttribute(B,b),S[x+A+0]=i.x,S[x+A+1]=i.y,S[x+A+2]=i.z,S[x+A+3]=0),f===!0&&(i.fromBufferAttribute(F,b),S[x+A+4]=i.x,S[x+A+5]=i.y,S[x+A+6]=i.z,S[x+A+7]=0),_===!0&&(i.fromBufferAttribute(O,b),S[x+A+8]=i.x,S[x+A+9]=i.y,S[x+A+10]=i.z,S[x+A+11]=O.itemSize===4?i.w:1)}}g={count:m,texture:y,size:new J(w,T)},n.set(o,g),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:r}}function my(s,t,e,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,m=c.geometry,g=t.get(c,m);if(r.get(g)!==u&&(t.update(g),r.set(g,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return g}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var gy={[Nh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function xy(s,t,e,n,i,r){let a=new Mn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new le;u.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $t([0,2,0,0,2,0],2));let m=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Kt(u,m),p=new ca(-1,1,1,-1,0,1),f=null,_=null,h=!1,d,v=null,M=[],w=!1,T=performance.now();this.setSize=function(S,y){a.setSize(S,y),o!==null&&o.setSize(S,y),l!==null&&l.setSize(S,y);for(let E=0;E<M.length;E++){let L=M[E];L.setSize&&L.setSize(S,y)}},this.setEffects=function(S){M=S,w=M.length>0&&M[0].isRenderPass===!0;let y=a.width,E=a.height;M.length>0&&o===null&&(o=new Mn(y,E,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(y,E,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&M.some(I=>I.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Si(y,E),r===!0&&(c.format=oi,c.type=vs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let I=0;I<M.length;I++){let B=M[I];B.setSize&&B.setSize(y,E),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(S,y){if(h||S.toneMapping===ai&&M.length===0)return!1;if(v=y,y!==null){let E=y.width,L=y.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return w===!1&&S.setRenderTarget(a),d=S.toneMapping,S.toneMapping=ai,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=d,h=!0;let y=performance.now(),E=(y-T)/1e3;T=y;let L=a,I=o;for(let B=0;B<M.length;B++){let F=M[B];F.enabled!==!1&&(F.render(S,I,L,E),F.needsSwap!==!1&&(L=I,I=I===o?l:o))}if(f!==S.outputColorSpace||_!==S.toneMapping){f=S.outputColorSpace,_=S.toneMapping,m.defines={},oe.getTransfer(f)===ge&&(m.defines.SRGB_TRANSFER="");let B=gy[_];B&&(m.defines[B]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(v),S.render(g,p),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}var Tp=new hn,Ap=new Si(1,1),Rp=new qr(1),Cp=new zr,Pp=new Zo,Ip=new Xr,rp=[],ap=[],op=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function ur(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=rp[i];if(r===void 0&&(r=new Float32Array(i),rp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function $e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function fc(s,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function _y(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function yy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function vy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function by(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function My(s,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;cp.set(n),s.uniformMatrix2fv(this.addr,!1,cp),Xe(e,n)}}function Sy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;lp.set(n),s.uniformMatrix3fv(this.addr,!1,lp),Xe(e,n)}}function wy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;op.set(n),s.uniformMatrix4fv(this.addr,!1,op),Xe(e,n)}}function Ey(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function Ay(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function Ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function Cy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function Iy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function Ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function pc(s){return s.version===0&&(s.compareFunction=Jh,s.needsUpdate=!0),s}function Dy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=pc(Ap):r=Tp,e.setTexture2D(t||r,i)}function Ny(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Pp,i)}function ky(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pc(Rp):r=Ip,e.setTextureCube(t||r,i)}function Uy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Cp,i)}function Oy(s){switch(s){case 5126:return _y;case 35664:return yy;case 35665:return vy;case 35666:return by;case 35674:return My;case 35675:return Sy;case 35676:return wy;case 5124:case 35670:return Ey;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Uy}}function Fy(s,t){s.uniform1fv(this.addr,t)}function By(s,t){let e=ur(t,this.size,2);s.uniform2fv(this.addr,e)}function zy(s,t){let e=ur(t,this.size,3);s.uniform3fv(this.addr,e)}function Hy(s,t){let e=ur(t,this.size,4);s.uniform4fv(this.addr,e)}function Gy(s,t){let e=ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vy(s,t){let e=ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wy(s,t){let e=ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function $y(s,t){s.uniform1iv(this.addr,t)}function Xy(s,t){s.uniform2iv(this.addr,t)}function qy(s,t){s.uniform3iv(this.addr,t)}function Yy(s,t){s.uniform4iv(this.addr,t)}function Zy(s,t){s.uniform1uiv(this.addr,t)}function Ky(s,t){s.uniform2uiv(this.addr,t)}function jy(s,t){s.uniform3uiv(this.addr,t)}function Jy(s,t){s.uniform4uiv(this.addr,t)}function Qy(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=pc(Ap):a=Tp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function tv(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Pp,r[a])}function ev(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=pc(Rp):a=Ip;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function nv(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Cp,r[a])}function iv(s){switch(s){case 5126:return Fy;case 35664:return By;case 35665:return zy;case 35666:return Hy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return $y;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return Ky;case 36295:return jy;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function hp(s,t){s.seq.push(t),s.map[t.id]=t}function sv(s,t,e){let n=s.name,i=n.length;for(hu.lastIndex=0;;){let r=hu.exec(n),a=hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){hp(e,c===void 0?new fu(o,s,t):new pu(o,s,t));break}else{let m=e.map[o];m===void 0&&(m=new mu(o),hp(e,m)),e=m}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function up(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var rv=37297,av=0;function ov(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var dp=new Yt;function lv(s){oe._getMatrix(dp,oe.workingColorSpace,s);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Or:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function fp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ov(s.getShaderSource(t),o)}else return r}function cv(s,t){let e=lv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[Nh]:"Linear",[kh]:"Reinhard",[Uh]:"Cineon",[Oh]:"ACESFilmic",[Bh]:"AgX",[zh]:"Neutral",[Fh]:"Custom"};function uv(s,t){let e=hv[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cc=new k;function dv(){oe.getLuminanceCoefficients(cc);let s=cc.x.toFixed(4),t=cc.y.toFixed(4),e=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function pv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Sa(s){return s!==""}function pp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(s){return s.replace(gv,xv)}function xv(s,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gu(e)}var _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(s){return s.replace(_v,yv)}function yv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function xp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var vv={[da]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function bv(s){return vv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mv={[Yi]:"ENVMAP_MODE_REFRACTION"};function Sv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Mv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[If]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function Ev(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":wv[s.combine]||"ENVMAP_BLENDING_NONE"}function Tv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Sv(e),m=Ev(e),g=fv(e),p=pv(r),f=i.createProgram(),_,h,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sa).join(`
`),_.length>0&&(_+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sa).join(`
`),h.length>0&&(h+=`
`)):(_=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),h=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?te.tonemapping_pars_fragment:"",e.toneMapping!==ai?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=gu(a),a=pp(a,e),a=mp(a,e),o=gu(o),o=pp(o,e),o=mp(o,e),a=gp(a),o=gp(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,h=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=d+_+a,M=d+h+o,w=up(i,i.VERTEX_SHADER,v),T=up(i,i.FRAGMENT_SHADER,M);i.attachShader(f,w),i.attachShader(f,T),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function S(I){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(f)||"",F=i.getShaderInfoLog(w)||"",O=i.getShaderInfoLog(T)||"",x=B.trim(),b=F.trim(),A=O.trim(),R=!0,U=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(R=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,w,T);else{let D=fp(i,w,"vertex"),V=fp(i,T,"fragment");Bt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+x+`
`+D+`
`+V)}else x!==""?zt("WebGLProgram: Program Info Log:",x):(b===""||A==="")&&(U=!1);U&&(I.diagnostics={runnable:R,programLog:x,vertexShader:{log:b,prefix:_},fragmentShader:{log:A,prefix:h}})}i.deleteShader(w),i.deleteShader(T),y=new lr(i,f),E=mv(i,f)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(f,rv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=T,this}var Av=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}};function Rv(s){return s===Zi||s===ya||s===va}function Cv(s,t,e,n,i,r){let a=new js,o=new xu,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,E,L,I,B,F){let O=I.fog,x=B.geometry,b=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,A=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,R=t.get(y.envMap||b,A),U=g[y.type],D=n.precision;y.precision!==null&&(D=n.getMaxPrecision(y.precision),D!==y.precision&&zt("WebGLProgram.getParameters:",y.precision,"not supported, using",D,"instead."));let V=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,Q=V!==void 0?V.length:0,it=0;x.morphAttributes.position!==void 0&&(it=1),x.morphAttributes.normal!==void 0&&(it=2),x.morphAttributes.color!==void 0&&(it=3);let Ct,Y,gt,Et;if(U){let bt=ci[U];Ct=bt.vertexShader,Y=bt.fragmentShader}else{Ct=y.vertexShader,Y=y.fragmentShader;let bt=o.getVertexShaderStage(y),Qt=o.getFragmentShaderStage(y);o.update(y,bt,Qt),gt=bt.id,Et=Qt.id}let Ot=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),Ft=B.isInstancedMesh===!0,Ee=B.isBatchedMesh===!0,Gt=!!y.map,ee=!!y.matcap,ce=!!R,et=ce&&R.isPMREMTexture===!0,ut=!!y.aoMap,lt=!!y.lightMap,wt=!!y.bumpMap&&y.wireframe===!1,xt=!!y.normalMap,Zt=!!y.displacementMap,Lt=!!y.emissiveMap,ne=!!y.metalnessMap,re=!!y.roughnessMap,de=y.anisotropy>0,G=y.clearcoat>0,Fe=y.diffuseRoughness>0,ie=y.dispersion>0,ye=y.retroreflectivity>0,ct=y.iridescence>0,Ne=y.sheen>0,Vt=y.transmission>0,qt=de&&!!y.anisotropyMap,N=G&&!!y.clearcoatMap,C=G&&!!y.clearcoatNormalMap,W=G&&!!y.clearcoatRoughnessMap,st=Fe&&!!y.diffuseRoughnessMap,tt=ct&&!!y.iridescenceMap,ht=ct&&!!y.iridescenceThicknessMap,ft=Ne&&!!y.sheenColorMap,K=Ne&&!!y.sheenRoughnessMap,j=!!y.specularMap,dt=!!y.specularColorMap,Tt=!!y.specularIntensityMap,z=Vt&&!!y.transmissionMap,Z=Vt&&!!y.thicknessMap,rt=!!y.gradientMap,ot=!!y.alphaMap,_t=y.alphaTest>0,vt=!!y.alphaHash,Wt=!!y.extensions,at=ai;y.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(at=s.toneMapping);let Jt=et?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,It={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:Ct,fragmentShader:Y,defines:y.defines,customVertexShaderID:gt,customFragmentShaderID:Et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:D,batching:Ee,batchingColor:Ee&&B._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&B.instanceColor!==null,instancingMorph:Ft&&B.morphTexture!==null,outputColorSpace:Ot===null?s.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:ee,envMap:ce,envMapMode:ce&&R.mapping,envMapPMREM:et,envMapMaxLod:et?Jt.length-1:null,envMapSize:et?Jt[0].width:null,aoMap:ut,lightMap:lt,bumpMap:wt,normalMap:xt,displacementMap:Zt,emissiveMap:Lt,normalMapObjectSpace:xt&&y.normalMapType===kf,normalMapTangentSpace:xt&&y.normalMapType===ac,packedNormalMap:xt&&y.normalMapType===ac&&Rv(y.normalMap.format),metalnessMap:ne,roughnessMap:re,anisotropy:de,anisotropyMap:qt,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:W,diffuseRoughness:Fe,diffuseRoughnessMap:st,dispersion:ie,retroreflection:ye,iridescence:ct,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:Ne,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:j,specularColorMap:dt,specularIntensityMap:Tt,transmission:Vt,transmissionMap:z,thicknessMap:Z,gradientMap:rt,opaque:y.transparent===!1&&y.blending===ar&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:_t,alphaHash:vt,combine:y.combine,mapUv:Gt&&p(y.map.channel),aoMapUv:ut&&p(y.aoMap.channel),lightMapUv:lt&&p(y.lightMap.channel),bumpMapUv:wt&&p(y.bumpMap.channel),normalMapUv:xt&&p(y.normalMap.channel),displacementMapUv:Zt&&p(y.displacementMap.channel),emissiveMapUv:Lt&&p(y.emissiveMap.channel),metalnessMapUv:ne&&p(y.metalnessMap.channel),roughnessMapUv:re&&p(y.roughnessMap.channel),anisotropyMapUv:qt&&p(y.anisotropyMap.channel),clearcoatMapUv:N&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(y.sheenRoughnessMap.channel),specularMapUv:j&&p(y.specularMap.channel),specularColorMapUv:dt&&p(y.specularColorMap.channel),specularIntensityMapUv:Tt&&p(y.specularIntensityMap.channel),transmissionMapUv:z&&p(y.transmissionMap.channel),thicknessMapUv:Z&&p(y.thicknessMap.channel),alphaMapUv:ot&&p(y.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(xt||de),vertexNormals:!!x.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!x.attributes.uv&&(Gt||ot),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||x.attributes.normal===void 0&&xt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:yt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:it,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&oe.getTransfer(y.map.colorSpace)===ge,decodeVideoTextureEmissive:Lt&&y.emissiveMap.isVideoTexture===!0&&oe.getTransfer(y.emissiveMap.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xe,flipSided:y.side===dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Wt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&y.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function _(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)E.push(L),E.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(h(E,y),d(E,y)),E.push(y.customProgramCacheKey),E.join()}function h(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function d(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let E=g[y.type],L;if(E){let I=ci[E];L=Jf.clone(I.uniforms)}else L=y.uniforms;return L}function M(y,E){let L=u.get(E);return L!==void 0?++L.usedTimes:(L=new Tv(s,E,y,i),c.push(L),u.set(E,L)),L}function w(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:S}}function Pv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Iv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function _p(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(g){let p=0;return g.isInstancedMesh&&(p+=2),g.isSkinnedMesh&&(p+=1),p}function o(g,p,f,_,h,d){let v=s[t];return v===void 0?(v={id:g.id,object:g,geometry:p,material:f,materialVariant:a(g),groupOrder:_,renderOrder:g.renderOrder,z:h,group:d},s[t]=v):(v.id=g.id,v.object=g,v.geometry=p,v.material=f,v.materialVariant=a(g),v.groupOrder=_,v.renderOrder=g.renderOrder,v.z=h,v.group=d),t++,v}function l(g,p,f,_,h,d,v){v.reversedDepth===!0&&(h=-h);let M=o(g,p,f,_,h,d);f.transmission>0?n.push(M):f.transparent===!0?i.push(M):e.push(M)}function c(g,p,f,_,h,d){let v=o(g,p,f,_,h,d);f.transmission>0?n.unshift(v):f.transparent===!0?i.unshift(v):e.unshift(v)}function u(g,p){e.length>1&&e.sort(g||Iv),n.length>1&&n.sort(p||_p),i.length>1&&i.sort(p||_p)}function m(){for(let g=t,p=s.length;g<p;g++){let f=s[g];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:m,sort:u}}function Lv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new yp,s.set(n,[a])):i>=r.length?(a=new yp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Dv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Dt};break;case"SpotLight":e={position:new k,direction:new k,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function Nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var kv=0;function Uv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ov(s){let t=new Dv,e=Nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new _e,a=new _e;function o(c){let u=0,m=0,g=0,p=0,f=0,_=0,h=0,d=0,v=0,M=0,w=0,T=0,S=0,y=0,E=0,L=0;c.sort(Uv);for(let B=0,F=c.length;B<F;B++){let O=c[B],x=O.color,b=O.intensity,A=O.distance,R=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Zi?R=O.shadow.map.texture:R=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=x.r*b,m+=x.g*b,g+=x.b*b;else if(O.isSunLight){let U=t.get(O);if(U.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,V=e.get(O);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[f]=V,n.sunShadowMap[f]=R;let Q=D.getViewportCount();for(let it=0;it<Q;it++)n.sunShadowMatrix[_+it]=D.getMatrix(it),n.sunShadowCascade[_+it]=D._cascadeData[it];_+=Q,f++}n.sun[p]=U,p++}else if(O.isDirectionalLight){let U=t.get(O);if(U.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,V=e.get(O);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,n.directionalShadow[h]=V,n.directionalShadowMap[h]=R,n.directionalShadowMatrix[h]=O.shadow.matrix,T++}n.directional[h]=U,h++}else if(O.isSpotLight){let U=t.get(O);U.position.setFromMatrixPosition(O.matrixWorld),U.color.copy(x).multiplyScalar(b),U.distance=A,U.coneCos=Math.cos(O.angle),U.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),U.decay=O.decay,n.spot[v]=U;let D=O.shadow;if(O.map&&(n.spotLightMap[E]=O.map,E++,D.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[v]=D.matrix,O.castShadow){let V=e.get(O);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=R,y++}v++}else if(O.isRectAreaLight){let U=t.get(O);U.color.copy(x).multiplyScalar(b),U.halfWidth.set(O.width*.5,0,0),U.halfHeight.set(0,O.height*.5,0),n.rectArea[M]=U,M++}else if(O.isPointLight){let U=t.get(O);if(U.color.copy(O.color).multiplyScalar(O.intensity),U.distance=O.distance,U.decay=O.decay,O.castShadow){let D=O.shadow,V=e.get(O);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,V.shadowCameraNear=D.camera.near,V.shadowCameraFar=D.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=R,n.pointShadowMatrix[d]=O.shadow.matrix,S++}n.point[d]=U,d++}else if(O.isHemisphereLight){let U=t.get(O);U.skyColor.copy(O.color).multiplyScalar(b),U.groundColor.copy(O.groundColor).multiplyScalar(b),n.hemi[w]=U,w++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=g;let I=n.hash;(I.sunLength!==p||I.directionalLength!==h||I.pointLength!==d||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==w||I.numSunShadows!==f||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==y||I.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=h,n.spot.length=v,n.rectArea.length=M,n.point.length=d,n.hemi.length=w,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,I.sunLength=p,I.directionalLength=h,I.pointLength=d,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=w,I.numSunShadows=f,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=y,I.numSpotMaps=E,n.version=kv++)}function l(c,u){let m=0,g=0,p=0,f=0,_=0,h=0,d=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let w=c[v];if(w.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(d),m++}else if(w.isDirectionalLight){let T=n.directional[g];T.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(d),g++}else if(w.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(d),f++}else if(w.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(d),a.identity(),r.copy(w.matrixWorld),r.premultiply(d),a.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let T=n.hemi[h];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(d),h++}}}return{setup:o,setupView:l,state:n}}function vp(s){let t=new Ov(s),e=[],n=[],i=[];function r(m){u.camera=m,e.length=0,n.length=0,i.length=0}function a(m){m.isLightProbeGrid?i.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),i.sort((m,g)=>m.priority-g.priority||m.id-g.id)}function c(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new vp(s),t.set(i,[o])):r>=a.length?(o=new vp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Gv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],bp=new _e,Ma=new k,uu=new k;function Vv(s,t,e){let n=new Bi,i=new J,r=new J,a=new we,o=new ll,l=new cl,c={},u=e.maxTextureSize,m={[qi]:dn,[dn]:qi,[xe]:xe},g=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:Bv,fragmentShader:zv}),p=g.clone();p.defines.HORIZONTAL_PASS=1;let f=new le;f.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(f,g),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let d=this.type;this.render=function(S,y,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||S.length===0)return;this.type===df&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let L=s.getRenderTarget(),I=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),F=s.state;F.setBlending(xs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=d!==this.type;O&&y.traverse(function(x){x.material&&(Array.isArray(x.material)?x.material.forEach(b=>b.needsUpdate=!0):x.material.needsUpdate=!0)});for(let x=0,b=S.length;x<b;x++){let A=S[x],R=A.shadow;if(R===void 0){zt("WebGLShadowMap:",A,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);let U=R.getFrameExtents();i.multiply(U),r.copy(R.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/U.x),i.x=r.x*U.x,R.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/U.y),i.y=r.y*U.y,R.mapSize.y=r.y));let D=s.state.buffers.depth.getReversed();if(R.camera._reversedDepth=D,R.map===null||O===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===rr){if(A.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Mn(i.x,i.y,{format:Zi,type:Zn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),R.map.texture.name=A.name+".shadowMap",R.map.depthTexture=new Si(i.x,i.y,Dn),R.map.depthTexture.name=A.name+".shadowMapDepth",R.map.depthTexture.format=si,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Le,R.map.depthTexture.magFilter=Le}else A.isPointLight?(R.map=new wa(i.x),R.map.depthTexture=new qr(i.x,Yn)):(R.map=new Mn(i.x,i.y),R.map.depthTexture=new Si(i.x,i.y,Yn)),R.map.depthTexture.name=A.name+".shadowMap",R.map.depthTexture.format=si,this.type===da?(R.map.depthTexture.compareFunction=D?jh:Kh,R.map.depthTexture.minFilter=cn,R.map.depthTexture.magFilter=cn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Le,R.map.depthTexture.magFilter=Le);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==i.x||R.map.height!==i.y)&&R.map.setSize(i.x,i.y);let V=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();A.isPointLight!==!0&&R.updateMatrices(A,E);let Q=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:E.layers;for(let it=0;it<V;it++){let Ct=R.getCamera(it);if(A.isPointLight){let Y=R.camera,gt=R.matrix,Et=A.distance||Y.far;Et!==Y.far&&(Y.far=Et,Y.updateProjectionMatrix()),Ma.setFromMatrixPosition(A.matrixWorld),Y.position.copy(Ma),uu.copy(Y.position),uu.add(Hv[it]),Y.up.copy(Gv[it]),Y.lookAt(uu),Y.updateMatrixWorld(),gt.makeTranslation(-Ma.x,-Ma.y,-Ma.z),bp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),R._frustum.setFromProjectionMatrix(bp,Y.coordinateSystem,Y.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)s.setRenderTarget(R.map,it),s.clear();else{it===0&&(s.setRenderTarget(R.map),s.clear());let Y=R.getViewport(it);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=R.getFrustum(it),w(y,E,Ct,A,Q,this.type)}R.isPointLightShadow!==!0&&this.type===rr&&v(R,E),R.needsUpdate=!1}d=this.type,h.needsUpdate=!1,s.setRenderTarget(L,I,B)};function v(S,y){let E=t.update(_);g.defines.VSM_SAMPLES!==S.blurSamples&&(g.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,g.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Mn(i.x,i.y,{format:Zi,type:Zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),g.uniforms.shadow_pass.value=S.map.depthTexture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,E,g,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,E,p,_,null)}function M(S,y,E,L){let I=null,B=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)I=B;else if(I=E.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=I.uuid,O=y.uuid,x=c[F];x===void 0&&(x={},c[F]=x);let b=x[O];b===void 0&&(b=I.clone(),x[O]=b,y.addEventListener("dispose",T)),I=b}if(I.visible=y.visible,I.wireframe=y.wireframe,L===rr?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:m[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=s.properties.get(I);F.light=E}return I}function w(S,y,E,L,I,B){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===rr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let x=t.update(S),b=S.material;if(Array.isArray(b)){let A=x.groups;for(let R=0,U=A.length;R<U;R++){let D=A[R],V=b[D.materialIndex];if(V&&V.visible){let Q=M(S,V,L,B);S.onBeforeShadow(s,S,y,E,x,Q,D),s.renderBufferDirect(E,null,x,Q,S,D),S.onAfterShadow(s,S,y,E,x,Q,D)}}}else if(b.visible){let A=M(S,b,L,B);S.onBeforeShadow(s,S,y,E,x,A,null),s.renderBufferDirect(E,null,x,A,S,null),S.onAfterShadow(s,S,y,E,x,A,null)}}let O=S.children;for(let x=0,b=O.length;x<b;x++)w(O[x],y,E,L,I,B)}function T(S){S.target.removeEventListener("dispose",T);for(let E in c){let L=c[E],I=S.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function Wv(s,t){function e(){let z=!1,Z=new we,rt=null,ot=new we(0,0,0,0);return{setMask:function(_t){rt!==_t&&!z&&(s.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){z=_t},setClear:function(_t,vt,Wt,at,Jt){Jt===!0&&(_t*=at,vt*=at,Wt*=at),Z.set(_t,vt,Wt,at),ot.equals(Z)===!1&&(s.clearColor(_t,vt,Wt,at),ot.copy(Z))},reset:function(){z=!1,rt=null,ot.set(-1,0,0,0)}}}function n(){let z=!1,Z=!1,rt=null,ot=null,_t=null;return{setReversed:function(vt){if(Z!==vt){let Wt=t.get("EXT_clip_control");vt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Z=vt;let at=_t;_t=null,this.setClear(at)}},getReversed:function(){return Z},setTest:function(vt){vt?yt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(vt){rt!==vt&&!z&&(s.depthMask(vt),rt=vt)},setFunc:function(vt){if(Z&&(vt=$f[vt]),ot!==vt){switch(vt){case Fo:s.depthFunc(s.NEVER);break;case Bo:s.depthFunc(s.ALWAYS);break;case zo:s.depthFunc(s.LESS);break;case $s:s.depthFunc(s.LEQUAL);break;case Ho:s.depthFunc(s.EQUAL);break;case Go:s.depthFunc(s.GEQUAL);break;case Vo:s.depthFunc(s.GREATER);break;case Wo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=vt}},setLocked:function(vt){z=vt},setClear:function(vt){_t!==vt&&(_t=vt,Z&&(vt=1-vt),s.clearDepth(vt))},reset:function(){z=!1,rt=null,ot=null,_t=null,Z=!1}}}function i(){let z=!1,Z=null,rt=null,ot=null,_t=null,vt=null,Wt=null,at=null,Jt=null;return{setTest:function(It){z||(It?yt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(It){Z!==It&&!z&&(s.stencilMask(It),Z=It)},setFunc:function(It,bt,Qt){(rt!==It||ot!==bt||_t!==Qt)&&(s.stencilFunc(It,bt,Qt),rt=It,ot=bt,_t=Qt)},setOp:function(It,bt,Qt){(vt!==It||Wt!==bt||at!==Qt)&&(s.stencilOp(It,bt,Qt),vt=It,Wt=bt,at=Qt)},setLocked:function(It){z=It},setClear:function(It){Jt!==It&&(s.clearStencil(It),Jt=It)},reset:function(){z=!1,Z=null,rt=null,ot=null,_t=null,vt=null,Wt=null,at=null,Jt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,u={},m={},g={},p=new WeakMap,f=[],_=null,h=!1,d=null,v=null,M=null,w=null,T=null,S=null,y=null,E=new Dt(0,0,0),L=0,I=!1,B=null,F=null,O=null,x=null,b=null,A=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,U=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(D)[1]),R=U>=1):D.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),R=U>=2);let V=null,Q={},it=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Y=new we().fromArray(it),gt=new we().fromArray(Ct);function Et(z,Z,rt,ot){let _t=new Uint8Array(4),vt=s.createTexture();s.bindTexture(z,vt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<rt;Wt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(Z+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return vt}let Ot={};Ot[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Ot[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ot[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(s.DEPTH_TEST),a.setFunc($s),xt(!1),Zt(Rh),yt(s.CULL_FACE),lt(xs);function yt(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function Ft(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function Ee(z,Z){return z===s.FRAMEBUFFER?g[s.DRAW_FRAMEBUFFER]===Z&&g[s.READ_FRAMEBUFFER]===Z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Z),g[s.DRAW_FRAMEBUFFER]=Z,g[s.READ_FRAMEBUFFER]=Z,!0):g[z]===Z?!1:(s.bindFramebuffer(z,Z),g[z]=Z,!0)}function Gt(z){return z===s.FRAMEBUFFER&&(z=s.DRAW_FRAMEBUFFER),g[z]||null}function ee(z,Z){let rt=f,ot=!1;if(z){rt=p.get(Z),rt===void 0&&(rt=[],p.set(Z,rt));let _t=z.textures;if(rt.length!==_t.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Wt=_t.length;vt<Wt;vt++)rt[vt]=s.COLOR_ATTACHMENT0+vt;rt.length=_t.length,ot=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,ot=!0);ot&&s.drawBuffers(rt)}function ce(z){return _!==z?(s.useProgram(z),_=z,!0):!1}let et={[_s]:s.FUNC_ADD,[pf]:s.FUNC_SUBTRACT,[mf]:s.FUNC_REVERSE_SUBTRACT};et[gf]=s.MIN,et[xf]=s.MAX;let ut={[_f]:s.ZERO,[yf]:s.ONE,[vf]:s.SRC_COLOR,[Lh]:s.SRC_ALPHA,[Tf]:s.SRC_ALPHA_SATURATE,[wf]:s.DST_COLOR,[Mf]:s.DST_ALPHA,[bf]:s.ONE_MINUS_SRC_COLOR,[Dh]:s.ONE_MINUS_SRC_ALPHA,[Ef]:s.ONE_MINUS_DST_COLOR,[Sf]:s.ONE_MINUS_DST_ALPHA,[Af]:s.CONSTANT_COLOR,[Rf]:s.ONE_MINUS_CONSTANT_COLOR,[Cf]:s.CONSTANT_ALPHA,[Pf]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(z,Z,rt,ot,_t,vt,Wt,at,Jt,It){if(z===xs){h===!0&&(Ft(s.BLEND),h=!1);return}if(h===!1&&(yt(s.BLEND),h=!0),z!==ff){if(z!==d||It!==I){if((v!==_s||T!==_s)&&(s.blendEquation(s.FUNC_ADD),v=_s,T=_s),It)switch(z){case ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ch:s.blendFunc(s.ONE,s.ONE);break;case Ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ih:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",z);break}else switch(z){case ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ch:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ph:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",z);break}M=null,w=null,S=null,y=null,E.set(0,0,0),L=0,d=z,I=It}return}_t=_t||Z,vt=vt||rt,Wt=Wt||ot,(Z!==v||_t!==T)&&(s.blendEquationSeparate(et[Z],et[_t]),v=Z,T=_t),(rt!==M||ot!==w||vt!==S||Wt!==y)&&(s.blendFuncSeparate(ut[rt],ut[ot],ut[vt],ut[Wt]),M=rt,w=ot,S=vt,y=Wt),(at.equals(E)===!1||Jt!==L)&&(s.blendColor(at.r,at.g,at.b,Jt),E.copy(at),L=Jt),d=z,I=!1}function wt(z,Z){z.side===xe?Ft(s.CULL_FACE):yt(s.CULL_FACE);let rt=z.side===dn;Z&&(rt=!rt),xt(rt),z.blending===ar&&z.transparent===!1?lt(xs):lt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ot=z.stencilWrite;o.setTest(ot),ot&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ne(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?yt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function xt(z){B!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),B=z)}function Zt(z){z!==hf?(yt(s.CULL_FACE),z!==F&&(z===Rh?s.cullFace(s.BACK):z===uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),F=z}function Lt(z){z!==O&&(R&&s.lineWidth(z),O=z)}function ne(z,Z,rt){z?(yt(s.POLYGON_OFFSET_FILL),(x!==Z||b!==rt)&&(x=Z,b=rt,a.getReversed()&&(Z=-Z,rt=-rt),s.polygonOffset(Z,rt))):Ft(s.POLYGON_OFFSET_FILL)}function re(z){z?yt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function de(z){z===void 0&&(z=s.TEXTURE0+A-1),V!==z&&(s.activeTexture(z),V=z)}function G(z,Z,rt){rt===void 0&&(V===null?rt=s.TEXTURE0+A-1:rt=V);let ot=Q[rt];ot===void 0&&(ot={type:void 0,texture:void 0},Q[rt]=ot),(ot.type!==z||ot.texture!==Z)&&(V!==rt&&(s.activeTexture(rt),V=rt),s.bindTexture(z,Z||Ot[z]),ot.type=z,ot.texture=Z)}function Fe(){let z=Q[V];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ie(){try{s.compressedTexImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function ye(){try{s.compressedTexImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function ct(){try{s.texSubImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function qt(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function N(){try{s.texStorage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function C(){try{s.texStorage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function W(){try{s.texImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function st(){try{s.texImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function tt(z){return m[z]!==void 0?m[z]:s.getParameter(z)}function ht(z,Z){m[z]!==Z&&(s.pixelStorei(z,Z),m[z]=Z)}function ft(z){Y.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Y.copy(z))}function K(z){gt.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),gt.copy(z))}function j(z,Z){let rt=c.get(Z);rt===void 0&&(rt=new WeakMap,c.set(Z,rt));let ot=rt.get(z);ot===void 0&&(ot=s.getUniformBlockIndex(Z,z.name),s.uniformBlockBinding(Z,ot,ot),rt.set(z,ot))}function dt(z,Z,rt){let _t=c.get(Z).get(z);l[_t]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,rt),l[_t]=rt)}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},m={},V=null,Q={},g={},l={},p=new WeakMap,f=[],_=null,h=!1,d=null,v=null,M=null,w=null,T=null,S=null,y=null,E=new Dt(0,0,0),L=0,I=!1,B=null,F=null,O=null,x=null,b=null,Y.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ft,bindFramebuffer:Ee,getBoundFramebuffer:Gt,drawBuffers:ee,useProgram:ce,setBlending:lt,setMaterial:wt,setFlipSided:xt,setCullFace:Zt,setLineWidth:Lt,setPolygonOffset:ne,setScissorTest:re,activeTexture:de,bindTexture:G,unbindTexture:Fe,compressedTexImage2D:ie,compressedTexImage3D:ye,texImage2D:W,texImage3D:st,pixelStorei:ht,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:dt,texStorage2D:N,texStorage3D:C,texSubImage2D:ct,texSubImage3D:Ne,compressedTexSubImage2D:Vt,compressedTexSubImage3D:qt,scissor:ft,viewport:K,reset:Tt}}function $v(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new J,u=new WeakMap,m=new Set,g,p=new WeakMap,f=new Set,_=new FinalizationRegistry(N=>f.delete(N)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,C){return h?new OffscreenCanvas(N,C):Fr("canvas")}function v(N,C,W){let st=1,tt=qt(N);if((tt.width>W||tt.height>W)&&(st=W/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ht=Math.floor(st*tt.width),ft=Math.floor(st*tt.height);g===void 0&&(g=d(ht,ft));let K=C?d(ht,ft):g;return K.width=ht,K.height=ft,K.getContext("2d").drawImage(N,0,0,ht,ft),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+ft+")."),K}else return"data"in N&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),N;return N}function M(N){return N.type===Dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function w(N){s.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,C,W,st,tt,ht=!1){if(N!==null){if(s[N]!==void 0)return s[N];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ft;st&&(ft=t.get("EXT_texture_norm16"),ft||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=C;if(C===s.RED&&(W===s.FLOAT&&(K=s.R32F),W===s.HALF_FLOAT&&(K=s.R16F),W===s.UNSIGNED_BYTE&&(K=s.R8),W===s.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),W===s.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),C===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.R8UI),W===s.UNSIGNED_SHORT&&(K=s.R16UI),W===s.UNSIGNED_INT&&(K=s.R32UI),W===s.BYTE&&(K=s.R8I),W===s.SHORT&&(K=s.R16I),W===s.INT&&(K=s.R32I)),C===s.RG&&(W===s.FLOAT&&(K=s.RG32F),W===s.HALF_FLOAT&&(K=s.RG16F),W===s.UNSIGNED_BYTE&&(K=s.RG8),W===s.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),W===s.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RG8UI),W===s.UNSIGNED_SHORT&&(K=s.RG16UI),W===s.UNSIGNED_INT&&(K=s.RG32UI),W===s.BYTE&&(K=s.RG8I),W===s.SHORT&&(K=s.RG16I),W===s.INT&&(K=s.RG32I)),C===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGB8UI),W===s.UNSIGNED_SHORT&&(K=s.RGB16UI),W===s.UNSIGNED_INT&&(K=s.RGB32UI),W===s.BYTE&&(K=s.RGB8I),W===s.SHORT&&(K=s.RGB16I),W===s.INT&&(K=s.RGB32I)),C===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),W===s.UNSIGNED_INT&&(K=s.RGBA32UI),W===s.BYTE&&(K=s.RGBA8I),W===s.SHORT&&(K=s.RGBA16I),W===s.INT&&(K=s.RGBA32I)),C===s.RGB&&(W===s.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),W===s.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),C===s.RGBA){let j=ht?Or:oe.getTransfer(tt);W===s.FLOAT&&(K=s.RGBA32F),W===s.HALF_FLOAT&&(K=s.RGBA16F),W===s.UNSIGNED_BYTE&&(K=j===ge?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),W===s.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(N,C){let W;return N?C===null||C===Yn||C===vs?W=s.DEPTH24_STENCIL8:C===Dn?W=s.DEPTH32F_STENCIL8:C===or&&(W=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Yn||C===vs?W=s.DEPTH_COMPONENT24:C===Dn?W=s.DEPTH_COMPONENT32F:C===or&&(W=s.DEPTH_COMPONENT16),W}function E(N,C){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Le&&N.minFilter!==cn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function L(N){let C=new WeakRef(N);n.get(N).__ref=C,f.add(C),_.register(N,C,C)}function I(N){let C=n.get(N).__ref;C!==void 0&&(f.delete(C),_.unregister(C))}function B(N){O(N.target)}function F(N){x(N.target)}function O(N){N.removeEventListener("dispose",B),I(N),A(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&m.delete(N)}function x(N){N.removeEventListener("dispose",F),I(N),U(N)}function b(){for(let N of f){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?x(C):O(C))}f.clear(),m.clear()}function A(N){let C=n.get(N);if(C.__webglInit===void 0)return;let W=N.source,st=p.get(W);if(st){let tt=st[C.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&R(N),Object.keys(st).length===0&&p.delete(W)}n.remove(N)}function R(N){let C=n.get(N);s.deleteTexture(C.__webglTexture);let W=N.source,st=p.get(W);delete st[C.__cacheKey],a.memory.textures--}function U(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&O(W),N.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let ht=0;ht<C.__webglFramebuffer[tt].length;ht++)s.deleteFramebuffer(C.__webglFramebuffer[tt][ht]);else s.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)s.deleteFramebuffer(C.__webglFramebuffer[tt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let st=N.textures;for(let tt=0,ht=st.length;tt<ht;tt++){let ft=n.get(st[tt]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(st[tt])}n.remove(N)}let D=0;function V(){D=0}function Q(){return D}function it(N){D=N}function Ct(){let N=D;return N>=i.maxTextures&&zt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),D+=1,N}function Y(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function gt(N,C){let W=n.get(N);if(N.isVideoTexture&&Ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let st=N.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(W,N,C);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+C)}function Et(N,C){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){lt(W,N,C);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+C)}function Ot(N,C){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){lt(W,N,C);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+C)}function yt(N,C){let W=n.get(N);if(N.version>0&&W.__version!==N.version){wt(W,N,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+C)}let Ft={[Xs]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[$o]:s.MIRRORED_REPEAT},Ee={[Le]:s.NEAREST,[Sl]:s.NEAREST_MIPMAP_NEAREST,[Gh]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Df]:s.LINEAR_MIPMAP_NEAREST,[ys]:s.LINEAR_MIPMAP_LINEAR},Gt={[Of]:s.NEVER,[Jh]:s.ALWAYS,[Ff]:s.LESS,[Kh]:s.LEQUAL,[Bf]:s.EQUAL,[jh]:s.GEQUAL,[zf]:s.GREATER,[Hf]:s.NOTEQUAL};function ee(N,C){let W=C.magFilter,st=C.minFilter;if(C.type===Dn&&C.format!==si&&C.format!==oi&&t.has("OES_texture_float_linear")===!1&&((W!==Le||st!==Le&&st!==Sl)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Le,st=st!==Le&&st!==cn&&C.mipmaps.length>0?Sl:Le),s.texParameteri(N,s.TEXTURE_WRAP_S,Ft[C.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Ft[C.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Ft[C.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Ee[W]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Ee[st]),C.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Gt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Le||C.minFilter!==Gh&&C.minFilter!==ys||C.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ce(N,C){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",B),L(C));let st=C.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let ht=Y(C);if(ht!==N.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),tt[ht].usedTimes++;let ft=tt[N.__cacheKey];ft!==void 0&&(tt[N.__cacheKey].usedTimes--,ft.usedTimes===0&&R(C)),N.__cacheKey=ht,N.__webglTexture=tt[ht].texture}return W}function et(N,C,W){return Math.floor(Math.floor(N/W)/C)}function ut(N,C,W,st){let ht=N.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,W,st,C.data);else{ht.sort((Tt,z)=>Tt.start-z.start);let ft=0;for(let Tt=1;Tt<ht.length;Tt++){let z=ht[ft],Z=ht[Tt],rt=z.start+z.count,ot=et(Z.start,C.width,4),_t=et(z.start,C.width,4);Z.start<=rt+1&&ot===_t&&et(Z.start+Z.count-1,C.width,4)===ot?z.count=Math.max(z.count,Z.start+Z.count-z.start):(++ft,ht[ft]=Z)}ht.length=ft+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Tt=0,z=ht.length;Tt<z;Tt++){let Z=ht[Tt],rt=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),_t=rt%C.width,vt=Math.floor(rt/C.width),Wt=ot,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(s.TEXTURE_2D,0,_t,vt,Wt,at,W,st,C.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function lt(N,C,W){let st=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(st=s.TEXTURE_3D);let tt=ce(N,C),ht=C.source;e.bindTexture(st,N.__webglTexture,s.TEXTURE0+W);let ft=n.get(ht);if(ht.version!==ft.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let at=oe.getPrimaries(oe.workingColorSpace),Jt=C.colorSpace===Ei?null:oe.getPrimaries(C.colorSpace),It=C.colorSpace===Ei||at===Jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let j=v(C.image,!1,i.maxTextureSize);j=Vt(C,j);let dt=r.convert(C.format,C.colorSpace),Tt=r.convert(C.type),z=S(C.internalFormat,dt,Tt,C.normalized,C.colorSpace,C.isVideoTexture);ee(st,C);let Z,rt=C.mipmaps,ot=C.isVideoTexture!==!0,_t=ft.__version===void 0||tt===!0,vt=ht.dataReady,Wt=E(C,j);if(C.isDepthTexture)z=y(C.format===oi,C.type),_t&&(ot?e.texStorage2D(s.TEXTURE_2D,1,z,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,z,j.width,j.height,0,dt,Tt,null));else if(C.isDataTexture)if(rt.length>0){ot&&_t&&e.texStorage2D(s.TEXTURE_2D,Wt,z,rt[0].width,rt[0].height);for(let at=0,Jt=rt.length;at<Jt;at++)Z=rt[at],ot?vt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,Tt,Z.data):e.texImage2D(s.TEXTURE_2D,at,z,Z.width,Z.height,0,dt,Tt,Z.data);C.generateMipmaps=!1}else ot?(_t&&e.texStorage2D(s.TEXTURE_2D,Wt,z,j.width,j.height),vt&&ut(C,j,dt,Tt)):e.texImage2D(s.TEXTURE_2D,0,z,j.width,j.height,0,dt,Tt,j.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ot&&_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,z,rt[0].width,rt[0].height,j.depth);for(let at=0,Jt=rt.length;at<Jt;at++)if(Z=rt[at],C.format!==Kn)if(dt!==null)if(ot){if(vt)if(C.layerUpdates.size>0){let It=cu(Z.width,Z.height,C.format,C.type);for(let bt of C.layerUpdates){let Qt=Z.data.subarray(bt*It/Z.data.BYTES_PER_ELEMENT,(bt+1)*It/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,bt,Z.width,Z.height,1,dt,Qt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,j.depth,dt,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,z,Z.width,Z.height,j.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,j.depth,dt,Tt,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,z,Z.width,Z.height,j.depth,0,dt,Tt,Z.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ot&&_t&&e.texStorage2D(s.TEXTURE_2D,Wt,z,rt[0].width,rt[0].height);for(let at=0,Jt=rt.length;at<Jt;at++)Z=rt[at],C.format!==Kn?dt!==null?ot?vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,at,z,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?vt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,Tt,Z.data):e.texImage2D(s.TEXTURE_2D,at,z,Z.width,Z.height,0,dt,Tt,Z.data)}else if(C.isDataArrayTexture)if(ot){if(_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,z,j.width,j.height,j.depth),vt)if(C.layerUpdates.size>0){let at=cu(j.width,j.height,C.format,C.type);for(let Jt of C.layerUpdates){let It=j.data.subarray(Jt*at/j.data.BYTES_PER_ELEMENT,(Jt+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Jt,j.width,j.height,1,dt,Tt,It)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,Tt,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,z,j.width,j.height,j.depth,0,dt,Tt,j.data);else if(C.isData3DTexture)ot?(_t&&e.texStorage3D(s.TEXTURE_3D,Wt,z,j.width,j.height,j.depth),vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,Tt,j.data)):e.texImage3D(s.TEXTURE_3D,0,z,j.width,j.height,j.depth,0,dt,Tt,j.data);else if(C.isFramebufferTexture){if(_t)if(ot)e.texStorage2D(s.TEXTURE_2D,Wt,z,j.width,j.height);else{let at=j.width,Jt=j.height;for(let It=0;It<Wt;It++)e.texImage2D(s.TEXTURE_2D,It,z,at,Jt,0,dt,Tt,null),at>>=1,Jt>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let at=s.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==at){at.appendChild(j),m.add(C),at.onpaint=Qt=>{let Be=Qt.changedElements;for(let On of m)Be.includes(On.image)&&(On.needsUpdate=!0)},at.requestPaint();return}let Jt;try{Jt=at.getElementImageDefaultSize(j)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;at.requestPaint();return}let It=Math.ceil(Jt.width),bt=Math.ceil(Jt.height);if(It===0||bt===0)return;(_t||N.__width!==It||N.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,It,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=It,N.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:It,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&_t){let at=qt(rt[0]);e.texStorage2D(s.TEXTURE_2D,Wt,z,at.width,at.height)}for(let at=0,Jt=rt.length;at<Jt;at++)Z=rt[at],ot?vt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,dt,Tt,Z):e.texImage2D(s.TEXTURE_2D,at,z,dt,Tt,Z);C.generateMipmaps=!1}else if(ot){if(_t){let at=qt(j);e.texStorage2D(s.TEXTURE_2D,Wt,z,at.width,at.height)}vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Tt,j)}else e.texImage2D(s.TEXTURE_2D,0,z,dt,Tt,j);M(C)&&C.mipmapsAutoUpdate===!0&&w(st),ft.__version=ht.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function wt(N,C,W){if(C.image.length!==6)return;let st=ce(N,C),tt=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+W);let ht=n.get(tt);if(tt.version!==ht.__version||st===!0){e.activeTexture(s.TEXTURE0+W);let ft=oe.getPrimaries(oe.workingColorSpace),K=C.colorSpace===Ei?null:oe.getPrimaries(C.colorSpace),j=C.colorSpace===Ei||ft===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=C.isCompressedTexture||C.image[0].isCompressedTexture,Tt=C.image[0]&&C.image[0].isDataTexture,z=[];for(let bt=0;bt<6;bt++)!dt&&!Tt?z[bt]=v(C.image[bt],!0,i.maxCubemapSize):z[bt]=Tt?C.image[bt].image:C.image[bt],z[bt]=Vt(C,z[bt]);let Z=z[0],rt=r.convert(C.format,C.colorSpace),ot=r.convert(C.type),_t=S(C.internalFormat,rt,ot,C.normalized,C.colorSpace),vt=C.isVideoTexture!==!0,Wt=ht.__version===void 0||st===!0,at=tt.dataReady,Jt=E(C,Z);ee(s.TEXTURE_CUBE_MAP,C);let It;if(C.isDepthTexture){if(_t=y(C.format===oi,C.type),Wt)if(vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,_t,Z.width,Z.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,Z.width,Z.height,0,rt,ot,null)}else if(dt){vt&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,_t,Z.width,Z.height);for(let bt=0;bt<6;bt++){It=z[bt].mipmaps;for(let Qt=0;Qt<It.length;Qt++){let Be=It[Qt];C.format!==Kn?rt!==null?vt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,Be.width,Be.height,rt,Be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,_t,Be.width,Be.height,0,Be.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,Be.width,Be.height,rt,ot,Be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,_t,Be.width,Be.height,0,rt,ot,Be.data)}}}else{if(It=C.mipmaps,vt&&Wt){It.length>0&&Jt++;let bt=qt(z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,_t,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Tt){vt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,z[bt].width,z[bt].height,rt,ot,z[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,z[bt].width,z[bt].height,0,rt,ot,z[bt].data);for(let Qt=0;Qt<It.length;Qt++){let On=It[Qt].image[bt].image;vt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,On.width,On.height,rt,ot,On.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,_t,On.width,On.height,0,rt,ot,On.data)}}else{vt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,rt,ot,z[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,rt,ot,z[bt]);for(let Qt=0;Qt<It.length;Qt++){let Be=It[Qt];vt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,rt,ot,Be.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,_t,rt,ot,Be.image[bt])}}}M(C)&&C.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),ht.__version=tt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function xt(N,C,W,st,tt,ht){let ft=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=S(W.internalFormat,ft,K,W.normalized,W.colorSpace),dt=n.get(C),Tt=n.get(W);if(Tt.__renderTarget=C,!dt.__hasExternalTextures){let z=Math.max(1,C.width>>ht),Z=Math.max(1,C.height>>ht);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,j,z,Z,C.depth,0,ft,K,null):e.texImage2D(tt,ht,j,z,Z,0,ft,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),ct(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,tt,Tt.__webglTexture,0,ye(C)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,tt,Tt.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(N,C,W){if(s.bindRenderbuffer(s.RENDERBUFFER,N),C.depthBuffer){let st=C.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ht=y(C.stencilBuffer,tt),ft=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(C),ht,C.width,C.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(C),ht,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ht,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,N)}else{let st=C.textures;for(let tt=0;tt<st.length;tt++){let ht=st[tt],ft=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),j=S(ht.internalFormat,ft,K,ht.normalized,ht.colorSpace);ct(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(C),j,C.width,C.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(C),j,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,j,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(N,C,W){let st=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(C.depthTexture);tt.__renderTarget=C;let ht=st?C.depthTexture.image[0]:C.depthTexture.image;(!tt.__webglTexture||ht.width!==C.width||ht.height!==C.height)&&(ht.width=C.width,ht.height=C.height,C.depthTexture.needsUpdate=!0),st?yt(C.depthTexture,0):gt(C.depthTexture,0);let ft=tt.__webglTexture,K=ye(C),j=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,dt=C.depthTexture.format===oi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===si)ct(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,j,ft,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,dt,j,ft,0);else if(C.depthTexture.format===oi)ct(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,j,ft,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,dt,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(N){let C=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let st=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),st){let tt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),C.__depthDisposeCallback=tt}C.__boundDepthTexture=st}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Lt(C.__webglFramebuffer[st],N,st);else N.texture.mipmaps.length>0?Lt(C.__webglFramebuffer[0],N,0):Lt(C.__webglFramebuffer,N,0);else if(W){C.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[st]),C.__webglDepthbuffer[st]===void 0)C.__webglDepthbuffer[st]=s.createRenderbuffer(),Zt(C.__webglDepthbuffer[st],N,!1);else{let tt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=C.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ht)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Zt(C.__webglDepthbuffer,N,!1);else{let tt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(N,C,W){let st=n.get(N);C!==void 0&&xt(st.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ne(N)}function de(N){let C=N.texture,W=n.get(N),st=n.get(C);N.addEventListener("dispose",F),L(N);let tt=N.textures,ht=N.isWebGLCubeRenderTarget===!0,ft=tt.length>1;if(ft||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=C.version,a.memory.textures++),ht){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(C.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<C.mipmaps.length;j++)W.__webglFramebuffer[K][j]=s.createFramebuffer()}else W.__webglFramebuffer[K]=s.createFramebuffer()}else{if(C.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<C.mipmaps.length;K++)W.__webglFramebuffer[K]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ft)for(let K=0,j=tt.length;K<j;K++){let dt=n.get(tt[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&ct(N)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let j=tt[K];W.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let dt=r.convert(j.format,j.colorSpace),Tt=r.convert(j.type),z=S(j.internalFormat,dt,Tt,j.normalized,j.colorSpace,N.isXRRenderTarget===!0),Z=ye(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,z,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,W.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Zt(W.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ee(s.TEXTURE_CUBE_MAP,C);for(let K=0;K<6;K++)if(C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)xt(W.__webglFramebuffer[K][j],N,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else xt(W.__webglFramebuffer[K],N,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(C)?w(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,j=tt.length;K<j;K++){let dt=tt[K],Tt=n.get(dt),z=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(z,Tt.__webglTexture),ee(z,dt),xt(W.__webglFramebuffer,N,dt,s.COLOR_ATTACHMENT0+K,z,0),M(dt)&&w(z)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(K=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),ee(K,C),C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)xt(W.__webglFramebuffer[j],N,C,s.COLOR_ATTACHMENT0,K,j);else xt(W.__webglFramebuffer,N,C,s.COLOR_ATTACHMENT0,K,0);M(C)?w(K):C.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ne(N)}function G(N){let C=N.textures;for(let W=0,st=C.length;W<st;W++){let tt=C[W];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let ht=T(N),ft=n.get(tt).__webglTexture;e.bindTexture(ht,ft),w(ht),e.unbindTexture()}}}let Fe=[];function ie(N){if(N.samples>0){if(ct(N)===!1){let C=N.textures,W=N.width,st=N.height,tt=s.COLOR_BUFFER_BIT,ht=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=n.get(N),K=C.length>1;if(K)for(let dt=0;dt<C.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let dt=0;dt<C.length;dt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[dt]);let Tt=n.get(C[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Tt,0)}s.blitFramebuffer(0,0,W,st,0,0,W,st,tt,s.NEAREST),l===!0&&(Fe.length=0,Fe.push(s.COLOR_ATTACHMENT0+dt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Fe.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<C.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,ft.__webglColorRenderbuffer[dt]);let Tt=n.get(C[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,Tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let C=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function ye(N){return Math.min(i.maxSamples,N.samples)}function ct(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ne(N){let C=a.render.frame;u.get(N)!==C&&(u.set(N,C),N.update())}function Vt(N,C){let W=N.colorSpace,st=N.format,tt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Ur&&W!==Ei&&(oe.getTransfer(W)===ge?(st!==Kn||tt!==mn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",W)),C}function qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=V,this.getTextureUnits=Q,this.setTextureUnits=it,this.setTexture2D=gt,this.setTexture2DArray=Et,this.setTexture3D=Ot,this.setTextureCube=yt,this.rebindTextures=re,this.setupRenderTarget=de,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ct,this.dispose=b}function Xv(s,t){function e(n,i=Ei){let r,a=oe.getTransfer(i);if(n===mn)return s.UNSIGNED_BYTE;if(n===El)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return s.BYTE;if(n===Wh)return s.SHORT;if(n===or)return s.UNSIGNED_SHORT;if(n===wl)return s.INT;if(n===Yn)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===Zn)return s.HALF_FLOAT;if(n===qh)return s.ALPHA;if(n===Yh)return s.RGB;if(n===Kn)return s.RGBA;if(n===si)return s.DEPTH_COMPONENT;if(n===oi)return s.DEPTH_STENCIL;if(n===Zh)return s.RED;if(n===Al)return s.RED_INTEGER;if(n===Zi)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===Cl)return s.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===_a)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===kl||n===Ul||n===Ol||n===Fl||n===ya||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===kl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===$l||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===jl||n===Jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===va||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:qv,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends $n{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,g=null,p=null,f=null,_=typeof XRWebGLBinding<"u",h=new yu,d={},v=e.getContextAttributes(),M=null,w=null,T=[],S=[],y=new J,E=null,L=null,I=new Ke;I.viewport=new we;let B=new Ke;B.viewport=new we;let F=[I,B],O=new bl,x=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Js,T[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Js,T[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Js,T[Y]=gt),gt.getHandSpace()};function A(Y){let gt=S.indexOf(Y.inputSource);if(gt===-1)return;let Et=T[gt];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,c||a),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function R(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",U);for(let Y=0;Y<T.length;Y++){let gt=S[Y];gt!==null&&(S[Y]=null,T[Y].disconnect(gt))}x=null,b=null,h.reset();for(let Y in d)delete d[Y];if(t.setRenderTarget(M),p=null,g=null,m=null,i=null,w=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return g!==null?g:p},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(i,e)),m},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",R),i.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ot=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=v.stencil?oi:si,Ot=v.stencil?vs:Yn);let Ft={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};m=this.getBinding(),g=m.createProjectionLayer(Ft),i.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),w=new Mn(g.textureWidth,g.textureHeight,{format:Kn,type:mn,depthTexture:new Si(g.textureWidth,g.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function U(Y){for(let gt=0;gt<Y.removed.length;gt++){let Et=Y.removed[gt],Ot=S.indexOf(Et);Ot>=0&&(S[Ot]=null,T[Ot].disconnect(Et))}for(let gt=0;gt<Y.added.length;gt++){let Et=Y.added[gt],Ot=S.indexOf(Et);if(Ot===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=S.length){S.push(Et),Ot=Ft;break}else if(S[Ft]===null){S[Ft]=Et,Ot=Ft;break}if(Ot===-1)break}let yt=T[Ot];yt&&yt.connect(Et)}}function D(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let gt=Y.near,Et=Y.far;h.texture!==null&&(h.depthNear>0&&(gt=h.depthNear),h.depthFar>0&&(Et=h.depthFar)),O.near=B.near=I.near=gt,O.far=B.far=I.far=Et,(x!==O.near||b!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),x=O.near,b=O.far),O.layers.mask=Y.layers.mask|6,I.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let Ot=Y.parent,yt=O.cameras;D(O,Ot);for(let Ft=0;Ft<yt.length;Ft++)D(yt[Ft],Ot);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,O,Ot)};function V(Y,gt,Et){Et===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(g===null&&p===null))return l},this.setFoveation=function(Y){l=Y,g!==null&&(g.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(Y){return d[Y]};let Q=null;function it(Y,gt){if(u=gt.getViewerPose(c||a),f=gt,u!==null){let Et=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Ot=!1;Et.length!==O.cameras.length&&(O.cameras.length=0,Ot=!0);for(let Gt=0;Gt<Et.length;Gt++){let ee=Et[Gt],ce=null;if(p!==null)ce=p.getViewport(ee);else{let ut=m.getViewSubImage(g,ee);ce=ut.viewport,Gt===0&&(t.setRenderTargetTextures(w,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(w))}let et=F[Gt];et===void 0&&(et=new Ke,et.layers.enable(Gt),et.viewport=new we,F[Gt]=et),et.matrix.fromArray(ee.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ee.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ce.x,ce.y,ce.width,ce.height),Gt===0&&(O.matrix.copy(et.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ot===!0&&O.cameras.push(et)}let yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){m=n.getBinding();let Gt=m.getDepthInformation(Et[0]);Gt&&Gt.isValid&&Gt.texture&&h.init(Gt,i.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),m=n.getBinding();for(let Gt=0;Gt<Et.length;Gt++){let ee=Et[Gt].camera;if(ee){let ce=d[ee];ce||(ce=new Yr,d[ee]=ce);let et=m.getCameraImage(ee);ce.sourceTexture=et}}}}for(let Et=0;Et<T.length;Et++){let Ot=S[Et],yt=T[Et];Ot!==null&&yt!==void 0&&yt.update(Ot,gt,c||a)}Q&&Q(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),f=null}let Ct=new Mp;Ct.setAnimationLoop(it),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},Zv=new _e,Lp=new Yt;Lp.set(-1,0,0,0,1,0,0,0,1);function Kv(s,t){function e(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function n(h,d){d.color.getRGB(h.fogColor.value,au(s)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function i(h,d,v,M,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(h,d):d.isMeshLambertMaterial?(r(h,d),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(h,d),m(h,d)):d.isMeshPhongMaterial?(r(h,d),u(h,d),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(h,d),g(h,d),d.isMeshPhysicalMaterial&&p(h,d,w)):d.isMeshMatcapMaterial?(r(h,d),f(h,d)):d.isMeshDepthMaterial?r(h,d):d.isMeshDistanceMaterial?(r(h,d),_(h,d)):d.isMeshNormalMaterial?r(h,d):d.isLineBasicMaterial?(a(h,d),d.isLineDashedMaterial&&o(h,d)):d.isPointsMaterial?l(h,d,v,M):d.isSpriteMaterial?c(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,e(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===dn&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,e(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===dn&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,e(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,e(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);let v=t.get(d),M=v.envMap,w=v.envMapRotation;M&&(h.envMap.value=M,h.envMapRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Lp),h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,h.aoMapTransform))}function a(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform))}function o(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function l(h,d,v,M){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*v,h.scale.value=M*.5,d.map&&(h.map.value=d.map,e(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function c(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function u(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function m(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function g(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function p(h,d,v){h.ior.value=d.ior,d.diffuseRoughness>0&&(h.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===dn&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.retroreflectivity>0&&(h.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,h.specularIntensityMapTransform))}function f(h,d){d.matcap&&(h.matcap.value=d.matcap)}function _(h,d){let v=t.get(d).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jv(s,t,e,n){let i={},r={};function a(v,M){let w=M.program;n.uniformBlockBinding(v,w,i[v.id])}function o(v,M){let w=i[v.id];w===void 0&&(f(v),w=l(v),i[v.id]=w,v.addEventListener("dispose",h));let T=M.program;n.updateUBOMapping(v,T);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=s.createBuffer(),w=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],w=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,y=w.length;S<y;S++){let E=w[S];if(Array.isArray(E))for(let L=0,I=E.length;L<I;L++)u(E[L],S,L,T);else u(E,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,M,w,T){if(g(v,M,w,T)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let E=0;for(let L=0;L<y.length;L++){let I=y[L],B=_(I,!0);m(I,v.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else m(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function m(v,M,w){typeof v=="number"||typeof v=="boolean"?M[w]=v:v.isMatrix3?(M[w]=v.elements[0],M[w+1]=v.elements[1],M[w+2]=v.elements[2],M[w+3]=0,M[w+4]=v.elements[3],M[w+5]=v.elements[4],M[w+6]=v.elements[5],M[w+7]=0,M[w+8]=v.elements[6],M[w+9]=v.elements[7],M[w+10]=v.elements[8],M[w+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-w),w):v.toArray(M,w)}function g(v,M,w,T){let S=v.value,y=M+"_"+w;if(Array.isArray(S)){T[y]===void 0&&(T[y]=[]);let E=T[y],L=!1;for(let I=0;I<S.length;I++)p(S[I],E,I)===!0&&(L=!0);return L}return p(S,T,y)}function p(v,M,w){if(M[w]===void 0)return typeof v=="number"||typeof v=="boolean"?M[w]=v:ArrayBuffer.isView(v)?M[w]=v.slice():M[w]=v.clone(),!0;{let T=M[w];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function f(v){let M=v.uniforms,w=0,T=16;for(let y=0,E=M.length;y<E;y++){let L=Array.isArray(M[y])?M[y]:[M[y]];for(let I=0,B=L.length;I<B;I++){let F=L[I],O=Array.isArray(F.value)?F.value:[F.value],x=Array.isArray(M[y])||Array.isArray(F.value),b=w;for(let R=0,U=O.length;R<U;R++){let D=O[R],V=_(D,x),Q=w%T,it=Q%V.boundary,Ct=Q+it;w+=it,Ct!==0&&T-Ct<V.storage&&(w+=T-Ct),R===0&&(b=w),w+=V.storage}let A=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new A((w-b)/Float32Array.BYTES_PER_ELEMENT),F.__offset=b}}let S=w%T;return S>0&&(w+=T-S),v.__size=w,v.__cache={},this}function _(v,M){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function h(v){let M=v.target;M.removeEventListener("dispose",h),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function d(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:d}}var Jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Qv(){return li===null&&(li=new jo(Jv,16,16,Zi,Zn),li.name="DFG_LUT",li.minFilter=cn,li.magFilter=cn,li.wrapS=ei,li.wrapT=ei,li.generateMipmaps=!1,li.needsUpdate=!0),li}var cr=class{constructor(t={}){let{canvas:e=Gf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:p=mn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=p,h=new Set([Cl,Rl,Al]),d=new Set([mn,Yn,or,vs,El,Tl]),v=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,y=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,F=null,O=null,x=null,b=null;this._outputColorSpace=Pe;let A=0,R=0,U=null,D=-1,V=null,Q=new we,it=new we,Ct=null,Y=new Dt(0),gt=0,Et=e.width,Ot=e.height,yt=1,Ft=null,Ee=null,Gt=new we(0,0,Et,Ot),ee=new we(0,0,Et,Ot),ce=!1,et=new Bi,ut=new Jo,lt=!1,wt=!1,xt=new _e,Zt=new k,Lt=new we,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function de(){return U===null?yt:1}let G=n;function Fe(P,H){return e.getContext(P,H)}let ie,ye,ct,Ne,Vt,qt,N,C,W,st,tt,ht,ft,K,j,dt,Tt,z,Z,rt,ot,_t,vt;try{let P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",bt,!1),G===null){let H="webgl2";if(G=Fe(H,P),G===null)throw Fe(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(P){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Bt("WebGLRenderer: "+P.message),P}function Wt(){ie=new hy(G),ie.init(),ot=new Xv(G,ie),ye=new Q_(G,ie,t,ot),ct=new Wv(G,ie),ye.reversedDepthBuffer&&g&&ct.buffers.depth.setReversed(!0),O=G.createFramebuffer(),x=G.createFramebuffer(),b=G.createFramebuffer(),Ne=new fy(G),Vt=new Pv,qt=new $v(G,ie,ct,Vt,ye,ot,Ne),N=new cy(I),C=new dg(G),_t=new j_(G,C),W=new uy(G,C,Ne,_t),st=new my(G,W,C,_t,Ne),z=new py(G,ye,qt),j=new ty(Vt),tt=new Cv(I,N,ie,ye,_t,j),ht=new Kv(I,Vt),ft=new Lv,K=new Fv(ie),Tt=new K_(I,N,ct,st,f,l),dt=new Vv(I,st,ye),vt=new jv(G,Ne,ye,ct),Z=new J_(G,ie,Ne),rt=new dy(G,ie,Ne),Ne.programs=tt.programs,I.capabilities=ye,I.extensions=ie,I.properties=Vt,I.renderLists=ft,I.shadowMap=dt,I.state=ct,I.info=Ne}_!==mn&&(L=new xy(_,e.width,e.height,o,i,r));let at=new vu(I,G);this.xr=at,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=ie.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ie.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(P){P===void 0||P===yt||(yt=P,this.setSize(Et,Ot,!1))},this.getSize=function(P){return P.set(Et,Ot)},this.setSize=function(P,H,q=!0){if(at.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=P,Ot=H,e.width=Math.floor(P*yt),e.height=Math.floor(H*yt),q===!0&&(e.style.width=P+"px",e.style.height=H+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(Et*yt,Ot*yt).floor()},this.setDrawingBufferSize=function(P,H,q){Et=P,Ot=H,yt=q,e.width=Math.floor(P*q),e.height=Math.floor(H*q),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(_===mn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Q)},this.getViewport=function(P){return P.copy(Gt)},this.setViewport=function(P,H,q,$){P.isVector4?Gt.set(P.x,P.y,P.z,P.w):Gt.set(P,H,q,$),ct.viewport(Q.copy(Gt).multiplyScalar(de()).round())},this.getScissor=function(P){return P.copy(ee)},this.setScissor=function(P,H,q,$){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,H,q,$),ct.scissor(it.copy(ee).multiplyScalar(de()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){ct.setScissorTest(ce=P)},this.setOpaqueSort=function(P){Ft=P},this.setTransparentSort=function(P){Ee=P},this.getClearColor=function(P){return P.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,q=!0){let $=0;if(P){let X=!1;if(U!==null){let pt=U.texture.format;X=h.has(pt)}if(X){let pt=U.texture.type,At=d.has(pt),mt=Tt.getClearColor(),St=Tt.getClearAlpha(),Ut=mt.r,Xt=mt.g,ae=mt.b;At?(v[0]=Ut,v[1]=Xt,v[2]=ae,v[3]=St,G.clearBufferuiv(G.COLOR,0,v)):(M[0]=Ut,M[1]=Xt,M[2]=ae,M[3]=St,G.clearBufferiv(G.COLOR,0,M))}else $|=G.COLOR_BUFFER_BIT}H&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),F=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),L!==null&&L.dispose(),Tt.dispose(),ft.dispose(),K.dispose(),qt.dispose(),Vt.dispose(),N.dispose(),st.dispose(),W.dispose(),_t.dispose(),vt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",td),at.removeEventListener("sessionend",ed),ts.stop()};function Jt(P){P.preventDefault(),Br("WebGLRenderer: Context Lost."),B=!0}function It(){Br("WebGLRenderer: Context Restored."),B=!1;let P=Ne.autoReset,H=dt.enabled,q=dt.autoUpdate,$=dt.needsUpdate,X=dt.type;Wt(),Ne.autoReset=P,dt.enabled=H,dt.autoUpdate=q,dt.needsUpdate=$,dt.type=X}function bt(P){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Qt(P){let H=P.target;H.removeEventListener("dispose",Qt),Be(H)}function Be(P){On(P),Vt.remove(P)}function On(P){let H=Vt.get(P).programs;H!==void 0&&(H.forEach(function(q){tt.releaseProgram(q)}),(P.isShaderMaterial||P.isNodeMaterial)&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,q,$,X,pt){H===null&&(H=ne);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=O0(P,H,q,$,X);ct.setMaterial($,At);let St=q.index,Ut=1;if($.wireframe===!0){if(St=W.getWireframeAttribute(q),St===void 0)return;Ut=2}let Xt=q.drawRange,ae=q.attributes.position,Pt=Xt.start*Ut,se=(Xt.start+Xt.count)*Ut;pt!==null&&(Pt=Math.max(Pt,pt.start*Ut),se=Math.min(se,(pt.start+pt.count)*Ut)),St!==null?(Pt=Math.max(Pt,0),se=Math.min(se,St.count)):ae!=null&&(Pt=Math.max(Pt,0),se=Math.min(se,ae.count));let ke=se-Pt;if(ke<0||ke===1/0)return;_t.setup(X,$,mt,q,St);let Se,ve=Z;if(St!==null&&(Se=C.get(St),ve=rt,ve.setIndex(Se)),X.isMesh)$.wireframe===!0?(ct.setLineWidth($.wireframeLinewidth*de()),ve.setMode(G.LINES)):ve.setMode(G.TRIANGLES);else if(X.isLine){let je=$.linewidth;je===void 0&&(je=1),ct.setLineWidth(je*de()),X.isLineSegments?ve.setMode(G.LINES):X.isLineLoop?ve.setMode(G.LINE_LOOP):ve.setMode(G.LINE_STRIP)}else X.isPoints?ve.setMode(G.POINTS):X.isSprite&&ve.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let je=X._multiDrawStarts,Rt=X._multiDrawCounts,rn=X._multiDrawCount,fe=St?C.get(St).bytesPerElement:1,es=Vt.get($).currentProgram.getUniforms();for(let Je=0;Je<rn;Je++)es.setValue(G,"_gl_DrawID",Je),ve.render(je[Je]/fe,Rt[Je])}else if(X.isInstancedMesh)ve.renderInstances(Pt,ke,X.count);else if(q.isInstancedBufferGeometry){let je=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,je);ve.renderInstances(Pt,ke,Rt)}else ve.render(Pt,ke)};function Qu(P,H,q,$){F!==null&&P.isNodeMaterial&&F.setObject($,P),lt===!0&&j.setState(P,q,!1),P.transparent===!0&&P.side===xe&&P.forceSinglePass===!1?(P.side=dn,P.needsUpdate=!0,mr(P,H,$),P.side=qi,P.needsUpdate=!0,mr(P,H,$),P.side=xe):mr(P,H,$)}this.compile=function(P,H,q=null){q===null&&(q=P),F!==null&&F.renderStart(P,H,q),S=K.get(q),S.init(H),E.push(S),q.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),P!==q&&P.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),wt=this.localClippingEnabled,lt=j.init(this.clippingPlanes,wt),lt===!0&&j.setGlobalState(this.clippingPlanes,H),F!==null&&dt.render(S.state.shadowsArray,q,H);let $=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pt=X.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){let mt=pt[At];Qu(mt,q,H,X),$.add(mt)}else Qu(pt,q,H,X),$.add(pt)}),S=E.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(P,H,q=null){let $=this.compile(P,H,q);return new Promise(X=>{function pt(){if($.forEach(function(At){let St=Vt.get(At).currentProgram;(St===void 0||St.isReady())&&$.delete(At)}),$.size===0){X(P);return}setTimeout(pt,10)}ie.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Uc=null;function k0(P){Uc&&Uc(P)}function td(){ts.stop()}function ed(){ts.start()}let ts=new Mp;ts.setAnimationLoop(k0),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(P){Uc=P,at.setAnimationLoop(P),P===null?ts.stop():ts.start()},at.addEventListener("sessionstart",td),at.addEventListener("sessionend",ed),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(P,H);let q=at.enabled===!0&&at.isPresenting===!0,$=L!==null&&(U===null||q)&&L.begin(I,U);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(H),H=at.getCamera()),P.isScene===!0&&P.onBeforeRender(I,P,H,U),S=K.get(P,E.length),S.init(H),S.state.textureUnits=qt.getTextureUnits(),E.push(S),xt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ut.setFromArrayCamera(H):et.setFromProjectionMatrix(xt,In,H.reversedDepth),wt=this.localClippingEnabled,lt=j.init(this.clippingPlanes,wt),T=ft.get(P,y.length),T.init(),y.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let At=I.xr.getDepthSensingMesh();At!==null&&Oc(At,H,-1/0,I.sortObjects)}Oc(P,H,0,I.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),I.sortObjects===!0&&T.sort(Ft,Ee),re=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,re&&Tt.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),lt===!0&&j.beginShadows();let X=S.state.shadowsArray;if(dt.render(X,P,H),lt===!0&&j.endShadows(),($&&L.hasRenderPass())===!1){let At=T.opaque,mt=T.transmissive;if(S.setupLights(),H.isArrayCamera){let St=H.cameras;if(mt.length>0)for(let Ut=0,Xt=St.length;Ut<Xt;Ut++){let ae=St[Ut];id(At,mt,P,ae)}re&&Tt.render(P);for(let Ut=0,Xt=St.length;Ut<Xt;Ut++){let ae=St[Ut];nd(T,P,ae,ae.viewport)}}else mt.length>0&&id(At,mt,P,H),re&&Tt.render(P),nd(T,P,H)}U!==null&&R===0&&(qt.updateMultisampleRenderTarget(U),qt.updateRenderTargetMipmap(U)),$&&L.end(I),P.isScene===!0&&P.onAfterRender(I,P,H),_t.resetDefaultState(),D=-1,V=null,E.pop(),E.length>0?(S=E[E.length-1],qt.setTextureUnits(S.state.textureUnits),lt===!0&&j.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,F!==null&&F.renderEnd()};function Oc(P,H,q,$){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let At=H.isArrayCamera?ut:et;if(!P.frustumCulled||P.intersectsFrustum(At)){$&&Lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(xt);let mt=st.update(P),St=P.material;St.visible&&T.push(P,mt,St,q,Lt.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let At=H.isArrayCamera?ut:et;if(!P.frustumCulled||P.intersectsFrustum(At)){let mt=st.update(P),St=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Lt.copy(P.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Lt.copy(mt.boundingSphere.center)),Lt.applyMatrix4(P.matrixWorld).applyMatrix4(xt)),Array.isArray(St)){let Ut=mt.groups;for(let Xt=0,ae=Ut.length;Xt<ae;Xt++){let Pt=Ut[Xt],se=St[Pt.materialIndex];se&&se.visible&&T.push(P,mt,se,q,Lt.z,Pt,H)}}else St.visible&&T.push(P,mt,St,q,Lt.z,null,H)}}}let pt=P.children;for(let At=0,mt=pt.length;At<mt;At++)Oc(pt[At],H,q,$)}function nd(P,H,q,$){let{opaque:X,transmissive:pt,transparent:At}=P;S.setupLightsView(q),lt===!0&&j.setGlobalState(I.clippingPlanes,q),$&&ct.viewport(Q.copy($)),X.length>0&&za(X,H,q),pt.length>0&&za(pt,H,q),At.length>0&&za(At,H,q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function id(P,H,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Pt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Mn(1,1,{generateMipmaps:!0,type:Pt?Zn:mn,minFilter:ys,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let pt=S.state.transmissionRenderTarget[$.id],At=$.viewport||Q;pt.setSize(At.z*I.transmissionResolutionScale,At.w*I.transmissionResolutionScale);let mt=I.getRenderTarget(),St=I.getActiveCubeFace(),Ut=I.getActiveMipmapLevel();I.setRenderTarget(pt),I.getClearColor(Y),gt=I.getClearAlpha(),gt<1&&I.setClearColor(16777215,.5),I.clear(),re&&Tt.render(q);let Xt=I.toneMapping;I.toneMapping=ai;let ae=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),lt===!0&&j.setGlobalState(I.clippingPlanes,$),za(P,q,$),qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let se=0,ke=H.length;se<ke;se++){let Se=H[se],{object:ve,geometry:je,material:Rt,group:rn}=Se;if(Rt.side===xe&&ve.layers.test($.layers)){let fe=Rt.side;Rt.side=dn,Rt.needsUpdate=!0,sd(ve,q,$,je,Rt,rn),Rt.side=fe,Rt.needsUpdate=!0,Pt=!0}}Pt===!0&&(qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt))}I.setRenderTarget(mt,St,Ut),I.setClearColor(Y,gt),ae!==void 0&&($.viewport=ae),I.toneMapping=Xt}function za(P,H,q){let $=H.isScene===!0?H.overrideMaterial:null;for(let X=0,pt=P.length;X<pt;X++){let At=P[X],{object:mt,geometry:St,group:Ut}=At,Xt=At.material;Xt.allowOverride===!0&&$!==null&&(Xt=$),mt.layers.test(q.layers)&&sd(mt,H,q,St,Xt,Ut)}}function sd(P,H,q,$,X,pt){F!==null&&X.isNodeMaterial&&F.setObject(P,X),P.onBeforeRender(I,H,q,$,X,pt),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(I,H,q,$,P,pt),X.transparent===!0&&X.side===xe&&X.forceSinglePass===!1?(X.side=dn,X.needsUpdate=!0,I.renderBufferDirect(q,H,$,X,P,pt),X.side=qi,X.needsUpdate=!0,I.renderBufferDirect(q,H,$,X,P,pt),X.side=xe):I.renderBufferDirect(q,H,$,X,P,pt),P.onAfterRender(I,H,q,$,X,pt)}function rd(P){let H=0;for(let q of P)q.texture!==null&&H++;return H}function mr(P,H,q){H.isScene!==!0&&(H=ne);let $=Vt.get(P),X=S.state.lights,pt=S.state.shadowsArray,At=X.state.version,mt=tt.getParameters(P,X.state,pt,H,q,S.state.lightProbeGridArray),St=tt.getProgramCacheKey(mt),Ut=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let Xt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=N.get(P.envMap||$.environment,Xt),$.envMapRotation=$.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Ut===void 0&&(P.addEventListener("dispose",Qt),Ut=new Map,$.programs=Ut,$.programVariants=new Map);let ae=Ut.get(St);if(ae!==void 0){if($.currentProgram===ae&&$.lightsStateVersion===At)return od(P,mt),ae}else mt.uniforms=tt.getUniforms(P),F!==null&&P.isNodeMaterial&&F.build(P,q,mt),P.onBeforeCompile(mt,I),ae=tt.acquireProgram(mt,St),Ut.set(St,ae),$.uniforms=mt.uniforms;let Pt=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Pt.clippingPlanes=j.uniform),od(P,mt),$.needsLights=B0(P),$.lightsStateVersion=At,$.needsLights&&(Pt.ambientLightColor.value=X.state.ambient,Pt.sunLights.value=X.state.sun,Pt.sunLightShadows.value=X.state.sunShadow,Pt.directionalLights.value=X.state.directional,Pt.directionalLightShadows.value=X.state.directionalShadow,Pt.spotLights.value=X.state.spot,Pt.spotLightShadows.value=X.state.spotShadow,Pt.rectAreaLights.value=X.state.rectArea,Pt.ltc_1.value=X.state.rectAreaLTC1,Pt.ltc_2.value=X.state.rectAreaLTC2,Pt.pointLights.value=X.state.point,Pt.pointLightShadows.value=X.state.pointShadow,Pt.hemisphereLights.value=X.state.hemi,Pt.sunShadowMatrix.value=X.state.sunShadowMatrix,Pt.sunShadowCascade.value=X.state.sunShadowCascade,Pt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pt.spotLightMatrix.value=X.state.spotLightMatrix,Pt.spotLightMap.value=X.state.spotLightMap,Pt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.numLightProbeGrids=rd(S.state.lightProbeGridArray),$.currentProgram=ae,$.uniformsList=null,ae}function U0(P,H,q,$,X){let pt=Vt.get(P),At=pt.currentProgram.id+","+$+","+X,mt=pt.programVariants.get(At);return mt===void 0?(mt=mr(P,H,q),pt.programVariants.set(At,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=$,pt.toneMapping=X),mt}function ad(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=lr.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function od(P,H){let q=Vt.get(P);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function O0(P,H,q,$,X){H.isScene!==!0&&(H=ne),qt.resetTextureUnits();let pt=H.fog,At=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,mt=U===null?I.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:oe.workingColorSpace,St=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ut=N.get($.envMap||At,St),Xt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pt=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,ke=!!q.morphAttributes.color,Se=ai;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Se=I.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,je=ve!==void 0?ve.length:0,Rt=Vt.get($),rn=S.state.lights;if(lt===!0&&(wt===!0||P!==V)){let Te=P===V&&$.id===D;j.setState($,P,Te)}let fe=!1,es=!1;$.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==rn.state.version||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Ut||$.fog===!0&&Rt.fog!==pt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==j.numPlanes||Rt.numIntersection!==j.numIntersection)||Rt.vertexAlphas!==Xt||Rt.vertexTangents!==ae||Rt.morphTargets!==Pt||Rt.morphNormals!==se||Rt.morphColors!==ke||Rt.morphTargetsCount!==je||Rt.numLightProbeGrids!==rd(S.state.lightProbeGridArray)?fe=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==Se)&&(es=!0):(fe=!0,Rt.__version=$.version);let Je=Rt.currentProgram;(fe===!0||es===!0)&&(Je=es===!0?U0($,H,X,mt,Se):mr($,H,X),F&&$.isNodeMaterial&&F.onUpdateProgram($,Je,Rt));let Ha=!1,Pi=!1,ns=!1,he=Je.getUniforms(),Ye=Rt.uniforms;if(ct.useProgram(Je.program)&&(Ha=!0,Pi=!0,ns=!0),$.id!==D&&(D=$.id,Pi=!0),Ha||V!==P){ct.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),he.setValue(G,"projectionMatrix",P.projectionMatrix),he.setValue(G,"viewMatrix",P.matrixWorldInverse);let He=he.map.cameraPosition;He!==void 0&&He.setValue(G,Zt.setFromMatrixPosition(P.matrixWorld)),ye.logarithmicDepthBuffer&&he.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&he.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),V!==P&&(V=P,Pi=!0,ns=!0)}if(Rt.needsLights&&(rn.state.sunShadowMap.length>0&&he.setValue(G,"sunShadowMap",rn.state.sunShadowMap,qt),rn.state.directionalShadowMap.length>0&&he.setValue(G,"directionalShadowMap",rn.state.directionalShadowMap,qt),rn.state.spotShadowMap.length>0&&he.setValue(G,"spotShadowMap",rn.state.spotShadowMap,qt),rn.state.pointShadowMap.length>0&&he.setValue(G,"pointShadowMap",rn.state.pointShadowMap,qt)),X.isSkinnedMesh){he.setOptional(G,X,"bindMatrix"),he.setOptional(G,X,"bindMatrixInverse");let Te=X.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),he.setValue(G,"boneTexture",Te.boneTexture,qt))}X.isBatchedMesh&&(he.setOptional(G,X,"batchingTexture"),he.setValue(G,"batchingTexture",X._matricesTexture,qt),he.setOptional(G,X,"batchingIdTexture"),he.setValue(G,"batchingIdTexture",X._indirectTexture,qt),he.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(G,"batchingColorTexture",X._colorsTexture,qt));let Fn=q.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&z.update(X,q,Je),(Pi||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,he.setValue(G,"receiveShadow",X.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(Ye.envMapIntensity.value=H.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=Qv()),Pi){if(he.setValue(G,"toneMappingExposure",I.toneMappingExposure),Rt.needsLights&&F0(Ye,ns),pt&&$.fog===!0&&ht.refreshFogUniforms(Ye,pt),ht.refreshMaterialUniforms(Ye,$,yt,Ot,S.state.transmissionRenderTarget[P.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Te=w,He=0;for(let Jn of S.state.lightProbeGridArray)Jn.texture!==null&&(Te.textures[He]=Jn.texture,Te.min[He]=Jn.boundingBox.min,Te.max[He]=Jn.boundingBox.max,Te.resolution[He]=Jn.resolution,Te.intensity[He]=Jn.intensity,He++);for(let Jn in Te)Te[Jn].length=He;Ye.probesSH.value=Te.textures,Ye.probesMin.value=Te.min,Ye.probesMax.value=Te.max,Ye.probesResolution.value=Te.resolution,Ye.probesIntensity.value=Te.intensity}lr.upload(G,ad(Rt),Ye,qt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(lr.upload(G,ad(Rt),Ye,qt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&he.setValue(G,"center",X.center),he.setValue(G,"modelViewMatrix",X.modelViewMatrix),he.setValue(G,"normalMatrix",X.normalMatrix),he.setValue(G,"modelMatrix",X.matrixWorld),$.uniformsGroups!==void 0){let Te=$.uniformsGroups;for(let He=0,Jn=Te.length;He<Jn;He++){let cd=Te[He];vt.update(cd,Je),vt.bind(cd,Je)}}return Je}function F0(P,H){P.ambientLightColor.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function B0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,H,q){let $=Vt.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Vt.get(P.texture).__webglTexture=H,Vt.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let q=Vt.get(P);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,q=0){U=P,A=H,R=q;let $=null,X=!1,pt=!1;if(P){let mt=Vt.get(P);if(mt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(G.FRAMEBUFFER,mt.__webglFramebuffer),Q.copy(P.viewport),it.copy(P.scissor),Ct=P.scissorTest,ct.viewport(Q),ct.scissor(it),ct.setScissorTest(Ct),D=-1;return}else if(mt.__webglFramebuffer===void 0)qt.setupRenderTarget(P);else if(mt.__hasExternalTextures)qt.rebindTextures(P,Vt.get(P.texture).__webglTexture,Vt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Xt=P.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&Vt.has(Xt)&&(P.width!==Xt.image.width||P.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(P)}}let St=P.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(pt=!0);let Ut=Vt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ut[H])?$=Ut[H][q]:$=Ut[H],X=!0):P.samples>0&&qt.useMultisampledRTT(P)===!1?$=Vt.get(P).__webglMultisampledFramebuffer:Array.isArray(Ut)?$=Ut[q]:$=Ut,Q.copy(P.viewport),it.copy(P.scissor),Ct=P.scissorTest}else Q.copy(Gt).multiplyScalar(yt).round(),it.copy(ee).multiplyScalar(yt).round(),Ct=ce;if(q!==0&&($=O),ct.bindFramebuffer(G.FRAMEBUFFER,$)&&ct.drawBuffers(P,$),ct.viewport(Q),ct.scissor(it),ct.setScissorTest(Ct),X){let mt=Vt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,mt.__webglTexture,q)}else if(pt){let mt=H;for(let St=0;St<P.textures.length;St++){let Ut=Vt.get(P.textures[St]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+St,Ut.__webglTexture,q,mt)}}else if(P!==null&&q!==0){let mt=Vt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mt.__webglTexture,q)}D=-1};function ld(P){let H=Vt.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=ye.textureFormatReadable(P.format),H.__typeReadable=ye.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,q,$,X,pt,At,mt=0){if(!(P&&P.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Vt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St){let Ut=ct.getBoundFramebuffer(G.READ_FRAMEBUFFER);ct.bindFramebuffer(G.READ_FRAMEBUFFER,St);try{let Xt=P.textures[mt],ae=Xt.format,Pt=Xt.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+mt);let se=ld(Xt);if(se.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-$&&q>=0&&q<=P.height-X&&G.readPixels(H,q,$,X,ot.convert(ae),ot.convert(Pt),pt)}finally{ct.bindFramebuffer(G.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(P,H,q,$,X,pt,At,mt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Vt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St)if(H>=0&&H<=P.width-$&&q>=0&&q<=P.height-X){let Ut=ct.getBoundFramebuffer(G.READ_FRAMEBUFFER);ct.bindFramebuffer(G.READ_FRAMEBUFFER,St);let Xt=P.textures[mt],ae=Xt.format,Pt=Xt.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+mt);let se=ld(Xt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ke),G.bufferData(G.PIXEL_PACK_BUFFER,pt.byteLength,G.STREAM_READ),G.readPixels(H,q,$,X,ot.convert(ae),ot.convert(Pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let Se=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Wf(G,Se,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ke),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ke),G.deleteSync(Se),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,q=0){let $=Math.pow(2,-q),X=Math.floor(P.image.width*$),pt=Math.floor(P.image.height*$),At=H!==null?H.x:0,mt=H!==null?H.y:0;qt.setTexture2D(P,0),ct.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,At,mt,X,pt),ct.unbindTexture()},this.copyTextureToTexture=function(P,H,q=null,$=null,X=0,pt=0){let At,mt,St,Ut,Xt,ae,Pt,se,ke,Se=P.isCompressedTexture?P.mipmaps[pt]:P.image;if(q!==null)At=q.max.x-q.min.x,mt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Xt=q.min.y,ae=q.isBox3?q.min.z:0;else{let he=Math.pow(2,-X);At=Math.floor(P.width*he),mt=Math.floor(P.height*he),P.isDataArrayTexture?St=Se.depth:P.isData3DTexture?St=Math.floor(Se.depth*he):St=1,Ut=0,Xt=0,ae=0}$!==null?(Pt=$.x,se=$.y,ke=$.z):(Pt=0,se=0,ke=0);let ve=ot.convert(H.format),je=ot.convert(H.type),Rt;H.isData3DTexture?(qt.setTexture3D(H,0),Rt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(qt.setTexture2DArray(H,0),Rt=G.TEXTURE_2D_ARRAY):(qt.setTexture2D(H,0),Rt=G.TEXTURE_2D),ct.activeTexture(G.TEXTURE0),ct.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),ct.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ct.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let rn=ct.getParameter(G.UNPACK_ROW_LENGTH),fe=ct.getParameter(G.UNPACK_IMAGE_HEIGHT),es=ct.getParameter(G.UNPACK_SKIP_PIXELS),Je=ct.getParameter(G.UNPACK_SKIP_ROWS),Ha=ct.getParameter(G.UNPACK_SKIP_IMAGES);ct.pixelStorei(G.UNPACK_ROW_LENGTH,Se.width),ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Se.height),ct.pixelStorei(G.UNPACK_SKIP_PIXELS,Ut),ct.pixelStorei(G.UNPACK_SKIP_ROWS,Xt),ct.pixelStorei(G.UNPACK_SKIP_IMAGES,ae);let Pi=P.isDataArrayTexture||P.isData3DTexture,ns=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let he=Vt.get(P),Ye=Vt.get(H),Fn=Vt.get(he.__renderTarget),Te=Vt.get(Ye.__renderTarget);ct.bindFramebuffer(G.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let He=0;He<St;He++)Pi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vt.get(P).__webglTexture,X,ae+He),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vt.get(H).__webglTexture,pt,ke+He)),G.blitFramebuffer(Ut,Xt,Ut+At,Xt+mt,Pt,se,Pt+At,se+mt,G.DEPTH_BUFFER_BIT,G.NEAREST);ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Vt.has(P)){let he=Vt.get(P),Ye=Vt.get(H);ct.bindFramebuffer(G.READ_FRAMEBUFFER,x),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,b);for(let Fn=0;Fn<St;Fn++)Pi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,he.__webglTexture,X,ae+Fn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,he.__webglTexture,X),ns?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.__webglTexture,pt,ke+Fn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ye.__webglTexture,pt),X!==0?G.blitFramebuffer(Ut,Xt,Ut+At,Xt+mt,Pt,se,Pt+At,se+mt,G.COLOR_BUFFER_BIT,G.NEAREST):ns?G.copyTexSubImage3D(Rt,pt,Pt,se,ke+Fn,Ut,Xt,At,mt):G.copyTexSubImage2D(Rt,pt,Pt,se,Ut,Xt,At,mt);ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ns?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Rt,pt,Pt,se,ke,At,mt,St,ve,je,Se.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Rt,pt,Pt,se,ke,Se.width,Se.height,St,ve,Se.data):G.texSubImage3D(Rt,pt,Pt,se,ke,At,mt,St,ve,je,Se):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,pt,Pt,se,At,mt,ve,je,Se.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,pt,Pt,se,Se.width,Se.height,ve,Se.data):G.texSubImage2D(G.TEXTURE_2D,pt,Pt,se,At,mt,ve,je,Se);ct.pixelStorei(G.UNPACK_ROW_LENGTH,rn),ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fe),ct.pixelStorei(G.UNPACK_SKIP_PIXELS,es),ct.pixelStorei(G.UNPACK_SKIP_ROWS,Je),ct.pixelStorei(G.UNPACK_SKIP_IMAGES,Ha),pt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Rt),ct.unbindTexture()},this.initRenderTarget=function(P){Vt.get(P).__webglFramebuffer===void 0&&qt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?qt.setTextureCube(P,0):P.isData3DTexture?qt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?qt.setTexture2DArray(P,0):qt.setTexture2D(P,0),ct.unbindTexture()},this.resetState=function(){A=0,R=0,U=null,ct.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Dp={type:"change"},Mu={type:"start"},kp={type:"end"},mc=new bi,Np=new ln,tb=Math.cos(70*su.DEG2RAD),qe=new k,gn=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bu=1e-6,gc=class extends ua{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new bn,this._lastTargetPosition=new k,this._quat=new bn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sr,this._sphericalDelta=new sr,this._scale=1,this._panOffset=new k,this._rotateStart=new J,this._rotateEnd=new J,this._rotateDelta=new J,this._panStart=new J,this._panEnd=new J,this._panDelta=new J,this._dollyStart=new J,this._dollyEnd=new J,this._dollyDelta=new J,this._dollyDirection=new k,this._mouse=new J,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nb.bind(this),this._onPointerDown=eb.bind(this),this._onPointerUp=ib.bind(this),this._onContextMenu=hb.bind(this),this._onMouseWheel=ab.bind(this),this._onKeyDown=ob.bind(this),this._onTouchStart=lb.bind(this),this._onTouchMove=cb.bind(this),this._onMouseDown=sb.bind(this),this._onMouseMove=rb.bind(this),this._interceptControlDown=ub.bind(this),this._interceptControlUp=db.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Dp),this.update(),this.state=pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),i<-Math.PI?i+=gn:i>Math.PI&&(i-=gn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=qe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(mc.origin.copy(this.object.position),mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mc.direction))<tb?this.object.lookAt(this.target):(Np.setFromNormalAndCoplanarPoint(this.object.up,this.target),mc.intersectPlane(Np,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bu||this._lastTargetPosition.distanceToSquared(this.target)>bu?(this.dispatchEvent(Dp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gn/60*this.autoRotateSpeed*t:gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;qe.copy(i).sub(this.target);let r=qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new J,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function eb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function nb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ib(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kp),this.state=pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function sb(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=pe.DOLLY;break;case $i.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pe.ROTATE}break;case $i.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Mu)}function rb(s){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function ab(s){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(s.preventDefault(),this.dispatchEvent(Mu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(kp))}function ob(s){this.enabled!==!1&&this._handleKeyDown(s)}function lb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1){this.state=pe.NONE;break}this._handleTouchStartRotate(s),this.state=pe.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1){this.state=pe.NONE;break}this._handleTouchStartPan(s),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=pe.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Mu)}function cb(s){switch(this._trackPointer(s),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=pe.NONE}}function hb(s){this.enabled!==!1&&s.preventDefault()}function ub(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function db(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fp={"clear-night":["Klare Nacht","night"],cloudy:["Bew\xF6lkt","cloudy"],exceptional:["Unwetter","cloudy-alert"],fog:["Nebel","fog"],hail:["Hagel","hail"],lightning:["Gewitter","lightning"],"lightning-rainy":["Gewitterregen","lightning-rainy"],partlycloudy:["Teils bew\xF6lkt","partly-cloudy"],pouring:["Starkregen","pouring"],rainy:["Regen","rainy"],snowy:["Schnee","snowy"],"snowy-rainy":["Schneeregen","snowy-rainy"],sunny:["Sonnig","sunny"],windy:["Windig","windy"],"windy-variant":["Windig","windy-variant"]},Me=s=>`<ha-icon icon="${nt(s.includes(":")?s:`mdi:${s}`)}"></ha-icon>`,Up=s=>Me(`weather-${Fp[s]?.[1]||"cloudy"}`),Op=s=>s==null?"\u2013":`${Math.round(s)}\xB0`,Ea=s=>s.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}),Su=s=>{let t=Math.round((new Date(s).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5);return t<=0?"Heute":t===1?"Morgen":s.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"numeric"})},xc=class{constructor(t,e,n){this.el=t,this.config=e,this.onChange=n,this.ui={hide:{},actions:null},this.isDoorLock=()=>!0,this.forecast=[],this.events=[],this.actions=[],this.summary={rooms:0,lit:0,open:0}}set(t,e){let n=this.el.querySelector(`.${t}`);n.dataset.html!==e&&(n.innerHTML=e,n.dataset.html=e),n.hidden=!e}start(){this.stop(),this.clock=setInterval(()=>this.tick(),1e3),this.calendarTimer=setInterval(()=>this.loadCalendar(),9e5),this.running=!0,this.hass&&(this.tick(),this.subscribeForecast(),this.loadCalendar())}stop(){this.running=!1,clearInterval(this.clock),clearInterval(this.calendarTimer),this.unsub?.then(t=>t()).catch(()=>{}),this.unsub=this.forecastFor=null}ids(t){return Object.keys(this.hass.states).filter(e=>Nt(e)===t).sort()}get weatherId(){return this.config.weather_entity||this.ids("weather")[0]}update(t,e){let n=!this.hass;this.hass=t,e&&(this.summary=e),this.tick(),this.renderWeather(),this.renderPresence(),this.renderEvent(),this.renderSafety(),this.renderActions(),this.running&&(this.subscribeForecast(),n&&this.loadCalendar())}tick(){if(!this.hass)return;let t=new Date,e=t.getHours(),n=e<5?"Gute Nacht":e<11?"Guten Morgen":e<18?"Hallo":"Guten Abend",i=this.hass.user?.name?.split(" ")[0],{rooms:r,lit:a}=this.summary,o=(l,c)=>{let u=this.el.querySelector(l);u.textContent!==c&&(u.textContent=c)};o(".time",Ea(t)),o(".greet-title",i?`${n}, ${i}`:n),o(".greet-sub",`${t.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"})}${r?` \xB7 Licht in ${a} von ${r} R\xE4umen`:""}`)}async subscribeForecast(){let t=this.weatherId,e=t&&this.hass.states[t];if(!e||this.forecastFor===t||!this.hass.connection?.subscribeMessage)return;this.unsub?.then(i=>i()).catch(()=>{}),this.forecastFor=t;let n=e.attributes.supported_features||0;this.forecastType=n&1?"daily":n&4?"twice_daily":"hourly";try{this.unsub=this.hass.connection.subscribeMessage(i=>{this.forecast=i.forecast||[],this.renderWeather()},{type:"weather/subscribe_forecast",forecast_type:this.forecastType,entity_id:t}),await this.unsub}catch{this.unsub=null}}renderWeather(){let t=this.weatherId,e=t&&this.hass.states[t];if(!e)return this.set("weather","");let n=a=>{let o=new Date(a.datetime);return this.forecastType==="hourly"?Ea(o):o.toLocaleDateString("de-DE",{weekday:"short"}).replace(".","")},i=new Date().toDateString(),r=this.forecast.filter(a=>a.is_daytime!==!1&&(this.forecastType==="hourly"||new Date(a.datetime).toDateString()!==i)).slice(0,4);this.set("weather",`<button class="now" data-more="${nt(t)}">${Up(e.state)}<b>${Op(e.attributes.temperature)}</b><small>${nt(Fp[e.state]?.[0]||e.state)}</small></button>
      ${r.map(a=>`<div class="day"><span>${nt(n(a))}</span>${Up(a.condition)}<b>${Op(a.temperature)}</b></div>`).join("")}`)}renderPresence(){let t=(this.config.persons||this.ids("person")).filter(e=>this.hass.states[e]&&!this.ui.hide[e]);this.set("presence",t.map(e=>{let n=this.hass.states[e],i=n.attributes,r=i.friendly_name||e,a=n.state==="home",o=a?"Zuhause":n.state==="not_home"?"Unterwegs":["unknown","unavailable"].includes(n.state)?"Unbekannt":n.state,l=i.entity_picture?`<img src="${nt(i.entity_picture)}" alt="">`:`<i>${nt(r[0].toUpperCase())}</i>`;return`<button class="person ${a?"home":""}" data-more="${nt(e)}">${l}<span>${nt(r)}<small>${nt(o)}</small></span></button>`}).join(""))}async loadCalendar(){let t=this.config.calendars||this.ids("calendar");if(!t.length||!this.hass.callApi)return;let e=new Date,n=new Date(Date.now()+7*864e5),i=await Promise.all(t.map(r=>this.hass.callApi("GET",`calendars/${r}?start=${e.toISOString()}&end=${n.toISOString()}`).catch(()=>null)));this.calendarError=i.every(r=>r===null),this.events=i.flatMap(r=>r||[]).map(r=>({title:r.summary,allDay:!r.start.dateTime,start:new Date(r.start.dateTime||`${r.start.date}T00:00:00`)})).sort((r,a)=>r.start-a.start),this.renderEvent(),this.onChange()}renderEvent(){let t=(this.config.calendars||this.ids("calendar")).length,e=this.events[0],n=e?e.title:this.calendarError?"Kalender nicht erreichbar":"Keine Termine",i=e?`${Su(e.start)}${e.allDay?"":` ${Ea(e.start)}`}${this.events.length>1?`, ${this.events.length-1} weitere`:""}`:"N\xE4chste 7 Tage";this.set("tile-event",t?`${Me("calendar-blank")}<span><b>${nt(n)}</b><small>${nt(i)}</small></span>`:"")}renderSafety(){let t=this.summary.open,e=this.ids("lock").filter(a=>this.isDoorLock(a)),n=e.filter(a=>this.hass.states[a].state!=="locked"),i=e.length?n.length===1?`${this.hass.states[n[0]].attributes.friendly_name||"Schloss"} entriegelt`:n.length?`${n.length} Schl\xF6sser entriegelt`:e.length===1?`${this.hass.states[e[0]].attributes.friendly_name||"Haust\xFCr"} verriegelt`:"Alle Schl\xF6sser verriegelt":t?"Bitte pr\xFCfen":"Alles in Ordnung";this.el.querySelector(".tile-safe").classList.toggle("warn",t>0||n.length>0),this.set("tile-safe",`${Me(t?"window-open-variant":"shield-check-outline")}<span><b>${t?`${t} Fenster/T\xFCr${t===1?"":"en"} offen`:"Alles geschlossen"}</b><small>${i}</small></span>`)}actionList(){if(this.ui.actions)return this.ui.actions;if(this.config.actions)return this.config.actions;let t=(this.config.scenes||this.ids("scene").slice(0,5)).map(e=>({entity:e}));return t.length?t:[{name:"Alles aus",subtitle:"Licht und Musik",icon:"power",builtin:"alloff"},{name:"Alle Lichter an",subtitle:"Ganzes Haus",icon:"lightbulb-group",builtin:"allon"}]}renderActions(){this.actions=this.actionList().filter(e=>!e.off&&(e.builtin||e.snapshot||this.hass.states[e.entity]));let t=e=>/morgen/i.test(e)?"white-balance-sunny":/nacht|schlaf/i.test(e)?"weather-night":/film|kino|tv/i.test(e)?"movie-open-outline":/gehe|weg|\baus\b/i.test(e)?"logout":/home|hause|komme/i.test(e)?"home-import-outline":"palette-outline";this.set("quick",this.actions.map((e,n)=>{let i=e.name||this.hass.states[e.entity].attributes.friendly_name||e.entity,r=e.subtitle||(e.snapshot?"Eigene Szene":e.builtin?"":{scene:"Szene",script:"Skript",automation:"Automation",button:"Taste",input_button:"Taste"}[Nt(e.entity)]||"Umschalten");return`<button class="action" data-act="${n}">${Me(e.icon||t(i))}<span><b>${nt(i)}</b><small>${nt(r)}</small></span></button>`}).join(""))}};var _c={locked:["Verriegelt","lock"],unlocked:["Entriegelt","lock-open-variant"],locking:["Wird verriegelt","lock-clock"],unlocking:["Wird entriegelt","lock-clock"],opening:["Wird ge\xF6ffnet","lock-clock"],open:["Falle ge\xF6ffnet","lock-open-variant"],jammed:["Klemmt","lock-alert"]},Ta=s=>!s||["unavailable","unknown"].includes(s.state)?"offline":["locking","unlocking","opening"].includes(s.state)?`moving ${s.state}`:s.state,fb=/bedien(ungs)?sperre|tasten(feld)?sperre|ger(ä|ae|a)tesperre|display ?sperre|kinder(sicherung|sperre|schutz)|child[ _-]?(lock|protection|safety)|(^|[ ._-])(key|button|panel|control|operation|device|screen|ui)[ _-]?lock(?!ed)/i,pb=["climate","humidifier","fan","vacuum","lawn_mower","water_heater","media_player"];function dr(s,t,e,n={}){if(!s.startsWith("lock.")||n[s])return!1;if(Bp(s,e))return!0;let i=t.entities?.[s];return i?.entity_category||i?.hidden||fb.test(`${s} ${t.states[s]?.attributes.friendly_name||""}`)?!1:!(i?.device_id&&Object.values(t.entities).some(r=>r.device_id===i.device_id&&pb.includes(r.entity_id.split(".")[0])))}var Bp=(s,t)=>t?.floors.flatMap(e=>e.openings).find(e=>e.lock===s);function mb(s,t){let e=t.states[s]?.attributes.battery_level;if(e!=null)return Number(e);let n=t.entities?.[s]?.device_id,i=n&&Object.values(t.entities).find(a=>a.device_id===n&&t.states[a.entity_id]?.attributes.device_class==="battery"&&a.entity_id.startsWith("sensor.")),r=i?Number(t.states[i.entity_id].state):NaN;return Number.isNaN(r)?null:r}function Aa(s,t,e){let n=t.states[s],i=Bp(s,e),r=i?.entity&&t.states[i.entity],a=mb(s,t),o=n?.last_changed&&new Date(n.last_changed),l=o&&o.toDateString()===new Date().toDateString();return{cls:Ta(n),open:zn(r),label:_c[n?.state]?.[0]||"Nicht erreichbar",sub:o&&!Number.isNaN(+o)?`seit ${l?"":`${o.toLocaleDateString("de-DE",{day:"numeric",month:"numeric"})} `}${o.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}`:"",chips:[r&&!["unavailable","unknown"].includes(r.state)?`<span class="${zn(r)?"bad":""}">${Me(zn(r)?"door-open":"door-closed")} T\xFCr ${zn(r)?"offen":"zu"}</span>`:"",a!=null?`<span class="${a<20?"bad":""}">${Me(a<20?"battery-alert-variant-outline":"battery")} ${Math.round(a)} %</span>`:""].join("")}}function zp(s,t,e){let n=t.states[s],i=Aa(s,t,e),r=nt(s);return`<div class="lockhero ${i.cls}" data-lockid="${r}">
    <svg viewBox="0 0 320 250" aria-hidden="true">
      <rect class="door" x="18" y="14" width="214" height="222" rx="10"/><rect class="inset" x="38" y="34" width="174" height="76" rx="6"/><rect class="inset" x="38" y="172" width="174" height="46" rx="6"/>
      <rect class="frame" x="250" y="0" width="52" height="250" rx="6"/>
      ${[62,141,196].map(a=>`<rect class="hole" x="250" y="${a-11}" width="34" height="22" rx="4"/><rect class="bolt" x="196" y="${a-8}" width="52" height="16" rx="5"/>`).join("")}
      <rect class="cover" x="176" y="44" width="56" height="176" rx="0"/>
      <circle class="wave" cx="125" cy="141" r="58"/><circle class="wave w2" cx="125" cy="141" r="58"/>
      <circle class="body" cx="125" cy="141" r="58"/><circle class="track" cx="125" cy="141" r="48"/><circle class="arc" cx="125" cy="141" r="48" pathLength="100"/>
      <g class="knob"><circle cx="125" cy="141" r="33"/><rect x="118" y="112" width="14" height="58" rx="7"/></g>
    </svg>
    <div class="lstate"><b>${i.label}</b><small>${i.sub}</small></div><div class="lchips">${i.chips}</div>
    ${n?.attributes.code_format?`<input class="lcode" type="password" inputmode="${n.attributes.code_format==="number"||/\\d/.test(n.attributes.code_format)?"numeric":"text"}" autocomplete="off" placeholder="Code" aria-label="Code">`:""}
    <label class="slide"><span>Zum Entriegeln schieben</span><i>${Me("chevron-double-right")}</i><input type="range" min="0" max="100" value="0" data-unlock="${r}" aria-label="Zum Entriegeln ganz nach rechts schieben"></label>
    <button class="lockbtn" data-lockact="lock" data-id="${r}">${Me("lock")} Verriegeln</button>
    ${(n?.attributes.supported_features||0)&1?`<label class="slide latch"><span>T\xFCr \xF6ffnen (Falle ziehen)</span><i>${Me("door-open")}</i><input type="range" min="0" max="100" value="0" data-unlock="${r}" data-open="1" aria-label="T\xFCr \xF6ffnen, ganz nach rechts schieben"></label>`:""}
    <button class="lockmore" data-more="${r}">Alle Details</button>
  </div>`}function Hp(s,t,e,n){let i=Aa(t,e,n);s.className=`lockhero ${i.cls}${s.classList.contains("busy")&&!i.cls.startsWith("moving")?" busy":""}`,s.querySelector(".lstate b").textContent=i.label,s.querySelector(".lstate small").textContent=i.sub;let r=s.querySelector(".lchips");r.innerHTML!==i.chips&&(r.innerHTML=i.chips)}var Oe=["light","switch"],Gp={pumpkin:["K\xFCrbislaterne",.4,.4,.38,Oe,{top:1,icon:"pumpkin"}],pumpkins:["K\xFCrbisstapel",.75,.6,.62,Oe,{icon:"pumpkin"}],ghost:["Gespenst",.6,.6,1.35,Oe,{icon:"ghost"}],tombstone:["Grabstein",.6,.25,.85,Oe,{icon:"grave-stone"}],skeleton:["Skelett",.5,.3,1.55,Oe,{icon:"skull"}],spider:["Riesenspinne",1.1,1,.4,Oe,{icon:"spider"}],web:["Spinnennetz",1.1,.04,1.1,Oe,{z:.3,icon:"spider-web"}],bats:["Flederm\xE4use",1.3,.1,.8,Oe,{z:.6,icon:"bat"}],cauldron:["Hexenkessel",.6,.6,.6,Oe,{icon:"pot-steam"}],scarecrow:["Vogelscheuche",1.1,.35,1.7,null,{icon:"account"}],candlearch:["Schwibbogen",.55,.12,.34,Oe,{top:1,icon:"candelabra"}],pyramid:["Weihnachtspyramide",.34,.34,.5,Oe,{top:1,icon:"candelabra-fire"}],adventwreath:["Adventskranz",.42,.42,.2,Oe,{top:1,icon:"candle"}],doorwreath:["T\xFCrkranz",.45,.1,.45,Oe,{z:.85,icon:"circle-double"}],gifts:["Geschenke",.8,.6,.45,null,{icon:"gift"}],reindeer:["Leucht-Rentier",.45,1,1.25,Oe,{icon:"horse-variant"}],nutcracker:["Nussknacker",.32,.3,1.1,null,{icon:"account-tie-hat"}],candycane:["Zuckerstange",.35,.1,1,Oe,{icon:"candycane"}],stockings:["Weihnachtssocken",1.1,.08,.42,null,{z:.75,icon:"gift-outline"}],icicles:["Eiszapfen-Lichter",2,.05,.5,Oe,{z:.95,icon:"string-lights"}],bunny:["Osterhase",.35,.3,.62,null,{icon:"rabbit"}],eggnest:["Osternest",.4,.4,.2,null,{top:1,icon:"egg-easter"}],balloons:["Luftballons",.7,.7,1.7,null,{icon:"balloon"}],garland:["Wimpelkette",2.2,.04,.4,null,{z:1,icon:"flag-triangle"}],cake:["Geburtstagstorte",.34,.34,.32,Oe,{top:1,icon:"cake-variant"}],discoball:["Discokugel",.4,.4,1.5,Oe,{icon:"party-popper"}],heart:["Leuchtherz",.5,.06,.46,Oe,{z:.85,icon:"heart"}],vase:["Blumenvase",.24,.24,.5,null,{top:1,icon:"flower-tulip"}],picture:["Wandbild",.9,.04,.62,null,{z:.78,icon:"image-frame"}],clock:["Wanduhr",.36,.05,.36,null,{z:.95,icon:"clock-outline"}],lantern:["Laterne",.26,.26,.5,Oe,{icon:"lightbulb-outline"}],globe:["Globus",.28,.28,.4,Oe,{top:1,icon:"earth"}],gnome:["Gartenzwerg",.28,.26,.6,null,{icon:"account-tie-hat"}],fountain:["Zimmer-/Gartenbrunnen",.8,.8,.85,["switch"],{icon:"fountain"}],firebowl:["Feuerschale",.8,.8,.45,Oe,{icon:"fire"}]},Vp=["web","bats","doorwreath","stockings","icicles","garland","heart","picture","clock"];function Wp(s,t,e,{g:n,mat:i,add:r,box:a,cyl:o,glow:l,lit:c,rod:u,WOOD:m,DARK:g,WHITE:p}){let f=s.w,_=s.d,h=e.on,d=1908516,v=3107644,M=12596012,w=14725184,T=15985106,S=(x,b,A,R,U,D=1)=>{let V=r(new ue(x,20,14),typeof b=="object"?b:i(b),A,R,U);return V.scale.y=D,V},y=(x,b,A,R,U,D)=>r(new We(x,b,18),i(A),R,U,D),E=(x,b,A,R,U,D)=>r(new De(x,b,10,36),typeof A=="object"?A:i(A),R,U,D),L=(x,b,A,R,U,D)=>{let V=new nn(x.map(([Q,it])=>new J(Q,it)));return r(new En(V,{depth:b,bevelEnabled:!1}),typeof A=="object"?A:i(A),R,U,D)},I=(x,b)=>new kt({color:h?x:b}),B=(x,b,A,R=1)=>{if(!h)return;let U=S(.014*R,new kt({color:16761405}),x,b+.02*R,A);e.anim.push(D=>U.scale.set(1,1.7+.4*Math.sin(D*11+x*70+A*50),1))},F=(x,b,A,R,U)=>{for(let it=0;it<9;it++){let Ct=it*Math.PI*2/9;S(x*.62,it%2?15235612:15764006,b+Math.cos(Ct)*x*.42,A+x*.78,R+Math.sin(Ct)*x*.42,1.24)}if(o(x*.09,x*.14,x*.45,6126133,b,A+x*1.7,R),!U)return;let D=()=>I(16767306,3808520),V=R+x*.99,Q=it=>[[-it,0],[it,0],[0,it*1.5]];for(let it of[-1,1])L(Q(x*.17),.02,D(),b+it*x*.34,A+x*.92,V-x*.06);L([[-.5,.12],[-.3,0],[-.18,.1],[0,-.06],[.18,.1],[.3,0],[.5,.12],[.3,-.2],[0,-.28],[-.3,-.2]].map(([it,Ct])=>[it*x,Ct*x]),.02,D(),b,A+x*.66,V-x*.04)},O=(x,b,A,R)=>{let U=new Ht;U.position.set(0,A,0),R&&(U.rotation.x=Math.PI/2),n.add(U);for(let D=0;D<18;D++){let V=D*Math.PI/9;U.add(r(new qn(b,0),i(D%2?v:3898696),Math.cos(V)*x,Math.sin(V)*x,0))}for(let D=0;D<6;D++){let V=D*Math.PI/3+.3;U.add(S(b*.35,D%2?M:w,Math.cos(V)*x,Math.sin(V)*x,R?-b*.8:b*.9))}};switch(s.type){case"pumpkin":F(f/2.1,0,0,0,!0),h&&e.glowAt(16751150,0,t*.45,_*.45,.9);break;case"pumpkins":F(f*.27,-f*.2,0,0,!0),F(f*.2,f*.27,0,_*.12,!1),F(f*.17,-f*.12,f*.46,0,!1),h&&e.glowAt(16751150,-f*.2,t*.3,_*.42,1);break;case"ghost":{let x=new Ht;n.add(x);let b=[];for(let U=0;U<=16;U++){let D=U/16;b.push(new J(f*(.5-.27*Math.pow(D,1.5))*(D>.82?Math.sqrt(Math.max(0,1-((D-.82)/.18)**2)):1),D*(t-.1)))}let A=r(new ds(b,30),h?new kt({color:15398655,side:xe,transparent:!0,opacity:.92}):i(16054008),0,.1,0),R=A.geometry.attributes.position;for(let U=0;U<R.count;U++){let D=1-R.getY(U)/(t-.1);if(D>.4){let V=Math.atan2(R.getZ(U),R.getX(U)),Q=1+.13*(D-.4)*Math.sin(V*7)*2;R.setX(U,R.getX(U)*Q),R.setZ(U,R.getZ(U)*Q)}}A.geometry.computeVertexNormals(),x.add(A);for(let U of[-1,1]){let D=S(.035,d,U*.075,t*.8,f*.28,1.5);x.add(D)}x.add(S(.04,d,0,t*.68,f*.335,1.5)),h&&(e.anim.push(U=>{x.position.y=.07+.07*Math.sin(U*1.6),x.rotation.y=.2*Math.sin(U*.8)}),e.glowAt(12575743,0,t*.55,0,1.9));break}case"tombstone":{let x=new nn;x.moveTo(-f/2,0),x.lineTo(f/2,0),x.lineTo(f/2,t-f/2),x.absarc(0,t-f/2,f/2,0,Math.PI,!1),r(new En(x,{depth:_*.45,bevelEnabled:!1}),i(9146518),0,0,-_*.22),a(f*1.1,.07,_,7304572,0,.035,0);let b=4935767,A=_*.235;a(.04,.24,.01,b,0,t*.7,A),a(.15,.04,.01,b,0,t*.75,A);for(let R of[.45,.36])a(f*.55,.022,.01,b,0,t*R,A);S(.06,6261310,-f*.4,.08,_*.3,.6),h&&e.glowAt(7266426,0,t*.35,_*.5,1.1);break}case"skeleton":{let b=t/1.55,A=(R,U,D=.018)=>u(R.map(V=>V*b),U.map(V=>V*b),D*b,15855072);S(.1*b,15855072,0,1.42*b,0,1.15),a(.1*b,.05*b,.1*b,15855072,0,1.31*b,.02*b);for(let R of[-1,1])r(new ue(.026*b,10,8),I(8257418,d),R*.038*b,1.43*b,.085*b);A([0,.82,0],[0,1.3,0]);for(let R=0;R<4;R++){let U=E((.135-R*.008)*b,.012*b,15855072,0,(1.18-R*.075)*b,.01);U.rotation.x=Math.PI/2,U.scale.y=.7}A([-.1,.8,0],[.1,.8,0],.035);for(let R of[-1,1])A([0,1.24,0],[R*.19,1.22,0]),A([R*.19,1.22,0],[R*.24,.97,.03]),A([R*.24,.97,.03],[R*.21,.74,.1]),A([R*.08,.8,0],[R*.1,.42,.02],.022),A([R*.1,.42,.02],[R*.1,.03,0]),A([R*.1,.03,0],[R*.11,.02,.12]);h&&e.glowAt(8257418,0,1.4*b,.1,.6);break}case"spider":{let x=f/1.1;S(.2*x,d,0,.24*x,-.14*x,.85),S(.12*x,2829877,0,.22*x,.14*x);for(let b of[-1,1]){r(new ue(.022*x,10,8),I(16726832,9054756),b*.04*x,.27*x,.24*x);for(let A=0;A<4;A++){let R=-.75+A*.5,U=Math.cos(R)*.5*x*b,D=Math.sin(R)*.48*x;u([b*.08*x,.24*x,.05*x],[U*.55,.4*x,D*.6],.014*x,d),u([U*.55,.4*x,D*.6],[U,.01,D],.01*x,d)}}break}case"web":{let x=h?12033023:14672872,b=f/2,A=(R,U)=>[Math.cos(R)*U,t/2+Math.sin(R)*U*(t/f),0];for(let R=0;R<10;R++){let U=R*Math.PI/5;u([0,t/2,0],A(U,b),.005,x);for(let D of[.25,.45,.68,.9])u(A(U,b*D),A(U+Math.PI/5,b*D),.004,x)}S(.045,d,b*.22,t*.62,.03),S(.026,d,b*.22,t*.56,.035),h&&e.glowAt(10185727,0,t/2,.08,f*1.1);break}case"bats":{let x=[[0,.05],[.03,.09],[.05,.05],[.14,.1],[.26,.07],[.21,0],[.17,.02],[.13,-.05],[.09,-.01],[.05,-.07],[0,-.1]],b=[...x,...x.slice(1,-1).reverse().map(([A,R])=>[-A,R])];[[-.32,.62,1],[.05,.88,.75],[.34,.55,.9],[-.05,.3,.7],[.4,.15,.6]].forEach(([A,R,U],D)=>{let V=L(b.map(([Q,it])=>[Q*U,it*U]),.012,2303275,A*f,R*t,.02);V.rotation.z=(D%2?1:-1)*.18,h&&e.anim.push(Q=>{V.scale.x=.72+.28*Math.sin(Q*7+D),V.position.y=R*t+.03*Math.sin(Q*2+D*2)})}),h&&e.glowAt(10185727,0,t/2,0,f);break}case"cauldron":S(f*.46,d,0,t*.5,0,.9),E(f*.37,.035,3356221,0,t*.86,0).rotation.x=Math.PI/2,r(new Ve(f*.35,f*.35,.02,28),I(7072332,4160053),0,t*.89,0);for(let x=0;x<3;x++){let b=x*Math.PI*2/3;o(.03,.02,.16,d,Math.cos(b)*f*.3,.08,Math.sin(b)*f*.3)}if(h){e.puff(t*.9,8117343,1.1),e.glowAt(7072332,0,t*.95,0,1.1);for(let x=0;x<6;x++){let b=S(.035,new kt({color:10944394}),Math.cos(x*2.4)*f*.2,t*.9,Math.sin(x*2.4)*f*.2);e.anim.push(A=>{let R=(A*.8+x*.37)%1;b.scale.setScalar(Math.max(.01,Math.sin(Math.PI*R))),b.position.y=t*.9+R*.05})}}break;case"scarecrow":u([0,0,0],[0,t*.8,0],.03,m),u([-f*.48,t*.68,0],[f*.48,t*.68,0],.025,m),a(.4,.5,.2,10238516,0,t*.56,0,.06);for(let x of[-1,1])a(.3,.13,.14,10238516,x*.32,t*.68,0,.05),S(.06,w,x*.5,t*.68,0),a(.13,.4,.14,3889802,x*.09,t*.3,0,.04);S(.14,14992783,0,t*.85,0);for(let x of[-1,1])S(.018,d,x*.05,t*.87,.125);o(.24,.24,.02,8017460,0,t*.92,0),y(.13,.2,8017460,0,t*.98,0);break;case"candlearch":{let x=new nn;x.absarc(0,0,f/2,0,Math.PI,!1);let b=new hs;b.absarc(0,.001,f/2-.035,0,Math.PI,!1),x.holes.push(b);let A=r(new En(x,{depth:.03,bevelEnabled:!1}),i(m),0,.04,-.015);A.scale.y=(t-.1)/(f/2)*1,a(f,.04,_,m,0,.02,0);for(let R=0;R<7;R++){let U=Math.PI*(.06+R*.88/6),D=Math.cos(U)*(f/2-.018),V=.04+Math.sin(U)*(t-.1);o(.007,.007,.045,T,D,V+.02,0),r(new ue(.011,10,8),I(16765034,12563868),D,V+.05,0)}for(let R of[-.11,.1])y(.04,.12,v,R,.1,0);a(.05,.07,.03,9068351,0,.075,0),h&&e.glowAt(16762976,0,t*.55,.05,.9);break}case"pyramid":{o(f*.48,f*.5,.03,m,0,.015,0);for(let b=0;b<4;b++){let A=b*Math.PI/2+.78;u([Math.cos(A)*f*.42,.03,Math.sin(A)*f*.42],[0,t*.84,0],.008,m),o(.011,.011,.08,T,Math.cos(A+.78)*f*.42,.07,Math.sin(A+.78)*f*.42),B(Math.cos(A+.78)*f*.42,.11,Math.sin(A+.78)*f*.42)}let x=new Ht;n.add(x);for(let[b,A]of[[.1,.3],[.24,.2]]){x.add(o(f*A,f*A,.012,13279851,0,b,0));for(let R=0;R<4;R++){let U=R*Math.PI/2;x.add(y(.016,.055,[M,v,w,3889802][R],Math.cos(U)*f*A*.75,b+.035,Math.sin(U)*f*A*.75))}}for(let b=0;b<10;b++){let A=new Ht;A.rotation.y=b*Math.PI/5,A.position.y=t*.9;let R=a(f*.42,.004,.05,14268812,f*.26,0,0);R.rotation.x=.5,A.add(R),x.add(A)}h&&(e.anim.push(b=>x.rotation.y=b*.9),e.glowAt(16762976,0,t*.35,0,.9));break}case"adventwreath":O(f*.38,f*.13,.05,!0);for(let x=0;x<4;x++){let b=x*Math.PI/2+.78,A=Math.cos(b)*f*.37,R=Math.sin(b)*f*.37;o(.024,.024,.1,M,A,.13,R),B(A,.185,R,1.1)}h&&e.glowAt(16762976,0,.2,0,.8);break;case"doorwreath":{O(f*.37,f*.12,t/2,!1);for(let x of[-1,1]){let b=y(.045,.09,M,x*.045,t*.13,.06);b.rotation.z=x*Math.PI/2}if(S(.022,M,0,t*.13,.07),h)for(let x=0;x<9;x++){let b=x*Math.PI*2/9;S(.012,new kt({color:16766842}),Math.cos(b)*f*.37,t/2+Math.sin(b)*f*.37,.065)}break}case"gifts":for(let[x,b,A,R,U,D,V]of[[-.22,0,.34,.28,.34,M,w],[.18,-.1,.3,.22,.26,3108789,p],[.2,.17,.2,.16,.2,v,M],[-.2,.01,.22,.15,.2,w,M]]){let Q=D===w?.28:0;a(A,R,U,D,x*(f/.8),Q+R/2,b*(_/.6),.008),a(A+.006,R+.004,.03,V,x*(f/.8),Q+R/2,b*(_/.6),.002),a(.03,R+.005,U+.006,V,x*(f/.8),Q+R/2,b*(_/.6),.002);for(let it of[-1,1]){let Ct=E(.03,.009,V,x*(f/.8)+it*.03,Q+R+.02,b*(_/.6));Ct.rotation.y=it*.5}}break;case"reindeer":{let x=h?16773314:12159574,b=(D,V,Q,it)=>r(D,h?new kt({color:x}):i(x),V,Q,it),A=(D,V,Q)=>{let it=u(D,V,Q,x);h&&(it.material=new kt({color:x}))},R=b(new Zr(.13,_*.38,6,16),0,t*.55,0);R.rotation.x=Math.PI/2;for(let D of[-1,1])for(let V of[-.24,.24])A([D*.08,t*.5,V*_],[D*.09,0,V*_+.02],.022);A([0,t*.58,_*.28],[0,t*.78,_*.4],.055);let U=b(new ue(.085,16,12),0,t*.81,_*.45);U.scale.z=1.6,r(new ue(.03,12,10),I(16726832,M),0,t*.8,_*.45+.14);for(let D of[-1,1])A([D*.03,t*.86,_*.42],[D*.16,t*.98,_*.38],.011),A([D*.1,t*.925,_*.4],[D*.1,t,_*.42],.009),A([D*.16,t*.98,_*.38],[D*.19,t,_*.44],.009);a(.28,.035,.05,M,0,t*.68,_*.33),h&&e.glowAt(16767370,0,t*.6,0,1.7);break}case"nutcracker":{let x=t/1.1,b=(A,R,U,D,V,Q,it)=>a(D*x,V*x,Q*x,it,A*x,R*x,U*x,.015);b(0,.03,0,.3,.06,.26,v);for(let A of[-1,1])b(A*.065,.13,0,.1,.16,.13,d),b(A*.065,.3,0,.1,.2,.12,p),b(A*.17,.57,0,.07,.3,.1,M),S(.035*x,15780256,A*.17*x,.41*x,0);b(0,.57,0,.26,.34,.16,M),b(0,.47,.01,.27,.04,.16,d);for(let A of[.55,.62,.69])S(.014*x,w,0,A*x,.085*x);b(0,.83,0,.18,.18,.16,15780256),b(0,.79,.085,.09,.05,.02,16777215),b(0,.74,.06,.13,.08,.06,16777215);for(let A of[-1,1])S(.012*x,d,A*.04*x,.86*x,.083*x);b(0,1,0,.19,.18,.17,d),b(0,.93,0,.2,.03,.18,w);break}case"candycane":{let x=f*.34,b=t-x;for(let A=0;A<14;A++){let R=A%2?M:16777215,U=A/14,D=(A+1)/14,V=b+Math.PI*x,Q=Ct=>{let Y=Ct*V;if(Y<b)return[-x,Y,0];let gt=(Y-b)/x;return[-Math.cos(gt)*x,b+Math.sin(gt)*x,0]},it=u(Q(U),Q(D),.035,R);h&&(it.material=new kt({color:A%2?16734800:16777215}))}h&&e.glowAt(16756904,0,t*.6,0,1);break}case"stockings":{u([-f/2,t,0],[f/2,t,0],.012,m),[M,v,M,3889802].forEach((x,b)=>{let A=(b-1.5)*(f/4);a(.12,.25,.05,x,A,t-.17,0,.02),a(.2,.11,.05,x,A+.04,t-.32,0,.03),a(.14,.06,.06,16777215,A,t-.05,0,.02)});break}case"icicles":{u([-f/2,t,0],[f/2,t,0],.008,p);let x=Math.round(f/.1);for(let b=0;b<=x;b++){let A=-f/2+b*f/x,R=t*(.35+.6*Math.abs(Math.sin(b*1.9)));for(let U=1;U<=4;U++){let D=r(new ue(.014,8,6),new kt({color:h?14676223:11187391}),A,t-R*U/4,0);h&&e.anim.push(V=>D.scale.setScalar(.7+.5*Math.max(0,Math.sin(V*2.5-U*.9+b))))}}h&&e.glowAt(12574975,0,t*.6,.05,f*.7);break}case"bunny":{let x=t/.62,b=11569763;S(.13*x,b,0,.14*x,0,1.15),S(.09*x,15853268,0,.13*x,.06*x,1.2),S(.095*x,b,0,.35*x,.02*x);for(let A of[-1,1])S(.032*x,b,A*.045*x,.52*x,0,3),S(.017*x,15775928,A*.045*x,.52*x,.02*x,4),S(.05*x,b,A*.08*x,.03*x,.1*x,.6),S(.012*x,d,A*.036*x,.37*x,.105*x);S(.014*x,15043210,0,.34*x,.115*x),S(.04*x,16777215,0,.1*x,-.13*x);break}case"eggnest":E(f*.34,f*.13,13081163,0,.055,0).rotation.x=Math.PI/2,o(f*.33,f*.3,.04,9416782,0,.03,0),[[0,0,15755914],[.085,.04,5220832],[-.085,.03,15909198],[.02,-.09,7323770],[-.05,.1,11107296]].forEach(([x,b,A])=>S(.045,A,x,.11,b,1.35));break;case"balloons":[[0,1,0,M],[-.24,.84,.1,3112912],[.24,.87,.04,15909198],[.06,.72,.22,3711337],[-.1,.9,-.22,11096016]].forEach(([x,b,A,R],U)=>{let D=new Ht;n.add(D);let V=f/.7;D.add(S(.15,R,x*V,b*(t-.18),A*V,1.18),u([0,.06,0],[x*V,b*(t-.18)-.17,A*V],.003,10133672)),e.anim.push(Q=>{D.rotation.z=.025*Math.sin(Q*.9+U),D.rotation.x=.02*Math.cos(Q*.7+U*2)})}),o(.06,.07,.06,g,0,.03,0);break;case"garland":{let x=Math.round(f/.2),b=A=>t-.03-Math.sin(Math.PI*A)*.16;for(let A=0;A<x;A++){let R=A/x,U=(A+1)/x,D=-f/2+(R+.5/x)*f;u([-f/2+R*f,b(R),0],[-f/2+U*f,b(U),0],.004,p),L([[-.075,0],[.075,0],[0,-.17]],.006,[M,15909198,3112912,3711337,11096016][A%5],D,b(R+.5/x),0)}break}case"cake":o(f*.5,f*.5,.012,p,0,.006,0),o(f*.42,f*.42,.12,16112092,0,.07,0),E(f*.42,.014,16777215,0,.13,0).rotation.x=Math.PI/2,o(f*.28,f*.28,.09,9067066,0,.175,0),E(f*.28,.012,16777215,0,.22,0).rotation.x=Math.PI/2;for(let x=0;x<6;x++){let b=x*Math.PI/3,A=Math.cos(b)*f*.19,R=Math.sin(b)*f*.19;o(.007,.007,.06,[5220832,15909198,15755914][x%3],A,.25,R),B(A,.285,R,.9)}h&&e.glowAt(16762976,0,.3,0,.5);break;case"discoball":{o(f*.45,f*.5,.03,g,0,.015,0),u([f*.42,.02,0],[f*.42,t,0],.014,g),u([f*.42,t,0],[0,t,0],.012,g),u([0,t,0],[0,t-.18,0],.004,g);let x=new Kt(new qn(f*.42,3),new pn({color:13620958,flatShading:!0,emissive:h?5595248:0}));x.position.set(0,t-.18-f*.42,0),n.add(x),h&&(e.anim.push(b=>x.rotation.y=b*1.2),[16731501,5096447,16765517,9133302].forEach((b,A)=>{let R=r(new We(.13,1.1,14,1,!0),new kt({color:b,transparent:!0,opacity:.28,depthWrite:!1,side:xe}),0,0,0),U=new Ht;U.position.copy(x.position),R.position.y=-.6;let D=new Ht;D.rotation.z=.85,D.add(R),U.add(D),n.add(U),e.anim.push(V=>U.rotation.y=V*.9+A*Math.PI/2)}));break}case"heart":{let x=new nn,b=f/1.1;x.moveTo(0,-.45*b),x.bezierCurveTo(-.75*b,.02*b,-.52*b,.6*b,0,.24*b),x.bezierCurveTo(.52*b,.6*b,.75*b,.02*b,0,-.45*b),r(new En(x,{depth:.04,bevelEnabled:!1}),I(16734840,14256792),0,t/2,-.02),h&&e.glowAt(16734840,0,t/2,.06,1.1);break}case"vase":{let x=[[.05,0],[.075,.04],[.085,.1],[.05,.17],[.045,.2],[.058,.22]].map(([b,A])=>new J(b*(f/.24),A*(t/.5)));r(new ds(x,26),i(5211816),0,0,0),[[0,.46,0,14831722],[-.07,.4,.03,15909198],[.07,.41,-.02,15239856],[.02,.38,.07,16777215],[-.03,.43,-.06,11107296]].forEach(([b,A,R,U])=>{u([0,.2,0],[b,A,R],.005,5016127),S(.036,U,b,A,R,.85),S(.013,16242548,b,A+.022,R)});break}case"picture":{a(f,t,_,3812902,0,t/2,0,.006),a(f-.08,t-.08,.01,16250092,0,t/2,_/2,.002);let x=_/2+.006;a(f-.24,t-.24,.004,12573160,0,t/2,x,.001),r(new Hi(.05,24),new pn({color:15906894}),f*.16,t*.62,x+.004),L([[-(f-.24)/2,0],[-f*.1,t*.27],[f*.05,t*.1],[f*.17,t*.2],[(f-.24)/2,0]],.002,6983546,0,.12,x+.003);break}case"clock":{o(f/2,f/2,_,2830134,0,t/2,0).rotation.x=Math.PI/2,o(f*.44,f*.44,.006,16777215,0,t/2,_/2).rotation.x=Math.PI/2;for(let b=0;b<12;b++){let A=b*Math.PI/6;a(.008,.026,.004,d,Math.sin(A)*f*.37,t/2+Math.cos(A)*f*.37,_/2+.005,.001).rotation.z=-A}let x=(b,A,R,U)=>{let D=new Ht;D.position.set(0,t/2,_/2+.008),n.add(D),D.add(a(A,b,.004,R,0,b/2,0,.001));let V=()=>D.rotation.z=-U(new Date);V(),e.anim.push(V)};x(f*.22,.012,d,b=>(b.getHours()%12+b.getMinutes()/60)*(Math.PI/6)),x(f*.34,.008,d,b=>(b.getMinutes()+b.getSeconds()/60)*(Math.PI/30)),x(f*.36,.004,M,b=>b.getSeconds()*(Math.PI/30));break}case"lantern":a(f,.03,_,d,0,.015,0);for(let x of[-1,1])for(let b of[-1,1])a(.018,t*.62,.018,d,x*(f/2-.012),t*.33,b*(_/2-.012));{let x=r(new We(f*.78,t*.2,4),i(d),0,t*.74,0);x.rotation.y=Math.PI/4}E(.045,.007,d,0,t*.91,0),o(.045,.045,t*.3,T,0,t*.18,0),B(0,t*.34,0,1.6),h&&e.glowAt(16757575,0,t*.36,0,1.1);break;case"globe":{let x=f*.42,b=new Ht;b.position.y=t*.58,b.rotation.z=-.41,n.add(b);let A=new Ht;b.add(A),A.add(new Kt(new ue(x,28,20),h?new kt({color:6009066}):i(4032198)));for(let[U,D,V]of[[.2,.5,.5],[.9,-.1,.42],[2.4,.4,.55],[3.4,.1,.45],[4.4,-.4,.38],[5.3,.5,.4]]){let Q=new Kt(new ue(x*V,14,10),h?new kt({color:9425018}):i(7317594));Q.position.set(Math.cos(U)*Math.cos(D)*x*.66,Math.sin(D)*x*.66,Math.sin(U)*Math.cos(D)*x*.66),A.add(Q)}e.anim.push(U=>A.rotation.y=U*.15);let R=r(new De(x*1.1,.008,8,30,Math.PI),i(w),0,t*.58,0);R.rotation.z=-Math.PI/2-.41,o(.014,.014,t*.13,w,0,t*.08,0),o(f*.28,f*.32,.025,m,0,.013,0);break}case"gnome":{let x=t/.6;for(let b of[-1,1])S(.05*x,5913126,b*.05*x,.03*x,.03*x,.6);o(.07*x,.11*x,.24*x,3108789,0,.17*x,0),o(.095*x,.1*x,.03*x,d,0,.14*x,0),S(.075*x,15780256,0,.33*x,0),S(.07*x,16777215,0,.28*x,.04*x,1.3),S(.018*x,15043194,0,.34*x,.08*x);for(let b of[-1,1])S(.008*x,d,b*.026*x,.365*x,.07*x),S(.028*x,15780256,b*.12*x,.2*x,.03*x);y(.085*x,.24*x,M,0,.5*x,0);break}case"fountain":o(f*.5,f*.44,.22,10133670,0,.11,0),o(f*.45,f*.45,.01,4890576,0,.225,0),o(.06,.09,t*.55,10133670,0,t*.4,0),o(f*.25,f*.1,.09,10133670,0,t*.7,0),o(f*.22,f*.22,.01,4890576,0,t*.755,0),S(.05,10133670,0,t*.8,0),h&&e.jet(t*.84,.23,f*.36);break;case"firebowl":{let x=[[.02,0],[.24,.05],[.38,.16],[.4,.2]].map(([A,R])=>new J(A*(f/.8),R)),b=r(new ds(x,30),new pn({color:3814192,side:xe}),0,.14,0);for(let A=0;A<3;A++){let R=A*Math.PI*2/3;u([Math.cos(R)*f*.3,0,Math.sin(R)*f*.3],[Math.cos(R)*f*.22,.22,Math.sin(R)*f*.22],.016,d),u([Math.cos(R)*.2,.28,Math.sin(R)*.2],[-Math.cos(R)*.12,.38,-Math.sin(R)*.12],.035,7031346)}h&&([[0,0,1.3],[.1,.05,1],[-.1,.04,1.05],[.02,-.1,.9]].forEach(([A,R,U],D)=>{for(let[V,Q]of[[.1,16738847],[.055,16765517]]){let it=r(new We(V*U,.36*U*(V>.06?1:.65),10),new kt({color:Q,transparent:!0,opacity:.88}),A,.42,R);e.anim.push(Ct=>{it.scale.y=.85+.25*Math.sin(Ct*9+D*2+V*30),it.position.y=.34+.17*U*it.scale.y})}}),e.glowAt(16747054,0,.5,0,1.9),e.puff(.75,10133672,.9));break}default:return!1}return!0}var An=["media_player","switch","remote","binary_sensor"],Rn=["switch","sensor","binary_sensor"],Cn=["light","switch"],wu={ceilinglamp:["Deckenlampe",.45,.45,.1,Cn,{z:2.1,icon:"ceiling-light"}],pendant:["H\xE4ngelampe",.42,.42,.85,Cn,{z:1.35,icon:"ceiling-light"}],pendantbar:["Esstischlampe (3 Schirme)",1.1,.24,.85,Cn,{z:1.35,icon:"ceiling-light-multiple"}],chandelier:["Kronleuchter",.75,.75,.9,Cn,{z:1.3,icon:"chandelier"}],spots:["Deckenspots",.9,.9,.06,Cn,{z:2.14,icon:"ceiling-light-multiple"}],tracklight:["Schienenstrahler",1.2,.14,.22,Cn,{z:1.98,icon:"track-light"}],walllamp:["Wandlampe",.2,.16,.3,Cn,{z:1.05,icon:"wall-sconce"}],ceilingfan:["Deckenventilator",1.2,1.2,.35,["fan","switch"],{z:1.9,icon:"ceiling-fan"}],tablelamp:["Tischlampe",.25,.25,.42,Cn,{top:1,icon:"lamp"}],ledstrip:["LED-Streifen",1.5,.06,.04,Cn,{z:1,icon:"led-strip-variant"}],nightstand:["Nachttisch",.45,.4,.5],dresser:["Kommode",1.2,.45,.85],officechair:["B\xFCrostuhl",.6,.6,1.05],barstool:["Barhocker",.38,.38,.75],bunkbed:["Etagenbett",1,2.05,1.6],crib:["Babybett",.7,1.3,.85],mirror:["Spiegel",.6,.05,1.5],piano:["Klavier",1.45,.6,1.15],console:["Spielkonsole (stehend)",.14,.3,.36,An,{top:1,icon:"controller"}],consoleflat:["Spielkonsole (liegend)",.34,.28,.08,An,{top:1,icon:"controller"}],handheld:["Handheld mit Dock",.26,.1,.17,An,{top:1,icon:"nintendo-switch"}],pc:["Gaming-PC",.24,.46,.48,An,{icon:"desktop-tower"}],laptop:["Laptop",.36,.3,.24,An,{top:1,icon:"laptop"}],walltv:["Fernseher an der Wand",1.4,.06,.8,An,{z:.62,icon:"television"}],projector:["Beamer",.34,.28,.13,An,{top:1,icon:"projector"}],projscreen:["Leinwand",2,.08,1.35,An,{icon:"projector-screen"}],soundbar:["Soundbar",.95,.1,.07,An,{top:1,icon:"soundbar"}],standspeaker:["Standlautsprecher",.24,.3,1,An,{icon:"speaker"}],smartspeaker:["Smart Speaker",.14,.14,.16,An,{top:1,icon:"speaker-wireless"}],turntable:["Plattenspieler",.44,.36,.13,An,{top:1,icon:"record-player"}],ac:["Klimaanlage (Wand)",.9,.22,.3,["climate","switch"],{z:1.12,icon:"air-conditioner"}],acmobile:["Mobile Klimaanlage",.45,.38,.8,["climate","switch"],{icon:"air-conditioner"}],acoutdoor:["W\xE4rmepumpe / Au\xDFenger\xE4t",1,.42,.85,["climate","water_heater","switch","sensor","binary_sensor"],{icon:"heat-pump-outline"}],underfloor:["Fu\xDFbodenheizung",.6,.6,.03,["climate","switch","valve"],{icon:"heating-coil"}],thermostat:["Thermostat (Wand)",.13,.04,.13,["climate","sensor"],{z:1.1,icon:"thermostat"}],radiator:["Heizk\xF6rper",.9,.12,.6,["climate","switch"],{icon:"radiator"}],fanheater:["Heizl\xFCfter",.26,.18,.5,["climate","switch"],{icon:"radiator"}],standfan:["Standventilator",.45,.45,1.25,["fan","switch"],{icon:"fan"}],purifier:["Luftreiniger",.3,.3,.6,["fan","switch"],{icon:"air-purifier"}],humidifier:["Luftbefeuchter",.24,.24,.35,["humidifier","switch"],{top:1,icon:"air-humidifier"}],dehumidifier:["Luftentfeuchter",.35,.25,.55,["humidifier","switch"],{icon:"air-humidifier-off"}],boiler:["Warmwasserspeicher",.6,.6,1.4,["water_heater","switch","sensor","binary_sensor"],{icon:"water-boiler"}],vacuum:["Saugroboter",.38,.5,.12,["vacuum"],{icon:"robot-vacuum"}],stickvac:["Akkusauger",.26,.26,1.15,Rn,{icon:"vacuum"}],dryer:["Trockner",.6,.6,.85,Rn,{icon:"tumble-dryer"}],dishwasher:["Geschirrsp\xFCler",.6,.6,.85,Rn,{icon:"dishwasher"}],oven:["Herd mit Backofen",.6,.6,.9,Rn,{icon:"stove"}],hood:["Dunstabzugshaube",.6,.45,.35,["fan","switch","light"],{z:1.35,icon:"fan"}],microwave:["Mikrowelle",.48,.36,.28,Rn,{top:1,icon:"microwave"}],coffee:["Kaffeemaschine",.26,.38,.36,Rn,{top:1,icon:"coffee-maker"}],kettle:["Wasserkocher",.18,.18,.24,Rn,{top:1,icon:"kettle"}],trash:["M\xFClleimer",.3,.3,.6,["sensor","binary_sensor"],{icon:"trash-can"}],shower:["Dusche",.9,.9,1.5,["switch","valve","sensor","binary_sensor"],{icon:"shower"}],camera:["Kamera",.12,.2,.14,["camera","switch"],{z:1.3,icon:"cctv"}],router:["WLAN-Router",.26,.16,.2,["binary_sensor","device_tracker","sensor","switch"],{top:1,icon:"router-wireless"}],server:["Server / NAS",.3,.3,.45,Rn,{icon:"server"}],walltablet:["Wandtablet",.28,.03,.2,An,{z:1,icon:"tablet-dashboard"}],printer3d:["3D-Drucker",.42,.42,.5,Rn,{top:1,icon:"printer-3d"}],printer:["Drucker",.44,.36,.22,Rn,{top:1,icon:"printer"}],battery:["Stromspeicher",.6,.25,1.1,["sensor","binary_sensor","switch"],{icon:"home-battery"}],wallbox:["Wallbox",.3,.16,.42,["switch","sensor","binary_sensor"],{z:.8,icon:"ev-station"}],aquarium:["Aquarium",1,.4,.5,["light","switch","sensor"],{top:1,icon:"fishbowl"}],petfeeder:["Futterautomat",.24,.32,.38,["switch","button","sensor","binary_sensor"],{icon:"paw"}],treadmill:["Laufband",.75,1.7,1.25,Rn,{icon:"run"}],exbike:["Heimtrainer",.5,1.1,1.2,Rn,{icon:"bike"}],mower:["M\xE4hroboter",.6,.85,.25,["lawn_mower","vacuum","switch"],{icon:"robot-mower"}],grill:["Grill",1.1,.55,1.05,Rn,{icon:"grill"}],gardentable:["Gartentisch mit St\xFChlen",1.9,1.9,.74],parasol:["Sonnenschirm",2.4,2.4,2.1,["cover","switch"],{icon:"umbrella-beach"}],lounger:["Sonnenliege",.7,1.9,.6],hottub:["Whirlpool",1.9,1.9,.8,["switch","climate","light"],{icon:"hot-tub"}],trampoline:["Trampolin",2.6,2.6,.7],sprinkler:["Rasensprenger",.2,.2,.25,["switch","valve"],{icon:"sprinkler"}],stringlights:["Lichterkette",3,.1,1.9,Cn,{icon:"string-lights"}],solar:["Solarmodul",1.7,1,.6,["sensor","binary_sensor"],{icon:"solar-power"}],mailbox:["Briefkasten",.35,.2,1.15,["binary_sensor","sensor"],{icon:"mailbox"}],bicycle:["Fahrrad",.5,1.7,1.05],motorbike:["Motorrad / Roller",.65,1.9,1.1],shed:["Gartenhaus",2.2,1.8,2],snowman:["Schneemann",.7,.7,1.45,Cn,{icon:"snowman"}],candle:["Kerzen",.24,.16,.2,Cn,{top:1,icon:"candle"}],starlight:["Leuchtstern",.45,.08,.45,Cn,{z:.95,icon:"star"}],...Gp},Eu={tv:.43,desk:.75,table:.75,coffeetable:.45,kitchen:.9,dresser:.85,nightstand:.5,washer:.85,dryer:.85,gardentable:.74},$p=["rug","ceilinglamp","pendant","pendantbar","chandelier","spots","tracklight","walllamp","ceilingfan","underfloor","thermostat","table","coffeetable","desk","chair","bed","barstool","ledstrip","walltv","ac","camera","wallbox","walltablet","starlight","hood","parasol","stringlights","vacuum","mower","lounger"],Tu=["soundbar","standspeaker","smartspeaker","turntable"];function Xp(s){if(!s||["unavailable","unknown","off"].includes(s.state))return!1;switch(Nt(s.entity_id)){case"sensor":{let t=s.attributes.unit_of_measurement,e=Number(s.state);return t==="W"||t==="kW"?e*(t==="kW"?1e3:1)>5:/^(on|an|run|running|wash|washing|rinsing|spinning|dry|drying|print|printing|heating|cooking|brewing|charging|active|aktiv|läuft|in_use)$/i.test(s.state)}case"climate":return s.attributes.hvac_action?!["idle","off"].includes(s.attributes.hvac_action):!0;case"media_player":return s.state!=="standby";case"vacuum":return s.state==="cleaning";case"lawn_mower":return s.state==="mowing";case"device_tracker":return s.state==="home";case"camera":case"water_heater":return!0;default:return Ii.includes(s.state)}}var Au=["ac","acmobile"];function Ru(s,t){if(!s||Nt(s.entity_id)!=="climate"||["off","unavailable","unknown"].includes(s.state))return null;let e=s.attributes,n={heat:"heating",cool:"cooling",dry:"drying",fan_only:"fan"}[s.state];if(Au.includes(t)){if(n)return n;if(["heating","cooling","drying","fan"].includes(e.hvac_action))return e.hvac_action;let i=e.current_temperature,r=e.temperature??(i>e.target_temp_high?e.target_temp_high:i<e.target_temp_low?e.target_temp_low:i);return i==null||r==null||i===r?"fan":i>r?"cooling":"heating"}return e.hvac_action||(n==="cooling"||t)&&n||null}function qp(s,t,e,n){let{g:i,mat:r,add:a,box:o,cyl:l,screen:c,glow:u,legs:m,WOOD:g,DARK:p,WHITE:f,FABRIC:_}=n,h=s.w,d=s.d,v=e.on,M=1711394,w=12830927,T=(x,b,A,R,U,D=3817287)=>a(x,new kt({color:v?b:D}),A,R,U),S=(x,b,A,R,U=.03,D=.012)=>T(new be(U,D,.006),x,b,A,R),y=(x,b,A,R)=>{let U=new k(...x),D=new k(...b),V=l(A,A,U.distanceTo(D),R,...U.clone().add(D).multiplyScalar(.5).toArray());return V.quaternion.setFromUnitVectors(new k(0,1,0),D.sub(U).normalize()),V},E=(x,b,A,R,U=.03)=>{let D=a(new De(R,U,8,28),r(M),x,b,A);return D.rotation.y=Math.PI/2,D},L=(x,b,A)=>{o(.15,.035,.07,2830134,x,b,A,.016);for(let R of[-1,1])l(.014,.014,.014,7041664,x+R*.03,b+.022,A)},I=(x,b,A)=>v&&e.anim.push(R=>x.rotation[b]=R*A),B=(x,b)=>{a(new De(h*.27,.028,10,30),r(p),0,x,b);let A=T(new Hi(h*.26,24),8042734,0,x,b+.004,2764857),R=new Ht;for(let U=0;U<3;U++){let D=new Kt(new be(h*.46,.022,.005),new kt({color:v?15135487:4673632}));D.rotation.z=U*Math.PI/3,R.add(D)}R.position.copy(A.position),R.position.z+=.006,i.add(R),I(R,"z",4)},F=(x,b,A,R,U,D=4)=>{let V=new Ht;for(let Q=0;Q<D;Q++){let it=new Kt(new be(x*.95,x*.34,.01),r(U));it.position.x=x*.47;let Ct=new Ht;Ct.rotation.z=Q*Math.PI*2/D,Ct.add(it),V.add(Ct)}V.position.set(b,A,R),i.add(V),a(new De(x,.014,8,32),r(p),b,A,R+.01),I(V,"z",9)},O=(x,b,A,R,U,D)=>{l(x,b,A,14275786,R,U,D)};switch(s.type){case"ceilinglamp":l(h*.5,h*.5,t*.45,f,0,t*.78,0),T(new Ve(h*.47,h*.4,t*.55,32),e.color,0,t*.28,0,14278114),a(new De(h*.49,.008,8,40),r(w),0,t*.55,0).rotation.x=Math.PI/2,v&&u(0,1.1);break;case"pendant":case"pendantbar":{let x=s.type==="pendantbar",b=x?Math.min(d*.5,h*.13):h*.5,A=t-.03;x?o(h*.8,.03,.06,p,0,A,0):l(.06,.06,.03,p,0,A,0);for(let R of x?[-.34,0,.34]:[0]){y([R*h,b*.85,0],[R*h,A,0],.005,M);let U=T(new ue(b,28,16,0,Math.PI*2,0,Math.PI*.55),e.color,R*h,b*.12,0,14014943);U.scale.y=.85,U.material.side=xe;let D=a(new ue(b*1.02,28,8,0,Math.PI*2,0,Math.PI*.2),r(3093564),R*h,b*.12,0);if(D.scale.y=.87,v){let V=e.glow();V.position.set(R*h,0,0),V.position.y=b*.5,V.scale.setScalar(x?.75:1.3),i.add(V)}}break}case"chandelier":{y([0,.2,0],[0,t,0],.008,13608522),l(.06,.06,.03,13608522,0,t-.015,0),a(new ue(.055,18,12),r(13608522),0,.2,0),a(new ue(.03,14,10),r(13608522),0,.1,0);for(let b=0;b<6;b++){let A=b*Math.PI/3,R=Math.cos(A),U=Math.sin(A),D=h*.44;y([0,.18,0],[R*D*.6,.09,U*D*.6],.008,13608522),y([R*D*.6,.09,U*D*.6],[R*D,.17,U*D],.008,13608522),l(.03,.018,.016,13608522,R*D,.18,U*D),l(.011,.011,.07,f,R*D,.22,U*D);let V=T(new ue(.019,12,10),e.color,R*D,.275,U*D,14278114);V.scale.y=1.6}v&&u(.24,1.3);break}case"spots":for(let x of[-1,1])for(let b of[-1,1]){let A=x*h*.38,R=b*d*.38;if(l(.06,.06,t*.6,w,A,t*.6,R),T(new Ve(.045,.045,.012,20),e.color,A,t*.26,R,12172998),v){let U=e.glow();U.position.set(A,0,R),U.scale.setScalar(.4),i.add(U)}}break;case"tracklight":o(h,.03,.04,f,0,t-.015,0);for(let x of[-.38,-.13,.13,.38]){y([x*h,t-.03,0],[x*h,t*.5,0],.008,w);let b=new Ht;if(b.position.set(x*h,t*.42,0),b.rotation.x=x>0==Math.abs(x)>.2?.5:-.5,i.add(b),b.add(l(.035,.045,.11,3093564,0,0,0),T(new Ve(.038,.038,.008,20),e.color,0,-.057,0,12172998)),v){let A=e.glow();A.position.set(x*h,t*.15,0),A.scale.setScalar(.4),i.add(A)}}break;case"walllamp":o(h*.4,t*.5,.025,w,0,t*.45,-d/2+.013),y([0,t*.45,-d/2],[0,t*.45,0],.012,w),T(new Ve(h*.42,h*.3,t*.6,24,1,!0),e.color,0,t*.55,.01,14275784).material.side=xe,v&&u(t*.55,1,.05);break;case"ceilingfan":{y([0,.14,0],[0,t,0],.016,w),l(.07,.07,.03,w,0,t-.015,0),l(.1,.12,.1,f,0,.1,0),a(new ue(.085,20,12),r(16052712),0,.05,0);let x=new Ht;x.position.y=.11,i.add(x);for(let b=0;b<4;b++){let A=new Ht;A.rotation.y=b*Math.PI/2;let R=o(h*.37,.012,.13,g,h*.3,0,0,.005);R.rotation.x=.18,A.add(R),x.add(A)}I(x,"y",7);break}case"tablelamp":l(h*.3,h*.34,.03,p,0,.015,0),l(.012,.012,t*.55,p,0,t*.3,0),T(new Ve(h*.28,h*.48,t*.42,24),e.color,0,t*.78,0,12896463),v&&u(t*.75,.9);break;case"ledstrip":if(T(new be(h,t,d),e.color,0,t/2,0,13948892),v)for(let x=-2;x<=2;x++){let b=e.glow();b.position.set(x*h/5,0,.06),b.scale.setScalar(.7),b.material.opacity=.35,i.add(b)}break;case"nightstand":o(h,t-.08,d,g,0,.08+(t-.08)/2,0),o(h-.08,.15,.012,12950124,0,t-.13,d/2),o(.1,.018,.02,p,0,t-.13,d/2+.012);break;case"dresser":o(h,t-.08,d,14998993,0,.08+(t-.08)/2,0),o(h-.1,.08,d-.1,p,0,.04,0);for(let x=0;x<3;x++)for(let b of[-1,1]){let A=.22+x*((t-.16)/3);o(h/2-.04,(t-.2)/3,.012,15986405,b*h/4,A,d/2),o(.14,.016,.02,p,b*h/4,A+.05,d/2+.012)}break;case"officechair":for(let x=0;x<5;x++){let b=x*Math.PI*2/5;y([0,.09,0],[Math.cos(b)*h*.45,.06,Math.sin(b)*h*.45],.018,p),l(.028,.028,.03,M,Math.cos(b)*h*.45,.03,Math.sin(b)*h*.45)}l(.025,.025,.36,p,0,.27,0),o(h*.82,.09,d*.8,3621201,0,.48,.02,.04),o(h*.76,t-.56,.08,3621201,0,.56+(t-.56)/2,-d*.38,.04);for(let x of[-1,1])o(.05,.03,d*.45,p,x*h*.42,.66,0);break;case"barstool":l(h*.42,h*.45,.025,w,0,.013,0),l(.025,.025,t-.06,w,0,t/2,0),l(h*.48,h*.44,.07,3621201,0,t-.035,0);break;case"bunkbed":for(let x of[-1,1])for(let b of[-1,1])o(.07,t,.07,g,x*(h/2-.035),t/2,b*(d/2-.035));for(let x of[.3,1.12])o(h,.1,d,g,0,x,0),o(h-.1,.12,d-.1,f,0,x+.1,0,.05),o(h-.08,.07,d*.6,7311305,0,x+.16,d*.15),o(h*.6,.09,.3,16777215,0,x+.18,-d/2+.26,.04);for(let x=1;x<6;x++)o(.34,.03,.03,g,.1,x*.22,d/2+.03);break;case"crib":o(h,.06,d,f,0,.35,0),o(h-.08,.09,d-.08,13623538,0,.42,0,.04);for(let x of[-1,1]){o(.035,.035,d,g,x*(h/2-.02),t,0);for(let b=0;b<=9;b++)o(.018,t-.3,.018,g,x*(h/2-.02),.3+(t-.3)/2,-d/2+.03+b*(d-.06)/9)}for(let x of[-1,1])o(h,t,.035,g,0,t/2,x*(d/2-.02));break;case"mirror":o(h,t,d,g,0,t/2,0),a(new Ue(h-.08,t-.08),r(13624304),0,t/2,d/2+.003);break;case"piano":o(h,t,d*.55,2237482,0,t/2,-d*.22),o(h,.1,d*.5,2237482,0,.68,d*.2),o(h-.14,.025,d*.26,16777215,0,.74,d*.28);for(let x=0;x<14;x++)[2,6,9,13].includes(x)||o(.03,.02,d*.15,M,-h/2+.13+x*(h-.24)/13,.758,d*.23);for(let x of[-1,1])o(.07,.64,.07,2237482,x*(h/2-.05),.32,d*.38);break;case"console":o(h*.62,t-.02,d,M,0,t/2+.01,0,.02),o(h,.02,d*.7,p,0,.01,0),S(5088255,0,t*.55,d/2+.003,.012,t*.5),L(h/2+.14,.02,.05),v&&e.glowAt(5088255,0,t*.5,d/2+.05,.6);break;case"consoleflat":o(h,t,d,M,0,t/2,0,.015),S(5494890,h*.34,t*.55,d/2+.003,.03,.03),o(h*.4,.008,.008,p,-h*.14,t*.55,d/2+.002),L(0,t+.02,.03),v&&e.glowAt(5494890,h*.34,t*.55,d/2+.04,.4);break;case"handheld":o(h*.66,t*.6,d,M,0,t*.3,0),o(h*.68,t*.72,.02,M,0,t*.62,.012,.008);for(let[x,b]of[[-1,4175833],[1,15755356]])o(h*.15,t*.72,.024,b,x*h*.41,t*.62,.012,.01);c(h*.58,t*.55,0,t*.64,.024);break;case"pc":{o(h,t,d,M,0,t/2,0,.015),a(new Ue(d*.86,t*.84),r(2896444),h/2+.002,t/2,0).rotation.y=Math.PI/2;let x=[.26,.5,.74].map(A=>T(new De(h*.3,.014,8,26),9133302,0,t*A,d/2+.006)),b=T(new be(.01,.03,d*.6),9133302,h/2+.006,t*.45,0);v&&e.anim.push(A=>[...x,b].forEach((R,U)=>R.material.color.setHSL((A*.08+U*.13)%1,.85,.6)));break}case"laptop":o(h,.018,d*.72,w,0,.009,d*.12,.008),o(h*.86,.004,d*.3,M,0,.02,d*.04);{let x=new Ht;x.position.set(0,.018,-d*.24),x.rotation.x=-.25,i.add(x),x.add(o(h,t-.02,.012,w,0,(t-.02)/2,0,.005),c(h-.03,t-.05,0,(t-.02)/2,.008))}break;case"walltv":case"walltablet":o(h,t,d,1053206,0,t/2,0,.012),c(h-.04,t-.04,0,t/2,d/2+.003),v&&s.type==="walltv"&&u(t/2,h*1.1,.12);break;case"projector":if(o(h,t,d,f,0,t/2,0,.03),l(.045,.045,.04,M,h*.22,t*.52,d/2).rotation.x=Math.PI/2,T(new Hi(.035,20),14479359,h*.22,t*.52,d/2+.022),v){let x=a(new We(.55,1.7,24,1,!0),new kt({color:12574975,transparent:!0,opacity:.16,side:xe,depthWrite:!1}),h*.22,t*.52,d/2+.86);x.rotation.x=-Math.PI/2}break;case"projscreen":o(h,.08,d,f,0,t,0);for(let x of[-1,1])y([x*h*.48,0,0],[x*h*.48,t,0],.014,p);a(new Ue(h-.06,t-.3),v?new kt({map:e.screen(),toneMapped:!1}):r(16777215),0,t/2+.1,.012);break;case"soundbar":o(h,t,d,M,0,t/2,0,.03),S(16777215,0,t*.5,d/2+.003);break;case"standspeaker":o(h,t,d,3812902,0,t/2,0,.02);for(let[x,b]of[[.84,.03],[.64,.075],[.4,.085]])l(b,b,.014,M,0,t*x,d/2).rotation.x=Math.PI/2,l(b*.4,b*.4,.02,p,0,t*x,d/2+.002).rotation.x=Math.PI/2;break;case"smartspeaker":l(h*.44,h*.48,t,5989490,0,t/2,0),T(new De(h*.34,.008,8,28),4175871,0,t+.004,0).rotation.x=Math.PI/2;break;case"turntable":{o(h,.07,d,g,0,.035,0);let x=new Ht;x.position.set(-h*.1,.085,0),i.add(x),x.add(l(d*.42,d*.42,.012,M,0,0,0),l(d*.14,d*.14,.014,14241605,0,.001,0),o(.02,.016,d*.1,f,0,.002,d*.06)),I(x,"y",3.4),y([h*.38,.1,-d*.32],[h*.12,.1,d*.14],.007,w);break}case"ac":o(h,t,d,16251387,0,t/2,0,.05),o(h*.92,.035,.03,v?9741240:13817822,0,.045,d/2-.01),S(e.heating?16747069:4175871,h*.36,t*.6,d/2+.003,.06,.02);break;case"acmobile":o(h,t-.05,d,15856887,0,t/2+.025,0,.05);for(let x=0;x<4;x++)o(h*.78,.018,.012,p,0,t*.84-x*.045,d/2);S(e.heating?16747069:4175871,0,t*.5,d/2+.003,.08,.02);for(let x of[-1,1])l(.03,.03,.05,M,x*h*.35,.025,0);break;case"acoutdoor":o(h,t-.06,d,15133165,0,t/2+.03,0);for(let x of[-1,1])o(.08,.06,d,p,x*h*.35,.03,0);F(t*.34,-h*.13,t*.52,d/2+.012,7041664,5);for(let x=0;x<7;x++)o(.12,.014,.01,p,h*.37,.25+x*.07,d/2);break;case"radiator":{let x=Math.max(4,Math.round(h/.1)),b=v?16751196:15988215;for(let A=0;A<x;A++)o(h/x-.02,t-.12,d,b,-h/2+h/x*(A+.5),t/2+.03,0);o(h,.03,d*.5,f,0,t-.03,0),l(.03,.03,.09,f,h/2+.04,t-.1,0).rotation.z=Math.PI/2;break}case"fanheater":o(h,t,d,15330802,0,t/2,0,.05),T(new Ue(h*.7,t*.5),16738859,0,t*.55,d/2+.003);for(let x=0;x<6;x++)o(h*.74,.01,.012,p,0,t*.34+x*t*.085,d/2+.006);break;case"standfan":l(h*.42,h*.44,.035,p,0,.018,0),l(.018,.022,t-.25,w,0,(t-.25)/2,-.04),l(.05,.06,.12,f,0,t-h*.5,-.04).rotation.x=Math.PI/2,F(h*.48,0,t-h*.5,.05,9417945);break;case"purifier":case"dehumidifier":o(h,t,d,16054008,0,t/2,0,.06);for(let x=0;x<6;x++)o(h*.7,.014,.01,11186619,0,t*.18+x*t*.07,d/2);T(new De(h*.2,.01,8,26),3721611,0,t+.003,0).rotation.x=Math.PI/2,v&&e.puff(t,10475712);break;case"humidifier":l(h*.36,h*.46,t*.82,14478069,0,t*.41,0),l(h*.14,h*.3,t*.18,f,0,t*.91,0),S(4175871,0,t*.16,h*.45),v&&e.puff(t,11128814);break;case"boiler":l(h*.48,h*.48,t-.1,15330802,0,t/2+.03,0),l(h*.4,h*.4,.08,p,0,.04,0),o(.16,.1,.03,p,0,t*.62,h*.47),S(16747069,0,t*.62,h*.49,.1,.04);for(let[x,b]of[[-.1,14243903],[.1,4161497]])l(.022,.022,.16,b,x,t+.05,0);break;case"underfloor":if(!e.preview)break;o(h,.02,d,13217932,0,.01,0);for(let x=0;x<6;x++){let b=-d/2+d/6*(x+.5);if(y([-h*.42,.03,b],[h*.42,.03,b],.014,15884829),x<5){let A=(x%2?-1:1)*h*.42;y([A,.03,b],[A,.03,b+d/6],.014,15884829)}}break;case"thermostat":o(h,t,d*.5,f,0,t/2,0,.02),l(h*.4,h*.4,d*.5,M,0,t/2,d*.35).rotation.x=Math.PI/2,T(new De(h*.34,.006,8,30),e.heating?16747069:4175871,0,t/2,d*.62);break;case"vacuum":case"mower":{let x=s.type==="mower",b=new Ht;x?(o(h*.9,.03,d*.5,p,0,.015,-d*.22),o(h*.5,.26,.08,p,0,.13,-d*.45)):(o(h*.5,.2,.1,f,0,.1,-d/2+.05,.03),o(h*.5,.012,.16,p,0,.006,-d/2+.14)),x?b.add(o(.38,.14,.54,3883080,0,.13,0,.06),o(.3,.08,.34,15764004,0,.22,-.04,.035),...[-1,1].flatMap(A=>[[.11,-.16],[.06,.2]].map(([R,U])=>{let D=l(R,R,.06,M,A*.2,R,U);return D.rotation.z=Math.PI/2,D}))):b.add(l(.17,.17,.075,15856887,0,.05,0),l(.172,.172,.03,4937059,0,.045,0),l(.05,.05,.03,M,0,.1,-.03),T(new be(.05,.006,.02),3721611,0,.09,.09)),b.position.set(0,0,x?d*.08:-d/2+.3),i.add(b),i.userData.robot=b;break}case"stickvac":o(h,.02,d,p,0,.01,0),y([0,.06,.02],[0,t-.25,0],.016,9133302),o(.24,.06,.1,p,0,.05,.04),l(.055,.05,.22,w,0,t-.18,.04),o(.05,.14,.05,p,0,t-.06,-.03),S(3721611,0,t-.04,.02);break;case"dryer":o(h,t,d,f,0,t/2,0),B(t*.45,d/2+.003),o(h*.9,.08,.006,13817822,0,t-.08,d/2),S(16747069,-h*.34,t-.08,d/2+.006,.06,.025);break;case"dishwasher":o(h,t,d,w,0,t/2,0),o(h-.05,t-.22,.012,14278115,0,t/2-.05,d/2),o(h*.7,.025,.035,p,0,t-.18,d/2+.02),S(4175871,h*.34,t-.06,d/2+.004,.06,.02);break;case"oven":o(h,t,d,14278115,0,t/2,0),o(h,.012,d,M,0,t+.006,0);for(let x of[-.14,.14])for(let b of[-.13,.13])T(new fs(.055,.08,28),16731423,x,t+.014,b,4937059).rotation.x=-Math.PI/2;o(h-.06,t*.55,.014,M,0,t*.4,d/2),T(new Ue(h-.18,t*.34),16755021,0,t*.4,d/2+.009,2764857),o(h*.75,.022,.035,w,0,t*.7,d/2+.02);for(let x=0;x<4;x++)l(.022,.022,.03,p,(x-1.5)*.12,t-.08,d/2+.01).rotation.x=Math.PI/2;break;case"hood":o(h,.07,d,w,0,.035,0),o(h*.4,t-.07,d*.5,w,0,.07+(t-.07)/2,-d*.2),S(16769704,0,.03,d/2+.003,h*.5,.016);break;case"microwave":o(h,t,d,w,0,t/2,0),T(new Ue(h*.62,t*.66),16765562,-h*.13,t/2,d/2+.003,2303790),o(.018,t*.7,.03,p,h*.22,t/2,d/2+.012),S(5494890,h*.36,t*.78,d/2+.003,.07,.03);break;case"coffee":o(h,t,d*.5,M,0,t/2,-d*.25),o(h,t*.34,d,M,0,t*.83,0),o(h,.035,d,w,0,.018,0),l(.035,.028,.07,f,0,.07,d*.2),S(16755021,0,t*.84,d/2+.003,.08,.025),v&&e.puff(.1,12169898,.5,d*.2);break;case"kettle":l(h*.34,h*.46,t*.8,w,0,t*.42,0),l(h*.1,h*.3,t*.12,M,0,t*.88,0),a(new De(t*.26,.012,8,20,Math.PI),r(M),0,t*.5,-h*.4).rotation.set(0,Math.PI/2,Math.PI/2),S(4175871,0,.03,h*.46),v&&e.puff(t,12174284,.5);break;case"trash":l(h*.48,h*.42,t-.06,8226450,0,(t-.06)/2,0),l(h*.5,h*.5,.06,v?15036458:p,0,t-.03,0);break;case"shower":{let x=()=>new kt({color:11130094,transparent:!0,opacity:.25,side:xe,depthWrite:!1});o(h,.06,d,f,0,.03,0),a(new Ue(h,t),x(),0,t/2,d/2),a(new Ue(d,t),x(),h/2,t/2,0).rotation.y=Math.PI/2,y([-h*.3,.5,-d/2+.05],[-h*.3,t,-d/2+.05],.014,w),y([-h*.3,t,-d/2+.05],[-h*.1,t,-d*.15],.014,w),l(.1,.1,.02,w,-h*.1,t-.02,-d*.15),v&&e.rain(-h*.1,t-.05,-d*.15,.12);break}case"camera":o(.04,t*.8,.02,f,0,t*.4,-d/2),o(h*.7,t*.55,d*.8,f,0,t*.6,0,.025),l(.028,.028,.02,M,0,t*.6,d*.4).rotation.x=Math.PI/2;{let x=S(16726832,.03,t*.78,d*.41,.014,.014);v&&e.anim.push(b=>x.visible=b%1.6<.9)}break;case"router":o(h,.045,d,f,0,.023,0,.018);for(let x of[-1,0,1])y([x*h*.38,.04,-d*.35],[x*h*.46,t,-d*.4],.008,p);for(let x=0;x<4;x++){let b=S(3721611,-h*.25+x*h*.16,.025,d/2+.003,.014,.01);v&&e.anim.push(A=>b.visible=(A*2.3+x*.37)%1<.75)}break;case"server":o(h,t,d,M,0,t/2,0);for(let x=0;x<4;x++){let b=t*(.18+x*.21);o(h*.86,t*.16,.012,p,0,b,d/2);let A=S(3721611,h*.34,b,d/2+.009,.014,.014);v&&e.anim.push(R=>A.visible=(R*3+x*.41)%1<.6)}break;case"printer3d":{o(h,.06,d,M,0,.03,0);for(let R of[-1,1])o(.03,t,.03,p,R*(h/2-.02),t/2,0);o(h,.03,.03,p,0,t,0),o(h*.7,.014,d*.7,3621201,0,.09,0);let x=o(.12,.12,.12,15764004,0,.157,0,.02),b=o(h-.06,.02,.02,w,0,.26,0),A=o(.06,.07,.06,M,0,.26,.02);x.visible=v,v&&e.anim.push(R=>{let U=R*.05%1;x.scale.y=.1+U*.9,x.position.y=.097+.06*x.scale.y,b.position.y=A.position.y=.14+U*.12,A.position.x=Math.sin(R*5)*.06});break}case"printer":o(h,t*.8,d,3817287,0,t*.4,0),o(h*.7,.02,d*.3,f,0,t*.3,d/2),o(h*.66,t*.4,.02,f,0,t*.9,-d*.35).rotation.x=-.3,S(3721611,h*.36,t*.62,d/2+.003);break;case"battery":o(h,t-.04,d,16054008,0,t/2+.02,0,.04),T(new be(.02,t*.55,.008),3721611,0,t*.52,d/2+.003);break;case"wallbox":o(h,t,d*.7,2830134,0,t/2,0,.05),T(new De(h*.26,.012,8,28),3721611,0,t*.62,d*.36),a(new De(.16,.014,8,26),r(M),0,t*.02,d*.3);break;case"aquarium":{o(h,.03,d,M,0,.015,0),o(h,.03,d,M,0,t,0),a(new be(h-.02,t-.06,d-.02),new kt({color:v?5227498:2781075,transparent:!0,opacity:.5,depthWrite:!1}),0,t/2,0),o(h-.06,.04,d-.06,14270348,0,.05,0);for(let x of[-.35,.3])a(new We(.05,t*.6,8),r(4165455),x*h,t*.36,-d*.2);[16747069,16766282,16736109].forEach((x,b)=>{let A=a(new ue(.035,12,8),new kt({color:x}),0,0,0);A.scale.set(1.5,.8,.5),e.anim.push(R=>A.position.set(Math.sin(R*(.5+b*.17)+b*2)*h*.38,t*(.35+b*.17),Math.cos(R*.7+b)*d*.2))});break}case"petfeeder":o(h,t,d*.6,16054008,0,t/2,-d*.18,.04),l(.1,.08,.05,w,0,.025,d*.28),l(.08,.08,.02,9067066,0,.045,d*.28),S(3721611,0,t*.6,d*.125);break;case"treadmill":{o(h,.14,d,3817287,0,.07,0,.04),o(h*.68,.01,d*.9,M,0,.146,0);for(let x=0;x<5;x++){let b=o(h*.66,.004,.03,4937059,0,.153,0),A=R=>b.position.z=((R+x/5)%1-.5)*d*.86;A(0),v&&e.anim.push(R=>A(R*.5))}for(let x of[-1,1])y([x*h*.45,.1,-d*.4],[x*h*.45,t,-d*.46],.025,p);o(h,.2,.05,M,0,t,-d*.46).rotation.x=-.4,S(4175871,0,t,-d*.43,.2,.05);break}case"exbike":{for(let A of[-1,1])o(h,.05,.07,p,0,.025,A*d*.42);y([0,.05,-d*.42],[0,.05,d*.42],.03,p);let x=new Ht;x.position.set(0,.36,-d*.26),i.add(x);let b=l(.24,.24,.06,7041664,0,0,0);b.rotation.z=Math.PI/2,x.add(b,o(.07,.4,.03,15764004,0,0,0)),I(x,"x",5),y([0,.1,d*.1],[0,.8,d*.28],.025,p),o(.2,.06,.24,M,0,.83,d*.28,.03),y([0,.3,-d*.2],[0,t,-d*.28],.025,p),y([-.22,t,-d*.26],[.22,t,-d*.26],.018,M);break}case"grill":for(let x of[-1,1])for(let b of[-1,1])o(.04,.62,.04,p,x*h*.24,.31,b*d*.36);o(h*.58,.18,d*.9,M,0,.7,0,.04),a(new Ve(d*.42,d*.42,h*.56,24,1,!1,0,Math.PI),r(2830134),0,.79,0).rotation.set(0,0,Math.PI/2);for(let x of[-1,1])o(h*.2,.03,d*.7,g,x*h*.39,.77,0);o(.24,.02,.03,w,0,.9,d*.42),S(16738859,0,.7,d*.455,h*.4,.03),v&&e.puff(1,10133672);break;case"gardentable":l(h*.28,h*.28,.04,g,0,t-.02,0),l(.04,.05,t-.04,p,0,t/2,0),l(.22,.24,.03,p,0,.015,0);for(let x=0;x<4;x++){let b=new Ht;b.rotation.y=x*Math.PI/2,i.add(b),b.add(o(.44,.04,.42,8030826,0,.44,h*.38),o(.44,.42,.04,8030826,0,.68,h*.38+.21));for(let A of[-1,1])for(let R of[-1,1])b.add(o(.03,.42,.03,p,A*.19,.21,h*.38+R*.18))}break;case"parasol":if(l(.26,.3,.08,p,0,.04,0),l(.025,.025,t,g,0,t/2,0),s.entity&&!v)a(new We(.1,1.2,12),r(14243903),0,t-.6,0);else{let x=a(new We(h/2,.42,8),r(14243903),0,t-.15,0);x.scale.z=d/h}break;case"lounger":o(h,.06,d*.62,g,0,.3,d*.19),o(h-.06,.07,d*.6,15921126,0,.36,d*.19,.03);{let x=o(h-.06,.08,d*.42,15921126,0,.47,-d*.28,.03);x.rotation.x=.55}for(let x of[-1,1])for(let b of[-.1,.46])o(.05,.28,.05,g,x*(h/2-.05),.14,b*d);break;case"hottub":if(o(h,t-.02,d,8018498,0,(t-.02)/2,0,.12),o(h-.02,.05,d-.02,f,0,t-.02,0,.02),a(new be(h-.34,.02,d-.34),v?new kt({color:4574702}):r(4889801),0,t+.008,0),v){e.puff(t,12176856);for(let x=0;x<14;x++){let b=a(new ue(.035,8,6),new kt({color:16777215,transparent:!0,opacity:.8}),Math.cos(x*2.4)*h*.3*(x%5/5+.2),t,Math.sin(x*2.4)*d*.3*(x%5/5+.2));e.anim.push(A=>{let R=(A*.9+x*.31)%1;b.scale.setScalar(Math.sin(Math.PI*R)),b.position.y=t+.01+R*.03})}}break;case"trampoline":for(let x=0;x<6;x++){let b=x*Math.PI/3;l(.03,.03,t,w,Math.cos(b)*h*.46,t/2,Math.sin(b)*h*.46)}l(h*.42,h*.42,.02,M,0,t,0),a(new De(h*.45,.06,10,36),r(3112912),0,t,0).rotation.x=Math.PI/2;break;case"sprinkler":l(.05,.07,.05,M,0,.025,0),l(.018,.018,t,4161338,0,t/2,0),v&&e.spray(t);break;case"stringlights":{for(let b of[-1,1])l(.025,.025,t,g,b*h*.5,t/2,0),l(.12,.14,.05,p,b*h*.5,.025,0);let x=[];for(let b=0;b<=20;b++)x.push(new k(-h/2+h*b/20,t-.05-Math.sin(Math.PI*b/20)*.35,0));i.add(new Mi(new le().setFromPoints(x),new un({color:2830134}))),x.forEach((b,A)=>{if(A%2){let R=T(new ue(.045,10,8),e.color,b.x,b.y-.05,0,10133672);if(v){let U=e.glow();U.scale.setScalar(.35),U.material.opacity=.5,U.position.copy(R.position),i.add(U)}}});break}case"solar":{let x=new Ht;x.position.y=t*.55,x.rotation.x=.55,i.add(x),x.add(o(h,.04,d,w,0,0,0,.005));for(let b=0;b<6;b++)for(let A=0;A<3;A++)x.add(o(h/6-.02,.01,d/3-.02,v?3104688:1979223,-h/2+h/6*(b+.5),.024,-d/2+d/3*(A+.5),0));for(let b of[-1,1])l(.02,.02,t*.9,p,b*h*.4,t*.42,-d*.3);break}case"mailbox":l(.025,.025,t-.3,p,0,(t-.3)/2,0),o(h,.34,d,4674666,0,t-.17,0,.03),o(h*.7,.018,.01,M,0,t-.08,d/2),v&&(o(.2,.13,.012,16777215,0,t-.04,d/2+.012).rotation.z=.12);break;case"bicycle":{let b=d/2-.33,A=3112912;E(0,.33,-b,.33,.018),E(0,.33,b,.33,.018);for(let[R,U]of[[[0,.33,b],[0,.36,.08]],[[0,.36,.08],[0,.82,.24]],[[0,.82,.24],[0,.33,b]],[[0,.36,.08],[0,.78,-b*.62]],[[0,.78,.22],[0,.82,-b*.64]],[[0,.98,-b*.6],[0,.33,-b]]])y(R,U,.018,A);o(.13,.05,.24,M,0,.9,.26,.02),y([-h/2,t-.05,-b*.56],[h/2,t-.05,-b*.56],.013,M);break}case"motorbike":{let b=d/2-.3;E(0,.3,-b,.3-.06,.06),E(0,.3,b,.3-.06,.06),o(.26,.3,.7,7041664,0,.45,0,.06),o(.28,.22,.5,12597547,0,.72,-.16,.08),o(.26,.1,.62,M,0,.76,.36,.05);for(let A of[-1,1])y([A*.09,.3,-b],[A*.09,.9,-b*.68],.022,w);y([-h/2,t-.08,-b*.62],[h/2,t-.08,-b*.62],.018,M),a(new ue(.09,14,10),r(16774084),0,.84,-b*.8);break}case"shed":{let x=t*.72;o(h,x,d,11108952,0,x/2,0,.01);for(let A=1;A<9;A++)o(h+.01,.012,d+.01,9070147,0,A*x/9,0,0);let b=new nn([new J(-h/2-.12,0),new J(h/2+.12,0),new J(0,t-x)]);a(new En(b,{depth:d+.24,bevelEnabled:!1}),r(5982783),0,x,-d/2-.12),o(.7,x*.84,.03,8017460,-h*.15,x*.42,d/2+.01),o(.4,.36,.02,11130094,h*.28,x*.6,d/2+.01);break}case"snowman":for(let[x,b]of[[.2,.31],[.52,.22],[.78,.15]])a(new ue(b*h,24,16),v?new kt({color:16774880}):r(16448767),0,x*t,0).scale.setScalar(1.45);l(.17,.17,.02,M,0,t*.89,0),l(.11,.11,.16,M,0,t*.95,0);{let x=a(new We(.025,.16,10),r(15764004),0,t*.79,.2);x.rotation.x=Math.PI/2}for(let x of[-1,1])a(new ue(.017,8,6),r(M),x*.05,t*.83,.14);v&&u(t*.45,1.5);break;case"candle":for(let[x,b]of[[-.07,.6],[0,.85],[.07,.5]])if(O(.026,.028,t*b,x,t*b/2,0),v){let A=a(new ue(.014,10,8),new kt({color:16761405}),x,t*b+.02,0);e.anim.push(R=>A.scale.set(1,1.7+.35*Math.sin(R*11+x*60),1))}v&&u(t,.5);break;case"starlight":{let x=new nn;for(let b=0;b<10;b++){let A=(b%2?.21:.5)*h,R=b*Math.PI/5+Math.PI/2;x[b?"lineTo":"moveTo"](Math.cos(R)*A,Math.sin(R)*A)}T(new En(x,{depth:.03,bevelEnabled:!1}),16765788,0,t/2,0,14931374),v&&u(t/2,1,.06);break}default:return Wp(s,t,e,{...n,lit:T,rod:y})}return!0}var Ra=new k;function Nn(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Ra.copy(t),Ra[n]=0,Ra.normalize();let c=.5*a/(a+o),u=1-Ra.angleTo(s)/l;return Math.sign(Ra[e])===1?u*c:o/(a+o)+c+c*(1-u)}var yc=class s extends be{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,u=new k(t,e,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,g=this.attributes.normal.array,p=this.attributes.uv.array,f=m.length/6,_=new k,h=.5/a;for(let d=0,v=0;d<m.length;d+=3,v+=2)switch(l.fromArray(m,d),c.copy(l),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),m[d+0]=u.x*Math.sign(l.x)+c.x*r,m[d+1]=u.y*Math.sign(l.y)+c.y*r,m[d+2]=u.z*Math.sign(l.z)+c.z*r,g[d+0]=c.x,g[d+1]=c.y,g[d+2]=c.z,Math.floor(d/f)){case 0:_.set(1,0,0),p[v+0]=Nn(_,c,"z","y",r,n),p[v+1]=1-Nn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[v+0]=1-Nn(_,c,"z","y",r,n),p[v+1]=1-Nn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[v+0]=1-Nn(_,c,"x","z",r,t),p[v+1]=Nn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[v+0]=1-Nn(_,c,"x","z",r,t),p[v+1]=1-Nn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[v+0]=1-Nn(_,c,"x","y",r,t),p[v+1]=1-Nn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[v+0]=Nn(_,c,"x","y",r,t),p[v+1]=1-Nn(_,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var me={xmastree:["Weihnachtsbaum",1,1,1.7,!0],floorlamp:["Stehlampe",.45,.45,1.6,!0],tv:["Fernseher mit Board",1.6,.45,1.25,!0],fireplace:["Kamin",1.2,.45,1.1,!0],sofa:["Sofa",2,.9,.85],armchair:["Sessel",.9,.9,.85],coffeetable:["Couchtisch",1,.6,.45],table:["Esstisch",1.6,.9,.75],chair:["Stuhl",.45,.45,.9],desk:["Schreibtisch",1.4,.7,.75,!0],bed:["Bett",1.6,2.1,.6],wardrobe:["Kleiderschrank",1.8,.6,2],shelf:["Regal",1,.35,1.8],kitchen:["K\xFCchenzeile",2.4,.6,.9],fridge:["K\xFChlschrank",.6,.65,1.8,!0],washer:["Waschmaschine",.6,.6,.85,!0],bathtub:["Badewanne",1.7,.75,.55],toilet:["WC",.4,.65,.75],sink:["Waschbecken",.6,.45,.85],plant:["Pflanze",.5,.5,1.1],rug:["Teppich",2,1.4,.02],stairs:["Treppe",1,2.6,1.2],car:["Auto",1.8,4.2,1.45,!0],gardenlamp:["Gartenleuchte",.25,.25,.9,!0],tree:["Baum",2,2,2.6],bush:["Strauch / Hecke",1.2,.6,.7],fence:["Zaun",3,.1,1],pool:["Pool / Teich",3,2,.4,!0],...wu},bc={"Wohnen und Schlafen":["sofa","armchair","coffeetable","table","chair","desk","officechair","bed","bunkbed","crib","nightstand","dresser","wardrobe","shelf","mirror","piano","rug","plant","stairs"],"Fernsehen, Musik und Gaming":["tv","walltv","projector","projscreen","console","consoleflat","handheld","pc","laptop","soundbar","standspeaker","smartspeaker","turntable"],Lampen:["ceilinglamp","pendant","pendantbar","chandelier","spots","tracklight","walllamp","floorlamp","tablelamp","ledstrip","stringlights","gardenlamp"],"Klima und Luft":["ac","acmobile","acoutdoor","radiator","underfloor","thermostat","fanheater","fireplace","standfan","ceilingfan","purifier","humidifier","dehumidifier","boiler"],"K\xFCche und Haushalt":["kitchen","barstool","oven","hood","fridge","dishwasher","microwave","coffee","kettle","washer","dryer","vacuum","stickvac","trash"],Bad:["bathtub","shower","toilet","sink"],"Smart Home und Technik":["camera","router","server","walltablet","printer","printer3d","battery","wallbox","aquarium","petfeeder","treadmill","exbike"],"Garten und Garage":["mower","grill","gardentable","parasol","lounger","hottub","pool","trampoline","sprinkler","solar","mailbox","shed","tree","bush","fence","car","motorbike","bicycle"],"Deko f\xFCr jeden Tag":["vase","picture","clock","candle","lantern","globe","fountain","firebowl","gnome"],Halloween:["pumpkin","pumpkins","ghost","skeleton","tombstone","spider","web","bats","cauldron","scarecrow"],"Weihnachten und Winter":["xmastree","gifts","adventwreath","candlearch","pyramid","starlight","reindeer","snowman","nutcracker","candycane","doorwreath","stockings","icicles"],"Ostern, Party und Feste":["bunny","eggnest","balloons","garland","cake","discoball","heart"]},gb={xmastree:["light","switch"],floorlamp:["light","switch"],gardenlamp:["light","switch"],tv:["media_player","remote","switch"],desk:["media_player","switch","binary_sensor"],fireplace:["climate","switch","light"],fridge:["switch","sensor","binary_sensor"],washer:["switch","sensor","binary_sensor"],car:["device_tracker","sensor","binary_sensor","switch"],pool:["light","switch","climate"]},Pu=s=>gb[s]||(Array.isArray(me[s]?.[4])?me[s][4]:null),xb={gardenlamp:"outdoor-lamp",car:"car",xmastree:"pine-tree",floorlamp:"floor-lamp",tv:"television",fireplace:"fireplace",washer:"washing-machine",fridge:"fridge",desk:"desktop-classic",pool:"pool"},Yp=s=>{let t=me[s]?.[5]?.icon||xb[s];return t&&`mdi:${t}`},Zp=s=>Object.values(bc).flat().filter(t=>Pu(t)?.includes(s));function Ri(s,t){let e=s.split(".")[0];return e==="climate"?t?.attributes.hvac_modes?.some(n=>["cool","dry","fan_only"].includes(n))?"ac":null:{vacuum:"vacuum",lawn_mower:"mower"}[e]||null}var Ca=s=>!!me[s]?.[5]?.top;function Iu(s,t,e=0){let n=-(s.rot||0)*Math.PI/180,i=t[0]-s.x,r=t[1]-s.y;return Math.abs(i*Math.cos(n)-r*Math.sin(n))<=s.w/2+e&&Math.abs(i*Math.sin(n)+r*Math.cos(n))<=s.d/2+e}function Pa(s,t){if(s.z!=null)return s.z;let e=me[s.type][5]||{};return e.z?e.z:e.top?Math.max(0,...t.furniture.filter(n=>Eu[n.type]&&Iu(n,[s.x,s.y])).map(n=>Eu[n.type])):0}var Cu=[16726832,16763904,3458905,689407,16723346],kn=11568216,Ze=4937059,fn=15330802,vc=6583435;function Mc(s,t){let e=new Ht,[,,,n]=me[s.type],i=s.w,r=s.d,a=p=>t.mat(p),o=(p,f,_,h,d)=>{let v=new Kt(p,f);return v.position.set(_,h,d),e.add(v),v},l=(p,f,_,h,d,v,M,w=.025)=>{let T=Math.min(w,p/2.2,f/2.2,_/2.2);return o(T>.008?new yc(p,f,_,3,T):new be(p,f,_),a(h),d,v,M)},c=(p,f,_,h,d)=>o(new Ue(p,f),t.on?new kt({map:t.screen(),toneMapped:!1}):new kt({color:856343}),_,h,d),u=(p,f,_,h,d,v,M)=>o(new Ve(p,f,_,20),a(h),d,v,M),m=(p,f)=>{for(let _ of[-1,1])for(let h of[-1,1])l(.05,p,.05,f,_*(i/2-.05),p/2,h*(r/2-.05))},g=(p,f,_=0)=>{let h=t.glow();h.position.set(0,p,_),h.scale.setScalar(f),e.add(h)};if(wu[s.type])return qp(s,n,t,{g:e,mat:a,add:o,box:l,cyl:u,screen:c,glow:g,legs:m,WOOD:kn,DARK:Ze,WHITE:fn,FABRIC:vc}),e;switch(s.type){case"xmastree":{let p=Math.min(i,r)/2;u(p*.28,p*.22,.22,10169388,0,.11,0),u(.05,.06,.2,7029795,0,.3,0);let f=.35,_=n-.12,h=_-f;[[0,1,.5],[.27,.78,.45],[.53,.54,.47]].forEach(([T,S,y])=>o(new We(p*S,h*y,24),a(2059066),0,f+h*(T+y/2),0));let d=o(new ra(.09),new kt({color:t.on?16769126:11901756}),0,_+.06,0),v=[],M=new ue(.028,8,6),w=[];for(let T=0;T<48;T++){let S=T/48,y=S*Math.PI*11,E=p*(1-S*.85)*.93+.02,L=new k(Math.cos(y)*E,f+.05+S*h*.92,Math.sin(y)*E);w.push(L);let I=new Dt(Cu[T%Cu.length]);t.on||I.multiplyScalar(.25);let B=o(M.clone(),new kt({color:I}),L.x,L.y,L.z);v.push({mesh:B,color:I.clone(),i:T})}M.dispose(),e.add(new Mi(new le().setFromPoints(w),new un({color:1323039}))),t.on&&(g(f+h*.45,Math.max(i,r)*2),t.anim.push(T=>{for(let S of v)S.mesh.material.color.copy(S.color).multiplyScalar(.55+.45*Math.sin(T*3+S.i*2.1));d.rotation.y=T}));break}case"floorlamp":u(i*.35,i*.38,.04,Ze,0,.02,0),u(.02,.02,n-.3,Ze,0,(n-.3)/2,0),o(new Ve(i*.28,i*.45,.32,24),new kt({color:t.on?t.color:12172999}),0,n-.18,0),t.on&&g(n-.18,1+t.level);break;case"tv":{l(i,.38,r,kn,0,.24,0);for(let h of[-1,1])l(.06,.06,r-.1,Ze,h*(i/2-.08),.03,0),l(i/3-.06,.28,.01,12950124,h*(i/3),.24,r/2),l(.14,.02,.02,Ze,h*(i/3),.33,r/2+.012);l(.4,.025,.2,1447964,0,.445,0),l(.08,.1,.03,1447964,0,.5,-.02);let p=i*.92,f=n-.48,_=.5+f/2;l(p,f,.045,1053206,0,_,0,.012),c(p-.04,f-.04,0,_,.024),t.on&&g(_,i*1.1,.12);break}case"fireplace":{if(l(i,n,r,10115914,0,n/2,0),l(i+.1,.06,r+.06,fn,0,n+.03,0),l(i*.55,n*.55,.02,1511951,0,n*.3,r/2+.005),t.on){let p=[-.18,0,.18].map(f=>o(new We(.09,.3,10),new kt({color:f?16742936:16761405}),f*i*.8,.24,r/2+.05));g(.3,1.2,r/2+.1),t.anim.push(f=>p.forEach((_,h)=>_.scale.y=.8+.3*Math.sin(f*9+h*2)))}break}case"sofa":case"armchair":{let p=s.type==="sofa"?Math.max(2,Math.round((i-.4)/.7)):1,f=i-.36;l(i,.24,r,vc,0,.22,0,.06),l(i,n-.32,.2,vc,0,.32+(n-.32)/2,-r/2+.1,.08);for(let _ of[-1,1]){l(.18,.34,r,vc,_*(i/2-.09),.44,0,.08);for(let h of[-1,1])u(.025,.02,.1,3877404,_*(i/2-.1),.05,h*(r/2-.1))}for(let _=0;_<p;_++){let h=f/p,d=-f/2+h*(_+.5);l(h-.015,.15,r-.24,8228262,d,.41,.1,.06),l(h-.05,.38,.16,8886192,d,.65,-r/2+.26,.07).rotation.x=-.14}s.type==="sofa"&&l(.36,.34,.12,14263361,-f/2+.22,.63,-r/2+.38,.06).rotation.set(-.2,.25,.1);break}case"coffeetable":case"table":case"desk":if(l(i,.05,r,kn,0,n-.025,0,.015),l(i-.14,.06,r-.14,9398853,0,n-.08,0),m(n-.05,s.type==="desk"?Ze:8017460),s.type==="coffeetable"&&(l(.28,.035,.2,12143176,-i*.18,n+.018,0),u(.06,.04,.1,fn,i*.22,n+.05,.05)),s.type==="table"){u(.14,.09,.07,fn,0,n+.035,0);for(let p of[-.05,.05])o(new ue(.045,12,8),a(15239467),p,n+.09,0)}s.type==="desk"&&(l(.64,.38,.03,1118481,0,n+.29,-r/4,.01),c(.6,.34,0,n+.29,-r/4+.017),l(.06,.1,.04,Ze,0,n+.05,-r/4-.02),l(.2,.012,.14,Ze,0,n+.006,-r/4),l(.4,.02,.14,2830134,0,n+.01,r/6));break;case"chair":l(i,.05,r,kn,0,.45,0,.02),l(i-.04,.04,r-.08,12166284,0,.49,.02,.02);for(let p of[-1,1])l(.04,n-.45,.04,Ze,p*(i/2-.04),.45+(n-.45)/2,-r/2+.03);l(i,.16,.035,kn,0,n-.09,-r/2+.03),m(.43,Ze);break;case"bed":l(i,.28,r,kn,0,.14,0),l(i-.08,.18,r-.08,fn,0,.37,0,.07),l(i-.02,.12,r*.64,7311305,0,.48,r*.17,.05),l(i,.04,.22,14673650,0,.545,-r*.13,.015),l(i,.9,.08,kn,0,.45,-r/2+.04);for(let p of i>1.2?[-1,1]:[0])l(Math.min(.62,i*.6),.13,.36,16777215,p*i/4,.52,-r/2+.33,.06);break;case"wardrobe":l(i,n,r,13480596,0,n/2,0),l(.015,n-.1,.01,Ze,0,n/2,r/2+.005);for(let p of[-1,1])l(.03,.18,.03,Ze,p*.07,n/2,r/2+.02);break;case"shelf":for(let p of[-1,1])l(.04,n,r,kn,p*(i/2-.02),n/2,0);for(let p=0;p<=4;p++)l(i,.035,r,kn,0,.03+p*(n-.05)/4,0);for(let p=0;p<4;p++)l(i*.4,.28,r*.7,Cu[p],(p%2?1:-1)*i*.2,.19+p*(n-.05)/4,0);break;case"kitchen":l(i,n-.04,r,fn,0,(n-.04)/2,0),l(i+.02,.04,r+.02,Ze,0,n-.02,0),l(.56,.01,.46,1118481,-i/4,n+.005,0);for(let p of[-.13,.13])for(let f of[-.11,.11])u(.08,.08,.006,3817287,-i/4+p,n+.012,f);l(.48,.012,.38,10265519,i/4,n+.006,0),l(.38,.012,.28,7041664,i/4,n+.012,0),u(.018,.018,.22,14146528,i/4,n+.11,-r/2+.07),l(.03,.025,.16,14146528,i/4,n+.22,-r/2+.14);for(let p=0,f=Math.max(1,Math.round(i/.6));p<f;p++){let _=-i/2+i/f*(p+.5);l(i/f-.03,n-.16,.015,16185337,_,(n-.04)/2,r/2),l(.16,.02,.025,Ze,_,n-.17,r/2+.018)}break;case"fridge":case"washer":l(i,n,r,fn,0,n/2,0),s.type==="washer"?o(new De(i*.25,.03,10,28),a(Ze),0,n*.45,r/2):l(.03,.5,.04,Ze,i/2-.08,n*.62,r/2+.02),l(.06,.03,.01,t.on?2278750:7041664,-i/2+.1,n-.07,r/2+.006);break;case"bathtub":l(i,n-.14,r,fn,0,(n-.14)/2,0,.08);for(let p of[-1,1])l(i,.18,.08,fn,0,n-.09,p*(r/2-.04),.04);for(let p of[-1,1])l(.1,.18,r,fn,p*(i/2-.05),n-.09,0,.04);l(i-.2,.02,r-.16,10474485,0,n-.07,0),u(.02,.02,.18,14146528,-i/2+.05,n+.08,0);break;case"toilet":l(i,.4,.18,fn,0,n-.2,-r/2+.09,.04),u(i*.28,i*.2,.36,fn,0,.18,.02),u(i*.46,i*.3,.12,fn,0,.38,.09).scale.z=1.2,u(i*.4,i*.4,.03,14672872,0,.455,.09).scale.z=1.2;break;case"sink":u(.08,.11,n-.15,fn,0,(n-.15)/2,0),l(i,.15,r,fn,0,n-.075,0),l(i*.7,.01,r*.6,10474485,0,n+.005,.03);break;case"plant":u(i*.3,i*.22,.35,12742717,0,.175,0);for(let[p,f,_,h]of[[0,.75,0,.45],[.18,.55,.08,.3],[-.14,.95,-.06,.28]])o(new qn(i*h,1),a(4165455),p*i,f*(n/1.1),_*r);break;case"stairs":for(let p=0;p<10;p++)l(i,(p+1)*n/10,r/10,kn,0,(p+1)*n/20,r/2-(p+.5)*r/10);break;case"car":l(i,.5,r,3108789,0,.55,0),l(i*.9,.45,r*.5,9418974,0,1.02,-r*.04),l(i*.92,.07,r*.4,3108789,0,1.27,-r*.04);for(let p of[-1,1])for(let f of[-1,1])u(.32,.32,.22,2040616,p*(i/2-.08),.32,f*r*.31).rotation.z=Math.PI/2;break;case"gardenlamp":u(.03,.04,n-.18,Ze,0,(n-.18)/2,0),o(new Ve(i*.4,i*.4,.18,16),new kt({color:t.on?t.color:9146779}),0,n-.09,0),u(i*.55,i*.55,.04,Ze,0,n+.02,0);break;case"tree":u(.09,.13,n*.45,7029795,0,n*.22,0),o(new qn(i*.45,1),a(4161338),0,n*.68,0),o(new qn(i*.3,1),a(5018691),i*.18,n*.84,.1);break;case"bush":for(let p=-1;p<=1;p++)o(new qn(Math.min(r,i/3)*.6,1),a(4161338),p*i/3,n*.45,0);break;case"fence":for(let p of[.35,.8])l(i,.08,.04,kn,0,p*n,0);for(let p=0,f=Math.max(2,Math.round(i/.25));p<=f;p++)l(.07,n,.05,kn,-i/2+p*i/f,n/2,0);break;case"pool":l(i,n,r,14078925,0,n/2,0),o(new be(i-.25,.02,r-.25),t.on?new kt({color:3725045}):a(2854864),0,n+.005,0);break;case"rug":l(i,.02,r,11035999,0,.012,0),l(i-.2,.022,r-.2,14071712,0,.013,0);break}return e}var wc={Innen:{parquet:"Parkett",parquet_light:"Parkett hell",parquet_dark:"Parkett dunkel",tiles:"Fliesen",tiles_dark:"Fliesen dunkel",checker:"Schachbrett-Fliesen",carpet:"Teppichboden"},Au\u00DFen:{paver:"Pflaster",cobble:"Kopfsteinpflaster",asphalt:"Teer / Asphalt",concrete:"Beton",stone:"Steinplatten",gravel:"Kies / Schotter",grasspaver:"Rasengitter",sand:"Sand",deck:"Holzdielen",grass:"Rasen"}},qS={auto:"Automatisch",...wc.Innen,...wc.Au\u00DFen};function Ia(s){if(s.floor&&s.floor!=="auto")return s.floor;let t={garden:"grass",terrace:"deck",carport:"stone",garage:"concrete",driveway:"paver"}[s.kind];return t||(/bad|wc|küche|kueche|dusche|toilette/i.test(s.name)?"tiles":/flur|diele|eingang|keller|hauswirtschaft/i.test(s.name)?"stone":"parquet")}var Kp=s=>()=>(s=s*16807%2147483647)/2147483647,La=(s,t=s)=>Object.assign(document.createElement("canvas"),{width:s,height:t}),Ci=(s,t,e,n,i)=>{for(let r=0;r<e;r++)s.fillStyle=t()>.5?`rgba(255,255,255,${i*t()})`:`rgba(0,0,0,${i*t()})`,s.fillRect(t()*512,t()*512,n,n)},xn={parquet(s,t){for(let e=0;e<8;e++){for(let n=-t()*256;n<512;n+=256){let i=`hsl(${28+t()*6},${38+t()*12}%,${50+t()*12}%)`;for(let r of[0,512])s.fillStyle=i,s.fillRect(n+r,e*64,255,63)}for(let n=0;n<60;n++)s.fillStyle=`rgba(80,45,20,${.05+t()*.12})`,s.fillRect(t()*512,e*64+t()*62,30+t()*90,1)}},deck(s,t){for(let e=0;e<8;e++){s.fillStyle=`hsl(22,${30+t()*10}%,${36+t()*10}%)`,s.fillRect(e*64,0,59,512);for(let n=0;n<40;n++)s.fillStyle="rgba(40,20,10,.18)",s.fillRect(e*64+t()*58,t()*512,1,30+t()*80)}},tiles(s,t){s.fillStyle="#a9adb2",s.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++)s.fillStyle=`hsl(200,8%,${82+t()*6}%)`,s.fillRect(e*128+2,n*128+2,124,124);Ci(s,t,2500,2,.12)},stone(s,t){s.fillStyle="#77736d",s.fillRect(0,0,512,512);for(let e=0;e<2;e++)for(let n=0;n<4;n++)s.fillStyle=`hsl(35,${6+t()*5}%,${60+t()*12}%)`,s.fillRect(e*256+n%2*128+2,n*128+2,252,124),e===1&&n%2&&s.fillRect(2,n*128+2,124,124);Ci(s,t,5e3,3,.16)},carpet(s,t){s.fillStyle="#9b8f86",s.fillRect(0,0,512,512),Ci(s,t,3e4,3,.22)},concrete(s,t){s.fillStyle="#9d9e9c",s.fillRect(0,0,512,512),Ci(s,t,16e3,3,.14),Ci(s,t,40,40,.06)},grass(s,t){s.fillStyle="#527d35",s.fillRect(0,0,512,512);for(let e=0;e<9e3;e++)s.fillStyle=`hsl(${80+t()*35},${35+t()*30}%,${24+t()*28}%)`,s.fillRect(t()*512,t()*512,2,4+t()*6)}},ku=(s,t)=>(e,n)=>{let i=La(512);xn[s](i.getContext("2d"),n),e.filter=t,e.drawImage(i,0,0),e.filter="none"};xn.parquet_light=ku("parquet","brightness(1.3) saturate(.7)");xn.parquet_dark=ku("parquet","brightness(.55)");xn.tiles_dark=ku("tiles","brightness(.45)");xn.checker=s=>{for(let t=0;t<4;t++)for(let e=0;e<4;e++)s.fillStyle=(t+e)%2?"#2b2d31":"#e8e8e4",s.fillRect(t*128,e*128,128,128)};xn.paver=(s,t)=>{s.fillStyle="#6f6a64",s.fillRect(0,0,512,512);for(let e=0;e<16;e++)for(let n=-1;n<8;n++){let i=n*64+e%2*32,r=`hsl(${18+t()*14},${5+t()*7}%,${54+t()*13}%)`;for(let a of n<0?[0,512]:[0])s.fillStyle=r,s.fillRect(i+a+1.5,e*32+1.5,61,29),s.fillStyle="rgba(255,255,255,.13)",s.fillRect(i+a+1.5,e*32+1.5,61,2)}Ci(s,t,5e3,2,.14)};xn.cobble=(s,t)=>{s.fillStyle="#4d4a47",s.fillRect(0,0,512,512);for(let e=0;e<12;e++)for(let n=0;n<12;n++){let i=42.666666666666664,r=n*i+i/2+(t()-.5)*5,a=e*i+i/2+(t()-.5)*5,o=46+t()*20;s.fillStyle=`hsl(${25+t()*20},${3+t()*6}%,${o}%)`,s.beginPath(),s.roundRect(r-i*.44,a-i*.42,i*(.84+t()*.06),i*.84,11),s.fill(),s.fillStyle="rgba(255,255,255,.14)",s.beginPath(),s.ellipse(r-4,a-6,i*.24,i*.16,0,0,7),s.fill()}Ci(s,t,3500,2,.12)};xn.asphalt=(s,t)=>{s.fillStyle="#45474b",s.fillRect(0,0,512,512),Ci(s,t,34e3,2,.2);for(let e=0;e<700;e++)s.fillStyle=`rgba(190,190,190,${.12+t()*.25})`,s.fillRect(t()*512,t()*512,2,2)};xn.gravel=(s,t)=>{s.fillStyle="#8d877d",s.fillRect(0,0,512,512);for(let e=0;e<5200;e++)s.fillStyle=`hsl(${28+t()*22},${4+t()*11}%,${44+t()*36}%)`,s.beginPath(),s.ellipse(t()*512,t()*512,3+t()*5,2.5+t()*3.5,t()*3,0,7),s.fill()};xn.sand=(s,t)=>{s.fillStyle="#d8c196",s.fillRect(0,0,512,512),Ci(s,t,26e3,2,.13)};xn.grasspaver=(s,t)=>{xn.grass(s,t),s.strokeStyle="#aaa79f",s.lineWidth=17;for(let e=0;e<4;e++)for(let n=0;n<4;n++)s.strokeRect(n*128,e*128,128,128);s.lineWidth=12;for(let e=0;e<4;e++)for(let n=0;n<4;n++)s.beginPath(),s.moveTo(n*128+64,e*128),s.lineTo(n*128+128,e*128+64),s.lineTo(n*128+64,e*128+128),s.lineTo(n*128,e*128+64),s.closePath(),s.stroke()};var Ec={parquet:2,deck:1.2,tiles:1.6,stone:2,carpet:2,concrete:3,grass:2.5,parquet_light:2,parquet_dark:2,tiles_dark:1.6,checker:1.6,paver:1.6,cobble:1.4,asphalt:2.5,gravel:1.5,sand:2.5,grasspaver:1.6},Lu=new Map,Du=new Map;function Tc(s,t){let e=t?`${s}${t}`:s;if(!Lu.has(e)){let n=La(512),i=n.getContext("2d");if(t){i.drawImage(Tc(s),0,0);let r=i.getImageData(0,0,512,512),a=r.data,o=[1,3,5].map(u=>parseInt(t.slice(u,u+2),16)),l=0;for(let u=0;u<a.length;u+=4)l+=a[u]*.3+a[u+1]*.6+a[u+2]*.1;let c=l/(a.length/4)||1;for(let u=0;u<a.length;u+=4){let m=(a[u]*.3+a[u+1]*.6+a[u+2]*.1)/c;for(let g=0;g<3;g++)a[u+g]=o[g]*m}i.putImageData(r,0,0)}else(xn[s]||xn.parquet)(i,Kp(s.length*977+13));Lu.set(e,n)}return Lu.get(e)}var Uu=(s,t)=>{let e=new ri(s);return e.colorSpace=Pe,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Xs),e};function jp(s,t){let e=t?`${s}${t}`:s;return Du.has(e)||Du.set(e,Uu(Tc(s,t),!0)),Du.get(e)}function _b(){let s=La(640,360),t=s.getContext("2d"),e=Kp(42),n=t.createLinearGradient(0,0,0,230);[[0,"#1e2a6b"],[.45,"#8e4a8f"],[.75,"#f0746a"],[1,"#ffd27a"]].forEach(([a,o])=>n.addColorStop(a,o)),t.fillStyle=n,t.fillRect(0,0,640,230),t.fillStyle="#fff3b0",t.beginPath(),t.arc(400,185,38,0,7),t.fill();let i=(a,o)=>{t.fillStyle=a,t.beginPath(),t.moveTo(0,232),o.forEach(([l,c])=>t.lineTo(l,c)),t.lineTo(640,232),t.fill()};i("#6d4a86",[[0,170],[90,105],[170,170],[260,125],[340,200],[470,150],[560,100],[640,160]]),i("#392b5c",[[0,200],[60,170],[150,215],[290,180],[380,228],[500,190],[640,210]]);let r=t.createLinearGradient(0,230,0,360);r.addColorStop(0,"#e8906f"),r.addColorStop(1,"#1b2250"),t.fillStyle=r,t.fillRect(0,230,640,130);for(let a=0;a<90;a++){let o=234+e()*120,l=20+(o-230)*.9;t.fillStyle=`rgba(255,235,160,${.2+e()*.5})`,t.fillRect(400+(e()-.5)*l-12,o,8+e()*24,2)}t.fillStyle="#14132b";for(let a=0;a<46;a++){let o=a<26?e()*150:520+e()*130,l=35+e()*75,c=325+e()*40;t.beginPath(),t.moveTo(o,c-l),t.lineTo(o+l*.2,c),t.lineTo(o-l*.2,c),t.fill()}return s}var yb,Ac=()=>yb||=Uu(_b()),Sc=new Map;function Jp(s,t){if(!Sc.has(s)){Sc.set(s,null);let e=new Image;e.onload=()=>{let n=La(640,360),i=n.getContext("2d"),r=Math.max(640/e.width,360/e.height),a=Math.min(640/e.width,360/e.height);i.filter="blur(18px) brightness(.5)",i.drawImage(e,(640-e.width*r)/2,(360-e.height*r)/2,e.width*r,e.height*r),i.filter="none",i.drawImage(e,(640-e.width*a)/2,(360-e.height*a)/2,e.width*a,e.height*a),Sc.set(s,Uu(n)),t()},e.src=s}return Sc.get(s)}var Nu={};function Ou(s){if(!Nu[s]){let t=La(64),e=t.getContext("2d");if(s==="edge"){let n=e.createLinearGradient(0,0,0,64);n.addColorStop(0,"rgba(0,0,0,.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}else e.filter="blur(7px)",e.fillStyle="rgba(0,0,0,.55)",e.fillRect(11,11,42,42);Nu[s]=new ri(t)}return Nu[s]}var Rc=(s,t)=>s.toLocaleString("de-DE",{maximumFractionDigits:t});function Qp(s,t,e){let n=e.config?.unit_system?.temperature==="\xB0F",i=n?(s-32)/1.8:s,r=Ae(t)&&t.kind!=="garage",[a,o,l,c]=r?[16,19,24.5,27]:[0,8,25,31];return i<a?["cold",r?"Kalt":"Frostig"]:i<o?["cool","K\xFChl"]:i<=l?["good","Angenehm"]:i<=c?["warm","Warm"]:["hot","Hei\xDF"]}function t0(s,t){return Ae(t)?s<30?["dry","Sehr trocken"]:s<40?["dryish","Trocken"]:s<=60?["fresh","Ideal"]:s<=70?["humid","Feucht"]:["wet","Zu feucht"]:["wet0","Luftfeuchte"]}var e0=s=>`mdi:thermometer${s==="cold"?"-low":s==="hot"||s==="warm"?"-high":""}`;function n0(s,t,e){let n=[];if(s.temp!=null){let[i,r]=Qp(s.temp,t,e);n.push(`<em class="air ${i}" title="Temperatur: ${r}"><ha-icon icon="${e0(i)}"></ha-icon>${Rc(Math.round(s.temp),0)}\xB0</em>`)}if(s.hum!=null){let[i,r]=t0(s.hum,t);n.push(`<em class="air ${i}" title="Luftfeuchtigkeit: ${r}"><ha-icon icon="mdi:water-percent"></ha-icon>${Rc(Math.round(s.hum),0)}%</em>`)}return n.join("")}function i0(s,t,e,n=!1){let i=u=>t.ents?.[`@${u}`]===!1,r=(u,m)=>n?`<button class="eye" data-vis="@${u}" aria-pressed="${!i(u)}" aria-label="${m} ${i(u)?"einblenden":"ausblenden"}"><ha-icon icon="mdi:eye${i(u)?"-off":""}"></ha-icon></button>`:"",a=e.config?.unit_system?.temperature==="\xB0F",o=!Ae(t),l=(u,m,g,p,f,_,h,d)=>`<div class="gauge ${g} ${i(u)?"hid":""}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle class="gt" cx="30" cy="30" r="25" pathLength="100"/><circle class="gv" cx="30" cy="30" r="25" pathLength="100" style="stroke-dasharray:${(Math.max(.02,Math.min(1,p))*75).toFixed(1)} 100"/></svg><ha-icon icon="${f}"></ha-icon><span><b>${_}<i>${h}</i></b><small>${d}</small></span>${r(u,m)}</div>`,c="";if(s.temp!=null&&(n||!i("temp"))){let[u,m]=Qp(s.temp,t,e),g=a?(s.temp-32)/1.8:s.temp,[p,f]=o?[-15,40]:[10,32];c+=l("temp","Temperatur",u,(g-p)/(f-p),e0(u),Rc(s.temp,1),a?" \xB0F":" \xB0C",m)}if(s.hum!=null&&(n||!i("hum"))){let[u,m]=t0(s.hum,t);c+=l("hum","Luftfeuchtigkeit",u,s.hum/100,"mdi:water-percent",Rc(s.hum,0)," %",m)}return c}var ji={door:{room:{name:"Raumt\xFCr",width:.9,leaves:1,color:"#a0785a",frame:"#cbbba5"},glass:{name:"Glast\xFCr",width:.9,leaves:1,glass:!0,glazed:!0,frame:"#b9c0c8"},double:{name:"Doppelt\xFCr",width:1.6,leaves:2,color:"#a0785a",frame:"#cbbba5"},sliding:{name:"Schiebet\xFCr",width:.9,leaves:1,slide:!0,color:"#a0785a",frame:"#cbbba5"},passage:{name:"Offener Durchgang",width:1,leaves:0,fixed:!0,frame:"#cbbba5"},front:{name:"Haust\xFCr",width:1,leaves:1,color:"#3b424c",frame:"#2b3038"},frontside:{name:"Haust\xFCr mit Seitenteil",width:1.45,leaves:1,part:.69,color:"#3b424c",frame:"#2b3038"},terrace:{name:"Terrassen-/Balkont\xFCr",width:.95,leaves:1,glazed:!0,outside:!0,frame:"#ffffff"},terrace2:{name:"Terrassent\xFCr zweifl\xFCgelig",width:1.8,leaves:2,glazed:!0,outside:!0,frame:"#ffffff"},terraceslide:{name:"Terrassen-Schiebet\xFCr",width:2.4,leaves:1,part:.5,slide:!0,glazed:!0,outside:!0,frame:"#3b424c"}},window:{single:{name:"Fenster einfl\xFCgelig",width:.9,leaves:1,glazed:!0,frame:"#ffffff"},double:{name:"Fenster zweifl\xFCgelig",width:1.4,leaves:2,glazed:!0,frame:"#ffffff"},slide:{name:"Schiebefenster",width:1.4,leaves:1,part:.5,slide:!0,glazed:!0,frame:"#ffffff"},fixed:{name:"Festverglasung",width:1.4,leaves:0,fixed:!0,glazed:!0,frame:"#ffffff"}}};function Da(s,t){let e=null;for(let r of Li({rooms:t.rooms.filter(Ae)})){let a=_n([s.x,s.y],r.a,r.b);(!e||a.dist<e.dist)&&(e=a)}if(!e)return[null,null];let n=-Math.sin(e.angle)*.35,i=Math.cos(e.angle)*.35;return[Ce(t,[s.x+n,s.y+i]),Ce(t,[s.x-n,s.y-i])]}var Ki=s=>!!s&&Ae(s),s0=(s,t)=>{if(s.ext!=null)return s.ext;let[e,n]=Da(s,t);return Ki(e)!==Ki(n)};function jn(s,t){let e=ji[s.type];if(!e)return null;if(e[s.style])return s.style;if(s.type==="window")return s.width>=1.1?"double":"single";let[n,i]=Da(s,t);if(Ki(n)===Ki(i))return"room";let r=Ki(n)?i:n;return r&&(an(r)==="terrace"||an(r)==="garden"&&!s.lock)?"terrace":"front"}var hi=(s,t)=>ji[s.type]?.[jn(s,t)]||null,r0=(s,t)=>s.type==="window"?"Fenster":s.type==="garage"?"Garagentor":{front:"Haust\xFCr",frontside:"Haust\xFCr"}[jn(s,t)]||(hi(s,t)?.outside?"Terrassent\xFCr":"T\xFCr");function Cc(s,t,{w:e,h:n,wall:i,mat:r,open:a=!1,tilted:o=!1,tone:l=null,swing:c=1.1}){let u=ji[s.type][t],m=new Ht,g=n<.5,p=s.flip?-1:1,f=s.frame||u.frame,_=s.color||u.color||f,h=(F,O,x,b,A,R,U,D)=>{let V=new Kt(new be(O,x,b),typeof A=="object"?A:r(A));return V.position.set(R,U,D),F.add(V),V},d=(F,O)=>`#${new Dt(F).multiplyScalar(O).getHexString()}`,v=(F,O,x)=>h(F,O,x,.02,new pn({color:l??10276336,transparent:!0,opacity:l?.55:.38,depthWrite:!1}),0,0,0),M=l??f;for(let F of[.02,e-.02])h(m,.04,n,i+.02,M,F,n/2,0);n>1.9&&h(m,e,.04,i+.02,M,e/2,n-.02,0);let w=(F,O,x)=>{if(!g)for(let b of[-1,1])x&&b===p*-1?h(F,.03,n*.5,.03,14146528,O,0,b*.075):h(F,.12,.028,.03,14146528,O-Math.sign(O)*.04,0,b*.055)},T=(F,O,x,b)=>{let A=x*(O/2-.07);if(u.glass){v(F,O,n);for(let D of[-n/2+.03,n/2-.03])h(F,O,.05,.035,f,0,D,0);b&&w(F,A);return}if(u.glazed){let D=Math.min(.06,O/6),V=g?D/2:s.type==="door"?.14:D;v(F,O-D,n-D),h(F,O,D,.07,f,0,n/2-D/2,0),h(F,O,V,.07,f,0,-n/2+V/2,0);for(let Q of[-1,1])h(F,D,n,.07,f,Q*(O/2-D/2),0,0);b&&!u.fixed&&w(F,x*(O/2-D/2));return}let R=t.startsWith("front"),U=h(F,O,n,R?.07:.05,_,0,0,0);if(U.add(new zi(new jr(U.geometry),new un({color:d(_,.55)}))),!g){for(let D of[-1,1])if(R){for(let V=1;V<6;V++)h(F,O*.6,.014,.006,d(_,.6),-x*O*.1,-n/2+V*n/6,D*.037);h(F,.09,n*.72,.006,12574964,x*O*.27,0,D*.037)}else if(!u.slide)for(let[V,Q]of[[n*.2,n*.42],[-n*.27,n*.3]])h(F,O*.66,Q,.006,d(_,.8),0,V,D*.026),h(F,O*.6,Q-.05,.01,_,0,V,D*.027)}if(b)if(u.slide&&!g)for(let D of[-1,1])h(F,.03,.24,.012,4937059,A,0,D*.028);else w(F,A,R)},S=(F,O,x,b)=>{let A=new Ht,R=new Ht;return A.position.set(F,0,0),R.position.set(x*O/2,n/2,0),A.add(R),m.add(A),T(R,O,x,b),u.slide?(A.position.z=p*.06,a&&(A.position.x-=x*O*.85)):o?A.rotation.x=.35*p:a&&(A.rotation.y=-c*p*x),R},y=(F,O)=>{let x=new Ht;x.position.set(F,n/2,0),m.add(x);let b={...u};E(x,O,b)},E=(F,O)=>{v(F,O-.05,n-.05);for(let x of[-n/2+.025,n/2-.025])h(F,O,.05,.06,f,0,x,0);for(let x of[-1,1])h(F,.05,n,.06,f,x*(O/2-.025),0,0)},L=null,I=e,B=s.mirror?-1:1;if(u.fixed)u.glazed&&y(e/2,e);else if(u.leaves===2){I=e/2;let F=S(0,I,1,!s.mirror),O=S(e,I,-1,!!s.mirror);L=s.mirror?O:F}else{I=e*(u.part||1);let F=s.mirror?e:0;u.part&&y(F+B*(I+(e-I)/2),e-I),L=S(F,I,B,!0)}return{group:m,leaf:L,lockX:B*(I/2-.13)}}function Fu(s,t){let[e,n]=Da(s,t);return Ki(e)!==Ki(n)?!Ki(e):!!e&&!!n&&/flur|diele|gang|treppe/i.test(e.name)&&!/flur|diele|gang|treppe/i.test(n.name)}function Na(s){for(let t of s.floors)for(let e of t.openings)e.flip==null&&e.type!=="garage"&&(e.flip=Fu(e,t));return s}var ka=28,Un=(s,t,e)=>new k(s,t,e);function Pc(s,t,{color:e,width:n,path:i,speed:r,phase:a,length:o=.55,side:l}){let c=new le;c.setAttribute("position",new en(new Float32Array(ka*6),3));let u=[];for(let g=0;g<ka-1;g++)u.push(g*2,g*2+1,g*2+2,g*2+1,g*2+3,g*2+2);c.setIndex(u);let m=new Kt(c,new kt({color:e,transparent:!0,opacity:.9,side:xe,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=3,s.add(m),t.push(g=>{let p=(g*r+a)%1*(1+o),f=c.attributes.position;for(let _=0;_<ka;_++){let h=Math.min(1,Math.max(0,p-o+_/(ka-1)*o)),d=i(h,g),v=n*Math.sin(Math.PI*_/(ka-1));f.setXYZ(_*2,d.x+l.x*v,d.y+l.y*v,d.z+l.z*v),f.setXYZ(_*2+1,d.x-l.x*v,d.y-l.y*v,d.z-l.z*v)}f.needsUpdate=!0})}var Ua={};function Bu(s,t){if(!Ua[s]){let e=Object.assign(document.createElement("canvas"),{width:128,height:128});t(e.getContext("2d")),Ua[s]=new ri(e),Ua[s].colorSpace=Pe,Ua[s].userData.shared=!0}return Ua[s]}var o0=(s,t=16777215)=>new Fi(new vi({map:s,color:t,transparent:!0,depthWrite:!1,depthTest:!1}));function Ic(s,t,e,n){let i=o0(Bu("ring",r=>{r.strokeStyle="#fff",r.lineWidth=6,r.beginPath(),r.arc(64,64,58,0,7),r.stroke()}),n);i.position.copy(e),i.material.opacity=0,s.add(i),t.push(r=>{let a=r%3.5/1.3;i.scale.setScalar(.4+1.6*Math.min(1,a)),i.material.opacity=a<1?.7*(1-a):0})}function l0(s,t,e,n,i){for(let r=0;r<7;r++){let a=(r/6-.5)*n*.85,o=r*.37%1;Pc(s,t,{color:r%2?3114728:9225471,width:.065,speed:.42,phase:o,side:Un(1,.25,0).normalize(),path:(l,c)=>Un(e+a*(1+l*.7)+Math.sin(l*7-c*3+r)*.12*l,1.05+r%3*.18-l*.65+Math.sin(l*10-c*5+r)*.06,i*(.08+l*2.1))})}Ic(s,t,Un(e,.8,0),3114728)}function zu(s,t){let e=n=>Bu(n?"note2":"note",i=>{i.font="bold 104px serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=10,i.strokeStyle="#fff",i.strokeText(n?"\u266B":"\u266A",64,68),i.fillStyle="#8b3fe0",i.fillText(n?"\u266B":"\u266A",64,68)});for(let n=0;n<4;n++){let i=o0(e(n%2));s.add(i),t.push(r=>{let a=(r*.4+n/4)%1;i.position.set(Math.sin(a*7+n*2)*.38,.35+a*1.6,Math.cos(a*5+n)*.22),i.scale.setScalar(.38+.24*Math.sin(Math.PI*a)),i.material.rotation=Math.sin(a*9+n)*.3,i.material.opacity=Math.min(1,Math.sin(Math.PI*a)*1.8)})}Ic(s,t,Un(0,0,0),9125856)}var c0=()=>Bu("heat",s=>{let t=s.createRadialGradient(64,64,4,64,64,62);t.addColorStop(0,"rgba(255,255,255,.9)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,128,128)});function Hu(s,t,e){for(let i=0;i<4;i++){let r=(i-1.5)*.17;Pc(s,t,{color:i%2?15884829:16751164,width:.055,speed:.38,phase:i*.29%1,length:.7,side:Un(1,0,-.4).normalize(),path:(a,o)=>Un(r+Math.sin(a*12-o*5+i)*.07,.2+a*1.6,.02)})}let n=new Kt(new Ue(2.4,2.4),new kt({map:c0(),color:16734751,transparent:!0,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=e+.012,s.add(n),t.push(i=>n.material.opacity=.45+.2*Math.sin(i*2.2)),Ic(s,t,Un(0,.2,0),15884829)}var a0={cooling:[2068479,9425151,2068479],heating:[15884829,16751164,16734751],other:[9413560,12832988,10465990]};function h0(s,t,{y:e,width:n,floorY:i,action:r}){let[a,o,l]=a0[r]||a0.other,c=r==="heating",u=e-i-.12;for(let g=0;g<7;g++){let p=(g/6-.5)*n*.9;Pc(s,t,{color:g%2?a:o,width:.055,speed:.38,phase:g*.29%1,length:.7,side:Un(1,.1,0).normalize(),path:(f,_)=>Un(p*(1+f*.35)+Math.sin(f*12-_*5+g)*.07,c?e+f*f*.95-Math.sin(f*Math.PI)*.12:e-Math.pow(f,1.5)*u,.1+f*(c?.75:1.15))})}let m=new Kt(new Ue(Math.max(2.2,n*2.4),2.2),new kt({map:c0(),color:l,transparent:!0,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.set(0,i+.012,.75),s.add(m),t.push(g=>m.material.opacity=.45+.2*Math.sin(g*2.2)),Ic(s,t,Un(0,e,.1),a)}function Gu(s,t,{y:e,color:n,scale:i=1,z:r=0}){for(let a=0;a<3;a++)Pc(s,t,{color:n,width:.03*i,speed:.35,phase:a/3,length:.7,side:Un(1,0,-.4).normalize(),path:(o,l)=>Un((a-1)*.07*i+Math.sin(o*9-l*3+a)*.04*i,e+o*.75*i,r)})}function Lc(s,t,e,n){let i=new en(new Float32Array(e*3),3),r=new le;r.setAttribute("position",i);let a=new $r(r,new Qs({color:4892910,size:4,sizeAttenuation:!1,transparent:!0,opacity:.85}));a.frustumCulled=!1,s.add(a),t.push(o=>{for(let l=0;l<e;l++)i.setXYZ(l,...n(l,(o*.9+l*.618)%1,o));i.needsUpdate=!0})}var Dc=10,u0=([s,t,e])=>new Dt().setRGB(s/255,t/255,e/255,Pe),vb=`
varying vec3 vPos; varying vec3 vNormal;
void main() {
  vec4 p = modelMatrix * vec4(position, 1.0);
  vPos = p.xyz; vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * p;
}`,bb=`
uniform vec3 base; uniform vec3 ambient;
uniform sampler2D tex; uniform float texScale;
uniform vec3 lampPos[${Dc}]; uniform vec3 lampColor[${Dc}];
varying vec3 vPos; varying vec3 vNormal;
void main() {
  vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 light = ambient * (0.78 + 0.22 * n.y + 0.08 * n.x);
  vec3 tint = vec3(0.0);
  for (int i = 0; i < ${Dc}; i++) {
    vec3 v = lampPos[i] - vPos;
    float d = length(v);
    float facing = 0.55 + 0.45 * max(dot(n, v / max(d, 0.001)), 0.0);
    vec3 l = lampColor[i] * facing / (1.0 + 0.3 * d * d);
    light += l; tint += l;
  }
  vec3 albedo = base;
  if (texScale > 0.0) albedo *= texture2D(tex, vPos.xz * texScale).rgb;
  gl_FragColor = vec4(min(albedo * light + tint * 0.05 * (0.4 + albedo), vec3(1.0)), 1.0);
  #include <colorspace_fragment>
}`;function Vu(s,t,e,n=0){let i=[],r=[];for(let o=0;o<Dc;o++){let l=t[o];i.push(l?new k(l.x+n,e+l.h,l.y):new k),r.push(l?u0(l.color).multiplyScalar((.08+.6*l.level)*l.strength):new Dt(0,0,0))}let a={ambient:{value:s},lampPos:{value:i},lampColor:{value:r}};return(o,l=null,c=0)=>new Ln({uniforms:{...a,base:{value:new Dt(o)},tex:{value:l},texScale:{value:l?1/c:0}},vertexShader:vb,fragmentShader:bb,side:xe})}function d0(s,t,e,n=!1){let i=new Ht,r=u0(s.color),a=s.level,o=new k(s.x,t+s.h,s.y),l=8+Math.round(a*28),c=(.3+1.5*a)*s.strength,u=[],m=[],g=c;for(let _=0;_<l;_++){let h=_*2.399963,d=.15+.75*(_*.618034%1),v=Math.sqrt(1-d*d),M=new k(Math.cos(h)*v,-d,Math.sin(h)*v),w=.16;for(;w<c;){let y=w+.08;if(s.h-d*y<.03||!e(s.x+M.x*y,s.y+M.z*y))break;w=y}let T=o.clone().addScaledVector(M,.16),S=o.clone().addScaledVector(M,w);u.push(T,S),m.push(r.r,r.g,r.b,.35+.65*a,r.r,r.g,r.b,0)}let p=new le().setFromPoints(u);p.setAttribute("color",new $t(m,4)),n&&i.add(new zi(p,new un({vertexColors:!0,transparent:!0,depthWrite:!1})));for(let _=0;_<16;_++){let h=_/16*Math.PI*2,d=.1;for(;d<g&&e(s.x+Math.cos(h)*(d+.08),s.y+Math.sin(h)*(d+.08));)d+=.08;g=d}let f=new Kt(new We(Math.min(g,.25+a),s.h,32,1,!0),new kt({color:r,transparent:!0,opacity:.03+.11*a,depthWrite:!1,side:xe}));return f.position.set(s.x,t+s.h/2,s.y),i.add(f),i}var Ji=.14,f0=.9,p0=2.1,Mb=2;var fr=class{constructor(t,e){this.host=t,this.h=e,this.renderer=new cr({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.overlay=document.createElement("div"),this.overlay.className="overlay",t.append(this.renderer.domElement,this.overlay),this.scene=new ls,this.camera=new Ke(14,1,.5,900),this.controls=new gc(this.camera,this.renderer.domElement),this.controls.maxPolarAngle=Math.PI/2.1,this.controls.addEventListener("change",()=>this.dirty=!0),this.controls.addEventListener("start",()=>this.userMoved=!0),this.hemi=new ms(16777215,4477030,2),this.sun=new gs(16777215,1),this.sun.position.set(5,12,7),this.scene.add(this.hemi,this.sun),this.mode="auto",this.group=new Ht,this.scene.add(this.group),this.markers=[],this.anim=[],this.floorMeshes=[],this.entityMeshes=[],this.wallHeight=1.5,this.detail=!1,this.fx={on:!0,wind:!0,music:!0,heat:!0,animated:!0};let n=null;this.renderer.domElement.addEventListener("pointerdown",i=>n=[i.clientX,i.clientY]),this.renderer.domElement.addEventListener("pointerup",i=>{if(!n||Math.hypot(i.clientX-n[0],i.clientY-n[1])>6)return;let r=this.renderer.domElement.getBoundingClientRect(),a=new ir;a.setFromCamera(new J((i.clientX-r.left)/r.width*2-1,-((i.clientY-r.top)/r.height)*2+1),this.camera);let o=a.intersectObjects(this.entityMeshes,!0)[0]?.object;for(;o&&!o.userData.entity;)o=o.parent;if(o)return this.h.entity(o.userData.entity,!1);let l=a.intersectObjects(this.floorMeshes)[0];this.h.room(l?l.object.userData.room:null)}),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t)}start(){if(this.running)return;this.running=!0;let t=e=>{if(this.running){this.raf=requestAnimationFrame(t);for(let n of this.anim)n(e/1e3);this.controls.update()&&(this.dirty=!0),(this.dirty||this.anim.length)&&this.render()}};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}resize(){let t=this.host.clientWidth,e=this.host.clientHeight;!t||!e||(this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),(this.pendingFrame||!this.userMoved)&&this.frame(this.lastTop),this.dirty=!0)}frame(t=!1){this.lastTop=t;let e=new Sn;this.group.updateMatrixWorld(!0);for(let p of this.floorMeshes)e.expandByObject(p);if(e.isEmpty()||(e.max.y=this.wallHeight),e.isEmpty())return;let{clientWidth:n,clientHeight:i}=this.host;this.pendingFrame=!n,this.userMoved=!1,n&&i&&(this.renderer.setSize(n,i),this.camera.aspect=n/i,this.camera.updateProjectionMatrix());let r=e.getCenter(new k),a=new k(t?0:.52,t?1:.82,t?.001:.78).normalize(),o=new k().crossVectors(new k(0,1,0),a).normalize(),l=new k().crossVectors(a,o),c=Math.tan(this.camera.fov*Math.PI/360),u=c*this.camera.aspect,m=[];for(let p of this.floorMeshes){let f=p.geometry.attributes.position;for(let _=0;_<f.count;_++){let h=new k().fromBufferAttribute(f,_).applyMatrix4(p.matrixWorld);m.push(h,new k(h.x,this.wallHeight,h.z))}}for(let p of[o,l]){let f=m.map(_=>_.clone().sub(r).dot(p));r.addScaledVector(p,(Math.min(...f)+Math.max(...f))/2)}let g=3;for(let p of m){let f=p.clone().sub(r);g=Math.max(g,f.dot(a)+Math.max(Math.abs(f.dot(o))/u,Math.abs(f.dot(l))/c)*(this.detail?1.14:1.04))}this.controls.target.copy(r),this.camera.position.copy(r).addScaledVector(a,g),this.controls.update(),this.dirty=!0}clear(){this.group.traverse(t=>{t.geometry?.dispose();for(let e of[t.material].flat().filter(Boolean))e.map&&!e.map.userData.shared&&e.map.dispose(),e.dispose()}),this.group.clear(),this.overlay.textContent="",this.markers=[],this.anim=[],this.floorMeshes=[],this.entityMeshes=[]}mat(t,e={}){return new pn({color:t,...e})}box(t,e,n,i,r,a,o,l){let c=new Kt(new be(e,n,i),r);return c.position.set(a,o,l),t.add(c),c}glowTexture(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,2,64,64,64);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new ri(t)}build(t,e,n,i){this.hass=n,this.clear();let r=e<0?t.floors:[t.floors[e]];this.day=md(n.states,this.mode),this.hemi.intensity=.35+1.65*this.day,this.sun.intensity=.1+.9*this.day;let a=0;if(r.forEach(o=>{let l=o.rooms.flatMap(m=>m.points.map(g=>g[0])),c=l.length?Math.min(...l):0,u=l.length?Math.max(...l):4;this.off=e<0?a-c:0,a+=u-c+Mb,this.floor=o,this.buildFloor(o,n),e<0&&this.addLabel(`<b>${nt(o.name)}</b>`,"roomlabel floorname",new k(this.off+(c+u)/2,2.6,Math.min(0,...o.rooms.flatMap(m=>m.points.map(g=>g[1])))),()=>{})}),!this.fx.animated){for(let o of this.anim)o(.6);this.anim=[]}this.dirty=!0}effect(t){return this.fx.on&&this.fx[t]}buildFloor(t,e){let i=this.off,r=new Ht;r.position.x=i,this.group.add(r);let a=p=>p?e.states[p]:void 0,o=this.wallHeight,l=this.day,c=qa(t,e.states),u=p=>new Dt(p,p*1.02,p*(1+.22*(1-l))),m=Vu(u(.2+.8*l),[],0,i),g=new Map;for(let p of t.rooms){let f=c.filter(M=>Ce(t,[M.x,M.y])===p),_=!Ae(p),h=_?an(p)==="carport"?.7:1:gd(t,p,e.states,M=>!!hi(M,t)?.outside),d=u(.17+l*(.05+.8*h)),v=f.filter(M=>!M.noRays&&M.strength>.5);if(v.length){let M=v.reduce((T,S)=>T.add(new Dt().setRGB(S.color[0]/255,S.color[1]/255,S.color[2]/255,Pe)),new Dt(0,0,0)).multiplyScalar(1/v.length),w=Math.max(...v.map(T=>T.level));M.lerp(new Dt(1,1,1),.3).multiplyScalar(.35+.65*w),d.setRGB(Math.max(d.r,M.r),Math.max(d.g,M.g),Math.max(d.b,M.b))}g.set(p,Vu(d,f,0,i));for(let M of f.filter(w=>!w.noRays))r.add(d0(M,0,(w,T)=>_||ws([w,T],p.points),this.rays))}this.matAt=(p,f)=>g.get(Ce(t,[p,f]))||m;for(let p of t.rooms)this.ground(r,t,p,0,g.get(p),a,o);this.walls(r,t,a,o,0,g,m);for(let p of t.furniture)this.furniture(r,p,0,a(p.entity));for(let p of t.devices)this.device(r,p,0,a(p.entity))}ground(t,e,n,i,r,a,o){let l=an(n),c=new nn(n.points.map(([E,L])=>new J(E,-L))),u=Ia(n),m=new Kt(new ps(c),r(16777215,jp(u,n.floorColor),Ec[u]));if(m.rotation.x=-Math.PI/2,m.position.y={garden:-.03,driveway:-.022,terrace:-.015}[l]||0,m.userData.room={floor:e.id,id:n.id},t.add(m),this.floorMeshes.push(m),Ae(n)){this.edgeShadows(t,n);let E=new Kt(new En(c,{depth:.22,bevelEnabled:!1}),this.mat(14209219));E.rotation.x=-Math.PI/2,E.position.y=-.225,t.add(E)}if(l==="carport"){for(let[I,B]of n.points)this.box(t,.12,2.3,.12,r(7035461),I,1.15,B);let E=new Kt(new ps(c),new kt({color:6583435,transparent:!0,opacity:.25,side:xe,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.y=2.32,t.add(E);let L=new Wr(new le().setFromPoints(n.points.map(([I,B])=>new k(I,2.32,B))),new un({color:4674921}));t.add(L)}let[g,p]=br(n.points);Ce(e,[g,p])!==n&&([g,p]=[n.points[0][0]+.8,n.points[0][1]+.6]);let f=Ya(e,n,this.hass);if(this.detail)return;let _=[...e.devices.filter(E=>Nt(E.entity)==="light"||E.lamp),...e.furniture.filter(E=>Va[E.type]&&E.entity)].filter(E=>Ce(e,[E.x,E.y])===n),h=_.filter(E=>a(E.entity)?.state==="on").length,d=n0(f,n,this.hass),v=_.length?h?_.length===1?"Licht an":`${h} von ${_.length} an`:"Licht aus":"",M=d+(v&&(!d||_.length>1&&h)?`<em>${v}</em>`:""),w=this.addLabel(`${_.length?`<i class="${h?"on":""}"><ha-icon icon="mdi:lightbulb${h?"":"-outline"}"></ha-icon></i>`:""}<span><b>${nt(n.name)}</b>${M?`<small>${M}</small>`:""}</span>`,"roomlabel",new k(g+this.off,.8,p),()=>this.h.room(m.userData.room));this.markers[this.markers.length-1].pill=!0;let T=[...e.devices,...e.furniture.filter(E=>E.entity&&(Tu.includes(E.type)||Nt(E.entity)==="climate"))].filter(E=>Ce(e,[E.x,E.y])===n).map(E=>a(E.entity)&&{...a(E.entity),action:Ru(a(E.entity),E.type||Ri(E.entity,a(E.entity)))}),S=e.openings.filter(E=>E.type!=="garage"&&n.points.some((L,I)=>_n([E.x,E.y],L,n.points[(I+1)%n.points.length]).dist<.15)),y=[this.effect("wind")&&Ae(n)&&S.some(E=>(E.type==="window"||hi(E,e)?.outside)&&zn(a(E.entity)))&&["wind","weather-windy","Fenster offen"],this.effect("music")&&T.some(E=>E?.entity_id?.startsWith("media_player.")&&E.state==="playing")&&["music","music-note","Musik l\xE4uft"],this.effect("heat")&&T.some(E=>E?.action==="heating")&&["heat","fire","Heizung l\xE4uft"],this.effect("heat")&&T.some(E=>E?.action==="cooling")&&["cool","snowflake","K\xFChlung l\xE4uft"]].filter(Boolean);y.length&&w.insertAdjacentHTML("beforeend",`<span class="badges">${y.map(([E,L,I])=>`<em class="${E}" title="${I}"><ha-icon icon="mdi:${L}"></ha-icon></em>`).join("")}</span>`),w.dataset.room=n.name}edgeShadows(t,e){e.points.forEach((n,i)=>{let r=e.points[(i+1)%e.points.length],a=Math.hypot(r[0]-n[0],r[1]-n[1]);if(a<.1)return;let o=-(r[1]-n[1])/a,l=(r[0]-n[0])/a;ws([(n[0]+r[0])/2+o*.05,(n[1]+r[1])/2+l*.05],e.points)||(o=-o,l=-l);let c=Ji/2,u=c+.35,m=new le,g=(p,f)=>[p[0]+o*f,.003,p[1]+l*f];m.setAttribute("position",new $t([...g(n,c),...g(r,c),...g(r,u),...g(n,c),...g(r,u),...g(n,u)],3)),m.setAttribute("uv",new $t([0,1,1,1,1,0,0,1,1,0,0,0],2)),t.add(new Kt(m,new kt({map:this.keep(Ou("edge")),transparent:!0,depthWrite:!1,side:xe})))})}keep(t){return t.userData.shared=!0,t}walls(t,e,n,i,r,a,o){let l=this.mat(5988976),c={...e,rooms:e.rooms.filter(Ae)},u=new Set;for(let m of Li(c)){let g=new Ht;g.position.set(m.a[0],0,m.a[1]),g.rotation.y=-Math.atan2(m.b[1]-m.a[1],m.b[0]-m.a[0]),t.add(g);let p=(m.b[0]-m.a[0])/m.len,f=(m.b[1]-m.a[1])/m.len,_=c.rooms.flatMap(T=>T.points).filter(T=>_n(T,m.a,m.b).dist<.1).map(T=>(T[0]-m.a[0])*p+(T[1]-m.a[1])*f),h=(T,S)=>{let y=Ce(c,[m.a[0]+p*T-f*S,m.a[1]+f*T+p*S]);return y?a.get(y)(y.wall||"#f3eee4"):o(e.facade||"#dcd3c4")},d=T=>{let S=I=>Ce(c,[m.a[0]+p*T-f*I,m.a[1]+f*T+p*I]),y=S(.15),E=S(-.15);if(y&&E)return i*.5;let L=y?-1:1;return(-f+p)*L>.1?.22:i},v=(T,S,y,E)=>{if(S-T<=.01)return;let L=[T,..._.filter(I=>I>T+.06&&I<S-.06).sort((I,B)=>I-B),S];for(let I=1;I<L.length;I++){let B=L[I-1],F=L[I],O=(B+F)/2,x=Math.min(E,d(O));if(x-y<=.01)continue;let b=h(O,.15),A=h(O,-.15);this.box(g,F-B,x-y,Ji,[b,A,l,l.clone(),b.clone(),A.clone()],O,(y+x)/2,0)}},M=e.openings.filter(T=>!u.has(T.id)).map(T=>({o:T,p:_n([T.x,T.y],m.a,m.b)})).filter(({p:T})=>T.dist<.15).sort((T,S)=>T.p.t-S.p.t),w=-Ji/2;for(let{o:T,p:S}of M){u.add(T.id);let y=Math.min(T.width,m.len),E=Math.max(0,Math.min(m.len-y,S.t*m.len-y/2)),L=E+y,I=d((E+L)/2);v(w,E,0,i),T.type==="window"&&v(E,L,0,Math.min(f0,I*.45)),v(E,L,p0,i),this.opening(g,T,E,y,n,I,r),w=L}v(w,m.len+Ji/2,0,i)}for(let m of e.openings.filter(g=>!u.has(g.id))){let g=new Ht;g.position.set(m.x,0,m.y),t.add(g),this.opening(g,m,-m.width/2,m.width,n,i,r)}}opening(t,e,n,i,r,a,o){let l=r(e.entity),c=r(e.cover),u=zn(l),m=hd(l),g=e.type==="window",p=g?Math.min(f0,a*.45):0,f=Math.max(.12,Math.min(p0,a)-p),_=e.type==="garage",h=u&&!_&&this.effect("wind"),d=u?h?4167664:16734774:g?8176895:_?10265519:10516570,v=e.flip?-1:1,M,w=0;if(_){let T=new Ht;T.position.set(n,p,0),T.userData.item=e.id,t.add(T),M=this.box(T,i,f,.05,this.mat(u?d:e.color||d),i/2,f/2,0);for(let y=1;y<5;y++)this.box(M,i,.012,.062,this.mat(7041664),0,-f/2+y*f/5,0);for(let y of[n+.02,n+i-.02])this.box(t,.04,f,Ji+.02,this.mat(e.frame||13351845),y,p+f/2,0);let S=c?.attributes.current_position??(u?100:0);M.scale.y=Math.max(.08,1-S/100),M.position.y=f-f*M.scale.y/2}else{let T=Cc(e,jn(e,this.floor),{w:i,h:f,wall:Ji,mat:S=>this.mat(S),open:u,tilted:m,tone:u?d:null});T.group.position.set(n,p,0),T.group.userData.item=e.id,t.add(T.group),{leaf:M,lockX:w}=T,g&&this.box(t,i+.12,.04,Ji+.12,this.mat(15196888),n+i/2,p-.01,0)}if(h){t.updateWorldMatrix(!0,!1);let T=E=>{let L=t.localToWorld(new k(n+i/2,0,E)),I=Ce(this.floor,[L.x-this.off,L.z]);return!!I&&Ae(I)},S=T(.35),y=T(-.35);(g||(e.ext??S!==y))&&l0(t,this.anim,n+i/2,i,S?1:-1)}if(u&&!h){this.box(t,i,.04,Ji+.08,new kt({color:16726815}),n+i/2,p+.02,0),t.updateWorldMatrix(!0,!1);let T=t.localToWorld(new k(n+i/2,p+f+.35,0));this.addLabel(`${r0(e,this.floor)} ${m?"gekippt":"offen"}`,"alert",T,()=>this.h.entity(e.entity,!0))}if(c&&!_){let T=c.attributes.current_position??(c.state==="closed"?0:100),S=f*(1-T/100);S>.02&&this.box(t,i,S,.04,this.mat(7041664),n+i/2,p+f-S/2,.08*v)}if(e.lock&&M){let T=r(e.lock),S=Ta(T),y=S.startsWith("moving"),E=y?3900150:{locked:2278750,unlocked:16747039,open:16747039,jammed:15680580}[S]||10265519;if(f>.5)for(let B of[-1,1]){let F=new Kt(new Ve(.085,.085,.05,28),this.mat(2040616));F.rotation.x=Math.PI/2,F.position.set(w,.2,B*.05);let O=new Kt(new De(.085,.016,10,36,y?4.4:Math.PI*2),new kt({color:E,transparent:!0}));O.position.set(w,.2,B*.078);let x=this.box(M,.022,.1,.03,this.mat(14146528),w,.2,B*.085);x.rotation.z=S==="locked"?Math.PI/2:0,M.add(F,O),y?this.anim.push(b=>O.rotation.z=-b*5):S!=="offline"&&this.anim.push(b=>O.material.opacity=.7+.3*Math.sin(b*(S==="jammed"?9:2.2)))}t.updateWorldMatrix(!0,!1);let L=t.localToWorld(new k(n+i/2,p+f+.12,0)),I=this.addLabel(`<ha-icon icon="mdi:${_c[T?.state]?.[1]||"lock-question"}"></ha-icon>`,`lockpin ${S}`,L,()=>this.h.entity(e.lock,!0));I.title=`${T?.attributes.friendly_name||e.lock}: ${_c[T?.state]?.[0]||"nicht erreichbar"}`,I.dataset.lock=e.lock}e.cover&&(t.updateWorldMatrix(!0,!1),this.addMarker(e.cover,c,t.localToWorld(new k(n+i/2,p+f/2,0))))}device(t,e,n,i){let r=Nt(e.entity),a=Ri(e.entity,i);if(a)return this.furniture(t,{id:e.id,type:a,x:e.x,y:e.y,w:me[a][1],d:me[a][2],rot:e.rot||0,entity:e.entity},n,i);let o=i&&Ii.includes(i.state),l=new k(e.x,Math.min(e.h,2.4),e.y),c=new Ht;if(c.position.copy(l),c.rotation.y=-((e.rot||0)*Math.PI)/180,c.userData.entity=e.entity,c.userData.item=e.id,this.entityMeshes.push(c),t.add(c),r==="light"||e.lamp){let[u,m,g]=o?Xa(i):[120,128,140],p=new Dt().setRGB(u/255,m/255,g/255,Pe);if(c.add(new Kt(new ue(.13,20,14),new kt({color:p}))),o){let f=new Fi(new vi({map:this.glowTexture(),color:p,transparent:!0,depthWrite:!1,opacity:.4+.6*vr(i)}));f.scale.setScalar(1+vr(i)),c.add(f)}}else if(r==="media_player")this.box(c,.22,.34,.2,this.mat(o?9133302:3621201),0,0,0),i?.state==="playing"&&this.effect("music")&&(zu(c,this.anim),[0,.5].forEach(u=>{let m=new Kt(new fs(.24,.28,40),new kt({color:9133302,transparent:!0,side:xe,depthWrite:!1}));m.rotation.x=-Math.PI/2,c.add(m),this.anim.push(g=>{let p=(g*.7+u)%1;m.scale.setScalar(1+p*2.5),m.material.opacity=.8*(1-p)})}));else if(r==="climate"){let u=i?.attributes.hvac_action,m=u==="heating"?16747069:u==="cooling"?3120127:15659251;c.position.y=0;for(let g=0;g<7;g++)this.box(c,.065,.5,.1,this.mat(m,{emissive:u==="heating"?5577984:0}),(g-3)*.085,.38,0);this.box(c,.62,.035,.11,this.mat(13620185),0,.65,0),u==="heating"&&this.effect("heat")&&Hu(c,this.anim,0)}else if(r==="fan"){let u=new Ht;c.add(u);for(let m=0;m<3;m++){let g=this.box(u,.34,.02,.09,this.mat(o?2278750:7041664),0,0,0);g.geometry.translate(.18,0,0),g.rotation.y=m*Math.PI*2/3}o&&this.anim.push(m=>u.rotation.y=m*6)}else{let u=r==="binary_sensor"&&i?.state==="on",m=new Kt(new ue(.09,14,10),this.mat(u?16734774:o?2278750:7041664));c.add(m),u&&this.anim.push(g=>m.scale.setScalar(1.2+.5*Math.sin(g*5)))}this.addMarker(e.entity,i,new k(e.x+this.off,n+l.y+.28,e.y))}furniture(t,e,n,i){if(!me[e.type])return;let r=Au.includes(e.type),a=Ru(i,e.type),o=r&&Nt(e.entity)==="climate"?!!a:Xp(i),[l,c,u]=Xa(i),m=new Dt().setRGB(l/255,c/255,u/255,Pe),g=vr(i),p=()=>new Fi(new vi({map:this.glowTexture(),color:e.type==="xmastree"?16765562:e.type==="fireplace"?16747050:m,transparent:!0,depthWrite:!1,opacity:.55})),f=Pa(e,this.floor),_=me[e.type][3],h=[],d=Mc(e,{on:o,color:m,level:g,anim:this.anim,glow:p,mat:this.matAt(e.x,e.y),heating:a==="heating",screen:()=>this.screen(i),glowAt:(M,w,T,S,y)=>h.push(E=>{let L=p();L.material.color.set(M),L.position.set(w,T,S),L.scale.setScalar(y),E.add(L)}),puff:(M,w,T,S)=>h.push(y=>Gu(y,this.anim,{y:M,color:w,scale:T,z:S})),rain:(M,w,T,S)=>h.push(y=>Lc(y,this.anim,60,(E,L)=>[M+Math.cos(E*1.7)*S*Math.sqrt(E%9/9),w*(1-L*L)+.06,T+Math.sin(E*1.7)*S*Math.sqrt(E%9/9)])),jet:(M,w,T)=>h.push(S=>Lc(S,this.anim,70,(y,E)=>{let L=y*1.7;return[Math.cos(L)*T*E,M+E*.5-E*E*(.5+M-w),Math.sin(L)*T*E]})),spray:M=>h.push(w=>Lc(w,this.anim,90,(T,S,y)=>{let E=Math.sin(y*.8)*1.1+T%6*.1,L=S*1.9;return[Math.sin(E)*L,M+S*1.5-S*S*1.72,Math.cos(E)*L]}))});if(h.forEach(M=>M(d)),d.position.set(e.x,n+f,e.y),d.rotation.y=-((e.rot||0)*Math.PI)/180,t.add(d),!f&&!["rug","stairs","pool","fence","parasol","stringlights","trampoline","shower","vacuum","underfloor"].includes(e.type)){let M=["xmastree","plant","tree","floorlamp","gardenlamp"].includes(e.type)?.9:1.3,w=new Kt(new Ue(e.w*M,e.d*M),new kt({map:this.keep(Ou("blob")),transparent:!0,depthWrite:!1}));w.rotation.x=-Math.PI/2,w.position.y=.006,d.add(w)}if(o&&Tu.includes(e.type)&&i.state==="playing"&&this.effect("music")){let M=new Ht;M.position.y=_*.8,d.add(M),zu(M,this.anim)}if(o&&r&&this.effect("heat")&&h0(d,this.anim,{y:e.type==="ac"?.05:_*.8,width:e.w,floorY:-f,action:a||"cooling"}),o&&["radiator","fanheater"].includes(e.type)&&this.effect("heat")&&Hu(d,this.anim,0),e.type==="underfloor"&&this.underfloor(t,e,o,a==="cooling"),d.userData.item=e.id,!e.entity)return;d.userData.entity=e.entity,this.entityMeshes.push(d);let v=new k(e.x+this.off,n+f+_+.25,e.y);this.addMarker(e.entity,i,v,Yp(e.type)),o&&d.userData.robot&&this.roam(t,e,d.userData.robot,v)}underfloor(t,e,n,i){let r=Ce(this.floor,[e.x,e.y]);if(!r)return;let a=n?i?3120127:16738859:9146779,o=n&&this.effect("heat"),l=r.points.map(h=>h[1]),c=Math.min(...l),u=Math.max(...l),m=Math.max(.28,(u-c)/40),g=[];for(let h=c+.22;h<u-.15;h+=m){let d=r.points.flatMap(([v,M],w)=>{let[T,S]=r.points[(w+1)%r.points.length];return M>h!=S>h?[v+(h-M)*(T-v)/(S-M)]:[]}).sort((v,M)=>v-M);for(let v=0;v+1<d.length;v+=2){let M=d[v]+.2,w=d[v+1]-.2;w-M>.2&&g.push([M,w,h])}}let p=(h,d,v,M,w)=>{let T=new Kt(new Ue(h,d),new kt({color:a,transparent:!0,opacity:n?.55:.22,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.position.set(v,.009,M),t.add(T),o&&this.anim.push(S=>T.material.opacity=.42+.3*Math.sin(S*2.4-w*.55))};if(g.forEach(([h,d,v],M)=>{p(d-h,.05,(h+d)/2,v,M);let w=g[M+1];if(w&&Math.abs(w[2]-v-m)<.01){let T=M%2?Math.max(h,w[0])+.025:Math.min(d,w[1])-.025;T>h&&T<d&&p(.05,m-.05,T,v+m/2,M)}}),!o)return;let f=new nn(r.points.map(([h,d])=>new J(h,-d))),_=new Kt(new ps(f),new kt({color:a,transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.007,t.add(_),this.anim.push(h=>_.material.opacity=.14+.06*Math.sin(h*1.6));for(let h of[.25,.75]){let d=g[Math.floor(g.length*h)];if(!d)continue;let v=new Ht;v.position.set(d[0]+(d[1]-d[0])*(h<.5?.3:.7),0,d[2]),t.add(v),i||Gu(v,this.anim,{y:.05,color:15884829,scale:1.2})}}ray(t){let e=this.renderer.domElement.getBoundingClientRect(),n=new ir;return n.setFromCamera(new J((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.camera),n}pickItem(t){for(let e of this.ray(t).intersectObjects(this.group.children,!0)){let n=e.object;if(!(n.isSprite||n.isLine||n.isPoints||n===this.marked)){for(;n&&!n.userData.item;)n=n.parent;if(n)return n.userData.item;if(!e.object.material?.transparent)return null}}return null}groundPoint(t,e=0){let n=this.ray(t).ray.intersectPlane(new ln(new k(0,1,0),-e),new k);return n&&[n.x,n.z]}mark(t){let e=null;this.group.traverse(n=>{!e&&n.userData.item===t&&(e=n)}),e&&(this.group.updateMatrixWorld(!0),this.marked=new ha(e,240116),this.marked.material.depthTest=!1,this.group.add(this.marked),this.dirty=!0)}roam(t,e,n,i){let r=this.floor,a=Ce(r,[e.x,e.y]);if(!a)return;let o=e.type==="mower"?.3:.18,l=r.furniture.filter(L=>L!==e&&L.id!==e.id&&!$p.includes(L.type)&&Pa(L,r)<.3),c=(L,I)=>[[0,0],[1,0],[-1,0],[0,1],[0,-1]].every(([B,F])=>Ce(r,[L+B*(o+.08),I+F*(o+.08)])===a)&&!l.some(B=>Iu(B,[L,I],o)),u=a.points.map(L=>L[0]),m=a.points.map(L=>L[1]),g=Math.min(...u),p=Math.min(...m),f=Math.max(...u)-g,_=Math.max(...m)-p,h=Math.max(.34,Math.sqrt(f*_/260)),d=new Map;for(let L=0;L*h<f;L++)for(let I=0;I*h<_;I++){let B=g+(L+.5)*h,F=p+(I+.5)*h;c(B,F)&&d.set(`${L},${I}`,{i:L,k:I,x:B,y:F})}let v=[...d.values()].sort((L,I)=>Math.hypot(L.x-e.x,L.y-e.y)-Math.hypot(I.x-e.x,I.y-e.y))[0];if(!v)return;let M=[v],w=[{c:v,dir:0}],T=new Set([v]),S=[[0,1],[1,0],[0,-1],[-1,0]];for(;w.length;){let{c:L,dir:I}=w[w.length-1],B=[0,1,3,2].map(F=>(I+F)%4).map(F=>({c:d.get(`${L.i+S[F][0]},${L.k+S[F][1]}`),dir:F})).find(F=>F.c&&!T.has(F.c));B?(T.add(B.c),w.push(B),M.push(B.c)):(w.pop(),w.length&&M.push(w[w.length-1].c))}if(M.length<2)return;M.pop(),t.add(n),n.userData.entity=e.entity,n.userData.item=e.id,this.entityMeshes.push(n);let y=M.length,E=L=>{let I=M[(L+y)%y],B=M[(L+1)%y];return Math.atan2(B.x-I.x,B.y-I.y)};this.anim.push(L=>{let I=L*.45/h%y,B=Math.floor(I),F=I-B,O=M[B],x=M[(B+1)%y],b=E(B-1),A=Math.atan2(Math.sin(E(B)-b),Math.cos(E(B)-b));n.position.set(O.x+(x.x-O.x)*F,0,O.y+(x.y-O.y)*F),n.rotation.y=b+A*Math.min(1,F*2.5),i.set(n.position.x+this.off,.45,n.position.z)})}screen(t){let e=t?.attributes.entity_picture;return this.keep(e&&Jp(e,()=>this.h.refresh())||Ac())}addLabel(t,e,n,i){let r=document.createElement("button");return r.className=e,r.innerHTML=t,r.addEventListener("click",i),this.overlay.append(r),this.markers.push({el:r,pos:n}),r}addMarker(t,e,n,i){if(!this.detail)return;let r=Nt(t),a="";r==="light"&&e?.state==="on"&&e.attributes.brightness!=null?a=`${Math.round(e.attributes.brightness/2.55)} %`:r==="climate"&&e?.attributes.temperature!=null?a=`${e.attributes.temperature}\xB0`:r==="sensor"&&e&&(a=`${e.state} ${e.attributes.unit_of_measurement||""}`);let o=["marker",r,e&&Ii.includes(e.state)?"on":"",!e||e.state==="unavailable"?"missing":""].join(" "),l=this.addLabel(`<ha-icon icon="${nt(dd(t)||i||di(t,e))}"></ha-icon>${a?`<span>${nt(a)}</span>`:""}`,o,n,()=>{});l.title=e?.attributes.friendly_name||t,l.dataset.entity=t;let c,u=!1;l.addEventListener("pointerdown",()=>{u=!1,c=setTimeout(()=>{u=!0,this.h.entity(t,!0)},500)}),["pointerleave","pointercancel"].forEach(m=>l.addEventListener(m,()=>clearTimeout(c))),l.addEventListener("pointerup",()=>clearTimeout(c)),l.addEventListener("click",()=>{u||this.h.entity(t,!1)}),l.addEventListener("contextmenu",m=>{m.preventDefault(),clearTimeout(c),u=!0,this.h.entity(t,!0)})}render(){this.dirty=!1,this.renderer.render(this.scene,this.camera);let t=this.host.clientWidth,e=this.host.clientHeight,n=new k,i=[],r=this.markers.map(a=>(n.copy(a.pos).project(this.camera),{m:a,x:(n.x+1)/2*t,y:(1-n.y)/2*e,z:n.z})).sort((a,o)=>a.y-o.y);for(let a of r){let o=a.m.el;if(o.style.display=a.z>1?"none":"",a.m.pill){let l=o.offsetWidth,c=o.offsetHeight;a.x=Math.max(l/2+4,Math.min(t-l/2-4,a.x));for(let u of i)Math.abs(u.x-a.x)<(u.w+l)/2&&Math.abs(u.y-a.y)<c+4&&(a.y=u.y+c+4);i.push({x:a.x,y:a.y,w:l})}o.style.transform=`translate(-50%,-50%) translate(${a.x}px,${a.y}px)`}}dispose(){this.stop(),this.ro.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var pr=.07,Wu=.004,Sb=.22,$u=["walllamp","radiator","ac","walltv","walltablet","thermostat","wallbox","hood","mirror","camera","starlight","ledstrip","projscreen",...Vp],wb=[...$u,"tv","wardrobe","shelf","kitchen","sofa","bed","desk","piano","dresser","nightstand","fireplace","washer","dryer","dishwasher","oven","fridge","toilet","sink","bathtub","battery","boiler","acmobile","acoutdoor","crib","bunkbed","server"],Eb=["ceilinglamp","pendant","pendantbar","chandelier","spots","ceilingfan"],Tb=["underfloor","fence","stringlights"];function m0(s,t){if(s.type)return Tb.includes(s.type)?null:{type:s.type,w:s.w,d:s.d};let e=Ri(s.entity,t[s.entity]),n=Nt(s.entity);return e?{type:e,w:me[e][1],d:me[e][2]}:n==="climate"?{type:"radiator",w:.64,d:.12}:n==="media_player"?{type:"",w:.24,d:.22}:null}var Ms=(s,t,e,n)=>{let i=t*Math.PI/180,r=Math.cos(i),a=Math.sin(i);return(Math.abs(r*e+a*n)*s.w+Math.abs(-a*e+r*n)*s.d)/2},g0=s=>Li({rooms:s.rooms.filter(Ae)}).map(t=>({...t,ux:(t.b[0]-t.a[0])/t.len,uy:(t.b[1]-t.a[1])/t.len}));function Xu(s,t,e,{align:n="always",snap:i=!0}={}){let r=m0(s,e);if(!r)return[];Eb.includes(r.type)&&(i=!1);let a=g0(t),o=n==="new"?wb:n==="always"?$u:[],l=u=>{let m=s.x-u.a[0],g=s.y-u.a[1];return{t:m*u.ux+g*u.uy,s:-m*u.uy+g*u.ux}};if(o.includes(r.type)){let u=null;for(let g of a){let{t:p,s:f}=l(g);p>-.1&&p<g.len+.1&&(!u||Math.abs(f)<Math.abs(u.s))&&(u={w:g,s:f})}let m=$u.includes(r.type)?.6:.9;if(u&&Math.abs(u.s)<m){let g=u.s<0?-1:1,{ux:p,uy:f}=u.w;s.rot=(Math.round(Math.atan2(f*g,p*g)*180/Math.PI)+360)%360;let _=g*(Ms(r,s.rot,-f,p)+pr+Wu)-u.s;s.x-=f*_,s.y+=p*_}}let c=new Set;for(let u=0;u<4;u++){let m=!1;for(let g of a){let{t:p,s:f}=l(g),_=Ms(r,s.rot||0,g.ux,g.uy),h=Ms(r,s.rot||0,-g.uy,g.ux)+pr+Wu,d=Math.min(p+_,g.len+pr)-Math.max(p-_,-pr);if(d<=.005)continue;let v=Math.abs(f)-h;if(Math.abs(v)<5e-4){c.add(g);continue}if(!(v>0&&!(i&&u<2&&v<Sb&&d>.08))){if(v<0&&(p<0||p>g.len)&&d<-v){let M=p<0?-1:1;s.x+=g.ux*M*d,s.y+=g.uy*M*d}else{let M=(f<0?-1:1)*h-f;s.x-=g.uy*M,s.y+=g.ux*M,c.add(g)}m=!0}}if(!m)break}return s.x=+s.x.toFixed(3),s.y=+s.y.toFixed(3),[...c].filter(u=>Math.abs(Math.abs(l(u).s)-Ms(r,s.rot||0,-u.uy,u.ux)-pr-Wu)<.02)}function x0(s,t,e){let n=m0(s,e);return!!n&&g0(t).some(i=>{let r=s.x-i.a[0],a=s.y-i.a[1],o=r*i.ux+a*i.uy,l=-r*i.uy+a*i.ux;return Math.min(o+Ms(n,s.rot||0,i.ux,i.uy),i.len)-Math.max(o-Ms(n,s.rot||0,i.ux,i.uy),0)>.02&&Ms(n,s.rot||0,-i.uy,i.ux)+pr-Math.abs(l)>.01})}var Ab={iso:[.65,.5],front:[0,.06],side:[Math.PI/2,.06],top:[0,1.5]},Nc=new Map,Qi,Oa,ui;function Rb(){if(Qi)return;Qi=new cr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Oa=new ls,ui=new Ke(22,1,.01,200);let s=new gs(16777215,1.7);s.position.set(3,6,5),Oa.add(new ms(16777215,9080729,1.9),s)}function qu(s,t,e="iso",n=!1){let i=[],r=()=>{},a=Mc({...t,entity:t.entity||""},{on:n,preview:!0,anim:i,level:1,color:new Dt(16765562),heating:!0,mat:o=>new pn({color:o,side:xe}),glow:()=>new Ge,glowAt:r,puff:r,rain:r,spray:r,jet:r,screen:Ac});i.forEach(o=>o(.6)),_0(s,a,e)}function Yu(s,t,e,n="iso",i=!0){let r=p=>new pn({color:p}),a=new Ht,o=t.type==="window"?.5:0,l=t.type==="window"?1.2:2.1,c=t.width,u=(p,f,_,h)=>{let d=new Kt(new be(p,f,.14),r(15328216));d.position.set(_,h,0),a.add(d)},m=o+l;u(.22,m+.14,-.11,(m+.14)/2),u(.22,m+.14,c+.11,(m+.14)/2),u(c,.14,c/2,m+.07),o&&u(c,o,c/2,o/2);let g=Cc(t,e,{w:c,h:l,wall:.14,mat:r,open:i,swing:.9});g.group.position.y=o,a.add(g.group),_0(s,a,n)}function _0(s,t,e){Rb();let[n,i]=Array.isArray(e)?e:Ab[e];Oa.add(t);let r=new Sn().setFromObject(t),a=r.getCenter(new k),o=Math.max(.05,r.getSize(new k).length()/2),l=s.width,c=s.height;Qi.setSize(l,c,!1),ui.aspect=l/c,ui.near=o*.1,ui.far=o*30;let u=new k(Math.sin(n)*Math.cos(i),Math.sin(i),Math.cos(n)*Math.cos(i)),m=new k(Math.cos(n),0,-Math.sin(n)),g=new k().crossVectors(u,m),p=Math.tan(ui.fov*Math.PI/360),f=p*ui.aspect,_=.05;for(let d=0;d<8;d++){let v=new k(d&1?r.max.x:r.min.x,d&2?r.max.y:r.min.y,d&4?r.max.z:r.min.z).sub(a);_=Math.max(_,v.dot(u)+Math.max(Math.abs(v.dot(m))/f,Math.abs(v.dot(g))/p)*1.1)}ui.position.set(a.x+Math.sin(n)*Math.cos(i)*_,a.y+Math.sin(i)*_,a.z+Math.cos(n)*Math.cos(i)*_),ui.lookAt(a),ui.updateProjectionMatrix(),Qi.render(Oa,ui);let h=s.getContext("2d");h.clearRect(0,0,l,c),h.drawImage(Qi.domElement,0,0,l,c),Oa.remove(t),t.traverse(d=>{d.geometry?.dispose();for(let v of[d.material].flat().filter(Boolean))v.dispose()})}function y0(s){if(!Nc.has(s)){let t=Object.assign(document.createElement("canvas"),{width:176,height:128}),[e,n]=s.split("/");try{n?Yu(t,{type:e,width:ji[e][n].width},n,[.45,.25]):qu(t,{type:s,w:me[s][1],d:me[s][2]}),Nc.set(s,t.toDataURL())}catch{Nc.set(s,"")}}return Nc.get(s)}function v0(){Qi?.dispose(),Qi?.forceContextLoss(),Qi=null}var b0=["#f3eee4","#ffffff","#d9cbb2","#b8c9b0","#aebfd1","#e3b7a6","#e8c766","#8d9299","#3f5a73","#7a3b3b"],Cb=["#c08a55","#7a5235","#d8c7a5","#e6e6e3","#8b8f94","#3c3f44","#5f7794","#8a9a6b","#a85d52","#d9b8c4"],M0=["#f4f2ec","#d9b98c","#c79a63","#a0785a","#6b4a32","#9aa0a8","#3b424c","#1d1f23","#9c3a34","#3f5f4b","#35557a"],Fa=(s,t,e,n,i)=>`<div class="colors"><span>${s}</span><div>${n.map(r=>`<button data-swatch="${t}:${r}" style="background:${r}" class="${r===e?"sel":""}" title="${r}" aria-label="${s} ${r}"></button>`).join("")}<input type="color" data-k="${t}" value="${e||i}" aria-label="${s}: eigene Farbe"></div><button data-swatch="${t}:">Standard</button></div>`,Pb=[["select","Ausw\xE4hlen"],["rect","Raum (Rechteck)"],["poly","Raum (frei)"],["window","Fenster"],["door","T\xFCr"],["garage","Garagentor"],["device","Entit\xE4t"],["furniture","M\xF6bel & Ger\xE4te"]],Ib={select:"Antippen zum Ausw\xE4hlen, ziehen zum Verschieben, am blauen Griff drehen. Leere Fl\xE4che ziehen = Ansicht bewegen.",rect:"Von einer Ecke zur gegen\xFCberliegenden ziehen.",poly:"Ecke f\xFCr Ecke antippen. Zum Abschlie\xDFen den ersten Punkt antippen.",window:"Auf eine Wand tippen. Danach Art, Farbe und \xD6ffnungsrichtung w\xE4hlen.",door:"Auf eine Wand tippen. Danach T\xFCrart, Farbe und \xD6ffnungsrichtung w\xE4hlen.",garage:"Auf eine Wand der Garage tippen.",device:"Links eine Entit\xE4t w\xE4hlen und in den Plan tippen. Danach das Aussehen festlegen.",furniture:"M\xF6belst\xFCck w\xE4hlen, dann in den Plan tippen."},kc=class{constructor(t,{plan:e,floor:n,hass:i,onSave:r,onCancel:a}){this.plan=Ss(JSON.parse(JSON.stringify(e))),this.fi=Math.max(0,n),this.hass=i,this.onSave=r,this.tool="select",this.snapOn=!0;try{this.snapOn=localStorage.getItem("grundriss-3d-snap")!=="0"}catch{}this.sel=null,this.draft=null,this.history=[],this.scale=60,this.off=[40,40],this.filter="",this.pick=null,this.pointers=new Map,this.el=document.createElement("div"),this.el.className="editor",this.el.innerHTML=`
      <div class="bar">
        <span class="floors"></span><button data-a="addfloor">+ Etage</button>
        <span class="grow"></span>
        <button data-a="undo">R\xFCckg\xE4ngig</button><button data-a="bg">Vorlage laden</button>
        <button data-a="export">Export</button><button data-a="import">Import</button>
        <button data-a="cancel">Abbrechen</button><button data-a="save" class="primary">Speichern</button>
      </div>
      <div class="bar tools">${Pb.map(([l,c])=>`<button data-tool="${l}">${c}</button>`).join("")}<span class="grow"></span><button data-a="snap" title="M\xF6bel und Ger\xE4te rasten an W\xE4nden ein">Einrasten</button><span class="modes"><button data-mode="plan">Draufsicht</button><button data-mode="both">Beides</button><button data-mode="d3">3D / Seite</button></span></div>
      <div class="main"><div class="side"><p class="hint"></p><div class="props"></div></div><div class="work"><div class="canvaswrap"><canvas></canvas></div><div class="pane3d"><div class="view"></div><span class="tip3d">Ziehen dreht \xB7 Gegenstand ziehen verschiebt</span><div class="rot3d" hidden><button data-a="rotl" aria-label="Nach links drehen">\u21BA 45\xB0</button><button data-a="rotr" aria-label="Nach rechts drehen">\u21BB 45\xB0</button></div></div></div></div>
      <input type="file" class="bgfile" accept="image/*" hidden><input type="file" class="jsonfile" accept="application/json,.json" hidden>`,t.append(this.el),this.canvas=this.el.querySelector("canvas"),this.el.addEventListener("click",l=>{let c=l.target.closest("button");if(c)if(c.dataset.ent)this.toggleEntity(c.dataset.ent);else if(c.dataset.entall)this.toggleAll(c.dataset.entall==="on");else if(c.dataset.mode)this.setMode(c.dataset.mode);else if(c.dataset.angle)this.angle=c.dataset.angle,this.drawPreview();else if(c.dataset.tool)this.tool=c.dataset.tool,this.draft=null,this.sel=null,this.refresh();else if(c.dataset.floor)this.fi=+c.dataset.floor,this.sel=null,this.draft=null,this.refresh();else if(c.dataset.style)this.setProp("style",c.dataset.style);else if(c.dataset.dir)this.setDirection(c.dataset.dir[0]==="1",c.dataset.dir[1]==="1");else if(c.dataset.swatch){let[u,m]=c.dataset.swatch.split(":");this.setProp(u,m)}else c.dataset.furn?(this.furnPick=c.dataset.furn,this.el.querySelectorAll("[data-furn]").forEach(u=>u.classList.toggle("active",u===c))):c.dataset.pick?(this.pick=c.dataset.pick,this.renderList()):c.dataset.a&&this.action(c.dataset.a,a)}),this.el.querySelector(".bgfile").addEventListener("change",l=>this.loadBackground(l.target)),this.el.querySelector(".jsonfile").addEventListener("change",l=>this.importJson(l.target)),this.el.tabIndex=-1,this.el.addEventListener("keydown",l=>{l.stopPropagation(),!l.target.matches("input,select")&&((l.key==="Delete"||l.key==="Backspace")&&this.sel&&(l.preventDefault(),this.remove()),l.key.toLowerCase()==="r"&&!l.ctrlKey&&!l.metaKey&&this.canRotate&&(l.preventDefault(),this.rotateBy(l.shiftKey?-45:45)))});let o=this.canvas;o.addEventListener("pointerdown",l=>this.down(l)),o.addEventListener("pointermove",l=>this.move(l)),o.addEventListener("pointerup",l=>this.up(l)),o.addEventListener("pointercancel",l=>this.up(l)),o.addEventListener("wheel",l=>{l.preventDefault(),this.zoom(l.deltaY<0?1.12:1/1.12,this.local(l))},{passive:!1}),this.ro=new ResizeObserver(()=>this.draw()),this.ro.observe(o.parentElement),this.start3d(),this.setMode(this.el.clientWidth>900?"both":"plan"),this.refresh(),requestAnimationFrame(()=>this.fit())}get floor(){return this.plan.floors[this.fi]}snapshot(){this.history.push(JSON.stringify(this.plan)),this.history.length>50&&this.history.shift(),this.changed=!0}destroy(){this.closed=!0,this.ro.disconnect(),this.view?.dispose(),v0(),this.el.remove()}setMode(t){this.mode=t,this.el.querySelector(".work").dataset.mode=t,this.el.querySelectorAll("[data-mode]").forEach(e=>e.tagName==="BUTTON"&&e.classList.toggle("active",e.dataset.mode===t)),t==="plan"?this.view?.stop():this.view?.start(),this.key3d=null,requestAnimationFrame(()=>{this.closed||(this.fit(),this.sync3d())})}start3d(){let t=this.el.querySelector(".pane3d .view");try{this.view=new fr(t,{entity(){},room(){},refresh:()=>{this.key3d=null,this.sync3d()}})}catch{t.textContent="3D wird von diesem Browser nicht unterst\xFCtzt.";return}this.view.wallHeight=1.1,this.view.mode="day";let e=null;t.addEventListener("pointerdown",r=>{if(!r.isPrimary){e=null;return}let a=this.view.pickItem(r),o=a&&["furniture","devices","openings"].find(m=>this.floor[m].some(g=>g.id===a));if(!o)return;this.tool="select",this.sel={type:o,id:a};let l=this.selected,c=o==="devices"?Math.min(l.h,2.4):0,u=this.view.groundPoint(r,c);u&&(e={at:u,x:l.x,y:l.y,height:c,moved:!1},this.view.controls.enabled=!1),this.refresh()},!0),t.addEventListener("pointermove",r=>{if(!e||!this.selected)return;let a=this.view.groundPoint(r,e.height);if(!a)return;let o=a[0]-e.at[0],l=a[1]-e.at[1];if(!e.moved&&Math.hypot(o,l)<.06)return;e.moved||(this.snapshot(),e.moved=!0);let c=this.selected;if(this.sel.type==="openings"){let u=this.nearestWall([e.x+o,e.y+l]);u&&Object.assign(c,{x:u.x,y:u.y})}else c.x=+(e.x+o).toFixed(2),c.y=+(e.y+l).toFixed(2),r.altKey?this.guides=[]:this.settle(c);this.draw()},!0);let n=()=>{this.guides=[],this.view.controls.enabled=!0,e?.moved&&this.refresh(),e=null};window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n);let i=this.view.dispose.bind(this.view);this.view.dispose=()=>{window.removeEventListener("pointerup",n),window.removeEventListener("pointercancel",n),i()}}sync3d(){!this.view||this.mode==="plan"||this.pending3d||(this.pending3d=!0,requestAnimationFrame(()=>{if(this.pending3d=!1,this.closed||this.mode==="plan")return;let{bg:t,...e}=this.floor,n=JSON.stringify([e,this.sel?.id]);if(n===this.key3d)return;this.key3d=n,this.view.build({floors:[this.floor]},0,this.hass,!1),this.sel&&this.sel.type!=="rooms"&&this.view.mark(this.sel.id);let i=JSON.stringify([e.id,e.rooms.map(r=>r.points)]);i!==this.frame3d&&(this.frame3d=i,this.view.frame())}))}previewHtml(){return`<div class="preview"><canvas width="500" height="320"></canvas><div class="row">${[["iso","Schr\xE4g"],["front","Vorne"],["side","Seite"],["top","Oben"]].map(([t,e])=>`<button data-angle="${t}">${e}</button>`).join("")}</div></div>`}drawPreview(){let t=this.el.querySelector(".preview canvas"),e=this.selected;if(!t||!e)return;if(this.sel.type==="openings"){try{Yu(t,e,jn(e,this.floor),this.angle||"iso")}catch{t.hidden=!0}return this.previewControls(t)}let n=this.sel.type==="furniture"?e.type:Ri(e.entity,this.hass.states[e.entity]);if(!n)return;let i=this.sel.type==="furniture"?e:{type:n,w:me[n][1],d:me[n][2]};try{qu(t,{...i,type:n},this.angle||"iso",!0)}catch{t.hidden=!0}this.previewControls(t)}previewControls(t){if(this.el.querySelectorAll("[data-angle]").forEach(i=>i.classList.toggle("active",i.dataset.angle===(Array.isArray(this.angle)?"":this.angle||"iso"))),t.dataset.ready)return;t.dataset.ready="1";let e={iso:[.65,.5],front:[0,.06],side:[Math.PI/2,.06],top:[0,1.5]},n=null;t.addEventListener("pointerdown",i=>{t.setPointerCapture(i.pointerId),n={x:i.clientX,y:i.clientY,a:Array.isArray(this.angle)?this.angle:e[this.angle||"iso"]}}),t.addEventListener("pointermove",i=>{n&&(this.angle=[n.a[0]-(i.clientX-n.x)*.012,Math.max(-.1,Math.min(1.5,n.a[1]+(i.clientY-n.y)*.01))],this.drawPreview())});for(let i of["pointerup","pointercancel"])t.addEventListener(i,()=>n=null)}loadThumbs(){clearTimeout(this.thumbTimer);let t=()=>{let e=[...this.el.querySelectorAll("img[data-thumb]")].slice(0,4);for(let n of e){let i=y0(n.dataset.thumb);delete n.dataset.thumb,i?n.src=i:n.remove()}e.length&&(this.thumbTimer=setTimeout(t,0))};this.thumbTimer=setTimeout(t,0)}setLook(t){let e=this.selected,n=this.sel.type==="devices";if(!(n&&!t)){if(this.snapshot(),!n&&t)Object.assign(e,{type:t,w:me[t][1],d:me[t][2]}),delete e.z;else{let i=this.floor,r=n?"furniture":"devices";i[this.sel.type]=i[this.sel.type].filter(a=>a.id!==e.id),i[r].push(n?{id:e.id,type:t,x:e.x,y:e.y,w:me[t][1],d:me[t][2],rot:e.rot||0,entity:e.entity}:{id:e.id,entity:e.entity,x:e.x,y:e.y,h:$a(e.entity),rot:e.rot||0}),this.sel={type:r,id:e.id}}this.settle(this.selected,"new"),this.guides=[],this.refresh()}}lookField(t,e){if(!t.entity)return"";let n=Ri(t.entity,this.hass.states[t.entity]),i=Nt(t.entity),r=n?me[n][0]:i==="climate"?"Heizk\xF6rper":"einfaches Symbol",a=Zp(i);e&&!a.includes(e)&&a.unshift(e);let o=c=>`<option value="${c}" ${c===e?"selected":""}>${nt(me[c][0])}</option>`,l=Object.entries(bc).map(([c,u])=>[c,u.filter(m=>a.includes(m))]).filter(([,c])=>c.length);return`<label><span>Darstellung: So sieht es im Haus aus</span><select data-k="look"><option value="">Automatisch (${nt(r)})</option>${l.map(([c,u])=>`<optgroup label="${c}">${u.map(o).join("")}</optgroup>`).join("")}</select></label>`}action(t,e){if(t==="save")this.onSave(this.plan,this.fi);else if(t==="cancel")(!this.changed||confirm("\xC4nderungen verwerfen?"))&&e();else if(t==="undo"&&this.history.length)this.plan=JSON.parse(this.history.pop()),this.fi=Math.min(this.fi,this.plan.floors.length-1),this.sel=null,this.refresh();else if(t==="addfloor"){this.snapshot();let n=Wa().floors[0];n.name=`Etage ${this.plan.floors.length+1}`,this.plan.floors.push(n),this.fi=this.plan.floors.length-1,this.sel=null,this.refresh()}else if(t==="floorup"||t==="floordown"){let n=this.fi+(t==="floorup"?1:-1),i=this.plan.floors;if(n<0||n>=i.length)return;this.snapshot(),[i[this.fi],i[n]]=[i[n],i[this.fi]],this.fi=n,this.refresh()}else if(t==="copyfloor")this.snapshot(),this.floor.rooms=this.plan.floors[this.fi-1].rooms.filter(n=>an(n)==="room").map(n=>({id:Bn(),name:n.name,points:n.points.map(i=>[...i])})),this.refresh(),this.fit();else if(t==="bg")this.el.querySelector(".bgfile").click();else if(t==="import")this.el.querySelector(".jsonfile").click();else if(t==="export"){let n=URL.createObjectURL(new Blob([JSON.stringify(this.plan,null,2)],{type:"application/json"}));Object.assign(document.createElement("a"),{href:n,download:"grundriss.json"}).click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}else if(t==="delete")this.remove();else if((t==="rotl"||t==="rotr")&&this.canRotate)this.rotateBy(t==="rotl"?-45:45);else if(t==="snap"){this.snapOn=!this.snapOn;try{localStorage.setItem("grundriss-3d-snap",this.snapOn?"1":"0")}catch{}this.refresh()}else if(t==="freeall")this.freeAll();else if(t==="openall")this.styleOpenings();else if(t==="styleall"){let n=this.selected;if(!confirm(`Boden und Wandfarbe von "${n.name}" auf alle Zimmer dieser Etage \xFCbertragen?`))return;this.snapshot();let i=Ia(n);for(let r of this.floor.rooms)an(r)==="room"&&Object.assign(r,{floor:i,floorColor:n.floorColor||"",wall:n.wall||""});this.refresh()}else if(t==="copy"){this.snapshot();let n={...this.selected,id:Bn(),entity:"",x:this.selected.x+.3,y:this.selected.y+.3};this.floor.furniture.push(n),this.sel={type:"furniture",id:n.id},this.refresh()}else t==="auto"?this.autoPlace():t==="delfloor"?this.plan.floors.length>1&&confirm(`Etage "${this.floor.name}" l\xF6schen?`)&&(this.snapshot(),this.plan.floors.splice(this.fi,1),this.fi=0,this.refresh()):t==="delbg"&&(this.snapshot(),delete this.floor.bg,this.refresh())}async loadBackground(t){let e=t.files[0];if(t.value="",!e)return;let n=await createImageBitmap(e),i=Math.min(1,1400/Math.max(n.width,n.height)),r=Object.assign(document.createElement("canvas"),{width:n.width*i,height:n.height*i});r.getContext("2d").drawImage(n,0,0,r.width,r.height);let a=parseFloat(String(prompt("Wie breit ist das gesamte Bild in Metern? (ungef\xE4hr reicht)","12")||"").replace(",","."));a>0&&(this.snapshot(),this.floor.bg={src:r.toDataURL("image/jpeg",.7),w:a,h:a*r.height/r.width},this.refresh(),this.fit())}async importJson(t){let e=t.files[0];if(t.value="",!!e)try{let n=JSON.parse(await e.text());if(!n.floors?.length||!n.floors.every(i=>i.rooms&&i.openings&&i.devices))throw new Error;this.snapshot(),this.plan=Na(Ss(n)),this.fi=0,this.sel=null,this.refresh(),this.fit()}catch{alert("Das ist keine g\xFCltige Grundriss-Datei.")}}local(t){let e=this.canvas.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}world([t,e]){return[(t-this.off[0])/this.scale,(e-this.off[1])/this.scale]}screen([t,e]){return[t*this.scale+this.off[0],e*this.scale+this.off[1]]}snap(t){for(let e of this.floor.rooms)for(let n of e.points)if(Math.hypot(n[0]-t[0],n[1]-t[1])<10/this.scale)return[...n];return t.map(e=>Math.round(e*10)/10)}zoom(t,e){let n=this.world(e);this.scale=Math.min(300,Math.max(12,this.scale*t)),this.off=[e[0]-n[0]*this.scale,e[1]-n[1]*this.scale],this.draw()}fit(){let t=this.floor.rooms.flatMap(r=>r.points);this.floor.bg&&t.push([0,0],[this.floor.bg.w,this.floor.bg.h]);let e=this.canvas.parentElement,n=e.clientWidth,i=e.clientHeight;if(!(!n||!i)){if(!t.length)this.scale=Math.max(30,Math.min(n/12,i/9)),this.off=[30,30];else{let r=t.map(m=>m[0]),a=t.map(m=>m[1]),o=Math.min(...r),l=Math.max(...r),c=Math.min(...a),u=Math.max(...a);this.scale=Math.min((n-60)/(l-o||1),(i-60)/(u-c||1),150),this.off=[(n-(o+l)*this.scale)/2,(i-(c+u)*this.scale)/2]}this.draw()}}hit(t){let e=this.floor,n=14/this.scale,i=m=>Math.hypot(m.x-t[0],m.y-t[1]),r=e.devices.find(m=>i(m)<n);if(r)return{type:"devices",id:r.id};let a=e.openings.find(m=>{let g=this.nearestWall([m.x,m.y])?.angle||0,p=t[0]-m.x,f=t[1]-m.y;return Math.abs(p*Math.cos(g)+f*Math.sin(g))<Math.max(m.width/2,n)&&Math.abs(-p*Math.sin(g)+f*Math.cos(g))<Math.max(.1,7/this.scale)});if(a)return{type:"openings",id:a.id};let o=m=>{let g=-(m.rot||0)*Math.PI/180,p=t[0]-m.x,f=t[1]-m.y;return Math.abs(p*Math.cos(g)-f*Math.sin(g))<=Math.max(m.w/2,n)&&Math.abs(p*Math.sin(g)+f*Math.cos(g))<=Math.max(m.d/2,n)},l=[...e.furniture].reverse().sort((m,g)=>Ca(g.type)-Ca(m.type)),c=l.find(m=>m.type!=="rug"&&o(m))||l.find(o);if(c)return{type:"furniture",id:c.id};let u=Ce(e,t);return u?{type:"rooms",id:u.id}:null}get selected(){return this.sel&&this.floor[this.sel.type].find(t=>t.id===this.sel.id)}settle(t,e){this.guides=this.snapOn&&t&&["furniture","devices"].includes(this.sel?.type)?Xu(t,this.floor,this.hass.states,{align:e}):[]}stuck(){return[...this.floor.furniture,...this.floor.devices].filter(t=>x0(t,this.floor,this.hass.states))}freeAll(){this.snapshot();for(let t of this.stuck())Xu(t,this.floor,this.hass.states,{snap:!1});this.refresh()}get canRotate(){return!!this.selected&&["furniture","devices"].includes(this.sel.type)}rotateBy(t){this.setProp("rot",(this.selected.rot||0)+t)}rotHandle(){if(!this.canRotate||this.tool!=="select")return null;let t=this.selected,e=(t.rot||0)*Math.PI/180,[n,i]=this.screen([t.x,t.y]),r=(t.w?Math.max(t.w,t.d)/2:.15)*this.scale+34;return{x:n-Math.sin(e)*r,y:i+Math.cos(e)*r,cx:n,cy:i}}overHandle([t,e]){let n=this.rotHandle();return!!n&&Math.hypot(n.x-t,n.y-e)<18}openingButtons(){let t=this.selected;if(this.tool!=="select"||this.sel?.type!=="openings"||!t)return[];let e=hi(t,this.floor);if(!e||e.fixed)return[];let n=this.nearestWall([t.x,t.y])?.angle||0,[i,r]=this.screen([t.x,t.y]),a=t.width*this.scale/2,o=(l,c,u,m)=>({key:u,label:m,x:i+l*Math.cos(n)-c*Math.sin(n),y:r+l*Math.sin(n)+c*Math.cos(n)});return[o(0,(t.flip?1:-1)*26,"flip","\u21C5"),o((t.mirror?-1:1)*(a+24),0,"mirror","\u21C4")]}setDirection(t,e){this.snapshot(),Object.assign(this.selected,{flip:t,mirror:e}),this.refresh()}styleOpenings(){let t=this.selected,e=jn(t,this.floor),n=this.floor.openings.filter(i=>i!==t&&i.type===t.type&&jn(i,this.floor)===e);if(!n.length)return alert("Es gibt keine weiteren dieser Art auf dieser Etage.");if(confirm(`Farben auf ${n.length} weitere dieser Art \xFCbertragen?`)){this.snapshot();for(let i of n)Object.assign(i,{color:t.color||"",frame:t.frame||""});this.refresh()}}directionHtml(t){let e=hi(t,this.floor);if(!e||e.fixed)return"";let n=(this.nearestWall([t.x,t.y])?.angle||0)*180/Math.PI,i=Da(t,this.floor),r=c=>i[c?1:0]?.name||"drau\xDFen",a=(c,u)=>{let m=c?-1:1,g=(f,_,h)=>`<path class="sweep" d="M${f} 0L${f} ${m*_}A${_} ${_} 0 0 ${m*h>0?0:1} ${f+h*_} 0Z"/><path class="leaf" d="M${f} 0V${m*_}"/>`,p=e.slide?`<path class="leaf" d="M${u?0:-18} ${m*5}h18"/><path class="arrow" d="M${u?-2:2} ${m*13}h${u?16:-16}m0 0l${u?-5:5} -4m${u?5:-5} 4l${u?-5:5} 4"/>`:e.leaves===2?g(-18,18,1)+g(18,18,-1):g(u?18:-18,36,u?-1:1);return`<svg viewBox="-42 -42 84 84"><g transform="rotate(${n.toFixed(1)})"><path class="wall" d="M-42 0H-18M18 0H42"/>${p}</g></svg>`},o=e.leaves===2?[[0,0],[1,0]]:[[0,0],[0,1],[1,0],[1,1]],l=([c,u])=>!!c==!!t.flip&&(e.leaves===2||!!u==!!t.mirror);return`<div class="dirs"><span class="flabel">${e.slide?"Schieberichtung":"\xD6ffnungsrichtung"} \xB7 ${e.slide?"l\xE4uft auf Seite":"\xF6ffnet nach"}: <b>${nt(r(t.flip))}</b></span><div>${o.map(c=>`<button data-dir="${c[0]}${e.leaves===2?t.mirror?1:0:c[1]}" class="${l(c)?"active":""}" title="Nach: ${nt(r(c[0]))}" aria-label="\xD6ffnet nach ${nt(r(c[0]))}, Anschlag ${c[1]?"B":"A"}">${a(...c)}</button>`).join("")}</div></div>`}down(t){this.canvas.setPointerCapture(t.pointerId);let e=this.local(t);if(this.pointers.set(t.pointerId,e),this.pointers.size===2){this.drag=null,this.draft?.type==="rect"&&(this.draft=null);return}let n=this.world(e);if(this.tool==="rect"){let i=this.snap(n);this.draft={type:"rect",a:i,b:i}}else if(this.tool==="select"){let i=this.openingButtons().find(o=>Math.hypot(o.x-e[0],o.y-e[1])<17);if(i){let o=this.selected;this.setDirection(i.key==="flip"?!o.flip:!!o.flip,i.key==="mirror"?!o.mirror:!!o.mirror);return}if(this.overHandle(e)){let{x:o,y:l}=this.selected;this.drag={kind:"rotate",x:o,y:l,moved:!1};return}let r=this.selected,a=this.sel?.type==="rooms"?r.points.findIndex(o=>Math.hypot(o[0]-n[0],o[1]-n[1])<12/this.scale):-1;if(a>=0)this.drag={kind:"vertex",vi:a,start:n,moved:!1};else{if(this.sel=this.hit(n),this.sel){let o=JSON.parse(JSON.stringify(this.selected)),l=this.sel.type==="rooms"?{devices:this.floor.devices.filter(c=>Ce(this.floor,[c.x,c.y])?.id===o.id).map(c=>({d:c,x:c.x,y:c.y})),furniture:this.floor.furniture.filter(c=>Ce(this.floor,[c.x,c.y])?.id===o.id).map(c=>({d:c,x:c.x,y:c.y})),openings:this.floor.openings.filter(c=>Ae(o)&&o.points.some((u,m)=>_n([c.x,c.y],u,o.points[(m+1)%o.points.length]).dist<.15)).map(c=>({d:c,x:c.x,y:c.y}))}:null;this.drag={kind:"object",start:n,orig:o,inside:l,moved:!1}}else this.drag={kind:"pan",start:e,off:[...this.off]};this.refresh()}}else this.tap={s:e}}move(t){if(!this.pointers.has(t.pointerId)){this.canvas.style.cursor=this.tool==="select"&&this.overHandle(this.local(t))?"grab":this.openingButtons().some(r=>Math.hypot(r.x-this.local(t)[0],r.y-this.local(t)[1])<17)?"pointer":"",this.draft?.type==="poly"&&(this.draft.cursor=this.snap(this.world(this.local(t))),this.draw());return}let e=this.local(t);if(this.pointers.size===2){let r=[...this.pointers.values()];this.pointers.set(t.pointerId,e);let a=[...this.pointers.values()],o=l=>Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1])||1;this.zoom(o(a)/o(r),[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2]),this.tap=null;return}this.pointers.set(t.pointerId,e);let n=this.world(e);this.draft?.type==="rect"&&(this.draft.b=this.snap(n));let i=this.drag;if(i?.kind==="pan")this.off=[i.off[0]+e[0]-i.start[0],i.off[1]+e[1]-i.start[1]];else if(i?.kind==="rotate"){let r=this.selected,[a,o]=this.screen([r.x,r.y]),l=t.shiftKey?1:15,c=Math.atan2(-(e[0]-a),e[1]-o)*180/Math.PI,u=(Math.round(c/l)*l%360+360)%360;if(u===(r.rot||0))return;i.moved||(this.snapshot(),i.moved=!0),Object.assign(r,{rot:u,x:i.x,y:i.y}),this.settle(r,"none")}else if(i){let r=Math.round((n[0]-i.start[0])*10)/10,a=Math.round((n[1]-i.start[1])*10)/10;if(!i.moved&&!r&&!a)return;i.moved||(this.snapshot(),i.moved=!0);let o=this.selected;if(i.kind==="vertex")o.points[i.vi]=this.snap(n);else if(this.sel.type==="rooms"){o.points=i.orig.points.map(([l,c])=>[+(l+r).toFixed(2),+(c+a).toFixed(2)]);for(let l of Object.values(i.inside))for(let c of l)c.d.x=c.x+r,c.d.y=c.y+a}else if(this.sel.type==="openings"){let l=this.nearestWall(n);l&&Object.assign(o,{x:l.x,y:l.y})}else o.x=+(i.orig.x+r).toFixed(2),o.y=+(i.orig.y+a).toFixed(2),t.altKey?this.guides=[]:this.settle(o)}this.draw()}up(t){if(!this.pointers.delete(t.pointerId))return;let e=this.local(t);if(this.draft?.type==="rect"){let{a:i,b:r}=this.draft;this.draft=null,Math.abs(i[0]-r[0])>=.5&&Math.abs(i[1]-r[1])>=.5&&this.addRoom([[i[0],i[1]],[r[0],i[1]],[r[0],r[1]],[i[0],r[1]]])}else this.tap&&Math.hypot(e[0]-this.tap.s[0],e[1]-this.tap.s[1])<8&&this.place(this.world(e));let n=this.drag?.moved;this.guides=[],this.tap=this.drag=null,n?this.refresh():this.draw()}addRoom(t){this.snapshot();let e={id:Bn(),name:`Raum ${this.floor.rooms.length+1}`,points:t};this.floor.rooms.push(e),this.tool="select",this.sel={type:"rooms",id:e.id},this.refresh()}nearestWall(t){let e=null;for(let n of Li({rooms:this.floor.rooms.filter(Ae)})){let i=_n(t,n.a,n.b);i.dist<Math.max(.3,20/this.scale)&&(!e||i.dist<e.dist)&&(e=i)}return e}place(t){if(this.tool==="poly"){let e=this.snap(t);if(!this.draft)this.draft={type:"poly",points:[e]};else{let[n,i]=this.draft.points[0];if(this.draft.points.length>2&&Math.hypot(e[0]-n,e[1]-i)<Math.max(.15,12/this.scale)){let r=this.draft.points;this.draft=null,this.addRoom(r)}else this.draft.points.push(e)}this.draw()}else if(["window","door","garage"].includes(this.tool)){let e=this.nearestWall(t);if(!e)return;this.snapshot();let n={id:Bn(),type:this.tool,x:e.x,y:e.y,width:{door:.9,window:1.2,garage:2.5}[this.tool],entity:"",cover:""};n.type!=="garage"&&(n.flip=Fu(n,this.floor)),this.floor.openings.push(n),this.sel={type:"openings",id:n.id},this.tool="select",this.refresh()}else if(this.tool==="furniture"&&this.furnPick){this.snapshot();let[,e,n]=me[this.furnPick],i={id:Bn(),type:this.furnPick,x:+t[0].toFixed(2),y:+t[1].toFixed(2),w:e,d:n,rot:0,entity:""};this.floor.furniture.push(i),this.sel={type:"furniture",id:i.id},this.settle(i,"new"),this.guides=[],this.furnPick=null,this.tool="select",this.refresh()}else if(this.tool==="device"&&this.pick){this.snapshot();let e={id:Bn(),entity:this.pick,x:+t[0].toFixed(2),y:+t[1].toFixed(2),h:$a(this.pick)};this.floor.devices.push(e),this.sel={type:"devices",id:e.id},this.settle(e,"new"),this.guides=[],this.tool="select",this.pick=null,this.refresh()}}remove(){this.sel&&(this.snapshot(),this.floor[this.sel.type]=this.floor[this.sel.type].filter(t=>t.id!==this.sel.id),this.sel=null,this.refresh())}roomEntities(t){return Mr(this.floor,t,this.hass)}setEntity(t,e,n){Za(t,e.id,n,e.standard)}toggleEntity(t){let e=this.selected,n=this.roomEntities(e).find(i=>i.id===t);n&&(this.snapshot(),this.setEntity(e,n,!n.on),this.renderEntities())}toggleAll(t){let e=this.selected;this.snapshot();for(let n of this.filteredEntities(e))this.setEntity(e,n,t);this.renderEntities()}filteredEntities(t){let e=(this.entFilter||"").toLowerCase();return this.roomEntities(t).filter(n=>`${this.name(n.id)} ${n.id}`.toLowerCase().includes(e))}renderEntities(){let t=this.el.querySelector(".entlist"),e=this.selected;if(!t)return;let n=this.roomEntities(e),i=this.filteredEntities(e),r=t.scrollTop;this.el.querySelector(".entcount").textContent=`${n.filter(l=>l.on).length} von ${n.length} sichtbar`;let a=[["Licht",["light"]],["Schalter und Ger\xE4te",["switch","input_boolean","fan","humidifier","vacuum","lawn_mower","siren","valve","button"]],["T\xFCrschloss",["lock"]],["Klima",["climate","water_heater"]],["Medien",["media_player","remote"]],["Rolll\xE4den",["cover"]],["Sensoren",["sensor","binary_sensor","camera"]]],o=a.flatMap(l=>l[1]);a.push(["Weitere",[...new Set(i.map(l=>Nt(l.id)))].filter(l=>!o.includes(l))]),t.innerHTML=a.map(([l,c])=>{let u=i.filter(m=>c.includes(Nt(m.id))).sort((m,g)=>this.name(m.id).localeCompare(this.name(g.id)));return u.length?`<h5>${l}</h5>${u.map(m=>{let g=this.hass.states[m.id],p=nt(this.name(m.id));return`<div class="srow ${m.on?"":"dim"}" title="${nt(m.id)}"><ha-icon icon="${nt(di(m.id,g))}"></ha-icon><span>${p}<small>${nt(g.state)} ${nt(g.attributes.unit_of_measurement||"")}${m.above&&!m.on?" \xB7 steht schon oben":""}</small></span><button class="sw ${m.on?"on":""}" role="switch" aria-checked="${m.on}" aria-label="${p}" data-ent="${nt(m.id)}"><i></i></button></div>`}).join("")}`:""}).join("")||"<p>Nichts gefunden.</p>",t.scrollTop=r}measureSelect(t,e){let n=e==="temp"?"\xB0":" %",i=t[e]||"",r=u=>{let m=xr(u,this.hass,e);return m==null?"kein Wert":`${m.toLocaleString("de-DE",{maximumFractionDigits:1})}${n}`},a=_r(this.floor,t,this.hass,e,!0),o=Object.keys(this.hass.states).filter(u=>Bc(u,this.hass,e));i&&i!=="none"&&!o.includes(i)&&o.unshift(i);let l=new Set(Es(t,this.hass));o.sort((u,m)=>l.has(m)-l.has(u)||this.name(u).localeCompare(this.name(m)));let c=(u,m)=>`<option value="${nt(u)}" ${u===i?"selected":""}>${nt(m)}</option>`;return`<select data-k="${e}">${c("",`Automatisch (${a?`${this.name(a)}, ${r(a)}`:"nichts gefunden"})`)}${c("none","Nicht anzeigen")}${o.map(u=>c(u,`${this.name(u)} \u2013 ${r(u)}`)).join("")}</select>`}autoPlace(){let t=this.selected;if(!t?.area)return alert("Bitte zuerst einen Home-Assistant-Bereich f\xFCr den Raum w\xE4hlen.");let{entities:e={},devices:n={},states:i}=this.hass,r=new Set(this.plan.floors.flatMap(u=>u.devices.map(m=>m.entity))),a=Object.values(e).filter(u=>(u.area_id||n[u.device_id]?.area_id)===t.area&&!u.hidden&&!u.entity_category&&i[u.entity_id]&&!r.has(u.entity_id)&&t.ents?.[u.entity_id]!==!1&&["light","climate","media_player","fan","switch","lock","vacuum"].includes(Nt(u.entity_id)));if(!a.length)return alert("Keine neuen Ger\xE4te in diesem Bereich gefunden.");this.snapshot();let[o,l]=br(t.points),c=a.length;a.forEach((u,m)=>{let g=m/c*Math.PI*2,p=c>1?.8:0,f=o+Math.cos(g)*p,_=l+Math.sin(g)*p;ws([f,_],t.points)||(f=o,_=l),this.floor.devices.push({id:Bn(),entity:u.entity_id,x:+f.toFixed(2),y:+_.toFixed(2),h:$a(u.entity_id)})}),this.refresh()}name(t){return this.hass.states[t]?.attributes.friendly_name||t}contactOptions(t,e){let n=e.type==="window"?["window","opening","door"]:e.type==="garage"?["garage_door","garage","opening","door"]:["door","opening","window","garage_door"],i=c=>{let u=n.indexOf(this.hass.states[c]?.attributes.device_class);return u<0?99:u},r=Object.keys(this.hass.states).filter(t).sort((c,u)=>i(c)-i(u)||this.name(c).localeCompare(this.name(u))),a=c=>`<option value="${nt(c)}" ${c===e.entity?"selected":""}>${nt(this.name(c))} (${nt(c)})</option>`,o=r.filter(c=>i(c)<99),l=r.filter(c=>i(c)===99);return`<option value="">\u2013 keiner \u2013</option>${e.entity&&!r.includes(e.entity)?a(e.entity):""}${o.length?`<optgroup label="T\xFCr- und Fensterkontakte">${o.map(a).join("")}</optgroup>`:""}${l.length?`<optgroup label="Andere Sensoren">${l.map(a).join("")}</optgroup>`:""}`}grouped(t,e,n){let i=l=>Object.keys(this.hass.states).filter(c=>l.includes(Nt(c))).sort((c,u)=>l.indexOf(Nt(c))-l.indexOf(Nt(u))||this.name(c).localeCompare(this.name(u))),r=l=>`<option value="${nt(l)}" ${l===n?"selected":""}>${nt(this.name(l))} (${nt(l)})</option>`,a=i(t),o=i(e);return`<option value="">\u2013 keiner \u2013</option>${n&&!a.includes(n)&&!o.includes(n)?r(n):""}${a.length?`<optgroup label="Passend">${a.map(r).join("")}</optgroup>`:""}${o.length?`<optgroup label="Andere">${o.map(r).join("")}</optgroup>`:""}`}options(t,e){let n=Object.keys(this.hass.states).filter(t).sort((i,r)=>this.name(i).localeCompare(this.name(r)));return e&&!n.includes(e)&&n.unshift(e),'<option value="">\u2013 keiner \u2013</option>'+n.map(i=>`<option value="${nt(i)}" ${i===e?"selected":""}>${nt(this.name(i))} (${nt(i)})</option>`).join("")}refresh(){this.el.querySelector(".floors").innerHTML=this.plan.floors.map((t,e)=>`<button data-floor="${e}" class="${e===this.fi?"active":""}">${nt(t.name)}</button>`).join(""),this.el.querySelectorAll("[data-tool]").forEach(t=>t.classList.toggle("active",t.dataset.tool===this.tool)),this.el.querySelector(".hint").textContent=Ib[this.tool],this.el.querySelector('[data-a="snap"]').classList.toggle("active",this.snapOn),this.el.querySelector(".rot3d").hidden=!this.canRotate,this.renderProps(),this.draw(),this.el.getRootNode().activeElement||this.el.focus({preventScroll:!0})}renderProps(){let t=this.el.querySelector(".props"),e=this.selected,n=(a,o)=>`<label><span>${a}</span>${o}</label>`,i=(a,o,l=.1)=>`<input type="number" step="${l}" data-k="${a}" value="${+(+o).toFixed(2)}">`;if(this.tool==="device")return t.innerHTML=`<input type="search" class="search" placeholder="Ger\xE4t suchen\u2026" value="${nt(this.filter)}"><div class="list"></div>`,t.querySelector(".search").addEventListener("input",a=>{this.filter=a.target.value,this.renderList()}),this.renderList();if(this.tool==="furniture"){t.innerHTML=`<input type="search" class="search" placeholder="Suchen, z. B. Konsole\u2026" value="${nt(this.furnFilter||"")}"><div class="furnlist"></div>`;let a=()=>{let o=(this.furnFilter||"").toLowerCase();t.querySelector(".furnlist").innerHTML=Object.entries(bc).map(([l,c])=>{let u=c.filter(m=>`${me[m][0]} ${l}`.toLowerCase().includes(o));return u.length?`<div class="list grid"><h4>${l}</h4>${u.map(m=>`<button data-furn="${m}" class="${m===this.furnPick?"active":""}"><img data-thumb="${m}" alt="">${me[m][0]}</button>`).join("")}</div>`:""}).join("")||"<p>Nichts gefunden.</p>",this.loadThumbs()};t.querySelector(".search").addEventListener("input",o=>{this.furnFilter=o.target.value,a()}),a();return}if(e)if(this.sel.type==="rooms"){let a=e.points.map(u=>u[0]),o=e.points.map(u=>u[1]),l=e.points.length===4&&new Set(a).size===2&&new Set(o).size===2,c=Object.values(this.hass.areas||{});t.innerHTML=n("Name",`<input data-k="name" value="${nt(e.name)}">`)+n("Art",`<select data-k="kind">${Object.entries(pd).map(([u,m])=>`<option value="${u}" ${u===an(e)?"selected":""}>${m}</option>`).join("")}</select>`)+n("Boden",`<select data-k="floor"><option value="auto">Automatisch</option>${(Ae(e)&&an(e)==="room"?["Innen","Au\xDFen"]:["Au\xDFen","Innen"]).map(u=>[u,wc[u]]).map(([u,m])=>`<optgroup label="${u}">${Object.entries(m).map(([g,p])=>`<option value="${g}" ${g===(e.floor||"auto")?"selected":""}>${p}</option>`).join("")}</optgroup>`).join("")}</select>`)+Fa("Bodenfarbe","floorColor",e.floorColor,Cb,"#c08a55")+(Ae(e)?Fa("Wandfarbe","wall",e.wall,b0,"#f3eee4"):"")+'<button data-a="styleall">Boden und W\xE4nde f\xFCr alle Zimmer</button>'+(l?n("Breite (m)",i("w",Math.max(...a)-Math.min(...a)))+n("Tiefe (m)",i("d",Math.max(...o)-Math.min(...o))):"<p>Ecken direkt im Plan ziehen.</p>")+n("Temperatursensor",this.measureSelect(e,"temp"))+n("Luftfeuchtigkeitssensor",this.measureSelect(e,"hum"))+(c.length?n("HA-Bereich",`<select data-k="area"><option value="">\u2013 keiner \u2013</option>${c.map(u=>`<option value="${nt(u.area_id)}" ${u.area_id===e.area?"selected":""}>${nt(u.name)}</option>`).join("")}</select>`)+'<button data-a="auto">Ger\xE4te des Bereichs einf\xFCgen</button>':"")+(this.roomEntities(e).length?`<div class="ents"><h4>Entit\xE4ten auf der Raumseite</h4><small class="entcount"></small><input type="search" class="entsearch" placeholder="Suchen\u2026" value="${nt(this.entFilter||"")}"><div class="row"><button data-entall="on">Alle an</button><button data-entall="off">Alle aus</button></div><div class="entlist"></div></div>`:"")+'<button data-a="delete" class="danger">Raum l\xF6schen</button>'}else if(this.sel.type==="furniture"){let[a,,,,o]=me[e.type],l=Pu(e.type)||["light","switch"],c=["light","switch","input_boolean","media_player","fan","climate","cover","sensor","binary_sensor","vacuum","lawn_mower","humidifier","camera","water_heater","remote","valve","button","device_tracker"].filter(m=>!l.includes(m)),u=Pa({...e,z:void 0},this.floor);t.innerHTML=`<h4>${a}</h4>`+this.previewHtml()+this.lookField(e,e.type)+(o?n(e.type==="xmastree"?"Lichterkette (Steckdose oder Licht)":"Verkn\xFCpftes Ger\xE4t",`<select data-k="entity">${this.grouped(l,c,e.entity)}</select>`):"")+'<div class="row"><button data-a="rotl">\u21BA 45\xB0</button><button data-a="rotr">\u21BB 45\xB0</button></div>'+n("Drehung (Grad)",i("rot",e.rot||0,5))+n("Breite (m)",i("w",e.w))+n("Tiefe (m)",i("d",e.d))+n("H\xF6he \xFCber dem Boden (m)",`<input type="number" step="0.05" min="0" data-k="z" value="${e.z??""}" placeholder="automatisch: ${u}">`)+'<button data-a="copy">Duplizieren</button><button data-a="delete" class="danger">L\xF6schen</button>'}else if(this.sel.type==="openings"){let a=c=>["binary_sensor","sensor","input_boolean","cover"].includes(Nt(c)),o=jn(e,this.floor),l=hi(e,this.floor);t.innerHTML=`<h4>${l?.name||"Garagentor"}</h4>`+(l?this.previewHtml()+this.directionHtml(e)+`<span class="flabel">${e.type==="door"?"T\xFCrart":"Fensterart"}</span><div class="list grid styles">${Object.entries(ji[e.type]).map(([c,u])=>`<button data-style="${c}" class="${c===o?"active":""}"><img data-thumb="${e.type}/${c}" alt="">${u.name}</button>`).join("")}</div>`:"")+(l?.glazed||l?.fixed?"":Fa(e.type==="garage"?"Torfarbe":"T\xFCrfarbe","color",e.color,M0,l?.color||"#9ca3af"))+Fa(l?.glazed?"Rahmenfarbe":"Zargenfarbe","frame",e.frame,M0,l?.frame||"#cbbba5")+(l?'<button data-a="openall">Farben f\xFCr alle dieser Art</button>':"")+(o==="passage"?"":n("Kontaktsensor",`<select data-k="entity">${this.contactOptions(a,e)}</select>`))+n(e.type==="garage"?"Torantrieb":"Rollladen",`<select data-k="cover">${this.options(c=>Nt(c)==="cover",e.cover)}</select>`)+(e.type==="door"&&o!=="passage"?n("Smartlock / T\xFCrschloss",`<select data-k="lock">${this.options(c=>dr(c,this.hass,this.plan),e.lock)}</select>`):"")+n("Breite (m)",i("width",e.width))+'<button data-a="delete" class="danger">L\xF6schen</button>'}else t.innerHTML=`<h4>${nt(this.name(e.entity))}</h4>`+(Ri(e.entity,this.hass.states[e.entity])?this.previewHtml():"")+this.lookField(e,"")+n("Entit\xE4t",`<select data-k="entity">${this.options(a=>yr.includes(Nt(a)),e.entity)}</select>`)+'<div class="row"><button data-a="rotl">\u21BA 45\xB0</button><button data-a="rotr">\u21BB 45\xB0</button></div>'+n("Drehung (Grad)",i("rot",e.rot||0,5))+n("H\xF6he (m)",i("h",e.h))+(["switch","input_boolean"].includes(Nt(e.entity))?`<label class="check"><input type="checkbox" data-k="lamp" ${e.lamp?"checked":""}> Ist eine Lampe (beleuchtet den Raum)</label>`:"")+'<button data-a="delete" class="danger">Ger\xE4t entfernen</button>';else{let a=this.stuck().length;t.innerHTML=(a?`<div class="stuck"><b>${a} ${a===1?"Gegenstand steckt":"Gegenst\xE4nde stecken"} in einer Wand</b><button data-a="freeall" class="primary">Alle herausr\xFCcken</button></div>`:"")+n("Name der Etage",`<input data-k="floorname" value="${nt(this.floor.name)}">`)+(this.plan.floors.length>1?'<p class="hint">Reihenfolge oben = von unten nach oben.</p><div class="row"><button data-a="floordown">Etage tiefer</button><button data-a="floorup">Etage h\xF6her</button></div>':"")+(this.fi>0&&!this.floor.rooms.length?'<button data-a="copyfloor">W\xE4nde der Etage darunter \xFCbernehmen</button>':"")+Fa("Au\xDFenw\xE4nde","facade",this.floor.facade,b0,"#dcd3c4")+(this.floor.bg?n("Breite der Vorlage (m)",i("bgw",this.floor.bg.w))+'<button data-a="delbg">Vorlage entfernen</button>':"")+(this.plan.floors.length>1?'<button data-a="delfloor" class="danger">Etage l\xF6schen</button>':"")}let r=t.querySelector(".entsearch");r&&(r.addEventListener("input",()=>{this.entFilter=r.value,this.renderEntities()}),this.renderEntities()),this.drawPreview(),t.querySelectorAll('select[data-k="entity"],select[data-k="cover"],select[data-k="lock"],select[data-k="look"],select[data-k="temp"],select[data-k="hum"],select[data-k="area"]').forEach(Ka),t.querySelector("img[data-thumb]")&&this.loadThumbs(),t.querySelectorAll("[data-k]").forEach(a=>a.addEventListener("change",()=>this.setProp(a.dataset.k,a.type==="checkbox"?a.checked:a.value)))}setProp(t,e){let n=this.selected,i=parseFloat(String(e).replace(",","."));if(this.snapshot(),t==="look")return this.history.pop(),this.setLook(e);if(t==="z")i>=0?n.z=i:delete n.z;else if(t==="style"){let r=hi(n,this.floor);n.style=e,(Math.abs(n.width-r.width)<.01||Math.abs(n.width-.9)<.01)&&(n.width=ji[n.type][e].width)}else if(t==="facade")this.floor.facade=e;else if(t==="floorname")this.floor.name=e||"Etage";else if(t==="bgw")i>0&&(this.floor.bg.h*=i/this.floor.bg.w,this.floor.bg.w=i);else if(t==="rot")Number.isNaN(i)||(n.rot=(i%360+360)%360);else if((t==="w"||t==="d")&&this.sel.type==="furniture")i>.1&&(n[t]=i);else if(t==="w"||t==="d"){let r=t==="w"?0:1,a=Math.min(...n.points.map(o=>o[r]));i>=.5&&(n.points=n.points.map(o=>{let l=[...o];return l[r]>a&&(l[r]=+(a+i).toFixed(2)),l}))}else t==="width"||t==="h"?i>0&&(n[t]=i):n[t]=e;["rot","w","d"].includes(t)&&(this.settle(n,"none"),this.guides=[]),this.refresh()}renderList(){let t=this.el.querySelector(".list");if(!t)return;let e=this.filter.toLowerCase(),n=new Set(this.plan.floors.flatMap(r=>r.devices.map(a=>a.entity))),i=Object.keys(this.hass.states).filter(r=>yr.includes(Nt(r))&&!n.has(r)&&(this.name(r)+" "+r).toLowerCase().includes(e));i.sort((r,a)=>yr.indexOf(Nt(r))-yr.indexOf(Nt(a))||this.name(r).localeCompare(this.name(a))),t.innerHTML=i.slice(0,150).map(r=>`<button data-pick="${nt(r)}" class="${r===this.pick?"active":""}"><b>${nt(this.name(r))}</b><small>${nt(r)}</small></button>`).join("")+(i.length>150?`<p>${i.length-150} weitere \u2013 bitte suchen.</p>`:"")}drawOpeningPlan(t,e){let n=this.sel?.id===e.id,i=hi(e,this.floor),r=e.width*this.scale,a=e.flip?-1:1,o=n?"#03a9f4":e.type==="window"?"#3b8fd0":e.type==="garage"?"#6b7280":"#8a5f3f";t.save(),t.translate(...this.screen([e.x,e.y])),t.rotate(this.nearestWall([e.x,e.y])?.angle||0),t.fillStyle=i?.fixed&&e.type==="door"?"#f6f4f0":n?"#03a9f4":e.type==="window"?"#7cc4ff":e.color||i?.color||(i?"#a9d4ee":"#6b7280"),t.fillRect(-r/2,-5,r,10),t.strokeStyle=o,t.lineWidth=1,t.strokeRect(-r/2,-5,r,10),t.lineWidth=n?3:2;let l=(c,u,m)=>{let g=m>0?0:Math.PI,p=a*Math.PI/2,f=a*m<0;t.beginPath(),t.moveTo(c,0),t.arc(c,0,u,g,p,f),t.closePath(),t.globalAlpha=n?.22:.1,t.fillStyle=o,t.fill(),t.globalAlpha=1,t.save(),t.lineWidth=1,t.setLineDash([4,3]),t.beginPath(),t.arc(c,0,u,g,p,f),t.stroke(),t.restore(),t.beginPath(),t.moveTo(c,0),t.lineTo(c,a*u),t.stroke(),t.beginPath(),t.arc(c,0,3.5,0,7),t.fillStyle=o,t.fill()};if(i&&!i.fixed){let c=e.mirror?-1:1;if(i.slide){let u=a*11,m=r*(i.part||1),g=e.mirror?r/2-m:-r/2,p=g+m/2-c*m*.35;t.beginPath(),t.moveTo(g,u),t.lineTo(g+m,u),t.stroke(),t.beginPath(),t.moveTo(g+m/2+c*m*.3,u+a*9),t.lineTo(p,u+a*9),t.lineTo(p+c*6,u+a*5),t.moveTo(p,u+a*9),t.lineTo(p+c*6,u+a*13),t.lineWidth=1.5,t.stroke()}else i.leaves===2?(l(-r/2,r/2,1),l(r/2,r/2,-1)):l(e.mirror?r/2:-r/2,r*(i.part||1),c)}t.restore()}draw(){this.sync3d();let t=this.canvas,e=t.parentElement,n=window.devicePixelRatio||1,i=e.clientWidth,r=e.clientHeight;(t.width!==Math.round(i*n)||t.height!==Math.round(r*n))&&(t.width=Math.round(i*n),t.height=Math.round(r*n));let a=t.getContext("2d"),o=this.floor;a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,i,r);let c=getComputedStyle(this.el).getPropertyValue("--primary-text-color").trim()||"#1f2933";o.bg&&(this.bgSrc!==o.bg.src&&(this.bgSrc=o.bg.src,this.bgImg=new Image,this.bgImg.onload=()=>this.draw(),this.bgImg.src=o.bg.src),this.bgImg.complete&&(a.globalAlpha=.5,a.drawImage(this.bgImg,...this.screen([0,0]),o.bg.w*this.scale,o.bg.h*this.scale),a.globalAlpha=1)),a.strokeStyle="rgba(128,128,128,.18)",a.lineWidth=1;let u=this.scale/2;for(let f=(this.off[0]%u+u)%u;f<i;f+=u)a.beginPath(),a.moveTo(f,0),a.lineTo(f,r),a.stroke();for(let f=(this.off[1]%u+u)%u;f<r;f+=u)a.beginPath(),a.moveTo(0,f),a.lineTo(i,f),a.stroke();let m=(f,_)=>{a.beginPath(),f.forEach((h,d)=>a[d?"lineTo":"moveTo"](...this.screen(h))),_&&a.closePath()};if(a.textAlign="center",a.textBaseline="middle",this.fi>0){a.strokeStyle="rgba(128,128,128,.55)",a.setLineDash([5,5]);for(let f of this.plan.floors[this.fi-1].rooms)m(f.points,!0),a.stroke();a.setLineDash([])}for(let f of[...o.rooms].sort((_,h)=>Ae(_)-Ae(h)||gr(h.points)-gr(_.points))){let _=this.sel?.id===f.id;m(f.points,!0),a.fillStyle=_?"rgba(3,169,244,.25)":{garden:"rgba(76,160,60,.28)",driveway:"rgba(120,113,105,.35)",terrace:"rgba(184,138,94,.35)",carport:"rgba(100,116,139,.3)",garage:"rgba(100,116,139,.22)"}[an(f)]||"rgba(128,140,160,.15)",a.fill();let h=Ia(f),d=a.createPattern(Tc(h,f.floorColor),"repeat"),v=Ec[h]*this.scale/512;d.setTransform(new DOMMatrix([v,0,0,v,this.off[0],this.off[1]])),a.globalAlpha=.45,a.fillStyle=d,a.fill(),a.globalAlpha=1,a.strokeStyle=_?"#03a9f4":c,a.lineWidth=Ae(f)?Math.max(3,.14*this.scale):1.5,a.stroke(),a.fillStyle=c,a.font="600 13px sans-serif";let[M,w]=this.screen(br(f.points));if(a.fillText(f.name,M,w-24),_)for(let T of f.points)a.beginPath(),a.arc(...this.screen(T),6,0,7),a.fillStyle="#03a9f4",a.fill()}for(let f of[...o.furniture].sort((_,h)=>(h.type==="rug")-(_.type==="rug")||Ca(_.type)-Ca(h.type))){let _=this.sel?.id===f.id,h=f.w*this.scale,d=f.d*this.scale;a.save(),a.translate(...this.screen([f.x,f.y])),a.rotate((f.rot||0)*Math.PI/180),a.fillStyle=_?"rgba(3,169,244,.45)":f.type==="xmastree"?"rgba(34,120,60,.65)":"rgba(176,132,88,.35)",a.strokeStyle=_?"#03a9f4":"#8a6a48",a.lineWidth=1.5,a.beginPath(),f.type==="xmastree"||f.type==="plant"?a.ellipse(0,0,h/2,d/2,0,0,7):a.rect(-h/2,-d/2,h,d),a.fill(),a.stroke(),a.fillStyle="#8a6a48",a.fillRect(-h/4,-d/2,h/2,3),a.restore(),a.fillStyle=c,a.font="10px sans-serif";let v=me[f.type]?.[0]||f.type,M=Math.abs(Math.sin((f.rot||0)*Math.PI/180))>.7;(_||a.measureText(v).width<(M?d:h)+14)&&a.fillText(v,...this.screen([f.x,f.y]))}for(let f of o.openings)this.drawOpeningPlan(a,f);for(let f of o.devices){let _=this.screen([f.x,f.y]);a.beginPath(),a.arc(..._,11,0,7);let h=(f.rot||0)*Math.PI/180,d=this.sel?.id===f.id?"#03a9f4":"#64748b";a.fillStyle=this.sel?.id===f.id?"#03a9f4":{light:"#f5a623",media_player:"#8b5cf6",climate:"#ef6c00"}[Nt(f.entity)]||"#64748b",a.fill(),(f.rot||this.sel?.id===f.id)&&(a.save(),a.translate(..._),a.rotate(h),a.fillStyle=d,a.beginPath(),a.moveTo(-5,11),a.lineTo(5,11),a.lineTo(0,18),a.fill(),a.restore()),a.fillStyle="#fff",a.font="bold 12px sans-serif",a.fillText({light:"L",media_player:"\u266A",climate:"T",switch:"S",fan:"V",cover:"R"}[Nt(f.entity)]||"\u2022",..._),a.fillStyle=c,a.font="11px sans-serif",(this.sel?.id===f.id||this.scale>55)&&a.fillText(this.name(f.entity),_[0],_[1]+20)}for(let f of this.guides||[])a.strokeStyle="#03a9f4",a.lineWidth=4,a.beginPath(),a.moveTo(...this.screen(f.a)),a.lineTo(...this.screen(f.b)),a.stroke();for(let f of this.openingButtons())a.beginPath(),a.arc(f.x,f.y,13,0,7),a.fillStyle="#03a9f4",a.fill(),a.strokeStyle="#fff",a.lineWidth=3,a.stroke(),a.fillStyle="#fff",a.font="bold 16px sans-serif",a.fillText(f.label,f.x,f.y+1);let g=this.rotHandle();if(g&&(a.strokeStyle="#03a9f4",a.lineWidth=2,a.beginPath(),a.moveTo(g.cx,g.cy),a.lineTo(g.x,g.y),a.stroke(),a.beginPath(),a.arc(g.x,g.y,13,0,7),a.fillStyle="#03a9f4",a.fill(),a.strokeStyle="#fff",a.lineWidth=3,a.stroke(),a.lineWidth=2,a.beginPath(),a.arc(g.x,g.y,5.5,-.4,4.4),a.stroke(),a.fillStyle="#fff",a.beginPath(),a.moveTo(g.x+1.5,g.y-3),a.lineTo(g.x+9,g.y-2),a.lineTo(g.x+5,g.y-9),a.fill(),this.drag?.kind==="rotate")){let f=`${this.selected.rot||0}\xB0`;a.font="bold 13px sans-serif";let _=a.measureText(f).width+14;a.fillStyle="#16181d",a.fillRect(g.x-_/2,g.y-42,_,22),a.fillStyle="#fff",a.fillText(f,g.x,g.y-31)}let p=this.draft;if(p)if(a.strokeStyle="#03a9f4",a.lineWidth=2,a.fillStyle=c,a.font="12px sans-serif",p.type==="rect")m([p.a,[p.b[0],p.a[1]],p.b,[p.a[0],p.b[1]]],!0),a.stroke(),a.fillText(`${Math.abs(p.b[0]-p.a[0]).toFixed(1)} \xD7 ${Math.abs(p.b[1]-p.a[1]).toFixed(1)} m`,...this.screen([(p.a[0]+p.b[0])/2,(p.a[1]+p.b[1])/2]));else{m(p.cursor?[...p.points,p.cursor]:p.points,!1),a.stroke();for(let f of p.points)a.beginPath(),a.arc(...this.screen(f),5,0,7),a.fill()}a.fillStyle=c,a.font="11px sans-serif",a.fillRect(12,r-14,this.scale,2),a.fillText("1 m",12+this.scale/2,r-24)}};var S0={Licht:[["lightbulb","lampe birne licht"],["lightbulb-outline","lampe birne licht"],["ceiling-light","deckenlampe"],["ceiling-light-multiple","deckenlampen spots"],["floor-lamp","stehlampe"],["desk-lamp","schreibtischlampe"],["lamp","tischlampe"],["wall-sconce","wandlampe"],["chandelier","kronleuchter"],["spotlight-beam","spot strahler"],["led-strip-variant","led streifen band"],["string-lights","lichterkette"],["outdoor-lamp","au\xDFenlampe garten"],["track-light","schienenlampe strahler"],["candle","kerze"],["pine-tree","weihnachtsbaum tanne"]],"Schalter und Strom":[["power-socket-de","steckdose"],["power-plug","stecker"],["power","an aus"],["toggle-switch","schalter"],["light-switch","lichtschalter"],["gesture-tap-button","taste knopf"],["flash","strom blitz leistung"],["lightning-bolt","strom energie"],["meter-electric","stromz\xE4hler"],["solar-power","solar photovoltaik"],["home-battery","stromspeicher akku"],["ev-station","wallbox laden auto"],["battery","batterie akku"],["battery-charging","laden akku"]],Klima:[["thermometer","temperatur"],["thermometer-water","wassertemperatur"],["home-thermometer","innentemperatur"],["sun-thermometer","au\xDFentemperatur"],["thermostat","thermostat heizung"],["radiator","heizk\xF6rper heizung"],["heating-coil","fu\xDFbodenheizung"],["fire","feuer heizen"],["fireplace","kamin ofen"],["snowflake","k\xFChlen kalt"],["air-conditioner","klimaanlage"],["heat-pump-outline","w\xE4rmepumpe"],["water-boiler","warmwasser boiler"],["fan","ventilator l\xFCfter"],["ceiling-fan","deckenventilator"],["air-purifier","luftreiniger"],["air-humidifier","luftbefeuchter"],["water-percent","luftfeuchtigkeit feuchte"],["molecule-co2","co2 luftqualit\xE4t"],["air-filter","luftqualit\xE4t filter"]],Medien:[["television","fernseher tv"],["speaker","lautsprecher box"],["speaker-wireless","smart speaker"],["soundbar","soundbar"],["music-note","musik"],["radio","radio"],["headphones","kopfh\xF6rer"],["controller","konsole spiel gamepad"],["nintendo-switch","handheld konsole"],["desktop-tower","computer pc"],["monitor","bildschirm computer"],["laptop","laptop notebook"],["projector","beamer"],["remote","fernbedienung"],["cast","streaming"],["tablet-dashboard","tablet"]],Haushalt:[["robot-vacuum","saugroboter staubsauger"],["vacuum","staubsauger"],["robot-mower","m\xE4hroboter rasenm\xE4her"],["washing-machine","waschmaschine"],["tumble-dryer","trockner"],["dishwasher","geschirrsp\xFCler sp\xFClmaschine"],["fridge","k\xFChlschrank"],["stove","herd"],["toaster-oven","backofen"],["microwave","mikrowelle"],["coffee-maker","kaffeemaschine"],["coffee","kaffee"],["kettle","wasserkocher"],["trash-can","m\xFCll abfall"],["iron","b\xFCgeleisen"],["printer","drucker"],["printer-3d","3d drucker"],["bed","bett"],["sofa","sofa couch"],["shower-head","dusche"],["bathtub","badewanne"],["toilet","toilette wc"]],"T\xFCren und Sicherheit":[["door","t\xFCr"],["door-closed","t\xFCr zu"],["door-open","t\xFCr offen"],["door-sliding","schiebet\xFCr terrassent\xFCr"],["window-closed-variant","fenster"],["window-open-variant","fenster offen"],["window-shutter","rollladen"],["blinds","jalousie"],["curtains","vorhang gardine"],["garage","garage"],["gate","tor hoftor"],["lock","schloss"],["key-variant","schl\xFCssel"],["shield-home","alarm sicherheit"],["cctv","kamera \xFCberwachung"],["doorbell-video","t\xFCrklingel"],["bell","klingel glocke"],["alarm-light","sirene alarm"]],Sensoren:[["motion-sensor","bewegung"],["account-check","anwesenheit person"],["walk","gehen bewegung"],["brightness-5","helligkeit"],["smoke-detector","rauchmelder"],["water-alert","wassermelder leck"],["water","wasser tropfen"],["gauge","messwert druck"],["weather-rainy","regen"],["weather-windy","wind"],["weather-sunny","sonne"],["clock-outline","zeit uhr"],["wifi","wlan netzwerk"],["router-wireless","router"],["server","server nas"],["eye","sensor auge"],["vibrate","vibration"],["scale-bathroom","waage gewicht"]],"Drau\xDFen und mehr":[["car","auto"],["bike","fahrrad"],["tree","baum garten"],["flower","blume pflanze"],["sprout","pflanze erde"],["sprinkler","bew\xE4sserung rasensprenger"],["pool","pool"],["hot-tub","whirlpool"],["grill","grill"],["umbrella-beach","sonnenschirm markise"],["mailbox","briefkasten post"],["home","haus"],["paw","haustier tier futter"],["fishbowl","aquarium fisch"],["baby-face-outline","baby kind"],["heart","herz"],["star","stern"],["robot","roboter automatik"]]};var Zu=[["title","Begr\xFC\xDFung",".greet-title"],["date","Datum und Licht-Status",".greet-sub"],["presence","Anwesenheit",".presence"],["event","Termin-Karte",".tile-event"],["safe","Fenster-Karte",".tile-safe"],["clock","Uhrzeit",".time"],["weather","Wetter",".weather"],["forecast","Wettervorhersage",null],["pills","Raum-Schilder",null],["locks","T\xFCrschloss-Symbole im Haus",null],["quick","Kacheln unten",".quick"]],Ku=[["media","Musik"],["light","Licht"],["security","Sicherheit"],["cover","Rolll\xE4den"],["calendar","Termine"],["climate","Klima"]],Lb=["white-balance-sunny","weather-night","logout","home-import-outline","movie-open-outline","palette-outline","power","lightbulb-group","music-note","sofa-outline","bed-outline","silverware-fork-knife","coffee-outline","party-popper","briefcase-outline","fire","snowflake","car","pine-tree","gamepad-variant-outline","book-open-variant","shower","dog","bell-outline"],w0=["light","switch","input_boolean","fan","climate","cover"],Db={light:["brightness","color_mode","color_temp_kelvin","hs_color","rgb_color","rgbw_color","rgbww_color","xy_color","effect"],fan:["percentage","preset_mode","oscillating","direction"],climate:["temperature","target_temp_high","target_temp_low","preset_mode","fan_mode"],cover:["current_position","current_tilt_position"]},E0=(s,t)=>w0.includes(Nt(s))&&!["unavailable","unknown"].includes(t.state)&&!["garage","gate","door"].includes(t.attributes.device_class);function Nb(s,t){let e={};for(let n of s){let i=t[n];if(!(!i||!E0(n,i))){e[n]={state:i.state};for(let r of Db[Nt(n)]||[])i.attributes[r]!=null&&(e[n][r]=i.attributes[r])}}return e}var ju=(s,t)=>s.name||t[s.entity]?.attributes.friendly_name||s.entity||"Kachel",T0=(s,t,e)=>`<button class="sw ${t?"on":""}" role="switch" aria-checked="${t}" aria-label="${nt(e)}" ${s}><i></i></button>`;function A0(s,t,e,n=[]){let i=(r,a)=>`<div class="srow"><span>${nt(a)}</span>${T0(`data-hide="${nt(r)}"`,!s.hide[r],a)}</div>`;return`<button data-sub="">${Me("arrow-left")} Einstellungen</button>
    <h4>Auf dem Dashboard</h4>${Zu.map(([r,a])=>i(r,a)).join("")}
    ${t.length?`<h4>Personen</h4>${t.map(r=>i(r,e[r].attributes.friendly_name||r)).join("")}`:""}
    ${n.length?`<h4>T\xFCrschl\xF6sser in der Fenster-Karte</h4>${n.map(r=>i(r,e[r].attributes.friendly_name||r)).join("")}`:""}
    <h4>Leiste links</h4>${Ku.map(([r,a])=>i(`nav_${r}`,a)).join("")}`}function R0(s,t){return`<button data-sub="">${Me("arrow-left")} Einstellungen</button>
    <button data-tile="new" class="primary">${Me("plus")} Kachel hinzuf\xFCgen</button>
    ${s.map((e,n)=>{let i=ju(e,t),r=e.entity&&!t[e.entity];return`<div class="trow ${e.off?"dim":""}"><div class="srow"><span><b>${nt(i)}</b><small>${r?"Nicht mehr in Home Assistant vorhanden":nt(e.subtitle||"")}</small></span>${T0(`data-tile="off" data-i="${n}"`,!e.off,i)}</div>
        <div class="row"><button data-tile="up" data-i="${n}" ${n?"":"disabled"} aria-label="Nach vorne">${Me("arrow-up")}</button><button data-tile="down" data-i="${n}" ${n<s.length-1?"":"disabled"} aria-label="Nach hinten">${Me("arrow-down")}</button><button data-tile="edit" data-i="${n}">\xC4ndern</button><button data-tile="del" data-i="${n}" class="danger">L\xF6schen</button></div></div>`}).join("")||"<p>Keine Kacheln vorhanden.</p>"}
    <button data-tile="reset">Auf Standard zur\xFCcksetzen</button>`}function C0(s,t,e){let n=m=>t[m].attributes.friendly_name||m,i=(...m)=>Object.keys(t).filter(g=>m.includes(Nt(g))).sort((g,p)=>n(g).localeCompare(n(p))),r=s.snapshot?"snapshot":s.builtin?`builtin:${s.builtin}`:s.entity?`entity:${s.entity}`:"snapshot",a=(m,g)=>`<option value="${nt(m)}" ${m===r?"selected":""}>${nt(g)}</option>`,o=(m,g)=>g.length?`<optgroup label="${m}">${g.map(p=>a(`entity:${p}`,n(p))).join("")}</optgroup>`:"",l=s.entity&&!t[s.entity]?a(`entity:${s.entity}`,`${s.entity} (fehlt)`):"",c=i(...w0).filter(m=>E0(m,t[m])),u=m=>s.snapshot?m in s.snapshot:Nt(m)==="light"&&e.includes(m);return`<button data-sub="tiles">${Me("arrow-left")} Kacheln</button>
    <label><span>Name</span><input data-f="name" maxlength="40" value="${nt(s.name||(s.entity&&t[s.entity]?n(s.entity):""))}" placeholder="z. B. Gem\xFCtlich"></label>
    <label><span>Text darunter (optional)</span><input data-f="subtitle" maxlength="60" value="${nt(s.subtitle||"")}" placeholder="z. B. Licht gedimmt"></label>
    <label><span>Was soll passieren?</span><select data-f="what">${a("snapshot","Eigene Szene: Ger\xE4te wie jetzt einstellen")}${l}
      <optgroup label="Eingebaut">${a("builtin:alloff","Alles aus (Licht und Musik)")}${a("builtin:allon","Alle Lichter an")}</optgroup>
      ${o("Szenen",i("scene"))}${o("Skripte",i("script"))}${o("Automationen",i("automation"))}${o("Tasten",i("button","input_button"))}${o("Ger\xE4t umschalten",i("light","switch","input_boolean","fan"))}</select></label>
    <div class="snap" ${r==="snapshot"?"":"hidden"}>
      <p>Stelle deine Ger\xE4te so ein, wie du sie haben willst, und hake an, was dazugeh\xF6rt.</p>
      ${s.snapshot?'<label class="check"><input type="checkbox" data-f="retake"> Zustand neu aufnehmen (sonst bleibt der gespeicherte)</label>':""}
      <div class="checks">${c.map(m=>`<label class="check"><input type="checkbox" data-snap="${nt(m)}" ${u(m)?"checked":""}> ${nt(n(m))} <small>${nt({on:"an",off:"aus",open:"offen",closed:"zu",heat:"heizen"}[t[m].state]||t[m].state)}</small></label>`).join("")||"<small>Keine passenden Ger\xE4te gefunden.</small>"}</div></div>
    <span class="flabel">Symbol</span><div class="icons">${Lb.map(m=>`<button data-icon="${m}" class="${s.icon===m?"active":""}" aria-label="${m}">${Me(m)}</button>`).join("")}</div>
    <label><span>Anderes Symbol (mdi-Name, optional)</span><input data-f="icon" value="${nt(s.icon||"")}" placeholder="z. B. mdi:heart"></label>
    <p class="ferr" hidden></p><button data-tile="save" class="primary">Speichern</button>`}function P0(s,t,e){let n=a=>s.querySelector(`[data-f="${a}"]`),i={id:t.id||Bn(),name:n("name").value.trim(),subtitle:n("subtitle").value.trim(),icon:n("icon").value.trim()};t.off&&(i.off=!0);let r=n("what").value;if(!i.name)throw new Error("Bitte einen Namen eingeben.");if(r==="snapshot"){let a=[...s.querySelectorAll("[data-snap]:checked")].map(l=>l.dataset.snap),o=Nb(a,e);i.snapshot={};for(let l of a)i.snapshot[l]=!n("retake")?.checked&&t.snapshot?.[l]||o[l];for(let[l,c]of Object.entries(t.snapshot||{}))s.querySelector(`[data-snap="${CSS.escape(l)}"]`)||(i.snapshot[l]=c);for(let l of Object.keys(i.snapshot))i.snapshot[l]||delete i.snapshot[l];if(!Object.keys(i.snapshot).length)throw new Error("Bitte mindestens ein Ger\xE4t anhaken.")}else{let a=r.indexOf(":");i[r.slice(0,a)]=r.slice(a+1)}return i}var Ba=(s,t)=>t[s]?.attributes.friendly_name||s;function I0(s,t,e){let n=[...new Set(s)].filter(i=>t[i]).sort((i,r)=>Ba(i,t).localeCompare(Ba(r,t)));return`<button data-sub="">${Me("arrow-left")} Einstellungen</button>
    <p>Tippe auf eine Entit\xE4t, um ihr Symbol zu \xE4ndern.</p>
    <input type="search" data-filter="icons" placeholder="Entit\xE4t suchen\u2026" aria-label="Entit\xE4t suchen">
    <div class="iconrows" data-filterlist="icons">${n.map(i=>`<button data-iconfor="${nt(i)}" data-find="${nt(`${Ba(i,t)} ${i}`.toLowerCase())}"><ha-icon icon="${nt(di(i,t[i]))}"></ha-icon><span><b>${nt(Ba(i,t))}</b><small>${nt(i)}</small></span>${e[i]?"<em>ge\xE4ndert</em>":""}</button>`).join("")}</div><p class="nohit" hidden>Nichts gefunden.</p>
    ${Object.keys(e).length?'<button data-seticon="" data-id="*" class="danger">Alle auf Standard zur\xFCcksetzen</button>':""}`}function L0(s,t,e){let n=di(s,t[s]),i=nt(s);return`<div class="settings"><div class="iconnow"><ha-icon icon="${nt(n)}"></ha-icon><span><b>${nt(Ba(s,t))}</b><small>${nt(n)}</small></span></div>
    ${e[s]?`<button data-seticon="" data-id="${i}">Standard-Symbol wiederherstellen</button>`:""}
    <input type="search" data-filter="pick" placeholder="Symbol suchen, z. B. Lampe\u2026" aria-label="Symbol suchen">
    <div data-filterlist="pick">${Object.entries(S0).map(([r,a])=>`<div class="icongroup"><h4>${r}</h4><div class="icons">${a.map(([o,l])=>`<button data-seticon="mdi:${o}" data-id="${i}" data-find="${nt(`${o} ${l} ${r}`.toLowerCase())}" class="${n===`mdi:${o}`?"active":""}" title="${nt(l.split(" ")[0])}" aria-label="${nt(l.split(" ")[0])}">${Me(o)}</button>`).join("")}</div></div>`).join("")}</div><p class="nohit" hidden>Nichts gefunden. Versuch es mit dem mdi-Namen unten.</p>
    <label><span>Oder anderes Symbol eintragen (mdi-Name)</span><input data-iconname value="${e[s]?nt(e[s]):""}" placeholder="z. B. mdi:flower-tulip"></label>
    <p class="ferr" hidden></p><button data-iconsave="${i}" class="primary">Eingetragenes Symbol \xFCbernehmen</button></div>`}var D0=`:host{display:block;height:100%}
ha-card{display:block;overflow:hidden;height:100%}
.wrap{position:relative;display:flex;flex-direction:column;height:calc(100vh - var(--header-height,56px) - 16px);min-height:420px;color:var(--primary-text-color,#1f2933);font-family:var(--paper-font-body1_-_font-family,Roboto,system-ui,sans-serif)}
[hidden]{display:none!important}
button,input,select{font:inherit;color:inherit}
button{background:var(--secondary-background-color,#eef0f4);border:1px solid var(--divider-color,#d5dae2);border-radius:8px;padding:7px 11px;cursor:pointer;min-height:36px}
button:focus-visible{outline:2px solid var(--primary-color,#03a9f4)}
button.active,button.primary{background:var(--primary-color,#03a9f4);border-color:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}
button.danger{color:var(--error-color,#db4437)}
.bar{display:flex;flex-wrap:wrap;gap:6px;padding:8px;align-items:center}
.grow{flex:1}
.floors,.status{display:flex;gap:6px;flex-wrap:wrap}
.chip{border-radius:18px}
.chip.lightsOn{background:#ffd666;color:#3d2c00;border-color:#e0b040}
.chip.openList{background:#ff5a36;color:#fff;border-color:#ff5a36}
.chip.playing{background:#8b5cf6;color:#fff;border-color:#8b5cf6}
.stage{position:relative;flex:1;min-height:0}
.view{position:absolute;inset:0;touch-action:none}
.view canvas{display:block}
.overlay{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.overlay button{position:absolute;left:0;top:0;pointer-events:auto;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;white-space:nowrap}
.marker{display:flex;align-items:center;gap:3px;border-radius:20px;padding:5px 7px;min-height:34px;background:var(--card-background-color,#fff);box-shadow:0 2px 6px #0004;--mdc-icon-size:20px;font-size:12px}
.marker.on{background:#03a9f4;color:#fff;border-color:#fff}
.marker.light.on{background:#ffc933;color:#3d2c00}
.marker.media_player.on{background:#8b5cf6}
.marker.missing{opacity:.5;border-style:dashed}
.overlay .roomlabel{display:flex;flex-direction:column;align-items:center;background:#0f172aa6;color:#fff;border:0;border-radius:8px;padding:2px 7px;min-height:0;font-size:12px}
.overlay .alert{background:#ff3b1f;color:#fff;border:0;border-radius:6px;font-size:11px;font-weight:700;min-height:0;padding:3px 7px;z-index:2}
.panel{position:absolute;right:8px;top:8px;bottom:8px;width:min(320px,calc(100% - 16px));overflow:auto;background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#d5dae2);border-radius:12px;box-shadow:0 6px 24px #0004;padding:12px;box-sizing:border-box;z-index:5}
@media(max-width:600px){.panel{top:auto;left:8px;width:auto;max-height:65%}}
.head{display:flex;justify-content:space-between;gap:8px;align-items:center}
.head h3{margin:0;font-size:17px}
.device{border-top:1px solid var(--divider-color,#d5dae2);padding:10px 0;margin-top:8px;display:flex;flex-direction:column;gap:8px}
.device small{display:block;color:var(--secondary-text-color,#6b7280)}
.row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.row>button{flex:1}
.temp b{font-size:24px;flex:2;text-align:center}
.slider{display:flex;flex-direction:column;gap:4px;font-size:13px}
input[type=range]{width:100%;accent-color:var(--primary-color,#03a9f4)}
.kelvin input{accent-color:#ffb057}
.empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px}
.toast{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:#222;color:#fff;border-radius:8px;padding:10px 14px;z-index:9;max-width:90%}
.editor{position:absolute;inset:0;z-index:10;display:flex;flex-direction:column;background:var(--card-background-color,#fff)}
.editor .bar{padding:6px 8px}
.editor .tools{border-bottom:1px solid var(--divider-color,#d5dae2)}
.main{flex:1;display:flex;min-height:0}
.side{width:270px;flex:none;overflow:auto;padding:10px;border-right:1px solid var(--divider-color,#d5dae2)}
.hint{margin:0 0 10px;font-size:13px;color:var(--secondary-text-color,#6b7280)}
.props{display:flex;flex-direction:column;gap:10px}
.props h4{margin:0}
.props label{display:flex;flex-direction:column;gap:3px;font-size:13px}
.props label.check{flex-direction:row;gap:8px}
.props input:not([type=checkbox]),.props select{background:var(--secondary-background-color,#eef0f4);border:1px solid var(--divider-color,#d5dae2);border-radius:6px;padding:8px;width:100%;box-sizing:border-box}
.list{display:flex;flex-direction:column;gap:4px}
.list button{text-align:left}
.list small{display:block;opacity:.7;font-size:11px;overflow:hidden;text-overflow:ellipsis}
.canvaswrap{flex:1;position:relative;min-width:0;min-height:0}
.canvaswrap canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
@media(max-width:700px){.main{flex-direction:column-reverse}.side{width:auto;height:36%;border-right:0;border-top:1px solid var(--divider-color,#d5dae2)}.editor .bar{flex-wrap:nowrap;overflow-x:auto}.editor .bar button{white-space:nowrap}}
.list.grid{display:grid;grid-template-columns:1fr 1fr}.list.grid button{text-align:center;font-size:13px}
.roombar{display:flex;align-items:center;gap:10px;padding:8px;flex-wrap:wrap}
.roombar h2{margin:0;font-size:20px;flex:1}
.wrap.inroom .stage{flex:0 0 48%}
.roomlist{flex:1;min-height:0;overflow:auto;padding:4px 12px 16px;border-top:1px solid var(--divider-color,#d5dae2)}
.roomlist h3{margin:14px 0 8px;font-size:15px}
.roomlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:0 12px;align-content:start;align-items:start}
.roomlist section{display:flex;flex-direction:column;gap:8px}
.roomlist section h3{margin-bottom:0}
.roomlist .device{margin:0;border:1px solid var(--divider-color,#d5dae2);border-radius:12px;padding:12px;background:var(--card-background-color,#fff)}
.wrap:not(.inroom) .marker{padding:3px 5px;min-height:28px;--mdc-icon-size:16px;font-size:11px;opacity:.93}
.colors{display:flex;flex-direction:column;gap:4px;font-size:13px}
.colors>div{display:flex;flex-wrap:wrap;gap:5px;align-items:center}
.colors>div button{width:32px;height:32px;min-height:0;padding:0;border-radius:50%}
.colors>div button.sel{outline:3px solid var(--primary-color,#03a9f4);outline-offset:1px}
.colors>div input[type=color]{width:44px!important;height:32px;padding:2px!important}
.colors>button{align-self:flex-start;min-height:28px;padding:3px 9px}

ha-card{container-type:inline-size;border:0}
.wrap{flex-direction:row;background:#eeebe6;--primary-text-color:#16181d;--secondary-text-color:#7a7f89;--card-background-color:#fff;--secondary-background-color:#f3f1ee;--divider-color:#e4e0da;--primary-color:#3b76e8;--text-primary-color:#fff;color:var(--primary-text-color);font-family:Inter,Roboto,system-ui,sans-serif}
.wrap.dark{background:#14161a;--primary-text-color:#eef0f3;--secondary-text-color:#9aa0ab;--card-background-color:#1f2228;--secondary-background-color:#2a2e35;--divider-color:#33373f}
button{border:0;border-radius:12px}
ha-icon{display:inline-flex;--mdc-icon-size:22px}
.rail{width:72px;flex:none;display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 0;overflow:auto;border-right:1px solid var(--divider-color)}
.rail button{width:46px;height:46px;flex:none;padding:0;display:flex;align-items:center;justify-content:center;background:none;color:var(--secondary-text-color)}
.rail button.active{background:var(--primary-color);color:#fff;box-shadow:0 6px 16px #3b76e855}
.rail button:last-child{margin-top:auto}
.content{position:relative;overflow:hidden;flex:1;display:flex;flex-direction:column;min-width:0;min-height:0}
.greeting{position:absolute;left:24px;top:18px;z-index:2}
.greeting h1{margin:0;font-size:26px;letter-spacing:-.02em}
.greet-sub{font-size:13px;color:var(--secondary-text-color);margin-top:2px}
.presence{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
.person{display:flex;align-items:center;gap:7px;text-align:left;background:var(--card-background-color);border-radius:24px;padding:4px 12px 4px 4px;font-size:12px;line-height:1.15;box-shadow:0 2px 10px #0000000d}
.person small,.tile small,.action small,.now small,.device small{display:block;color:var(--secondary-text-color)}
.person img,.person i{width:28px;height:28px;border-radius:50%;object-fit:cover;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700;background:#b6bac2;color:#fff;filter:grayscale(1)}
.person.home img,.person.home i{filter:none}.person.home i{background:#22b35e}
.tiles{position:absolute;right:196px;top:18px;display:flex;gap:10px;z-index:2}
.tile,.action{display:flex;align-items:center;gap:12px;text-align:left;background:var(--card-background-color);box-shadow:0 4px 18px #00000012;line-height:1.3}
.tile{padding:10px 16px;border-radius:14px;font-size:13px;max-width:240px}
.tile>ha-icon{color:var(--primary-color)}.tile.warn>ha-icon{color:#e5702a}
.tile b,.action b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile span,.action span{min-width:0}
.clockbox{position:absolute;right:20px;top:14px;width:150px;z-index:2;text-align:right}
.time{font-size:46px;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.now{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:8px;width:100%;background:none;padding:0;text-align:right}
.now ha-icon{--mdc-icon-size:36px;color:var(--primary-color)}.now b{font-size:30px}.now small{grid-column:1/-1;font-size:12px}
.day{display:grid;grid-template-columns:34px 1fr 34px;align-items:center;font-size:13px;padding:7px 0;border-top:1px solid var(--divider-color);text-align:left}
.day ha-icon{justify-self:center;--mdc-icon-size:18px;color:var(--secondary-text-color)}.day b{text-align:right}
.stage{position:absolute;left:0;right:150px;top:86px;bottom:104px;flex:none}
.stage>.floors{position:absolute;left:24px;bottom:4px;display:flex;gap:6px;z-index:2}
.quick{position:absolute;left:20px;right:20px;bottom:18px;display:flex;gap:12px;z-index:2;overflow-x:auto;padding:4px}
.action{flex:1 0 170px;max-width:260px;padding:14px;border-radius:16px;font-size:14px}
.action small{font-size:12px}
.action>ha-icon{background:#3b76e81a;color:var(--primary-color);border-radius:11px;padding:10px}
.overlay .roomlabel{display:flex;flex-direction:row;align-items:center;gap:9px;text-align:left;background:var(--card-background-color);color:var(--primary-text-color);border-radius:14px;padding:6px 14px 6px 7px;box-shadow:0 6px 18px #00000024;font-size:13px;line-height:1.25}
.roomlabel i{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--secondary-background-color);color:var(--secondary-text-color);--mdc-icon-size:18px}
.roomlabel i.on{background:#ffc83d;color:#4a3300}
.roomlabel i ha-icon{--mdc-icon-size:18px}
.roomlabel b,.roomlabel small{display:block}.roomlabel small{color:var(--secondary-text-color);font-size:11px}
.overlay .floorname{padding:6px 14px}
.marker{border:0;background:var(--card-background-color)}
.panel{top:12px;bottom:12px;right:12px;border:0;border-radius:18px;width:min(340px,calc(100% - 24px));z-index:6}
.settings{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.wrap.inroom .greeting,.wrap.inroom .tiles,.wrap.inroom .clockbox,.wrap.inroom .quick{display:none}
.wrap.inroom .stage{position:relative;inset:auto;flex:0 0 50%}
.roombar ha-icon{--mdc-icon-size:18px;vertical-align:-4px}
.roombar button{background:var(--card-background-color)}
.roomlist{border:0}
.editor{background:var(--card-background-color)}
@container (max-width:1000px){.tiles{left:24px;right:180px;top:118px}.tile{flex:1;min-width:0}.stage{top:180px}}
@container (max-width:700px){
.wrap{flex-direction:column}
.rail{order:2;width:auto;flex-direction:row;justify-content:space-around;padding:6px;gap:0;border-right:0;border-top:1px solid var(--divider-color)}
.rail button{width:40px;height:40px}.rail button:last-child{margin:0}
.content{flex:1;overflow:auto}
.greeting,.tiles,.clockbox,.quick{position:static}
.content>*{flex-shrink:0}
.wrap.inroom .roomlist{flex:1 1 0}
.greeting{padding:14px 14px 0}.greeting h1{font-size:22px}
.clockbox{width:auto;padding:0 14px;display:flex;gap:16px;align-items:center;justify-content:space-between;margin-top:10px}
.time{font-size:38px}.weather .day{display:none}.now{width:auto}.now small{display:none}
.tiles{padding:10px 14px 0}.tile{padding:10px}
.stage{position:relative;inset:auto;flex:none;height:44vh;min-height:280px}
.quick{flex:none;flex-wrap:wrap;overflow:visible;padding:10px 14px}.action{flex:1 1 140px;padding:10px}
.overlay .roomlabel{padding:3px 8px 3px 4px;gap:5px;font-size:11px}.roomlabel i{width:22px;height:22px}.roomlabel small{display:none}
.wrap.inroom .content{display:flex;overflow:hidden}.wrap.inroom .stage{flex:0 0 46%;height:auto;min-height:0}
.panel{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:75%}
}
.badges{position:absolute;top:-15px;right:-6px;display:flex;gap:3px}
.badges em{width:21px;height:21px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;border:2px solid var(--card-background-color);--mdc-icon-size:13px}
.badges ha-icon{--mdc-icon-size:13px}
.badges .wind,.fx.wind.on{background:#1f7fe0}.badges .music,.fx.music.on{background:#8b3fe0}.badges .heat,.fx.heat.on{background:#f2621d}
.fx.on{background:var(--primary-color);color:#fff}
.settings h4{margin:8px 0 0;font-size:13px;color:var(--secondary-text-color)}
.gone,.no-forecast .weather .day,.no-pills .overlay .roomlabel{display:none!important}
.no-quick .stage{bottom:14px}
.no-clock.no-weather .stage{right:0}.no-clock.no-weather .tiles{right:20px}
.wrap.inroom .stage{bottom:auto;right:auto}
.settings label{display:flex;flex-direction:column;gap:4px;font-size:13px}
.settings label.check{flex-direction:row;align-items:center;gap:8px;min-height:34px}
.settings label.check small{margin-left:auto;color:var(--secondary-text-color)}
.settings input:not([type=checkbox]),.settings select{background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:10px;padding:10px;width:100%;box-sizing:border-box;font-size:16px}
.settings p{margin:0;font-size:13px;color:var(--secondary-text-color)}
.settings ha-icon{--mdc-icon-size:20px;vertical-align:-5px}
.settings .ferr{color:var(--error-color,#db4437);font-weight:600}
.flabel{font-size:13px}
.srow{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:38px}
.srow span{min-width:0}.srow small{display:block;color:var(--secondary-text-color);font-size:12px}
.trow{border:1px solid var(--divider-color);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.trow.dim .srow span{opacity:.45}
.trow .row button{padding:6px 8px;font-size:13px}.trow button:disabled{opacity:.3}
.sw{width:48px;height:28px;min-height:0;flex:none;border-radius:14px;padding:3px;background:#b9bdc5}
.sw i{display:block;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .15s}
.sw.on{background:var(--primary-color)}.sw.on i{transform:translateX(20px)}
.checks{max-height:230px;overflow:auto;border:1px solid var(--divider-color);border-radius:10px;padding:4px 10px;margin-top:8px}
.icons{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.icons button{padding:8px 0}
.badges .cool{background:#2f9bff}
.list h4{grid-column:1/-1;margin:10px 0 2px}
.list.grid{margin-bottom:12px}
.work{flex:1;display:flex;min-width:0;min-height:0}
.work .pane3d{flex:1;position:relative;min-width:0;min-height:0;background:#eeebe6;border-left:1px solid var(--divider-color)}
.wrap.dark .pane3d{background:#14161a}
.pane3d .overlay{display:none}
.tip3d{position:absolute;left:10px;bottom:8px;font-size:12px;color:var(--secondary-text-color);pointer-events:none}
.work[data-mode=plan] .pane3d,.work[data-mode=d3] .canvaswrap{display:none}
.modes{display:flex;gap:4px}
.preview{background:var(--secondary-background-color);border-radius:12px;padding:6px}
.preview canvas{width:100%;display:block;touch-action:none;cursor:grab}
.preview .row{gap:4px;flex-wrap:nowrap}.preview .row button{padding:5px 2px;font-size:12px;min-height:30px;background:var(--card-background-color)}
.preview .row button.active{background:var(--primary-color)}
.list.grid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px;min-width:0;overflow-wrap:anywhere}
.list.grid img{width:88px;height:64px;object-fit:contain}
@media(max-width:700px){.work{flex-direction:column}.work .pane3d{border-left:0;border-top:1px solid var(--divider-color)}.side{height:42%}}
@media(max-width:700px){.modes{order:-1}.tools .grow{display:none}}
.no-locks .lockpin{display:none!important}
.overlay .lockpin{width:32px;height:32px;min-height:0;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;background:#8b919b;border:3px solid var(--card-background-color);box-shadow:0 4px 12px #0003}
.lockpin ha-icon{--mdc-icon-size:16px}
.overlay .lockpin.locked{background:#22a854}.overlay .lockpin.unlocked,.overlay .lockpin.open{background:#f27a12}.overlay .lockpin.moving{background:#3b82f6}.overlay .lockpin.jammed{background:#e23b3b}
.lockhero{--t:#8b919b;position:relative;margin-top:12px;border-radius:20px;padding:16px;color:#fff;background:radial-gradient(120% 80% at 35% 25%,color-mix(in srgb,var(--t) 42%,#12151b),#12151b 75%);display:flex;flex-direction:column;gap:12px;transition:background .5s}
.lockhero.locked{--t:#22c55e}.lockhero.unlocked,.lockhero.open{--t:#ff8a1f}.lockhero.moving,.lockhero.busy{--t:#3b82f6}.lockhero.jammed{--t:#ef4444}
.lockhero svg{width:100%;display:block;overflow:visible}
.lockhero .door,.lockhero .cover{fill:#2b303a}.lockhero .inset{fill:none;stroke:#3a414d;stroke-width:2}.lockhero .frame{fill:#3a414d}.lockhero .hole{fill:#12151b}
.lockhero .cover{opacity:0}
.lockhero .bolt{fill:#d5dae2;transition:transform .55s cubic-bezier(.3,1.3,.5,1);transform:translateX(-14px)}
.lockhero.locked .bolt{transform:translateX(30px);fill:#eafff1}.lockhero.locking .bolt{transform:translateX(14px)}.lockhero.unlocking .bolt{transform:translateX(0)}.lockhero.jammed .bolt{transform:translateX(8px);fill:#ffb4b4}
.lockhero .body{fill:#171a21;stroke:#4a5261;stroke-width:2}.lockhero .track{fill:none;stroke:#ffffff1c;stroke-width:7}
.lockhero .arc{fill:none;stroke:var(--t);stroke-width:7;stroke-linecap:round;stroke-dasharray:100 0;transform-origin:125px 141px;transition:stroke .4s,stroke-dasharray .5s;filter:drop-shadow(0 0 7px var(--t))}
.lockhero.unlocked .arc,.lockhero.open .arc{stroke-dasharray:72 28;transform:rotate(-40deg)}
.lockhero.moving .arc,.lockhero.busy .arc{stroke-dasharray:28 72;animation:lspin .9s linear infinite}
.lockhero .knob{transform-origin:125px 141px;transition:transform .55s cubic-bezier(.3,1.3,.5,1);transform:rotate(0)}.lockhero.locked .knob{transform:rotate(90deg)}.lockhero.moving .knob{transform:rotate(45deg)}
.lockhero .knob circle{fill:#e8ebf0}.lockhero .knob rect{fill:#7b8494}
.lockhero .wave{fill:none;stroke:var(--t);stroke-width:2;transform-origin:125px 141px;animation:lwave 3s ease-out infinite}.lockhero .w2{animation-delay:1.5s}
.lockhero.offline .wave{display:none}.lockhero.jammed svg{animation:lshake .5s 3}
@keyframes lspin{to{transform:rotate(360deg)}}@keyframes lwave{from{transform:scale(1);opacity:.7}to{transform:scale(1.55);opacity:0}}@keyframes lshake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.lstate{text-align:center}.lstate b{display:block;font-size:24px;letter-spacing:-.02em}.lstate small{color:#ffffffa6}
.lchips{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;font-size:13px}.lchips span{display:flex;align-items:center;gap:5px;background:#ffffff1a;border-radius:20px;padding:5px 11px}.lchips .bad{background:#ef4444}.lchips ha-icon{--mdc-icon-size:16px}
.lcode{background:#ffffff1a;border:0;border-radius:14px;padding:13px;color:#fff;font-size:18px;text-align:center;letter-spacing:.3em}
.slide{--p:0;position:relative;height:56px;border-radius:28px;background:#ffffff1f;display:block;overflow:hidden}
.slide::before{content:"";position:absolute;inset:0;background:var(--t);opacity:.55;width:calc(56px + (100% - 56px)*var(--p))}
.slide span{position:absolute;inset:0;padding-left:44px;display:flex;align-items:center;justify-content:center;font-size:14px;opacity:calc(1 - var(--p)*1.5)}
.slide i{position:absolute;top:4px;left:calc(4px + (100% - 56px)*var(--p));width:48px;height:48px;border-radius:50%;background:#fff;color:#16181d;display:flex;align-items:center;justify-content:center}
.slide input[type=range]{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:grab;touch-action:none}
.slide:focus-within{outline:3px solid #fff}
.lockbtn{min-height:56px;border-radius:28px;background:#fff;color:#16181d;font-weight:600}.lockbtn ha-icon{vertical-align:-6px}
.lockmore{background:none;color:#ffffffb0;font-size:13px}
.lockhero:not(.locked):not(.jammed) .slide:not(.latch),.lockhero.locked .lockbtn,.lockhero.moving .lockbtn{display:none}
.lockhero.busy .slide,.lockhero.busy .lockbtn,.lockhero.offline .slide,.lockhero.offline .lockbtn,.lockhero.moving .slide{pointer-events:none;opacity:.45}
.lockmini{display:flex;align-items:center;gap:10px;text-align:left}.lockmini i{width:14px;height:14px;border-radius:50%;background:#8b919b}.lockmini.locked i{background:#22c55e;box-shadow:0 0 0 4px #22c55e33}.lockmini.unlocked i,.lockmini.open i{background:#ff8a1f;box-shadow:0 0 0 4px #ff8a1f33}.lockmini.jammed i{background:#ef4444}
@media(prefers-reduced-motion:reduce){.lockhero *{animation:none!important;transition:none!important}}
.rot3d{position:absolute;right:10px;bottom:10px;display:flex;gap:6px}.rot3d button{background:var(--card-background-color);box-shadow:0 4px 14px #0002}
.ents{display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--divider-color);padding-top:10px}
.ents h4,.ents h5{margin:0}.ents h5{margin-top:8px;font-size:12px;color:var(--secondary-text-color)}.entcount{color:var(--secondary-text-color)}
.entlist{max-height:380px;overflow:auto}
.entlist .srow{font-size:13px;min-height:44px}.entlist .srow>span{flex:1;overflow-wrap:anywhere}.entlist .srow.dim>span,.entlist .srow.dim>ha-icon{opacity:.45}
.entlist ha-icon{--mdc-icon-size:18px;color:var(--secondary-text-color);flex:none}
.roombar h2{flex:0 1 auto}.roombar .rclimate{flex:1}
.dirs>div{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}
.dirs button{padding:2px;border:2px solid transparent}.dirs button.active{background:var(--secondary-background-color);border-color:var(--primary-color)}
.dirs svg{width:100%;display:block;fill:none;stroke-linecap:round}
.dirs .wall{stroke:var(--primary-text-color);stroke-width:7;stroke-linecap:butt}.dirs .leaf{stroke:var(--primary-color);stroke-width:4}.dirs .sweep{fill:var(--primary-color);fill-opacity:.2;stroke:var(--primary-color);stroke-width:1;stroke-dasharray:3 2}.dirs .arrow{stroke:var(--primary-color);stroke-width:2.5}
.styles{max-height:300px;overflow:auto}

.cold{--a:#2f7df6}.cool{--a:#22a6c9}.good{--a:#1fa463}.warm{--a:#f08a16}.hot{--a:#e5483c}
.dry{--a:#e5702a}.dryish{--a:#d99a1c}.fresh{--a:#14a39a}.humid{--a:#3b82f6}.wet{--a:#6a5be8}.wet0{--a:#4a90c9}
.roomlabel small{display:flex;align-items:center;gap:5px;margin-top:3px}.roomlabel em{font-style:normal}
.roomlabel .air{display:inline-flex;align-items:center;gap:1px;padding:2px 7px 2px 4px;border-radius:9px;font-size:11.5px;font-weight:700;line-height:1.2;color:color-mix(in srgb,var(--a) 82%,#000);background:color-mix(in srgb,var(--a) 15%,transparent)}
.wrap.dark .roomlabel .air{color:color-mix(in srgb,var(--a) 65%,#fff);background:color-mix(in srgb,var(--a) 28%,transparent)}
.roomlabel .air ha-icon{--mdc-icon-size:14px;color:var(--a)}
.rclimate{display:flex;gap:10px;flex-wrap:wrap}
.gauge{position:relative;display:flex;align-items:center;gap:10px;background:var(--card-background-color);border-radius:18px;padding:6px 16px 6px 7px;box-shadow:0 4px 18px #00000010}
.gauge>svg{width:46px;height:46px;transform:rotate(135deg)}
.gauge circle{fill:none;stroke-width:6;stroke-linecap:round}.gauge .gt{stroke:color-mix(in srgb,var(--a) 17%,transparent);stroke-dasharray:75 100}.gauge .gv{stroke:var(--a);transition:stroke-dasharray .6s;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--a) 55%,transparent))}
.gauge>ha-icon{position:absolute;left:20px;top:50%;transform:translateY(-50%);--mdc-icon-size:20px;color:var(--a)}
.gauge b{display:block;font-size:19px;letter-spacing:-.02em;line-height:1.15}.gauge b i{font-style:normal;font-size:12px;font-weight:600;color:var(--secondary-text-color)}
.gauge small{display:block;font-size:12px;font-weight:600;color:var(--a)}
@container (max-width:700px){.overlay .roomlabel small{display:flex;margin-top:1px}.roomlabel small em:not(.air){display:none}.roomlabel .air{font-size:10px;padding:1px 5px 1px 2px}.roomlabel .air ha-icon{--mdc-icon-size:12px}.gauge{padding:4px 12px 4px 5px}.gauge>svg{width:38px;height:38px}.gauge>ha-icon{left:14px}.gauge b{font-size:16px}}
@container (max-width:700px){.roombar .rclimate{order:3;flex:1 0 100%}}
.device .head{align-items:center}.ename{flex:1;min-width:0}.head.title h3{flex:1}
.eicon{width:38px;height:38px;min-height:0;padding:0;flex:none;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--secondary-background-color);color:var(--secondary-text-color);--mdc-icon-size:20px}
.eicon ha-icon{--mdc-icon-size:20px}.eicon.on{background:color-mix(in srgb,var(--primary-color) 15%,transparent);color:var(--primary-color)}
button.eicon:hover{outline:2px solid var(--primary-color)}
.iconrows{display:flex;flex-direction:column;gap:6px}.iconrows button{display:flex;align-items:center;gap:12px;text-align:left}.iconrows span{flex:1;min-width:0;overflow-wrap:anywhere}.iconrows small{display:block;font-size:11px;color:var(--secondary-text-color)}.iconrows em{font-style:normal;font-size:11px;font-weight:600;color:var(--primary-color)}
.iconrows ha-icon,.iconnow ha-icon{flex:none}
.iconnow{display:flex;align-items:center;gap:14px;background:var(--secondary-background-color);border-radius:14px;padding:12px}.iconnow ha-icon{--mdc-icon-size:34px;color:var(--primary-color)}.iconnow small{display:block;color:var(--secondary-text-color)}
.icongroup h4{margin:12px 0 6px}.icons button ha-icon{vertical-align:middle;--mdc-icon-size:24px}
.combo{margin-top:-6px}.combo .cbtn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:10px;padding:10px 12px;font-size:14px}
.cbtn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cbtn i{flex:none;width:8px;height:8px;border:solid var(--secondary-text-color);border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg);transition:transform .15s}.combo.open .cbtn i{transform:translateY(2px) rotate(225deg)}
.cbox{margin-top:6px;border:1px solid var(--divider-color);border-radius:14px;padding:8px;background:var(--card-background-color);box-shadow:0 8px 26px #0000001f}
.cbox input[type=search]{width:100%;box-sizing:border-box;background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:10px;padding:10px 12px;font-size:16px}
.clist{max-height:270px;overflow:auto;margin-top:6px;display:flex;flex-direction:column;gap:2px;position:relative}.clist h6{margin:9px 6px 3px;font-size:11px;color:var(--secondary-text-color)}.clist p{margin:8px;font-size:13px;color:var(--secondary-text-color)}
.clist button{text-align:left;background:none;padding:7px 9px;border-radius:9px;flex:none;min-height:0}.clist button:hover,.clist button:focus-visible{background:var(--secondary-background-color)}.clist button.active{background:var(--primary-color)}
.clist b{display:block;font-size:13px;font-weight:600;overflow-wrap:anywhere}.clist small{display:block;font-size:11px;opacity:.65;overflow-wrap:anywhere}
.stuck{display:flex;flex-direction:column;gap:8px;background:color-mix(in srgb,#f08a16 14%,transparent);border-radius:12px;padding:12px;font-size:13px}
.roombar .actions{display:flex;gap:8px;flex-wrap:wrap}
.vis{position:relative}.vis .device{pointer-events:none}.vis .eye{position:absolute;inset:0;width:100%;height:100%;display:flex;align-items:flex-end;justify-content:flex-end;gap:6px;padding:10px 12px;border-radius:12px;background:none;border:2px solid var(--primary-color);color:var(--primary-color);font-size:12px;font-weight:600}
.vis .eye ha-icon,.vis .eye span{background:var(--card-background-color);border-radius:8px;padding:3px 6px}
.vis.hid .device{opacity:.35}.vis.hid .eye{border:2px dashed var(--divider-color);color:var(--secondary-text-color)}
.gauge .eye{width:36px;height:36px;min-height:0;padding:0;display:flex;align-items:center;justify-content:center;margin-right:-8px;color:var(--primary-color)}.gauge.hid>*:not(.eye){opacity:.35}.gauge.hid .eye{color:var(--secondary-text-color)}
.edithint{grid-column:1/-1;margin:6px 0 0;font-size:13px;color:var(--secondary-text-color)}
.roombar button.primary{background:var(--primary-color);color:#fff}
.vis .device{padding-bottom:40px}.vis .device>*:not(.head),.vis .more{display:none}
.vis .eye{align-items:center;padding:0 12px 8px;align-items:flex-end;gap:2px}.vis .eye ha-icon{--mdc-icon-size:18px;padding:0 4px}.vis .eye span{padding:0}
`;var N0=["light","switch","fan","input_boolean","humidifier","siren"],Ju=class extends HTMLElement{static getStubConfig(){return{}}setConfig(t){this.config=t||{},this.key=this.config.storage_key||"grundriss_3d"}getCardSize(){return 10}getGridOptions(){return{columns:"full",rows:10,min_rows:6}}set hass(t){let e=this._hass;if(this._hass=t,this.root||this.init(),this.dash.update(t),this.wrap.classList.toggle("dark",!!t.themes?.darkMode),this.target?.nav&&!this.sliding&&this.renderPanel(),this.editor){this.editor.hass=t;return}if(!this.plan)return;let n=!!t.themes?.darkMode;(!e||n!==this.dark||this.ids.some(i=>e.states[i]!==t.states[i]))&&this.update()}connectedCallback(){this.clock=setInterval(()=>{!this.editor&&this._hass&&!this._hass.states["sun.sun"]&&this.update()},6e5),this.view?.start(),this.dash&&!this.dash.running&&this.dash.start(),this._hass&&this.root&&this.subscribe()}disconnectedCallback(){clearInterval(this.clock),this.view?.stop(),this.dash?.stop(),this.unsubscribe()}init(){this.root=this.attachShadow({mode:"open"});let t=[["home","home-variant-outline","\xDCbersicht"],["media","music-note","Musik"],["light","lightbulb-outline","Licht"],["security","shield-check-outline","Sicherheit"],["cover","window-shutter","Rolll\xE4den"],["calendar","calendar-blank-outline","Termine"],["climate","thermometer","Klima"],["settings","cog-outline","Einstellungen"]];this.root.innerHTML=`<style>${D0}</style>
      <ha-card><div class="wrap">
        <nav class="rail">${t.map(([n,i,r])=>`<button data-nav="${n}" title="${r}" aria-label="${r}">${Me(i)}</button>`).join("")}</nav>
        <div class="content">
          <header class="greeting"><h1 class="greet-title"></h1><div class="greet-sub"></div><div class="presence"></div></header>
          <div class="tiles"><button class="tile tile-event" data-nav="calendar" hidden></button><button class="tile tile-safe" data-nav="security"></button></div>
          <aside class="clockbox"><div class="time"></div><div class="weather"></div></aside>
          <div class="roombar" hidden><button data-a="back">${Me("arrow-left")} \xDCbersicht</button><h2></h2><span class="rclimate"></span><span class="actions"></span></div>
          <div class="stage"><div class="view"></div><div class="floors"></div><div class="empty" hidden></div></div>
          <div class="roomlist" hidden></div>
          <div class="quick"></div>
          <div class="panel" hidden></div><div class="toast" hidden></div>
        </div>
      </div></ha-card>`,this.wrap=this.root.querySelector(".wrap"),this.config.height&&(this.wrap.style.height=typeof this.config.height=="number"?`${this.config.height}px`:this.config.height),this.panel=this.root.querySelector(".panel"),this.dash=new xc(this.root.querySelector(".content"),this.config,()=>{this.target?.nav==="calendar"&&this.renderPanel()}),this.dash.isDoorLock=n=>dr(n,this._hass,this.plan,this.ui?.hide),this.dash.start(),this.floorIndex=0;try{this.view=new fr(this.root.querySelector(".view"),{entity:(n,i)=>this.tapEntity(n,i),refresh:()=>{this.editor||this.update()},room:n=>n?this.openRoom(n):this.openPanel(null)}),this.view.rays=!!this.config.rays,window.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(this.view.fx.animated=!1);try{Object.assign(this.view.fx,JSON.parse(localStorage.getItem("grundriss-3d-fx"))||{})}catch{}this.view.start()}catch{this.root.querySelector(".view").textContent="Dieser Browser unterst\xFCtzt kein WebGL \u2013 die 3D-Ansicht kann nicht angezeigt werden."}this.root.addEventListener("click",n=>this.click(n)),this.list=this.root.querySelector(".roomlist"),this.panel.addEventListener("input",n=>{let i=n.target.dataset.filter;if(i){let r=n.target.value.toLowerCase().split(/\s+/).filter(Boolean),a=this.panel.querySelector(`[data-filterlist="${i}"]`),o=0;for(let l of a.querySelectorAll("[data-find]")){let c=r.every(u=>l.dataset.find.includes(u));l.hidden=!c,o+=c}for(let l of a.querySelectorAll(".icongroup"))l.hidden=!l.querySelector("[data-find]:not([hidden])");this.panel.querySelector(".nohit").hidden=o>0}n.target.dataset.unlock&&n.target.parentElement.style.setProperty("--p",n.target.value/100)}),this.panel.addEventListener("keydown",n=>{n.target.matches("input,select")&&n.stopPropagation()});let e=()=>setTimeout(()=>{this.sliding&&(this.sliding=!1,this.renderPanel(),this.renderRoom())},300);for(let n of[this.panel,this.list])n.addEventListener("change",i=>this.change(i)),n.addEventListener("pointerdown",i=>{i.target.type==="range"&&(this.sliding=!0)}),n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e);this.load()}async read(t){let e=null,n=0;for(let i of["frontend/get_system_data","frontend/get_user_data"]){try{e=(await this._hass.callWS({type:i,key:t}))?.value}catch{n++}if(e)break}return{value:e,failed:!e&&n===2}}async load(){let[t,e]=await Promise.all([this.read(this.key),this.read(`${this.key}_ui`)]);this.loadFailed=t.failed,this.uiFailed=e.failed,this.loadFailed&&this.toast("Der gespeicherte Grundriss konnte nicht geladen werden. Bitte Seite neu laden."),this.plan=t.value?.floors?Na(Ss(t.value)):Wa(),this.setUi(e.value),this.update(!0),this.subscribe()}async subscribe(){if(this.unsubs||!this.plan)return;let t=(e,n)=>this._hass.connection.subscribeMessage(i=>n(i.value),{type:"frontend/subscribe_system_data",key:e});this.unsubs=[t(this.key,e=>{e?.floors&&!this.editor&&!this.planSaving&&JSON.stringify(e)!==JSON.stringify(this.plan)&&(this.plan=Na(Ss(e)),this.update(!0))}),t(`${this.key}_ui`,e=>{e&&!this.uiSaving&&JSON.stringify(e)!==JSON.stringify(this.ui)&&(this.setUi(e),this.update(),this.renderPanel(this.target?.sub!=="form"))})],this.unsubs.forEach(e=>Promise.resolve(e).catch(()=>{}))}unsubscribe(){let t=this.unsubs;this.unsubs=null,t?.forEach(e=>Promise.resolve(e).then(n=>n()).catch(()=>{}))}async save(t,e=this.key){let n={key:e,value:t};try{return await this._hass.callWS({type:"frontend/set_system_data",...n}),"Gespeichert"}catch(i){if(i?.code!=="unknown_command")throw i;return await this._hass.callWS({type:"frontend/set_user_data",...n}),"Gespeichert \u2013 nur f\xFCr deinen Benutzer (\xE4ltere HA-Version)"}}setUi(t){this.ui={hide:t?.hide||{},actions:Array.isArray(t?.actions)?t.actions:null,icons:t?.icons||{}},ud(this.ui.icons),this.dash.ui=this.ui;for(let[e,,n]of Zu)this.wrap.classList.toggle(`no-${e}`,!!this.ui.hide[e]),n&&this.root.querySelector(n).classList.toggle("gone",!!this.ui.hide[e]);for(let[e]of Ku)this.root.querySelector(`.rail [data-nav="${e}"]`).classList.toggle("gone",!!this.ui.hide[`nav_${e}`])}async changeUi(t){let e=this.ui,n=structuredClone(this.ui);t(n),this.setUi(n);let i=this.ui;this.dash.update(this._hass),this.uiSaving=(this.uiSaving||0)+1;try{await this.save(n,`${this.key}_ui`)}catch(r){this.ui===i&&(this.setUi(e),this.dash.update(this._hass),this.update(),this.renderPanel(!0)),this.toast(`Nicht gespeichert: ${r.message||r}`)}finally{this.uiSaving--}}setIcon(t,e){this.changeUi(n=>{t==="*"?n.icons={}:e?n.icons[t]=e:delete n.icons[t]}),this.update(),this.target?.picker?this.openPanel(this.target.back):this.renderPanel(!0)}shownIds(){return[...this.allIds(),...this.plan.floors.flatMap(t=>t.rooms.flatMap(e=>Es(e,this._hass).filter(n=>Fc(n,e,this._hass)))),...Object.keys(this._hass.states).filter(t=>["light","media_player","climate","cover"].includes(Nt(t)))].filter(t=>this._hass.states[t]&&!["weather","sun"].includes(Nt(t)))}get canCustomize(){return this._hass.user?.is_admin!==!1&&!this.uiFailed}tileClick(t,e){let n=()=>structuredClone(this.dash.actionList());if(t==="new"||t==="edit")return this.openPanel({nav:"settings",sub:"form",index:t==="new"?-1:e});if(t==="save"){let i=n(),{index:r}=this.target,a=i[r]||{},o;try{o=P0(this.panel,a,this._hass.states)}catch(l){let c=this.panel.querySelector(".ferr");c.textContent=l.message,c.hidden=!1;return}return i[r]?i[r]=o:i.push(o),this.changeUi(l=>l.actions=i),this.openPanel({nav:"settings",sub:"tiles"})}if(t==="reset"){if(!confirm("Alle eigenen Kacheln verwerfen und den Standard wiederherstellen?"))return;this.changeUi(i=>i.actions=null)}else{let i=n();if(t==="del"){if(!confirm(`Kachel "${ju(i[e],this._hass.states)}" l\xF6schen?`))return;i.splice(e,1)}else if(t==="off")i[e].off?delete i[e].off:i[e].off=!0;else{let r=e+(t==="up"?-1:1);if(!i[r])return;[i[e],i[r]]=[i[r],i[e]]}this.changeUi(r=>r.actions=i)}this.renderPanel(!0)}allIds(){let t=this.currentRoom()?.room;return[...Es(t,this._hass),...this.plan.floors.flatMap(e=>[...e.rooms.flatMap(n=>[n.temp,n.hum,this._hass.areas?.[n.area]?.temperature_entity_id,this._hass.areas?.[n.area]?.humidity_entity_id]),...e.devices.map(n=>n.entity),...e.openings.flatMap(n=>[n.entity,n.cover,n.lock]),...e.furniture.map(n=>n.entity)])].filter(Boolean)}update(t=!1){if(!this.plan)return;this.ids=[...new Set([...this.allIds(),"sun.sun"])],this.dark=!!this._hass.themes?.darkMode,this.floorIndex>=this.plan.floors.length&&(this.floorIndex=0);let e=this.plan.floors;this.root.querySelector(".floors").innerHTML=e.length>1?e.map((o,l)=>`<button data-floor="${l}" class="${l===this.floorIndex?"active":""}">${nt(o.name)}</button>`).join("")+`<button data-floor="-1" class="${this.floorIndex<0?"active":""}">Alle</button>`:"";let n=this._hass.states;this.lightsOn=this.ids.filter(o=>Nt(o)==="light"&&n[o]?.state==="on"),this.openList=[...new Set(e.flatMap(o=>o.openings.filter(l=>zn(n[l.entity])).map(l=>l.entity)))];let i=e.flatMap(o=>o.rooms.filter(l=>an(l)==="room").map(l=>qa(o,n).some(c=>c.strength>.5&&!c.noRays&&Ce(o,[c.x,c.y])===l)));this.dash.update(this._hass,{rooms:i.length,lit:i.filter(Boolean).length,open:this.openList.length});let r=this.root.querySelector(".empty");r.hidden=e.some(o=>o.rooms.length),r.innerHTML=this._hass.user?.is_admin===!1?"<p>Noch kein Grundriss angelegt. Ein Administrator kann ihn erstellen.</p>":'<p><b>Noch kein Grundriss.</b><br>Zeichne deine R\xE4ume und setze deine Ger\xE4te hinein.</p><button data-a="edit" class="primary">Grundriss zeichnen</button>';let a=this.currentRoom();this.roomView&&!a&&(this.roomView=null),this.wrap.classList.toggle("inroom",!!a),this.root.querySelector(".roombar").hidden=this.list.hidden=!a,this.view&&(this.view.detail=!!a),a?this.view?.build({floors:[this.roomFloor(a)]},0,this._hass,this.dark):this.view?.build(this.plan,this.floorIndex,this._hass,this.dark),t&&this.view?.frame(),this.sliding||(this.renderPanel(),this.renderRoom())}currentRoom(){let t=this.plan?.floors.find(n=>n.id===this.roomView?.floor),e=t?.rooms.find(n=>n.id===this.roomView?.id);return e?{floor:t,room:e}:null}roomFloor({floor:t,room:e}){let n=a=>Ce(t,[a.x,a.y])===e,i=e.points,r=a=>i.some((o,l)=>_n([a.x,a.y],o,i[(l+1)%i.length]).dist<.15);return{...t,rooms:[e],devices:t.devices.filter(n),furniture:t.furniture.filter(n),openings:t.openings.filter(r).map(a=>a.type==="garage"?a:{...a,style:jn(a,t),ext:s0(a,t)})}}get canEditPlan(){return this._hass.user?.is_admin!==!1&&!this.loadFailed}async changePlan(t){let e=this.plan,n=structuredClone(e);t(n),this.plan=n,this.update(),this.planSaving=(this.planSaving||0)+1;try{await this.save(n)}catch(i){this.plan===n&&(this.plan=e,this.update()),this.toast(`Nicht gespeichert: ${i.message||i}`)}finally{this.planSaving--}}toggleVisible(t){let{floor:e,room:n}=this.currentRoom(),i=Mr(e,n,this._hass).find(o=>o.id===t),r=t.startsWith("@"),a=r?n.ents?.[t]!==!1:i?.on;this.changePlan(o=>{let l=o.floors.find(c=>c.id===e.id).rooms.find(c=>c.id===n.id);Za(l,t,!a,r?!0:i.standard)})}openRoom(t){this.roomEdit=!1,this.roomView=t,this.target=null,this.update(!0),this.list.scrollTop=0}closeRoom(){this.roomEdit=!1,this.roomView=null,this.target=null,this.update(!0)}renderRoom(){let t=this.currentRoom();if(!t)return;let{floor:e,room:n}=t,i=this._hass.states,r=Ya(e,n,this._hass),a=this.root.querySelector(".rclimate"),o=i0(r,n,this._hass,this.roomEdit&&this.canEditPlan);a.dataset.html!==o&&(a.innerHTML=o,a.dataset.html=o);let l=this.roomEdit&&this.canEditPlan,c=Mr(e,n,this._hass),u=new Map(c.map(d=>[d.id,d]));this.wrap.classList.toggle("roomedit",!!l);let m=c.filter(d=>d.on||l).map(d=>d.id),g=m.filter(d=>Nt(d)==="light"&&i[d]?.state==="on");this.root.querySelector(".roombar h2").textContent=n.name,this.root.querySelector(".roombar .actions").innerHTML=(g.length&&!l?`<button data-alloff="${g.map(nt).join(",")}">Licht im Raum aus</button>`:"")+(this.canEditPlan?`<button data-a="roomedit" class="${l?"primary":""}">${l?`${Me("check")} Fertig`:`${Me("eye-outline")} Anpassen`}</button>`:"");let p=[["Licht",["light"]],["Schalter und Ger\xE4te",["switch","input_boolean","fan","humidifier","vacuum","lawn_mower","siren","valve"]],["T\xFCrschloss",["lock"]],["Klima",["climate"]],["Medien",["media_player"]],["Rolll\xE4den",["cover"]],["Sensoren",["binary_sensor","sensor","camera"]]],f=p.flatMap(d=>d[1]);p.push(["Weitere",[...new Set(m.map(Nt))].filter(d=>!f.includes(d))]);let _=this.list.scrollTop,h=d=>{let v=u.get(d),M=nt(i[d].attributes.friendly_name||d);return l?`<div class="vis ${v.on?"":"hid"}">${this.controls(d)}<button class="eye" data-vis="${nt(d)}" aria-pressed="${v.on}" aria-label="${M} ${v.on?"ausblenden":"einblenden"}">${Me(v.on?"eye":"eye-off")}<span>${v.on?"Sichtbar":v.above?"Aus \u2013 steht schon oben":"Ausgeblendet"}</span></button></div>`:this.controls(d)};this.list.innerHTML=(l?'<p class="edithint">Tippe auf eine Karte oder einen Ring oben, um sie ein- oder auszublenden. Im 3D-Bild bleiben platzierte Ger\xE4te sichtbar.</p>':"")+p.map(([d,v])=>{let M=m.filter(w=>v.includes(Nt(w)));return M.length?`<section><h3>${d}</h3>${M.map(h).join("")}</section>`:""}).join(""),m.length||(this.list.innerHTML=`<p>${c.length?"Alle Entit\xE4ten dieses Raums sind ausgeblendet. \xDCber \u201EAnpassen\u201C kannst du sie wieder einblenden.":"Noch keine Entit\xE4ten in diesem Raum. Setze im Editor Ger\xE4te hinein oder weise dem Raum einen Home-Assistant-Bereich zu."}</p>`),this.list.scrollTop=_}toast(t){let e=this.root.querySelector(".toast");e.textContent=t,e.hidden=!1,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>e.hidden=!0,4e3)}runAction(t){if(!t)return;if(t.snapshot)return this._hass.callService("scene","apply",{entities:t.snapshot}).then(()=>this.toast(`${t.name} ausgef\xFChrt`),i=>this.toast(`Fehler: ${i.message||i}`));if(t.entity){let i=Nt(t.entity);return["scene","script"].includes(i)?this.call(i,"turn_on",t.entity):i==="automation"?this.call(i,"trigger",t.entity):["button","input_button"].includes(i)?this.call(i,"press",t.entity):this.toggle(t.entity),this.toast(`${t.name||this._hass.states[t.entity]?.attributes.friendly_name||t.entity} ausgef\xFChrt`)}let e=this.ids.filter(i=>Nt(i)==="light"),n=this.ids.filter(i=>Nt(i)==="media_player");confirm(`${t.name}?`)&&(e.length&&this.call("light",t.builtin==="allon"?"turn_on":"turn_off",e),t.builtin==="alloff"&&n.length&&this.call("media_player","turn_off",n))}navContent(t){let e=this._hass.states,n=(...l)=>Object.keys(e).filter(c=>l.includes(Nt(c)));if(t==="calendar")return["Termine",this.dash.events.slice(0,20).map(c=>`<div class="device"><b>${nt(c.title)}</b><small>${Su(c.start)}${c.allDay?"":` ${Ea(c.start)}`}</small></div>`).join("")||"<p>Keine Termine in den n\xE4chsten 7 Tagen.</p>"];if(t==="settings"){let l=this.canCustomize&&this.target.sub,c=(_,h)=>[_,`<div class="settings">${h}</div>`];if(l==="icons")return c("Symbole \xE4ndern",I0(this.shownIds(),e,this.ui.icons));if(l==="show")return c("Anzeige anpassen",A0(this.ui,this.config.persons?.filter(_=>e[_])||n("person"),e,n("lock").filter(_=>dr(_,this._hass,this.plan))));if(l==="tiles")return c("Kacheln unten",R0(this.dash.actionList(),e));if(l==="form")return c(this.target.index<0?"Neue Kachel":"Kachel \xE4ndern",C0(this.dash.actionList()[this.target.index]||{},e,this.ids));let u={auto:"Automatisch",day:"Tag",night:"Nacht"}[this.view?.mode||"auto"],m=this._hass.user?.is_admin!==!1&&!this.loadFailed,g=this.view?.fx||{},p=(_,h,d="")=>`<button data-fx="${_}" class="fx ${d} ${g[_]?"on":""}" aria-pressed="${!!g[_]}">${h}</button>`,f=`<h4>Effekte im Grundriss</h4>${p("on",g.on?"Effekte: an":"Effekte: aus")}<div class="row">${p("wind","Wind","wind")}${p("music","Musik","music")}${p("heat","Heizung","heat")}</div>${p("animated",g.animated?"Darstellung: animiert":"Darstellung: statisch")}<h4>Ansicht</h4>`;return["Einstellungen",`<div class="settings">${this.canCustomize?'<h4>Dashboard</h4><button data-sub="tiles" class="primary">Kacheln unten bearbeiten</button><button data-sub="show" class="primary">Anzeige anpassen</button><button data-sub="icons" class="primary">Symbole \xE4ndern</button>':""}${f}${m?'<button data-a="edit" class="primary">Grundriss bearbeiten</button>':""}<button data-a="mode">Tag/Nacht: ${u}</button><button data-a="walls">W\xE4nde hoch/flach</button><button data-a="top">Ansicht von oben</button><button data-a="reset">Ansicht schr\xE4g</button><p>3D-Grundriss Version 1.5.0</p></div>`]}let i=[...new Set([...n("lock").filter(l=>dr(l,this._hass,this.plan,this.ui.hide)),...n("alarm_control_panel"),...this.plan.floors.flatMap(l=>l.openings.map(c=>c.entity))])].filter(Boolean),[r,a]={media:["Musik und Medien",n("media_player")],light:["Licht",n("light")],security:["Sicherheit",i],cover:["Rolll\xE4den",n("cover")],climate:["Klima",n("climate")]}[t],o=t==="light"?a.filter(l=>e[l].state==="on"):[];return[r,(o.length?`<button data-alloff="${o.map(nt).join(",")}">Alle ausschalten</button>`:"")+(a.map(l=>this.controls(l)).join("")||"<p>Nichts vorhanden.</p>")]}async call(t,e,n,i={}){try{await this._hass.callService(t,e,{entity_id:n,...i})}catch(r){this.toast(`Fehler: ${r.message||e}`)}}toggle(t){this._hass.states[t]&&this.call("homeassistant","toggle",t)}tapEntity(t,e){t&&(!e&&N0.includes(Nt(t))?this.toggle(t):this.openPanel({entity:t}))}openPanel(t){this.target=t,this.renderPanel(!0),this.panel.scrollTop=0}controls(t){let e=this._hass.states[t];if(!e)return`<div class="device"><b>${nt(t)}</b><small>nicht gefunden</small></div>`;let n=e.attributes,i=Nt(t),r=nt(t),a=(f,_,h="",d)=>`<button data-svc="${f}" data-id="${r}" ${d!=null?`data-value="${nt(d)}"`:""} class="${h}">${_}</button>`,o=(f,_,h,d,v,M,w="")=>`<label class="slider ${w}"><span>${f}</span><input type="range" min="${d}" max="${v}" value="${M??d}" data-svc="${_}" data-param="${h}" data-id="${r}" aria-label="${f}"></label>`,l=Ii.includes(e.state),c="",u={on:"An",off:"Aus",open:"Offen",closed:"Geschlossen",playing:"Spielt",paused:"Pause",idle:"Bereit",locked:"Verriegelt",unlocked:"Entriegelt",unavailable:"Nicht erreichbar",heat:"Heizen",cool:"K\xFChlen",auto:"Automatik",dry:"Entfeuchten",fan_only:"L\xFCften",cleaning:"Saugt",mowing:"M\xE4ht",docked:"An der Station",returning:"F\xE4hrt zur\xFCck",error:"St\xF6rung",standby:"Standby",home:"Zuhause",not_home:"Unterwegs"}[e.state]||e.state;if(N0.includes(i)&&(c+=a("homeassistant.toggle",l?"Ausschalten":"Einschalten",l?"active":"")),i==="light"&&l){let f=n.supported_color_modes||[];if(f.some(_=>_!=="onoff")&&(c+=o("Helligkeit","light.turn_on","brightness_pct",1,100,Math.round((n.brightness??255)/2.55))),f.includes("color_temp")&&(c+=o("Farbtemperatur","light.turn_on","color_temp_kelvin",n.min_color_temp_kelvin||2200,n.max_color_temp_kelvin||6500,n.color_temp_kelvin,"kelvin")),f.some(_=>["hs","rgb","rgbw","rgbww","xy"].includes(_))){let _="#"+(n.rgb_color||[255,200,110]).map(h=>h.toString(16).padStart(2,"0")).join("");c+=`<label class="slider"><span>Farbe</span><input type="color" value="${_}" data-svc="light.turn_on" data-param="rgb_color" data-id="${r}"></label>`}}if(i==="fan"&&l&&n.percentage!=null&&(c+=o("Stufe","fan.set_percentage","percentage",0,100,n.percentage)),i==="climate"){u+=n.current_temperature!=null?` \xB7 ist ${n.current_temperature} \xB0C`:"";let f=n.target_temp_step||.5;n.temperature!=null&&(c+=`<div class="row temp">${a("climate.set_temperature","\u2212","",Math.max(n.min_temp??7,n.temperature-f))}<b>${nt(n.temperature)} \xB0C</b>${a("climate.set_temperature","+","",Math.min(n.max_temp??30,n.temperature+f))}</div>`),c+=`<div class="row">${(n.hvac_modes||[]).map(_=>a("climate.set_hvac_mode",nt({off:"Aus",heat:"Heizen",cool:"K\xFChlen",auto:"Auto",heat_cool:"Heizen/K\xFChlen",dry:"Trocknen",fan_only:"L\xFCften"}[_]||_),_===e.state?"active":"",_)).join("")}</div>`}if(i==="media_player"&&(n.media_title&&(u+=` \xB7 ${n.media_artist?n.media_artist+" \u2013 ":""}${n.media_title}`),c+=`<div class="row">${a("media_player.media_previous_track","\u23EE")}${a("media_player.media_play_pause",e.state==="playing"?"\u23F8":"\u25B6","active")}${a("media_player.media_next_track","\u23ED")}${a("media_player.toggle","\u23FB")}</div>`,n.volume_level!=null&&(c+=o("Lautst\xE4rke","media_player.volume_set","volume_level",0,100,Math.round(n.volume_level*100))),n.source_list?.length&&(c+=`<label class="slider"><span>Quelle</span><select data-svc="media_player.select_source" data-param="source" data-id="${r}">${n.source_list.map(f=>`<option ${f===n.source?"selected":""}>${nt(f)}</option>`).join("")}</select></label>`)),i==="cover"&&(c+=`<div class="row">${a("cover.open_cover","\u25B2 Auf")}${a("cover.stop_cover","\u25A0 Stopp")}${a("cover.close_cover","\u25BC Zu")}</div>`,n.current_position!=null&&(c+=o("Position","cover.set_cover_position","position",0,100,n.current_position))),i==="lock"){let f=Aa(t,this._hass,this.plan);u=f.label+(f.open?" \xB7 T\xFCr offen":""),c+=`<button class="lockmini ${Ta(e)}" data-lock="${r}"><i></i><span>${e.state==="locked"?"Schloss \xF6ffnen":"Schloss anzeigen"}</span></button>`}i==="vacuum"&&(c+=`<div class="row">${a("vacuum.start","Start")}${a("vacuum.pause","Pause")}${a("vacuum.return_to_base","Zur Station")}</div>`),i==="lawn_mower"&&(c+=`<div class="row">${a("lawn_mower.start_mowing","M\xE4hen")}${a("lawn_mower.pause","Pause")}${a("lawn_mower.dock","Zur Station")}</div>`),i==="button"&&(c+=a("button.press","Ausl\xF6sen","active")),(i==="scene"||i==="script")&&(c+=a(`${i}.turn_on`,"Ausf\xFChren","active")),i==="valve"&&(c+=`<div class="row">${a("valve.open_valve","\xD6ffnen")}${a("valve.close_valve","Schlie\xDFen")}</div>`),i==="sensor"&&(u=`${e.state} ${n.unit_of_measurement||""}`),i==="binary_sensor"&&(u=["window","door","opening","garage_door"].includes(n.device_class)?l?"Offen":"Geschlossen":u);let m=`<ha-icon icon="${nt(di(t,e))}"></ha-icon>`,g=l?"on":"";return`<div class="device"><div class="head">${this.canCustomize?`<button class="eicon ${g}" data-iconfor="${r}" title="Symbol \xE4ndern" aria-label="Symbol von ${nt(n.friendly_name||t)} \xE4ndern">${m}</button>`:`<span class="eicon ${g}">${m}</span>`}<div class="ename"><b>${nt(n.friendly_name||t)}</b><small>${nt(u)}</small></div><button class="more" data-more="${r}" title="Alle Details">\u22EF</button></div>${c}</div>`}renderPanel(t=!1){let e=this.target;if((e?.nav==="settings"||e?.picker)&&!t||(this.panel.hidden=!e,e||this.root.querySelectorAll(".rail [data-nav]").forEach(l=>l.classList.toggle("active",l.dataset.nav==="home")),!e||!this.plan))return;let n=Nt(e.entity)==="lock"&&this._hass.states[e.entity],i=n&&this.panel.querySelector(".lockhero");if(!t&&i&&i.dataset.lockid===e.entity)return Hp(i,e.entity,this._hass,this.plan);let[r,a]=e.picker?["Symbol w\xE4hlen",L0(e.picker,this._hass.states,this.ui.icons)]:e.nav?this.navContent(e.nav):n?[n.attributes.friendly_name||"T\xFCrschloss",zp(e.entity,this._hass,this.plan)]:["Ger\xE4t",this.controls(e.entity)];this.root.querySelectorAll(".rail [data-nav]").forEach(l=>l.classList.toggle("active",l.dataset.nav===(e.nav||e.back?.nav||"home")));let o=this.panel.scrollTop;this.panel.innerHTML=`<div class="head title"><h3>${nt(r)}</h3>${e.picker&&e.back?`<button data-a="iconback" aria-label="Zur\xFCck">${Me("arrow-left")}</button>`:""}<button data-a="close" aria-label="Schlie\xDFen">\u2715</button></div>${a}`,this.panel.querySelectorAll('select[data-f="what"]').forEach(Ka),this.panel.scrollTop=o}click(t){let e=t.target.closest("button");if(!e||t.target.closest(".editor")||t.target.closest(".overlay"))return;let{vis:n,iconfor:i,seticon:r,iconsave:a,lock:o,lockact:l,sub:c,hide:u,tile:m,icon:g,i:p,a:f,floor:_,nav:h,act:d,fx:v,svc:M,id:w,value:T,more:S,alloff:y}=e.dataset;if(n)this.toggleVisible(n);else if(f==="roomedit")this.roomEdit=!this.roomEdit,this.openPanel(null),this.renderRoom();else if(i)this.openPanel({picker:i,back:this.target});else if(r!=null)(w!=="*"||confirm("Alle selbst gew\xE4hlten Symbole zur\xFCcksetzen?"))&&this.setIcon(w,r);else if(a){let E=fd(this.panel.querySelector("[data-iconname]").value),L=this.panel.querySelector(".ferr");E?this.setIcon(a,E):(L.textContent="Bitte einen g\xFCltigen Namen eintragen, z. B. mdi:flower-tulip.",L.hidden=!1)}else if(o)this.openPanel({entity:o});else if(l)this.lockAction(w,l);else if(c!=null)this.openPanel({nav:"settings",sub:c});else if(u)this.changeUi(E=>{E.hide[u]?delete E.hide[u]:E.hide[u]=!0}),this.renderPanel(!0);else if(m)this.tileClick(m,+p);else if(g)this.panel.querySelector('[data-f="icon"]').value=g,this.panel.querySelectorAll("[data-icon]").forEach(E=>E.classList.toggle("active",E===e));else if(f==="back")this.closeRoom();else if(h==="home")this.openPanel(null),this.roomView?this.closeRoom():this.view?.frame(!1);else if(h)this.openPanel({nav:h});else if(v&&this.view){this.view.fx[v]=!this.view.fx[v];try{localStorage.setItem("grundriss-3d-fx",JSON.stringify(this.view.fx))}catch{}this.update(),this.renderPanel(!0)}else if(d!=null)this.runAction(this.dash.actions[+d]);else if(_!=null)this.floorIndex=+_,this.target=null,this.update(!0);else if(S)this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:S}}));else if(y)this.call("light","turn_off",y.split(","));else if(M){let[E,L]=M.split("."),I=T==null?{}:L==="set_temperature"?{temperature:+T}:{hvac_mode:T};this.call(E,L,w,I)}else if(f==="iconback")this.openPanel(this.target.back);else if(f==="close")this.openPanel(null);else if(f==="mode"&&this.view){let E={auto:"day",day:"night",night:"auto"}[this.view.mode];this.view.mode=E,this.update(),this.renderPanel(!0)}else f==="reset"?this.view?.frame(!1):f==="top"?this.view?.frame(!0):f==="walls"&&this.view?(this.view.wallHeight=this.view.wallHeight>2?1.4:2.5,this.update()):f==="edit"&&this.edit()}async lockAction(t,e){let n=this.panel.querySelector(".lockhero");if(e==="lock"&&Aa(t,this._hass,this.plan).open&&!confirm("Die T\xFCr steht offen. Trotzdem verriegeln?"))return;let i=n?.querySelector(".lcode"),r=i?.value;if(i&&!r)return i.focus(),this.toast("Bitte zuerst den Code eingeben.");n?.classList.add("busy"),await this.call("lock",e,t,r?{code:r}:{}),i&&(i.value=""),n?.classList.remove("busy")}change(t){if(t.target.dataset.unlock){let l=+t.target.value>=95;t.target.value=0,t.target.parentElement.style.setProperty("--p",0),l&&this.lockAction(t.target.dataset.unlock,t.target.dataset.open?"open":"unlock");return}if(t.target.dataset.f==="what"){this.panel.querySelector(".snap").hidden=t.target.value!=="snapshot";return}let{svc:e,param:n,id:i}=t.target.dataset;if(!e)return;let[r,a]=e.split("."),o=t.target.value;n==="rgb_color"?o=[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)):n==="volume_level"?o=o/100:n!=="source"&&(o=+o),this.call(r,a,i,{[n]:o})}edit(){if(this.editor||!this.plan)return;this.roomView=null,this.openPanel(null),this.view?.stop();let t=()=>{this.editor.destroy(),this.editor=null,this.view?.start(),this.update(!0)};this.editor=new kc(this.wrap,{plan:this.plan,floor:this.floorIndex,hass:this._hass,onCancel:t,onSave:async(e,n)=>{try{let i=await this.save(e);this.plan=e,this.floorIndex=n,t(),this.toast(i)}catch(i){alert(`Speichern fehlgeschlagen: ${i.message||i}
Dein Entwurf bleibt offen \u2013 mit "Export" kannst du ihn sichern.`)}}})}};customElements.get("grundriss-3d-card")||customElements.define("grundriss-3d-card",Ju);window.customCards=window.customCards||[];window.customCards.push({type:"grundriss-3d-card",name:"3D-Grundriss",description:"Wohnung als 3D-Modell mit Steuerung aller Ger\xE4te"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
