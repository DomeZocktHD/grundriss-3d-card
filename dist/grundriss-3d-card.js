var Ln={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Dn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yd=0,Kc=1,vd=2;var Xr=1,bd=2,Vs=3,Nn=0,si=1,we=2,es=0,Ws=1,Jc=2,jc=3,Qc=4,Md=5;var is=100,Sd=101,wd=102,Ed=103,Td=104,Ad=200,Rd=201,Cd=202,Pd=203,th=204,eh=205,Id=206,Ld=207,Dd=208,Nd=209,Ud=210,Fd=211,Od=212,kd=213,Bd=214,lo=0,co=1,ho=2,Rs=3,uo=4,fo=5,po=6,mo=7,qo=0,zd=1,Hd=2,Ji=0,ih=1,nh=2,sh=3,rh=4,ah=5,oh=6,lh=7;var ch=300,mn=301,Un=302,$r=303,qr=304,Cs=1e3,$i=1001,go=1002,Ae=1003,Yo=1004;var hh=1005;var ii=1006,Gd=1007;var ns=1008;var ci=1009,uh=1010,dh=1011,Xs=1012,Zo=1013,Fi=1014,wi=1015,Oi=1016,Ko=1017,Jo=1018,ss=1020,fh=35902,ph=35899,mh=1021,gh=1022,ki=1023,Zi=1026,ji=1027,xh=1028,jo=1029,Fn=1030,Qo=1031;var tl=1033,Yr=33776,Zr=33777,Kr=33778,Jr=33779,el=35840,il=35841,nl=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,jr=37490,hl=37491,ul=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,xl=37814,_l=37815,yl=37816,vl=37817,bl=37818,Ml=37819,Sl=37820,wl=37821,El=36492,Tl=36494,Al=36495,Rl=36283,Cl=36284,Qr=36285,Pl=36286;var pr=2300,xo=2301,ao=2302,Oc=2303,kc=2400,Bc=2401,zc=2402;var Vd=3200;var Il=0,Wd=1,gn="",Ee="srgb",mr="srgb-linear",gr="linear",pe="srgb";var oo=7680;var Xd=519,$d=512,qd=513,Yd=514,_h=515,Zd=516,Kd=517,yh=518,vh=519,bh=35044;var Mh="300 es",Mi=2e3,Ps=2001;function Up(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fp.Float16Array=Float16Array);function Op(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jd(){let s=xr("canvas");return s.style.display="block",s}var Cu={},Is=null;function _r(...s){let t="THREE."+s.shift();Is?Is("log",t,...s):console.log(t,...s)}function jd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ot(...s){s=jd(s);let t="THREE."+s.shift();if(Is)Is("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ft(...s){s=jd(s);let t="THREE."+s.shift();if(Is)Is("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function qi(...s){let t=s.join(" ");t in Cu||(Cu[t]=!0,Ot(...s))}function Qd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var tf={[lo]:lo,[ho]:po,[uo]:uo,[Rs]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:Rs},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Ts=Math.PI/180,Ls=180/Math.PI;function xn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function Sh(s,t){return(s%t+t)%t}function kp(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Bp(s,t,e){return s!==t?(e-s)/(t-s):0}function ur(s,t,e){return(1-e)*s+e*t}function zp(s,t,e,i){return ur(s,t,1-Math.exp(-e*i))}function Hp(s,t=1){return t-Math.abs(Sh(s,t*2)-t)}function Gp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Vp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Wp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Xp(s,t){return s+Math.random()*(t-s)}function $p(s){return s*(.5-Math.random())}function qp(s){s!==void 0&&(Pu=s);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yp(s){return s*Ts}function Zp(s){return s*Ls}function Kp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Jp(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ta(s){return Math.pow(2,Math.floor(Math.log2(s)))}function jp(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),f=a((t+i)/2),m=r((t-i)/2),p=a((t-i)/2),u=r((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":s.set(o*f,l*m,l*p,o*c);break;case"YZY":s.set(l*p,o*f,l*m,o*c);break;case"ZXZ":s.set(l*m,l*p,o*f,o*c);break;case"XZX":s.set(o*f,l*g,l*u,o*c);break;case"YXY":s.set(l*u,o*f,l*g,o*c);break;case"ZYZ":s.set(l*g,l*u,o*f,o*c);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ll(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Eh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Th={DEG2RAD:Ts,RAD2DEG:Ls,generateUUID:xn,clamp:Zt,euclideanModulo:Sh,mapLinear:kp,inverseLerp:Bp,lerp:ur,damp:zp,pingpong:Hp,smoothstep:Gp,smootherstep:Vp,randInt:Wp,randFloat:Xp,randFloatSpread:$p,seededRandom:qp,degToRad:Yp,radToDeg:Zp,isPowerOfTwo:Kp,ceilPowerOfTwo:Jp,floorPowerOfTwo:ta,setQuaternionFromProperEuler:jp,normalize:Eh,denormalize:wh},Q=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],f=i[n+2],m=i[n+3],p=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(m!==_||l!==p||c!==u||f!==g){let h=l*p+c*u+f*g+m*_;h<0&&(p=-p,u=-u,g=-g,_=-_,h=-h);let d=1-o;if(h<.9995){let y=Math.acos(h),M=Math.sin(y);d=Math.sin(d*y)/M,o=Math.sin(o*y)/M,l=l*d+p*o,c=c*d+u*o,f=f*d+g*o,m=m*d+_*o}else{l=l*d+p*o,c=c*d+u*o,f=f*d+g*o,m=m*d+_*o;let y=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=y,c*=y,f*=y,m*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],f=i[n+3],m=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+f*m+l*u-c*p,t[e+1]=l*g+f*p+c*m-o*u,t[e+2]=c*g+f*u+o*p-l*m,t[e+3]=f*g-o*m-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(n/2),m=o(r/2),p=l(i/2),u=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=p*f*m+c*u*g,this._y=c*u*m-p*f*g,this._z=c*f*g+p*u*m,this._w=c*f*m-p*u*g;break;case"YXZ":this._x=p*f*m+c*u*g,this._y=c*u*m-p*f*g,this._z=c*f*g-p*u*m,this._w=c*f*m+p*u*g;break;case"ZXY":this._x=p*f*m-c*u*g,this._y=c*u*m+p*f*g,this._z=c*f*g+p*u*m,this._w=c*f*m-p*u*g;break;case"ZYX":this._x=p*f*m-c*u*g,this._y=c*u*m+p*f*g,this._z=c*f*g-p*u*m,this._w=c*f*m+p*u*g;break;case"YZX":this._x=p*f*m+c*u*g,this._y=c*u*m+p*f*g,this._z=c*f*g-p*u*m,this._w=c*f*m-p*u*g;break;case"XZY":this._x=p*f*m-c*u*g,this._y=c*u*m-p*f*g,this._z=c*f*g+p*u*m,this._w=c*f*m+p*u*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],m=e[10],p=i+o+m;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-n)*u}else if(i>o&&i>m){let u=2*Math.sqrt(1+i-o-m);this._w=(f-l)/u,this._x=.25*u,this._y=(n+a)/u,this._z=(r+c)/u}else if(o>m){let u=2*Math.sqrt(1+o-i-m);this._w=(r-c)/u,this._x=(n+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+m-i-o);this._w=(a-n)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+n*c-r*l,this._y=n*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-n*o,this._w=a*f-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),f=2*(o*e-r*n),m=2*(r*i-a*e);return this.x=e+l*c+a*m-o*f,this.y=i+l*f+o*c-r*m,this.z=n+l*m+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new L,Iu=new fi,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=n,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],m=i[7],p=i[2],u=i[5],g=i[8],_=n[0],h=n[3],d=n[6],y=n[1],M=n[4],b=n[7],E=n[2],v=n[5],x=n[8];return r[0]=a*_+o*y+l*E,r[3]=a*h+o*M+l*v,r[6]=a*d+o*b+l*x,r[1]=c*_+f*y+m*E,r[4]=c*h+f*M+m*v,r[7]=c*d+f*b+m*x,r[2]=p*_+u*y+g*E,r[5]=p*h+u*M+g*v,r[8]=p*d+u*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*r*f+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],m=f*a-o*c,p=o*l-f*r,u=c*r-a*l,g=e*m+i*p+n*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=m*_,t[1]=(n*c-f*i)*_,t[2]=(o*i-n*a)*_,t[3]=p*_,t[4]=(f*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new Xt,Lu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let s={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(n.r=cn(n.r),n.g=cn(n.g),n.b=cn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(n.r=As(n.r),n.g=As(n.g),n.b=As(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gn?gr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[mr]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),s}var re=Qp();function cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cs,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=xr("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=cn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cn(e[i]/255)*255):e[i]=cn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(uc(n[a].image)):r.push(uc(n[a]))}else r=uc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function uc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_o.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var em=0,dc=new L,ni=class s extends Di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=$i,n=$i,r=ii,a=ns,o=ki,l=ci,c=s.DEFAULT_ANISOTROPY,f=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=xn(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=ch;ni.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],f=l[4],m=l[8],p=l[1],u=l[5],g=l[9],_=l[2],h=l[6],d=l[10];if(Math.abs(f-p)<.01&&Math.abs(m-_)<.01&&Math.abs(g-h)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+_)<.1&&Math.abs(g+h)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(u+1)/2,E=(d+1)/2,v=(f+p)/4,x=(m+_)/4,w=(g+h)/4;return M>b&&M>E?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=v/i,r=x/i):b>E?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=v/n,r=w/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=x/r,n=w/r),this.set(i,n,r,e),this}let y=Math.sqrt((h-g)*(h-g)+(m-_)*(m-_)+(p-f)*(p-f));return Math.abs(y)<.001&&(y=1),this.x=(h-g)/y,this.y=(m-_)/y,this.z=(p-f)/y,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ni({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends yo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yr=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,f,m,p,u,g,_,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,f,m,p,u,g,_,h)}set(t,e,i,n,r,a,o,l,c,f,m,p,u,g,_,h){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=f,d[10]=m,d[14]=p,d[3]=u,d[7]=g,d[11]=_,d[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=a*f,u=a*m,g=o*f,_=o*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=u+g*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*f,u=l*m,g=c*f,_=c*m;e[0]=p+_*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*m,e[5]=a*f,e[9]=-o,e[2]=u*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*f,u=l*m,g=c*f,_=c*m;e[0]=p-_*o,e[4]=-a*m,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*f,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*f,u=a*m,g=o*f,_=o*m;e[0]=l*f,e[4]=g*c-u,e[8]=p*c+_,e[1]=l*m,e[5]=_*c+p,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,g=o*l,_=o*c;e[0]=l*f,e[4]=_-p*m,e[8]=g*m+u,e[1]=m,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=u*m+g,e[10]=p-_*m}else if(t.order==="XZY"){let p=a*l,u=a*c,g=o*l,_=o*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=p*m+_,e[5]=a*f,e[9]=u*m-g,e[2]=g*m-u,e[6]=o*f,e[10]=_*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,nm)}lookAt(t,e,i){let n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),yn.crossVectors(i,ui),yn.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),yn.crossVectors(i,ui)),yn.normalize(),Ma.crossVectors(ui,yn),n[0]=yn.x,n[4]=Ma.x,n[8]=ui.x,n[1]=yn.y,n[5]=Ma.y,n[9]=ui.y,n[2]=yn.z,n[6]=Ma.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],m=i[5],p=i[9],u=i[13],g=i[2],_=i[6],h=i[10],d=i[14],y=i[3],M=i[7],b=i[11],E=i[15],v=n[0],x=n[4],w=n[8],I=n[12],C=n[1],N=n[5],z=n[9],O=n[13],S=n[2],R=n[6],F=n[10],U=n[14],X=n[3],V=n[7],J=n[11],at=n[15];return r[0]=a*v+o*C+l*S+c*X,r[4]=a*x+o*N+l*R+c*V,r[8]=a*w+o*z+l*F+c*J,r[12]=a*I+o*O+l*U+c*at,r[1]=f*v+m*C+p*S+u*X,r[5]=f*x+m*N+p*R+u*V,r[9]=f*w+m*z+p*F+u*J,r[13]=f*I+m*O+p*U+u*at,r[2]=g*v+_*C+h*S+d*X,r[6]=g*x+_*N+h*R+d*V,r[10]=g*w+_*z+h*F+d*J,r[14]=g*I+_*O+h*U+d*at,r[3]=y*v+M*C+b*S+E*X,r[7]=y*x+M*N+b*R+E*V,r[11]=y*w+M*z+b*F+E*J,r[15]=y*I+M*O+b*U+E*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],m=t[6],p=t[10],u=t[14],g=t[3],_=t[7],h=t[11],d=t[15],y=l*u-c*p,M=o*u-c*m,b=o*p-l*m,E=a*u-c*f,v=a*p-l*f,x=a*m-o*f;return e*(_*y-h*M+d*b)-i*(g*y-h*E+d*v)+n*(g*M-_*E+d*x)-r*(g*b-_*v+h*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-i*(r*f-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],m=t[9],p=t[10],u=t[11],g=t[12],_=t[13],h=t[14],d=t[15],y=e*o-i*a,M=e*l-n*a,b=e*c-r*a,E=i*l-n*o,v=i*c-r*o,x=n*c-r*l,w=f*_-m*g,I=f*h-p*g,C=f*d-u*g,N=m*h-p*_,z=m*d-u*_,O=p*d-u*h,S=y*O-M*z+b*N+E*C-v*I+x*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=(o*O-l*z+c*N)*R,t[1]=(n*z-i*O-r*N)*R,t[2]=(_*x-h*v+d*E)*R,t[3]=(p*v-m*x-u*E)*R,t[4]=(l*C-a*O-c*I)*R,t[5]=(e*O-n*C+r*I)*R,t[6]=(h*b-g*x-d*M)*R,t[7]=(f*x-p*b+u*M)*R,t[8]=(a*z-o*C+c*w)*R,t[9]=(i*C-e*z-r*w)*R,t[10]=(g*v-_*b+d*y)*R,t[11]=(m*b-f*v-u*y)*R,t[12]=(o*I-a*N-l*w)*R,t[13]=(e*N-i*I+n*w)*R,t[14]=(_*M-g*E-h*y)*R,t[15]=(f*E-m*M+p*y)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,f*o+i,f*l-n*a,0,c*l-n*o,f*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,m=o+o,p=r*c,u=r*f,g=r*m,_=a*f,h=a*m,d=o*m,y=l*c,M=l*f,b=l*m,E=i.x,v=i.y,x=i.z;return n[0]=(1-(_+d))*E,n[1]=(u+b)*E,n[2]=(g-M)*E,n[3]=0,n[4]=(u-b)*v,n[5]=(1-(p+d))*v,n[6]=(h+y)*v,n[7]=0,n[8]=(g+M)*x,n[9]=(h-y)*x,n[10]=(1-(p+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=hs.set(n[0],n[1],n[2]).length(),o=hs.set(n[4],n[5],n[6]).length(),l=hs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ci.copy(this);let c=1/a,f=1/o,m=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=f,Ci.elements[5]*=f,Ci.elements[6]*=f,Ci.elements[8]*=m,Ci.elements[9]*=m,Ci.elements[10]*=m,e.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Mi,l=!1){let c=this.elements,f=2*r/(e-t),m=2*r/(i-n),p=(e+t)/(e-t),u=(i+n)/(i-n),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Mi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ps)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Mi,l=!1){let c=this.elements,f=2/(e-t),m=2/(i-n),p=-(e+t)/(e-t),u=-(i+n)/(i-n),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Mi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ps)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},hs=new L,Ci=new me,im=new L(0,0,0),nm=new L(1,1,1),yn=new L,Ma=new L,ui=new L,Nu=new me,Uu=new fi,hn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],f=n[9],m=n[2],p=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,Fu=new L,us=new fi,sn=new me,Sa=new L,ir=new L,rm=new L,am=new fi,Ou=new L(1,0,0),ku=new L(0,1,0),Bu=new L(0,0,1),zu={type:"added"},om={type:"removed"},ds={type:"childadded",child:null},fc={type:"childremoved",child:null},pc=!0,mc=!0,ke=class s extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new hn,i=new fi,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new me},normalMatrix:{value:new Xt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(ir,Sa,this.up):sn.lookAt(Sa,ir,this.up),this.quaternion.setFromRotationMatrix(sn),n&&(sn.extractRotation(n.matrixWorld),us.setFromRotationMatrix(sn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),ds.child=t,this.dispatchEvent(ds),ds.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),m=a(t.shapes),p=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=t}};ke.DEFAULT_UP=new L(0,1,0);var de=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let h=e.getJointPose(_,i),d=this._getHandJoint(c,_);h!==null&&(d.matrix.fromArray(h.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=h.radius),d.visible=h!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=f.position.distanceTo(m.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new de;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function gc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=re.workingColorSpace){if(t=Sh(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=gc(a,r,t+1/3),this.g=gc(a,r,t),this.b=gc(a,r,t-1/3)}return re.colorSpaceToWorking(this,n),this}setStyle(t,e=Ee){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let i=ef[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cn(t.r),this.g=cn(t.g),this.b=cn(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return re.workingToColorSpace(Ke.copy(this),t),Math.round(Zt(Ke.r*255,0,255))*65536+Math.round(Zt(Ke.g*255,0,255))*256+Math.round(Zt(Ke.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Ke.copy(this),e);let i=Ke.r,n=Ke.g,r=Ke.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=f<=.5?m/(a+o):m/(2-a-o),a){case i:l=(n-r)/m+(n<r?6:0);break;case n:l=(r-i)/m+2;break;case r:l=(i-n)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Ee){re.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,n=Ke.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Gn),Pi.s===0&&(Pi.h=Gn.h),Gn.s===0&&(Gn.h=Pi.h);let i=ur(Pi.h,Gn.h,e),n=ur(Pi.s,Gn.s,e),r=ur(Pi.l,Gn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Lt;Lt.NAMES=ef;var qn=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new L,rn=new L,xc=new L,an=new L,fs=new L,ps=new L,Hu=new L,_c=new L,yc=new L,vc=new L,bc=new ve,Mc=new ve,Sc=new ve,Yn=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ii.subVectors(t,e),n.cross(Ii);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ii.subVectors(n,e),rn.subVectors(i,e),xc.subVectors(t,e);let a=Ii.dot(Ii),o=Ii.dot(rn),l=Ii.dot(xc),c=rn.dot(rn),f=rn.dot(xc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,u=(c*l-o*f)*p,g=(a*f-o*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,an.x),l.addScaledVector(a,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return bc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),bc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,i),Sc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(bc,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(t,e,i,n){return Ii.subVectors(i,e),rn.subVectors(t,e),Ii.cross(rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Ii.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;fs.subVectors(n,i),ps.subVectors(r,i),_c.subVectors(t,i);let l=fs.dot(_c),c=ps.dot(_c);if(l<=0&&c<=0)return e.copy(i);yc.subVectors(t,n);let f=fs.dot(yc),m=ps.dot(yc);if(f>=0&&m<=f)return e.copy(n);let p=l*m-f*c;if(p<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(i).addScaledVector(fs,a);vc.subVectors(t,r);let u=fs.dot(vc),g=ps.dot(vc);if(g>=0&&u<=g)return e.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ps,o);let h=f*g-u*m;if(h<=0&&m-f>=0&&u-g>=0)return Hu.subVectors(r,n),o=(m-f)/(m-f+(u-g)),e.copy(n).addScaledVector(Hu,o);let d=1/(h+_+p);return a=_*d,o=p*d,e.copy(i).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(nr),Ea.subVectors(this.max,nr),ms.subVectors(t.a,nr),gs.subVectors(t.b,nr),xs.subVectors(t.c,nr),!wc(cm,ms,gs,xs,Ea)))return!1;vn.subVectors(gs,ms),bn.subVectors(xs,gs),Vn.subVectors(ms,xs);let e=[0,-vn.z,vn.y,0,-bn.z,bn.y,0,-Vn.z,Vn.y,vn.z,0,-vn.x,bn.z,0,-bn.x,Vn.z,0,-Vn.x,-vn.y,vn.x,0,-bn.y,bn.x,0,-Vn.y,Vn.x,0];return wc(e,ms,gs,xs,Ea)?(Ta.crossVectors(vn,bn),e=[Ta.x,Ta.y,Ta.z],wc(e,ms,gs,xs,Ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},on=[new L,new L,new L,new L,new L,new L,new L,new L],Li=new L,wa=new mi,ms=new L,gs=new L,xs=new L,vn=new L,bn=new L,Vn=new L,nr=new L,Ea=new L,Ta=new L,Wn=new L,cm=[1,0,0,0,1,0,0,0,1];function wc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Wn.fromArray(s,r);let o=n.x*Math.abs(Wn.x)+n.y*Math.abs(Wn.y)+n.z*Math.abs(Wn.z),l=t.dot(Wn),c=e.dot(Wn),f=i.dot(Wn);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ue=new L,Aa=new Q,hm=0,Je=class extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bh,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=t!==void 0?Ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eh(t,this.array)}};var vr=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var br=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},um=new mi,sr=new L,Ec=new L,Sn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):um.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(sr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Ec)),this.expandByPoint(sr.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dm=0,bi=new me,Tc=new ke,_s=new L,di=new mi,rr=new mi,Wi=new L,Ra=new L,Ca=new L,ce=class s extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Up(t)?br:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Ra.addVectors(this.boundingBox.min,di.min),Ca.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Ra),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ra.addVectors(di.min,rr.min),Ca.addVectors(di.max,rr.max),di.expandByPoint(Ra),di.expandByPoint(Ca)):(di.expandByPoint(rr.min),di.expandByPoint(rr.max))}di.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Wi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Wi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Wi.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Wi.add(_s)),n=Math.max(n,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new L,l[I]=new L;let f=new L,m=new L,p=new L,u=new Q,g=new Q,_=new Q,h=new L,d=new L;function y(I,C,N){c[I]=c[C]=c[N]=1,f.fromBufferAttribute(i,I),m.fromBufferAttribute(i,C),p.fromBufferAttribute(i,N),u.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,N),m.sub(f),p.sub(f),g.sub(u),_.sub(u);let z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(h.copy(m).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(z),d.copy(p).multiplyScalar(g.x).addScaledVector(m,-_.x).multiplyScalar(z),o[I].add(h),o[C].add(h),o[N].add(h),l[I].add(d),l[C].add(d),l[N].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,C=M.length;I<C;++I){let N=M[I],z=N.start,O=N.count;for(let S=z,R=Math.min(t.count,z+O);S<R;S+=3)y(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let b=new L,E=new L,v=new L,x=new L;function w(I){v.fromBufferAttribute(n,I),x.copy(v);let C=o[I];b.copy(C),b.sub(v.multiplyScalar(v.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),E.crossVectors(x,C);let z=E.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,z)}for(let I=0,C=i.count;I<C;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,f=new L,m=new L;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),_=t.getX(p+1),h=t.getX(p+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,h),f.subVectors(a,r),m.subVectors(n,r),f.cross(m),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,h),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)n.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),f.subVectors(a,r),m.subVectors(n,r),f.cross(m),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,m=o.normalized,p=new c.constructor(l.length*f),u=0,g=0;for(let _=0,h=l.length;_<h;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*f;for(let d=0;d<f;d++)p[g++]=c[u++]}return new Je(p,f,m)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,m=c.length;f<m;f++){let p=c[f],u=t(p,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,p=c.length;m<p;m++){let u=c[m];f.push(u.toJSON(t.data))}f.length>0&&(n[l]=f,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let f=n[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],m=r[c];for(let p=0,u=m.length;p<u;p++)f.push(m[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Gu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=xn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ti=new L,Mr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Ll(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eh(t,this.data.array)}},Ac=new L,fm=new L,pm=new Xt,ei=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ac.subVectors(i,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ac),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pm.getNormalMatrix(t),n=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,Ni=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=Ws,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Q().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},un=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ys,ar=new L,vs=new L,bs=new L,Ms=new Q,or=new Q,nf=new me,Pa=new L,lr=new L,Ia=new L,Vu=new Q,Rc=new Q,Wu=new Q,wn=class extends ke{constructor(t=new un){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bo(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Mr(i,3,0,!1)),ys.setAttribute("uv",new Mr(i,2,3,!1))}this.geometry=ys,this.material=t,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-bs.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;La(Pa.set(-.5,-.5,0),bs,a,vs,n,r),La(lr.set(.5,-.5,0),bs,a,vs,n,r),La(Ia.set(.5,.5,0),bs,a,vs,n,r),Vu.set(0,0),Rc.set(1,0),Wu.set(1,1);let o=t.ray.intersectTriangle(Pa,lr,Ia,!1,ar);if(o===null&&(La(lr.set(-.5,.5,0),bs,a,vs,n,r),Rc.set(0,1),o=t.ray.intersectTriangle(Pa,Ia,lr,!1,ar),o===null))return;let l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:Yn.getInterpolation(ar,Pa,lr,Ia,Vu,Rc,Wu,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function La(s,t,e,i,n,r){Ms.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(or.x=r*Ms.x-n*Ms.y,or.y=n*Ms.x+r*Ms.y):or.copy(Ms),s.copy(t),s.x+=or.x,s.y+=or.y,s.applyMatrix4(nf)}var ln=new L,Cc=new L,Da=new L,Na=new L,dn=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Cc.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Na.copy(this.origin).sub(Cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Da),o=Na.dot(this.direction),l=-Na.dot(Da),c=Na.lengthSq(),f=Math.abs(1-a*a),m,p,u,g;if(f>0)if(m=a*l-o,p=a*o-l,g=r*f,m>=0)if(p>=-g)if(p<=g){let _=1/f;m*=_,p*=_,u=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;else p<=-g?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+p*(p+2*l)+c):p<=g?(m=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+p*(p+2*l)+c);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),n&&n.copy(Cc).addScaledVector(Da,p),u}intersectSphere(t,e){if(t.radius<0)return null;ln.subVectors(t.center,this.origin);let i=ln.dot(this.direction),n=ln.dot(ln)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,n=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,n=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,a=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,a=(t.min.y-p.y)*f),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),m>=0?(o=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(o=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,m=t.x-a.x,p=t.y-a.y,u=t.z-a.z,g=e.x-a.x,_=e.y-a.y,h=e.z-a.z,d=i.x-a.x,y=i.y-a.y,M=i.z-a.z,b=Math.abs(l),E=Math.abs(c),v=Math.abs(f),x,w,I,C,N,z,O,S,R,F,U,X;if(b>=E&&b>=v?(I=l,z=m,R=g,X=d,l>=0?(x=c,w=f,C=p,N=u,O=_,S=h,F=y,U=M):(x=f,w=c,C=u,N=p,O=h,S=_,F=M,U=y)):E>=v?(I=c,z=p,R=_,X=y,c>=0?(x=f,w=l,C=u,N=m,O=h,S=g,F=M,U=d):(x=l,w=f,C=m,N=u,O=g,S=h,F=d,U=M)):(I=f,z=u,R=h,X=M,f>=0?(x=l,w=c,C=m,N=p,O=g,S=_,F=d,U=y):(x=c,w=l,C=p,N=m,O=_,S=g,F=y,U=d)),I===0)return null;let V=x/I,J=w/I,at=1/I,Mt=C-V*z,zt=N-J*z,Y=O-V*R,gt=S-J*R,Et=F-V*X,Nt=U-J*X,xt=Et*gt-Nt*Y,Ut=Mt*Nt-zt*Et,be=Y*zt-gt*Mt;if(n){if(xt<0||Ut<0||be<0)return null}else if((xt<0||Ut<0||be<0)&&(xt>0||Ut>0||be>0))return null;let kt=xt+Ut+be;if(kt===0)return null;let Qt=at*(xt*z+Ut*R+be*X);return(kt>0?Qt<0:Qt>0)?null:this.at(Qt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xu=new me,Xn=new dn,Ua=new Sn,$u=new L,Fa=new L,Oa=new L,ka=new L,qu=new L,Yu=new L,Zu=new L,Ba=new Q,za=new Q,Ha=new Q,Pc=new ve,Ga=new ve,Ku=new L,Va=new L,oe=class extends ke{constructor(t=new ce,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ga.setScalar(0);for(let c=0,f=a.length;c<f;c++){let m=l[c];m!==0&&(Pc.fromBufferAttribute(a[c],e),o?Ga.addScaledVector(Pc,m):Ga.addScaledVector(Pc.sub(i),m))}i.add(Ga)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(r),Xn.copy(t.ray).recast(t.near),!(Ua.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Ua,$u)===null||Xn.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(Xu.copy(r).invert(),Xn.copy(t.ray).applyMatrix4(Xu),!(i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let h=p[g],d=a[h.materialIndex],y=Math.max(h.start,u.start),M=Math.min(o.count,Math.min(h.start+h.count,u.start+u.count));for(let b=y,E=M;b<E;b+=3){let v=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);n=Wa(this,d,t,i,c,f,m,v,x,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=h.materialIndex,e.push(n))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let h=g,d=_;h<d;h+=3){let y=o.getX(h),M=o.getX(h+1),b=o.getX(h+2);n=Wa(this,a,t,i,c,f,m,y,M,b),n&&(n.faceIndex=Math.floor(h/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let h=p[g],d=a[h.materialIndex],y=Math.max(h.start,u.start),M=Math.min(l.count,Math.min(h.start+h.count,u.start+u.count));for(let b=y,E=M;b<E;b+=3){let v=b,x=b+1,w=b+2;n=Wa(this,d,t,i,c,f,m,v,x,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=h.materialIndex,e.push(n))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let h=g,d=_;h<d;h+=3){let y=h,M=h+1,b=h+2;n=Wa(this,a,t,i,c,f,m,y,M,b),n&&(n.faceIndex=Math.floor(h/3),e.push(n))}}}};function gm(s,t,e,i,n,r,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Nn,o),l===null)return null;Va.copy(o),Va.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:s}}function Wa(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Fa),s.getVertexAttribute("position",l,Oa),s.getVertexAttribute("position",c,ka);let f=gm(s,t,e,i,Fa,Oa,ka,Ku);if(f){let m=new L;Yn.getBarycoord(Ku,Fa,Oa,ka,m),n&&(s.getVertexAttribute("uv",o,Ba),s.getVertexAttribute("uv",l,za),s.getVertexAttribute("uv",c,Ha),f.uv=new Q().addScaledVector(Ba,m.x).addScaledVector(za,m.y).addScaledVector(Ha,m.z)),r&&(s.getVertexAttribute("uv1",o,Ba),s.getVertexAttribute("uv1",l,za),s.getVertexAttribute("uv1",c,Ha),f.uv1=new Q().addScaledVector(Ba,m.x).addScaledVector(za,m.y).addScaledVector(Ha,m.z)),a&&(s.getVertexAttribute("normal",o,qu),s.getVertexAttribute("normal",l,Yu),s.getVertexAttribute("normal",c,Zu),f.normal=new L().addScaledVector(qu,m.x).addScaledVector(Yu,m.y).addScaledVector(Zu,m.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new L,materialIndex:0};Yn.getNormal(Fa,Oa,ka,p.normal),f.face=p,f.barycoord=m}return f}var Mo=class extends ni{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ae,f=Ae,m,p){super(null,a,o,l,c,f,n,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=new Sn,xm=new Q(.5,.5),Xa=new L,En=class{constructor(t=new ei,e=new ei,i=new ei,n=new ei,r=new ei,a=new ei){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],m=r[5],p=r[6],u=r[7],g=r[8],_=r[9],h=r[10],d=r[11],y=r[12],M=r[13],b=r[14],E=r[15];if(n[0].setComponents(c-a,u-f,d-g,E-y).normalize(),n[1].setComponents(c+a,u+f,d+g,E+y).normalize(),n[2].setComponents(c+o,u+m,d+_,E+M).normalize(),n[3].setComponents(c-o,u-m,d-_,E-M).normalize(),i)n[4].setComponents(l,p,h,b).normalize(),n[5].setComponents(c-l,u-p,d-h,E-b).normalize();else if(n[4].setComponents(c-l,u-p,d-h,E-b).normalize(),e===Mi)n[5].setComponents(c+l,u+p,d+h,E+b).normalize();else if(e===Ps)n[5].setComponents(l,p,h,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){$n.center.set(0,0,0);let e=xm.distanceTo(t.center);return $n.radius=.7071067811865476+e,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Xa.x=n.normal.x>0?t.max.x:t.min.x,Xa.y=n.normal.y>0?t.max.y:t.min.y,Xa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new me,So=class s{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new En),i[n].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new En),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var oi=class extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wo=new L,Eo=new L,ju=new me,cr=new dn,$a=new Sn,Ic=new L,Qu=new L,fn=class extends ke{constructor(t=new ce,e=new oi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)wo.fromBufferAttribute(e,n-1),Eo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=wo.distanceTo(Eo);t.setAttribute("lineDistance",new qt(i,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(n),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;ju.copy(n).invert(),cr.copy(t.ray).applyMatrix4(ju);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,p=i.attributes.position;if(f!==null){let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=u,h=g-1;_<h;_+=c){let d=f.getX(_),y=f.getX(_+1),M=qa(this,t,cr,l,d,y,_);M&&e.push(M)}if(this.isLineLoop){let _=f.getX(g-1),h=f.getX(u),d=qa(this,t,cr,l,_,h,g-1);d&&e.push(d)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=u,h=g-1;_<h;_+=c){let d=qa(this,t,cr,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=qa(this,t,cr,l,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qa(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(wo.fromBufferAttribute(o,n),Eo.fromBufferAttribute(o,r),e.distanceSqToSegment(wo,Eo,Ic,Qu)>i)return;Ic.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ic);if(!(c<t.near||c>t.far))return{distance:c,point:Qu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var td=new L,ed=new L,Tn=class extends fn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)td.fromBufferAttribute(e,n),ed.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+td.distanceTo(ed);t.setAttribute("lineDistance",new qt(i,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sr=class extends fn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},id=new me,Hc=new dn,Ya=new Sn,Za=new L,wr=class extends ke{constructor(t=new ce,e=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(n),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;id.copy(n).invert(),Hc.copy(t.ray).applyMatrix4(id);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,m=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=p,_=u;g<_;g++){let h=c.getX(g);Za.fromBufferAttribute(m,h),nd(Za,h,l,n,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(m.count,a.start+a.count);for(let g=p,_=u;g<_;g++)Za.fromBufferAttribute(m,g),nd(Za,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nd(s,t,e,i,n,r,a){let o=Hc.distanceSqToPoint(s);if(o<e){let l=new L;Hc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends ni{constructor(t=[],e=mn,i,n,r,a,o,l,c,f){super(t,e,i,n,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ki=class extends ni{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pn=class extends ni{constructor(t,e,i=Fi,n,r,a,o=Ae,l=Ae,c,f=Zi,m=1){if(f!==Zi&&f!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,n,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends pn{constructor(t,e=Fi,i=mn,n,r,a=Ae,o=Ae,l,c=Zi){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,i,n,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class s extends ce{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],m=[],p=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2));function g(_,h,d,y,M,b,E,v,x,w,I){let C=b/x,N=E/w,z=b/2,O=E/2,S=v/2,R=x+1,F=w+1,U=0,X=0,V=new L;for(let J=0;J<F;J++){let at=J*N-O;for(let Mt=0;Mt<R;Mt++){let zt=Mt*C-z;V[_]=zt*y,V[h]=at*M,V[d]=S,c.push(V.x,V.y,V.z),V[_]=0,V[h]=0,V[d]=v>0?1:-1,f.push(V.x,V.y,V.z),m.push(Mt/x),m.push(1-J/w),U+=1}}for(let J=0;J<w;J++)for(let at=0;at<x;at++){let Mt=p+at+R*J,zt=p+at+R*(J+1),Y=p+(at+1)+R*(J+1),gt=p+(at+1)+R*J;l.push(Mt,zt,gt),l.push(zt,Y,gt),X+=6}o.addGroup(u,X,I),u+=X,p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Os=class s extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,f=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let u=i+m/e*n;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[p]/t+1)/2,f.y=(a[p+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class s extends ce{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let f=[],m=[],p=[],u=[],g=0,_=[],h=i/2,d=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(u,2));function y(){let b=new L,E=new L,v=0,x=(e-t)/i;for(let w=0;w<=r;w++){let I=[],C=w/r,N=C*(e-t)+t;for(let z=0;z<=n;z++){let O=z/n,S=O*l+o,R=Math.sin(S),F=Math.cos(S);E.x=N*R,E.y=-C*i+h,E.z=N*F,m.push(E.x,E.y,E.z),b.set(R,x,F).normalize(),p.push(b.x,b.y,b.z),u.push(O,1-C),I.push(g++)}_.push(I)}for(let w=0;w<n;w++)for(let I=0;I<r;I++){let C=_[I][w],N=_[I+1][w],z=_[I+1][w+1],O=_[I][w+1];(t>0||I!==0)&&(f.push(C,N,O),v+=3),(e>0||I!==r-1)&&(f.push(N,z,O),v+=3)}c.addGroup(d,v,0),d+=v}function M(b){let E=g,v=new Q,x=new L,w=0,I=b===!0?t:e,C=b===!0?1:-1;for(let z=1;z<=n;z++)m.push(0,h*C,0),p.push(0,C,0),u.push(.5,.5),g++;let N=g;for(let z=0;z<=n;z++){let S=z/n*l+o,R=Math.cos(S),F=Math.sin(S);x.x=I*F,x.y=h*C,x.z=I*R,m.push(x.x,x.y,x.z),p.push(0,C,0),v.x=R*.5+.5,v.y=F*.5*C+.5,u.push(v.x,v.y),g++}for(let z=0;z<n;z++){let O=E+z,S=N+z;b===!0?f.push(S,S+1,O):f.push(S+1,S,O),w+=3}c.addGroup(d,w,b===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},li=class s extends gi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rr=class s extends ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),f(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new L,b=new L,E=new L;for(let v=0;v<e.length;v+=3)u(e[v+0],M),u(e[v+1],b),u(e[v+2],E),l(M,b,E,y)}function l(y,M,b,E){let v=E+1,x=[];for(let w=0;w<=v;w++){x[w]=[];let I=y.clone().lerp(b,w/v),C=M.clone().lerp(b,w/v),N=v-w;for(let z=0;z<=N;z++)z===0&&w===v?x[w][z]=I:x[w][z]=I.clone().lerp(C,z/N)}for(let w=0;w<v;w++)for(let I=0;I<2*(v-w)-1;I++){let C=Math.floor(I/2);I%2===0?(p(x[w][C+1]),p(x[w+1][C]),p(x[w][C])):(p(x[w][C+1]),p(x[w+1][C+1]),p(x[w+1][C]))}}function c(y){let M=new L;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(y),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function f(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let b=h(y)/2/Math.PI+.5,E=d(y)/Math.PI+.5;a.push(b,1-E)}g(),m()}function m(){for(let y=0;y<a.length;y+=6){let M=a[y+0],b=a[y+2],E=a[y+4],v=Math.max(M,b,E),x=Math.min(M,b,E);v>.9&&x<.1&&(M<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function u(y,M){let b=y*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function g(){let y=new L,M=new L,b=new L,E=new L,v=new Q,x=new Q,w=new Q;for(let I=0,C=0;I<r.length;I+=9,C+=6){y.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),v.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),E.copy(y).add(M).add(b).divideScalar(3);let N=h(E);_(v,C+0,y,N),_(x,C+2,M,N),_(w,C+4,b,N)}}function _(y,M,b,E){E<0&&y.x===1&&(a[M]=y.x-1),b.x===0&&b.z===0&&(a[M]=E/2/Math.PI+.5)}function h(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Ka=new L,Ja=new L,Lc=new L,ja=new Yn,Cr=class extends ce{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(Ts*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],f=["a","b","c"],m=new Array(3),p=new Map,u=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:h,c:d}=ja;if(_.fromBufferAttribute(o,c[0]),h.fromBufferAttribute(o,c[1]),d.fromBufferAttribute(o,c[2]),ja.getNormal(Lc),m[0]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,m[1]=`${Math.round(h.x*n)},${Math.round(h.y*n)},${Math.round(h.z*n)}`,m[2]=`${Math.round(d.x*n)},${Math.round(d.y*n)},${Math.round(d.z*n)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let y=0;y<3;y++){let M=(y+1)%3,b=m[y],E=m[M],v=ja[f[y]],x=ja[f[M]],w=`${b}_${E}`,I=`${E}_${b}`,C=p.get(I);C?(Lc.dot(C.normal)<=r&&(u.push(v.x,v.y,v.z),u.push(x.x,x.y,x.z)),p.set(I,null)):p.has(w)||p.set(w,{index0:c[y],index1:c[M],normal:Lc.clone()})}}for(let g of p.values())if(g){let{index0:_,index1:h}=g;Ka.fromBufferAttribute(o,_),Ja.fromBufferAttribute(o,h),u.push(Ka.x,Ka.y,Ka.z),u.push(Ja.x,Ja.y,Ja.z)}this.setAttribute("position",new qt(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let f=i[n],p=i[n+1]-f,u=(a-f)/p;return(n+u)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new Q:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,n=[],r=[],a=[],o=new L,l=new me;for(let u=0;u<=t;u++){let g=u/t;n[u]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,f=Math.abs(n[0].x),m=Math.abs(n[0].y),p=Math.abs(n[0].z);f<=c&&(c=f,i.set(1,0,0)),m<=c&&(c=m,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(n[u-1],n[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Zt(n[u-1].dot(n[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(n[u],r[u])}if(e===!0){let u=Math.acos(Zt(r[0].dot(r[t]),-1,1));u/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],u*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ks=class extends xi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Q){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*f-u*m+this.aX,c=p*m+u*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},To=class extends ks{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,m){let p=(a-r)/c-(o-r)/(c+f)+(o-a)/f,u=(o-a)/f-(l-a)/(f+m)+(l-o)/m;p*=f,u*=f,n(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var sd=new L,rd=new L,Dc=new Ah,Nc=new Ah,Uc=new Ah,Ao=class extends xi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new L){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=n[(o-1)%r]:(rd.subVectors(n[0],n[1]).add(n[0]),c=rd);let m=n[o%r],p=n[(o+1)%r];if(this.closed||o+2<r?f=n[(o+2)%r]:(sd.subVectors(n[r-1],n[r-2]).add(n[r-1]),f=sd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),u),_=Math.pow(m.distanceToSquared(p),u),h=Math.pow(p.distanceToSquared(f),u);_<1e-4&&(_=1),g<1e-4&&(g=_),h<1e-4&&(h=_),Dc.initNonuniformCatmullRom(c.x,m.x,p.x,f.x,g,_,h),Nc.initNonuniformCatmullRom(c.y,m.y,p.y,f.y,g,_,h),Uc.initNonuniformCatmullRom(c.z,m.z,p.z,f.z,g,_,h)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,m.x,p.x,f.x,this.tension),Nc.initCatmullRom(c.y,m.y,p.y,f.y,this.tension),Uc.initCatmullRom(c.z,m.z,p.z,f.z,this.tension));return i.set(Dc.calc(l),Nc.calc(l),Uc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new L().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ad(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function _m(s,t){let e=1-s;return e*e*t}function ym(s,t){return 2*(1-s)*s*t}function vm(s,t){return s*s*t}function dr(s,t,e,i){return _m(s,t)+ym(s,e)+vm(s,i)}function bm(s,t){let e=1-s;return e*e*e*t}function Mm(s,t){let e=1-s;return 3*e*e*s*t}function Sm(s,t){return 3*(1-s)*s*s*t}function wm(s,t){return s*s*s*t}function fr(s,t,e,i,n){return bm(s,t)+Mm(s,e)+Sm(s,i)+wm(s,n)}var Pr=class extends xi{constructor(t=new Q,e=new Q,i=new Q,n=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Q){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fr(t,n.x,r.x,a.x,o.x),fr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends xi{constructor(t=new L,e=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fr(t,n.x,r.x,a.x,o.x),fr(t,n.y,r.y,a.y,o.y),fr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends xi{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends xi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends xi{constructor(t=new Q,e=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Q){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(dr(t,n.x,r.x,a.x),dr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends xi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(dr(t,n.x,r.x,a.x),dr(t,n.y,r.y,a.y),dr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],f=n[a>n.length-2?n.length-1:a+1],m=n[a>n.length-3?n.length-1:a+2];return i.set(ad(o,l.x,c.x,f.x,m.x),ad(o,l.y,c.y,f.y,m.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Q().fromArray(n))}return this}},Gc=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Ao,CubicBezierCurve:Pr,CubicBezierCurve3:Ro,EllipseCurve:ks,LineCurve:Ir,LineCurve3:Co,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:Po,SplineCurve:Dr}),Io=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Gc[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Nr=class extends Io{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ir(this.currentPoint.clone(),new Q(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Lr(this.currentPoint.clone(),new Q(t,e),new Q(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Pr(this.currentPoint.clone(),new Q(t,e),new Q(i,n),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Dr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new ks(t,e,i,n,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ui=class extends Nr{constructor(t){super(t),this.uuid=xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Nr().fromJSON(n))}return this}};function Em(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=sf(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Pm(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let f=o,m=l;for(let p=e;p<n;p+=e){let u=s[p],g=s[p+1];u<o&&(o=u),g<l&&(l=g),u>f&&(f=u),g>m&&(m=g)}c=Math.max(f-o,m-l),c=c!==0?32767/c:0}return Ur(r,a,e,o,l,c,0),a}function sf(s,t,e,i,n){let r;if(n===Hm(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=od(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=od(a/i|0,s[a],s[a+1],r);return r&&Bs(r,r.next)&&(Or(r),r=r.next),r}function Zn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Bs(e,e.next)||Te(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ur(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Um(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Am(s,i,n,r):Tm(s)){t.push(l.i,s.i,c.i),Or(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Rm(Zn(s),t),Ur(s,t,e,i,n,r,2)):a===2&&Cm(s,t,e,i,n,r):Ur(Zn(s),t,e,i,n,r,1);break}}}function Tm(s){let t=s.prev,e=s,i=s.next;if(Te(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,f=Math.min(n,r,a),m=Math.min(o,l,c),p=Math.max(n,r,a),u=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=p&&g.y>=m&&g.y<=u&&hr(n,o,r,l,a,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Am(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Te(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,f=n.y,m=r.y,p=a.y,u=Math.min(o,l,c),g=Math.min(f,m,p),_=Math.max(o,l,c),h=Math.max(f,m,p),d=Vc(u,g,t,e,i),y=Vc(_,h,t,e,i),M=s.prevZ,b=s.nextZ;for(;M&&M.z>=d&&b&&b.z<=y;){if(M.x>=u&&M.x<=_&&M.y>=g&&M.y<=h&&M!==n&&M!==a&&hr(o,f,l,m,c,p,M.x,M.y)&&Te(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=u&&b.x<=_&&b.y>=g&&b.y<=h&&b!==n&&b!==a&&hr(o,f,l,m,c,p,b.x,b.y)&&Te(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=d;){if(M.x>=u&&M.x<=_&&M.y>=g&&M.y<=h&&M!==n&&M!==a&&hr(o,f,l,m,c,p,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=y;){if(b.x>=u&&b.x<=_&&b.y>=g&&b.y<=h&&b!==n&&b!==a&&hr(o,f,l,m,c,p,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Rm(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Bs(i,n)&&af(i,e,e.next,n)&&Fr(i,n)&&Fr(n,i)&&(t.push(i.i,e.i,n.i),Or(e),Or(e.next),e=s=n),e=e.next}while(e!==s);return Zn(e)}function Cm(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=of(a,o);a=Zn(a,a.next),l=Zn(l,l.next),Ur(a,t,e,i,n,r,0),Ur(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Pm(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=sf(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Om(c))}n.sort(Im);for(let r=0;r<n.length;r++)e=Lm(n[r],e);return e}function Im(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Lm(s,t){let e=Dm(s,t);if(!e)return t;let i=of(e,s);return Zn(i,i.next),Zn(e,e.next)}function Dm(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Bs(s,e))return e;do{if(Bs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let m=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=i&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&rf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let m=Math.abs(n-e.y)/(i-e.x);Fr(e,s)&&(m<f||m===f&&(e.x>a.x||e.x===a.x&&Nm(a,e)))&&(a=e,f=m)}e=e.next}while(e!==o);return a}function Nm(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function Um(s,t,e,i){let n=s;do n.z===0&&(n.z=Vc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Fm(n)}function Fm(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Vc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Om(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function rf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function hr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&rf(s,t,e,i,n,r,a,o)}function km(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Bm(s,t)&&(Fr(s,t)&&Fr(t,s)&&zm(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||Bs(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Bs(s,t){return s.x===t.x&&s.y===t.y}function af(s,t,e,i){let n=to(Te(s,t,e)),r=to(Te(s,t,i)),a=to(Te(e,i,s)),o=to(Te(e,i,t));return!!(n!==r&&a!==o||n===0&&Qa(s,e,t)||r===0&&Qa(s,i,t)||a===0&&Qa(e,s,i)||o===0&&Qa(e,t,i))}function Qa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function to(s){return s>0?1:s<0?-1:0}function Bm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&af(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Fr(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function zm(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function of(s,t){let e=Wc(s.i,s.x,s.y),i=Wc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function od(s,t,e,i){let n=Wc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Or(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Xc=class{static triangulate(t,e,i=2){return Em(t,e,i)}},Yi=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];ld(t),cd(i,t);let a=t.length;e.forEach(ld);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,cd(i,e[l]);let o=Xc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ld(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function cd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var An=class s extends ce{constructor(t=new Ui([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new qt(n,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,h=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Gm,M,b=!1,E,v,x,w;if(d){M=d.getSpacedPoints(f),b=!0,p=!1;let tt=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(f,tt),v=new L,x=new L,w=new L}p||(h=0,u=0,g=0,_=0);let I=o.extractPoints(c),C=I.shape,N=I.holes;!Yi.isClockWise(C)&&(C=C.reverse());for(let tt=0,ct=N.length;tt<ct;tt++){let rt=N[tt];Yi.isClockWise(rt)&&(N[tt]=rt.reverse())}function O(tt){let rt=10000000000000001e-36,wt=tt[0];for(let pt=1;pt<=tt.length;pt++){let $t=pt%tt.length,It=tt[$t],te=It.x-wt.x,ne=It.y-wt.y,he=te*te+ne*ne,B=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(wt.x),Math.abs(wt.y)),De=rt*B*B;if(he<=De){tt.splice($t,1),pt--;continue}wt=It}}O(C),N.forEach(O);let S=N.length,R=C;for(let tt=0;tt<S;tt++){let ct=N[tt];C=C.concat(ct)}function F(tt,ct,rt){return ct||Ft("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ct,rt)}let U=C.length;function X(tt,ct,rt){let wt,pt,$t,It=tt.x-ct.x,te=tt.y-ct.y,ne=rt.x-tt.x,he=rt.y-tt.y,B=It*It+te*te,De=It*he-te*ne;if(Math.abs(De)>Number.EPSILON){let ee=Math.sqrt(B),ge=Math.sqrt(ne*ne+he*he),ot=ct.x-te/ee,Ce=ct.y+It/ee,Bt=rt.x-he/ge,Vt=rt.y+ne/ge,P=((Bt-ot)*he-(Vt-Ce)*ne)/(It*he-te*ne);wt=ot+It*P-tt.x,pt=Ce+te*P-tt.y;let T=wt*wt+pt*pt;if(T<=2)return new Q(wt,pt);$t=Math.sqrt(T/2)}else{let ee=!1;It>Number.EPSILON?ne>Number.EPSILON&&(ee=!0):It<-Number.EPSILON?ne<-Number.EPSILON&&(ee=!0):Math.sign(te)===Math.sign(he)&&(ee=!0),ee?(wt=-te,pt=It,$t=Math.sqrt(B)):(wt=It,pt=te,$t=Math.sqrt(B/2))}return new Q(wt/$t,pt/$t)}let V=[];for(let tt=0,ct=R.length,rt=ct-1,wt=tt+1;tt<ct;tt++,rt++,wt++)rt===ct&&(rt=0),wt===ct&&(wt=0),V[tt]=X(R[tt],R[rt],R[wt]);let J=[],at,Mt=V.concat();for(let tt=0,ct=S;tt<ct;tt++){let rt=N[tt];at=[];for(let wt=0,pt=rt.length,$t=pt-1,It=wt+1;wt<pt;wt++,$t++,It++)$t===pt&&($t=0),It===pt&&(It=0),at[wt]=X(rt[wt],rt[$t],rt[It]);J.push(at),Mt=Mt.concat(at)}let zt;if(h===0)zt=Yi.triangulateShape(R,N);else{let tt=[],ct=[];for(let rt=0;rt<h;rt++){let wt=rt/h,pt=u*Math.cos(wt*Math.PI/2),$t=g*Math.sin(wt*Math.PI/2)+_;for(let It=0,te=R.length;It<te;It++){let ne=F(R[It],V[It],$t);Ut(ne.x,ne.y,-pt),wt===0&&tt.push(ne)}for(let It=0,te=S;It<te;It++){let ne=N[It];at=J[It];let he=[];for(let B=0,De=ne.length;B<De;B++){let ee=F(ne[B],at[B],$t);Ut(ee.x,ee.y,-pt),wt===0&&he.push(ee)}wt===0&&ct.push(he)}}zt=Yi.triangulateShape(tt,ct)}let Y=zt.length,gt=g+_;for(let tt=0;tt<U;tt++){let ct=p?F(C[tt],Mt[tt],gt):C[tt];b?(x.copy(E.normals[0]).multiplyScalar(ct.x),v.copy(E.binormals[0]).multiplyScalar(ct.y),w.copy(M[0]).add(x).add(v),Ut(w.x,w.y,w.z)):Ut(ct.x,ct.y,0)}for(let tt=1;tt<=f;tt++)for(let ct=0;ct<U;ct++){let rt=p?F(C[ct],Mt[ct],gt):C[ct];b?(x.copy(E.normals[tt]).multiplyScalar(rt.x),v.copy(E.binormals[tt]).multiplyScalar(rt.y),w.copy(M[tt]).add(x).add(v),Ut(w.x,w.y,w.z)):Ut(rt.x,rt.y,m/f*tt)}for(let tt=h-1;tt>=0;tt--){let ct=tt/h,rt=u*Math.cos(ct*Math.PI/2),wt=g*Math.sin(ct*Math.PI/2)+_;for(let pt=0,$t=R.length;pt<$t;pt++){let It=F(R[pt],V[pt],wt);Ut(It.x,It.y,m+rt)}for(let pt=0,$t=N.length;pt<$t;pt++){let It=N[pt];at=J[pt];for(let te=0,ne=It.length;te<ne;te++){let he=F(It[te],at[te],wt);b?Ut(he.x,he.y+M[f-1].y,M[f-1].x+rt):Ut(he.x,he.y,m+rt)}}}Et(),Nt();function Et(){let tt=n.length/3;if(p){let ct=0,rt=U*ct;for(let wt=0;wt<Y;wt++){let pt=zt[wt];be(pt[2]+rt,pt[1]+rt,pt[0]+rt)}ct=f+h*2,rt=U*ct;for(let wt=0;wt<Y;wt++){let pt=zt[wt];be(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let ct=0;ct<Y;ct++){let rt=zt[ct];be(rt[2],rt[1],rt[0])}for(let ct=0;ct<Y;ct++){let rt=zt[ct];be(rt[0]+U*f,rt[1]+U*f,rt[2]+U*f)}}i.addGroup(tt,n.length/3-tt,0)}function Nt(){let tt=n.length/3,ct=0;xt(R,ct),ct+=R.length;for(let rt=0,wt=N.length;rt<wt;rt++){let pt=N[rt];xt(pt,ct),ct+=pt.length}i.addGroup(tt,n.length/3-tt,1)}function xt(tt,ct){let rt=tt.length;for(;--rt>=0;){let wt=rt,pt=rt-1;pt<0&&(pt=tt.length-1);for(let $t=0,It=f+h*2;$t<It;$t++){let te=U*$t,ne=U*($t+1),he=ct+wt+te,B=ct+pt+te,De=ct+pt+ne,ee=ct+wt+ne;kt(he,B,De,ee)}}}function Ut(tt,ct,rt){l.push(tt),l.push(ct),l.push(rt)}function be(tt,ct,rt){Qt(tt),Qt(ct),Qt(rt);let wt=n.length/3,pt=y.generateTopUV(i,n,wt-3,wt-2,wt-1);ae(pt[0]),ae(pt[1]),ae(pt[2])}function kt(tt,ct,rt,wt){Qt(tt),Qt(ct),Qt(wt),Qt(ct),Qt(rt),Qt(wt);let pt=n.length/3,$t=y.generateSideWallUV(i,n,pt-6,pt-3,pt-2,pt-1);ae($t[0]),ae($t[1]),ae($t[3]),ae($t[1]),ae($t[2]),ae($t[3])}function Qt(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function ae(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Gc[n.type]().fromJSON(n)),new s(i,t.options)}},Gm={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],f=t[n*3+1];return[new Q(r,a),new Q(o,l),new Q(c,f)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],m=t[i*3+2],p=t[n*3],u=t[n*3+1],g=t[n*3+2],_=t[r*3],h=t[r*3+1],d=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-m),new Q(p,1-g),new Q(_,1-d)]:[new Q(o,1-l),new Q(f,1-m),new Q(u,1-g),new Q(h,1-d)]}};function Vm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Rn=class s extends Rr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var kr=class s extends Rr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ie=class s extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,f=l+1,m=t/o,p=e/l,u=[],g=[],_=[],h=[];for(let d=0;d<f;d++){let y=d*p-a;for(let M=0;M<c;M++){let b=M*m-r;g.push(b,-y,0),_.push(0,0,1),h.push(M/o),h.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let M=y+c*d,b=y+c*(d+1),E=y+1+c*(d+1),v=y+1+c*d;u.push(M,b,v),u.push(b,E,v)}this.setIndex(u),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Kn=class s extends ce{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],f=[],m=t,p=(e-t)/n,u=new L,g=new Q;for(let _=0;_<=n;_++){for(let h=0;h<=i;h++){let d=r+h/i*a;u.x=m*Math.cos(d),u.y=m*Math.sin(d),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,f.push(g.x,g.y)}m+=p}for(let _=0;_<n;_++){let h=_*(i+1);for(let d=0;d<i;d++){let y=d+h,M=y,b=y+i+1,E=y+i+2,v=y+1;o.push(M,b,v),o.push(b,E,v)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Jn=class s extends ce{constructor(t=new Ui([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new qt(n,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(a,2));function c(f){let m=n.length/3,p=f.extractPoints(e),u=p.shape,g=p.holes;Yi.isClockWise(u)===!1&&(u=u.reverse());for(let h=0,d=g.length;h<d;h++){let y=g[h];Yi.isClockWise(y)===!0&&(g[h]=y.reverse())}let _=Yi.triangulateShape(u,g);for(let h=0,d=g.length;h<d;h++){let y=g[h];u=u.concat(y)}for(let h=0,d=u.length;h<d;h++){let y=u[h];n.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let h=0,d=_.length;h<d;h++){let y=_[h],M=y[0]+m,b=y[1]+m,E=y[2]+m;i.push(M,b,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wm(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function Wm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var $e=class s extends ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],m=new L,p=new L,u=[],g=[],_=[],h=[];for(let d=0;d<=i;d++){let y=[],M=d/i,b=a+M*o,E=t*Math.cos(b),v=Math.sqrt(t*t-E*E),x=0;d===0&&a===0?x=.5/e:d===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,C=n+I*r;m.x=-v*Math.cos(C),m.y=E,m.z=v*Math.sin(C),g.push(m.x,m.y,m.z),p.copy(m).normalize(),_.push(p.x,p.y,p.z),h.push(I+x,1-M),y.push(c++)}f.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){let M=f[d][y+1],b=f[d][y],E=f[d+1][y],v=f[d+1][y+1];(d!==0||a>0)&&u.push(M,b,v),(d!==i-1||l<Math.PI)&&u.push(b,E,v)}this.setIndex(u),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Be=class s extends ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],f=[],m=[],p=new L,u=new L,g=new L;for(let _=0;_<=i;_++){let h=a+_/i*o;for(let d=0;d<=n;d++){let y=d/n*r;u.x=(t+e*Math.cos(h))*Math.cos(y),u.y=(t+e*Math.cos(h))*Math.sin(y),u.z=e*Math.sin(h),c.push(u.x,u.y,u.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),g.subVectors(u,p).normalize(),f.push(g.x,g.y,g.z),m.push(d/n),m.push(_/i)}}for(let _=1;_<=i;_++)for(let h=1;h<=n;h++){let d=(n+1)*_+h-1,y=(n+1)*(_-1)+h-1,M=(n+1)*(_-1)+h,b=(n+1)*_+h;l.push(d,y,b),l.push(y,M,b)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(hd(n))n.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(hd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let i=rs(s[e]);for(let n in i)t[n]=i[n]}return t}function hd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Xm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var lf={clone:rs,merge:je},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Q().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new me().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Lo=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jn=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Do=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function eo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Cn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends Cn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,o=2*e-i;break;case zc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:a=t,l=2*i-e;break;case zc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-e)/(n-e),_=g*g,h=_*g,d=-p*h+2*p*_-p*g,y=(1+p)*h+(-1.5-2*p)*_+(-.5+p)*g+1,M=(-1-u)*h+(1.5+u)*_+.5*g,b=u*h-u*_;for(let E=0;E!==o;++E)r[E]=d*a[f+E]+y*a[c+E]+M*a[l+E]+b*a[m+E];return r}},Fo=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-e)/(n-e),m=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*f;return r}},Oo=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ko=class extends Cn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let g=(i-e)/(n-e),_=1-g;for(let h=0;h!==o;++h)r[h]=a[c+h]*_+a[l+h]*g;return r}let p=o*2,u=t-1;for(let g=0;g!==o;++g){let _=a[c+g],h=a[l+g],d=u*p+g*2,y=m[d],M=m[d+1],b=t*p+g*2,E=f[b],v=f[b+1],x=Zm(i,e,y,E,n);r[g]=cf(x,_,M,v,h)}return r}};function cf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ym(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Zm(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=cf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Ym(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),eo(t.settings)&&(i.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;eo(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;eo(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Op(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(n)l=!0;else{let m=o*i,p=m-i,u=m+i;for(let g=0;g!==i;++g){let _=e[m+g];if(_!==e[p+g]||_!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*i,p=a*i;for(let u=0;u!==i;++u)e[p+u]=e[m+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,eo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ud(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function dd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=xo;var Pn=class extends _i{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=pr;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};Bo.prototype.ValueTypeName="color";var zo=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};zo.prototype.ValueTypeName="number";var Ho=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let f=c+o;c!==f;c+=4)fi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends _i{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="string";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=pr;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};Go.prototype.ValueTypeName="vector";var Vo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&n.onStart!==void 0&&n.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,n.onProgress!==void 0&&n.onProgress(f,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(f){n.onError!==void 0&&n.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=c.length;m<p;m+=2){let u=c[m],g=c[m+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Vo,Wo=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qn=class extends zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fc=new me,fd=new L,pd=new L,Xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new En,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},io=new L,no=new fi,Xi=new L,Hr=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(io,no,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,no,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(io,no,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,no,Xi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Mn=new L,md=new Q,gd=new Q,Xe=class extends Hr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z)}getViewSize(t,e){return this.getViewBounds(t,md,gd),e.subVectors(gd,md)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ts*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gr=class extends Hr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$c=class extends Xo{constructor(){super(new Gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ws=-90,Es=1,zs=class extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Xe(ws,Es,t,e);n.layers=this.layers,this.add(n);let r=new Xe(ws,Es,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ws,Es,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ws,Es,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ws,Es,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ws,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,p,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},$o=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",Km=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",Jm="[^"+Ch.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",Ph),Qm=/(WCOD+)?/.source.replace("WCOD",Jm),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),i0=new RegExp("^"+jm+Qm+t0+e0+"$"),n0=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],qc=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=i0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);n0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(i)||so.includes(e.objectIndex)||so.includes(n)||so.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=qc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);var xd=new me,Hs=class{constructor(t,e,i=0,n=1/0){this.ray=new dn(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(t,e=!0,i=[]){return Yc(t,this,i,e),i.sort(_d),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Yc(t[n],this,i,e);return i.sort(_d),i}};function _d(s,t){return s.distance-t.distance}function Yc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Yc(r[a],t,e,!0)}}var Gs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Zc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var ro=new mi,Vr=class extends Tn{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=new Float32Array(24),r=new ce;r.setIndex(new Je(i,1)),r.setAttribute("position",new Je(n,3)),super(r,new oi({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ro.setFromObject(this.object),ro.isEmpty())return;let t=ro.min,e=ro.max,i=this.geometry.attributes.position,n=i.array;n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=t.x,n[4]=e.y,n[5]=e.z,n[6]=t.x,n[7]=t.y,n[8]=e.z,n[9]=e.x,n[10]=t.y,n[11]=e.z,n[12]=e.x,n[13]=e.y,n[14]=t.z,n[15]=t.x,n[16]=e.y,n[17]=t.z,n[18]=t.x,n[19]=t.y,n[20]=t.z,n[21]=e.x,n[22]=t.y,n[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Wr=class extends Di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ih(s,t,e,i){let n=s0(i);switch(e){case mh:return s*t;case xh:return s*t/n.components*n.byteLength;case jo:return s*t/n.components*n.byteLength;case Fn:return s*t*2/n.components*n.byteLength;case Qo:return s*t*2/n.components*n.byteLength;case gh:return s*t*3/n.components*n.byteLength;case ki:return s*t*4/n.components*n.byteLength;case tl:return s*t*4/n.components*n.byteLength;case Yr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case il:case sl:return Math.max(s,16)*Math.max(t,8)/4;case el:case nl:return Math.max(s,8)*Math.max(t,8)/2;case rl:case al:case ll:case cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ol:case jr:case hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case El:case Tl:case Al:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Qr:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(s){switch(s){case ci:case uh:return{byteLength:1,components:1};case Xs:case dh:case Oi:return{byteLength:2,components:1};case Ko:case Jo:return{byteLength:2,components:4};case Fi:case Zo:case wi:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lf(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function a0(s){let t=new WeakMap;function e(l,c){let f=l.array,m=l.usage,p=f.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,f,m),l.onUploadCallback();let g;if(f instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=s.HALF_FLOAT;else if(f instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=s.SHORT;else if(f instanceof Uint32Array)g=s.UNSIGNED_INT;else if(f instanceof Int32Array)g=s.INT;else if(f instanceof Int8Array)g=s.BYTE;else if(f instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,f){let m=c.array,p=c.updateRanges;if(s.bindBuffer(f,l),p.length===0)s.bufferSubData(f,0,m);else{p.sort(n);let u=0;for(let g=1;g<p.length;g++){let _=p[u],h=p[g];h.start<=_.start+_.count+1?_.count=Math.max(_.count,h.start+h.count-_.start):(++u,p[u]=h)}p.length=u+1;for(let g=0,_=p.length;g<_;g++){let h=p[g];s.bufferSubData(f,h.start*m.BYTES_PER_ELEMENT,m,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ANISOTROPY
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,rg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,wx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:o0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:x0,beginnormal_vertex:_0,bsdfs:y0,iridescence_fragment:v0,bumpmap_pars_fragment:b0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:P0,defaultnormal_vertex:I0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:N0,emissivemap_pars_fragment:U0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:k0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:j0,envmap_vertex:G0,fog_vertex:V0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:$0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:K0,lights_pars_begin:J0,lights_toon_fragment:Q0,lights_toon_pars_fragment:tg,lights_phong_fragment:eg,lights_phong_pars_fragment:ig,lights_physical_fragment:ng,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:og,lightprobes_pars_fragment:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:dg,map_fragment:fg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:vg,morphnormal_vertex:bg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:wg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Ng,packing:Ug,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:kg,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:$g,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Kg,specularmap_pars_fragment:Jg,tonemapping_fragment:jg,tonemapping_pars_fragment:Qg,transmission_fragment:tx,transmission_pars_fragment:ex,uv_pars_fragment:ix,uv_pars_vertex:nx,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:lx,backgroundCube_frag:cx,cube_vert:hx,cube_frag:ux,depth_vert:dx,depth_frag:fx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:xx,linedashed_vert:_x,linedashed_frag:yx,meshbasic_vert:vx,meshbasic_frag:bx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:wx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:Nx,points_frag:Ux,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:kx,sprite_frag:Bx},na=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Er(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Re(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:es});r.uniforms.tEquirect.value=e;let a=new oe(n,r),o=e.minFilter;return e.minFilter===ns&&(e.minFilter=ii),new zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Ul=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zs(1,10,null),this._boxMesh=new oe(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===mn||t.mapping===Un?(this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fl(s,t,e){return new na(s,{minFilter:ns,generateMipmaps:t,type:Oi,colorSpace:mr,depthBuffer:e})}function Ys(s,t,e){return new Si({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:si,blending:es,depthTest:!1,depthWrite:!1})}function uf(s){return Ys(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function df(s){return Ys(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zx=256,ff=256,Hx=512,Nh=class{constructor(t){this._cubeMapGenerator=new Ul(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ta(6/r),16),zx),o=Math.min(2*a,ff),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Fl(a,!1,!1),i.texture.minFilter=ii);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gx());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(m.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===mn||t.mapping===Un?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ta(n),ff),Hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gx(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},tn={basic:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:je([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:je([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:je([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:je([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:je([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:je([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:je([vt.common,vt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:je([vt.lights,vt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};tn.physical={uniforms:je([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Dl={r:0,b:0,g:0},Vx=new me,Df=new Xt;Df.set(-1,0,0,0,1,0,0,0,1);function Wx(s,t,e,i,n,r){let a=new Lt(0),o=n===!0?0:1,l,c,f=null,m=0,p=null,u=new WeakMap,g=null;function _(E){let v=E.isScene===!0?E.background:null;if(v&&v.isTexture){let x=v.mapping;(x===mn||x===Un||x===$r||x===qr)&&E.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=h(E):v=t.get(v)}return v}function h(E){let v=E.background,x=u.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(E,x));let w=E.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==w){let I=v.image;if(!(I&&(v.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Nh(s)),x.renderTarget=g.fromTexture(v,w,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function d(E){let v=!1,x=_(E);x===null?M(a,o):x&&x.isColor&&(M(x,1),v=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(E,v){let x=_(v);x&&x.isCubeTexture?(c===void 0&&(c=new oe(new Re(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:rs(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Df),c.material.toneMapped=re.getTransfer(x.colorSpace)!==pe,(f!==x||m!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,m=x.version,p=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new oe(new Ie(2,2),new Si({name:"BackgroundMaterial",uniforms:rs(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||m!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,f=x,m=x.version,p=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,v){E.getRGB(Dl,Rh(s)),e.buffers.color.setClear(Dl.r,Dl.g,Dl.b,v,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),o=v,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:d,addToRenderList:y,dispose:b}}function Xx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null),r=n,a=!1;function o(N,z,O,S,R){let F=!1,U=m(N,S,O,z);r!==U&&(r=U,c(r.object)),F=u(N,S,O,R),F&&g(N,S,O,R),R!==null&&t.update(R,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,b(N,z,O,S),R!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function f(N){return s.deleteVertexArray(N)}function m(N,z,O,S){let R=S.wireframe===!0,F=i[z.id];F===void 0&&(F={},i[z.id]=F);let U=N.isInstancedMesh===!0?N.id:0,X=F[U];X===void 0&&(X={},F[U]=X);let V=X[O.id];V===void 0&&(V={},X[O.id]=V);let J=V[R];return J===void 0&&(J=p(l()),V[R]=J),J}function p(N){let z=[],O=[],S=[];for(let R=0;R<e;R++)z[R]=0,O[R]=0,S[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:S,object:N,attributes:{},index:null}}function u(N,z,O,S){let R=r.attributes,F=z.attributes,U=0,X=O.getAttributes();for(let V in X)if(X[V].location>=0){let at=R[V],Mt=F[V];if(Mt===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor)),at===void 0||at.attribute!==Mt||Mt&&at.data!==Mt.data)return!0;U++}return r.attributesNum!==U||r.index!==S}function g(N,z,O,S){let R={},F=z.attributes,U=0,X=O.getAttributes();for(let V in X)if(X[V].location>=0){let at=F[V];at===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(at=N.instanceColor));let Mt={};Mt.attribute=at,at&&at.data&&(Mt.data=at.data),R[V]=Mt,U++}r.attributes=R,r.attributesNum=U,r.index=S}function _(){let N=r.newAttributes;for(let z=0,O=N.length;z<O;z++)N[z]=0}function h(N){d(N,0)}function d(N,z){let O=r.newAttributes,S=r.enabledAttributes,R=r.attributeDivisors;O[N]=1,S[N]===0&&(s.enableVertexAttribArray(N),S[N]=1),R[N]!==z&&(s.vertexAttribDivisor(N,z),R[N]=z)}function y(){let N=r.newAttributes,z=r.enabledAttributes;for(let O=0,S=z.length;O<S;O++)z[O]!==N[O]&&(s.disableVertexAttribArray(O),z[O]=0)}function M(N,z,O,S,R,F,U){U===!0?s.vertexAttribIPointer(N,z,O,R,F):s.vertexAttribPointer(N,z,O,S,R,F)}function b(N,z,O,S){_();let R=S.attributes,F=O.getAttributes(),U=z.defaultAttributeValues;for(let X in F){let V=F[X];if(V.location>=0){let J=R[X];if(J===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),J!==void 0){let at=J.normalized,Mt=J.itemSize,zt=t.get(J);if(zt===void 0)continue;let Y=zt.buffer,gt=zt.type,Et=zt.bytesPerElement,Nt=gt===s.INT||gt===s.UNSIGNED_INT||J.gpuType===Zo;if(J.isInterleavedBufferAttribute){let xt=J.data,Ut=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,be=J.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let kt=0;kt<V.locationSize;kt++)d(V.location+kt,xt.meshPerAttribute);N.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<V.locationSize;kt++)h(V.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let kt=0;kt<V.locationSize;kt++)M(V.location+kt,Mt/V.locationSize,gt,at,Ut*Et,(be+Mt/V.locationSize*kt)*Et,Nt)}else{if(J.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)d(V.location+xt,J.meshPerAttribute);N.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<V.locationSize;xt++)h(V.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let xt=0;xt<V.locationSize;xt++)M(V.location+xt,Mt/V.locationSize,gt,at,Mt*Et,Mt/V.locationSize*xt*Et,Nt)}}else if(U!==void 0){let at=U[X];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(V.location,at);break;case 3:s.vertexAttrib3fv(V.location,at);break;case 4:s.vertexAttrib4fv(V.location,at);break;default:s.vertexAttrib1fv(V.location,at)}}}}y()}function E(){I();for(let N in i){let z=i[N];for(let O in z){let S=z[O];for(let R in S){let F=S[R];for(let U in F)f(F[U].object),delete F[U];delete S[R]}}delete i[N]}}function v(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let O in z){let S=z[O];for(let R in S){let F=S[R];for(let U in F)f(F[U].object),delete F[U];delete S[R]}}delete i[N.id]}function x(N){for(let z in i){let O=i[z];for(let S in O){let R=O[S];if(R[N.id]===void 0)continue;let F=R[N.id];for(let U in F)f(F[U].object),delete F[U];delete R[N.id]}}}function w(N){for(let z in i){let O=i[z],S=N.isInstancedMesh===!0?N.id:0,R=O[S];if(R!==void 0){for(let F in R){let U=R[F];for(let X in U)f(U[X].object),delete U[X];delete R[F]}delete O[S],Object.keys(O).length===0&&delete i[z]}}}function I(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:h,disableUnusedAttributes:y}}function $x(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,f){f!==0&&(s.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let p=0;for(let u=0;u<f;u++)p+=c[u];e.update(p,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==ki&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ci&&x!==wi&&!w&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Ot("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),h=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),v=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:E,samples:v}}function Yx(s){let t=this,e=null,i=0,n=!1,r=!1,a=new ei,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let u=m.length!==0||p||i!==0||n;return n=p,i=m.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,u){let g=m.clippingPlanes,_=m.clipIntersection,h=m.clipShadows,d=s.get(m);if(!n||g===null||g.length===0||r&&!h)r?f(null):c();else{let y=r?0:i,M=y*4,b=d.clippingState||null;l.value=b,b=f(g,p,M,u);for(let E=0;E!==M;++E)b[E]=e[E];d.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(m,p,u,g){let _=m!==null?m.length:0,h=null;if(_!==0){if(h=l.value,g!==!0||h===null){let d=u+_*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(h===null||h.length<d)&&(h=new Float32Array(d));for(let M=0,b=u;M!==_;++M,b+=4)a.copy(m[M]).applyMatrix4(y,o),a.normal.toArray(h,b),h[b+3]=a.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,h}}var pf=256,Zx=3,Kx=20,Nf=256,Uf=16,Jx=3,jx=new L,Qx=new Lt,Ol=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ul(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=jx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Qx));let h=new zs(i,n,f);return h.position.copy(o),h.update(l,t),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=g,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,ta(t))}_fromTexture(t,e){t.mapping===mn||t.mapping===Un?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fl(t,!1,!1),i=Math.log2(t)-Zx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=e_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Jx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i_());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function t_(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function e_(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function i_(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kx}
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
	`)}function n_(s){let t=new WeakMap,e=new WeakMap,i=null;function n(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===$r||u===qr)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new na(g.height);return _.fromEquirectangularTexture(s,p),t.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,g=u===$r||u===qr,_=u===mn||u===Un;if(g||_){let h=e.get(p),d=h!==void 0?h.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return i===null&&(i=new Ol(s)),h=g?i.fromEquirectangular(p,h):i.fromCubemap(p,h),h.texture.pmremVersion=p.pmremVersion,e.set(p,h),h.texture;if(h!==void 0)return h.texture;{let y=p.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Ol(s)),h=g?i.fromEquirectangular(p):i.fromCubemap(p),h.texture.pmremVersion=p.pmremVersion,e.set(p,h),p.addEventListener("dispose",f),h.texture):null}}}return p}function o(p,u){return u===$r?p.mapping=mn:u===qr&&(p.mapping=Un),p}function l(p){let u=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&u++;return u===g}function c(p){let u=p.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(p){let u=p.target;u.removeEventListener("dispose",f);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:m}}function s_(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&qi("WebGLRenderer: "+i+" extension not supported."),n}}}function r_(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let h in g.attributes)t.remove(g.attributes[h]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function f(g){let _=g.attributes;for(let h in _)t.update(_[h],s.ARRAY_BUFFER)}function m(g){let _=g.index,h=g.attributes.position,d=0;if(h===void 0)return;let y=_!==null?_.count:h.count-1,M=h.count>=65535?br:vr,b=new M(Math.ceil(y/3)*6,1),E=b.array;if(_!==null){let x=_.array;d=_.version;for(let w=0,I=0;w<y;w+=3){let C=x[w+0],N=x[w+1],z=x[w+2];E[I++]=C,E[I++]=N,E[I++]=N,E[I++]=z,E[I++]=z,E[I++]=C}}else{d=h.version;for(let x=0,w=0;x<y;x+=3){let I=x+0,C=x+1,N=x+2;E[w++]=I,E[w++]=C,E[w++]=C,E[w++]=N,E[w++]=N,E[w++]=I}}b.version=d;let v=r.get(g);v&&t.remove(v),r.set(g,b)}function p(g){let _=r.get(g);if(_){let h=g.index;h!==null&&_.version<h.version&&m(g)}else m(g);return r.get(g)}function u(){for(let g in n){let _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:p,dispose:u}}function a_(s,t,e){let i;function n(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){s.drawElements(i,p,r,m*a),e.update(p,i,1)}function c(m,p,u){u!==0&&(s.drawElementsInstanced(i,p,r,m*a,u),e.update(p,i,u))}function f(m,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,u);let _=0;for(let h=0;h<u;h++)_+=p[h];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function o_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function l_(s,t,e){let i=new WeakMap,n=new ve;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,p=i.get(o);if(p===void 0||p.count!==m){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let b=o.attributes.position.count*M,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let v=new Float32Array(b*E*4*m),x=new yr(v,b,E,m);x.type=wi,x.needsUpdate=!0;let w=M*4;for(let C=0;C<m;C++){let N=h[C],z=d[C],O=y[C],S=b*E*4*C;for(let R=0;R<N.count;R++){let F=R*w;u===!0&&(n.fromBufferAttribute(N,R),v[S+F+0]=n.x,v[S+F+1]=n.y,v[S+F+2]=n.z,v[S+F+3]=0),g===!0&&(n.fromBufferAttribute(z,R),v[S+F+4]=n.x,v[S+F+5]=n.y,v[S+F+6]=n.z,v[S+F+7]=0),_===!0&&(n.fromBufferAttribute(O,R),v[S+F+8]=n.x,v[S+F+9]=n.y,v[S+F+10]=n.z,v[S+F+11]=O.itemSize===4?n.w:1)}}p={count:m,texture:x,size:new Q(b,E)},i.set(o,p),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function c_(s,t,e,i,n){let r=new WeakMap;function a(c){let f=n.render.frame,m=c.geometry,p=t.get(c,m);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return p}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var h_={[ih]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[rh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function u_(s,t,e,i,n,r){let a=new pi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ce;f.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qt([0,2,0,0,2,0],2));let m=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new oe(f,m),u=new Gr(-1,1,1,-1,0,1),g=null,_=null,h=!1,d,y=null,M=[],b=!1,E=performance.now();this.setSize=function(v,x){a.setSize(v,x),o!==null&&o.setSize(v,x),l!==null&&l.setSize(v,x);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(v,x)}},this.setEffects=function(v){M=v,b=M.length>0&&M[0].isRenderPass===!0;let x=a.width,w=a.height;M.length>0&&o===null&&(o=new pi(x,w,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(x,w,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&M.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new pn(x,w),r===!0&&(c.format=ji,c.type=ss)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<M.length;C++){let N=M[C];N.setSize&&N.setSize(x,w),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(v,x){if(h||v.toneMapping===Ji&&M.length===0)return!1;if(y=x,x!==null){let w=x.width,I=x.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return b===!1&&v.setRenderTarget(a),d=v.toneMapping,v.toneMapping=Ji,!0},this.hasRenderPass=function(){return b},this.end=function(v){v.toneMapping=d,h=!0;let x=performance.now(),w=(x-E)/1e3;E=x;let I=a,C=o;for(let N=0;N<M.length;N++){let z=M[N];z.enabled!==!1&&(z.render(v,C,I,w),z.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(g!==v.outputColorSpace||_!==v.toneMapping){g=v.outputColorSpace,_=v.toneMapping,m.defines={},re.getTransfer(g)===pe&&(m.defines.SRGB_TRANSFER="");let N=h_[_];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,v.setRenderTarget(y),v.render(p,u),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),m.dispose()}}var Ff=new ni,Of=new pn(1,1),kf=new Tr(1),Bf=new yr,zf=new vo,Hf=new Er,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),yf=new Float32Array(4);function Zs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=mf[n];if(r===void 0&&(r=new Float32Array(n),mf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function kl(s,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function d_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function f_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function p_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function m_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function g_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;yf.set(i),s.uniformMatrix2fv(this.addr,!1,yf),He(e,i)}}function x_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;_f.set(i),s.uniformMatrix3fv(this.addr,!1,_f),He(e,i)}}function __(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;xf.set(i),s.uniformMatrix4fv(this.addr,!1,xf),He(e,i)}}function y_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function v_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function b_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function M_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function S_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function w_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function E_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function T_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function Bl(s){return s.version===0&&(s.compareFunction=vh,s.needsUpdate=!0),s}function A_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Bl(Of):r=Ff,e.setTexture2D(t||r,n)}function R_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||zf,n)}function C_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Bl(kf):r=Hf,e.setTextureCube(t||r,n)}function P_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Bf,n)}function I_(s){switch(s){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return y_;case 35667:case 35671:return v_;case 35668:case 35672:return b_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return w_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(s,t){s.uniform1fv(this.addr,t)}function D_(s,t){let e=Zs(t,this.size,2);s.uniform2fv(this.addr,e)}function N_(s,t){let e=Zs(t,this.size,3);s.uniform3fv(this.addr,e)}function U_(s,t){let e=Zs(t,this.size,4);s.uniform4fv(this.addr,e)}function F_(s,t){let e=Zs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function O_(s,t){let e=Zs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function k_(s,t){let e=Zs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function B_(s,t){s.uniform1iv(this.addr,t)}function z_(s,t){s.uniform2iv(this.addr,t)}function H_(s,t){s.uniform3iv(this.addr,t)}function G_(s,t){s.uniform4iv(this.addr,t)}function V_(s,t){s.uniform1uiv(this.addr,t)}function W_(s,t){s.uniform2uiv(this.addr,t)}function X_(s,t){s.uniform3uiv(this.addr,t)}function $_(s,t){s.uniform4uiv(this.addr,t)}function q_(s,t,e){let i=this.cache,n=t.length,r=kl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Bl(Of):a=Ff;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Y_(s,t,e){let i=this.cache,n=t.length,r=kl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||zf,r[a])}function Z_(s,t,e){let i=this.cache,n=t.length,r=kl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Bl(kf):a=Hf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function K_(s,t,e){let i=this.cache,n=t.length,r=kl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function J_(s){switch(s){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return k_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return K_}}var Uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}},Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J_(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function vf(s,t){s.seq.push(t),s.map[t.id]=t}function j_(s,t,e){let i=s.name,n=i.length;for(Lh.lastIndex=0;;){let r=Lh.exec(i),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){vf(e,c===void 0?new Uh(o,s,t):new Fh(o,s,t));break}else{let m=e.map[o];m===void 0&&(m=new Oh(o),vf(e,m)),e=m}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);j_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function bf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Q_=37297,ty=0;function ey(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Mf=new Xt;function iy(s){re._getMatrix(Mf,re.workingColorSpace,s);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(s)){case gr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Sf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ey(s.getShaderSource(t),o)}else return r}function ny(s,t){let e=iy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sy={[ih]:"Linear",[nh]:"Reinhard",[sh]:"Cineon",[rh]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[ah]:"Custom"};function ry(s,t){let e=sy[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new L;function ay(){re.getLuminanceCoefficients(Nl);let s=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function ly(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ia(s){return s!==""}function wf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(s){return s.replace(hy,uy)}function uy(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kh(e)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(s){return s.replace(dy,fy)}function fy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Af(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var py={[Xr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function my(s){return py[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gy={[Un]:"ENVMAP_MODE_REFRACTION"};function xy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _y={[qo]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function yy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_y[s.combine]||"ENVMAP_BLENDING_NONE"}function vy(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=my(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=xy(e),m=yy(e),p=oy(e),u=ly(r),g=n.createProgram(),_,h,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ia).join(`
`),_.length>0&&(_+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ia).join(`
`),h.length>0&&(h+=`
`)):(_=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),h=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ji?ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,ny("linearToOutputTexel",e.outputColorSpace),ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=kh(a),a=wf(a,e),a=Ef(a,e),o=kh(o),o=wf(o,e),o=Ef(o,e),a=Tf(a),o=Tf(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,h=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=d+_+a,M=d+h+o,b=bf(n,n.VERTEX_SHADER,y),E=bf(n,n.FRAGMENT_SHADER,M);n.attachShader(g,b),n.attachShader(g,E),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function v(C){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(g)||"",z=n.getShaderInfoLog(b)||"",O=n.getShaderInfoLog(E)||"",S=N.trim(),R=z.trim(),F=O.trim(),U=!0,X=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,b,E);else{let V=Sf(n,b,"vertex"),J=Sf(n,E,"fragment");Ft("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+S+`
`+V+`
`+J)}else S!==""?Ot("WebGLProgram: Program Info Log:",S):(R===""||F==="")&&(X=!1);X&&(C.diagnostics={runnable:U,programLog:S,vertexShader:{log:R,prefix:_},fragmentShader:{log:F,prefix:h}})}n.deleteShader(b),n.deleteShader(E),x=new $s(n,g),w=cy(n,g)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(g,Q_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ty++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=E,this}var by=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zh(t),e.set(t,i)),i}},zh=class{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}};function My(s){return s===Fn||s===jr||s===Qr}function Sy(s,t,e,i,n,r){let a=new Ns,o=new Bh,l=new Set,c=[],f=new Map,m=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,I,C,N,z){let O=C.fog,S=N.geometry,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||R,F),X=p[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let J=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,at=J!==void 0?J.length:0,Mt=0;S.morphAttributes.position!==void 0&&(Mt=1),S.morphAttributes.normal!==void 0&&(Mt=2),S.morphAttributes.color!==void 0&&(Mt=3);let zt,Y,gt,Et;if(X){let yt=tn[X];zt=yt.vertexShader,Y=yt.fragmentShader}else{zt=x.vertexShader,Y=x.fragmentShader;let yt=o.getVertexShaderStage(x),Kt=o.getFragmentShaderStage(x);o.update(x,yt,Kt),gt=yt.id,Et=Kt.id}let Nt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ut=N.isInstancedMesh===!0,be=N.isBatchedMesh===!0,kt=!!x.map,Qt=!!x.matcap,ae=!!U,tt=ae&&U.isPMREMTexture===!0,ct=!!x.aoMap,rt=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,$t=!!x.displacementMap,It=!!x.emissiveMap,te=!!x.metalnessMap,ne=!!x.roughnessMap,he=x.anisotropy>0,B=x.clearcoat>0,De=x.diffuseRoughness>0,ee=x.dispersion>0,ge=x.retroreflectivity>0,ot=x.iridescence>0,Ce=x.sheen>0,Bt=x.transmission>0,Vt=he&&!!x.anisotropyMap,P=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,et=De&&!!x.diffuseRoughnessMap,j=ot&&!!x.iridescenceMap,lt=ot&&!!x.iridescenceThicknessMap,ut=Ce&&!!x.sheenColorMap,Z=Ce&&!!x.sheenRoughnessMap,K=!!x.specularMap,ht=!!x.specularColorMap,Tt=!!x.specularIntensityMap,D=Bt&&!!x.transmissionMap,q=Bt&&!!x.thicknessMap,it=!!x.gradientMap,st=!!x.alphaMap,mt=x.alphaTest>0,_t=!!x.alphaHash,Ht=!!x.extensions,nt=Ji;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(nt=s.toneMapping);let Yt=tt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Pt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:Y,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:be,batchingColor:be&&N._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&N.instanceColor!==null,instancingMorph:Ut&&N.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:Qt,envMap:ae,envMapMode:ae&&U.mapping,envMapPMREM:tt,envMapMaxLod:tt?Yt.length-1:null,envMapSize:tt?Yt[0].width:null,aoMap:ct,lightMap:rt,bumpMap:wt,normalMap:pt,displacementMap:$t,emissiveMap:It,normalMapObjectSpace:pt&&x.normalMapType===Wd,normalMapTangentSpace:pt&&x.normalMapType===Il,packedNormalMap:pt&&x.normalMapType===Il&&My(x.normalMap.format),metalnessMap:te,roughnessMap:ne,anisotropy:he,anisotropyMap:Vt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:De,diffuseRoughnessMap:et,dispersion:ee,retroreflection:ge,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:Ce,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ht,specularIntensityMap:Tt,transmission:Bt,transmissionMap:D,thicknessMap:q,gradientMap:it,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:_t,combine:x.combine,mapUv:kt&&u(x.map.channel),aoMapUv:ct&&u(x.aoMap.channel),lightMapUv:rt&&u(x.lightMap.channel),bumpMapUv:wt&&u(x.bumpMap.channel),normalMapUv:pt&&u(x.normalMap.channel),displacementMapUv:$t&&u(x.displacementMap.channel),emissiveMapUv:It&&u(x.emissiveMap.channel),metalnessMapUv:te&&u(x.metalnessMap.channel),roughnessMapUv:ne&&u(x.roughnessMap.channel),anisotropyMapUv:Vt&&u(x.anisotropyMap.channel),clearcoatMapUv:P&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(x.sheenRoughnessMap.channel),specularMapUv:K&&u(x.specularMap.channel),specularColorMapUv:ht&&u(x.specularColorMap.channel),specularIntensityMapUv:Tt&&u(x.specularIntensityMap.channel),transmissionMapUv:D&&u(x.transmissionMap.channel),thicknessMapUv:q&&u(x.thicknessMap.channel),alphaMapUv:st&&u(x.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(pt||he),vertexNormals:!!S.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!S.attributes.uv&&(kt||st),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||S.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:xt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:It&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(h(w,x),d(w,x)),w.push(x.customProgramCacheKey),w.join()}function h(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=p[x.type],I;if(w){let C=tn[w];I=lf.clone(C.uniforms)}else I=x.uniforms;return I}function M(x,w){let I=f.get(w);return I!==void 0?++I.usedTimes:(I=new vy(s,w,x,n),c.push(I),f.set(w,I)),I}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function v(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:v}}function wy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Ey(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Rf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,g,_,h,d){let y=s[t];return y===void 0?(y={id:p.id,object:p,geometry:u,material:g,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:h,group:d},s[t]=y):(y.id=p.id,y.object=p,y.geometry=u,y.material=g,y.materialVariant=a(p),y.groupOrder=_,y.renderOrder=p.renderOrder,y.z=h,y.group=d),t++,y}function l(p,u,g,_,h,d,y){y.reversedDepth===!0&&(h=-h);let M=o(p,u,g,_,h,d);g.transmission>0?i.push(M):g.transparent===!0?n.push(M):e.push(M)}function c(p,u,g,_,h,d){let y=o(p,u,g,_,h,d);g.transmission>0?i.unshift(y):g.transparent===!0?n.unshift(y):e.unshift(y)}function f(p,u){e.length>1&&e.sort(p||Ey),i.length>1&&i.sort(u||Rf),n.length>1&&n.sort(u||Rf)}function m(){for(let p=t,u=s.length;p<u;p++){let g=s[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:m,sort:f}}function Ty(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Cf,s.set(i,[a])):n>=r.length?(a=new Cf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ay(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Lt};break;case"SpotLight":e={position:new L,direction:new L,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Ry(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Cy=0;function Py(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Iy(s){let t=new Ay,e=Ry(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new L,r=new me,a=new me;function o(c){let f=0,m=0,p=0,u=0,g=0,_=0,h=0,d=0,y=0,M=0,b=0,E=0,v=0,x=0,w=0,I=0;c.sort(Py);for(let N=0,z=c.length;N<z;N++){let O=c[N],S=O.color,R=O.intensity,F=O.distance,U=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Fn?U=O.shadow.map.texture:U=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=S.r*R,m+=S.g*R,p+=S.b*R;else if(O.isSunLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let V=O.shadow,J=e.get(O);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=U;let at=V.getViewportCount();for(let Mt=0;Mt<at;Mt++)i.sunShadowMatrix[_+Mt]=V.getMatrix(Mt),i.sunShadowCascade[_+Mt]=V._cascadeData[Mt];_+=at,g++}i.sun[u]=X,u++}else if(O.isDirectionalLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let V=O.shadow,J=e.get(O);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.directionalShadow[h]=J,i.directionalShadowMap[h]=U,i.directionalShadowMatrix[h]=O.shadow.matrix,E++}i.directional[h]=X,h++}else if(O.isSpotLight){let X=t.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy(S).multiplyScalar(R),X.distance=F,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,i.spot[y]=X;let V=O.shadow;if(O.map&&(i.spotLightMap[w]=O.map,w++,V.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[y]=V.matrix,O.castShadow){let J=e.get(O);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=U,x++}y++}else if(O.isRectAreaLight){let X=t.get(O);X.color.copy(S).multiplyScalar(R),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),i.rectArea[M]=X,M++}else if(O.isPointLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){let V=O.shadow,J=e.get(O);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,i.pointShadow[d]=J,i.pointShadowMap[d]=U,i.pointShadowMatrix[d]=O.shadow.matrix,v++}i.point[d]=X,d++}else if(O.isHemisphereLight){let X=t.get(O);X.skyColor.copy(O.color).multiplyScalar(R),X.groundColor.copy(O.groundColor).multiplyScalar(R),i.hemi[b]=X,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=p;let C=i.hash;(C.sunLength!==u||C.directionalLength!==h||C.pointLength!==d||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(i.sun.length=u,i.directional.length=h,i.spot.length=y,i.rectArea.length=M,i.point.length=d,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,C.sunLength=u,C.directionalLength=h,C.pointLength=d,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=w,i.version=Cy++)}function l(c,f){let m=0,p=0,u=0,g=0,_=0,h=0,d=f.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let b=c[y];if(b.isSunLight){let E=i.sun[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),m++}else if(b.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(d),p++}else if(b.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),u++}else if(b.isHemisphereLight){let E=i.hemi[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),h++}}}return{setup:o,setupView:l,state:i}}function Pf(s){let t=new Iy(s),e=[],i=[],n=[];function r(m){f.camera=m,e.length=0,i.length=0,n.length=0}function a(m){m.isLightProbeGrid?n.push(m):e.push(m)}function o(m){i.push(m)}function l(){t.setup(e),n.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function c(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ly(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Pf(s),t.set(n,[o])):r>=a.length?(o=new Pf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`,Uy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Fy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],If=new me,ea=new L,Dh=new L;function Oy(s,t,e){let i=new En,n=new Q,r=new Q,a=new ve,o=new Do,l=new No,c={},f=e.maxTextureSize,m={[Nn]:si,[si]:Nn,[we]:we},p=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Dy,fragmentShader:Ny}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oe(g,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let d=this.type;this.render=function(v,x,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||v.length===0)return;this.type===bd&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),z=s.state;z.setBlending(es),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=d!==this.type;O&&x.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(R=>R.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,R=v.length;S<R;S++){let F=v[S],U=F.shadow;if(U===void 0){Ot("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let X=U.getFrameExtents();n.multiply(X),r.copy(U.mapSize),(n.x>f||n.y>f)&&(n.x>f&&(r.x=Math.floor(f/X.x),n.x=r.x*X.x,U.mapSize.x=r.x),n.y>f&&(r.y=Math.floor(f/X.y),n.y=r.y*X.y,U.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Vs){if(F.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new pi(n.x,n.y,{format:Fn,type:Oi,minFilter:ii,magFilter:ii,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new pn(n.x,n.y,wi),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=Zi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ae,U.map.depthTexture.magFilter=Ae}else F.isPointLight?(U.map=new na(n.x),U.map.depthTexture=new Tr(n.x,Fi)):(U.map=new pi(n.x,n.y),U.map.depthTexture=new pn(n.x,n.y,Fi)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=Zi,this.type===Xr?(U.map.depthTexture.compareFunction=V?yh:_h,U.map.depthTexture.minFilter=ii,U.map.depthTexture.magFilter=ii):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ae,U.map.depthTexture.magFilter=Ae);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let J=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,w);let at=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let Mt=0;Mt<J;Mt++){let zt=U.getCamera(Mt);if(F.isPointLight){let Y=U.camera,gt=U.matrix,Et=F.distance||Y.far;Et!==Y.far&&(Y.far=Et,Y.updateProjectionMatrix()),ea.setFromMatrixPosition(F.matrixWorld),Y.position.copy(ea),Dh.copy(Y.position),Dh.add(Uy[Mt]),Y.up.copy(Fy[Mt]),Y.lookAt(Dh),Y.updateMatrixWorld(),gt.makeTranslation(-ea.x,-ea.y,-ea.z),If.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(If,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,Mt),s.clear();else{Mt===0&&(s.setRenderTarget(U.map),s.clear());let Y=U.getViewport(Mt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),z.viewport(a)}i=U.getFrustum(Mt),b(x,w,zt,F,at,this.type)}U.isPointLightShadow!==!0&&this.type===Vs&&y(U,w),U.needsUpdate=!1}d=this.type,h.needsUpdate=!1,s.setRenderTarget(I,C,N)};function y(v,x){let w=t.update(_);p.defines.VSM_SAMPLES!==v.blurSamples&&(p.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new pi(n.x,n.y,{format:Fn,type:Oi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),p.uniforms.shadow_pass.value=v.map.depthTexture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(x,null,w,p,_,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(x,null,w,u,_,null)}function M(v,x,w,I){let C=null,N=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)C=N;else if(C=w.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=C.uuid,O=x.uuid,S=c[z];S===void 0&&(S={},c[z]=S);let R=S[O];R===void 0&&(R=C.clone(),S[O]=R,x.addEventListener("dispose",E)),C=R}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Vs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:m[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=s.properties.get(C);z.light=w}return C}function b(v,x,w,I,C,N){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===Vs)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let S=t.update(v),R=v.material;if(Array.isArray(R)){let F=S.groups;for(let U=0,X=F.length;U<X;U++){let V=F[U],J=R[V.materialIndex];if(J&&J.visible){let at=M(v,J,I,N);v.onBeforeShadow(s,v,x,w,S,at,V),s.renderBufferDirect(w,null,S,at,v,V),v.onAfterShadow(s,v,x,w,S,at,V)}}}else if(R.visible){let F=M(v,R,I,N);v.onBeforeShadow(s,v,x,w,S,F,null),s.renderBufferDirect(w,null,S,F,v,null),v.onAfterShadow(s,v,x,w,S,F,null)}}let O=v.children;for(let S=0,R=O.length;S<R;S++)b(O[S],x,w,I,C,N)}function E(v){v.target.removeEventListener("dispose",E);for(let w in c){let I=c[w],C=v.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function ky(s,t){function e(){let D=!1,q=new ve,it=null,st=new ve(0,0,0,0);return{setMask:function(mt){it!==mt&&!D&&(s.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){D=mt},setClear:function(mt,_t,Ht,nt,Yt){Yt===!0&&(mt*=nt,_t*=nt,Ht*=nt),q.set(mt,_t,Ht,nt),st.equals(q)===!1&&(s.clearColor(mt,_t,Ht,nt),st.copy(q))},reset:function(){D=!1,it=null,st.set(-1,0,0,0)}}}function i(){let D=!1,q=!1,it=null,st=null,mt=null;return{setReversed:function(_t){if(q!==_t){let Ht=t.get("EXT_clip_control");_t?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),q=_t;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(_t){_t?xt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(_t){it!==_t&&!D&&(s.depthMask(_t),it=_t)},setFunc:function(_t){if(q&&(_t=tf[_t]),st!==_t){switch(_t){case lo:s.depthFunc(s.NEVER);break;case co:s.depthFunc(s.ALWAYS);break;case ho:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case uo:s.depthFunc(s.EQUAL);break;case fo:s.depthFunc(s.GEQUAL);break;case po:s.depthFunc(s.GREATER);break;case mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=_t}},setLocked:function(_t){D=_t},setClear:function(_t){mt!==_t&&(mt=_t,q&&(_t=1-_t),s.clearDepth(_t))},reset:function(){D=!1,it=null,st=null,mt=null,q=!1}}}function n(){let D=!1,q=null,it=null,st=null,mt=null,_t=null,Ht=null,nt=null,Yt=null;return{setTest:function(Pt){D||(Pt?xt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Pt){q!==Pt&&!D&&(s.stencilMask(Pt),q=Pt)},setFunc:function(Pt,yt,Kt){(it!==Pt||st!==yt||mt!==Kt)&&(s.stencilFunc(Pt,yt,Kt),it=Pt,st=yt,mt=Kt)},setOp:function(Pt,yt,Kt){(_t!==Pt||Ht!==yt||nt!==Kt)&&(s.stencilOp(Pt,yt,Kt),_t=Pt,Ht=yt,nt=Kt)},setLocked:function(Pt){D=Pt},setClear:function(Pt){Yt!==Pt&&(s.clearStencil(Pt),Yt=Pt)},reset:function(){D=!1,q=null,it=null,st=null,mt=null,_t=null,Ht=null,nt=null,Yt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,f={},m={},p={},u=new WeakMap,g=[],_=null,h=!1,d=null,y=null,M=null,b=null,E=null,v=null,x=null,w=new Lt(0,0,0),I=0,C=!1,N=null,z=null,O=null,S=null,R=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=X>=2);let J=null,at={},Mt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),Y=new ve().fromArray(Mt),gt=new ve().fromArray(zt);function Et(D,q,it,st){let mt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(D,_t),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<it;Ht++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(q+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return _t}let Nt={};Nt[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(Rs),pt(!1),$t(Kc),xt(s.CULL_FACE),rt(es);function xt(D){f[D]!==!0&&(s.enable(D),f[D]=!0)}function Ut(D){f[D]!==!1&&(s.disable(D),f[D]=!1)}function be(D,q){return D===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===q&&p[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),p[s.DRAW_FRAMEBUFFER]=q,p[s.READ_FRAMEBUFFER]=q,!0):p[D]===q?!1:(s.bindFramebuffer(D,q),p[D]=q,!0)}function kt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),p[D]||null}function Qt(D,q){let it=g,st=!1;if(D){it=u.get(q),it===void 0&&(it=[],u.set(q,it));let mt=D.textures;if(it.length!==mt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Ht=mt.length;_t<Ht;_t++)it[_t]=s.COLOR_ATTACHMENT0+_t;it.length=mt.length,st=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,st=!0);st&&s.drawBuffers(it)}function ae(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let tt={[is]:s.FUNC_ADD,[Sd]:s.FUNC_SUBTRACT,[wd]:s.FUNC_REVERSE_SUBTRACT};tt[Ed]=s.MIN,tt[Td]=s.MAX;let ct={[Ad]:s.ZERO,[Rd]:s.ONE,[Cd]:s.SRC_COLOR,[th]:s.SRC_ALPHA,[Ud]:s.SRC_ALPHA_SATURATE,[Dd]:s.DST_COLOR,[Id]:s.DST_ALPHA,[Pd]:s.ONE_MINUS_SRC_COLOR,[eh]:s.ONE_MINUS_SRC_ALPHA,[Nd]:s.ONE_MINUS_DST_COLOR,[Ld]:s.ONE_MINUS_DST_ALPHA,[Fd]:s.CONSTANT_COLOR,[Od]:s.ONE_MINUS_CONSTANT_COLOR,[kd]:s.CONSTANT_ALPHA,[Bd]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(D,q,it,st,mt,_t,Ht,nt,Yt,Pt){if(D===es){h===!0&&(Ut(s.BLEND),h=!1);return}if(h===!1&&(xt(s.BLEND),h=!0),D!==Md){if(D!==d||Pt!==C){if((y!==is||E!==is)&&(s.blendEquation(s.FUNC_ADD),y=is,E=is),Pt)switch(D){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jc:s.blendFunc(s.ONE,s.ONE);break;case jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}M=null,b=null,v=null,x=null,w.set(0,0,0),I=0,d=D,C=Pt}return}mt=mt||q,_t=_t||it,Ht=Ht||st,(q!==y||mt!==E)&&(s.blendEquationSeparate(tt[q],tt[mt]),y=q,E=mt),(it!==M||st!==b||_t!==v||Ht!==x)&&(s.blendFuncSeparate(ct[it],ct[st],ct[_t],ct[Ht]),M=it,b=st,v=_t,x=Ht),(nt.equals(w)===!1||Yt!==I)&&(s.blendColor(nt.r,nt.g,nt.b,Yt),w.copy(nt),I=Yt),d=D,C=!1}function wt(D,q){D.side===we?Ut(s.CULL_FACE):xt(s.CULL_FACE);let it=D.side===si;q&&(it=!it),pt(it),D.blending===Ws&&D.transparent===!1?rt(es):rt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let st=D.stencilWrite;o.setTest(st),st&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),te(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(D){N!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),N=D)}function $t(D){D!==yd?(xt(s.CULL_FACE),D!==z&&(D===Kc?s.cullFace(s.BACK):D===vd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),z=D}function It(D){D!==O&&(U&&s.lineWidth(D),O=D)}function te(D,q,it){D?(xt(s.POLYGON_OFFSET_FILL),(S!==q||R!==it)&&(S=q,R=it,a.getReversed()&&(q=-q,it=-it),s.polygonOffset(q,it))):Ut(s.POLYGON_OFFSET_FILL)}function ne(D){D?xt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function he(D){D===void 0&&(D=s.TEXTURE0+F-1),J!==D&&(s.activeTexture(D),J=D)}function B(D,q,it){it===void 0&&(J===null?it=s.TEXTURE0+F-1:it=J);let st=at[it];st===void 0&&(st={type:void 0,texture:void 0},at[it]=st),(st.type!==D||st.texture!==q)&&(J!==it&&(s.activeTexture(it),J=it),s.bindTexture(D,q||Nt[D]),st.type=D,st.texture=q)}function De(){let D=at[J];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ot(){try{s.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Ce(){try{s.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function P(){try{s.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function H(){try{s.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function et(){try{s.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function j(D){return m[D]!==void 0?m[D]:s.getParameter(D)}function lt(D,q){m[D]!==q&&(s.pixelStorei(D,q),m[D]=q)}function ut(D){Y.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function Z(D){gt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),gt.copy(D))}function K(D,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let st=it.get(D);st===void 0&&(st=s.getUniformBlockIndex(q,D.name),s.uniformBlockBinding(q,st,st),it.set(D,st))}function ht(D,q,it){let mt=c.get(q).get(D);l[mt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,it),l[mt]=it)}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},m={},J=null,at={},p={},l={},u=new WeakMap,g=[],_=null,h=!1,d=null,y=null,M=null,b=null,E=null,v=null,x=null,w=new Lt(0,0,0),I=0,C=!1,N=null,z=null,O=null,S=null,R=null,Y.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ut,bindFramebuffer:be,getBoundFramebuffer:kt,drawBuffers:Qt,useProgram:ae,setBlending:rt,setMaterial:wt,setFlipSided:pt,setCullFace:$t,setLineWidth:It,setPolygonOffset:te,setScissorTest:ne,activeTexture:he,bindTexture:B,unbindTexture:De,compressedTexImage2D:ee,compressedTexImage3D:ge,texImage2D:H,texImage3D:et,pixelStorei:lt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:P,texStorage3D:T,texSubImage2D:ot,texSubImage3D:Ce,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Vt,scissor:ut,viewport:Z,reset:Tt}}function By(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,f=new WeakMap,m=new Set,p,u=new WeakMap,g=new Set,_=new FinalizationRegistry(P=>g.delete(P)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return h?new OffscreenCanvas(P,T):xr("canvas")}function y(P,T,H){let et=1,j=Vt(P);if((j.width>H||j.height>H)&&(et=H/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let lt=Math.floor(et*j.width),ut=Math.floor(et*j.height);p===void 0&&(p=d(lt,ut));let Z=T?d(lt,ut):p;return Z.width=lt,Z.height=ut,Z.getContext("2d").drawImage(P,0,0,lt,ut),Ot("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+ut+")."),Z}else return"data"in P&&Ot("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function M(P){return P.type===wi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){s.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,T,H,et,j,lt=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),H===s.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),T===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),H===s.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),H===s.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),T===s.RGBA){let K=lt?gr:re.getTransfer(j);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=K===pe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),H===s.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(P,T){let H;return P?T===null||T===Fi||T===ss?H=s.DEPTH24_STENCIL8:T===wi?H=s.DEPTH32F_STENCIL8:T===Xs&&(H=s.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fi||T===ss?H=s.DEPTH_COMPONENT24:T===wi?H=s.DEPTH_COMPONENT32F:T===Xs&&(H=s.DEPTH_COMPONENT16),H}function w(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ae&&P.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){let T=new WeakRef(P);i.get(P).__ref=T,g.add(T),_.register(P,T,T)}function C(P){let T=i.get(P).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function N(P){O(P.target)}function z(P){S(P.target)}function O(P){P.removeEventListener("dispose",N),C(P),F(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&m.delete(P)}function S(P){P.removeEventListener("dispose",z),C(P),X(P)}function R(){for(let P of g){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?S(T):O(T))}g.clear(),m.clear()}function F(P){let T=i.get(P);if(T.__webglInit===void 0)return;let H=P.source,et=u.get(H);if(et){let j=et[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&U(P),Object.keys(et).length===0&&u.delete(H)}i.remove(P)}function U(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let H=P.source,et=u.get(H);delete et[T.__cacheKey],a.memory.textures--}function X(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&O(H),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let lt=0;lt<T.__webglFramebuffer[j].length;lt++)s.deleteFramebuffer(T.__webglFramebuffer[j][lt]);else s.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)s.deleteFramebuffer(T.__webglFramebuffer[j]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=P.textures;for(let j=0,lt=et.length;j<lt;j++){let ut=i.get(et[j]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(P)}let V=0;function J(){V=0}function at(){return V}function Mt(P){V=P}function zt(){let P=V;return P>=n.maxTextures&&Ot("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,P}function Y(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function gt(P,T){let H=i.get(P);if(P.isVideoTexture&&Ce(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let et=P.image;if(et===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function Et(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){rt(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function Nt(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){rt(H,P,T);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function xt(P,T){let H=i.get(P);if(P.version>0&&H.__version!==P.version){wt(H,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let Ut={[Cs]:s.REPEAT,[$i]:s.CLAMP_TO_EDGE,[go]:s.MIRRORED_REPEAT},be={[Ae]:s.NEAREST,[Yo]:s.NEAREST_MIPMAP_NEAREST,[hh]:s.NEAREST_MIPMAP_LINEAR,[ii]:s.LINEAR,[Gd]:s.LINEAR_MIPMAP_NEAREST,[ns]:s.LINEAR_MIPMAP_LINEAR},kt={[$d]:s.NEVER,[vh]:s.ALWAYS,[qd]:s.LESS,[_h]:s.LEQUAL,[Yd]:s.EQUAL,[yh]:s.GEQUAL,[Zd]:s.GREATER,[Kd]:s.NOTEQUAL};function Qt(P,T){let H=T.magFilter,et=T.minFilter;if(T.type===wi&&T.format!==Zi&&T.format!==ji&&t.has("OES_texture_float_linear")===!1&&((H!==Ae||et!==Ae&&et!==Yo)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ae,et=et!==Ae&&et!==ii&&T.mipmaps.length>0?Yo:Ae),s.texParameteri(P,s.TEXTURE_WRAP_S,Ut[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ut[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ut[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,be[H]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,be[et]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ae||T.minFilter!==hh&&T.minFilter!==ns||T.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ae(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",N),I(T));let et=T.source,j=u.get(et);j===void 0&&(j={},u.set(et,j));let lt=Y(T);if(lt!==P.__cacheKey){j[lt]===void 0&&(j[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[lt].usedTimes++;let ut=j[P.__cacheKey];ut!==void 0&&(j[P.__cacheKey].usedTimes--,ut.usedTimes===0&&U(T)),P.__cacheKey=lt,P.__webglTexture=j[lt].texture}return H}function tt(P,T,H){return Math.floor(Math.floor(P/H)/T)}function ct(P,T,H,et){let lt=P.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,et,T.data);else{lt.sort((Tt,D)=>Tt.start-D.start);let ut=0;for(let Tt=1;Tt<lt.length;Tt++){let D=lt[ut],q=lt[Tt],it=D.start+D.count,st=tt(q.start,T.width,4),mt=tt(D.start,T.width,4);q.start<=it+1&&st===mt&&tt(q.start+q.count-1,T.width,4)===st?D.count=Math.max(D.count,q.start+q.count-D.start):(++ut,lt[ut]=q)}lt.length=ut+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,D=lt.length;Tt<D;Tt++){let q=lt[Tt],it=Math.floor(q.start/4),st=Math.ceil(q.count/4),mt=it%T.width,_t=Math.floor(it/T.width),Ht=st,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(s.TEXTURE_2D,0,mt,_t,Ht,nt,H,et,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function rt(P,T,H){let et=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=s.TEXTURE_3D);let j=ae(P,T),lt=T.source;e.bindTexture(et,P.__webglTexture,s.TEXTURE0+H);let ut=i.get(lt);if(lt.version!==ut.__version||j===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let nt=re.getPrimaries(re.workingColorSpace),Yt=T.colorSpace===gn?null:re.getPrimaries(T.colorSpace),Pt=T.colorSpace===gn||nt===Yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let K=y(T.image,!1,n.maxTextureSize);K=Bt(T,K);let ht=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),D=v(T.internalFormat,ht,Tt,T.normalized,T.colorSpace,T.isVideoTexture);Qt(et,T);let q,it=T.mipmaps,st=T.isVideoTexture!==!0,mt=ut.__version===void 0||j===!0,_t=lt.dataReady,Ht=w(T,K);if(T.isDepthTexture)D=x(T.format===ji,T.type),mt&&(st?e.texStorage2D(s.TEXTURE_2D,1,D,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,D,K.width,K.height,0,ht,Tt,null));else if(T.isDataTexture)if(it.length>0){st&&mt&&e.texStorage2D(s.TEXTURE_2D,Ht,D,it[0].width,it[0].height);for(let nt=0,Yt=it.length;nt<Yt;nt++)q=it[nt],st?_t&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,ht,Tt,q.data):e.texImage2D(s.TEXTURE_2D,nt,D,q.width,q.height,0,ht,Tt,q.data);T.generateMipmaps=!1}else st?(mt&&e.texStorage2D(s.TEXTURE_2D,Ht,D,K.width,K.height),_t&&ct(T,K,ht,Tt)):e.texImage2D(s.TEXTURE_2D,0,D,K.width,K.height,0,ht,Tt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){st&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,D,it[0].width,it[0].height,K.depth);for(let nt=0,Yt=it.length;nt<Yt;nt++)if(q=it[nt],T.format!==ki)if(ht!==null)if(st){if(_t)if(T.layerUpdates.size>0){let Pt=Ih(q.width,q.height,T.format,T.type);for(let yt of T.layerUpdates){let Kt=q.data.subarray(yt*Pt/q.data.BYTES_PER_ELEMENT,(yt+1)*Pt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,yt,q.width,q.height,1,ht,Kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,K.depth,ht,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,D,q.width,q.height,K.depth,0,q.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,K.depth,ht,Tt,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,D,q.width,q.height,K.depth,0,ht,Tt,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(s.TEXTURE_2D,Ht,D,it[0].width,it[0].height);for(let nt=0,Yt=it.length;nt<Yt;nt++)q=it[nt],T.format!==ki?ht!==null?st?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,ht,q.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,D,q.width,q.height,0,q.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?_t&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,ht,Tt,q.data):e.texImage2D(s.TEXTURE_2D,nt,D,q.width,q.height,0,ht,Tt,q.data)}else if(T.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,D,K.width,K.height,K.depth),_t)if(T.layerUpdates.size>0){let nt=Ih(K.width,K.height,T.format,T.type);for(let Yt of T.layerUpdates){let Pt=K.data.subarray(Yt*nt/K.data.BYTES_PER_ELEMENT,(Yt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Yt,K.width,K.height,1,ht,Tt,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,Tt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,ht,Tt,K.data);else if(T.isData3DTexture)st?(mt&&e.texStorage3D(s.TEXTURE_3D,Ht,D,K.width,K.height,K.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,Tt,K.data)):e.texImage3D(s.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,ht,Tt,K.data);else if(T.isFramebufferTexture){if(mt)if(st)e.texStorage2D(s.TEXTURE_2D,Ht,D,K.width,K.height);else{let nt=K.width,Yt=K.height;for(let Pt=0;Pt<Ht;Pt++)e.texImage2D(s.TEXTURE_2D,Pt,D,nt,Yt,0,ht,Tt,null),nt>>=1,Yt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),m.add(T),nt.onpaint=Kt=>{let Ne=Kt.changedElements;for(let Ai of m)Ne.includes(Ai.image)&&(Ai.needsUpdate=!0)},nt.requestPaint();return}let Yt;try{Yt=nt.getElementImageDefaultSize(K)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;nt.requestPaint();return}let Pt=Math.ceil(Yt.width),yt=Math.ceil(Yt.height);if(Pt===0||yt===0)return;(mt||P.__width!==Pt||P.__height!==yt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Pt,yt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Pt,P.__height=yt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Pt,height:yt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(st&&mt){let nt=Vt(it[0]);e.texStorage2D(s.TEXTURE_2D,Ht,D,nt.width,nt.height)}for(let nt=0,Yt=it.length;nt<Yt;nt++)q=it[nt],st?_t&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,ht,Tt,q):e.texImage2D(s.TEXTURE_2D,nt,D,ht,Tt,q);T.generateMipmaps=!1}else if(st){if(mt){let nt=Vt(K);e.texStorage2D(s.TEXTURE_2D,Ht,D,nt.width,nt.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,Tt,K)}else e.texImage2D(s.TEXTURE_2D,0,D,ht,Tt,K);M(T)&&T.mipmapsAutoUpdate===!0&&b(et),ut.__version=lt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function wt(P,T,H){if(T.image.length!==6)return;let et=ae(P,T),j=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let lt=i.get(j);if(j.version!==lt.__version||et===!0){e.activeTexture(s.TEXTURE0+H);let ut=re.getPrimaries(re.workingColorSpace),Z=T.colorSpace===gn?null:re.getPrimaries(T.colorSpace),K=T.colorSpace===gn||ut===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let yt=0;yt<6;yt++)!ht&&!Tt?D[yt]=y(T.image[yt],!0,n.maxCubemapSize):D[yt]=Tt?T.image[yt].image:T.image[yt],D[yt]=Bt(T,D[yt]);let q=D[0],it=r.convert(T.format,T.colorSpace),st=r.convert(T.type),mt=v(T.internalFormat,it,st,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Ht=lt.__version===void 0||et===!0,nt=j.dataReady,Yt=w(T,q);Qt(s.TEXTURE_CUBE_MAP,T);let Pt;if(T.isDepthTexture){if(mt=x(T.format===ji,T.type),Ht)if(_t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,q.width,q.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,q.width,q.height,0,it,st,null)}else if(ht){_t&&Ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,mt,q.width,q.height);for(let yt=0;yt<6;yt++){Pt=D[yt].mipmaps;for(let Kt=0;Kt<Pt.length;Kt++){let Ne=Pt[Kt];T.format!==ki?it!==null?_t?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,0,0,Ne.width,Ne.height,it,Ne.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,mt,Ne.width,Ne.height,0,Ne.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,0,0,Ne.width,Ne.height,it,st,Ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,mt,Ne.width,Ne.height,0,it,st,Ne.data)}}}else{if(Pt=T.mipmaps,_t&&Ht){Pt.length>0&&Yt++;let yt=Vt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,mt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Tt){_t?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,D[yt].width,D[yt].height,it,st,D[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,D[yt].width,D[yt].height,0,it,st,D[yt].data);for(let Kt=0;Kt<Pt.length;Kt++){let Ai=Pt[Kt].image[yt].image;_t?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,0,0,Ai.width,Ai.height,it,st,Ai.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,mt,Ai.width,Ai.height,0,it,st,Ai.data)}}else{_t?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,st,D[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,it,st,D[yt]);for(let Kt=0;Kt<Pt.length;Kt++){let Ne=Pt[Kt];_t?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,0,0,it,st,Ne.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,mt,it,st,Ne.image[yt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),lt.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pt(P,T,H,et,j,lt){let ut=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),K=v(H.internalFormat,ut,Z,H.normalized,H.colorSpace),ht=i.get(T),Tt=i.get(H);if(Tt.__renderTarget=T,!ht.__hasExternalTextures){let D=Math.max(1,T.width>>lt),q=Math.max(1,T.height>>lt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,K,D,q,T.depth,0,ut,Z,null):e.texImage2D(j,lt,K,D,q,0,ut,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ot(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,Tt.__webglTexture,0,ge(T)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,Tt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(P,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let et=T.depthTexture,j=et&&et.isDepthTexture?et.type:null,lt=x(T.stencilBuffer,j),ut=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ot(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(T),lt,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(T),lt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,lt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,P)}else{let et=T.textures;for(let j=0;j<et.length;j++){let lt=et[j],ut=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),K=v(lt.internalFormat,ut,Z,lt.normalized,lt.colorSpace);ot(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(T),K,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(T),K,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,K,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(P,T,H){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(T.depthTexture);j.__renderTarget=T;let lt=et?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||lt.width!==T.width||lt.height!==T.height)&&(lt.width=T.width,lt.height=T.height,T.depthTexture.needsUpdate=!0),et?xt(T.depthTexture,0):gt(T.depthTexture,0);let ut=j.__webglTexture,Z=ge(T),K=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ht=T.depthTexture.format===ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zi)ot(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,K,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ht,K,ut,0);else if(T.depthTexture.format===ji)ot(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,K,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ht,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(P){let T=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let et=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=et}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)It(T.__webglFramebuffer[et],P,et);else P.texture.mipmaps.length>0?It(T.__webglFramebuffer[0],P,0):It(T.__webglFramebuffer,P,0);else if(H){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=s.createRenderbuffer(),$t(T.__webglDepthbuffer[et],P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,lt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),$t(T.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(P,T,H){let et=i.get(P);T!==void 0&&pt(et.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&te(P)}function he(P){let T=P.texture,H=i.get(P),et=i.get(T);P.addEventListener("dispose",z),I(P);let j=P.textures,lt=P.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=T.version,a.memory.textures++),lt){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[Z][K]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ut)for(let Z=0,K=j.length;Z<K;Z++){let ht=i.get(j[Z]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ot(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let K=j[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ht=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),D=v(K.internalFormat,ht,Tt,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),q=ge(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,D,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),$t(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)pt(H.__webglFramebuffer[Z][K],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else pt(H.__webglFramebuffer[Z],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,K=j.length;Z<K;Z++){let ht=j[Z],Tt=i.get(ht),D=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Tt.__webglTexture),Qt(D,ht),pt(H.__webglFramebuffer,P,ht,s.COLOR_ATTACHMENT0+Z,D,0),M(ht)&&b(D)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Qt(Z,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)pt(H.__webglFramebuffer[K],P,T,s.COLOR_ATTACHMENT0,Z,K);else pt(H.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,Z,0);M(T)?b(Z):T.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&te(P)}function B(P){let T=P.textures;for(let H=0,et=T.length;H<et;H++){let j=T[H];if(M(j)&&j.mipmapsAutoUpdate===!0){let lt=E(P),ut=i.get(j).__webglTexture;e.bindTexture(lt,ut),b(lt),e.unbindTexture()}}}let De=[];function ee(P){if(P.samples>0){if(ot(P)===!1){let T=P.textures,H=P.width,et=P.height,j=s.COLOR_BUFFER_BIT,lt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(P),Z=T.length>1;if(Z)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let Tt=i.get(T[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Tt,0)}s.blitFramebuffer(0,0,H,et,0,0,H,et,j,s.NEAREST),l===!0&&(De.length=0,De.push(s.COLOR_ATTACHMENT0+ht),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&De.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let Tt=i.get(T[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ge(P){return Math.min(n.maxSamples,P.samples)}function ot(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ce(P){let T=a.render.frame;f.get(P)!==T&&(f.set(P,T),P.update())}function Bt(P,T){let H=P.colorSpace,et=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==mr&&H!==gn&&(re.getTransfer(H)===pe?(et!==ki||j!==ci)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",H)),T}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=J,this.getTextureUnits=at,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=Et,this.setTexture3D=Nt,this.setTextureCube=xt,this.rebindTextures=ne,this.setupRenderTarget=he,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=R}function zy(s,t){function e(i,n=gn){let r,a=re.getTransfer(n);if(i===ci)return s.UNSIGNED_BYTE;if(i===Ko)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Jo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ph)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return s.BYTE;if(i===dh)return s.SHORT;if(i===Xs)return s.UNSIGNED_SHORT;if(i===Zo)return s.INT;if(i===Fi)return s.UNSIGNED_INT;if(i===wi)return s.FLOAT;if(i===Oi)return s.HALF_FLOAT;if(i===mh)return s.ALPHA;if(i===gh)return s.RGB;if(i===ki)return s.RGBA;if(i===Zi)return s.DEPTH_COMPONENT;if(i===ji)return s.DEPTH_STENCIL;if(i===xh)return s.RED;if(i===jo)return s.RED_INTEGER;if(i===Fn)return s.RG;if(i===Qo)return s.RG_INTEGER;if(i===tl)return s.RGBA_INTEGER;if(i===Yr||i===Zr||i===Kr||i===Jr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===il||i===nl||i===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===jr||i===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rl||i===al)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ll)return r.COMPRESSED_R11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===jr)return r.COMPRESSED_RG11_EAC;if(i===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===bl||i===Ml||i===Sl||i===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ul)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Tl||i===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===El)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rl||i===Cl||i===Qr||i===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Si({vertexShader:Hy,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Di{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,m=null,p=null,u=null,g=null,_=typeof XRWebGLBinding<"u",h=new Hh,d={},y=e.getContextAttributes(),M=null,b=null,E=[],v=[],x=new Q,w=null,I=null,C=new Xe;C.viewport=new ve;let N=new Xe;N.viewport=new ve;let z=[C,N],O=new $o,S=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=E[Y];return gt===void 0&&(gt=new Us,E[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=E[Y];return gt===void 0&&(gt=new Us,E[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=E[Y];return gt===void 0&&(gt=new Us,E[Y]=gt),gt.getHandSpace()};function F(Y){let gt=v.indexOf(Y.inputSource);if(gt===-1)return;let Et=E[gt];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,c||a),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",X);for(let Y=0;Y<E.length;Y++){let gt=v[Y];gt!==null&&(v[Y]=null,E[Y].disconnect(gt))}S=null,R=null,h.reset();for(let Y in d)delete d[Y];if(t.setRenderTarget(M),u=null,p=null,m=null,n=null,b=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(n,e)),m},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",U),n.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Nt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?ji:Zi,Nt=y.stencil?ss:Fi);let Ut={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(Ut),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new pi(p.textureWidth,p.textureHeight,{format:ki,type:ci,depthTexture:new pn(p.textureWidth,p.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new pi(u.framebufferWidth,u.framebufferHeight,{format:ki,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),zt.setContext(n),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function X(Y){for(let gt=0;gt<Y.removed.length;gt++){let Et=Y.removed[gt],Nt=v.indexOf(Et);Nt>=0&&(v[Nt]=null,E[Nt].disconnect(Et))}for(let gt=0;gt<Y.added.length;gt++){let Et=Y.added[gt],Nt=v.indexOf(Et);if(Nt===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=v.length){v.push(Et),Nt=Ut;break}else if(v[Ut]===null){v[Ut]=Et,Nt=Ut;break}if(Nt===-1)break}let xt=E[Nt];xt&&xt.connect(Et)}}function V(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let gt=Y.near,Et=Y.far;h.texture!==null&&(h.depthNear>0&&(gt=h.depthNear),h.depthFar>0&&(Et=h.depthFar)),O.near=N.near=C.near=gt,O.far=N.far=C.far=Et,(S!==O.near||R!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),S=O.near,R=O.far),O.layers.mask=Y.layers.mask|6,C.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Nt=Y.parent,xt=O.cameras;V(O,Nt);for(let Ut=0;Ut<xt.length;Ut++)V(xt[Ut],Nt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,O,Nt)};function J(Y,gt,Et){Et===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ls*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(Y){return d[Y]};let at=null;function Mt(Y,gt){if(f=gt.getViewerPose(c||a),g=gt,f!==null){let Et=f.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Nt=!1;Et.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let kt=0;kt<Et.length;kt++){let Qt=Et[kt],ae=null;if(u!==null)ae=u.getViewport(Qt);else{let ct=m.getViewSubImage(p,Qt);ae=ct.viewport,kt===0&&(t.setRenderTargetTextures(b,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(b))}let tt=z[kt];tt===void 0&&(tt=new Xe,tt.layers.enable(kt),tt.viewport=new ve,z[kt]=tt),tt.matrix.fromArray(Qt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Qt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ae.x,ae.y,ae.width,ae.height),kt===0&&(O.matrix.copy(tt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push(tt)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){m=i.getBinding();let kt=m.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&h.init(kt,n.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),m=i.getBinding();for(let kt=0;kt<Et.length;kt++){let Qt=Et[kt].camera;if(Qt){let ae=d[Qt];ae||(ae=new Ar,d[Qt]=ae);let tt=m.getCameraImage(Qt);ae.sourceTexture=tt}}}}for(let Et=0;Et<E.length;Et++){let Nt=v[Et],xt=E[Et];Nt!==null&&xt!==void 0&&xt.update(Nt,gt,c||a)}at&&at(Y,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let zt=new Lf;zt.setAnimationLoop(Mt),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}},Vy=new me,Gf=new Xt;Gf.set(-1,0,0,0,1,0,0,0,1);function Wy(s,t){function e(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function i(h,d){d.color.getRGB(h.fogColor.value,Rh(s)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function n(h,d,y,M,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(h,d):d.isMeshLambertMaterial?(r(h,d),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(h,d),m(h,d)):d.isMeshPhongMaterial?(r(h,d),f(h,d),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(h,d),p(h,d),d.isMeshPhysicalMaterial&&u(h,d,b)):d.isMeshMatcapMaterial?(r(h,d),g(h,d)):d.isMeshDepthMaterial?r(h,d):d.isMeshDistanceMaterial?(r(h,d),_(h,d)):d.isMeshNormalMaterial?r(h,d):d.isLineBasicMaterial?(a(h,d),d.isLineDashedMaterial&&o(h,d)):d.isPointsMaterial?l(h,d,y,M):d.isSpriteMaterial?c(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,e(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===si&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,e(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===si&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,e(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,e(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);let y=t.get(d),M=y.envMap,b=y.envMapRotation;M&&(h.envMap.value=M,h.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Gf),h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,h.aoMapTransform))}function a(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform))}function o(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function l(h,d,y,M){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*y,h.scale.value=M*.5,d.map&&(h.map.value=d.map,e(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function c(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function f(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function m(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function p(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function u(h,d,y){h.ior.value=d.ior,d.diffuseRoughness>0&&(h.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===si&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.retroreflectivity>0&&(h.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,d){d.matcap&&(h.matcap.value=d.matcap)}function _(h,d){let y=t.get(d).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Xy(s,t,e,i){let n={},r={};function a(y,M){let b=M.program;i.uniformBlockBinding(y,b,n[y.id])}function o(y,M){let b=n[y.id];b===void 0&&(g(y),b=l(y),n[y.id]=b,y.addEventListener("dispose",h));let E=M.program;i.updateUBOMapping(y,E);let v=t.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let M=s.createBuffer(),b=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=n[y.id],b=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let v=0,x=b.length;v<x;v++){let w=b[v];if(Array.isArray(w))for(let I=0,C=w.length;I<C;I++)f(w[I],v,I,E);else f(w,v,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,M,b,E){if(p(y,M,b,E)===!0){let v=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let C=x[I],N=_(C,!0);m(C,y.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,y.__data)}}function m(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function p(y,M,b,E){let v=y.value,x=M+"_"+b;if(Array.isArray(v)){E[x]===void 0&&(E[x]=[]);let w=E[x],I=!1;for(let C=0;C<v.length;C++)u(v[C],w,C)===!0&&(I=!0);return I}return u(v,E,x)}function u(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let E=M[b];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(y){let M=y.uniforms,b=0,E=16;for(let x=0,w=M.length;x<w;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,N=I.length;C<N;C++){let z=I[C],O=Array.isArray(z.value)?z.value:[z.value],S=Array.isArray(M[x])||Array.isArray(z.value),R=b;for(let U=0,X=O.length;U<X;U++){let V=O[U],J=_(V,S),at=b%E,Mt=at%J.boundary,zt=at+Mt;b+=Mt,zt!==0&&E-zt<J.storage&&(b+=E-zt),U===0&&(R=b),b+=J.storage}let F=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new F((b-R)/Float32Array.BYTES_PER_ELEMENT),z.__offset=R}}let v=b%E;return v>0&&(b+=E-v),y.__size=b,y.__cache={},this}function _(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function h(y){let M=y.target;M.removeEventListener("dispose",h),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function d(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:d}}var $y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function qy(){return Qi===null&&(Qi=new Mo($y,16,16,Fn,Oi),Qi.name="DFG_LUT",Qi.minFilter=ii,Qi.magFilter=ii,Qi.wrapS=$i,Qi.wrapT=$i,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var qs=class{constructor(t={}){let{canvas:e=Jd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:u=ci}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=u,h=new Set([tl,Qo,jo]),d=new Set([ci,Fi,Xs,ss,Ko,Jo]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,v=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,z=null,O=null,S=null,R=null;this._outputColorSpace=Ee;let F=0,U=0,X=null,V=-1,J=null,at=new ve,Mt=new ve,zt=null,Y=new Lt(0),gt=0,Et=e.width,Nt=e.height,xt=1,Ut=null,be=null,kt=new ve(0,0,Et,Nt),Qt=new ve(0,0,Et,Nt),ae=!1,tt=new En,ct=new So,rt=!1,wt=!1,pt=new me,$t=new L,It=new ve,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function he(){return X===null?xt:1}let B=i;function De(A,k){return e.getContext(A,k)}let ee,ge,ot,Ce,Bt,Vt,P,T,H,et,j,lt,ut,Z,K,ht,Tt,D,q,it,st,mt,_t;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),B===null){let k="webgl2";if(B=De(k,A),B===null)throw De(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(A){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ft("WebGLRenderer: "+A.message),A}function Ht(){ee=new s_(B),ee.init(),st=new zy(B,ee),ge=new qx(B,ee,t,st),ot=new ky(B,ee),ge.reversedDepthBuffer&&p&&ot.buffers.depth.setReversed(!0),O=B.createFramebuffer(),S=B.createFramebuffer(),R=B.createFramebuffer(),Ce=new o_(B),Bt=new wy,Vt=new By(B,ee,ot,Bt,ge,st,Ce),P=new n_(C),T=new a0(B),mt=new Xx(B,T),H=new r_(B,T,Ce,mt),et=new c_(B,H,T,mt,Ce),D=new l_(B,ge,Vt),K=new Yx(Bt),j=new Sy(C,P,ee,ge,mt,K),lt=new Wy(C,Bt),ut=new Ty,Z=new Ly(ee),Tt=new Wx(C,P,ot,et,g,l),ht=new Oy(C,et,ge),_t=new Xy(B,Ce,ge,ot),q=new $x(B,ee,Ce),it=new a_(B,ee,Ce),Ce.programs=j.programs,C.capabilities=ge,C.extensions=ee,C.properties=Bt,C.renderLists=ut,C.shadowMap=ht,C.state=ot,C.info=Ce}_!==ci&&(I=new u_(_,e.width,e.height,o,n,r));let nt=new Gh(C,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(A){A===void 0||A===xt||(xt=A,this.setSize(Et,Nt,!1))},this.getSize=function(A){return A.set(Et,Nt)},this.setSize=function(A,k,$=!0){if(nt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=A,Nt=k,e.width=Math.floor(A*xt),e.height=Math.floor(k*xt),$===!0&&(e.style.width=A+"px",e.style.height=k+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Et*xt,Nt*xt).floor()},this.setDrawingBufferSize=function(A,k,$){Et=A,Nt=k,xt=$,e.width=Math.floor(A*$),e.height=Math.floor(k*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===ci){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(at)},this.getViewport=function(A){return A.copy(kt)},this.setViewport=function(A,k,$,G){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,k,$,G),ot.viewport(at.copy(kt).multiplyScalar(he()).round())},this.getScissor=function(A){return A.copy(Qt)},this.setScissor=function(A,k,$,G){A.isVector4?Qt.set(A.x,A.y,A.z,A.w):Qt.set(A,k,$,G),ot.scissor(Mt.copy(Qt).multiplyScalar(he()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(A){ot.setScissorTest(ae=A)},this.setOpaqueSort=function(A){Ut=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,$=!0){let G=0;if(A){let W=!1;if(X!==null){let dt=X.texture.format;W=h.has(dt)}if(W){let dt=X.texture.type,At=d.has(dt),ft=Tt.getClearColor(),bt=Tt.getClearAlpha(),Dt=ft.r,Gt=ft.g,se=ft.b;At?(y[0]=Dt,y[1]=Gt,y[2]=se,y[3]=bt,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Dt,M[1]=Gt,M[2]=se,M[3]=bt,B.clearBufferiv(B.COLOR,0,M))}else G|=B.COLOR_BUFFER_BIT}k&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),I!==null&&I.dispose(),Tt.dispose(),ut.dispose(),Z.dispose(),Vt.dispose(),Bt.dispose(),P.dispose(),et.dispose(),H.dispose(),mt.dispose(),_t.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",yu),nt.removeEventListener("sessionend",vu),Bn.stop()};function Yt(A){A.preventDefault(),_r("WebGLRenderer: Context Lost."),N=!0}function Pt(){_r("WebGLRenderer: Context Restored."),N=!1;let A=Ce.autoReset,k=ht.enabled,$=ht.autoUpdate,G=ht.needsUpdate,W=ht.type;Ht(),Ce.autoReset=A,ht.enabled=k,ht.autoUpdate=$,ht.needsUpdate=G,ht.type=W}function yt(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){let k=A.target;k.removeEventListener("dispose",Kt),Ne(k)}function Ne(A){Ai(A),Bt.remove(A)}function Ai(A){let k=Bt.get(A).programs;k!==void 0&&(k.forEach(function($){j.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,$,G,W,dt){k===null&&(k=te);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=Lp(A,k,$,G,W);ot.setMaterial(G,At);let bt=$.index,Dt=1;if(G.wireframe===!0){if(bt=H.getWireframeAttribute($),bt===void 0)return;Dt=2}let Gt=$.drawRange,se=$.attributes.position,Ct=Gt.start*Dt,ie=(Gt.start+Gt.count)*Dt;dt!==null&&(Ct=Math.max(Ct,dt.start*Dt),ie=Math.min(ie,(dt.start+dt.count)*Dt)),bt!==null?(Ct=Math.max(Ct,0),ie=Math.min(ie,bt.count)):se!=null&&(Ct=Math.max(Ct,0),ie=Math.min(ie,se.count));let Pe=ie-Ct;if(Pe<0||Pe===1/0)return;mt.setup(W,G,ft,$,bt);let ye,xe=q;if(bt!==null&&(ye=T.get(bt),xe=it,xe.setIndex(ye)),W.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*he()),xe.setMode(B.LINES)):xe.setMode(B.TRIANGLES);else if(W.isLine){let qe=G.linewidth;qe===void 0&&(qe=1),ot.setLineWidth(qe*he()),W.isLineSegments?xe.setMode(B.LINES):W.isLineLoop?xe.setMode(B.LINE_LOOP):xe.setMode(B.LINE_STRIP)}else W.isPoints?xe.setMode(B.POINTS):W.isSprite&&xe.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,Rt=W._multiDrawCounts,Qe=W._multiDrawCount,ue=bt?T.get(bt).bytesPerElement:1,zn=Bt.get(G).currentProgram.getUniforms();for(let Ye=0;Ye<Qe;Ye++)zn.setValue(B,"_gl_DrawID",Ye),xe.render(qe[Ye]/ue,Rt[Ye])}else if(W.isInstancedMesh)xe.renderInstances(Ct,Pe,W.count);else if($.isInstancedBufferGeometry){let qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,qe);xe.renderInstances(Ct,Pe,Rt)}else xe.render(Ct,Pe)};function _u(A,k,$,G){z!==null&&A.isNodeMaterial&&z.setObject(G,A),rt===!0&&K.setState(A,$,!1),A.transparent===!0&&A.side===we&&A.forceSinglePass===!1?(A.side=si,A.needsUpdate=!0,er(A,k,G),A.side=Nn,A.needsUpdate=!0,er(A,k,G),A.side=we):er(A,k,G)}this.compile=function(A,k,$=null){$===null&&($=A),z!==null&&z.renderStart(A,k,$),v=Z.get($),v.init(k),w.push(v),$.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),A!==$&&A.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights(),z!==null&&z.updateLights(v.state.lightsArray),wt=this.localClippingEnabled,rt=K.init(this.clippingPlanes,wt),rt===!0&&K.setGlobalState(this.clippingPlanes,k),z!==null&&ht.render(v.state.shadowsArray,$,k);let G=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){let ft=dt[At];_u(ft,$,k,W),G.add(ft)}else _u(dt,$,k,W),G.add(dt)}),v=w.pop(),z!==null&&z.renderEnd(),G},this.compileAsync=function(A,k,$=null){let G=this.compile(A,k,$);return new Promise(W=>{function dt(){if(G.forEach(function(At){let bt=Bt.get(At).currentProgram;(bt===void 0||bt.isReady())&&G.delete(At)}),G.size===0){W(A);return}setTimeout(dt,10)}ee.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let oc=null;function Pp(A){oc&&oc(A)}function yu(){Bn.stop()}function vu(){Bn.start()}let Bn=new Lf;Bn.setAnimationLoop(Pp),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(A){oc=A,nt.setAnimationLoop(A),A===null?Bn.stop():Bn.start()},nt.addEventListener("sessionstart",yu),nt.addEventListener("sessionend",vu),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(A,k);let $=nt.enabled===!0&&nt.isPresenting===!0,G=I!==null&&(X===null||$)&&I.begin(C,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(k),k=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,k,X),v=Z.get(A,w.length),v.init(k),v.state.textureUnits=Vt.getTextureUnits(),w.push(v),pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ct.setFromArrayCamera(k):tt.setFromProjectionMatrix(pt,Mi,k.reversedDepth),wt=this.localClippingEnabled,rt=K.init(this.clippingPlanes,wt),E=ut.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let At=C.xr.getDepthSensingMesh();At!==null&&lc(At,k,-1/0,C.sortObjects)}lc(A,k,0,C.sortObjects),E.finish(),z!==null&&z.updateLights(v.state.lightsArray),C.sortObjects===!0&&E.sort(Ut,be),ne=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ne&&Tt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),rt===!0&&K.beginShadows();let W=v.state.shadowsArray;if(ht.render(W,A,k),rt===!0&&K.endShadows(),(G&&I.hasRenderPass())===!1){let At=E.opaque,ft=E.transmissive;if(v.setupLights(),k.isArrayCamera){let bt=k.cameras;if(ft.length>0)for(let Dt=0,Gt=bt.length;Dt<Gt;Dt++){let se=bt[Dt];Mu(At,ft,A,se)}ne&&Tt.render(A);for(let Dt=0,Gt=bt.length;Dt<Gt;Dt++){let se=bt[Dt];bu(E,A,se,se.viewport)}}else ft.length>0&&Mu(At,ft,A,k),ne&&Tt.render(A),bu(E,A,k)}X!==null&&U===0&&(Vt.updateMultisampleRenderTarget(X),Vt.updateRenderTargetMipmap(X)),G&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,k),mt.resetDefaultState(),V=-1,J=null,w.pop(),w.length>0?(v=w[w.length-1],Vt.setTextureUnits(v.state.textureUnits),rt===!0&&K.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,z!==null&&z.renderEnd()};function lc(A,k,$,G){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let At=k.isArrayCamera?ct:tt;if(!A.frustumCulled||A.intersectsFrustum(At)){G&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pt);let ft=et.update(A),bt=A.material;bt.visible&&E.push(A,ft,bt,$,It.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let At=k.isArrayCamera?ct:tt;if(!A.frustumCulled||A.intersectsFrustum(At)){let ft=et.update(A),bt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),It.copy(ft.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(pt)),Array.isArray(bt)){let Dt=ft.groups;for(let Gt=0,se=Dt.length;Gt<se;Gt++){let Ct=Dt[Gt],ie=bt[Ct.materialIndex];ie&&ie.visible&&E.push(A,ft,ie,$,It.z,Ct,k)}}else bt.visible&&E.push(A,ft,bt,$,It.z,null,k)}}}let dt=A.children;for(let At=0,ft=dt.length;At<ft;At++)lc(dt[At],k,$,G)}function bu(A,k,$,G){let{opaque:W,transmissive:dt,transparent:At}=A;v.setupLightsView($),rt===!0&&K.setGlobalState(C.clippingPlanes,$),G&&ot.viewport(at.copy(G)),W.length>0&&va(W,k,$),dt.length>0&&va(dt,k,$),At.length>0&&va(At,k,$),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Mu(A,k,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[G.id]===void 0){let Ct=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[G.id]=new pi(1,1,{generateMipmaps:!0,type:Ct?Oi:ci,minFilter:ns,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let dt=v.state.transmissionRenderTarget[G.id],At=G.viewport||at;dt.setSize(At.z*C.transmissionResolutionScale,At.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),bt=C.getActiveCubeFace(),Dt=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(Y),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),ne&&Tt.render($);let Gt=C.toneMapping;C.toneMapping=Ji;let se=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),v.setupLightsView(G),rt===!0&&K.setGlobalState(C.clippingPlanes,G),va(A,$,G),Vt.updateMultisampleRenderTarget(dt),Vt.updateRenderTargetMipmap(dt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ie=0,Pe=k.length;ie<Pe;ie++){let ye=k[ie],{object:xe,geometry:qe,material:Rt,group:Qe}=ye;if(Rt.side===we&&xe.layers.test(G.layers)){let ue=Rt.side;Rt.side=si,Rt.needsUpdate=!0,Su(xe,$,G,qe,Rt,Qe),Rt.side=ue,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Vt.updateMultisampleRenderTarget(dt),Vt.updateRenderTargetMipmap(dt))}C.setRenderTarget(ft,bt,Dt),C.setClearColor(Y,gt),se!==void 0&&(G.viewport=se),C.toneMapping=Gt}function va(A,k,$){let G=k.isScene===!0?k.overrideMaterial:null;for(let W=0,dt=A.length;W<dt;W++){let At=A[W],{object:ft,geometry:bt,group:Dt}=At,Gt=At.material;Gt.allowOverride===!0&&G!==null&&(Gt=G),ft.layers.test($.layers)&&Su(ft,k,$,bt,Gt,Dt)}}function Su(A,k,$,G,W,dt){z!==null&&W.isNodeMaterial&&z.setObject(A,W),A.onBeforeRender(C,k,$,G,W,dt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(C,k,$,G,A,dt),W.transparent===!0&&W.side===we&&W.forceSinglePass===!1?(W.side=si,W.needsUpdate=!0,C.renderBufferDirect($,k,G,W,A,dt),W.side=Nn,W.needsUpdate=!0,C.renderBufferDirect($,k,G,W,A,dt),W.side=we):C.renderBufferDirect($,k,G,W,A,dt),A.onAfterRender(C,k,$,G,W,dt)}function wu(A){let k=0;for(let $ of A)$.texture!==null&&k++;return k}function er(A,k,$){k.isScene!==!0&&(k=te);let G=Bt.get(A),W=v.state.lights,dt=v.state.shadowsArray,At=W.state.version,ft=j.getParameters(A,W.state,dt,k,$,v.state.lightProbeGridArray),bt=j.getProgramCacheKey(ft),Dt=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;let Gt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=P.get(A.envMap||G.environment,Gt),G.envMapRotation=G.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Kt),Dt=new Map,G.programs=Dt,G.programVariants=new Map);let se=Dt.get(bt);if(se!==void 0){if(G.currentProgram===se&&G.lightsStateVersion===At)return Tu(A,ft),se}else ft.uniforms=j.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,$,ft),A.onBeforeCompile(ft,C),se=j.acquireProgram(ft,bt),Dt.set(bt,se),G.uniforms=ft.uniforms;let Ct=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ct.clippingPlanes=K.uniform),Tu(A,ft),G.needsLights=Np(A),G.lightsStateVersion=At,G.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=wu(v.state.lightProbeGridArray),G.currentProgram=se,G.uniformsList=null,se}function Ip(A,k,$,G,W){let dt=Bt.get(A),At=dt.currentProgram.id+","+G+","+W,ft=dt.programVariants.get(At);return ft===void 0?(ft=er(A,k,$),dt.programVariants.set(At,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=G,dt.toneMapping=W),ft}function Eu(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=$s.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Tu(A,k){let $=Bt.get(A);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Lp(A,k,$,G,W){k.isScene!==!0&&(k=te),Vt.resetTextureUnits();let dt=k.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,ft=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:re.workingColorSpace,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Dt=P.get(G.envMap||At,bt),Gt=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!$.morphAttributes.position,ie=!!$.morphAttributes.normal,Pe=!!$.morphAttributes.color,ye=Ji;G.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ye=C.toneMapping);let xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,qe=xe!==void 0?xe.length:0,Rt=Bt.get(G),Qe=v.state.lights;if(rt===!0&&(wt===!0||A!==J)){let Me=A===J&&G.id===V;K.setState(G,A,Me)}let ue=!1,zn=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Qe.state.version||W.isBatchedMesh&&Rt.batching===!1||!W.isBatchedMesh&&Rt.batching===!0||W.isBatchedMesh&&Rt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Rt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Rt.instancing===!1||!W.isInstancedMesh&&Rt.instancing===!0||W.isSkinnedMesh&&Rt.skinning===!1||!W.isSkinnedMesh&&Rt.skinning===!0||W.isInstancedMesh&&Rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Rt.instancingMorph===!1&&W.morphTexture!==null||Rt.envMap!==Dt||G.fog===!0&&Rt.fog!==dt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==Gt||Rt.vertexTangents!==se||Rt.morphTargets!==Ct||Rt.morphNormals!==ie||Rt.morphColors!==Pe||Rt.morphTargetsCount!==qe||Rt.numLightProbeGrids!==wu(v.state.lightProbeGridArray)?ue=!0:(Rt.outputColorSpace!==ft||Rt.toneMapping!==ye)&&(zn=!0):(ue=!0,Rt.__version=G.version);let Ye=Rt.currentProgram;(ue===!0||zn===!0)&&(Ye=zn===!0?Ip(G,k,W,ft,ye):er(G,k,W),z&&G.isNodeMaterial&&z.onUpdateProgram(G,Ye,Rt));let ba=!1,_n=!1,Hn=!1,le=Ye.getUniforms(),Ve=Rt.uniforms;if(ot.useProgram(Ye.program)&&(ba=!0,_n=!0,Hn=!0),G.id!==V&&(V=G.id,_n=!0),ba||J!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),le.setValue(B,"projectionMatrix",A.projectionMatrix),le.setValue(B,"viewMatrix",A.matrixWorldInverse);let Oe=le.map.cameraPosition;Oe!==void 0&&Oe.setValue(B,$t.setFromMatrixPosition(A.matrixWorld)),ge.logarithmicDepthBuffer&&le.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,_n=!0,Hn=!0)}if(Rt.needsLights&&(Qe.state.sunShadowMap.length>0&&le.setValue(B,"sunShadowMap",Qe.state.sunShadowMap,Vt),Qe.state.directionalShadowMap.length>0&&le.setValue(B,"directionalShadowMap",Qe.state.directionalShadowMap,Vt),Qe.state.spotShadowMap.length>0&&le.setValue(B,"spotShadowMap",Qe.state.spotShadowMap,Vt),Qe.state.pointShadowMap.length>0&&le.setValue(B,"pointShadowMap",Qe.state.pointShadowMap,Vt)),W.isSkinnedMesh){le.setOptional(B,W,"bindMatrix"),le.setOptional(B,W,"bindMatrixInverse");let Me=W.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),le.setValue(B,"boneTexture",Me.boneTexture,Vt))}W.isBatchedMesh&&(le.setOptional(B,W,"batchingTexture"),le.setValue(B,"batchingTexture",W._matricesTexture,Vt),le.setOptional(B,W,"batchingIdTexture"),le.setValue(B,"batchingIdTexture",W._indirectTexture,Vt),le.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&le.setValue(B,"batchingColorTexture",W._colorsTexture,Vt));let Ri=$.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&D.update(W,$,Ye),(_n||Rt.receiveShadow!==W.receiveShadow)&&(Rt.receiveShadow=W.receiveShadow,le.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(Ve.envMapIntensity.value=k.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=qy()),_n){if(le.setValue(B,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&Dp(Ve,Hn),dt&&G.fog===!0&&lt.refreshFogUniforms(Ve,dt),lt.refreshMaterialUniforms(Ve,G,xt,Nt,v.state.transmissionRenderTarget[A.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Me=b,Oe=0;for(let Vi of v.state.lightProbeGridArray)Vi.texture!==null&&(Me.textures[Oe]=Vi.texture,Me.min[Oe]=Vi.boundingBox.min,Me.max[Oe]=Vi.boundingBox.max,Me.resolution[Oe]=Vi.resolution,Me.intensity[Oe]=Vi.intensity,Oe++);for(let Vi in Me)Me[Vi].length=Oe;Ve.probesSH.value=Me.textures,Ve.probesMin.value=Me.min,Ve.probesMax.value=Me.max,Ve.probesResolution.value=Me.resolution,Ve.probesIntensity.value=Me.intensity}$s.upload(B,Eu(Rt),Ve,Vt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&($s.upload(B,Eu(Rt),Ve,Vt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(B,"center",W.center),le.setValue(B,"modelViewMatrix",W.modelViewMatrix),le.setValue(B,"normalMatrix",W.normalMatrix),le.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Me=G.uniformsGroups;for(let Oe=0,Vi=Me.length;Oe<Vi;Oe++){let Ru=Me[Oe];_t.update(Ru,Ye),_t.bind(Ru,Ye)}}return Ye}function Dp(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Np(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,k,$){let G=Bt.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Bt.get(A.texture).__webglTexture=k,Bt.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let $=Bt.get(A);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,$=0){X=A,F=k,U=$;let G=null,W=!1,dt=!1;if(A){let ft=Bt.get(A);if(ft.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(B.FRAMEBUFFER,ft.__webglFramebuffer),at.copy(A.viewport),Mt.copy(A.scissor),zt=A.scissorTest,ot.viewport(at),ot.scissor(Mt),ot.setScissorTest(zt),V=-1;return}else if(ft.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(ft.__hasExternalTextures)Vt.rebindTextures(A,Bt.get(A.texture).__webglTexture,Bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Gt=A.depthTexture;if(ft.__boundDepthTexture!==Gt){if(Gt!==null&&Bt.has(Gt)&&(A.width!==Gt.image.width||A.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let bt=A.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(dt=!0);let Dt=Bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Dt[k])?G=Dt[k][$]:G=Dt[k],W=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?G=Bt.get(A).__webglMultisampledFramebuffer:Array.isArray(Dt)?G=Dt[$]:G=Dt,at.copy(A.viewport),Mt.copy(A.scissor),zt=A.scissorTest}else at.copy(kt).multiplyScalar(xt).round(),Mt.copy(Qt).multiplyScalar(xt).round(),zt=ae;if($!==0&&(G=O),ot.bindFramebuffer(B.FRAMEBUFFER,G)&&ot.drawBuffers(A,G),ot.viewport(at),ot.scissor(Mt),ot.setScissorTest(zt),W){let ft=Bt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,ft.__webglTexture,$)}else if(dt){let ft=k;for(let bt=0;bt<A.textures.length;bt++){let Dt=Bt.get(A.textures[bt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,$,ft)}}else if(A!==null&&$!==0){let ft=Bt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,$)}V=-1};function Au(A){let k=Bt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=ge.textureFormatReadable(A.format),k.__typeReadable=ge.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,$,G,W,dt,At,ft=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt){let Dt=ot.getBoundFramebuffer(B.READ_FRAMEBUFFER);ot.bindFramebuffer(B.READ_FRAMEBUFFER,bt);try{let Gt=A.textures[ft],se=Gt.format,Ct=Gt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let ie=Au(Gt);if(ie.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-G&&$>=0&&$<=A.height-W&&B.readPixels(k,$,G,W,st.convert(se),st.convert(Ct),dt)}finally{ot.bindFramebuffer(B.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(A,k,$,G,W,dt,At,ft=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt)if(k>=0&&k<=A.width-G&&$>=0&&$<=A.height-W){let Dt=ot.getBoundFramebuffer(B.READ_FRAMEBUFFER);ot.bindFramebuffer(B.READ_FRAMEBUFFER,bt);let Gt=A.textures[ft],se=Gt.format,Ct=Gt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let ie=Au(Gt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.bufferData(B.PIXEL_PACK_BUFFER,dt.byteLength,B.STREAM_READ),B.readPixels(k,$,G,W,st.convert(se),st.convert(Ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(B.READ_FRAMEBUFFER,Dt);let ye=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qd(B,ye,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,dt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Pe),B.deleteSync(ye),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,$=0){let G=Math.pow(2,-$),W=Math.floor(A.image.width*G),dt=Math.floor(A.image.height*G),At=k!==null?k.x:0,ft=k!==null?k.y:0;Vt.setTexture2D(A,0),ot.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,At,ft,W,dt),ot.unbindTexture()},this.copyTextureToTexture=function(A,k,$=null,G=null,W=0,dt=0){let At,ft,bt,Dt,Gt,se,Ct,ie,Pe,ye=A.isCompressedTexture?A.mipmaps[dt]:A.image;if($!==null)At=$.max.x-$.min.x,ft=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,Gt=$.min.y,se=$.isBox3?$.min.z:0;else{let le=Math.pow(2,-W);At=Math.floor(A.width*le),ft=Math.floor(A.height*le),A.isDataArrayTexture?bt=ye.depth:A.isData3DTexture?bt=Math.floor(ye.depth*le):bt=1,Dt=0,Gt=0,se=0}G!==null?(Ct=G.x,ie=G.y,Pe=G.z):(Ct=0,ie=0,Pe=0);let xe=st.convert(k.format),qe=st.convert(k.type),Rt;k.isData3DTexture?(Vt.setTexture3D(k,0),Rt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),Rt=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),Rt=B.TEXTURE_2D),ot.activeTexture(B.TEXTURE0),ot.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),ot.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ot.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Qe=ot.getParameter(B.UNPACK_ROW_LENGTH),ue=ot.getParameter(B.UNPACK_IMAGE_HEIGHT),zn=ot.getParameter(B.UNPACK_SKIP_PIXELS),Ye=ot.getParameter(B.UNPACK_SKIP_ROWS),ba=ot.getParameter(B.UNPACK_SKIP_IMAGES);ot.pixelStorei(B.UNPACK_ROW_LENGTH,ye.width),ot.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ye.height),ot.pixelStorei(B.UNPACK_SKIP_PIXELS,Dt),ot.pixelStorei(B.UNPACK_SKIP_ROWS,Gt),ot.pixelStorei(B.UNPACK_SKIP_IMAGES,se);let _n=A.isDataArrayTexture||A.isData3DTexture,Hn=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let le=Bt.get(A),Ve=Bt.get(k),Ri=Bt.get(le.__renderTarget),Me=Bt.get(Ve.__renderTarget);ot.bindFramebuffer(B.READ_FRAMEBUFFER,Ri.__webglFramebuffer),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Oe=0;Oe<bt;Oe++)_n&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(A).__webglTexture,W,se+Oe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(k).__webglTexture,dt,Pe+Oe)),B.blitFramebuffer(Dt,Gt,Dt+At,Gt+ft,Ct,ie,Ct+At,ie+ft,B.DEPTH_BUFFER_BIT,B.NEAREST);ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Bt.has(A)){let le=Bt.get(A),Ve=Bt.get(k);ot.bindFramebuffer(B.READ_FRAMEBUFFER,S),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,R);for(let Ri=0;Ri<bt;Ri++)_n?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,le.__webglTexture,W,se+Ri):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,le.__webglTexture,W),Hn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.__webglTexture,dt,Pe+Ri):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ve.__webglTexture,dt),W!==0?B.blitFramebuffer(Dt,Gt,Dt+At,Gt+ft,Ct,ie,Ct+At,ie+ft,B.COLOR_BUFFER_BIT,B.NEAREST):Hn?B.copyTexSubImage3D(Rt,dt,Ct,ie,Pe+Ri,Dt,Gt,At,ft):B.copyTexSubImage2D(Rt,dt,Ct,ie,Dt,Gt,At,ft);ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Hn?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Rt,dt,Ct,ie,Pe,At,ft,bt,xe,qe,ye.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,dt,Ct,ie,Pe,ye.width,ye.height,bt,xe,ye.data):B.texSubImage3D(Rt,dt,Ct,ie,Pe,At,ft,bt,xe,qe,ye):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,dt,Ct,ie,At,ft,xe,qe,ye.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,dt,Ct,ie,ye.width,ye.height,xe,ye.data):B.texSubImage2D(B.TEXTURE_2D,dt,Ct,ie,At,ft,xe,qe,ye);ot.pixelStorei(B.UNPACK_ROW_LENGTH,Qe),ot.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue),ot.pixelStorei(B.UNPACK_SKIP_PIXELS,zn),ot.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),ot.pixelStorei(B.UNPACK_SKIP_IMAGES,ba),dt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),ot.unbindTexture()},this.initRenderTarget=function(A){Bt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){F=0,U=0,X=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Vf={type:"change"},Wh={type:"start"},Xf={type:"end"},zl=new dn,Wf=new ei,Yy=Math.cos(70*Th.DEG2RAD),Ge=new L,hi=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vh=1e-6,Hl=class extends Wr{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ln.ROTATE,MIDDLE:Ln.DOLLY,RIGHT:Ln.PAN},this.touches={ONE:Dn.ROTATE,TWO:Dn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new fi,this._lastTargetPosition=new L,this._quat=new fi().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gs,this._sphericalDelta=new Gs,this._scale=1,this._panOffset=new L,this._rotateStart=new Q,this._rotateEnd=new Q,this._rotateDelta=new Q,this._panStart=new Q,this._panEnd=new Q,this._panDelta=new Q,this._dollyStart=new Q,this._dollyEnd=new Q,this._dollyDelta=new Q,this._dollyDirection=new L,this._mouse=new Q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ky.bind(this),this._onPointerDown=Zy.bind(this),this._onPointerUp=Jy.bind(this),this._onContextMenu=sv.bind(this),this._onMouseWheel=tv.bind(this),this._onKeyDown=ev.bind(this),this._onTouchStart=iv.bind(this),this._onTouchMove=nv.bind(this),this._onMouseDown=jy.bind(this),this._onMouseMove=Qy.bind(this),this._interceptControlDown=rv.bind(this),this._interceptControlUp=av.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Vf),this.update(),this.state=fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=hi:i>Math.PI&&(i-=hi),n<-Math.PI?n+=hi:n>Math.PI&&(n-=hi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ge.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(zl.origin.copy(this.object.position),zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zl.direction))<Yy?this.object.lookAt(this.target):(Wf.setFromNormalAndCoplanarPoint(this.object.up,this.target),zl.intersectPlane(Wf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vh||this._lastTargetPosition.distanceToSquared(this.target)>Vh?(this.dispatchEvent(Vf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?hi/60*this.autoRotateSpeed*t:hi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Ge.copy(n).sub(this.target);let r=Ge.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/e.clientHeight),this._rotateUp(hi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/e.clientHeight),this._rotateUp(hi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Q,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Zy(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ky(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Jy(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xf),this.state=fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function jy(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ln.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=fe.DOLLY;break;case Ln.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}break;case Ln.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Wh)}function Qy(s){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function tv(s){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(s.preventDefault(),this.dispatchEvent(Wh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Xf))}function ev(s){this.enabled!==!1&&this._handleKeyDown(s)}function iv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Dn.ROTATE:if(this.enableRotate===!1){this.state=fe.NONE;break}this._handleTouchStartRotate(s),this.state=fe.TOUCH_ROTATE;break;case Dn.PAN:if(this.enablePan===!1){this.state=fe.NONE;break}this._handleTouchStartPan(s),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case Dn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=fe.TOUCH_DOLLY_PAN;break;case Dn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Wh)}function nv(s){switch(this._trackPointer(s),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=fe.NONE}}function sv(s){this.enabled!==!1&&s.preventDefault()}function rv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function av(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Bi=()=>Math.random().toString(36).slice(2,9),St=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Vl=()=>({version:1,floors:[{id:Bi(),name:"Erdgeschoss",rooms:[],openings:[],devices:[],furniture:[]}]});function Ks(s){for(let t of s.floors)t.furniture||=[];return s}var Wt=s=>(s||"").split(".")[0],ra=["light","switch","climate","media_player","cover","fan","lock","vacuum","lawn_mower","binary_sensor","sensor","camera","input_boolean","scene","script","humidifier","siren","valve"],On=["on","open","opening","playing","unlocked","cleaning","mowing","heat","cool","heat_cool","auto","dry","fan_only","tilted","gekippt","offen"];function zi(s){return!!s&&["on","open","opening","tilted","gekippt","offen","kipp"].includes(s.state)}var $f=s=>!!s&&["tilted","gekippt","kipp"].includes(s.state);function qf(s,t){if(t?.attributes?.icon)return t.attributes.icon;let e=Wt(s),i=t?.attributes?.device_class,n=t&&On.includes(t.state);return e==="binary_sensor"?{motion:"mdi:motion-sensor",occupancy:"mdi:motion-sensor",window:"mdi:window-open",door:"mdi:door",smoke:"mdi:smoke-detector",moisture:"mdi:water-alert"}[i]||"mdi:checkbox-blank-circle-outline":e==="sensor"?{temperature:"mdi:thermometer",humidity:"mdi:water-percent",power:"mdi:flash"}[i]||"mdi:eye":{light:n?"mdi:lightbulb-on":"mdi:lightbulb-outline",switch:"mdi:power-socket-de",climate:"mdi:thermostat",media_player:"mdi:speaker",cover:"mdi:window-shutter",fan:"mdi:fan",lock:n?"mdi:lock-open":"mdi:lock",vacuum:"mdi:robot-vacuum",lawn_mower:"mdi:robot-mower",device_tracker:"mdi:map-marker",water_heater:"mdi:water-boiler",remote:"mdi:remote",button:"mdi:gesture-tap-button",camera:"mdi:cctv",scene:"mdi:palette",script:"mdi:script-text-play",input_boolean:"mdi:toggle-switch",humidifier:"mdi:air-humidifier",siren:"mdi:alarm-light",valve:"mdi:valve"}[e]||"mdi:help-circle-outline"}function Wl(s){return{light:2.2,climate:1.1,media_player:.9,camera:2.2,fan:2,vacuum:.2}[Wt(s)]??1.1}function Xl(s){let t=s?.attributes||{};if(t.rgb_color)return t.rgb_color;let e=t.color_temp_kelvin;if(e){let i=Math.min(1,Math.max(0,(e-2200)/4300));return[255,Math.round(170+75*i),Math.round(80+175*i)]}return[255,200,110]}var aa=s=>(s?.attributes?.brightness??255)/255;function Js([s,t],e){let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let[a,o]=e[n],[l,c]=e[r];o>t!=c>t&&s<(l-a)*(t-o)/(c-o)+a&&(i=!i)}return i}function oa(s){let t=0,e=0,i=0;for(let n=0;n<s.length;n++){let[r,a]=s[n],[o,l]=s[(n+1)%s.length],c=r*l-o*a;t+=c,e+=(r+o)*c,i+=(a+l)*c}return Math.abs(t)<1e-6?s[0]:[e/(3*t),i/(3*t)]}function en([s,t],[e,i],[n,r]){let a=n-e,o=r-i,l=a*a+o*o||1e-9,c=Math.max(0,Math.min(1,((s-e)*a+(t-i)*o)/l)),f=e+c*a,m=i+c*o;return{x:f,y:m,t:c,dist:Math.hypot(s-f,t-m),len:Math.sqrt(l),angle:Math.atan2(o,a)}}function $l(s){let t=[];for(let i of s.rooms)for(let n=0;n<i.points.length;n++){let r=i.points[n],a=i.points[(n+1)%i.points.length],o=Math.atan2(a[1]-r[1],a[0]-r[0]);o<-1e-6&&(o+=Math.PI),o>=Math.PI-1e-6&&(o-=Math.PI);let l=Math.cos(o),c=Math.sin(o),f=-r[0]*c+r[1]*l,m=r[0]*l+r[1]*c,p=a[0]*l+a[1]*c,u=t.find(g=>Math.abs(g.ang-o)<.01&&Math.abs(g.off-f)<.08);u||t.push(u={ang:o,off:f,ux:l,uy:c,iv:[]}),u.iv.push([Math.min(m,p),Math.max(m,p)])}let e=[];for(let i of t){i.iv.sort((a,o)=>a[0]-o[0]);let n=[];for(let[a,o]of i.iv){let l=n[n.length-1];l&&a<=l[1]+.02?l[1]=Math.max(l[1],o):n.push([a,o])}let r=a=>[a*i.ux-i.off*i.uy,a*i.uy+i.off*i.ux];for(let[a,o]of n)e.push({a:r(a),b:r(o),len:o-a,ang:i.ang})}return e}var Yf={room:"Zimmer",garage:"Garage",carport:"Carport",terrace:"Terrasse / Balkon",garden:"Garten"},Hi=s=>s.kind||"room",ri=s=>["room","garage"].includes(Hi(s)),sa=s=>Math.abs(s.reduce((t,[e,i],n)=>{let[r,a]=s[(n+1)%s.length];return t+e*a-r*i},0))/2;function Fe(s,t){return s.rooms.filter(e=>Js(t,e.points)).sort((e,i)=>ri(i)-ri(e)||sa(e.points)-sa(i.points))[0]||null}var Gl={floorlamp:[1.4,1],gardenlamp:[.8,.8],tablelamp:[1,.7],ledstrip:[1,.7],stringlights:[1.6,.7]};function ql(s,t){let e=[],i=(n,r,a=1)=>{let o=n.entity&&t[n.entity];if(o?.state!=="on")return;let l=aa(o);e.push({x:n.x,y:n.y,h:r,level:l,color:Xl(o),strength:a})};for(let n of s.devices)(Wt(n.entity)==="light"||n.lamp)&&i(n,Math.min(n.h,2.4));for(let n of s.furniture)Gl[n.type]?i(n,...Gl[n.type]):["candle","snowman","starlight"].includes(n.type)?i(n,.8,.2):n.type==="xmastree"&&i(n,1,.3);for(let n of s.furniture){let r=["tv","walltv","projscreen"].includes(n.type)&&n.entity&&t[n.entity];r&&!["off","standby","unavailable","unknown"].includes(r.state)&&e.push({x:n.x,y:n.y,h:.9,level:.1,color:[120,170,255],strength:.8,noRays:!0})}return e}function Zf(s,t="auto",e=new Date){if(t==="day")return 1;if(t==="night")return 0;let i=s["sun.sun"];if(i?.attributes.elevation!=null)return Math.max(0,Math.min(1,(i.attributes.elevation+4)/10));if(i)return i.state==="above_horizon"?1:0;let n=e.getHours()+e.getMinutes()/60;return n>=7&&n<18?1:0}function Kf(s,t,e){let i=0;for(let n of s.openings){if(!t.points.some((l,c)=>en([n.x,n.y],l,t.points[(c+1)%t.points.length]).dist<.15))continue;let a=n.cover&&e[n.cover],o=a?a.attributes.current_position??(a.state==="closed"?0:100):100;n.type==="window"?i=Math.max(i,.08+.92*(o/100)):n.type==="garage"&&(zi(e[n.entity])||a&&o>0)&&(i=Math.max(i,a?o/100:1))}return i}var Qf={"clear-night":["Klare Nacht","night"],cloudy:["Bew\xF6lkt","cloudy"],exceptional:["Unwetter","cloudy-alert"],fog:["Nebel","fog"],hail:["Hagel","hail"],lightning:["Gewitter","lightning"],"lightning-rainy":["Gewitterregen","lightning-rainy"],partlycloudy:["Teils bew\xF6lkt","partly-cloudy"],pouring:["Starkregen","pouring"],rainy:["Regen","rainy"],snowy:["Schnee","snowy"],"snowy-rainy":["Schneeregen","snowy-rainy"],sunny:["Sonnig","sunny"],windy:["Windig","windy"],"windy-variant":["Windig","windy-variant"]},Le=s=>`<ha-icon icon="${St(s.includes(":")?s:`mdi:${s}`)}"></ha-icon>`,Jf=s=>Le(`weather-${Qf[s]?.[1]||"cloudy"}`),jf=s=>s==null?"\u2013":`${Math.round(s)}\xB0`,la=s=>s.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}),Xh=s=>{let t=Math.round((new Date(s).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5);return t<=0?"Heute":t===1?"Morgen":s.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"numeric"})},Yl=class{constructor(t,e,i){this.el=t,this.config=e,this.onChange=i,this.ui={hide:{},actions:null},this.forecast=[],this.events=[],this.actions=[],this.summary={rooms:0,lit:0,open:0}}set(t,e){let i=this.el.querySelector(`.${t}`);i.dataset.html!==e&&(i.innerHTML=e,i.dataset.html=e),i.hidden=!e}start(){this.stop(),this.clock=setInterval(()=>this.tick(),1e3),this.calendarTimer=setInterval(()=>this.loadCalendar(),9e5),this.running=!0,this.hass&&(this.tick(),this.subscribeForecast(),this.loadCalendar())}stop(){this.running=!1,clearInterval(this.clock),clearInterval(this.calendarTimer),this.unsub?.then(t=>t()).catch(()=>{}),this.unsub=this.forecastFor=null}ids(t){return Object.keys(this.hass.states).filter(e=>Wt(e)===t).sort()}get weatherId(){return this.config.weather_entity||this.ids("weather")[0]}update(t,e){let i=!this.hass;this.hass=t,e&&(this.summary=e),this.tick(),this.renderWeather(),this.renderPresence(),this.renderEvent(),this.renderSafety(),this.renderActions(),this.running&&(this.subscribeForecast(),i&&this.loadCalendar())}tick(){if(!this.hass)return;let t=new Date,e=t.getHours(),i=e<5?"Gute Nacht":e<11?"Guten Morgen":e<18?"Hallo":"Guten Abend",n=this.hass.user?.name?.split(" ")[0],{rooms:r,lit:a}=this.summary,o=(l,c)=>{let f=this.el.querySelector(l);f.textContent!==c&&(f.textContent=c)};o(".time",la(t)),o(".greet-title",n?`${i}, ${n}`:i),o(".greet-sub",`${t.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"})}${r?` \xB7 Licht in ${a} von ${r} R\xE4umen`:""}`)}async subscribeForecast(){let t=this.weatherId,e=t&&this.hass.states[t];if(!e||this.forecastFor===t||!this.hass.connection?.subscribeMessage)return;this.unsub?.then(n=>n()).catch(()=>{}),this.forecastFor=t;let i=e.attributes.supported_features||0;this.forecastType=i&1?"daily":i&4?"twice_daily":"hourly";try{this.unsub=this.hass.connection.subscribeMessage(n=>{this.forecast=n.forecast||[],this.renderWeather()},{type:"weather/subscribe_forecast",forecast_type:this.forecastType,entity_id:t}),await this.unsub}catch{this.unsub=null}}renderWeather(){let t=this.weatherId,e=t&&this.hass.states[t];if(!e)return this.set("weather","");let i=a=>{let o=new Date(a.datetime);return this.forecastType==="hourly"?la(o):o.toLocaleDateString("de-DE",{weekday:"short"}).replace(".","")},n=new Date().toDateString(),r=this.forecast.filter(a=>a.is_daytime!==!1&&(this.forecastType==="hourly"||new Date(a.datetime).toDateString()!==n)).slice(0,4);this.set("weather",`<button class="now" data-more="${St(t)}">${Jf(e.state)}<b>${jf(e.attributes.temperature)}</b><small>${St(Qf[e.state]?.[0]||e.state)}</small></button>
      ${r.map(a=>`<div class="day"><span>${St(i(a))}</span>${Jf(a.condition)}<b>${jf(a.temperature)}</b></div>`).join("")}`)}renderPresence(){let t=(this.config.persons||this.ids("person")).filter(e=>this.hass.states[e]&&!this.ui.hide[e]);this.set("presence",t.map(e=>{let i=this.hass.states[e],n=i.attributes,r=n.friendly_name||e,a=i.state==="home",o=a?"Zuhause":i.state==="not_home"?"Unterwegs":["unknown","unavailable"].includes(i.state)?"Unbekannt":i.state,l=n.entity_picture?`<img src="${St(n.entity_picture)}" alt="">`:`<i>${St(r[0].toUpperCase())}</i>`;return`<button class="person ${a?"home":""}" data-more="${St(e)}">${l}<span>${St(r)}<small>${St(o)}</small></span></button>`}).join(""))}async loadCalendar(){let t=this.config.calendars||this.ids("calendar");if(!t.length||!this.hass.callApi)return;let e=new Date,i=new Date(Date.now()+7*864e5),n=await Promise.all(t.map(r=>this.hass.callApi("GET",`calendars/${r}?start=${e.toISOString()}&end=${i.toISOString()}`).catch(()=>null)));this.calendarError=n.every(r=>r===null),this.events=n.flatMap(r=>r||[]).map(r=>({title:r.summary,allDay:!r.start.dateTime,start:new Date(r.start.dateTime||`${r.start.date}T00:00:00`)})).sort((r,a)=>r.start-a.start),this.renderEvent(),this.onChange()}renderEvent(){let t=(this.config.calendars||this.ids("calendar")).length,e=this.events[0],i=e?e.title:this.calendarError?"Kalender nicht erreichbar":"Keine Termine",n=e?`${Xh(e.start)}${e.allDay?"":` ${la(e.start)}`}${this.events.length>1?`, ${this.events.length-1} weitere`:""}`:"N\xE4chste 7 Tage";this.set("tile-event",t?`${Le("calendar-blank")}<span><b>${St(i)}</b><small>${St(n)}</small></span>`:"")}renderSafety(){let t=this.summary.open,e=this.ids("lock"),i=e.filter(a=>this.hass.states[a].state!=="locked"),n=e.length?i.length===1?`${this.hass.states[i[0]].attributes.friendly_name||"Schloss"} entriegelt`:i.length?`${i.length} Schl\xF6sser entriegelt`:e.length===1?`${this.hass.states[e[0]].attributes.friendly_name||"Haust\xFCr"} verriegelt`:"Alle Schl\xF6sser verriegelt":t?"Bitte pr\xFCfen":"Alles in Ordnung";this.el.querySelector(".tile-safe").classList.toggle("warn",t>0||i.length>0),this.set("tile-safe",`${Le(t?"window-open-variant":"shield-check-outline")}<span><b>${t?`${t} Fenster/T\xFCr${t===1?"":"en"} offen`:"Alles geschlossen"}</b><small>${n}</small></span>`)}actionList(){if(this.ui.actions)return this.ui.actions;if(this.config.actions)return this.config.actions;let t=(this.config.scenes||this.ids("scene").slice(0,5)).map(e=>({entity:e}));return t.length?t:[{name:"Alles aus",subtitle:"Licht und Musik",icon:"power",builtin:"alloff"},{name:"Alle Lichter an",subtitle:"Ganzes Haus",icon:"lightbulb-group",builtin:"allon"}]}renderActions(){this.actions=this.actionList().filter(e=>!e.off&&(e.builtin||e.snapshot||this.hass.states[e.entity]));let t=e=>/morgen/i.test(e)?"white-balance-sunny":/nacht|schlaf/i.test(e)?"weather-night":/film|kino|tv/i.test(e)?"movie-open-outline":/gehe|weg|\baus\b/i.test(e)?"logout":/home|hause|komme/i.test(e)?"home-import-outline":"palette-outline";this.set("quick",this.actions.map((e,i)=>{let n=e.name||this.hass.states[e.entity].attributes.friendly_name||e.entity,r=e.subtitle||(e.snapshot?"Eigene Szene":e.builtin?"":{scene:"Szene",script:"Skript",automation:"Automation",button:"Taste",input_button:"Taste"}[Wt(e.entity)]||"Umschalten");return`<button class="action" data-act="${i}">${Le(e.icon||t(n))}<span><b>${St(n)}</b><small>${St(r)}</small></span></button>`}).join(""))}};var Zl={locked:["Verriegelt","lock"],unlocked:["Entriegelt","lock-open-variant"],locking:["Wird verriegelt","lock-clock"],unlocking:["Wird entriegelt","lock-clock"],opening:["Wird ge\xF6ffnet","lock-clock"],open:["Falle ge\xF6ffnet","lock-open-variant"],jammed:["Klemmt","lock-alert"]},ca=s=>!s||["unavailable","unknown"].includes(s.state)?"offline":["locking","unlocking","opening"].includes(s.state)?`moving ${s.state}`:s.state,ov=(s,t)=>t?.floors.flatMap(e=>e.openings).find(e=>e.lock===s);function lv(s,t){let e=t.states[s]?.attributes.battery_level;if(e!=null)return Number(e);let i=t.entities?.[s]?.device_id,n=i&&Object.values(t.entities).find(a=>a.device_id===i&&t.states[a.entity_id]?.attributes.device_class==="battery"&&a.entity_id.startsWith("sensor.")),r=n?Number(t.states[n.entity_id].state):NaN;return Number.isNaN(r)?null:r}function ha(s,t,e){let i=t.states[s],n=ov(s,e),r=n?.entity&&t.states[n.entity],a=lv(s,t),o=i?.last_changed&&new Date(i.last_changed),l=o&&o.toDateString()===new Date().toDateString();return{cls:ca(i),open:zi(r),label:Zl[i?.state]?.[0]||"Nicht erreichbar",sub:o&&!Number.isNaN(+o)?`seit ${l?"":`${o.toLocaleDateString("de-DE",{day:"numeric",month:"numeric"})} `}${o.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}`:"",chips:[r&&!["unavailable","unknown"].includes(r.state)?`<span class="${zi(r)?"bad":""}">${Le(zi(r)?"door-open":"door-closed")} T\xFCr ${zi(r)?"offen":"zu"}</span>`:"",a!=null?`<span class="${a<20?"bad":""}">${Le(a<20?"battery-alert-variant-outline":"battery")} ${Math.round(a)} %</span>`:""].join("")}}function tp(s,t,e){let i=t.states[s],n=ha(s,t,e),r=St(s);return`<div class="lockhero ${n.cls}" data-lockid="${r}">
    <svg viewBox="0 0 320 250" aria-hidden="true">
      <rect class="door" x="18" y="14" width="214" height="222" rx="10"/><rect class="inset" x="38" y="34" width="174" height="76" rx="6"/><rect class="inset" x="38" y="172" width="174" height="46" rx="6"/>
      <rect class="frame" x="250" y="0" width="52" height="250" rx="6"/>
      ${[62,141,196].map(a=>`<rect class="hole" x="250" y="${a-11}" width="34" height="22" rx="4"/><rect class="bolt" x="196" y="${a-8}" width="52" height="16" rx="5"/>`).join("")}
      <rect class="cover" x="176" y="44" width="56" height="176" rx="0"/>
      <circle class="wave" cx="125" cy="141" r="58"/><circle class="wave w2" cx="125" cy="141" r="58"/>
      <circle class="body" cx="125" cy="141" r="58"/><circle class="track" cx="125" cy="141" r="48"/><circle class="arc" cx="125" cy="141" r="48" pathLength="100"/>
      <g class="knob"><circle cx="125" cy="141" r="33"/><rect x="118" y="112" width="14" height="58" rx="7"/></g>
    </svg>
    <div class="lstate"><b>${n.label}</b><small>${n.sub}</small></div><div class="lchips">${n.chips}</div>
    ${i?.attributes.code_format?`<input class="lcode" type="password" inputmode="${i.attributes.code_format==="number"||/\\d/.test(i.attributes.code_format)?"numeric":"text"}" autocomplete="off" placeholder="Code" aria-label="Code">`:""}
    <label class="slide"><span>Zum Entriegeln schieben</span><i>${Le("chevron-double-right")}</i><input type="range" min="0" max="100" value="0" data-unlock="${r}" aria-label="Zum Entriegeln ganz nach rechts schieben"></label>
    <button class="lockbtn" data-lockact="lock" data-id="${r}">${Le("lock")} Verriegeln</button>
    ${(i?.attributes.supported_features||0)&1?`<label class="slide latch"><span>T\xFCr \xF6ffnen (Falle ziehen)</span><i>${Le("door-open")}</i><input type="range" min="0" max="100" value="0" data-unlock="${r}" data-open="1" aria-label="T\xFCr \xF6ffnen, ganz nach rechts schieben"></label>`:""}
    <button class="lockmore" data-more="${r}">Alle Details</button>
  </div>`}function ep(s,t,e,i){let n=ha(t,e,i);s.className=`lockhero ${n.cls}${s.classList.contains("busy")&&!n.cls.startsWith("moving")?" busy":""}`,s.querySelector(".lstate b").textContent=n.label,s.querySelector(".lstate small").textContent=n.sub;let r=s.querySelector(".lchips");r.innerHTML!==n.chips&&(r.innerHTML=n.chips)}var yi=["media_player","switch","remote","binary_sensor"],vi=["switch","sensor","binary_sensor"],js=["light","switch"],$h={tablelamp:["Tischlampe",.25,.25,.42,js,{top:1,icon:"lamp"}],ledstrip:["LED-Streifen",1.5,.06,.04,js,{z:1,icon:"led-strip-variant"}],nightstand:["Nachttisch",.45,.4,.5],dresser:["Kommode",1.2,.45,.85],officechair:["B\xFCrostuhl",.6,.6,1.05],barstool:["Barhocker",.38,.38,.75],bunkbed:["Etagenbett",1,2.05,1.6],crib:["Babybett",.7,1.3,.85],mirror:["Spiegel",.6,.05,1.5],piano:["Klavier",1.45,.6,1.15],console:["Spielkonsole (stehend)",.14,.3,.36,yi,{top:1,icon:"controller"}],consoleflat:["Spielkonsole (liegend)",.34,.28,.08,yi,{top:1,icon:"controller"}],handheld:["Handheld mit Dock",.26,.1,.17,yi,{top:1,icon:"nintendo-switch"}],pc:["Gaming-PC",.24,.46,.48,yi,{icon:"desktop-tower"}],laptop:["Laptop",.36,.3,.24,yi,{top:1,icon:"laptop"}],walltv:["Fernseher an der Wand",1.4,.06,.8,yi,{z:.62,icon:"television"}],projector:["Beamer",.34,.28,.13,yi,{top:1,icon:"projector"}],projscreen:["Leinwand",2,.08,1.35,yi,{icon:"projector-screen"}],soundbar:["Soundbar",.95,.1,.07,yi,{top:1,icon:"soundbar"}],standspeaker:["Standlautsprecher",.24,.3,1,yi,{icon:"speaker"}],smartspeaker:["Smart Speaker",.14,.14,.16,yi,{top:1,icon:"speaker-wireless"}],turntable:["Plattenspieler",.44,.36,.13,yi,{top:1,icon:"record-player"}],ac:["Klimaanlage (Wand)",.9,.22,.3,["climate","switch"],{z:1.12,icon:"air-conditioner"}],acmobile:["Mobile Klimaanlage",.45,.38,.8,["climate","switch"],{icon:"air-conditioner"}],acoutdoor:["W\xE4rmepumpe / Au\xDFenger\xE4t",1,.42,.85,["climate","water_heater","switch","sensor","binary_sensor"],{icon:"heat-pump-outline"}],underfloor:["Fu\xDFbodenheizung",.6,.6,.03,["climate","switch","valve"],{icon:"heating-coil"}],thermostat:["Thermostat (Wand)",.13,.04,.13,["climate","sensor"],{z:1.1,icon:"thermostat"}],radiator:["Heizk\xF6rper",.9,.12,.6,["climate","switch"],{icon:"radiator"}],fanheater:["Heizl\xFCfter",.26,.18,.5,["climate","switch"],{icon:"radiator"}],standfan:["Standventilator",.45,.45,1.25,["fan","switch"],{icon:"fan"}],purifier:["Luftreiniger",.3,.3,.6,["fan","switch"],{icon:"air-purifier"}],humidifier:["Luftbefeuchter",.24,.24,.35,["humidifier","switch"],{top:1,icon:"air-humidifier"}],dehumidifier:["Luftentfeuchter",.35,.25,.55,["humidifier","switch"],{icon:"air-humidifier-off"}],boiler:["Warmwasserspeicher",.6,.6,1.4,["water_heater","switch","sensor","binary_sensor"],{icon:"water-boiler"}],vacuum:["Saugroboter",.38,.5,.12,["vacuum"],{icon:"robot-vacuum"}],stickvac:["Akkusauger",.26,.26,1.15,vi,{icon:"vacuum"}],dryer:["Trockner",.6,.6,.85,vi,{icon:"tumble-dryer"}],dishwasher:["Geschirrsp\xFCler",.6,.6,.85,vi,{icon:"dishwasher"}],oven:["Herd mit Backofen",.6,.6,.9,vi,{icon:"stove"}],hood:["Dunstabzugshaube",.6,.45,.35,["fan","switch","light"],{z:1.35,icon:"fan"}],microwave:["Mikrowelle",.48,.36,.28,vi,{top:1,icon:"microwave"}],coffee:["Kaffeemaschine",.26,.38,.36,vi,{top:1,icon:"coffee-maker"}],kettle:["Wasserkocher",.18,.18,.24,vi,{top:1,icon:"kettle"}],trash:["M\xFClleimer",.3,.3,.6,["sensor","binary_sensor"],{icon:"trash-can"}],shower:["Dusche",.9,.9,1.5,["switch","valve","sensor","binary_sensor"],{icon:"shower"}],camera:["Kamera",.12,.2,.14,["camera","switch"],{z:1.3,icon:"cctv"}],router:["WLAN-Router",.26,.16,.2,["binary_sensor","device_tracker","sensor","switch"],{top:1,icon:"router-wireless"}],server:["Server / NAS",.3,.3,.45,vi,{icon:"server"}],walltablet:["Wandtablet",.28,.03,.2,yi,{z:1,icon:"tablet-dashboard"}],printer3d:["3D-Drucker",.42,.42,.5,vi,{top:1,icon:"printer-3d"}],printer:["Drucker",.44,.36,.22,vi,{top:1,icon:"printer"}],battery:["Stromspeicher",.6,.25,1.1,["sensor","binary_sensor","switch"],{icon:"home-battery"}],wallbox:["Wallbox",.3,.16,.42,["switch","sensor","binary_sensor"],{z:.8,icon:"ev-station"}],aquarium:["Aquarium",1,.4,.5,["light","switch","sensor"],{top:1,icon:"fishbowl"}],petfeeder:["Futterautomat",.24,.32,.38,["switch","button","sensor","binary_sensor"],{icon:"paw"}],treadmill:["Laufband",.75,1.7,1.25,vi,{icon:"run"}],exbike:["Heimtrainer",.5,1.1,1.2,vi,{icon:"bike"}],mower:["M\xE4hroboter",.6,.85,.25,["lawn_mower","vacuum","switch"],{icon:"robot-mower"}],grill:["Grill",1.1,.55,1.05,vi,{icon:"grill"}],gardentable:["Gartentisch mit St\xFChlen",1.9,1.9,.74],parasol:["Sonnenschirm",2.4,2.4,2.1,["cover","switch"],{icon:"umbrella-beach"}],lounger:["Sonnenliege",.7,1.9,.6],hottub:["Whirlpool",1.9,1.9,.8,["switch","climate","light"],{icon:"hot-tub"}],trampoline:["Trampolin",2.6,2.6,.7],sprinkler:["Rasensprenger",.2,.2,.25,["switch","valve"],{icon:"sprinkler"}],stringlights:["Lichterkette",3,.1,1.9,js,{icon:"string-lights"}],solar:["Solarmodul",1.7,1,.6,["sensor","binary_sensor"],{icon:"solar-power"}],mailbox:["Briefkasten",.35,.2,1.15,["binary_sensor","sensor"],{icon:"mailbox"}],bicycle:["Fahrrad",.5,1.7,1.05],motorbike:["Motorrad / Roller",.65,1.9,1.1],shed:["Gartenhaus",2.2,1.8,2],snowman:["Schneemann",.7,.7,1.45,js,{icon:"snowman"}],candle:["Kerzen",.24,.16,.2,js,{top:1,icon:"candle"}],starlight:["Leuchtstern",.45,.08,.45,js,{z:.95,icon:"star"}]},qh={tv:.43,desk:.75,table:.75,coffeetable:.45,kitchen:.9,dresser:.85,nightstand:.5,washer:.85,dryer:.85,gardentable:.74},ip=["rug","underfloor","thermostat","table","coffeetable","desk","chair","bed","barstool","ledstrip","walltv","ac","camera","wallbox","walltablet","starlight","hood","parasol","stringlights","vacuum","mower","lounger"],Yh=["soundbar","standspeaker","smartspeaker","turntable"];function np(s){if(!s||["unavailable","unknown","off"].includes(s.state))return!1;switch(Wt(s.entity_id)){case"sensor":{let t=s.attributes.unit_of_measurement,e=Number(s.state);return t==="W"||t==="kW"?e*(t==="kW"?1e3:1)>5:/^(on|an|run|running|wash|washing|rinsing|spinning|dry|drying|print|printing|heating|cooking|brewing|charging|active|aktiv|läuft|in_use)$/i.test(s.state)}case"climate":return s.attributes.hvac_action?!["idle","off"].includes(s.attributes.hvac_action):!0;case"media_player":return s.state!=="standby";case"vacuum":return s.state==="cleaning";case"lawn_mower":return s.state==="mowing";case"device_tracker":return s.state==="home";case"camera":case"water_heater":return!0;default:return On.includes(s.state)}}function sp(s,t,e,i){let{g:n,mat:r,add:a,box:o,cyl:l,screen:c,glow:f,legs:m,WOOD:p,DARK:u,WHITE:g,FABRIC:_}=i,h=s.w,d=s.d,y=e.on,M=1711394,b=12830927,E=(S,R,F,U,X,V=3817287)=>a(S,new Jt({color:y?R:V}),F,U,X),v=(S,R,F,U,X=.03,V=.012)=>E(new Re(X,V,.006),S,R,F,U),x=(S,R,F,U)=>{let X=new L(...S),V=new L(...R),J=l(F,F,X.distanceTo(V),U,...X.clone().add(V).multiplyScalar(.5).toArray());return J.quaternion.setFromUnitVectors(new L(0,1,0),V.sub(X).normalize()),J},w=(S,R,F,U,X=.03)=>{let V=a(new Be(U,X,8,28),r(M),S,R,F);return V.rotation.y=Math.PI/2,V},I=(S,R,F)=>{o(.15,.035,.07,2830134,S,R,F,.016);for(let U of[-1,1])l(.014,.014,.014,7041664,S+U*.03,R+.022,F)},C=(S,R,F)=>y&&e.anim.push(U=>S.rotation[R]=U*F),N=(S,R)=>{a(new Be(h*.27,.028,10,30),r(u),0,S,R);let F=E(new Os(h*.26,24),8042734,0,S,R+.004,2764857),U=new de;for(let X=0;X<3;X++){let V=new oe(new Re(h*.46,.022,.005),new Jt({color:y?15135487:4673632}));V.rotation.z=X*Math.PI/3,U.add(V)}U.position.copy(F.position),U.position.z+=.006,n.add(U),C(U,"z",4)},z=(S,R,F,U,X,V=4)=>{let J=new de;for(let at=0;at<V;at++){let Mt=new oe(new Re(S*.95,S*.34,.01),r(X));Mt.position.x=S*.47;let zt=new de;zt.rotation.z=at*Math.PI*2/V,zt.add(Mt),J.add(zt)}J.position.set(R,F,U),n.add(J),a(new Be(S,.014,8,32),r(u),R,F,U+.01),C(J,"z",9)},O=(S,R,F,U,X,V)=>{l(S,R,F,14275786,U,X,V)};switch(s.type){case"tablelamp":l(h*.3,h*.34,.03,u,0,.015,0),l(.012,.012,t*.55,u,0,t*.3,0),E(new gi(h*.28,h*.48,t*.42,24),e.color,0,t*.78,0,12896463),y&&f(t*.75,.9);break;case"ledstrip":if(E(new Re(h,t,d),e.color,0,t/2,0,13948892),y)for(let S=-2;S<=2;S++){let R=e.glow();R.position.set(S*h/5,0,.06),R.scale.setScalar(.7),R.material.opacity=.35,n.add(R)}break;case"nightstand":o(h,t-.08,d,p,0,.08+(t-.08)/2,0),o(h-.08,.15,.012,12950124,0,t-.13,d/2),o(.1,.018,.02,u,0,t-.13,d/2+.012);break;case"dresser":o(h,t-.08,d,14998993,0,.08+(t-.08)/2,0),o(h-.1,.08,d-.1,u,0,.04,0);for(let S=0;S<3;S++)for(let R of[-1,1]){let F=.22+S*((t-.16)/3);o(h/2-.04,(t-.2)/3,.012,15986405,R*h/4,F,d/2),o(.14,.016,.02,u,R*h/4,F+.05,d/2+.012)}break;case"officechair":for(let S=0;S<5;S++){let R=S*Math.PI*2/5;x([0,.09,0],[Math.cos(R)*h*.45,.06,Math.sin(R)*h*.45],.018,u),l(.028,.028,.03,M,Math.cos(R)*h*.45,.03,Math.sin(R)*h*.45)}l(.025,.025,.36,u,0,.27,0),o(h*.82,.09,d*.8,3621201,0,.48,.02,.04),o(h*.76,t-.56,.08,3621201,0,.56+(t-.56)/2,-d*.38,.04);for(let S of[-1,1])o(.05,.03,d*.45,u,S*h*.42,.66,0);break;case"barstool":l(h*.42,h*.45,.025,b,0,.013,0),l(.025,.025,t-.06,b,0,t/2,0),l(h*.48,h*.44,.07,3621201,0,t-.035,0);break;case"bunkbed":for(let S of[-1,1])for(let R of[-1,1])o(.07,t,.07,p,S*(h/2-.035),t/2,R*(d/2-.035));for(let S of[.3,1.12])o(h,.1,d,p,0,S,0),o(h-.1,.12,d-.1,g,0,S+.1,0,.05),o(h-.08,.07,d*.6,7311305,0,S+.16,d*.15),o(h*.6,.09,.3,16777215,0,S+.18,-d/2+.26,.04);for(let S=1;S<6;S++)o(.34,.03,.03,p,.1,S*.22,d/2+.03);break;case"crib":o(h,.06,d,g,0,.35,0),o(h-.08,.09,d-.08,13623538,0,.42,0,.04);for(let S of[-1,1]){o(.035,.035,d,p,S*(h/2-.02),t,0);for(let R=0;R<=9;R++)o(.018,t-.3,.018,p,S*(h/2-.02),.3+(t-.3)/2,-d/2+.03+R*(d-.06)/9)}for(let S of[-1,1])o(h,t,.035,p,0,t/2,S*(d/2-.02));break;case"mirror":o(h,t,d,p,0,t/2,0),a(new Ie(h-.08,t-.08),r(13624304),0,t/2,d/2+.003);break;case"piano":o(h,t,d*.55,2237482,0,t/2,-d*.22),o(h,.1,d*.5,2237482,0,.68,d*.2),o(h-.14,.025,d*.26,16777215,0,.74,d*.28);for(let S=0;S<14;S++)[2,6,9,13].includes(S)||o(.03,.02,d*.15,M,-h/2+.13+S*(h-.24)/13,.758,d*.23);for(let S of[-1,1])o(.07,.64,.07,2237482,S*(h/2-.05),.32,d*.38);break;case"console":o(h*.62,t-.02,d,M,0,t/2+.01,0,.02),o(h,.02,d*.7,u,0,.01,0),v(5088255,0,t*.55,d/2+.003,.012,t*.5),I(h/2+.14,.02,.05),y&&e.glowAt(5088255,0,t*.5,d/2+.05,.6);break;case"consoleflat":o(h,t,d,M,0,t/2,0,.015),v(5494890,h*.34,t*.55,d/2+.003,.03,.03),o(h*.4,.008,.008,u,-h*.14,t*.55,d/2+.002),I(0,t+.02,.03),y&&e.glowAt(5494890,h*.34,t*.55,d/2+.04,.4);break;case"handheld":o(h*.66,t*.6,d,M,0,t*.3,0),o(h*.68,t*.72,.02,M,0,t*.62,.012,.008);for(let[S,R]of[[-1,4175833],[1,15755356]])o(h*.15,t*.72,.024,R,S*h*.41,t*.62,.012,.01);c(h*.58,t*.55,0,t*.64,.024);break;case"pc":{o(h,t,d,M,0,t/2,0,.015),a(new Ie(d*.86,t*.84),r(2896444),h/2+.002,t/2,0).rotation.y=Math.PI/2;let S=[.26,.5,.74].map(F=>E(new Be(h*.3,.014,8,26),9133302,0,t*F,d/2+.006)),R=E(new Re(.01,.03,d*.6),9133302,h/2+.006,t*.45,0);y&&e.anim.push(F=>[...S,R].forEach((U,X)=>U.material.color.setHSL((F*.08+X*.13)%1,.85,.6)));break}case"laptop":o(h,.018,d*.72,b,0,.009,d*.12,.008),o(h*.86,.004,d*.3,M,0,.02,d*.04);{let S=new de;S.position.set(0,.018,-d*.24),S.rotation.x=-.25,n.add(S),S.add(o(h,t-.02,.012,b,0,(t-.02)/2,0,.005),c(h-.03,t-.05,0,(t-.02)/2,.008))}break;case"walltv":case"walltablet":o(h,t,d,1053206,0,t/2,0,.012),c(h-.04,t-.04,0,t/2,d/2+.003),y&&s.type==="walltv"&&f(t/2,h*1.1,.12);break;case"projector":if(o(h,t,d,g,0,t/2,0,.03),l(.045,.045,.04,M,h*.22,t*.52,d/2).rotation.x=Math.PI/2,E(new Os(.035,20),14479359,h*.22,t*.52,d/2+.022),y){let S=a(new li(.55,1.7,24,1,!0),new Jt({color:12574975,transparent:!0,opacity:.16,side:we,depthWrite:!1}),h*.22,t*.52,d/2+.86);S.rotation.x=-Math.PI/2}break;case"projscreen":o(h,.08,d,g,0,t,0);for(let S of[-1,1])x([S*h*.48,0,0],[S*h*.48,t,0],.014,u);a(new Ie(h-.06,t-.3),y?new Jt({map:e.screen(),toneMapped:!1}):r(16777215),0,t/2+.1,.012);break;case"soundbar":o(h,t,d,M,0,t/2,0,.03),v(16777215,0,t*.5,d/2+.003);break;case"standspeaker":o(h,t,d,3812902,0,t/2,0,.02);for(let[S,R]of[[.84,.03],[.64,.075],[.4,.085]])l(R,R,.014,M,0,t*S,d/2).rotation.x=Math.PI/2,l(R*.4,R*.4,.02,u,0,t*S,d/2+.002).rotation.x=Math.PI/2;break;case"smartspeaker":l(h*.44,h*.48,t,5989490,0,t/2,0),E(new Be(h*.34,.008,8,28),4175871,0,t+.004,0).rotation.x=Math.PI/2;break;case"turntable":{o(h,.07,d,p,0,.035,0);let S=new de;S.position.set(-h*.1,.085,0),n.add(S),S.add(l(d*.42,d*.42,.012,M,0,0,0),l(d*.14,d*.14,.014,14241605,0,.001,0),o(.02,.016,d*.1,g,0,.002,d*.06)),C(S,"y",3.4),x([h*.38,.1,-d*.32],[h*.12,.1,d*.14],.007,b);break}case"ac":o(h,t,d,16251387,0,t/2,0,.05),o(h*.92,.035,.03,y?9741240:13817822,0,.045,d/2-.01),v(e.heating?16747069:4175871,h*.36,t*.6,d/2+.003,.06,.02);break;case"acmobile":o(h,t-.05,d,15856887,0,t/2+.025,0,.05);for(let S=0;S<4;S++)o(h*.78,.018,.012,u,0,t*.84-S*.045,d/2);v(e.heating?16747069:4175871,0,t*.5,d/2+.003,.08,.02);for(let S of[-1,1])l(.03,.03,.05,M,S*h*.35,.025,0);break;case"acoutdoor":o(h,t-.06,d,15133165,0,t/2+.03,0);for(let S of[-1,1])o(.08,.06,d,u,S*h*.35,.03,0);z(t*.34,-h*.13,t*.52,d/2+.012,7041664,5);for(let S=0;S<7;S++)o(.12,.014,.01,u,h*.37,.25+S*.07,d/2);break;case"radiator":{let S=Math.max(4,Math.round(h/.1)),R=y?16751196:15988215;for(let F=0;F<S;F++)o(h/S-.02,t-.12,d,R,-h/2+h/S*(F+.5),t/2+.03,0);o(h,.03,d*.5,g,0,t-.03,0),l(.03,.03,.09,g,h/2+.04,t-.1,0).rotation.z=Math.PI/2;break}case"fanheater":o(h,t,d,15330802,0,t/2,0,.05),E(new Ie(h*.7,t*.5),16738859,0,t*.55,d/2+.003);for(let S=0;S<6;S++)o(h*.74,.01,.012,u,0,t*.34+S*t*.085,d/2+.006);break;case"standfan":l(h*.42,h*.44,.035,u,0,.018,0),l(.018,.022,t-.25,b,0,(t-.25)/2,-.04),l(.05,.06,.12,g,0,t-h*.5,-.04).rotation.x=Math.PI/2,z(h*.48,0,t-h*.5,.05,9417945);break;case"purifier":case"dehumidifier":o(h,t,d,16054008,0,t/2,0,.06);for(let S=0;S<6;S++)o(h*.7,.014,.01,11186619,0,t*.18+S*t*.07,d/2);E(new Be(h*.2,.01,8,26),3721611,0,t+.003,0).rotation.x=Math.PI/2,y&&e.puff(t,10475712);break;case"humidifier":l(h*.36,h*.46,t*.82,14478069,0,t*.41,0),l(h*.14,h*.3,t*.18,g,0,t*.91,0),v(4175871,0,t*.16,h*.45),y&&e.puff(t,11128814);break;case"boiler":l(h*.48,h*.48,t-.1,15330802,0,t/2+.03,0),l(h*.4,h*.4,.08,u,0,.04,0),o(.16,.1,.03,u,0,t*.62,h*.47),v(16747069,0,t*.62,h*.49,.1,.04);for(let[S,R]of[[-.1,14243903],[.1,4161497]])l(.022,.022,.16,R,S,t+.05,0);break;case"underfloor":if(!e.preview)break;o(h,.02,d,13217932,0,.01,0);for(let S=0;S<6;S++){let R=-d/2+d/6*(S+.5);if(x([-h*.42,.03,R],[h*.42,.03,R],.014,15884829),S<5){let F=(S%2?-1:1)*h*.42;x([F,.03,R],[F,.03,R+d/6],.014,15884829)}}break;case"thermostat":o(h,t,d*.5,g,0,t/2,0,.02),l(h*.4,h*.4,d*.5,M,0,t/2,d*.35).rotation.x=Math.PI/2,E(new Be(h*.34,.006,8,30),e.heating?16747069:4175871,0,t/2,d*.62);break;case"vacuum":case"mower":{let S=s.type==="mower",R=new de;S?(o(h*.9,.03,d*.5,u,0,.015,-d*.22),o(h*.5,.26,.08,u,0,.13,-d*.45)):(o(h*.5,.2,.1,g,0,.1,-d/2+.05,.03),o(h*.5,.012,.16,u,0,.006,-d/2+.14)),S?R.add(o(.38,.14,.54,3883080,0,.13,0,.06),o(.3,.08,.34,15764004,0,.22,-.04,.035),...[-1,1].flatMap(F=>[[.11,-.16],[.06,.2]].map(([U,X])=>{let V=l(U,U,.06,M,F*.2,U,X);return V.rotation.z=Math.PI/2,V}))):R.add(l(.17,.17,.075,15856887,0,.05,0),l(.172,.172,.03,4937059,0,.045,0),l(.05,.05,.03,M,0,.1,-.03),E(new Re(.05,.006,.02),3721611,0,.09,.09)),R.position.set(0,0,S?d*.08:-d/2+.3),n.add(R),n.userData.robot=R;break}case"stickvac":o(h,.02,d,u,0,.01,0),x([0,.06,.02],[0,t-.25,0],.016,9133302),o(.24,.06,.1,u,0,.05,.04),l(.055,.05,.22,b,0,t-.18,.04),o(.05,.14,.05,u,0,t-.06,-.03),v(3721611,0,t-.04,.02);break;case"dryer":o(h,t,d,g,0,t/2,0),N(t*.45,d/2+.003),o(h*.9,.08,.006,13817822,0,t-.08,d/2),v(16747069,-h*.34,t-.08,d/2+.006,.06,.025);break;case"dishwasher":o(h,t,d,b,0,t/2,0),o(h-.05,t-.22,.012,14278115,0,t/2-.05,d/2),o(h*.7,.025,.035,u,0,t-.18,d/2+.02),v(4175871,h*.34,t-.06,d/2+.004,.06,.02);break;case"oven":o(h,t,d,14278115,0,t/2,0),o(h,.012,d,M,0,t+.006,0);for(let S of[-.14,.14])for(let R of[-.13,.13])E(new Kn(.055,.08,28),16731423,S,t+.014,R,4937059).rotation.x=-Math.PI/2;o(h-.06,t*.55,.014,M,0,t*.4,d/2),E(new Ie(h-.18,t*.34),16755021,0,t*.4,d/2+.009,2764857),o(h*.75,.022,.035,b,0,t*.7,d/2+.02);for(let S=0;S<4;S++)l(.022,.022,.03,u,(S-1.5)*.12,t-.08,d/2+.01).rotation.x=Math.PI/2;break;case"hood":o(h,.07,d,b,0,.035,0),o(h*.4,t-.07,d*.5,b,0,.07+(t-.07)/2,-d*.2),v(16769704,0,.03,d/2+.003,h*.5,.016);break;case"microwave":o(h,t,d,b,0,t/2,0),E(new Ie(h*.62,t*.66),16765562,-h*.13,t/2,d/2+.003,2303790),o(.018,t*.7,.03,u,h*.22,t/2,d/2+.012),v(5494890,h*.36,t*.78,d/2+.003,.07,.03);break;case"coffee":o(h,t,d*.5,M,0,t/2,-d*.25),o(h,t*.34,d,M,0,t*.83,0),o(h,.035,d,b,0,.018,0),l(.035,.028,.07,g,0,.07,d*.2),v(16755021,0,t*.84,d/2+.003,.08,.025),y&&e.puff(.1,12169898,.5,d*.2);break;case"kettle":l(h*.34,h*.46,t*.8,b,0,t*.42,0),l(h*.1,h*.3,t*.12,M,0,t*.88,0),a(new Be(t*.26,.012,8,20,Math.PI),r(M),0,t*.5,-h*.4).rotation.set(0,Math.PI/2,Math.PI/2),v(4175871,0,.03,h*.46),y&&e.puff(t,12174284,.5);break;case"trash":l(h*.48,h*.42,t-.06,8226450,0,(t-.06)/2,0),l(h*.5,h*.5,.06,y?15036458:u,0,t-.03,0);break;case"shower":{let S=()=>new Jt({color:11130094,transparent:!0,opacity:.25,side:we,depthWrite:!1});o(h,.06,d,g,0,.03,0),a(new Ie(h,t),S(),0,t/2,d/2),a(new Ie(d,t),S(),h/2,t/2,0).rotation.y=Math.PI/2,x([-h*.3,.5,-d/2+.05],[-h*.3,t,-d/2+.05],.014,b),x([-h*.3,t,-d/2+.05],[-h*.1,t,-d*.15],.014,b),l(.1,.1,.02,b,-h*.1,t-.02,-d*.15),y&&e.rain(-h*.1,t-.05,-d*.15,.12);break}case"camera":o(.04,t*.8,.02,g,0,t*.4,-d/2),o(h*.7,t*.55,d*.8,g,0,t*.6,0,.025),l(.028,.028,.02,M,0,t*.6,d*.4).rotation.x=Math.PI/2;{let S=v(16726832,.03,t*.78,d*.41,.014,.014);y&&e.anim.push(R=>S.visible=R%1.6<.9)}break;case"router":o(h,.045,d,g,0,.023,0,.018);for(let S of[-1,0,1])x([S*h*.38,.04,-d*.35],[S*h*.46,t,-d*.4],.008,u);for(let S=0;S<4;S++){let R=v(3721611,-h*.25+S*h*.16,.025,d/2+.003,.014,.01);y&&e.anim.push(F=>R.visible=(F*2.3+S*.37)%1<.75)}break;case"server":o(h,t,d,M,0,t/2,0);for(let S=0;S<4;S++){let R=t*(.18+S*.21);o(h*.86,t*.16,.012,u,0,R,d/2);let F=v(3721611,h*.34,R,d/2+.009,.014,.014);y&&e.anim.push(U=>F.visible=(U*3+S*.41)%1<.6)}break;case"printer3d":{o(h,.06,d,M,0,.03,0);for(let U of[-1,1])o(.03,t,.03,u,U*(h/2-.02),t/2,0);o(h,.03,.03,u,0,t,0),o(h*.7,.014,d*.7,3621201,0,.09,0);let S=o(.12,.12,.12,15764004,0,.157,0,.02),R=o(h-.06,.02,.02,b,0,.26,0),F=o(.06,.07,.06,M,0,.26,.02);S.visible=y,y&&e.anim.push(U=>{let X=U*.05%1;S.scale.y=.1+X*.9,S.position.y=.097+.06*S.scale.y,R.position.y=F.position.y=.14+X*.12,F.position.x=Math.sin(U*5)*.06});break}case"printer":o(h,t*.8,d,3817287,0,t*.4,0),o(h*.7,.02,d*.3,g,0,t*.3,d/2),o(h*.66,t*.4,.02,g,0,t*.9,-d*.35).rotation.x=-.3,v(3721611,h*.36,t*.62,d/2+.003);break;case"battery":o(h,t-.04,d,16054008,0,t/2+.02,0,.04),E(new Re(.02,t*.55,.008),3721611,0,t*.52,d/2+.003);break;case"wallbox":o(h,t,d*.7,2830134,0,t/2,0,.05),E(new Be(h*.26,.012,8,28),3721611,0,t*.62,d*.36),a(new Be(.16,.014,8,26),r(M),0,t*.02,d*.3);break;case"aquarium":{o(h,.03,d,M,0,.015,0),o(h,.03,d,M,0,t,0),a(new Re(h-.02,t-.06,d-.02),new Jt({color:y?5227498:2781075,transparent:!0,opacity:.5,depthWrite:!1}),0,t/2,0),o(h-.06,.04,d-.06,14270348,0,.05,0);for(let S of[-.35,.3])a(new li(.05,t*.6,8),r(4165455),S*h,t*.36,-d*.2);[16747069,16766282,16736109].forEach((S,R)=>{let F=a(new $e(.035,12,8),new Jt({color:S}),0,0,0);F.scale.set(1.5,.8,.5),e.anim.push(U=>F.position.set(Math.sin(U*(.5+R*.17)+R*2)*h*.38,t*(.35+R*.17),Math.cos(U*.7+R)*d*.2))});break}case"petfeeder":o(h,t,d*.6,16054008,0,t/2,-d*.18,.04),l(.1,.08,.05,b,0,.025,d*.28),l(.08,.08,.02,9067066,0,.045,d*.28),v(3721611,0,t*.6,d*.125);break;case"treadmill":{o(h,.14,d,3817287,0,.07,0,.04),o(h*.68,.01,d*.9,M,0,.146,0);for(let S=0;S<5;S++){let R=o(h*.66,.004,.03,4937059,0,.153,0),F=U=>R.position.z=((U+S/5)%1-.5)*d*.86;F(0),y&&e.anim.push(U=>F(U*.5))}for(let S of[-1,1])x([S*h*.45,.1,-d*.4],[S*h*.45,t,-d*.46],.025,u);o(h,.2,.05,M,0,t,-d*.46).rotation.x=-.4,v(4175871,0,t,-d*.43,.2,.05);break}case"exbike":{for(let F of[-1,1])o(h,.05,.07,u,0,.025,F*d*.42);x([0,.05,-d*.42],[0,.05,d*.42],.03,u);let S=new de;S.position.set(0,.36,-d*.26),n.add(S);let R=l(.24,.24,.06,7041664,0,0,0);R.rotation.z=Math.PI/2,S.add(R,o(.07,.4,.03,15764004,0,0,0)),C(S,"x",5),x([0,.1,d*.1],[0,.8,d*.28],.025,u),o(.2,.06,.24,M,0,.83,d*.28,.03),x([0,.3,-d*.2],[0,t,-d*.28],.025,u),x([-.22,t,-d*.26],[.22,t,-d*.26],.018,M);break}case"grill":for(let S of[-1,1])for(let R of[-1,1])o(.04,.62,.04,u,S*h*.24,.31,R*d*.36);o(h*.58,.18,d*.9,M,0,.7,0,.04),a(new gi(d*.42,d*.42,h*.56,24,1,!1,0,Math.PI),r(2830134),0,.79,0).rotation.set(0,0,Math.PI/2);for(let S of[-1,1])o(h*.2,.03,d*.7,p,S*h*.39,.77,0);o(.24,.02,.03,b,0,.9,d*.42),v(16738859,0,.7,d*.455,h*.4,.03),y&&e.puff(1,10133672);break;case"gardentable":l(h*.28,h*.28,.04,p,0,t-.02,0),l(.04,.05,t-.04,u,0,t/2,0),l(.22,.24,.03,u,0,.015,0);for(let S=0;S<4;S++){let R=new de;R.rotation.y=S*Math.PI/2,n.add(R),R.add(o(.44,.04,.42,8030826,0,.44,h*.38),o(.44,.42,.04,8030826,0,.68,h*.38+.21));for(let F of[-1,1])for(let U of[-1,1])R.add(o(.03,.42,.03,u,F*.19,.21,h*.38+U*.18))}break;case"parasol":if(l(.26,.3,.08,u,0,.04,0),l(.025,.025,t,p,0,t/2,0),s.entity&&!y)a(new li(.1,1.2,12),r(14243903),0,t-.6,0);else{let S=a(new li(h/2,.42,8),r(14243903),0,t-.15,0);S.scale.z=d/h}break;case"lounger":o(h,.06,d*.62,p,0,.3,d*.19),o(h-.06,.07,d*.6,15921126,0,.36,d*.19,.03);{let S=o(h-.06,.08,d*.42,15921126,0,.47,-d*.28,.03);S.rotation.x=.55}for(let S of[-1,1])for(let R of[-.1,.46])o(.05,.28,.05,p,S*(h/2-.05),.14,R*d);break;case"hottub":if(o(h,t-.02,d,8018498,0,(t-.02)/2,0,.12),o(h-.02,.05,d-.02,g,0,t-.02,0,.02),a(new Re(h-.34,.02,d-.34),y?new Jt({color:4574702}):r(4889801),0,t+.008,0),y){e.puff(t,12176856);for(let S=0;S<14;S++){let R=a(new $e(.035,8,6),new Jt({color:16777215,transparent:!0,opacity:.8}),Math.cos(S*2.4)*h*.3*(S%5/5+.2),t,Math.sin(S*2.4)*d*.3*(S%5/5+.2));e.anim.push(F=>{let U=(F*.9+S*.31)%1;R.scale.setScalar(Math.sin(Math.PI*U)),R.position.y=t+.01+U*.03})}}break;case"trampoline":for(let S=0;S<6;S++){let R=S*Math.PI/3;l(.03,.03,t,b,Math.cos(R)*h*.46,t/2,Math.sin(R)*h*.46)}l(h*.42,h*.42,.02,M,0,t,0),a(new Be(h*.45,.06,10,36),r(3112912),0,t,0).rotation.x=Math.PI/2;break;case"sprinkler":l(.05,.07,.05,M,0,.025,0),l(.018,.018,t,4161338,0,t/2,0),y&&e.spray(t);break;case"stringlights":{for(let R of[-1,1])l(.025,.025,t,p,R*h*.5,t/2,0),l(.12,.14,.05,u,R*h*.5,.025,0);let S=[];for(let R=0;R<=20;R++)S.push(new L(-h/2+h*R/20,t-.05-Math.sin(Math.PI*R/20)*.35,0));n.add(new fn(new ce().setFromPoints(S),new oi({color:2830134}))),S.forEach((R,F)=>{if(F%2){let U=E(new $e(.045,10,8),e.color,R.x,R.y-.05,0,10133672);if(y){let X=e.glow();X.scale.setScalar(.35),X.material.opacity=.5,X.position.copy(U.position),n.add(X)}}});break}case"solar":{let S=new de;S.position.y=t*.55,S.rotation.x=.55,n.add(S),S.add(o(h,.04,d,b,0,0,0,.005));for(let R=0;R<6;R++)for(let F=0;F<3;F++)S.add(o(h/6-.02,.01,d/3-.02,y?3104688:1979223,-h/2+h/6*(R+.5),.024,-d/2+d/3*(F+.5),0));for(let R of[-1,1])l(.02,.02,t*.9,u,R*h*.4,t*.42,-d*.3);break}case"mailbox":l(.025,.025,t-.3,u,0,(t-.3)/2,0),o(h,.34,d,4674666,0,t-.17,0,.03),o(h*.7,.018,.01,M,0,t-.08,d/2),y&&(o(.2,.13,.012,16777215,0,t-.04,d/2+.012).rotation.z=.12);break;case"bicycle":{let R=d/2-.33,F=3112912;w(0,.33,-R,.33,.018),w(0,.33,R,.33,.018);for(let[U,X]of[[[0,.33,R],[0,.36,.08]],[[0,.36,.08],[0,.82,.24]],[[0,.82,.24],[0,.33,R]],[[0,.36,.08],[0,.78,-R*.62]],[[0,.78,.22],[0,.82,-R*.64]],[[0,.98,-R*.6],[0,.33,-R]]])x(U,X,.018,F);o(.13,.05,.24,M,0,.9,.26,.02),x([-h/2,t-.05,-R*.56],[h/2,t-.05,-R*.56],.013,M);break}case"motorbike":{let R=d/2-.3;w(0,.3,-R,.3-.06,.06),w(0,.3,R,.3-.06,.06),o(.26,.3,.7,7041664,0,.45,0,.06),o(.28,.22,.5,12597547,0,.72,-.16,.08),o(.26,.1,.62,M,0,.76,.36,.05);for(let F of[-1,1])x([F*.09,.3,-R],[F*.09,.9,-R*.68],.022,b);x([-h/2,t-.08,-R*.62],[h/2,t-.08,-R*.62],.018,M),a(new $e(.09,14,10),r(16774084),0,.84,-R*.8);break}case"shed":{let S=t*.72;o(h,S,d,11108952,0,S/2,0,.01);for(let F=1;F<9;F++)o(h+.01,.012,d+.01,9070147,0,F*S/9,0,0);let R=new Ui([new Q(-h/2-.12,0),new Q(h/2+.12,0),new Q(0,t-S)]);a(new An(R,{depth:d+.24,bevelEnabled:!1}),r(5982783),0,S,-d/2-.12),o(.7,S*.84,.03,8017460,-h*.15,S*.42,d/2+.01),o(.4,.36,.02,11130094,h*.28,S*.6,d/2+.01);break}case"snowman":for(let[S,R]of[[.2,.31],[.52,.22],[.78,.15]])a(new $e(R*h,24,16),y?new Jt({color:16774880}):r(16448767),0,S*t,0).scale.setScalar(1.45);l(.17,.17,.02,M,0,t*.89,0),l(.11,.11,.16,M,0,t*.95,0);{let S=a(new li(.025,.16,10),r(15764004),0,t*.79,.2);S.rotation.x=Math.PI/2}for(let S of[-1,1])a(new $e(.017,8,6),r(M),S*.05,t*.83,.14);y&&f(t*.45,1.5);break;case"candle":for(let[S,R]of[[-.07,.6],[0,.85],[.07,.5]])if(O(.026,.028,t*R,S,t*R/2,0),y){let F=a(new $e(.014,10,8),new Jt({color:16761405}),S,t*R+.02,0);e.anim.push(U=>F.scale.set(1,1.7+.35*Math.sin(U*11+S*60),1))}y&&f(t,.5);break;case"starlight":{let S=new Ui;for(let R=0;R<10;R++){let F=(R%2?.21:.5)*h,U=R*Math.PI/5+Math.PI/2;S[R?"lineTo":"moveTo"](Math.cos(U)*F,Math.sin(U)*F)}E(new An(S,{depth:.03,bevelEnabled:!1}),16765788,0,t/2,0,14931374),y&&f(t/2,1,.06);break}default:return!1}return!0}var ua=new L;function Ei(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;ua.copy(t),ua[i]=0,ua.normalize();let c=.5*a/(a+o),f=1-ua.angleTo(s)/l;return Math.sign(ua[e])===1?f*c:o/(a+o)+c+c*(1-f)}var Kl=class s extends Re{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,f=new L(t,e,i).divideScalar(2).subScalar(r),m=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=m.length/6,_=new L,h=.5/a;for(let d=0,y=0;d<m.length;d+=3,y+=2)switch(l.fromArray(m,d),c.copy(l),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),m[d+0]=f.x*Math.sign(l.x)+c.x*r,m[d+1]=f.y*Math.sign(l.y)+c.y*r,m[d+2]=f.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:_.set(1,0,0),u[y+0]=Ei(_,c,"z","y",r,i),u[y+1]=1-Ei(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[y+0]=1-Ei(_,c,"z","y",r,i),u[y+1]=1-Ei(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[y+0]=1-Ei(_,c,"x","z",r,t),u[y+1]=Ei(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[y+0]=1-Ei(_,c,"x","z",r,t),u[y+1]=1-Ei(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[y+0]=1-Ei(_,c,"x","y",r,t),u[y+1]=1-Ei(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[y+0]=Ei(_,c,"x","y",r,t),u[y+1]=1-Ei(_,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var _e={xmastree:["Weihnachtsbaum",1,1,1.7,!0],floorlamp:["Stehlampe",.45,.45,1.6,!0],tv:["Fernseher mit Board",1.6,.45,1.25,!0],fireplace:["Kamin",1.2,.45,1.1,!0],sofa:["Sofa",2,.9,.85],armchair:["Sessel",.9,.9,.85],coffeetable:["Couchtisch",1,.6,.45],table:["Esstisch",1.6,.9,.75],chair:["Stuhl",.45,.45,.9],desk:["Schreibtisch",1.4,.7,.75,!0],bed:["Bett",1.6,2.1,.6],wardrobe:["Kleiderschrank",1.8,.6,2],shelf:["Regal",1,.35,1.8],kitchen:["K\xFCchenzeile",2.4,.6,.9],fridge:["K\xFChlschrank",.6,.65,1.8,!0],washer:["Waschmaschine",.6,.6,.85,!0],bathtub:["Badewanne",1.7,.75,.55],toilet:["WC",.4,.65,.75],sink:["Waschbecken",.6,.45,.85],plant:["Pflanze",.5,.5,1.1],rug:["Teppich",2,1.4,.02],stairs:["Treppe",1,2.6,1.2],car:["Auto",1.8,4.2,1.45,!0],gardenlamp:["Gartenleuchte",.25,.25,.9,!0],tree:["Baum",2,2,2.6],bush:["Strauch / Hecke",1.2,.6,.7],fence:["Zaun",3,.1,1],pool:["Pool / Teich",3,2,.4,!0],...$h},Kh={"Wohnen und Schlafen":["sofa","armchair","coffeetable","table","chair","desk","officechair","bed","bunkbed","crib","nightstand","dresser","wardrobe","shelf","mirror","piano","rug","plant","stairs"],"Fernsehen, Musik und Gaming":["tv","walltv","projector","projscreen","console","consoleflat","handheld","pc","laptop","soundbar","standspeaker","smartspeaker","turntable"],Lampen:["floorlamp","tablelamp","ledstrip","stringlights","gardenlamp"],"Klima und Luft":["ac","acmobile","acoutdoor","radiator","underfloor","thermostat","fanheater","fireplace","standfan","purifier","humidifier","dehumidifier","boiler"],"K\xFCche und Haushalt":["kitchen","barstool","oven","hood","fridge","dishwasher","microwave","coffee","kettle","washer","dryer","vacuum","stickvac","trash"],Bad:["bathtub","shower","toilet","sink"],"Smart Home und Technik":["camera","router","server","walltablet","printer","printer3d","battery","wallbox","aquarium","petfeeder","treadmill","exbike"],"Garten und Garage":["mower","grill","gardentable","parasol","lounger","hottub","pool","trampoline","sprinkler","solar","mailbox","shed","tree","bush","fence","car","motorbike","bicycle"],"Weihnachten und Deko":["xmastree","snowman","starlight","candle"]},cv={xmastree:["light","switch"],floorlamp:["light","switch"],gardenlamp:["light","switch"],tv:["media_player","remote","switch"],desk:["media_player","switch","binary_sensor"],fireplace:["climate","switch","light"],fridge:["switch","sensor","binary_sensor"],washer:["switch","sensor","binary_sensor"],car:["device_tracker","sensor","binary_sensor","switch"],pool:["light","switch","climate"]},Jh=s=>cv[s]||(Array.isArray(_e[s]?.[4])?_e[s][4]:null),hv={gardenlamp:"outdoor-lamp",car:"car",xmastree:"pine-tree",floorlamp:"floor-lamp",tv:"television",fireplace:"fireplace",washer:"washing-machine",fridge:"fridge",desk:"desktop-classic",pool:"pool"},rp=s=>{let t=_e[s]?.[5]?.icon||hv[s];return t&&`mdi:${t}`},ap=s=>Object.values(Kh).flat().filter(t=>Jh(t)?.includes(s));function Qs(s,t){let e=s.split(".")[0];return e==="climate"?t?.attributes.hvac_modes?.some(i=>["cool","dry","fan_only"].includes(i))?"ac":null:{vacuum:"vacuum",lawn_mower:"mower"}[e]||null}var da=s=>!!_e[s]?.[5]?.top;function jh(s,t,e=0){let i=-(s.rot||0)*Math.PI/180,n=t[0]-s.x,r=t[1]-s.y;return Math.abs(n*Math.cos(i)-r*Math.sin(i))<=s.w/2+e&&Math.abs(n*Math.sin(i)+r*Math.cos(i))<=s.d/2+e}function fa(s,t){if(s.z!=null)return s.z;let e=_e[s.type][5]||{};return e.z?e.z:e.top?Math.max(0,...t.furniture.filter(i=>qh[i.type]&&jh(i,[s.x,s.y])).map(i=>qh[i.type])):0}var Zh=[16726832,16763904,3458905,689407,16723346],Ti=11568216,We=4937059,ai=15330802,Jl=6583435;function jl(s,t){let e=new de,[,,,i]=_e[s.type],n=s.w,r=s.d,a=u=>t.mat(u),o=(u,g,_,h,d)=>{let y=new oe(u,g);return y.position.set(_,h,d),e.add(y),y},l=(u,g,_,h,d,y,M,b=.025)=>{let E=Math.min(b,u/2.2,g/2.2,_/2.2);return o(E>.008?new Kl(u,g,_,3,E):new Re(u,g,_),a(h),d,y,M)},c=(u,g,_,h,d)=>o(new Ie(u,g),t.on?new Jt({map:t.screen(),toneMapped:!1}):new Jt({color:856343}),_,h,d),f=(u,g,_,h,d,y,M)=>o(new gi(u,g,_,20),a(h),d,y,M),m=(u,g)=>{for(let _ of[-1,1])for(let h of[-1,1])l(.05,u,.05,g,_*(n/2-.05),u/2,h*(r/2-.05))},p=(u,g,_=0)=>{let h=t.glow();h.position.set(0,u,_),h.scale.setScalar(g),e.add(h)};if($h[s.type])return sp(s,i,t,{g:e,mat:a,add:o,box:l,cyl:f,screen:c,glow:p,legs:m,WOOD:Ti,DARK:We,WHITE:ai,FABRIC:Jl}),e;switch(s.type){case"xmastree":{let u=Math.min(n,r)/2;f(u*.28,u*.22,.22,10169388,0,.11,0),f(.05,.06,.2,7029795,0,.3,0);let g=.35,_=i-.12,h=_-g;[[0,1,.5],[.27,.78,.45],[.53,.54,.47]].forEach(([E,v,x])=>o(new li(u*v,h*x,24),a(2059066),0,g+h*(E+x/2),0));let d=o(new kr(.09),new Jt({color:t.on?16769126:11901756}),0,_+.06,0),y=[],M=new $e(.028,8,6),b=[];for(let E=0;E<48;E++){let v=E/48,x=v*Math.PI*11,w=u*(1-v*.85)*.93+.02,I=new L(Math.cos(x)*w,g+.05+v*h*.92,Math.sin(x)*w);b.push(I);let C=new Lt(Zh[E%Zh.length]);t.on||C.multiplyScalar(.25);let N=o(M.clone(),new Jt({color:C}),I.x,I.y,I.z);y.push({mesh:N,color:C.clone(),i:E})}M.dispose(),e.add(new fn(new ce().setFromPoints(b),new oi({color:1323039}))),t.on&&(p(g+h*.45,Math.max(n,r)*2),t.anim.push(E=>{for(let v of y)v.mesh.material.color.copy(v.color).multiplyScalar(.55+.45*Math.sin(E*3+v.i*2.1));d.rotation.y=E}));break}case"floorlamp":f(n*.35,n*.38,.04,We,0,.02,0),f(.02,.02,i-.3,We,0,(i-.3)/2,0),o(new gi(n*.28,n*.45,.32,24),new Jt({color:t.on?t.color:12172999}),0,i-.18,0),t.on&&p(i-.18,1+t.level);break;case"tv":{l(n,.38,r,Ti,0,.24,0);for(let h of[-1,1])l(.06,.06,r-.1,We,h*(n/2-.08),.03,0),l(n/3-.06,.28,.01,12950124,h*(n/3),.24,r/2),l(.14,.02,.02,We,h*(n/3),.33,r/2+.012);l(.4,.025,.2,1447964,0,.445,0),l(.08,.1,.03,1447964,0,.5,-.02);let u=n*.92,g=i-.48,_=.5+g/2;l(u,g,.045,1053206,0,_,0,.012),c(u-.04,g-.04,0,_,.024),t.on&&p(_,n*1.1,.12);break}case"fireplace":{if(l(n,i,r,10115914,0,i/2,0),l(n+.1,.06,r+.06,ai,0,i+.03,0),l(n*.55,i*.55,.02,1511951,0,i*.3,r/2+.005),t.on){let u=[-.18,0,.18].map(g=>o(new li(.09,.3,10),new Jt({color:g?16742936:16761405}),g*n*.8,.24,r/2+.05));p(.3,1.2,r/2+.1),t.anim.push(g=>u.forEach((_,h)=>_.scale.y=.8+.3*Math.sin(g*9+h*2)))}break}case"sofa":case"armchair":{let u=s.type==="sofa"?Math.max(2,Math.round((n-.4)/.7)):1,g=n-.36;l(n,.24,r,Jl,0,.22,0,.06),l(n,i-.32,.2,Jl,0,.32+(i-.32)/2,-r/2+.1,.08);for(let _ of[-1,1]){l(.18,.34,r,Jl,_*(n/2-.09),.44,0,.08);for(let h of[-1,1])f(.025,.02,.1,3877404,_*(n/2-.1),.05,h*(r/2-.1))}for(let _=0;_<u;_++){let h=g/u,d=-g/2+h*(_+.5);l(h-.015,.15,r-.24,8228262,d,.41,.1,.06),l(h-.05,.38,.16,8886192,d,.65,-r/2+.26,.07).rotation.x=-.14}s.type==="sofa"&&l(.36,.34,.12,14263361,-g/2+.22,.63,-r/2+.38,.06).rotation.set(-.2,.25,.1);break}case"coffeetable":case"table":case"desk":if(l(n,.05,r,Ti,0,i-.025,0,.015),l(n-.14,.06,r-.14,9398853,0,i-.08,0),m(i-.05,s.type==="desk"?We:8017460),s.type==="coffeetable"&&(l(.28,.035,.2,12143176,-n*.18,i+.018,0),f(.06,.04,.1,ai,n*.22,i+.05,.05)),s.type==="table"){f(.14,.09,.07,ai,0,i+.035,0);for(let u of[-.05,.05])o(new $e(.045,12,8),a(15239467),u,i+.09,0)}s.type==="desk"&&(l(.64,.38,.03,1118481,0,i+.29,-r/4,.01),c(.6,.34,0,i+.29,-r/4+.017),l(.06,.1,.04,We,0,i+.05,-r/4-.02),l(.2,.012,.14,We,0,i+.006,-r/4),l(.4,.02,.14,2830134,0,i+.01,r/6));break;case"chair":l(n,.05,r,Ti,0,.45,0,.02),l(n-.04,.04,r-.08,12166284,0,.49,.02,.02);for(let u of[-1,1])l(.04,i-.45,.04,We,u*(n/2-.04),.45+(i-.45)/2,-r/2+.03);l(n,.16,.035,Ti,0,i-.09,-r/2+.03),m(.43,We);break;case"bed":l(n,.28,r,Ti,0,.14,0),l(n-.08,.18,r-.08,ai,0,.37,0,.07),l(n-.02,.12,r*.64,7311305,0,.48,r*.17,.05),l(n,.04,.22,14673650,0,.545,-r*.13,.015),l(n,.9,.08,Ti,0,.45,-r/2+.04);for(let u of n>1.2?[-1,1]:[0])l(Math.min(.62,n*.6),.13,.36,16777215,u*n/4,.52,-r/2+.33,.06);break;case"wardrobe":l(n,i,r,13480596,0,i/2,0),l(.015,i-.1,.01,We,0,i/2,r/2+.005);for(let u of[-1,1])l(.03,.18,.03,We,u*.07,i/2,r/2+.02);break;case"shelf":for(let u of[-1,1])l(.04,i,r,Ti,u*(n/2-.02),i/2,0);for(let u=0;u<=4;u++)l(n,.035,r,Ti,0,.03+u*(i-.05)/4,0);for(let u=0;u<4;u++)l(n*.4,.28,r*.7,Zh[u],(u%2?1:-1)*n*.2,.19+u*(i-.05)/4,0);break;case"kitchen":l(n,i-.04,r,ai,0,(i-.04)/2,0),l(n+.02,.04,r+.02,We,0,i-.02,0),l(.56,.01,.46,1118481,-n/4,i+.005,0);for(let u of[-.13,.13])for(let g of[-.11,.11])f(.08,.08,.006,3817287,-n/4+u,i+.012,g);l(.48,.012,.38,10265519,n/4,i+.006,0),l(.38,.012,.28,7041664,n/4,i+.012,0),f(.018,.018,.22,14146528,n/4,i+.11,-r/2+.07),l(.03,.025,.16,14146528,n/4,i+.22,-r/2+.14);for(let u=0,g=Math.max(1,Math.round(n/.6));u<g;u++){let _=-n/2+n/g*(u+.5);l(n/g-.03,i-.16,.015,16185337,_,(i-.04)/2,r/2),l(.16,.02,.025,We,_,i-.17,r/2+.018)}break;case"fridge":case"washer":l(n,i,r,ai,0,i/2,0),s.type==="washer"?o(new Be(n*.25,.03,10,28),a(We),0,i*.45,r/2):l(.03,.5,.04,We,n/2-.08,i*.62,r/2+.02),l(.06,.03,.01,t.on?2278750:7041664,-n/2+.1,i-.07,r/2+.006);break;case"bathtub":l(n,i-.14,r,ai,0,(i-.14)/2,0,.08);for(let u of[-1,1])l(n,.18,.08,ai,0,i-.09,u*(r/2-.04),.04);for(let u of[-1,1])l(.1,.18,r,ai,u*(n/2-.05),i-.09,0,.04);l(n-.2,.02,r-.16,10474485,0,i-.07,0),f(.02,.02,.18,14146528,-n/2+.05,i+.08,0);break;case"toilet":l(n,.4,.18,ai,0,i-.2,-r/2+.09,.04),f(n*.28,n*.2,.36,ai,0,.18,.02),f(n*.46,n*.3,.12,ai,0,.38,.09).scale.z=1.2,f(n*.4,n*.4,.03,14672872,0,.455,.09).scale.z=1.2;break;case"sink":f(.08,.11,i-.15,ai,0,(i-.15)/2,0),l(n,.15,r,ai,0,i-.075,0),l(n*.7,.01,r*.6,10474485,0,i+.005,.03);break;case"plant":f(n*.3,n*.22,.35,12742717,0,.175,0);for(let[u,g,_,h]of[[0,.75,0,.45],[.18,.55,.08,.3],[-.14,.95,-.06,.28]])o(new Rn(n*h,1),a(4165455),u*n,g*(i/1.1),_*r);break;case"stairs":for(let u=0;u<10;u++)l(n,(u+1)*i/10,r/10,Ti,0,(u+1)*i/20,r/2-(u+.5)*r/10);break;case"car":l(n,.5,r,3108789,0,.55,0),l(n*.9,.45,r*.5,9418974,0,1.02,-r*.04),l(n*.92,.07,r*.4,3108789,0,1.27,-r*.04);for(let u of[-1,1])for(let g of[-1,1])f(.32,.32,.22,2040616,u*(n/2-.08),.32,g*r*.31).rotation.z=Math.PI/2;break;case"gardenlamp":f(.03,.04,i-.18,We,0,(i-.18)/2,0),o(new gi(n*.4,n*.4,.18,16),new Jt({color:t.on?t.color:9146779}),0,i-.09,0),f(n*.55,n*.55,.04,We,0,i+.02,0);break;case"tree":f(.09,.13,i*.45,7029795,0,i*.22,0),o(new Rn(n*.45,1),a(4161338),0,i*.68,0),o(new Rn(n*.3,1),a(5018691),n*.18,i*.84,.1);break;case"bush":for(let u=-1;u<=1;u++)o(new Rn(Math.min(r,n/3)*.6,1),a(4161338),u*n/3,i*.45,0);break;case"fence":for(let u of[.35,.8])l(n,.08,.04,Ti,0,u*i,0);for(let u=0,g=Math.max(2,Math.round(n/.25));u<=g;u++)l(.07,i,.05,Ti,-n/2+u*n/g,i/2,0);break;case"pool":l(n,i,r,14078925,0,i/2,0),o(new Re(n-.25,.02,r-.25),t.on?new Jt({color:3725045}):a(2854864),0,i+.005,0);break;case"rug":l(n,.02,r,11035999,0,.012,0),l(n-.2,.022,r-.2,14071712,0,.013,0);break}return e}var op={auto:"Automatisch",parquet:"Parkett",tiles:"Fliesen",carpet:"Teppichboden",stone:"Steinplatten",deck:"Holzdielen",concrete:"Beton",grass:"Rasen",parquet_light:"Parkett hell",parquet_dark:"Parkett dunkel",tiles_dark:"Fliesen dunkel",checker:"Schachbrett-Fliesen"};function ma(s){if(s.floor&&s.floor!=="auto")return s.floor;let t={garden:"grass",terrace:"deck",carport:"stone",garage:"concrete"}[s.kind];return t||(/bad|wc|küche|kueche|dusche|toilette/i.test(s.name)?"tiles":/flur|diele|eingang|keller|hauswirtschaft/i.test(s.name)?"stone":"parquet")}var lp=s=>()=>(s=s*16807%2147483647)/2147483647,ga=(s,t=s)=>Object.assign(document.createElement("canvas"),{width:s,height:t}),pa=(s,t,e,i,n)=>{for(let r=0;r<e;r++)s.fillStyle=t()>.5?`rgba(255,255,255,${n*t()})`:`rgba(0,0,0,${n*t()})`,s.fillRect(t()*512,t()*512,i,i)},os={parquet(s,t){for(let e=0;e<8;e++){for(let i=-t()*256;i<512;i+=256){let n=`hsl(${28+t()*6},${38+t()*12}%,${50+t()*12}%)`;for(let r of[0,512])s.fillStyle=n,s.fillRect(i+r,e*64,255,63)}for(let i=0;i<60;i++)s.fillStyle=`rgba(80,45,20,${.05+t()*.12})`,s.fillRect(t()*512,e*64+t()*62,30+t()*90,1)}},deck(s,t){for(let e=0;e<8;e++){s.fillStyle=`hsl(22,${30+t()*10}%,${36+t()*10}%)`,s.fillRect(e*64,0,59,512);for(let i=0;i<40;i++)s.fillStyle="rgba(40,20,10,.18)",s.fillRect(e*64+t()*58,t()*512,1,30+t()*80)}},tiles(s,t){s.fillStyle="#a9adb2",s.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let i=0;i<4;i++)s.fillStyle=`hsl(200,8%,${82+t()*6}%)`,s.fillRect(e*128+2,i*128+2,124,124);pa(s,t,2500,2,.12)},stone(s,t){s.fillStyle="#77736d",s.fillRect(0,0,512,512);for(let e=0;e<2;e++)for(let i=0;i<4;i++)s.fillStyle=`hsl(35,${6+t()*5}%,${60+t()*12}%)`,s.fillRect(e*256+i%2*128+2,i*128+2,252,124),e===1&&i%2&&s.fillRect(2,i*128+2,124,124);pa(s,t,5e3,3,.16)},carpet(s,t){s.fillStyle="#9b8f86",s.fillRect(0,0,512,512),pa(s,t,3e4,3,.22)},concrete(s,t){s.fillStyle="#9d9e9c",s.fillRect(0,0,512,512),pa(s,t,16e3,3,.14),pa(s,t,40,40,.06)},grass(s,t){s.fillStyle="#527d35",s.fillRect(0,0,512,512);for(let e=0;e<9e3;e++)s.fillStyle=`hsl(${80+t()*35},${35+t()*30}%,${24+t()*28}%)`,s.fillRect(t()*512,t()*512,2,4+t()*6)}},iu=(s,t)=>(e,i)=>{let n=ga(512);os[s](n.getContext("2d"),i),e.filter=t,e.drawImage(n,0,0),e.filter="none"};os.parquet_light=iu("parquet","brightness(1.3) saturate(.7)");os.parquet_dark=iu("parquet","brightness(.55)");os.tiles_dark=iu("tiles","brightness(.45)");os.checker=s=>{for(let t=0;t<4;t++)for(let e=0;e<4;e++)s.fillStyle=(t+e)%2?"#2b2d31":"#e8e8e4",s.fillRect(t*128,e*128,128,128)};var tc={parquet:2,deck:1.2,tiles:1.6,stone:2,carpet:2,concrete:3,grass:2.5,parquet_light:2,parquet_dark:2,tiles_dark:1.6,checker:1.6},Qh=new Map,tu=new Map;function ec(s,t){let e=t?`${s}${t}`:s;if(!Qh.has(e)){let i=ga(512),n=i.getContext("2d");if(t){n.drawImage(ec(s),0,0);let r=n.getImageData(0,0,512,512),a=r.data,o=[1,3,5].map(f=>parseInt(t.slice(f,f+2),16)),l=0;for(let f=0;f<a.length;f+=4)l+=a[f]*.3+a[f+1]*.6+a[f+2]*.1;let c=l/(a.length/4)||1;for(let f=0;f<a.length;f+=4){let m=(a[f]*.3+a[f+1]*.6+a[f+2]*.1)/c;for(let p=0;p<3;p++)a[f+p]=o[p]*m}n.putImageData(r,0,0)}else(os[s]||os.parquet)(n,lp(s.length*977+13));Qh.set(e,i)}return Qh.get(e)}var nu=(s,t)=>{let e=new Ki(s);return e.colorSpace=Ee,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Cs),e};function cp(s,t){let e=t?`${s}${t}`:s;return tu.has(e)||tu.set(e,nu(ec(s,t),!0)),tu.get(e)}function uv(){let s=ga(640,360),t=s.getContext("2d"),e=lp(42),i=t.createLinearGradient(0,0,0,230);[[0,"#1e2a6b"],[.45,"#8e4a8f"],[.75,"#f0746a"],[1,"#ffd27a"]].forEach(([a,o])=>i.addColorStop(a,o)),t.fillStyle=i,t.fillRect(0,0,640,230),t.fillStyle="#fff3b0",t.beginPath(),t.arc(400,185,38,0,7),t.fill();let n=(a,o)=>{t.fillStyle=a,t.beginPath(),t.moveTo(0,232),o.forEach(([l,c])=>t.lineTo(l,c)),t.lineTo(640,232),t.fill()};n("#6d4a86",[[0,170],[90,105],[170,170],[260,125],[340,200],[470,150],[560,100],[640,160]]),n("#392b5c",[[0,200],[60,170],[150,215],[290,180],[380,228],[500,190],[640,210]]);let r=t.createLinearGradient(0,230,0,360);r.addColorStop(0,"#e8906f"),r.addColorStop(1,"#1b2250"),t.fillStyle=r,t.fillRect(0,230,640,130);for(let a=0;a<90;a++){let o=234+e()*120,l=20+(o-230)*.9;t.fillStyle=`rgba(255,235,160,${.2+e()*.5})`,t.fillRect(400+(e()-.5)*l-12,o,8+e()*24,2)}t.fillStyle="#14132b";for(let a=0;a<46;a++){let o=a<26?e()*150:520+e()*130,l=35+e()*75,c=325+e()*40;t.beginPath(),t.moveTo(o,c-l),t.lineTo(o+l*.2,c),t.lineTo(o-l*.2,c),t.fill()}return s}var dv,ic=()=>dv||=nu(uv()),Ql=new Map;function hp(s,t){if(!Ql.has(s)){Ql.set(s,null);let e=new Image;e.onload=()=>{let i=ga(640,360),n=i.getContext("2d"),r=Math.max(640/e.width,360/e.height),a=Math.min(640/e.width,360/e.height);n.filter="blur(18px) brightness(.5)",n.drawImage(e,(640-e.width*r)/2,(360-e.height*r)/2,e.width*r,e.height*r),n.filter="none",n.drawImage(e,(640-e.width*a)/2,(360-e.height*a)/2,e.width*a,e.height*a),Ql.set(s,nu(i)),t()},e.src=s}return Ql.get(s)}var eu={};function su(s){if(!eu[s]){let t=ga(64),e=t.getContext("2d");if(s==="edge"){let i=e.createLinearGradient(0,0,0,64);i.addColorStop(0,"rgba(0,0,0,.5)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,64,64)}else e.filter="blur(7px)",e.fillStyle="rgba(0,0,0,.55)",e.fillRect(11,11,42,42);eu[s]=new Ki(t)}return eu[s]}var xa=28,Gi=(s,t,e)=>new L(s,t,e);function nc(s,t,{color:e,width:i,path:n,speed:r,phase:a,length:o=.55,side:l}){let c=new ce;c.setAttribute("position",new Je(new Float32Array(xa*6),3));let f=[];for(let p=0;p<xa-1;p++)f.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);c.setIndex(f);let m=new oe(c,new Jt({color:e,transparent:!0,opacity:.9,side:we,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=3,s.add(m),t.push(p=>{let u=(p*r+a)%1*(1+o),g=c.attributes.position;for(let _=0;_<xa;_++){let h=Math.min(1,Math.max(0,u-o+_/(xa-1)*o)),d=n(h,p),y=i*Math.sin(Math.PI*_/(xa-1));g.setXYZ(_*2,d.x+l.x*y,d.y+l.y*y,d.z+l.z*y),g.setXYZ(_*2+1,d.x-l.x*y,d.y-l.y*y,d.z-l.z*y)}g.needsUpdate=!0})}var _a={};function ru(s,t){if(!_a[s]){let e=Object.assign(document.createElement("canvas"),{width:128,height:128});t(e.getContext("2d")),_a[s]=new Ki(e),_a[s].colorSpace=Ee,_a[s].userData.shared=!0}return _a[s]}var up=(s,t=16777215)=>new wn(new un({map:s,color:t,transparent:!0,depthWrite:!1,depthTest:!1}));function au(s,t,e,i){let n=up(ru("ring",r=>{r.strokeStyle="#fff",r.lineWidth=6,r.beginPath(),r.arc(64,64,58,0,7),r.stroke()}),i);n.position.copy(e),n.material.opacity=0,s.add(n),t.push(r=>{let a=r%3.5/1.3;n.scale.setScalar(.4+1.6*Math.min(1,a)),n.material.opacity=a<1?.7*(1-a):0})}function dp(s,t,e,i,n){for(let r=0;r<7;r++){let a=(r/6-.5)*i*.85,o=r*.37%1;nc(s,t,{color:r%2?3114728:9225471,width:.065,speed:.42,phase:o,side:Gi(1,.25,0).normalize(),path:(l,c)=>Gi(e+a*(1+l*.7)+Math.sin(l*7-c*3+r)*.12*l,1.05+r%3*.18-l*.65+Math.sin(l*10-c*5+r)*.06,n*(.08+l*2.1))})}au(s,t,Gi(e,.8,0),3114728)}function ou(s,t){let e=i=>ru(i?"note2":"note",n=>{n.font="bold 104px serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=10,n.strokeStyle="#fff",n.strokeText(i?"\u266B":"\u266A",64,68),n.fillStyle="#8b3fe0",n.fillText(i?"\u266B":"\u266A",64,68)});for(let i=0;i<4;i++){let n=up(e(i%2));s.add(n),t.push(r=>{let a=(r*.4+i/4)%1;n.position.set(Math.sin(a*7+i*2)*.38,.35+a*1.6,Math.cos(a*5+i)*.22),n.scale.setScalar(.38+.24*Math.sin(Math.PI*a)),n.material.rotation=Math.sin(a*9+i)*.3,n.material.opacity=Math.min(1,Math.sin(Math.PI*a)*1.8)})}au(s,t,Gi(0,0,0),9125856)}function lu(s,t,e){for(let n=0;n<4;n++){let r=(n-1.5)*.17;nc(s,t,{color:n%2?15884829:16751164,width:.055,speed:.38,phase:n*.29%1,length:.7,side:Gi(1,0,-.4).normalize(),path:(a,o)=>Gi(r+Math.sin(a*12-o*5+n)*.07,.2+a*1.6,.02)})}let i=new oe(new Ie(2.4,2.4),new Jt({map:ru("heat",n=>{let r=n.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(255,255,255,.9)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}),color:16734751,transparent:!0,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=e+.012,s.add(i),t.push(n=>i.material.opacity=.45+.2*Math.sin(n*2.2)),au(s,t,Gi(0,.2,0),15884829)}function fp(s,t,{y:e,width:i,warm:n}){for(let r=0;r<5;r++){let a=(r/4-.5)*i*.85;nc(s,t,{color:n?r%2?15884829:16754263:r%2?3120127:10475263,width:.045,speed:.5,phase:r*.41%1,side:Gi(1,.15,0).normalize(),path:(o,l)=>Gi(a*(1+o*.5)+Math.sin(o*8-l*4+r)*.05,e-o*o*Math.min(.8,e*.8),.1+o*1.15)})}}function cu(s,t,{y:e,color:i,scale:n=1,z:r=0}){for(let a=0;a<3;a++)nc(s,t,{color:i,width:.03*n,speed:.35,phase:a/3,length:.7,side:Gi(1,0,-.4).normalize(),path:(o,l)=>Gi((a-1)*.07*n+Math.sin(o*9-l*3+a)*.04*n,e+o*.75*n,r)})}function hu(s,t,e,i){let n=new Je(new Float32Array(e*3),3),r=new ce;r.setAttribute("position",n);let a=new wr(r,new Fs({color:4892910,size:4,sizeAttenuation:!1,transparent:!0,opacity:.85}));a.frustumCulled=!1,s.add(a),t.push(o=>{for(let l=0;l<e;l++)n.setXYZ(l,...i(l,(o*.9+l*.618)%1,o));n.needsUpdate=!0})}var sc=10,pp=([s,t,e])=>new Lt().setRGB(s/255,t/255,e/255,Ee),fv=`
varying vec3 vPos; varying vec3 vNormal;
void main() {
  vec4 p = modelMatrix * vec4(position, 1.0);
  vPos = p.xyz; vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * p;
}`,pv=`
uniform vec3 base; uniform vec3 ambient;
uniform sampler2D tex; uniform float texScale;
uniform vec3 lampPos[${sc}]; uniform vec3 lampColor[${sc}];
varying vec3 vPos; varying vec3 vNormal;
void main() {
  vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 light = ambient * (0.78 + 0.22 * n.y + 0.08 * n.x);
  vec3 tint = vec3(0.0);
  for (int i = 0; i < ${sc}; i++) {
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
}`;function uu(s,t,e,i=0){let n=[],r=[];for(let o=0;o<sc;o++){let l=t[o];n.push(l?new L(l.x+i,e+l.h,l.y):new L),r.push(l?pp(l.color).multiplyScalar((.08+.6*l.level)*l.strength):new Lt(0,0,0))}let a={ambient:{value:s},lampPos:{value:n},lampColor:{value:r}};return(o,l=null,c=0)=>new Si({uniforms:{...a,base:{value:new Lt(o)},tex:{value:l},texScale:{value:l?1/c:0}},vertexShader:fv,fragmentShader:pv,side:we})}function mp(s,t,e,i=!1){let n=new de,r=pp(s.color),a=s.level,o=new L(s.x,t+s.h,s.y),l=8+Math.round(a*28),c=(.3+1.5*a)*s.strength,f=[],m=[],p=c;for(let _=0;_<l;_++){let h=_*2.399963,d=.15+.75*(_*.618034%1),y=Math.sqrt(1-d*d),M=new L(Math.cos(h)*y,-d,Math.sin(h)*y),b=.16;for(;b<c;){let x=b+.08;if(s.h-d*x<.03||!e(s.x+M.x*x,s.y+M.z*x))break;b=x}let E=o.clone().addScaledVector(M,.16),v=o.clone().addScaledVector(M,b);f.push(E,v),m.push(r.r,r.g,r.b,.35+.65*a,r.r,r.g,r.b,0)}let u=new ce().setFromPoints(f);u.setAttribute("color",new qt(m,4)),i&&n.add(new Tn(u,new oi({vertexColors:!0,transparent:!0,depthWrite:!1})));for(let _=0;_<16;_++){let h=_/16*Math.PI*2,d=.1;for(;d<p&&e(s.x+Math.cos(h)*(d+.08),s.y+Math.sin(h)*(d+.08));)d+=.08;p=d}let g=new oe(new li(Math.min(p,.25+a),s.h,32,1,!0),new Jt({color:r,transparent:!0,opacity:.03+.11*a,depthWrite:!1,side:we}));return g.position.set(s.x,t+s.h/2,s.y),n.add(g),n}var ls=.14,gp=.9,xp=2.1,mv=2;var tr=class{constructor(t,e){this.host=t,this.h=e,this.renderer=new qs({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.overlay=document.createElement("div"),this.overlay.className="overlay",t.append(this.renderer.domElement,this.overlay),this.scene=new qn,this.camera=new Xe(14,1,.5,900),this.controls=new Hl(this.camera,this.renderer.domElement),this.controls.maxPolarAngle=Math.PI/2.1,this.controls.addEventListener("change",()=>this.dirty=!0),this.controls.addEventListener("start",()=>this.userMoved=!0),this.hemi=new Qn(16777215,4477030,2),this.sun=new ts(16777215,1),this.sun.position.set(5,12,7),this.scene.add(this.hemi,this.sun),this.mode="auto",this.group=new de,this.scene.add(this.group),this.markers=[],this.anim=[],this.floorMeshes=[],this.entityMeshes=[],this.wallHeight=1.5,this.detail=!1,this.fx={on:!0,wind:!0,music:!0,heat:!0,animated:!0};let i=null;this.renderer.domElement.addEventListener("pointerdown",n=>i=[n.clientX,n.clientY]),this.renderer.domElement.addEventListener("pointerup",n=>{if(!i||Math.hypot(n.clientX-i[0],n.clientY-i[1])>6)return;let r=this.renderer.domElement.getBoundingClientRect(),a=new Hs;a.setFromCamera(new Q((n.clientX-r.left)/r.width*2-1,-((n.clientY-r.top)/r.height)*2+1),this.camera);let o=a.intersectObjects(this.entityMeshes,!0)[0]?.object;for(;o&&!o.userData.entity;)o=o.parent;if(o)return this.h.entity(o.userData.entity,!1);let l=a.intersectObjects(this.floorMeshes)[0];this.h.room(l?l.object.userData.room:null)}),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t)}start(){if(this.running)return;this.running=!0;let t=e=>{if(this.running){this.raf=requestAnimationFrame(t);for(let i of this.anim)i(e/1e3);this.controls.update()&&(this.dirty=!0),(this.dirty||this.anim.length)&&this.render()}};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}resize(){let t=this.host.clientWidth,e=this.host.clientHeight;!t||!e||(this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),(this.pendingFrame||!this.userMoved)&&this.frame(this.lastTop),this.dirty=!0)}frame(t=!1){this.lastTop=t;let e=new mi;this.group.updateMatrixWorld(!0);for(let u of this.floorMeshes)e.expandByObject(u);if(e.isEmpty()||(e.max.y=this.wallHeight),e.isEmpty())return;let{clientWidth:i,clientHeight:n}=this.host;this.pendingFrame=!i,this.userMoved=!1,i&&n&&(this.renderer.setSize(i,n),this.camera.aspect=i/n,this.camera.updateProjectionMatrix());let r=e.getCenter(new L),a=new L(t?0:.52,t?1:.82,t?.001:.78).normalize(),o=new L().crossVectors(new L(0,1,0),a).normalize(),l=new L().crossVectors(a,o),c=Math.tan(this.camera.fov*Math.PI/360),f=c*this.camera.aspect,m=[];for(let u of this.floorMeshes){let g=u.geometry.attributes.position;for(let _=0;_<g.count;_++){let h=new L().fromBufferAttribute(g,_).applyMatrix4(u.matrixWorld);m.push(h,new L(h.x,this.wallHeight,h.z))}}for(let u of[o,l]){let g=m.map(_=>_.clone().sub(r).dot(u));r.addScaledVector(u,(Math.min(...g)+Math.max(...g))/2)}let p=3;for(let u of m){let g=u.clone().sub(r);p=Math.max(p,g.dot(a)+Math.max(Math.abs(g.dot(o))/f,Math.abs(g.dot(l))/c)*(this.detail?1.14:1.04))}this.controls.target.copy(r),this.camera.position.copy(r).addScaledVector(a,p),this.controls.update(),this.dirty=!0}clear(){this.group.traverse(t=>{t.geometry?.dispose();for(let e of[t.material].flat().filter(Boolean))e.map&&!e.map.userData.shared&&e.map.dispose(),e.dispose()}),this.group.clear(),this.overlay.textContent="",this.markers=[],this.anim=[],this.floorMeshes=[],this.entityMeshes=[]}mat(t,e={}){return new jn({color:t,...e})}box(t,e,i,n,r,a,o,l){let c=new oe(new Re(e,i,n),r);return c.position.set(a,o,l),t.add(c),c}glowTexture(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.45)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),new Ki(t)}build(t,e,i,n){this.clear();let r=e<0?t.floors:[t.floors[e]];this.day=Zf(i.states,this.mode),this.hemi.intensity=.35+1.65*this.day,this.sun.intensity=.1+.9*this.day;let a=0;if(r.forEach(o=>{let l=o.rooms.flatMap(m=>m.points.map(p=>p[0])),c=l.length?Math.min(...l):0,f=l.length?Math.max(...l):4;this.off=e<0?a-c:0,a+=f-c+mv,this.floor=o,this.buildFloor(o,i),e<0&&this.addLabel(`<b>${St(o.name)}</b>`,"roomlabel floorname",new L(this.off+(c+f)/2,2.6,Math.min(0,...o.rooms.flatMap(m=>m.points.map(p=>p[1])))),()=>{})}),!this.fx.animated){for(let o of this.anim)o(.6);this.anim=[]}this.dirty=!0}effect(t){return this.fx.on&&this.fx[t]}buildFloor(t,e){let n=this.off,r=new de;r.position.x=n,this.group.add(r);let a=u=>u?e.states[u]:void 0,o=this.wallHeight,l=this.day,c=ql(t,e.states),f=u=>new Lt(u,u*1.02,u*(1+.22*(1-l))),m=uu(f(.2+.8*l),[],0,n),p=new Map;for(let u of t.rooms){let g=c.filter(M=>Fe(t,[M.x,M.y])===u),_=!ri(u),h=_?Hi(u)==="carport"?.7:1:Kf(t,u,e.states),d=f(.17+l*(.05+.8*h)),y=g.filter(M=>!M.noRays&&M.strength>.5);if(y.length){let M=y.reduce((E,v)=>E.add(new Lt().setRGB(v.color[0]/255,v.color[1]/255,v.color[2]/255,Ee)),new Lt(0,0,0)).multiplyScalar(1/y.length),b=Math.max(...y.map(E=>E.level));M.lerp(new Lt(1,1,1),.3).multiplyScalar(.35+.65*b),d.setRGB(Math.max(d.r,M.r),Math.max(d.g,M.g),Math.max(d.b,M.b))}p.set(u,uu(d,g,0,n));for(let M of g.filter(b=>!b.noRays))r.add(mp(M,0,(b,E)=>_||Js([b,E],u.points),this.rays))}this.matAt=(u,g)=>p.get(Fe(t,[u,g]))||m;for(let u of t.rooms)this.ground(r,t,u,0,p.get(u),a,o);this.walls(r,t,a,o,0,p,m);for(let u of t.furniture)this.furniture(r,u,0,a(u.entity));for(let u of t.devices)this.device(r,u,0,a(u.entity))}ground(t,e,i,n,r,a,o){let l=Hi(i),c=new Ui(i.points.map(([v,x])=>new Q(v,-x))),f=ma(i),m=new oe(new Jn(c),r(16777215,cp(f,i.floorColor),tc[f]));if(m.rotation.x=-Math.PI/2,m.position.y={garden:-.03,terrace:-.015}[l]||0,m.userData.room={floor:e.id,id:i.id},t.add(m),this.floorMeshes.push(m),ri(i)){this.edgeShadows(t,i);let v=new oe(new An(c,{depth:.22,bevelEnabled:!1}),this.mat(14209219));v.rotation.x=-Math.PI/2,v.position.y=-.225,t.add(v)}if(l==="carport"){for(let[w,I]of i.points)this.box(t,.12,2.3,.12,r(7035461),w,1.15,I);let v=new oe(new Jn(c),new Jt({color:6583435,transparent:!0,opacity:.25,side:we,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.y=2.32,t.add(v);let x=new Sr(new ce().setFromPoints(i.points.map(([w,I])=>new L(w,2.32,I))),new oi({color:4674921}));t.add(x)}let[p,u]=oa(i.points);Fe(e,[p,u])!==i&&([p,u]=[i.points[0][0]+.8,i.points[0][1]+.6]);let g=[...e.devices,...e.furniture.filter(v=>v.entity)].filter(v=>Fe(e,[v.x,v.y])===i).map(v=>{let x=a(v.entity);return Wt(v.entity)==="climate"?x?.attributes.current_temperature:x?.attributes.device_class==="temperature"?Number(x.state):void 0}).filter(v=>v!=null&&!Number.isNaN(v));if(this.detail)return;let _=[...e.devices.filter(v=>Wt(v.entity)==="light"||v.lamp),...e.furniture.filter(v=>Gl[v.type]&&v.entity)].filter(v=>Fe(e,[v.x,v.y])===i),h=_.filter(v=>a(v.entity)?.state==="on").length,d=[g.length?`${Math.round(g[0])}\xB0`:"",_.length?h?_.length===1?"Licht an":`${h} von ${_.length} an`:"Licht aus":""].filter(Boolean).join(" \xB7 "),y=this.addLabel(`${_.length?`<i class="${h?"on":""}"><ha-icon icon="mdi:lightbulb${h?"":"-outline"}"></ha-icon></i>`:""}<span><b>${St(i.name)}</b>${d?`<small>${d}</small>`:""}</span>`,"roomlabel",new L(p+this.off,.8,u),()=>this.h.room(m.userData.room));this.markers[this.markers.length-1].pill=!0;let M=[...e.devices,...e.furniture.filter(v=>v.entity&&(Yh.includes(v.type)||Wt(v.entity)==="climate"))].filter(v=>Fe(e,[v.x,v.y])===i).map(v=>a(v.entity)),b=e.openings.filter(v=>v.type!=="garage"&&i.points.some((x,w)=>en([v.x,v.y],x,i.points[(w+1)%i.points.length]).dist<.15)),E=[this.effect("wind")&&ri(i)&&b.some(v=>v.type==="window"&&zi(a(v.entity)))&&["wind","weather-windy","Fenster offen"],this.effect("music")&&M.some(v=>v?.entity_id?.startsWith("media_player.")&&v.state==="playing")&&["music","music-note","Musik l\xE4uft"],this.effect("heat")&&M.some(v=>v?.attributes.hvac_action==="heating")&&["heat","fire","Heizung l\xE4uft"],this.effect("heat")&&M.some(v=>v?.entity_id?.startsWith("climate.")&&(v.attributes.hvac_action||(v.state==="cool"?"cooling":""))==="cooling")&&["cool","snowflake","K\xFChlung l\xE4uft"]].filter(Boolean);E.length&&y.insertAdjacentHTML("beforeend",`<span class="badges">${E.map(([v,x,w])=>`<em class="${v}" title="${w}"><ha-icon icon="mdi:${x}"></ha-icon></em>`).join("")}</span>`),y.dataset.room=i.name}edgeShadows(t,e){e.points.forEach((i,n)=>{let r=e.points[(n+1)%e.points.length],a=Math.hypot(r[0]-i[0],r[1]-i[1]);if(a<.1)return;let o=-(r[1]-i[1])/a,l=(r[0]-i[0])/a;Js([(i[0]+r[0])/2+o*.05,(i[1]+r[1])/2+l*.05],e.points)||(o=-o,l=-l);let c=ls/2,f=c+.35,m=new ce,p=(u,g)=>[u[0]+o*g,.003,u[1]+l*g];m.setAttribute("position",new qt([...p(i,c),...p(r,c),...p(r,f),...p(i,c),...p(r,f),...p(i,f)],3)),m.setAttribute("uv",new qt([0,1,1,1,1,0,0,1,1,0,0,0],2)),t.add(new oe(m,new Jt({map:this.keep(su("edge")),transparent:!0,depthWrite:!1,side:we})))})}keep(t){return t.userData.shared=!0,t}walls(t,e,i,n,r,a,o){let l=this.mat(5988976),c={...e,rooms:e.rooms.filter(ri)},f=new Set;for(let m of $l(c)){let p=new de;p.position.set(m.a[0],0,m.a[1]),p.rotation.y=-Math.atan2(m.b[1]-m.a[1],m.b[0]-m.a[0]),t.add(p);let u=(m.b[0]-m.a[0])/m.len,g=(m.b[1]-m.a[1])/m.len,_=c.rooms.flatMap(E=>E.points).filter(E=>en(E,m.a,m.b).dist<.1).map(E=>(E[0]-m.a[0])*u+(E[1]-m.a[1])*g),h=(E,v)=>{let x=Fe(c,[m.a[0]+u*E-g*v,m.a[1]+g*E+u*v]);return x?a.get(x)(x.wall||"#f3eee4"):o(e.facade||"#dcd3c4")},d=E=>{let v=C=>Fe(c,[m.a[0]+u*E-g*C,m.a[1]+g*E+u*C]),x=v(.15),w=v(-.15);if(x&&w)return n*.5;let I=x?-1:1;return(-g+u)*I>.1?.22:n},y=(E,v,x,w)=>{if(v-E<=.01)return;let I=[E,..._.filter(C=>C>E+.06&&C<v-.06).sort((C,N)=>C-N),v];for(let C=1;C<I.length;C++){let N=I[C-1],z=I[C],O=(N+z)/2,S=Math.min(w,d(O));if(S-x<=.01)continue;let R=h(O,.15),F=h(O,-.15);this.box(p,z-N,S-x,ls,[R,F,l,l.clone(),R.clone(),F.clone()],O,(x+S)/2,0)}},M=e.openings.filter(E=>!f.has(E.id)).map(E=>({o:E,p:en([E.x,E.y],m.a,m.b)})).filter(({p:E})=>E.dist<.15).sort((E,v)=>E.p.t-v.p.t),b=-ls/2;for(let{o:E,p:v}of M){f.add(E.id);let x=Math.min(E.width,m.len),w=Math.max(0,Math.min(m.len-x,v.t*m.len-x/2)),I=w+x,C=d((w+I)/2);y(b,w,0,n),E.type==="window"&&y(w,I,0,Math.min(gp,C*.45)),y(w,I,xp,n),this.opening(p,E,w,x,i,C,r),b=I}y(b,m.len+ls/2,0,n)}for(let m of e.openings.filter(p=>!f.has(p.id))){let p=new de;p.position.set(m.x,0,m.y),t.add(p),this.opening(p,m,-m.width/2,m.width,i,n,r)}}opening(t,e,i,n,r,a,o){let l=r(e.entity),c=r(e.cover),f=zi(l),m=$f(l),p=e.type==="window",u=p?Math.min(gp,a*.45):0,g=Math.max(.12,Math.min(xp,a)-u),_=e.type==="garage",h=f&&!_&&this.effect("wind"),d=f?h?4167664:16734774:p?8176895:_?10265519:10516570,y=e.flip?-1:1,M=new de;M.position.set(i,u,0),M.userData.item=e.id,t.add(M);let b=this.box(M,n,g,.05,this.mat(d,p?{transparent:!0,opacity:f?.75:.45}:{}),n/2,g/2,0),E=new Tn(new Cr(b.geometry),new oi({color:f?h?1468612:16723200:5398637}));b.add(E);let v=this.mat(f?d:p?16777215:9069124);if(p){for(let x of[-g/2+.025,g/2-.025])this.box(b,n,.05,.08,v,0,x,0);for(let x of[-n/2+.025,0,n/2-.025])this.box(b,.05,g,.08,v.clone(),x,0,0);this.box(t,n+.12,.04,ls+.12,this.mat(15196888),i+n/2,u-.01,0)}else if(_)for(let x=1;x<5;x++)this.box(b,n,.012,.062,this.mat(7041664),0,-g/2+x*g/5,0);else for(let x of[-.04,.04])this.box(b,n*.68,g*.74,.012,v.clone(),0,0,x*.75),this.box(b,.12,.03,.04,this.mat(14146528),n*.36,0,x*1.4);for(let x of[i+.02,i+n-.02])this.box(t,.04,g,ls+.02,this.mat(p?16777215:13351845),x,u+g/2,0);if(_){let x=c?.attributes.current_position??(f?100:0);b.scale.y=Math.max(.08,1-x/100),b.position.y=g-g*b.scale.y/2}else m?M.rotation.x=.35*y:f&&(M.rotation.y=-1.1*y);if(h){t.updateWorldMatrix(!0,!1);let x=C=>{let N=t.localToWorld(new L(i+n/2,0,C)),z=Fe(this.floor,[N.x-this.off,N.z]);return!!z&&ri(z)},w=x(.35),I=x(-.35);(p||w!==I)&&dp(t,this.anim,i+n/2,n,w?1:-1)}if(f&&!h){this.box(t,n,.04,ls+.08,new Jt({color:16726815}),i+n/2,u+.02,0),t.updateWorldMatrix(!0,!1);let x=t.localToWorld(new L(i+n/2,u+g+.35,0));this.addLabel(`${p?"Fenster":_?"Garagentor":"T\xFCr"} ${m?"gekippt":"offen"}`,"alert",x,()=>this.h.entity(e.entity,!0))}if(c&&!_){let x=c.attributes.current_position??(c.state==="closed"?0:100),w=g*(1-x/100);w>.02&&this.box(t,n,w,.04,this.mat(7041664),i+n/2,u+g-w/2,.08*y)}if(e.lock){let x=r(e.lock),w=ca(x),I=w.startsWith("moving"),C=I?3900150:{locked:2278750,unlocked:16747039,open:16747039,jammed:15680580}[w]||10265519;if(g>.5)for(let O of[-1,1]){let S=new oe(new gi(.085,.085,.05,28),this.mat(2040616));S.rotation.x=Math.PI/2,S.position.set(n*.36,.2,O*.05);let R=new oe(new Be(.085,.016,10,36,I?4.4:Math.PI*2),new Jt({color:C,transparent:!0}));R.position.set(n*.36,.2,O*.078);let F=this.box(b,.022,.1,.03,this.mat(14146528),n*.36,.2,O*.085);F.rotation.z=w==="locked"?Math.PI/2:0,b.add(S,R),I?this.anim.push(U=>R.rotation.z=-U*5):w!=="offline"&&this.anim.push(U=>R.material.opacity=.7+.3*Math.sin(U*(w==="jammed"?9:2.2)))}t.updateWorldMatrix(!0,!1);let N=t.localToWorld(new L(i+n/2,u+g+.12,0)),z=this.addLabel(`<ha-icon icon="mdi:${Zl[x?.state]?.[1]||"lock-question"}"></ha-icon>`,`lockpin ${w}`,N,()=>this.h.entity(e.lock,!0));z.title=`${x?.attributes.friendly_name||e.lock}: ${Zl[x?.state]?.[0]||"nicht erreichbar"}`,z.dataset.lock=e.lock}e.cover&&(t.updateWorldMatrix(!0,!1),this.addMarker(e.cover,c,t.localToWorld(new L(i+n/2,u+g/2,0))))}device(t,e,i,n){let r=Wt(e.entity),a=Qs(e.entity,n);if(a)return this.furniture(t,{id:e.id,type:a,x:e.x,y:e.y,w:_e[a][1],d:_e[a][2],rot:0,entity:e.entity},i,n);let o=n&&On.includes(n.state),l=new L(e.x,Math.min(e.h,2.4),e.y),c=new de;if(c.position.copy(l),c.userData.entity=e.entity,c.userData.item=e.id,this.entityMeshes.push(c),t.add(c),r==="light"||e.lamp){let[f,m,p]=o?Xl(n):[120,128,140],u=new Lt().setRGB(f/255,m/255,p/255,Ee);if(c.add(new oe(new $e(.13,20,14),new Jt({color:u}))),o){let g=new wn(new un({map:this.glowTexture(),color:u,transparent:!0,depthWrite:!1,opacity:.4+.6*aa(n)}));g.scale.setScalar(1+aa(n)),c.add(g)}}else if(r==="media_player")this.box(c,.22,.34,.2,this.mat(o?9133302:3621201),0,0,0),n?.state==="playing"&&this.effect("music")&&(ou(c,this.anim),[0,.5].forEach(f=>{let m=new oe(new Kn(.24,.28,40),new Jt({color:9133302,transparent:!0,side:we,depthWrite:!1}));m.rotation.x=-Math.PI/2,c.add(m),this.anim.push(p=>{let u=(p*.7+f)%1;m.scale.setScalar(1+u*2.5),m.material.opacity=.8*(1-u)})}));else if(r==="climate"){let f=n?.attributes.hvac_action,m=f==="heating"?16747069:f==="cooling"?3120127:15659251;c.position.y=0;for(let p=0;p<7;p++)this.box(c,.065,.5,.1,this.mat(m,{emissive:f==="heating"?5577984:0}),(p-3)*.085,.38,0);this.box(c,.62,.035,.11,this.mat(13620185),0,.65,0),f==="heating"&&this.effect("heat")&&lu(c,this.anim,0)}else if(r==="fan"){let f=new de;c.add(f);for(let m=0;m<3;m++){let p=this.box(f,.34,.02,.09,this.mat(o?2278750:7041664),0,0,0);p.geometry.translate(.18,0,0),p.rotation.y=m*Math.PI*2/3}o&&this.anim.push(m=>f.rotation.y=m*6)}else{let f=r==="binary_sensor"&&n?.state==="on",m=new oe(new $e(.09,14,10),this.mat(f?16734774:o?2278750:7041664));c.add(m),f&&this.anim.push(p=>m.scale.setScalar(1.2+.5*Math.sin(p*5)))}this.addMarker(e.entity,n,new L(e.x+this.off,i+l.y+.28,e.y))}furniture(t,e,i,n){if(!_e[e.type])return;let r=np(n),a=n?.attributes.hvac_action||(n?.entity_id?.startsWith("climate.")?{heat:"heating",cool:"cooling"}[n.state]:void 0),[o,l,c]=Xl(n),f=new Lt().setRGB(o/255,l/255,c/255,Ee),m=aa(n),p=()=>new wn(new un({map:this.glowTexture(),color:e.type==="xmastree"?16765562:e.type==="fireplace"?16747050:f,transparent:!0,depthWrite:!1,opacity:.55})),u=fa(e,this.floor),g=_e[e.type][3],_=[],h=jl(e,{on:r,color:f,level:m,anim:this.anim,glow:p,mat:this.matAt(e.x,e.y),heating:a==="heating",screen:()=>this.screen(n),glowAt:(y,M,b,E,v)=>_.push(x=>{let w=p();w.material.color.set(y),w.position.set(M,b,E),w.scale.setScalar(v),x.add(w)}),puff:(y,M,b,E)=>_.push(v=>cu(v,this.anim,{y,color:M,scale:b,z:E})),rain:(y,M,b,E)=>_.push(v=>hu(v,this.anim,60,(x,w)=>[y+Math.cos(x*2.4)*E*Math.sqrt(x%9/9),M*(1-w*w)+.06,b+Math.sin(x*2.4)*E*Math.sqrt(x%9/9)])),spray:y=>_.push(M=>hu(M,this.anim,90,(b,E,v)=>{let x=Math.sin(v*.8)*1.1+b%6*.1,w=E*1.9;return[Math.sin(x)*w,y+E*1.5-E*E*1.72,Math.cos(x)*w]}))});if(_.forEach(y=>y(h)),h.position.set(e.x,i+u,e.y),h.rotation.y=-((e.rot||0)*Math.PI)/180,t.add(h),!u&&!["rug","stairs","pool","fence","parasol","stringlights","trampoline","shower","vacuum","underfloor"].includes(e.type)){let y=["xmastree","plant","tree","floorlamp","gardenlamp"].includes(e.type)?.9:1.3,M=new oe(new Ie(e.w*y,e.d*y),new Jt({map:this.keep(su("blob")),transparent:!0,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.y=.006,h.add(M)}if(r&&Yh.includes(e.type)&&n.state==="playing"&&this.effect("music")){let y=new de;y.position.y=g*.8,h.add(y),ou(y,this.anim)}if(r&&["ac","acmobile"].includes(e.type)&&this.effect("heat")&&fp(h,this.anim,{y:e.type==="ac"?.04:g*.8,width:e.w,warm:a==="heating"}),r&&["radiator","fanheater"].includes(e.type)&&this.effect("heat")&&lu(h,this.anim,0),e.type==="underfloor"&&this.underfloor(t,e,r,a==="cooling"),h.userData.item=e.id,!e.entity)return;h.userData.entity=e.entity,this.entityMeshes.push(h);let d=new L(e.x+this.off,i+u+g+.25,e.y);this.addMarker(e.entity,n,d,rp(e.type)),r&&h.userData.robot&&this.roam(t,e,h.userData.robot,d)}underfloor(t,e,i,n){let r=Fe(this.floor,[e.x,e.y]);if(!r)return;let a=i?n?3120127:16738859:9146779,o=i&&this.effect("heat"),l=r.points.map(h=>h[1]),c=Math.min(...l),f=Math.max(...l),m=Math.max(.28,(f-c)/40),p=[];for(let h=c+.22;h<f-.15;h+=m){let d=r.points.flatMap(([y,M],b)=>{let[E,v]=r.points[(b+1)%r.points.length];return M>h!=v>h?[y+(h-M)*(E-y)/(v-M)]:[]}).sort((y,M)=>y-M);for(let y=0;y+1<d.length;y+=2){let M=d[y]+.2,b=d[y+1]-.2;b-M>.2&&p.push([M,b,h])}}let u=(h,d,y,M,b)=>{let E=new oe(new Ie(h,d),new Jt({color:a,transparent:!0,opacity:i?.55:.22,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.set(y,.009,M),t.add(E),o&&this.anim.push(v=>E.material.opacity=.42+.3*Math.sin(v*2.4-b*.55))};if(p.forEach(([h,d,y],M)=>{u(d-h,.05,(h+d)/2,y,M);let b=p[M+1];if(b&&Math.abs(b[2]-y-m)<.01){let E=M%2?Math.max(h,b[0])+.025:Math.min(d,b[1])-.025;E>h&&E<d&&u(.05,m-.05,E,y+m/2,M)}}),!o)return;let g=new Ui(r.points.map(([h,d])=>new Q(h,-d))),_=new oe(new Jn(g),new Jt({color:a,transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.007,t.add(_),this.anim.push(h=>_.material.opacity=.14+.06*Math.sin(h*1.6));for(let h of[.25,.75]){let d=p[Math.floor(p.length*h)];if(!d)continue;let y=new de;y.position.set(d[0]+(d[1]-d[0])*(h<.5?.3:.7),0,d[2]),t.add(y),n||cu(y,this.anim,{y:.05,color:15884829,scale:1.2})}}ray(t){let e=this.renderer.domElement.getBoundingClientRect(),i=new Hs;return i.setFromCamera(new Q((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.camera),i}pickItem(t){for(let e of this.ray(t).intersectObjects(this.group.children,!0)){let i=e.object;if(!(i.isSprite||i.isLine||i.isPoints||i===this.marked)){for(;i&&!i.userData.item;)i=i.parent;if(i)return i.userData.item;if(!e.object.material?.transparent)return null}}return null}groundPoint(t,e=0){let i=this.ray(t).ray.intersectPlane(new ei(new L(0,1,0),-e),new L);return i&&[i.x,i.z]}mark(t){let e=null;this.group.traverse(i=>{!e&&i.userData.item===t&&(e=i)}),e&&(this.group.updateMatrixWorld(!0),this.marked=new Vr(e,240116),this.marked.material.depthTest=!1,this.group.add(this.marked),this.dirty=!0)}roam(t,e,i,n){let r=this.floor,a=Fe(r,[e.x,e.y]);if(!a)return;let o=e.type==="mower"?.3:.18,l=r.furniture.filter(I=>I!==e&&I.id!==e.id&&!ip.includes(I.type)&&fa(I,r)<.3),c=(I,C)=>[[0,0],[1,0],[-1,0],[0,1],[0,-1]].every(([N,z])=>Fe(r,[I+N*(o+.08),C+z*(o+.08)])===a)&&!l.some(N=>jh(N,[I,C],o)),f=a.points.map(I=>I[0]),m=a.points.map(I=>I[1]),p=Math.min(...f),u=Math.min(...m),g=Math.max(...f)-p,_=Math.max(...m)-u,h=Math.max(.34,Math.sqrt(g*_/260)),d=new Map;for(let I=0;I*h<g;I++)for(let C=0;C*h<_;C++){let N=p+(I+.5)*h,z=u+(C+.5)*h;c(N,z)&&d.set(`${I},${C}`,{i:I,k:C,x:N,y:z})}let y=[...d.values()].sort((I,C)=>Math.hypot(I.x-e.x,I.y-e.y)-Math.hypot(C.x-e.x,C.y-e.y))[0];if(!y)return;let M=[y],b=[{c:y,dir:0}],E=new Set([y]),v=[[0,1],[1,0],[0,-1],[-1,0]];for(;b.length;){let{c:I,dir:C}=b[b.length-1],N=[0,1,3,2].map(z=>(C+z)%4).map(z=>({c:d.get(`${I.i+v[z][0]},${I.k+v[z][1]}`),dir:z})).find(z=>z.c&&!E.has(z.c));N?(E.add(N.c),b.push(N),M.push(N.c)):(b.pop(),b.length&&M.push(b[b.length-1].c))}if(M.length<2)return;M.pop(),t.add(i),i.userData.entity=e.entity,i.userData.item=e.id,this.entityMeshes.push(i);let x=M.length,w=I=>{let C=M[(I+x)%x],N=M[(I+1)%x];return Math.atan2(N.x-C.x,N.y-C.y)};this.anim.push(I=>{let C=I*.45/h%x,N=Math.floor(C),z=C-N,O=M[N],S=M[(N+1)%x],R=w(N-1),F=Math.atan2(Math.sin(w(N)-R),Math.cos(w(N)-R));i.position.set(O.x+(S.x-O.x)*z,0,O.y+(S.y-O.y)*z),i.rotation.y=R+F*Math.min(1,z*2.5),n.set(i.position.x+this.off,.45,i.position.z)})}screen(t){let e=t?.attributes.entity_picture;return this.keep(e&&hp(e,()=>this.h.refresh())||ic())}addLabel(t,e,i,n){let r=document.createElement("button");return r.className=e,r.innerHTML=t,r.addEventListener("click",n),this.overlay.append(r),this.markers.push({el:r,pos:i}),r}addMarker(t,e,i,n){if(!this.detail)return;let r=Wt(t),a="";r==="light"&&e?.state==="on"&&e.attributes.brightness!=null?a=`${Math.round(e.attributes.brightness/2.55)} %`:r==="climate"&&e?.attributes.temperature!=null?a=`${e.attributes.temperature}\xB0`:r==="sensor"&&e&&(a=`${e.state} ${e.attributes.unit_of_measurement||""}`);let o=["marker",r,e&&On.includes(e.state)?"on":"",!e||e.state==="unavailable"?"missing":""].join(" "),l=this.addLabel(`<ha-icon icon="${St(n||qf(t,e))}"></ha-icon>${a?`<span>${St(a)}</span>`:""}`,o,i,()=>{});l.title=e?.attributes.friendly_name||t,l.dataset.entity=t;let c,f=!1;l.addEventListener("pointerdown",()=>{f=!1,c=setTimeout(()=>{f=!0,this.h.entity(t,!0)},500)}),["pointerleave","pointercancel"].forEach(m=>l.addEventListener(m,()=>clearTimeout(c))),l.addEventListener("pointerup",()=>clearTimeout(c)),l.addEventListener("click",()=>{f||this.h.entity(t,!1)}),l.addEventListener("contextmenu",m=>{m.preventDefault(),clearTimeout(c),f=!0,this.h.entity(t,!0)})}render(){this.dirty=!1,this.renderer.render(this.scene,this.camera);let t=this.host.clientWidth,e=this.host.clientHeight,i=new L,n=[],r=this.markers.map(a=>(i.copy(a.pos).project(this.camera),{m:a,x:(i.x+1)/2*t,y:(1-i.y)/2*e,z:i.z})).sort((a,o)=>a.y-o.y);for(let a of r){let o=a.m.el;if(o.style.display=a.z>1?"none":"",a.m.pill){let l=o.offsetWidth,c=o.offsetHeight;a.x=Math.max(l/2+4,Math.min(t-l/2-4,a.x));for(let f of n)Math.abs(f.x-a.x)<(f.w+l)/2&&Math.abs(f.y-a.y)<c+4&&(a.y=f.y+c+4);n.push({x:a.x,y:a.y,w:l})}o.style.transform=`translate(-50%,-50%) translate(${a.x}px,${a.y}px)`}}dispose(){this.stop(),this.ro.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var gv={iso:[.65,.5],front:[0,.06],side:[Math.PI/2,.06],top:[0,1.5]},rc=new Map,kn,ya,nn;function xv(){if(kn)return;kn=new qs({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),ya=new qn,nn=new Xe(22,1,.01,200);let s=new ts(16777215,1.7);s.position.set(3,6,5),ya.add(new Qn(16777215,9080729,1.9),s)}function du(s,t,e="iso",i=!1){xv();let[n,r]=Array.isArray(e)?e:gv[e],a=[],o=()=>{},l=jl({...t,entity:t.entity||""},{on:i,preview:!0,anim:a,level:1,color:new Lt(16765562),heating:!0,mat:E=>new jn({color:E,side:we}),glow:()=>new ke,glowAt:o,puff:o,rain:o,spray:o,screen:ic});a.forEach(E=>E(.6)),ya.add(l);let c=new mi().setFromObject(l),f=c.getCenter(new L),m=Math.max(.05,c.getSize(new L).length()/2),p=s.width,u=s.height;kn.setSize(p,u,!1),nn.aspect=p/u,nn.near=m*.1,nn.far=m*30;let g=new L(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r)),_=new L(Math.cos(n),0,-Math.sin(n)),h=new L().crossVectors(g,_),d=Math.tan(nn.fov*Math.PI/360),y=d*nn.aspect,M=.05;for(let E=0;E<8;E++){let v=new L(E&1?c.max.x:c.min.x,E&2?c.max.y:c.min.y,E&4?c.max.z:c.min.z).sub(f);M=Math.max(M,v.dot(g)+Math.max(Math.abs(v.dot(_))/y,Math.abs(v.dot(h))/d)*1.1)}nn.position.set(f.x+Math.sin(n)*Math.cos(r)*M,f.y+Math.sin(r)*M,f.z+Math.cos(n)*Math.cos(r)*M),nn.lookAt(f),nn.updateProjectionMatrix(),kn.render(ya,nn);let b=s.getContext("2d");b.clearRect(0,0,p,u),b.drawImage(kn.domElement,0,0,p,u),ya.remove(l),l.traverse(E=>{E.geometry?.dispose();for(let v of[E.material].flat().filter(Boolean))v.dispose()})}function _p(s){if(!rc.has(s)){let t=Object.assign(document.createElement("canvas"),{width:176,height:128}),[,e,i]=_e[s];try{du(t,{type:s,w:e,d:i}),rc.set(s,t.toDataURL())}catch{rc.set(s,"")}}return rc.get(s)}function yp(){kn?.dispose(),kn?.forceContextLoss(),kn=null}var vp=["#f3eee4","#ffffff","#d9cbb2","#b8c9b0","#aebfd1","#e3b7a6","#e8c766","#8d9299","#3f5a73","#7a3b3b"],_v=["#c08a55","#7a5235","#d8c7a5","#e6e6e3","#8b8f94","#3c3f44","#5f7794","#8a9a6b","#a85d52","#d9b8c4"],fu=(s,t,e,i,n)=>`<div class="colors"><span>${s}</span><div>${i.map(r=>`<button data-swatch="${t}:${r}" style="background:${r}" class="${r===e?"sel":""}" title="${r}" aria-label="${s} ${r}"></button>`).join("")}<input type="color" data-k="${t}" value="${e||n}" aria-label="${s}: eigene Farbe"></div><button data-swatch="${t}:">Standard</button></div>`,yv=[["select","Ausw\xE4hlen"],["rect","Raum (Rechteck)"],["poly","Raum (frei)"],["window","Fenster"],["door","T\xFCr"],["garage","Garagentor"],["device","Entit\xE4t"],["furniture","M\xF6bel & Ger\xE4te"]],vv={select:"Antippen zum Ausw\xE4hlen, ziehen zum Verschieben. Leere Fl\xE4che ziehen = Ansicht bewegen.",rect:"Von einer Ecke zur gegen\xFCberliegenden ziehen.",poly:"Ecke f\xFCr Ecke antippen. Zum Abschlie\xDFen den ersten Punkt antippen.",window:"Auf eine Wand tippen.",door:"Auf eine Wand tippen.",garage:"Auf eine Wand der Garage tippen.",device:"Links eine Entit\xE4t w\xE4hlen und in den Plan tippen. Danach das Aussehen festlegen.",furniture:"M\xF6belst\xFCck w\xE4hlen, dann in den Plan tippen."},ac=class{constructor(t,{plan:e,floor:i,hass:n,onSave:r,onCancel:a}){this.plan=Ks(JSON.parse(JSON.stringify(e))),this.fi=Math.max(0,i),this.hass=n,this.onSave=r,this.tool="select",this.sel=null,this.draft=null,this.history=[],this.scale=60,this.off=[40,40],this.filter="",this.pick=null,this.pointers=new Map,this.el=document.createElement("div"),this.el.className="editor",this.el.innerHTML=`
      <div class="bar">
        <span class="floors"></span><button data-a="addfloor">+ Etage</button>
        <span class="grow"></span>
        <button data-a="undo">R\xFCckg\xE4ngig</button><button data-a="bg">Vorlage laden</button>
        <button data-a="export">Export</button><button data-a="import">Import</button>
        <button data-a="cancel">Abbrechen</button><button data-a="save" class="primary">Speichern</button>
      </div>
      <div class="bar tools">${yv.map(([l,c])=>`<button data-tool="${l}">${c}</button>`).join("")}<span class="grow"></span><span class="modes"><button data-mode="plan">Draufsicht</button><button data-mode="both">Beides</button><button data-mode="d3">3D / Seite</button></span></div>
      <div class="main"><div class="side"><p class="hint"></p><div class="props"></div></div><div class="work"><div class="canvaswrap"><canvas></canvas></div><div class="pane3d"><div class="view"></div><span class="tip3d">Ziehen dreht \xB7 Gegenstand ziehen verschiebt</span></div></div></div>
      <input type="file" class="bgfile" accept="image/*" hidden><input type="file" class="jsonfile" accept="application/json,.json" hidden>`,t.append(this.el),this.canvas=this.el.querySelector("canvas"),this.el.addEventListener("click",l=>{let c=l.target.closest("button");if(c)if(c.dataset.mode)this.setMode(c.dataset.mode);else if(c.dataset.angle)this.angle=c.dataset.angle,this.drawPreview();else if(c.dataset.tool)this.tool=c.dataset.tool,this.draft=null,this.sel=null,this.refresh();else if(c.dataset.floor)this.fi=+c.dataset.floor,this.sel=null,this.draft=null,this.refresh();else if(c.dataset.swatch){let[f,m]=c.dataset.swatch.split(":");this.setProp(f,m)}else c.dataset.furn?(this.furnPick=c.dataset.furn,this.el.querySelectorAll("[data-furn]").forEach(f=>f.classList.toggle("active",f===c))):c.dataset.pick?(this.pick=c.dataset.pick,this.renderList()):c.dataset.a&&this.action(c.dataset.a,a)}),this.el.querySelector(".bgfile").addEventListener("change",l=>this.loadBackground(l.target)),this.el.querySelector(".jsonfile").addEventListener("change",l=>this.importJson(l.target)),this.el.tabIndex=-1,this.el.addEventListener("keydown",l=>{l.stopPropagation(),!l.target.matches("input,select")&&(l.key==="Delete"||l.key==="Backspace")&&this.sel&&(l.preventDefault(),this.remove())});let o=this.canvas;o.addEventListener("pointerdown",l=>this.down(l)),o.addEventListener("pointermove",l=>this.move(l)),o.addEventListener("pointerup",l=>this.up(l)),o.addEventListener("pointercancel",l=>this.up(l)),o.addEventListener("wheel",l=>{l.preventDefault(),this.zoom(l.deltaY<0?1.12:1/1.12,this.local(l))},{passive:!1}),this.ro=new ResizeObserver(()=>this.draw()),this.ro.observe(o.parentElement),this.start3d(),this.setMode(this.el.clientWidth>900?"both":"plan"),this.refresh(),requestAnimationFrame(()=>this.fit())}get floor(){return this.plan.floors[this.fi]}snapshot(){this.history.push(JSON.stringify(this.plan)),this.history.length>50&&this.history.shift(),this.changed=!0}destroy(){this.closed=!0,this.ro.disconnect(),this.view?.dispose(),yp(),this.el.remove()}setMode(t){this.mode=t,this.el.querySelector(".work").dataset.mode=t,this.el.querySelectorAll("[data-mode]").forEach(e=>e.tagName==="BUTTON"&&e.classList.toggle("active",e.dataset.mode===t)),t==="plan"?this.view?.stop():this.view?.start(),this.key3d=null,requestAnimationFrame(()=>{this.closed||(this.fit(),this.sync3d())})}start3d(){let t=this.el.querySelector(".pane3d .view");try{this.view=new tr(t,{entity(){},room(){},refresh:()=>{this.key3d=null,this.sync3d()}})}catch{t.textContent="3D wird von diesem Browser nicht unterst\xFCtzt.";return}this.view.wallHeight=1.1,this.view.mode="day";let e=null;t.addEventListener("pointerdown",r=>{if(!r.isPrimary){e=null;return}let a=this.view.pickItem(r),o=a&&["furniture","devices","openings"].find(m=>this.floor[m].some(p=>p.id===a));if(!o)return;this.tool="select",this.sel={type:o,id:a};let l=this.selected,c=o==="devices"?Math.min(l.h,2.4):0,f=this.view.groundPoint(r,c);f&&(e={at:f,x:l.x,y:l.y,height:c,moved:!1},this.view.controls.enabled=!1),this.refresh()},!0),t.addEventListener("pointermove",r=>{if(!e||!this.selected)return;let a=this.view.groundPoint(r,e.height);if(!a)return;let o=a[0]-e.at[0],l=a[1]-e.at[1];if(!e.moved&&Math.hypot(o,l)<.06)return;e.moved||(this.snapshot(),e.moved=!0);let c=this.selected;if(this.sel.type==="openings"){let f=this.nearestWall([e.x+o,e.y+l]);f&&Object.assign(c,{x:f.x,y:f.y})}else c.x=+(e.x+o).toFixed(2),c.y=+(e.y+l).toFixed(2);this.draw()},!0);let i=()=>{this.view.controls.enabled=!0,e?.moved&&this.refresh(),e=null};window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i);let n=this.view.dispose.bind(this.view);this.view.dispose=()=>{window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i),n()}}sync3d(){!this.view||this.mode==="plan"||this.pending3d||(this.pending3d=!0,requestAnimationFrame(()=>{if(this.pending3d=!1,this.closed||this.mode==="plan")return;let{bg:t,...e}=this.floor,i=JSON.stringify([e,this.sel?.id]);if(i===this.key3d)return;this.key3d=i,this.view.build({floors:[this.floor]},0,this.hass,!1),this.sel&&this.sel.type!=="rooms"&&this.view.mark(this.sel.id);let n=JSON.stringify([e.id,e.rooms.map(r=>r.points)]);n!==this.frame3d&&(this.frame3d=n,this.view.frame())}))}previewHtml(){return`<div class="preview"><canvas width="500" height="320"></canvas><div class="row">${[["iso","Schr\xE4g"],["front","Vorne"],["side","Seite"],["top","Oben"]].map(([t,e])=>`<button data-angle="${t}">${e}</button>`).join("")}</div></div>`}drawPreview(){let t=this.el.querySelector(".preview canvas"),e=this.selected;if(!t||!e)return;let i=this.sel.type==="furniture"?e.type:Qs(e.entity,this.hass.states[e.entity]);if(!i)return;let n=this.sel.type==="furniture"?e:{type:i,w:_e[i][1],d:_e[i][2]};try{du(t,{...n,type:i},this.angle||"iso",!0)}catch{t.hidden=!0}if(this.el.querySelectorAll("[data-angle]").forEach(o=>o.classList.toggle("active",o.dataset.angle===(Array.isArray(this.angle)?"":this.angle||"iso"))),t.dataset.ready)return;t.dataset.ready="1";let r={iso:[.65,.5],front:[0,.06],side:[Math.PI/2,.06],top:[0,1.5]},a=null;t.addEventListener("pointerdown",o=>{t.setPointerCapture(o.pointerId),a={x:o.clientX,y:o.clientY,a:Array.isArray(this.angle)?this.angle:r[this.angle||"iso"]}}),t.addEventListener("pointermove",o=>{a&&(this.angle=[a.a[0]-(o.clientX-a.x)*.012,Math.max(-.1,Math.min(1.5,a.a[1]+(o.clientY-a.y)*.01))],this.drawPreview())});for(let o of["pointerup","pointercancel"])t.addEventListener(o,()=>a=null)}loadThumbs(){clearTimeout(this.thumbTimer);let t=()=>{let e=[...this.el.querySelectorAll("img[data-thumb]")].slice(0,4);for(let i of e){let n=_p(i.dataset.thumb);delete i.dataset.thumb,n?i.src=n:i.remove()}e.length&&(this.thumbTimer=setTimeout(t,0))};this.thumbTimer=setTimeout(t,0)}setLook(t){let e=this.selected,i=this.sel.type==="devices";if(!(i&&!t)){if(this.snapshot(),!i&&t)Object.assign(e,{type:t,w:_e[t][1],d:_e[t][2]}),delete e.z;else{let n=this.floor,r=i?"furniture":"devices";n[this.sel.type]=n[this.sel.type].filter(a=>a.id!==e.id),n[r].push(i?{id:e.id,type:t,x:e.x,y:e.y,w:_e[t][1],d:_e[t][2],rot:0,entity:e.entity}:{id:e.id,entity:e.entity,x:e.x,y:e.y,h:Wl(e.entity)}),this.sel={type:r,id:e.id}}this.refresh()}}lookField(t,e){if(!t.entity)return"";let i=Qs(t.entity,this.hass.states[t.entity]),n=Wt(t.entity),r=i?_e[i][0]:n==="climate"?"Heizk\xF6rper":"einfaches Symbol",a=ap(n);return e&&!a.includes(e)&&a.unshift(e),`<label><span>Darstellung: So sieht es im Haus aus</span><select data-k="look"><option value="">Automatisch (${St(r)})</option>${a.map(o=>`<option value="${o}" ${o===e?"selected":""}>${St(_e[o][0])}</option>`).join("")}</select></label>`}action(t,e){if(t==="save")this.onSave(this.plan,this.fi);else if(t==="cancel")(!this.changed||confirm("\xC4nderungen verwerfen?"))&&e();else if(t==="undo"&&this.history.length)this.plan=JSON.parse(this.history.pop()),this.fi=Math.min(this.fi,this.plan.floors.length-1),this.sel=null,this.refresh();else if(t==="addfloor"){this.snapshot();let i=Vl().floors[0];i.name=`Etage ${this.plan.floors.length+1}`,this.plan.floors.push(i),this.fi=this.plan.floors.length-1,this.sel=null,this.refresh()}else if(t==="floorup"||t==="floordown"){let i=this.fi+(t==="floorup"?1:-1),n=this.plan.floors;if(i<0||i>=n.length)return;this.snapshot(),[n[this.fi],n[i]]=[n[i],n[this.fi]],this.fi=i,this.refresh()}else if(t==="copyfloor")this.snapshot(),this.floor.rooms=this.plan.floors[this.fi-1].rooms.filter(i=>Hi(i)==="room").map(i=>({id:Bi(),name:i.name,points:i.points.map(n=>[...n])})),this.refresh(),this.fit();else if(t==="bg")this.el.querySelector(".bgfile").click();else if(t==="import")this.el.querySelector(".jsonfile").click();else if(t==="export"){let i=URL.createObjectURL(new Blob([JSON.stringify(this.plan,null,2)],{type:"application/json"}));Object.assign(document.createElement("a"),{href:i,download:"grundriss.json"}).click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}else if(t==="delete")this.remove();else if(t==="rotl"||t==="rotr")this.setProp("rot",(this.selected.rot||0)+(t==="rotl"?-45:45));else if(t==="styleall"){let i=this.selected;if(!confirm(`Boden und Wandfarbe von "${i.name}" auf alle Zimmer dieser Etage \xFCbertragen?`))return;this.snapshot();let n=ma(i);for(let r of this.floor.rooms)Hi(r)==="room"&&Object.assign(r,{floor:n,floorColor:i.floorColor||"",wall:i.wall||""});this.refresh()}else if(t==="copy"){this.snapshot();let i={...this.selected,id:Bi(),entity:"",x:this.selected.x+.3,y:this.selected.y+.3};this.floor.furniture.push(i),this.sel={type:"furniture",id:i.id},this.refresh()}else t==="auto"?this.autoPlace():t==="delfloor"?this.plan.floors.length>1&&confirm(`Etage "${this.floor.name}" l\xF6schen?`)&&(this.snapshot(),this.plan.floors.splice(this.fi,1),this.fi=0,this.refresh()):t==="delbg"&&(this.snapshot(),delete this.floor.bg,this.refresh())}async loadBackground(t){let e=t.files[0];if(t.value="",!e)return;let i=await createImageBitmap(e),n=Math.min(1,1400/Math.max(i.width,i.height)),r=Object.assign(document.createElement("canvas"),{width:i.width*n,height:i.height*n});r.getContext("2d").drawImage(i,0,0,r.width,r.height);let a=parseFloat(String(prompt("Wie breit ist das gesamte Bild in Metern? (ungef\xE4hr reicht)","12")||"").replace(",","."));a>0&&(this.snapshot(),this.floor.bg={src:r.toDataURL("image/jpeg",.7),w:a,h:a*r.height/r.width},this.refresh(),this.fit())}async importJson(t){let e=t.files[0];if(t.value="",!!e)try{let i=JSON.parse(await e.text());if(!i.floors?.length||!i.floors.every(n=>n.rooms&&n.openings&&n.devices))throw new Error;this.snapshot(),this.plan=Ks(i),this.fi=0,this.sel=null,this.refresh(),this.fit()}catch{alert("Das ist keine g\xFCltige Grundriss-Datei.")}}local(t){let e=this.canvas.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}world([t,e]){return[(t-this.off[0])/this.scale,(e-this.off[1])/this.scale]}screen([t,e]){return[t*this.scale+this.off[0],e*this.scale+this.off[1]]}snap(t){for(let e of this.floor.rooms)for(let i of e.points)if(Math.hypot(i[0]-t[0],i[1]-t[1])<10/this.scale)return[...i];return t.map(e=>Math.round(e*10)/10)}zoom(t,e){let i=this.world(e);this.scale=Math.min(300,Math.max(12,this.scale*t)),this.off=[e[0]-i[0]*this.scale,e[1]-i[1]*this.scale],this.draw()}fit(){let t=this.floor.rooms.flatMap(r=>r.points);this.floor.bg&&t.push([0,0],[this.floor.bg.w,this.floor.bg.h]);let e=this.canvas.parentElement,i=e.clientWidth,n=e.clientHeight;if(!(!i||!n)){if(!t.length)this.scale=Math.max(30,Math.min(i/12,n/9)),this.off=[30,30];else{let r=t.map(m=>m[0]),a=t.map(m=>m[1]),o=Math.min(...r),l=Math.max(...r),c=Math.min(...a),f=Math.max(...a);this.scale=Math.min((i-60)/(l-o||1),(n-60)/(f-c||1),150),this.off=[(i-(o+l)*this.scale)/2,(n-(c+f)*this.scale)/2]}this.draw()}}hit(t){let e=this.floor,i=14/this.scale,n=m=>Math.hypot(m.x-t[0],m.y-t[1]),r=e.devices.find(m=>n(m)<i);if(r)return{type:"devices",id:r.id};let a=e.openings.find(m=>n(m)<Math.max(i,m.width/2));if(a)return{type:"openings",id:a.id};let o=m=>{let p=-(m.rot||0)*Math.PI/180,u=t[0]-m.x,g=t[1]-m.y;return Math.abs(u*Math.cos(p)-g*Math.sin(p))<=Math.max(m.w/2,i)&&Math.abs(u*Math.sin(p)+g*Math.cos(p))<=Math.max(m.d/2,i)},l=[...e.furniture].reverse().sort((m,p)=>da(p.type)-da(m.type)),c=l.find(m=>m.type!=="rug"&&o(m))||l.find(o);if(c)return{type:"furniture",id:c.id};let f=Fe(e,t);return f?{type:"rooms",id:f.id}:null}get selected(){return this.sel&&this.floor[this.sel.type].find(t=>t.id===this.sel.id)}down(t){this.canvas.setPointerCapture(t.pointerId);let e=this.local(t);if(this.pointers.set(t.pointerId,e),this.pointers.size===2){this.drag=null,this.draft?.type==="rect"&&(this.draft=null);return}let i=this.world(e);if(this.tool==="rect"){let n=this.snap(i);this.draft={type:"rect",a:n,b:n}}else if(this.tool==="select"){let n=this.selected,r=this.sel?.type==="rooms"?n.points.findIndex(a=>Math.hypot(a[0]-i[0],a[1]-i[1])<12/this.scale):-1;if(r>=0)this.drag={kind:"vertex",vi:r,start:i,moved:!1};else{if(this.sel=this.hit(i),this.sel){let a=JSON.parse(JSON.stringify(this.selected)),o=this.sel.type==="rooms"?{devices:this.floor.devices.filter(l=>Fe(this.floor,[l.x,l.y])?.id===a.id).map(l=>({d:l,x:l.x,y:l.y})),furniture:this.floor.furniture.filter(l=>Fe(this.floor,[l.x,l.y])?.id===a.id).map(l=>({d:l,x:l.x,y:l.y})),openings:this.floor.openings.filter(l=>ri(a)&&a.points.some((c,f)=>en([l.x,l.y],c,a.points[(f+1)%a.points.length]).dist<.15)).map(l=>({d:l,x:l.x,y:l.y}))}:null;this.drag={kind:"object",start:i,orig:a,inside:o,moved:!1}}else this.drag={kind:"pan",start:e,off:[...this.off]};this.refresh()}}else this.tap={s:e}}move(t){if(!this.pointers.has(t.pointerId)){this.draft?.type==="poly"&&(this.draft.cursor=this.snap(this.world(this.local(t))),this.draw());return}let e=this.local(t);if(this.pointers.size===2){let r=[...this.pointers.values()];this.pointers.set(t.pointerId,e);let a=[...this.pointers.values()],o=l=>Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1])||1;this.zoom(o(a)/o(r),[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2]),this.tap=null;return}this.pointers.set(t.pointerId,e);let i=this.world(e);this.draft?.type==="rect"&&(this.draft.b=this.snap(i));let n=this.drag;if(n?.kind==="pan")this.off=[n.off[0]+e[0]-n.start[0],n.off[1]+e[1]-n.start[1]];else if(n){let r=Math.round((i[0]-n.start[0])*10)/10,a=Math.round((i[1]-n.start[1])*10)/10;if(!n.moved&&!r&&!a)return;n.moved||(this.snapshot(),n.moved=!0);let o=this.selected;if(n.kind==="vertex")o.points[n.vi]=this.snap(i);else if(this.sel.type==="rooms"){o.points=n.orig.points.map(([l,c])=>[+(l+r).toFixed(2),+(c+a).toFixed(2)]);for(let l of Object.values(n.inside))for(let c of l)c.d.x=c.x+r,c.d.y=c.y+a}else if(this.sel.type==="openings"){let l=this.nearestWall(i);l&&Object.assign(o,{x:l.x,y:l.y})}else o.x=+(n.orig.x+r).toFixed(2),o.y=+(n.orig.y+a).toFixed(2)}this.draw()}up(t){if(!this.pointers.delete(t.pointerId))return;let e=this.local(t);if(this.draft?.type==="rect"){let{a:n,b:r}=this.draft;this.draft=null,Math.abs(n[0]-r[0])>=.5&&Math.abs(n[1]-r[1])>=.5&&this.addRoom([[n[0],n[1]],[r[0],n[1]],[r[0],r[1]],[n[0],r[1]]])}else this.tap&&Math.hypot(e[0]-this.tap.s[0],e[1]-this.tap.s[1])<8&&this.place(this.world(e));let i=this.drag?.moved;this.tap=this.drag=null,i?this.refresh():this.draw()}addRoom(t){this.snapshot();let e={id:Bi(),name:`Raum ${this.floor.rooms.length+1}`,points:t};this.floor.rooms.push(e),this.tool="select",this.sel={type:"rooms",id:e.id},this.refresh()}nearestWall(t){let e=null;for(let i of $l({rooms:this.floor.rooms.filter(ri)})){let n=en(t,i.a,i.b);n.dist<Math.max(.3,20/this.scale)&&(!e||n.dist<e.dist)&&(e=n)}return e}place(t){if(this.tool==="poly"){let e=this.snap(t);if(!this.draft)this.draft={type:"poly",points:[e]};else{let[i,n]=this.draft.points[0];if(this.draft.points.length>2&&Math.hypot(e[0]-i,e[1]-n)<Math.max(.15,12/this.scale)){let r=this.draft.points;this.draft=null,this.addRoom(r)}else this.draft.points.push(e)}this.draw()}else if(["window","door","garage"].includes(this.tool)){let e=this.nearestWall(t);if(!e)return;this.snapshot();let i={id:Bi(),type:this.tool,x:e.x,y:e.y,width:{door:.9,window:1.2,garage:2.5}[this.tool],entity:"",cover:""};this.floor.openings.push(i),this.sel={type:"openings",id:i.id},this.tool="select",this.refresh()}else if(this.tool==="furniture"&&this.furnPick){this.snapshot();let[,e,i]=_e[this.furnPick],n={id:Bi(),type:this.furnPick,x:+t[0].toFixed(2),y:+t[1].toFixed(2),w:e,d:i,rot:0,entity:""};this.floor.furniture.push(n),this.sel={type:"furniture",id:n.id},this.furnPick=null,this.tool="select",this.refresh()}else if(this.tool==="device"&&this.pick){this.snapshot();let e={id:Bi(),entity:this.pick,x:+t[0].toFixed(2),y:+t[1].toFixed(2),h:Wl(this.pick)};this.floor.devices.push(e),this.sel={type:"devices",id:e.id},this.tool="select",this.pick=null,this.refresh()}}remove(){this.sel&&(this.snapshot(),this.floor[this.sel.type]=this.floor[this.sel.type].filter(t=>t.id!==this.sel.id),this.sel=null,this.refresh())}autoPlace(){let t=this.selected;if(!t?.area)return alert("Bitte zuerst einen Home-Assistant-Bereich f\xFCr den Raum w\xE4hlen.");let{entities:e={},devices:i={},states:n}=this.hass,r=new Set(this.plan.floors.flatMap(f=>f.devices.map(m=>m.entity))),a=Object.values(e).filter(f=>(f.area_id||i[f.device_id]?.area_id)===t.area&&!f.hidden&&!f.entity_category&&n[f.entity_id]&&!r.has(f.entity_id)&&["light","climate","media_player","fan","switch","lock","vacuum"].includes(Wt(f.entity_id)));if(!a.length)return alert("Keine neuen Ger\xE4te in diesem Bereich gefunden.");this.snapshot();let[o,l]=oa(t.points),c=a.length;a.forEach((f,m)=>{let p=m/c*Math.PI*2,u=c>1?.8:0,g=o+Math.cos(p)*u,_=l+Math.sin(p)*u;Js([g,_],t.points)||(g=o,_=l),this.floor.devices.push({id:Bi(),entity:f.entity_id,x:+g.toFixed(2),y:+_.toFixed(2),h:Wl(f.entity_id)})}),this.refresh()}name(t){return this.hass.states[t]?.attributes.friendly_name||t}grouped(t,e,i){let n=l=>Object.keys(this.hass.states).filter(c=>l.includes(Wt(c))).sort((c,f)=>l.indexOf(Wt(c))-l.indexOf(Wt(f))||this.name(c).localeCompare(this.name(f))),r=l=>`<option value="${St(l)}" ${l===i?"selected":""}>${St(this.name(l))} (${St(l)})</option>`,a=n(t),o=n(e);return`<option value="">\u2013 keiner \u2013</option>${i&&!a.includes(i)&&!o.includes(i)?r(i):""}${a.length?`<optgroup label="Passend">${a.map(r).join("")}</optgroup>`:""}${o.length?`<optgroup label="Andere">${o.map(r).join("")}</optgroup>`:""}`}options(t,e){let i=Object.keys(this.hass.states).filter(t).sort((n,r)=>this.name(n).localeCompare(this.name(r)));return e&&!i.includes(e)&&i.unshift(e),'<option value="">\u2013 keiner \u2013</option>'+i.map(n=>`<option value="${St(n)}" ${n===e?"selected":""}>${St(this.name(n))} (${St(n)})</option>`).join("")}refresh(){this.el.querySelector(".floors").innerHTML=this.plan.floors.map((t,e)=>`<button data-floor="${e}" class="${e===this.fi?"active":""}">${St(t.name)}</button>`).join(""),this.el.querySelectorAll("[data-tool]").forEach(t=>t.classList.toggle("active",t.dataset.tool===this.tool)),this.el.querySelector(".hint").textContent=vv[this.tool],this.renderProps(),this.draw(),this.el.getRootNode().activeElement||this.el.focus({preventScroll:!0})}renderProps(){let t=this.el.querySelector(".props"),e=this.selected,i=(r,a)=>`<label><span>${r}</span>${a}</label>`,n=(r,a,o=.1)=>`<input type="number" step="${o}" data-k="${r}" value="${+(+a).toFixed(2)}">`;if(this.tool==="device")return t.innerHTML=`<input type="search" class="search" placeholder="Ger\xE4t suchen\u2026" value="${St(this.filter)}"><div class="list"></div>`,t.querySelector(".search").addEventListener("input",r=>{this.filter=r.target.value,this.renderList()}),this.renderList();if(this.tool==="furniture"){t.innerHTML=`<input type="search" class="search" placeholder="Suchen, z. B. Konsole\u2026" value="${St(this.furnFilter||"")}"><div class="furnlist"></div>`;let r=()=>{let a=(this.furnFilter||"").toLowerCase();t.querySelector(".furnlist").innerHTML=Object.entries(Kh).map(([o,l])=>{let c=l.filter(f=>`${_e[f][0]} ${o}`.toLowerCase().includes(a));return c.length?`<div class="list grid"><h4>${o}</h4>${c.map(f=>`<button data-furn="${f}" class="${f===this.furnPick?"active":""}"><img data-thumb="${f}" alt="">${_e[f][0]}</button>`).join("")}</div>`:""}).join("")||"<p>Nichts gefunden.</p>",this.loadThumbs()};t.querySelector(".search").addEventListener("input",a=>{this.furnFilter=a.target.value,r()}),r();return}if(!e)t.innerHTML=i("Name der Etage",`<input data-k="floorname" value="${St(this.floor.name)}">`)+(this.plan.floors.length>1?'<p class="hint">Reihenfolge oben = von unten nach oben.</p><div class="row"><button data-a="floordown">Etage tiefer</button><button data-a="floorup">Etage h\xF6her</button></div>':"")+(this.fi>0&&!this.floor.rooms.length?'<button data-a="copyfloor">W\xE4nde der Etage darunter \xFCbernehmen</button>':"")+fu("Au\xDFenw\xE4nde","facade",this.floor.facade,vp,"#dcd3c4")+(this.floor.bg?i("Breite der Vorlage (m)",n("bgw",this.floor.bg.w))+'<button data-a="delbg">Vorlage entfernen</button>':"")+(this.plan.floors.length>1?'<button data-a="delfloor" class="danger">Etage l\xF6schen</button>':"");else if(this.sel.type==="rooms"){let r=e.points.map(c=>c[0]),a=e.points.map(c=>c[1]),o=e.points.length===4&&new Set(r).size===2&&new Set(a).size===2,l=Object.values(this.hass.areas||{});t.innerHTML=i("Name",`<input data-k="name" value="${St(e.name)}">`)+i("Boden",`<select data-k="floor">${Object.entries(op).map(([c,f])=>`<option value="${c}" ${c===(e.floor||"auto")?"selected":""}>${f}</option>`).join("")}</select>`)+fu("Bodenfarbe","floorColor",e.floorColor,_v,"#c08a55")+(ri(e)?fu("Wandfarbe","wall",e.wall,vp,"#f3eee4"):"")+'<button data-a="styleall">Boden und W\xE4nde f\xFCr alle Zimmer</button>'+i("Art",`<select data-k="kind">${Object.entries(Yf).map(([c,f])=>`<option value="${c}" ${c===Hi(e)?"selected":""}>${f}</option>`).join("")}</select>`)+(o?i("Breite (m)",n("w",Math.max(...r)-Math.min(...r)))+i("Tiefe (m)",n("d",Math.max(...a)-Math.min(...a))):"<p>Ecken direkt im Plan ziehen.</p>")+(l.length?i("HA-Bereich",`<select data-k="area"><option value="">\u2013 keiner \u2013</option>${l.map(c=>`<option value="${St(c.area_id)}" ${c.area_id===e.area?"selected":""}>${St(c.name)}</option>`).join("")}</select>`)+'<button data-a="auto">Ger\xE4te des Bereichs einf\xFCgen</button>':"")+'<button data-a="delete" class="danger">Raum l\xF6schen</button>'}else if(this.sel.type==="furniture"){let[r,,,,a]=_e[e.type],o=Jh(e.type)||["light","switch"],l=["light","switch","input_boolean","media_player","fan","climate","cover","sensor","binary_sensor","vacuum","lawn_mower","humidifier","camera","water_heater","remote","valve","button","device_tracker"].filter(f=>!o.includes(f)),c=fa({...e,z:void 0},this.floor);t.innerHTML=`<h4>${r}</h4>`+this.previewHtml()+this.lookField(e,e.type)+(a?i(e.type==="xmastree"?"Lichterkette (Steckdose oder Licht)":"Verkn\xFCpftes Ger\xE4t",`<select data-k="entity">${this.grouped(o,l,e.entity)}</select>`):"")+'<div class="row"><button data-a="rotl">\u21BA 45\xB0</button><button data-a="rotr">\u21BB 45\xB0</button></div>'+i("Drehung (Grad)",n("rot",e.rot||0,5))+i("Breite (m)",n("w",e.w))+i("Tiefe (m)",n("d",e.d))+i("H\xF6he \xFCber dem Boden (m)",`<input type="number" step="0.05" min="0" data-k="z" value="${e.z??""}" placeholder="automatisch: ${c}">`)+'<button data-a="copy">Duplizieren</button><button data-a="delete" class="danger">L\xF6schen</button>'}else if(this.sel.type==="openings"){let r=a=>["binary_sensor","sensor","input_boolean","cover"].includes(Wt(a));t.innerHTML=`<h4>${{window:"Fenster",door:"T\xFCr",garage:"Garagentor"}[e.type]}</h4>`+i("Kontaktsensor",`<select data-k="entity">${this.options(r,e.entity)}</select>`)+i(e.type==="garage"?"Torantrieb":"Rollladen",`<select data-k="cover">${this.options(a=>Wt(a)==="cover",e.cover)}</select>`)+(e.type==="door"?i("Smartlock / T\xFCrschloss",`<select data-k="lock">${this.options(a=>Wt(a)==="lock",e.lock)}</select>`):"")+i("Breite (m)",n("width",e.width))+`<label class="check"><input type="checkbox" data-k="flip" ${e.flip?"checked":""}> \xD6ffnet zur anderen Seite</label><button data-a="delete" class="danger">L\xF6schen</button>`}else t.innerHTML=`<h4>${St(this.name(e.entity))}</h4>`+(Qs(e.entity,this.hass.states[e.entity])?this.previewHtml():"")+this.lookField(e,"")+i("Entit\xE4t",`<select data-k="entity">${this.options(r=>ra.includes(Wt(r)),e.entity)}</select>`)+i("H\xF6he (m)",n("h",e.h))+(["switch","input_boolean"].includes(Wt(e.entity))?`<label class="check"><input type="checkbox" data-k="lamp" ${e.lamp?"checked":""}> Ist eine Lampe (beleuchtet den Raum)</label>`:"")+'<button data-a="delete" class="danger">Ger\xE4t entfernen</button>';this.drawPreview(),t.querySelectorAll("[data-k]").forEach(r=>r.addEventListener("change",()=>this.setProp(r.dataset.k,r.type==="checkbox"?r.checked:r.value)))}setProp(t,e){let i=this.selected,n=parseFloat(String(e).replace(",","."));if(this.snapshot(),t==="look")return this.history.pop(),this.setLook(e);if(t==="z")n>=0?i.z=n:delete i.z;else if(t==="facade")this.floor.facade=e;else if(t==="floorname")this.floor.name=e||"Etage";else if(t==="bgw")n>0&&(this.floor.bg.h*=n/this.floor.bg.w,this.floor.bg.w=n);else if(t==="rot")Number.isNaN(n)||(i.rot=(n%360+360)%360);else if((t==="w"||t==="d")&&this.sel.type==="furniture")n>.1&&(i[t]=n);else if(t==="w"||t==="d"){let r=t==="w"?0:1,a=Math.min(...i.points.map(o=>o[r]));n>=.5&&(i.points=i.points.map(o=>{let l=[...o];return l[r]>a&&(l[r]=+(a+n).toFixed(2)),l}))}else t==="width"||t==="h"?n>0&&(i[t]=n):i[t]=e;this.refresh()}renderList(){let t=this.el.querySelector(".list");if(!t)return;let e=this.filter.toLowerCase(),i=new Set(this.plan.floors.flatMap(r=>r.devices.map(a=>a.entity))),n=Object.keys(this.hass.states).filter(r=>ra.includes(Wt(r))&&!i.has(r)&&(this.name(r)+" "+r).toLowerCase().includes(e));n.sort((r,a)=>ra.indexOf(Wt(r))-ra.indexOf(Wt(a))||this.name(r).localeCompare(this.name(a))),t.innerHTML=n.slice(0,150).map(r=>`<button data-pick="${St(r)}" class="${r===this.pick?"active":""}"><b>${St(this.name(r))}</b><small>${St(r)}</small></button>`).join("")+(n.length>150?`<p>${n.length-150} weitere \u2013 bitte suchen.</p>`:"")}draw(){this.sync3d();let t=this.canvas,e=t.parentElement,i=window.devicePixelRatio||1,n=e.clientWidth,r=e.clientHeight;(t.width!==Math.round(n*i)||t.height!==Math.round(r*i))&&(t.width=Math.round(n*i),t.height=Math.round(r*i));let a=t.getContext("2d"),o=this.floor;a.setTransform(i,0,0,i,0,0),a.clearRect(0,0,n,r);let c=getComputedStyle(this.el).getPropertyValue("--primary-text-color").trim()||"#1f2933";o.bg&&(this.bgSrc!==o.bg.src&&(this.bgSrc=o.bg.src,this.bgImg=new Image,this.bgImg.onload=()=>this.draw(),this.bgImg.src=o.bg.src),this.bgImg.complete&&(a.globalAlpha=.5,a.drawImage(this.bgImg,...this.screen([0,0]),o.bg.w*this.scale,o.bg.h*this.scale),a.globalAlpha=1)),a.strokeStyle="rgba(128,128,128,.18)",a.lineWidth=1;let f=this.scale/2;for(let u=(this.off[0]%f+f)%f;u<n;u+=f)a.beginPath(),a.moveTo(u,0),a.lineTo(u,r),a.stroke();for(let u=(this.off[1]%f+f)%f;u<r;u+=f)a.beginPath(),a.moveTo(0,u),a.lineTo(n,u),a.stroke();let m=(u,g)=>{a.beginPath(),u.forEach((_,h)=>a[h?"lineTo":"moveTo"](...this.screen(_))),g&&a.closePath()};if(a.textAlign="center",a.textBaseline="middle",this.fi>0){a.strokeStyle="rgba(128,128,128,.55)",a.setLineDash([5,5]);for(let u of this.plan.floors[this.fi-1].rooms)m(u.points,!0),a.stroke();a.setLineDash([])}for(let u of[...o.rooms].sort((g,_)=>ri(g)-ri(_)||sa(_.points)-sa(g.points))){let g=this.sel?.id===u.id;m(u.points,!0),a.fillStyle=g?"rgba(3,169,244,.25)":{garden:"rgba(76,160,60,.28)",terrace:"rgba(184,138,94,.35)",carport:"rgba(100,116,139,.3)",garage:"rgba(100,116,139,.22)"}[Hi(u)]||"rgba(128,140,160,.15)",a.fill();let _=ma(u),h=a.createPattern(ec(_,u.floorColor),"repeat"),d=tc[_]*this.scale/512;h.setTransform(new DOMMatrix([d,0,0,d,this.off[0],this.off[1]])),a.globalAlpha=.45,a.fillStyle=h,a.fill(),a.globalAlpha=1,a.strokeStyle=g?"#03a9f4":c,a.lineWidth=ri(u)?Math.max(3,.14*this.scale):1.5,a.stroke(),a.fillStyle=c,a.font="600 13px sans-serif";let[y,M]=this.screen(oa(u.points));if(a.fillText(u.name,y,M-24),g)for(let b of u.points)a.beginPath(),a.arc(...this.screen(b),6,0,7),a.fillStyle="#03a9f4",a.fill()}for(let u of[...o.furniture].sort((g,_)=>(_.type==="rug")-(g.type==="rug")||da(g.type)-da(_.type))){let g=this.sel?.id===u.id,_=u.w*this.scale,h=u.d*this.scale;a.save(),a.translate(...this.screen([u.x,u.y])),a.rotate((u.rot||0)*Math.PI/180),a.fillStyle=g?"rgba(3,169,244,.45)":u.type==="xmastree"?"rgba(34,120,60,.65)":"rgba(176,132,88,.35)",a.strokeStyle=g?"#03a9f4":"#8a6a48",a.lineWidth=1.5,a.beginPath(),u.type==="xmastree"||u.type==="plant"?a.ellipse(0,0,_/2,h/2,0,0,7):a.rect(-_/2,-h/2,_,h),a.fill(),a.stroke(),a.fillStyle="#8a6a48",a.fillRect(-_/4,-h/2,_/2,3),a.restore(),a.fillStyle=c,a.font="10px sans-serif";let d=_e[u.type]?.[0]||u.type,y=Math.abs(Math.sin((u.rot||0)*Math.PI/180))>.7;(g||a.measureText(d).width<(y?h:_)+14)&&a.fillText(d,...this.screen([u.x,u.y]))}for(let u of o.openings){let g=this.nearestWall([u.x,u.y]),_=g?g.angle:0;a.save(),a.translate(...this.screen([u.x,u.y])),a.rotate(_),a.fillStyle=this.sel?.id===u.id?"#03a9f4":{window:"#7cc4ff",garage:"#6b7280"}[u.type]||"#a0785a",a.fillRect(-u.width*this.scale/2,-5,u.width*this.scale,10),a.restore()}for(let u of o.devices){let g=this.screen([u.x,u.y]);a.beginPath(),a.arc(...g,11,0,7),a.fillStyle=this.sel?.id===u.id?"#03a9f4":{light:"#f5a623",media_player:"#8b5cf6",climate:"#ef6c00"}[Wt(u.entity)]||"#64748b",a.fill(),a.fillStyle="#fff",a.font="bold 12px sans-serif",a.fillText({light:"L",media_player:"\u266A",climate:"T",switch:"S",fan:"V",cover:"R"}[Wt(u.entity)]||"\u2022",...g),a.fillStyle=c,a.font="11px sans-serif",(this.sel?.id===u.id||this.scale>55)&&a.fillText(this.name(u.entity),g[0],g[1]+20)}let p=this.draft;if(p)if(a.strokeStyle="#03a9f4",a.lineWidth=2,a.fillStyle=c,a.font="12px sans-serif",p.type==="rect")m([p.a,[p.b[0],p.a[1]],p.b,[p.a[0],p.b[1]]],!0),a.stroke(),a.fillText(`${Math.abs(p.b[0]-p.a[0]).toFixed(1)} \xD7 ${Math.abs(p.b[1]-p.a[1]).toFixed(1)} m`,...this.screen([(p.a[0]+p.b[0])/2,(p.a[1]+p.b[1])/2]));else{m(p.cursor?[...p.points,p.cursor]:p.points,!1),a.stroke();for(let u of p.points)a.beginPath(),a.arc(...this.screen(u),5,0,7),a.fill()}a.fillStyle=c,a.font="11px sans-serif",a.fillRect(12,r-14,this.scale,2),a.fillText("1 m",12+this.scale/2,r-24)}};var pu=[["title","Begr\xFC\xDFung",".greet-title"],["date","Datum und Licht-Status",".greet-sub"],["presence","Anwesenheit",".presence"],["event","Termin-Karte",".tile-event"],["safe","Fenster-Karte",".tile-safe"],["clock","Uhrzeit",".time"],["weather","Wetter",".weather"],["forecast","Wettervorhersage",null],["pills","Raum-Schilder",null],["locks","T\xFCrschloss-Symbole im Haus",null],["quick","Kacheln unten",".quick"]],mu=[["media","Musik"],["light","Licht"],["security","Sicherheit"],["cover","Rolll\xE4den"],["calendar","Termine"],["climate","Klima"]],bv=["white-balance-sunny","weather-night","logout","home-import-outline","movie-open-outline","palette-outline","power","lightbulb-group","music-note","sofa-outline","bed-outline","silverware-fork-knife","coffee-outline","party-popper","briefcase-outline","fire","snowflake","car","pine-tree","gamepad-variant-outline","book-open-variant","shower","dog","bell-outline"],bp=["light","switch","input_boolean","fan","climate","cover"],Mv={light:["brightness","color_mode","color_temp_kelvin","hs_color","rgb_color","rgbw_color","rgbww_color","xy_color","effect"],fan:["percentage","preset_mode","oscillating","direction"],climate:["temperature","target_temp_high","target_temp_low","preset_mode","fan_mode"],cover:["current_position","current_tilt_position"]},Mp=(s,t)=>bp.includes(Wt(s))&&!["unavailable","unknown"].includes(t.state)&&!["garage","gate","door"].includes(t.attributes.device_class);function Sv(s,t){let e={};for(let i of s){let n=t[i];if(!(!n||!Mp(i,n))){e[i]={state:n.state};for(let r of Mv[Wt(i)]||[])n.attributes[r]!=null&&(e[i][r]=n.attributes[r])}}return e}var gu=(s,t)=>s.name||t[s.entity]?.attributes.friendly_name||s.entity||"Kachel",Sp=(s,t,e)=>`<button class="sw ${t?"on":""}" role="switch" aria-checked="${t}" aria-label="${St(e)}" ${s}><i></i></button>`;function wp(s,t,e){let i=(n,r)=>`<div class="srow"><span>${St(r)}</span>${Sp(`data-hide="${St(n)}"`,!s.hide[n],r)}</div>`;return`<button data-sub="">${Le("arrow-left")} Einstellungen</button>
    <h4>Auf dem Dashboard</h4>${pu.map(([n,r])=>i(n,r)).join("")}
    ${t.length?`<h4>Personen</h4>${t.map(n=>i(n,e[n].attributes.friendly_name||n)).join("")}`:""}
    <h4>Leiste links</h4>${mu.map(([n,r])=>i(`nav_${n}`,r)).join("")}`}function Ep(s,t){return`<button data-sub="">${Le("arrow-left")} Einstellungen</button>
    <button data-tile="new" class="primary">${Le("plus")} Kachel hinzuf\xFCgen</button>
    ${s.map((e,i)=>{let n=gu(e,t),r=e.entity&&!t[e.entity];return`<div class="trow ${e.off?"dim":""}"><div class="srow"><span><b>${St(n)}</b><small>${r?"Nicht mehr in Home Assistant vorhanden":St(e.subtitle||"")}</small></span>${Sp(`data-tile="off" data-i="${i}"`,!e.off,n)}</div>
        <div class="row"><button data-tile="up" data-i="${i}" ${i?"":"disabled"} aria-label="Nach vorne">${Le("arrow-up")}</button><button data-tile="down" data-i="${i}" ${i<s.length-1?"":"disabled"} aria-label="Nach hinten">${Le("arrow-down")}</button><button data-tile="edit" data-i="${i}">\xC4ndern</button><button data-tile="del" data-i="${i}" class="danger">L\xF6schen</button></div></div>`}).join("")||"<p>Keine Kacheln vorhanden.</p>"}
    <button data-tile="reset">Auf Standard zur\xFCcksetzen</button>`}function Tp(s,t,e){let i=m=>t[m].attributes.friendly_name||m,n=(...m)=>Object.keys(t).filter(p=>m.includes(Wt(p))).sort((p,u)=>i(p).localeCompare(i(u))),r=s.snapshot?"snapshot":s.builtin?`builtin:${s.builtin}`:s.entity?`entity:${s.entity}`:"snapshot",a=(m,p)=>`<option value="${St(m)}" ${m===r?"selected":""}>${St(p)}</option>`,o=(m,p)=>p.length?`<optgroup label="${m}">${p.map(u=>a(`entity:${u}`,i(u))).join("")}</optgroup>`:"",l=s.entity&&!t[s.entity]?a(`entity:${s.entity}`,`${s.entity} (fehlt)`):"",c=n(...bp).filter(m=>Mp(m,t[m])),f=m=>s.snapshot?m in s.snapshot:Wt(m)==="light"&&e.includes(m);return`<button data-sub="tiles">${Le("arrow-left")} Kacheln</button>
    <label><span>Name</span><input data-f="name" maxlength="40" value="${St(s.name||(s.entity&&t[s.entity]?i(s.entity):""))}" placeholder="z. B. Gem\xFCtlich"></label>
    <label><span>Text darunter (optional)</span><input data-f="subtitle" maxlength="60" value="${St(s.subtitle||"")}" placeholder="z. B. Licht gedimmt"></label>
    <label><span>Was soll passieren?</span><select data-f="what">${a("snapshot","Eigene Szene: Ger\xE4te wie jetzt einstellen")}${l}
      <optgroup label="Eingebaut">${a("builtin:alloff","Alles aus (Licht und Musik)")}${a("builtin:allon","Alle Lichter an")}</optgroup>
      ${o("Szenen",n("scene"))}${o("Skripte",n("script"))}${o("Automationen",n("automation"))}${o("Tasten",n("button","input_button"))}${o("Ger\xE4t umschalten",n("light","switch","input_boolean","fan"))}</select></label>
    <div class="snap" ${r==="snapshot"?"":"hidden"}>
      <p>Stelle deine Ger\xE4te so ein, wie du sie haben willst, und hake an, was dazugeh\xF6rt.</p>
      ${s.snapshot?'<label class="check"><input type="checkbox" data-f="retake"> Zustand neu aufnehmen (sonst bleibt der gespeicherte)</label>':""}
      <div class="checks">${c.map(m=>`<label class="check"><input type="checkbox" data-snap="${St(m)}" ${f(m)?"checked":""}> ${St(i(m))} <small>${St({on:"an",off:"aus",open:"offen",closed:"zu",heat:"heizen"}[t[m].state]||t[m].state)}</small></label>`).join("")||"<small>Keine passenden Ger\xE4te gefunden.</small>"}</div></div>
    <span class="flabel">Symbol</span><div class="icons">${bv.map(m=>`<button data-icon="${m}" class="${s.icon===m?"active":""}" aria-label="${m}">${Le(m)}</button>`).join("")}</div>
    <label><span>Anderes Symbol (mdi-Name, optional)</span><input data-f="icon" value="${St(s.icon||"")}" placeholder="z. B. mdi:heart"></label>
    <p class="ferr" hidden></p><button data-tile="save" class="primary">Speichern</button>`}function Ap(s,t,e){let i=a=>s.querySelector(`[data-f="${a}"]`),n={id:t.id||Bi(),name:i("name").value.trim(),subtitle:i("subtitle").value.trim(),icon:i("icon").value.trim()};t.off&&(n.off=!0);let r=i("what").value;if(!n.name)throw new Error("Bitte einen Namen eingeben.");if(r==="snapshot"){let a=[...s.querySelectorAll("[data-snap]:checked")].map(l=>l.dataset.snap),o=Sv(a,e);n.snapshot={};for(let l of a)n.snapshot[l]=!i("retake")?.checked&&t.snapshot?.[l]||o[l];for(let[l,c]of Object.entries(t.snapshot||{}))s.querySelector(`[data-snap="${CSS.escape(l)}"]`)||(n.snapshot[l]=c);for(let l of Object.keys(n.snapshot))n.snapshot[l]||delete n.snapshot[l];if(!Object.keys(n.snapshot).length)throw new Error("Bitte mindestens ein Ger\xE4t anhaken.")}else{let a=r.indexOf(":");n[r.slice(0,a)]=r.slice(a+1)}return n}var Rp=`:host{display:block;height:100%}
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
`;var Cp=["light","switch","fan","input_boolean","humidifier","siren"],xu=class extends HTMLElement{static getStubConfig(){return{}}setConfig(t){this.config=t||{},this.key=this.config.storage_key||"grundriss_3d"}getCardSize(){return 10}getGridOptions(){return{columns:"full",rows:10,min_rows:6}}set hass(t){let e=this._hass;if(this._hass=t,this.root||this.init(),this.dash.update(t),this.wrap.classList.toggle("dark",!!t.themes?.darkMode),this.target?.nav&&!this.sliding&&this.renderPanel(),this.editor){this.editor.hass=t;return}if(!this.plan)return;let i=!!t.themes?.darkMode;(!e||i!==this.dark||this.ids.some(n=>e.states[n]!==t.states[n]))&&this.update()}connectedCallback(){this.clock=setInterval(()=>{!this.editor&&this._hass&&!this._hass.states["sun.sun"]&&this.update()},6e5),this.view?.start(),this.dash&&!this.dash.running&&this.dash.start(),this._hass&&this.root&&this.subscribe()}disconnectedCallback(){clearInterval(this.clock),this.view?.stop(),this.dash?.stop(),this.unsubscribe()}init(){this.root=this.attachShadow({mode:"open"});let t=[["home","home-variant-outline","\xDCbersicht"],["media","music-note","Musik"],["light","lightbulb-outline","Licht"],["security","shield-check-outline","Sicherheit"],["cover","window-shutter","Rolll\xE4den"],["calendar","calendar-blank-outline","Termine"],["climate","thermometer","Klima"],["settings","cog-outline","Einstellungen"]];this.root.innerHTML=`<style>${Rp}</style>
      <ha-card><div class="wrap">
        <nav class="rail">${t.map(([i,n,r])=>`<button data-nav="${i}" title="${r}" aria-label="${r}">${Le(n)}</button>`).join("")}</nav>
        <div class="content">
          <header class="greeting"><h1 class="greet-title"></h1><div class="greet-sub"></div><div class="presence"></div></header>
          <div class="tiles"><button class="tile tile-event" data-nav="calendar" hidden></button><button class="tile tile-safe" data-nav="security"></button></div>
          <aside class="clockbox"><div class="time"></div><div class="weather"></div></aside>
          <div class="roombar" hidden><button data-a="back">${Le("arrow-left")} \xDCbersicht</button><h2></h2><span class="actions"></span></div>
          <div class="stage"><div class="view"></div><div class="floors"></div><div class="empty" hidden></div></div>
          <div class="roomlist" hidden></div>
          <div class="quick"></div>
          <div class="panel" hidden></div><div class="toast" hidden></div>
        </div>
      </div></ha-card>`,this.wrap=this.root.querySelector(".wrap"),this.config.height&&(this.wrap.style.height=typeof this.config.height=="number"?`${this.config.height}px`:this.config.height),this.panel=this.root.querySelector(".panel"),this.dash=new Yl(this.root.querySelector(".content"),this.config,()=>{this.target?.nav==="calendar"&&this.renderPanel()}),this.dash.start(),this.floorIndex=0;try{this.view=new tr(this.root.querySelector(".view"),{entity:(i,n)=>this.tapEntity(i,n),refresh:()=>{this.editor||this.update()},room:i=>i?this.openRoom(i):this.openPanel(null)}),this.view.rays=!!this.config.rays,window.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(this.view.fx.animated=!1);try{Object.assign(this.view.fx,JSON.parse(localStorage.getItem("grundriss-3d-fx"))||{})}catch{}this.view.start()}catch{this.root.querySelector(".view").textContent="Dieser Browser unterst\xFCtzt kein WebGL \u2013 die 3D-Ansicht kann nicht angezeigt werden."}this.root.addEventListener("click",i=>this.click(i)),this.list=this.root.querySelector(".roomlist"),this.panel.addEventListener("input",i=>{i.target.dataset.unlock&&i.target.parentElement.style.setProperty("--p",i.target.value/100)}),this.panel.addEventListener("keydown",i=>{i.target.matches("input,select")&&i.stopPropagation()});let e=()=>setTimeout(()=>{this.sliding&&(this.sliding=!1,this.renderPanel(),this.renderRoom())},300);for(let i of[this.panel,this.list])i.addEventListener("change",n=>this.change(n)),i.addEventListener("pointerdown",n=>{n.target.type==="range"&&(this.sliding=!0)}),i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e);this.load()}async read(t){let e=null,i=0;for(let n of["frontend/get_system_data","frontend/get_user_data"]){try{e=(await this._hass.callWS({type:n,key:t}))?.value}catch{i++}if(e)break}return{value:e,failed:!e&&i===2}}async load(){let[t,e]=await Promise.all([this.read(this.key),this.read(`${this.key}_ui`)]);this.loadFailed=t.failed,this.uiFailed=e.failed,this.loadFailed&&this.toast("Der gespeicherte Grundriss konnte nicht geladen werden. Bitte Seite neu laden."),this.plan=t.value?.floors?Ks(t.value):Vl(),this.setUi(e.value),this.update(!0),this.subscribe()}async subscribe(){if(this.unsubs||!this.plan)return;let t=(e,i)=>this._hass.connection.subscribeMessage(n=>i(n.value),{type:"frontend/subscribe_system_data",key:e});this.unsubs=[t(this.key,e=>{e?.floors&&!this.editor&&JSON.stringify(e)!==JSON.stringify(this.plan)&&(this.plan=Ks(e),this.update(!0))}),t(`${this.key}_ui`,e=>{e&&!this.uiSaving&&JSON.stringify(e)!==JSON.stringify(this.ui)&&(this.setUi(e),this.update(),this.renderPanel(this.target?.sub!=="form"))})],this.unsubs.forEach(e=>Promise.resolve(e).catch(()=>{}))}unsubscribe(){let t=this.unsubs;this.unsubs=null,t?.forEach(e=>Promise.resolve(e).then(i=>i()).catch(()=>{}))}async save(t,e=this.key){let i={key:e,value:t};try{return await this._hass.callWS({type:"frontend/set_system_data",...i}),"Gespeichert"}catch(n){if(n?.code!=="unknown_command")throw n;return await this._hass.callWS({type:"frontend/set_user_data",...i}),"Gespeichert \u2013 nur f\xFCr deinen Benutzer (\xE4ltere HA-Version)"}}setUi(t){this.ui={hide:t?.hide||{},actions:Array.isArray(t?.actions)?t.actions:null},this.dash.ui=this.ui;for(let[e,,i]of pu)this.wrap.classList.toggle(`no-${e}`,!!this.ui.hide[e]),i&&this.root.querySelector(i).classList.toggle("gone",!!this.ui.hide[e]);for(let[e]of mu)this.root.querySelector(`.rail [data-nav="${e}"]`).classList.toggle("gone",!!this.ui.hide[`nav_${e}`])}async changeUi(t){let e=this.ui,i=structuredClone(this.ui);t(i),this.setUi(i);let n=this.ui;this.dash.update(this._hass),this.uiSaving=(this.uiSaving||0)+1;try{await this.save(i,`${this.key}_ui`)}catch(r){this.ui===n&&(this.setUi(e),this.dash.update(this._hass),this.renderPanel(!0)),this.toast(`Nicht gespeichert: ${r.message||r}`)}finally{this.uiSaving--}}get canCustomize(){return this._hass.user?.is_admin!==!1&&!this.uiFailed}tileClick(t,e){let i=()=>structuredClone(this.dash.actionList());if(t==="new"||t==="edit")return this.openPanel({nav:"settings",sub:"form",index:t==="new"?-1:e});if(t==="save"){let n=i(),{index:r}=this.target,a=n[r]||{},o;try{o=Ap(this.panel,a,this._hass.states)}catch(l){let c=this.panel.querySelector(".ferr");c.textContent=l.message,c.hidden=!1;return}return n[r]?n[r]=o:n.push(o),this.changeUi(l=>l.actions=n),this.openPanel({nav:"settings",sub:"tiles"})}if(t==="reset"){if(!confirm("Alle eigenen Kacheln verwerfen und den Standard wiederherstellen?"))return;this.changeUi(n=>n.actions=null)}else{let n=i();if(t==="del"){if(!confirm(`Kachel "${gu(n[e],this._hass.states)}" l\xF6schen?`))return;n.splice(e,1)}else if(t==="off")n[e].off?delete n[e].off:n[e].off=!0;else{let r=e+(t==="up"?-1:1);if(!n[r])return;[n[e],n[r]]=[n[r],n[e]]}this.changeUi(r=>r.actions=n)}this.renderPanel(!0)}allIds(){let t=this.currentRoom()?.room;return[...this.areaEntities(t),...this.plan.floors.flatMap(e=>[...e.devices.map(i=>i.entity),...e.openings.flatMap(i=>[i.entity,i.cover,i.lock]),...e.furniture.map(i=>i.entity)])].filter(Boolean)}update(t=!1){if(!this.plan)return;this.ids=[...new Set([...this.allIds(),"sun.sun"])],this.dark=!!this._hass.themes?.darkMode,this.floorIndex>=this.plan.floors.length&&(this.floorIndex=0);let e=this.plan.floors;this.root.querySelector(".floors").innerHTML=e.length>1?e.map((o,l)=>`<button data-floor="${l}" class="${l===this.floorIndex?"active":""}">${St(o.name)}</button>`).join("")+`<button data-floor="-1" class="${this.floorIndex<0?"active":""}">Alle</button>`:"";let i=this._hass.states;this.lightsOn=this.ids.filter(o=>Wt(o)==="light"&&i[o]?.state==="on"),this.openList=[...new Set(e.flatMap(o=>o.openings.filter(l=>zi(i[l.entity])).map(l=>l.entity)))];let n=e.flatMap(o=>o.rooms.filter(l=>Hi(l)==="room").map(l=>ql(o,i).some(c=>c.strength>.5&&!c.noRays&&Fe(o,[c.x,c.y])===l)));this.dash.update(this._hass,{rooms:n.length,lit:n.filter(Boolean).length,open:this.openList.length});let r=this.root.querySelector(".empty");r.hidden=e.some(o=>o.rooms.length),r.innerHTML=this._hass.user?.is_admin===!1?"<p>Noch kein Grundriss angelegt. Ein Administrator kann ihn erstellen.</p>":'<p><b>Noch kein Grundriss.</b><br>Zeichne deine R\xE4ume und setze deine Ger\xE4te hinein.</p><button data-a="edit" class="primary">Grundriss zeichnen</button>';let a=this.currentRoom();this.roomView&&!a&&(this.roomView=null),this.wrap.classList.toggle("inroom",!!a),this.root.querySelector(".roombar").hidden=this.list.hidden=!a,this.view&&(this.view.detail=!!a),a?this.view?.build({floors:[this.roomFloor(a)]},0,this._hass,this.dark):this.view?.build(this.plan,this.floorIndex,this._hass,this.dark),t&&this.view?.frame(),this.sliding||(this.renderPanel(),this.renderRoom())}currentRoom(){let t=this.plan?.floors.find(i=>i.id===this.roomView?.floor),e=t?.rooms.find(i=>i.id===this.roomView?.id);return e?{floor:t,room:e}:null}roomFloor({floor:t,room:e}){let i=a=>Fe(t,[a.x,a.y])===e,n=e.points,r=a=>n.some((o,l)=>en([a.x,a.y],o,n[(l+1)%n.length]).dist<.15);return{...t,rooms:[e],devices:t.devices.filter(i),furniture:t.furniture.filter(i),openings:t.openings.filter(r)}}areaEntities(t){if(!t?.area)return[];let{entities:e={},devices:i={},states:n}=this._hass;return Object.values(e).filter(r=>(r.area_id||i[r.device_id]?.area_id)===t.area&&!r.hidden&&!r.entity_category&&n[r.entity_id]).map(r=>r.entity_id)}openRoom(t){this.roomView=t,this.target=null,this.update(!0),this.list.scrollTop=0}closeRoom(){this.roomView=null,this.target=null,this.update(!0)}renderRoom(){let t=this.currentRoom();if(!t)return;let{room:e}=t,i=this.roomFloor(t),n=this._hass.states,r=[...new Set([...i.devices.map(f=>f.entity),...i.furniture.map(f=>f.entity),...i.openings.flatMap(f=>[f.entity,f.cover,f.lock]),...this.areaEntities(e)])].filter(Boolean),a=r.filter(f=>Wt(f)==="light"&&n[f]?.state==="on");this.root.querySelector(".roombar h2").textContent=e.name,this.root.querySelector(".roombar .actions").innerHTML=a.length?`<button data-alloff="${a.map(St).join(",")}">Licht im Raum aus</button>`:"";let o=[["Licht",["light"]],["Schalter und Ger\xE4te",["switch","input_boolean","fan","humidifier","vacuum","lawn_mower","siren","valve"]],["T\xFCrschloss",["lock"]],["Klima",["climate"]],["Medien",["media_player"]],["Rolll\xE4den",["cover"]],["Sensoren",["binary_sensor","sensor","camera"]]],l=o.flatMap(f=>f[1]);o.push(["Weitere",[...new Set(r.map(Wt))].filter(f=>!l.includes(f))]);let c=this.list.scrollTop;this.list.innerHTML=o.map(([f,m])=>{let p=r.filter(u=>m.includes(Wt(u)));return p.length?`<section><h3>${f}</h3>${p.map(u=>this.controls(u)).join("")}</section>`:""}).join("")||"<p>Noch keine Entit\xE4ten in diesem Raum. Setze im Editor Ger\xE4te hinein oder weise dem Raum einen Home-Assistant-Bereich zu.</p>",this.list.scrollTop=c}toast(t){let e=this.root.querySelector(".toast");e.textContent=t,e.hidden=!1,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>e.hidden=!0,4e3)}runAction(t){if(!t)return;if(t.snapshot)return this._hass.callService("scene","apply",{entities:t.snapshot}).then(()=>this.toast(`${t.name} ausgef\xFChrt`),n=>this.toast(`Fehler: ${n.message||n}`));if(t.entity){let n=Wt(t.entity);return["scene","script"].includes(n)?this.call(n,"turn_on",t.entity):n==="automation"?this.call(n,"trigger",t.entity):["button","input_button"].includes(n)?this.call(n,"press",t.entity):this.toggle(t.entity),this.toast(`${t.name||this._hass.states[t.entity]?.attributes.friendly_name||t.entity} ausgef\xFChrt`)}let e=this.ids.filter(n=>Wt(n)==="light"),i=this.ids.filter(n=>Wt(n)==="media_player");confirm(`${t.name}?`)&&(e.length&&this.call("light",t.builtin==="allon"?"turn_on":"turn_off",e),t.builtin==="alloff"&&i.length&&this.call("media_player","turn_off",i))}navContent(t){let e=this._hass.states,i=(...l)=>Object.keys(e).filter(c=>l.includes(Wt(c)));if(t==="calendar")return["Termine",this.dash.events.slice(0,20).map(c=>`<div class="device"><b>${St(c.title)}</b><small>${Xh(c.start)}${c.allDay?"":` ${la(c.start)}`}</small></div>`).join("")||"<p>Keine Termine in den n\xE4chsten 7 Tagen.</p>"];if(t==="settings"){let l=this.canCustomize&&this.target.sub,c=(_,h)=>[_,`<div class="settings">${h}</div>`];if(l==="show")return c("Anzeige anpassen",wp(this.ui,this.config.persons?.filter(_=>e[_])||i("person"),e));if(l==="tiles")return c("Kacheln unten",Ep(this.dash.actionList(),e));if(l==="form")return c(this.target.index<0?"Neue Kachel":"Kachel \xE4ndern",Tp(this.dash.actionList()[this.target.index]||{},e,this.ids));let f={auto:"Automatisch",day:"Tag",night:"Nacht"}[this.view?.mode||"auto"],m=this._hass.user?.is_admin!==!1&&!this.loadFailed,p=this.view?.fx||{},u=(_,h,d="")=>`<button data-fx="${_}" class="fx ${d} ${p[_]?"on":""}" aria-pressed="${!!p[_]}">${h}</button>`,g=`<h4>Effekte im Grundriss</h4>${u("on",p.on?"Effekte: an":"Effekte: aus")}<div class="row">${u("wind","Wind","wind")}${u("music","Musik","music")}${u("heat","Heizung","heat")}</div>${u("animated",p.animated?"Darstellung: animiert":"Darstellung: statisch")}<h4>Ansicht</h4>`;return["Einstellungen",`<div class="settings">${this.canCustomize?'<h4>Dashboard</h4><button data-sub="tiles" class="primary">Kacheln unten bearbeiten</button><button data-sub="show" class="primary">Anzeige anpassen</button>':""}${g}${m?'<button data-a="edit" class="primary">Grundriss bearbeiten</button>':""}<button data-a="mode">Tag/Nacht: ${f}</button><button data-a="walls">W\xE4nde hoch/flach</button><button data-a="top">Ansicht von oben</button><button data-a="reset">Ansicht schr\xE4g</button><p>3D-Grundriss Version 1.0.0</p></div>`]}let n=[...new Set([...i("lock","alarm_control_panel"),...this.plan.floors.flatMap(l=>l.openings.map(c=>c.entity))])].filter(Boolean),[r,a]={media:["Musik und Medien",i("media_player")],light:["Licht",i("light")],security:["Sicherheit",n],cover:["Rolll\xE4den",i("cover")],climate:["Klima",i("climate")]}[t],o=t==="light"?a.filter(l=>e[l].state==="on"):[];return[r,(o.length?`<button data-alloff="${o.map(St).join(",")}">Alle ausschalten</button>`:"")+(a.map(l=>this.controls(l)).join("")||"<p>Nichts vorhanden.</p>")]}async call(t,e,i,n={}){try{await this._hass.callService(t,e,{entity_id:i,...n})}catch(r){this.toast(`Fehler: ${r.message||e}`)}}toggle(t){this._hass.states[t]&&this.call("homeassistant","toggle",t)}tapEntity(t,e){t&&(!e&&Cp.includes(Wt(t))?this.toggle(t):this.openPanel({entity:t}))}openPanel(t){this.target=t,this.renderPanel(!0),this.panel.scrollTop=0}controls(t){let e=this._hass.states[t];if(!e)return`<div class="device"><b>${St(t)}</b><small>nicht gefunden</small></div>`;let i=e.attributes,n=Wt(t),r=St(t),a=(m,p,u="",g)=>`<button data-svc="${m}" data-id="${r}" ${g!=null?`data-value="${St(g)}"`:""} class="${u}">${p}</button>`,o=(m,p,u,g,_,h,d="")=>`<label class="slider ${d}"><span>${m}</span><input type="range" min="${g}" max="${_}" value="${h??g}" data-svc="${p}" data-param="${u}" data-id="${r}" aria-label="${m}"></label>`,l=On.includes(e.state),c="",f={on:"An",off:"Aus",open:"Offen",closed:"Geschlossen",playing:"Spielt",paused:"Pause",idle:"Bereit",locked:"Verriegelt",unlocked:"Entriegelt",unavailable:"Nicht erreichbar",heat:"Heizen",cool:"K\xFChlen",auto:"Automatik",dry:"Entfeuchten",fan_only:"L\xFCften",cleaning:"Saugt",mowing:"M\xE4ht",docked:"An der Station",returning:"F\xE4hrt zur\xFCck",error:"St\xF6rung",standby:"Standby",home:"Zuhause",not_home:"Unterwegs"}[e.state]||e.state;if(Cp.includes(n)&&(c+=a("homeassistant.toggle",l?"Ausschalten":"Einschalten",l?"active":"")),n==="light"&&l){let m=i.supported_color_modes||[];if(m.some(p=>p!=="onoff")&&(c+=o("Helligkeit","light.turn_on","brightness_pct",1,100,Math.round((i.brightness??255)/2.55))),m.includes("color_temp")&&(c+=o("Farbtemperatur","light.turn_on","color_temp_kelvin",i.min_color_temp_kelvin||2200,i.max_color_temp_kelvin||6500,i.color_temp_kelvin,"kelvin")),m.some(p=>["hs","rgb","rgbw","rgbww","xy"].includes(p))){let p="#"+(i.rgb_color||[255,200,110]).map(u=>u.toString(16).padStart(2,"0")).join("");c+=`<label class="slider"><span>Farbe</span><input type="color" value="${p}" data-svc="light.turn_on" data-param="rgb_color" data-id="${r}"></label>`}}if(n==="fan"&&l&&i.percentage!=null&&(c+=o("Stufe","fan.set_percentage","percentage",0,100,i.percentage)),n==="climate"){f+=i.current_temperature!=null?` \xB7 ist ${i.current_temperature} \xB0C`:"";let m=i.target_temp_step||.5;i.temperature!=null&&(c+=`<div class="row temp">${a("climate.set_temperature","\u2212","",Math.max(i.min_temp??7,i.temperature-m))}<b>${St(i.temperature)} \xB0C</b>${a("climate.set_temperature","+","",Math.min(i.max_temp??30,i.temperature+m))}</div>`),c+=`<div class="row">${(i.hvac_modes||[]).map(p=>a("climate.set_hvac_mode",St({off:"Aus",heat:"Heizen",cool:"K\xFChlen",auto:"Auto",heat_cool:"Heizen/K\xFChlen",dry:"Trocknen",fan_only:"L\xFCften"}[p]||p),p===e.state?"active":"",p)).join("")}</div>`}if(n==="media_player"&&(i.media_title&&(f+=` \xB7 ${i.media_artist?i.media_artist+" \u2013 ":""}${i.media_title}`),c+=`<div class="row">${a("media_player.media_previous_track","\u23EE")}${a("media_player.media_play_pause",e.state==="playing"?"\u23F8":"\u25B6","active")}${a("media_player.media_next_track","\u23ED")}${a("media_player.toggle","\u23FB")}</div>`,i.volume_level!=null&&(c+=o("Lautst\xE4rke","media_player.volume_set","volume_level",0,100,Math.round(i.volume_level*100))),i.source_list?.length&&(c+=`<label class="slider"><span>Quelle</span><select data-svc="media_player.select_source" data-param="source" data-id="${r}">${i.source_list.map(m=>`<option ${m===i.source?"selected":""}>${St(m)}</option>`).join("")}</select></label>`)),n==="cover"&&(c+=`<div class="row">${a("cover.open_cover","\u25B2 Auf")}${a("cover.stop_cover","\u25A0 Stopp")}${a("cover.close_cover","\u25BC Zu")}</div>`,i.current_position!=null&&(c+=o("Position","cover.set_cover_position","position",0,100,i.current_position))),n==="lock"){let m=ha(t,this._hass,this.plan);f=m.label+(m.open?" \xB7 T\xFCr offen":""),c+=`<button class="lockmini ${ca(e)}" data-lock="${r}"><i></i><span>${e.state==="locked"?"Schloss \xF6ffnen":"Schloss anzeigen"}</span></button>`}return n==="vacuum"&&(c+=`<div class="row">${a("vacuum.start","Start")}${a("vacuum.pause","Pause")}${a("vacuum.return_to_base","Zur Station")}</div>`),n==="lawn_mower"&&(c+=`<div class="row">${a("lawn_mower.start_mowing","M\xE4hen")}${a("lawn_mower.pause","Pause")}${a("lawn_mower.dock","Zur Station")}</div>`),n==="button"&&(c+=a("button.press","Ausl\xF6sen","active")),(n==="scene"||n==="script")&&(c+=a(`${n}.turn_on`,"Ausf\xFChren","active")),n==="valve"&&(c+=`<div class="row">${a("valve.open_valve","\xD6ffnen")}${a("valve.close_valve","Schlie\xDFen")}</div>`),n==="sensor"&&(f=`${e.state} ${i.unit_of_measurement||""}`),n==="binary_sensor"&&(f=["window","door","opening","garage_door"].includes(i.device_class)?l?"Offen":"Geschlossen":f),`<div class="device"><div class="head"><div><b>${St(i.friendly_name||t)}</b><small>${St(f)}</small></div><button class="more" data-more="${r}" title="Alle Details">\u22EF</button></div>${c}</div>`}renderPanel(t=!1){let e=this.target;if(e?.nav==="settings"&&!t||(this.panel.hidden=!e,e||this.root.querySelectorAll(".rail [data-nav]").forEach(l=>l.classList.toggle("active",l.dataset.nav==="home")),!e||!this.plan))return;let i=Wt(e.entity)==="lock"&&this._hass.states[e.entity],n=i&&this.panel.querySelector(".lockhero");if(!t&&n&&n.dataset.lockid===e.entity)return ep(n,e.entity,this._hass,this.plan);let[r,a]=e.nav?this.navContent(e.nav):i?[i.attributes.friendly_name||"T\xFCrschloss",tp(e.entity,this._hass,this.plan)]:["Ger\xE4t",this.controls(e.entity)];this.root.querySelectorAll(".rail [data-nav]").forEach(l=>l.classList.toggle("active",l.dataset.nav===(e.nav||"home")));let o=this.panel.scrollTop;this.panel.innerHTML=`<div class="head title"><h3>${St(r)}</h3><button data-a="close" aria-label="Schlie\xDFen">\u2715</button></div>${a}`,this.panel.scrollTop=o}click(t){let e=t.target.closest("button");if(!e||t.target.closest(".editor")||t.target.closest(".overlay"))return;let{lock:i,lockact:n,sub:r,hide:a,tile:o,icon:l,i:c,a:f,floor:m,nav:p,act:u,fx:g,svc:_,id:h,value:d,more:y,alloff:M}=e.dataset;if(i)this.openPanel({entity:i});else if(n)this.lockAction(h,n);else if(r!=null)this.openPanel({nav:"settings",sub:r});else if(a)this.changeUi(b=>{b.hide[a]?delete b.hide[a]:b.hide[a]=!0}),this.renderPanel(!0);else if(o)this.tileClick(o,+c);else if(l)this.panel.querySelector('[data-f="icon"]').value=l,this.panel.querySelectorAll("[data-icon]").forEach(b=>b.classList.toggle("active",b===e));else if(f==="back")this.closeRoom();else if(p==="home")this.openPanel(null),this.roomView?this.closeRoom():this.view?.frame(!1);else if(p)this.openPanel({nav:p});else if(g&&this.view){this.view.fx[g]=!this.view.fx[g];try{localStorage.setItem("grundriss-3d-fx",JSON.stringify(this.view.fx))}catch{}this.update(),this.renderPanel(!0)}else if(u!=null)this.runAction(this.dash.actions[+u]);else if(m!=null)this.floorIndex=+m,this.target=null,this.update(!0);else if(y)this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:y}}));else if(M)this.call("light","turn_off",M.split(","));else if(_){let[b,E]=_.split("."),v=d==null?{}:E==="set_temperature"?{temperature:+d}:{hvac_mode:d};this.call(b,E,h,v)}else if(f==="close")this.openPanel(null);else if(f==="mode"&&this.view){let b={auto:"day",day:"night",night:"auto"}[this.view.mode];this.view.mode=b,this.update(),this.renderPanel(!0)}else f==="reset"?this.view?.frame(!1):f==="top"?this.view?.frame(!0):f==="walls"&&this.view?(this.view.wallHeight=this.view.wallHeight>2?1.4:2.5,this.update()):f==="edit"&&this.edit()}async lockAction(t,e){let i=this.panel.querySelector(".lockhero");if(e==="lock"&&ha(t,this._hass,this.plan).open&&!confirm("Die T\xFCr steht offen. Trotzdem verriegeln?"))return;let n=i?.querySelector(".lcode"),r=n?.value;if(n&&!r)return n.focus(),this.toast("Bitte zuerst den Code eingeben.");i?.classList.add("busy"),await this.call("lock",e,t,r?{code:r}:{}),n&&(n.value=""),i?.classList.remove("busy")}change(t){if(t.target.dataset.unlock){let l=+t.target.value>=95;t.target.value=0,t.target.parentElement.style.setProperty("--p",0),l&&this.lockAction(t.target.dataset.unlock,t.target.dataset.open?"open":"unlock");return}if(t.target.dataset.f==="what"){this.panel.querySelector(".snap").hidden=t.target.value!=="snapshot";return}let{svc:e,param:i,id:n}=t.target.dataset;if(!e)return;let[r,a]=e.split("."),o=t.target.value;i==="rgb_color"?o=[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)):i==="volume_level"?o=o/100:i!=="source"&&(o=+o),this.call(r,a,n,{[i]:o})}edit(){if(this.editor||!this.plan)return;this.roomView=null,this.openPanel(null),this.view?.stop();let t=()=>{this.editor.destroy(),this.editor=null,this.view?.start(),this.update(!0)};this.editor=new ac(this.wrap,{plan:this.plan,floor:this.floorIndex,hass:this._hass,onCancel:t,onSave:async(e,i)=>{try{let n=await this.save(e);this.plan=e,this.floorIndex=i,t(),this.toast(n)}catch(n){alert(`Speichern fehlgeschlagen: ${n.message||n}
Dein Entwurf bleibt offen \u2013 mit "Export" kannst du ihn sichern.`)}}})}};customElements.get("grundriss-3d-card")||customElements.define("grundriss-3d-card",xu);window.customCards=window.customCards||[];window.customCards.push({type:"grundriss-3d-card",name:"3D-Grundriss",description:"Wohnung als 3D-Modell mit Steuerung aller Ger\xE4te"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
