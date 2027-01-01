(()=>{var ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wu=0,Zc=1,Xu=2;var Ps=1,Yu=2,br=3,hs=0,fn=1,Ai=2,Si=0,Mr=1,Is=2,Kc=3,Jc=4,nl=5;var Ls=100,qu=101,Zu=102,Ku=103,Ju=104,Qu=200,il=201,ju=202,$u=203,Qc=204,So=205,td=206,ed=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,ld=214,Sa=0,sr=1,wa=2,rr=3,Ea=4,Ta=5,Ra=6,Ca=7,sl=0,cd=1,hd=2,wi=0,jc=1,$c=2,th=3,wo=4,eh=5,nh=6,ih=7;var sh=300,zi=301,us=302,Eo=303,To=304,or=1e3,xi=1001,Pa=1002,Ue=1003,rl=1004;var rh=1005;var Tn=1006,ud=1007;var ki=1008;var Un=1009,oh=1010,ah=1011,Ar=1012,ol=1013,qn=1014,Cn=1015,Zn=1016,al=1017,ll=1018,Ds=1020,lh=35902,ch=35899,hh=1021,uh=1022,di=1023,_i=1026,Ei=1027,cl=1028,hl=1029,ds=1030,ul=1031;var dl=1033,Ro=33776,Co=33777,Po=33778,Io=33779,fl=35840,pl=35841,ml=35842,gl=35843,xl=36196,_l=37492,yl=37496,vl=37488,bl=37489,Lo=37490,Ml=37491,Al=37808,Sl=37809,wl=37810,El=37811,Tl=37812,Rl=37813,Cl=37814,Pl=37815,Il=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,zl=36495,kl=36283,Hl=36284,Do=36285,Vl=36286;var jr=2300,Ia=2301,Ma=2302,zc=2303,kc=2400,Hc=2401,Vc=2402;var dd=3200;var No=0,fd=1,Hi="",je="srgb",ws="srgb-linear",$r="linear",Le="srgb";var Aa=7680,dh=7681;var fh=514;var pd=519,md=512,gd=513,xd=514,ph=515,_d=516,yd=517,mh=518,gh=519,xh=35044;var _h="300 es",Jn=2e3,ar=2001;function Nf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Uf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Uf.Float16Array=Float16Array);function Ff(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=to("canvas");return i.style.display="block",i}var au={},lr=null;function eo(...i){let t="THREE."+i.shift();lr?lr("log",t,...i):console.log(t,...i)}function bd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=bd(i);let t="THREE."+i.shift();if(lr)lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=bd(i);let t="THREE."+i.shift();if(lr)lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in au||(au[t]=!0,Jt(...i))}function Md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ad={[Sa]:Sa,[wa]:Ra,[Ea]:Ea,[rr]:Ta,[sr]:sr,[Ra]:wa,[Ca]:Ca,[Ta]:rr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,Zr=Math.PI/180,cr=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function yh(i,t){return(i%t+t)%t}function Of(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Bf(i,t,e){return i!==t?(e-i)/(t-i):0}function Kr(i,t,e){return(1-e)*i+e*t}function zf(i,t,e,n){return Kr(i,t,1-Math.exp(-e*n))}function kf(i,t=1){return t-Math.abs(yh(i,t*2)-t)}function Hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wf(i,t){return i+Math.random()*(t-i)}function Xf(i){return i*(.5-Math.random())}function Yf(i){i!==void 0&&(lu=i);let t=lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qf(i){return i*Zr}function Zf(i){return i*cr}function Kf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ps={DEG2RAD:Zr,RAD2DEG:cr,generateUUID:fs,clamp:ie,euclideanModulo:yh,mapLinear:Of,inverseLerp:Bf,lerp:Kr,damp:zf,pingpong:kf,smoothstep:Hf,smootherstep:Vf,randInt:Gf,randFloat:Wf,randFloatSpread:Xf,seededRandom:Yf,degToRad:qf,radToDeg:Zf,isPowerOfTwo:Kf,ceilPowerOfTwo:Jf,floorPowerOfTwo:Uo,setQuaternionFromProperEuler:Qf,normalize:bh,denormalize:vh},Th=class Th{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Th.prototype.isVector2=!0;var _t=Th,Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==p){let x=l*u+c*f+h*p+d*v;x<0&&(u=-u,f=-f,p=-p,v=-v,x=-x);let m=1-a;if(x<.9995){let M=Math.acos(x),C=Math.sin(M);m=Math.sin(m*M)/C,a=Math.sin(a*M)/C,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+v*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+v*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rh=class Rh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rh.prototype.isVector3=!0;var D=Rh,fc=new D,cu=new Gn,Ch=class Ch{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],x=s[3],m=s[6],M=s[1],C=s[4],A=s[7],E=s[2],S=s[5],g=s[8];return r[0]=o*v+a*M+l*E,r[3]=o*x+a*C+l*S,r[6]=o*m+a*A+l*g,r[1]=c*v+h*M+d*E,r[4]=c*x+h*C+d*S,r[7]=c*m+h*A+d*g,r[2]=u*v+f*M+p*E,r[5]=u*x+f*C+p*S,r[8]=u*m+f*A+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ch.prototype.isMatrix3=!0;var ee=Ch,pc=new ee,hu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var xe=jf();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=to("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var tp=0,gc=new D,$e=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=Tn,o=ki,a=di,l=Un,c=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=fs(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=sh;$e.DEFAULT_ANISOTROPY=1;var Ph=class Ph{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,A=(f+1)/2,E=(m+1)/2,S=(h+u)/4,g=(d+v)/4,w=(p+x)/4;return C>A&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=g/n):A>E?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=S/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-p)*(x-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(x-p)/M,this.y=(d-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ph.prototype.isVector4=!0;var He=Ph,Da=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},no=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var el=class el{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,x)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),qi.crossVectors(n,Hn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),qi.crossVectors(n,Hn)),qi.normalize(),qo.crossVectors(Hn,qi),s[0]=qi.x,s[4]=qo.x,s[8]=Hn.x,s[1]=qi.y,s[5]=qo.y,s[9]=Hn.y,s[2]=qi.z,s[6]=qo.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],x=n[10],m=n[14],M=n[3],C=n[7],A=n[11],E=n[15],S=s[0],g=s[4],w=s[8],B=s[12],I=s[1],H=s[5],W=s[9],O=s[13],Y=s[2],J=s[6],it=s[10],Z=s[14],at=s[3],tt=s[7],ot=s[11],xt=s[15];return r[0]=o*S+a*I+l*Y+c*at,r[4]=o*g+a*H+l*J+c*tt,r[8]=o*w+a*W+l*it+c*ot,r[12]=o*B+a*O+l*Z+c*xt,r[1]=h*S+d*I+u*Y+f*at,r[5]=h*g+d*H+u*J+f*tt,r[9]=h*w+d*W+u*it+f*ot,r[13]=h*B+d*O+u*Z+f*xt,r[2]=p*S+v*I+x*Y+m*at,r[6]=p*g+v*H+x*J+m*tt,r[10]=p*w+v*W+x*it+m*ot,r[14]=p*B+v*O+x*Z+m*xt,r[3]=M*S+C*I+A*Y+E*at,r[7]=M*g+C*H+A*J+E*tt,r[11]=M*w+C*W+A*it+E*ot,r[15]=M*B+C*O+A*Z+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],x=t[11],m=t[15],M=l*f-c*u,C=a*f-c*d,A=a*u-l*d,E=o*f-c*h,S=o*u-l*h,g=o*d-a*h;return e*(v*M-x*C+m*A)-n*(p*M-x*E+m*S)+s*(p*C-v*E+m*g)-r*(p*A-v*S+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],x=t[14],m=t[15],M=e*a-n*o,C=e*l-s*o,A=e*c-r*o,E=n*l-s*a,S=n*c-r*a,g=s*c-r*l,w=h*v-d*p,B=h*x-u*p,I=h*m-f*p,H=d*x-u*v,W=d*m-f*v,O=u*m-f*x,Y=M*O-C*W+A*H+E*I-S*B+g*w;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/Y;return t[0]=(a*O-l*W+c*H)*J,t[1]=(s*W-n*O-r*H)*J,t[2]=(v*g-x*S+m*E)*J,t[3]=(u*S-d*g-f*E)*J,t[4]=(l*I-o*O-c*B)*J,t[5]=(e*O-s*I+r*B)*J,t[6]=(x*A-p*g-m*C)*J,t[7]=(h*g-u*A+f*C)*J,t[8]=(o*W-a*I+c*w)*J,t[9]=(n*I-e*W-r*w)*J,t[10]=(p*S-v*A+m*M)*J,t[11]=(d*A-h*S-f*M)*J,t[12]=(a*B-o*H-l*w)*J,t[13]=(e*H-n*B+s*w)*J,t[14]=(v*C-p*E-x*M)*J,t[15]=(h*E-d*C+u*M)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,v=o*h,x=o*d,m=a*d,M=l*c,C=l*h,A=l*d,E=n.x,S=n.y,g=n.z;return s[0]=(1-(v+m))*E,s[1]=(f+A)*E,s[2]=(p-C)*E,s[3]=0,s[4]=(f-A)*S,s[5]=(1-(u+m))*S,s[6]=(x+M)*S,s[7]=0,s[8]=(p+C)*g,s[9]=(x-M)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ks.set(s[0],s[1],s[2]).length(),a=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,h=1/a,d=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,e.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Jn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ar)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Jn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Jn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===ar)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};el.prototype.isMatrix4=!0;var Ee=el,ks=new D,si=new Ee,ep=new D(0,0,0),np=new D(1,1,1),qi=new D,qo=new D,Hn=new D,du=new Ee,fu=new Gn,yi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,pu=new D,Hs=new Gn,Ii=new Ee,Zo=new D,zr=new D,sp=new D,rp=new Gn,mu=new D(1,0,0),gu=new D(0,1,0),xu=new D(0,0,1),_u={type:"added"},op={type:"removed"},Vs={type:"childadded",child:null},xc={type:"childremoved",child:null},_c=!0,yc=!0,yn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new yi,n=new Gn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ee}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=_c,this.matrixWorldAutoUpdate=yc,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(zr,Zo,this.up):Ii.lookAt(Zo,zr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),xc.child=t,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc=t}};yn.DEFAULT_UP=new D(0,1,0);var Qe=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ap={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},vs={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=yh(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vc(o,r,t+1/3),this.g=vc(o,r,t),this.b=vc(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return xe.workingToColorSpace(gn.copy(this),t),Math.round(ie(gn.r*255,0,255))*65536+Math.round(ie(gn.g*255,0,255))*256+Math.round(ie(gn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=je){xe.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(vs),ri.s===0&&(ri.h=vs.h),vs.s===0&&(vs.h=ri.h);let n=Kr(ri.h,vs.h,e),s=Kr(ri.s,vs.s,e),r=Kr(ri.l,vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new jt;jt.NAMES=Sd;var io=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qi=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new D,Li=new D,bc=new D,Di=new D,Gs=new D,Ws=new D,yu=new D,Mc=new D,Ac=new D,Sc=new D,wc=new He,Ec=new He,Tc=new He,dr=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Li.subVectors(n,e),bc.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Li),l=oi.dot(bc),c=Li.dot(Li),h=Li.dot(bc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),wc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Li.subVectors(t,e),oi.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),oi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Ws.subVectors(r,n),Mc.subVectors(t,n);let l=Gs.dot(Mc),c=Ws.dot(Mc);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let h=Gs.dot(Ac),d=Ws.dot(Ac);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Gs,o);Sc.subVectors(t,r);let f=Gs.dot(Sc),p=Ws.dot(Sc);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ws,a);let x=h*p-f*d;if(x<=0&&d-h>=0&&f-p>=0)return yu.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(yu,a);let m=1/(x+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),Jo.subVectors(this.max,kr),Xs.subVectors(t.a,kr),Ys.subVectors(t.b,kr),qs.subVectors(t.c,kr),!Rc(lp,Xs,Ys,qs,Jo)))return!1;Zi.subVectors(Ys,Xs),Ki.subVectors(qs,Ys),bs.subVectors(Xs,qs);let e=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-bs.z,bs.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,bs.z,0,-bs.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-bs.y,bs.x,0];return Rc(e,Xs,Ys,qs,Jo)?(Qo.crossVectors(Zi,Ki),e=[Qo.x,Qo.y,Qo.z],Rc(e,Xs,Ys,qs,Jo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new D,new D,new D,new D,new D,new D,new D,new D],ai=new D,Ko=new vi,Xs=new D,Ys=new D,qs=new D,Zi=new D,Ki=new D,bs=new D,kr=new D,Jo=new D,Qo=new D,Ms=new D,lp=[1,0,0,0,1,0,0,0,1];function Rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new D,jo=new _t,cp=0,rn=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bh(t,this.array)}};var fr=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},hp=new vi,Hr=new D,Cc=new D,ji=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Cc)),this.expandByPoint(Hr.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},up=0,Kn=new Ee,Pc=new yn,Zs=new D,Vn=new vi,Vr=new vi,mi=new D,$o=new D,ta=new D,en=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nf(t)?pr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,Vn.min),ta.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?($o.addVectors(Vn.min,Vr.min),ta.addVectors(Vn.max,Vr.max),Vn.expandByPoint($o),Vn.expandByPoint(ta)):(Vn.expandByPoint(Vr.min),Vn.expandByPoint(Vr.max))}Vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mi.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),mi.add(Zs)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new D,l[B]=new D;let h=new D,d=new D,u=new D,f=new _t,p=new _t,v=new _t,x=new D,m=new D;function M(B,I,H){c[B]=c[I]=c[H]=1,h.fromBufferAttribute(n,B),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,H),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,I),v.fromBufferAttribute(r,H),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let W=1/(p.x*v.y-v.x*p.y);isFinite(W)&&(x.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(W),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(W),a[B].add(x),a[I].add(x),a[H].add(x),l[B].add(m),l[I].add(m),l[H].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let B=0,I=C.length;B<I;++B){let H=C[B],W=H.start,O=H.count;for(let Y=W,J=Math.min(t.count,W+O);Y<J;Y+=3)M(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let A=new D,E=new D,S=new D,g=new D;function w(B){S.fromBufferAttribute(s,B),g.copy(S);let I=a[B];A.copy(I),A.sub(S.multiplyScalar(S.dot(I))).normalize(),A.lengthSq()===0&&(Math.abs(g.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(g,A).normalize()),E.crossVectors(g,I);let W=E.dot(l[B])<0?-1:1;o.setXYZW(B,A.x,A.y,A.z,W)}for(let B=0,I=n.count;B<I;++B)c[B]&&w(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new rn(u,h,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},so=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new D,mr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bh(t,this.data.array)}},Ic=new D,dp=new D,fp=new ee,En=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ic.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pp=0,ci=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Mr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=So,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new En().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$i=class extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks,Gr=new D,Js=new D,Qs=new D,js=new _t,Wr=new _t,wd=new Ee,ea=new D,Xr=new D,na=new D,bu=new _t,Lc=new _t,Mu=new _t,Ts=class extends yn{constructor(t=new $i){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new en;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new so(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new mr(n,3,0,!1)),Ks.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ia(ea.set(-.5,-.5,0),Qs,o,Js,s,r),ia(Xr.set(.5,-.5,0),Qs,o,Js,s,r),ia(na.set(.5,.5,0),Qs,o,Js,s,r),bu.set(0,0),Lc.set(1,0),Mu.set(1,1);let a=t.ray.intersectTriangle(ea,Xr,na,!1,Gr);if(a===null&&(ia(Xr.set(-.5,.5,0),Qs,o,Js,s,r),Lc.set(0,1),a=t.ray.intersectTriangle(ea,na,Xr,!1,Gr),a===null))return;let l=t.ray.origin.distanceTo(Gr);l<t.near||l>t.far||e.push({distance:l,point:Gr.clone(),uv:dr.getInterpolation(Gr,ea,Xr,na,bu,Lc,Mu,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ia(i,t,e,n,s,r){js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*js.x-s*js.y,Wr.y=s*js.x+r*js.y):Wr.copy(js),i.copy(t),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4(wd)}var Ui=new D,Dc=new D,sa=new D,ra=new D,Rs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dc.copy(t).add(e).multiplyScalar(.5),sa.copy(e).sub(t).normalize(),ra.copy(this.origin).sub(Dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sa),a=ra.dot(this.direction),l=-ra.dot(sa),c=ra.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dc).addScaledVector(sa,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,x=e.z-o.z,m=n.x-o.x,M=n.y-o.y,C=n.z-o.z,A=Math.abs(l),E=Math.abs(c),S=Math.abs(h),g,w,B,I,H,W,O,Y,J,it,Z,at;if(A>=E&&A>=S?(B=l,W=d,J=p,at=m,l>=0?(g=c,w=h,I=u,H=f,O=v,Y=x,it=M,Z=C):(g=h,w=c,I=f,H=u,O=x,Y=v,it=C,Z=M)):E>=S?(B=c,W=u,J=v,at=M,c>=0?(g=h,w=l,I=f,H=d,O=x,Y=p,it=C,Z=m):(g=l,w=h,I=d,H=f,O=p,Y=x,it=m,Z=C)):(B=h,W=f,J=x,at=C,h>=0?(g=l,w=c,I=d,H=u,O=p,Y=v,it=m,Z=M):(g=c,w=l,I=u,H=d,O=v,Y=p,it=M,Z=m)),B===0)return null;let tt=g/B,ot=w/B,xt=1/B,It=I-tt*W,he=H-ot*W,q=O-tt*J,et=Y-ot*J,Lt=it-tt*at,Gt=Z-ot*at,Et=Lt*et-Gt*q,$t=It*Gt-he*Lt,Ye=q*he-et*It;if(s){if(Et<0||$t<0||Ye<0)return null}else if((Et<0||$t<0||Ye<0)&&(Et>0||$t>0||Ye>0))return null;let Ot=Et+$t+Ye;if(Ot===0)return null;let ve=xt*(Et*W+$t*J+Ye*at);return(Ot>0?ve<0:ve>0)?null:this.at(ve/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Au=new Ee,As=new Rs,oa=new ji,Su=new D,aa=new D,la=new D,ca=new D,wu=new D,Eu=new D,Tu=new D,ha=new _t,ua=new _t,da=new _t,Nc=new He,fa=new He,Ru=new D,pa=new D,Xt=class extends yn{constructor(t=new en,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){fa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Nc.fromBufferAttribute(o[c],e),a?fa.addScaledVector(Nc,d):fa.addScaledVector(Nc.sub(n),d))}n.add(fa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(oa.containsPoint(As.origin)===!1&&(As.intersectSphere(oa,Su)===null||As.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(Au.copy(r).invert(),As.copy(t.ray).applyMatrix4(Au),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let x=u[p],m=o[x.materialIndex],M=Math.max(x.start,f.start),C=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let A=M,E=C;A<E;A+=3){let S=a.getX(A),g=a.getX(A+1),w=a.getX(A+2);s=ma(this,m,t,n,c,h,d,S,g,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let x=p,m=v;x<m;x+=3){let M=a.getX(x),C=a.getX(x+1),A=a.getX(x+2);s=ma(this,o,t,n,c,h,d,M,C,A),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let x=u[p],m=o[x.materialIndex],M=Math.max(x.start,f.start),C=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let A=M,E=C;A<E;A+=3){let S=A,g=A+1,w=A+2;s=ma(this,m,t,n,c,h,d,S,g,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let x=p,m=v;x<m;x+=3){let M=x,C=x+1,A=x+2;s=ma(this,o,t,n,c,h,d,M,C,A),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function mp(i,t,e,n,s,r,o,a){let l;if(t.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===hs,a),l===null)return null;pa.copy(a),pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pa);return c<e.near||c>e.far?null:{distance:c,point:pa.clone(),object:i}}function ma(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,aa),i.getVertexAttribute("position",l,la),i.getVertexAttribute("position",c,ca);let h=mp(i,t,e,n,aa,la,ca,Ru);if(h){let d=new D;dr.getBarycoord(Ru,aa,la,ca,d),s&&(i.getVertexAttribute("uv",a,ha),i.getVertexAttribute("uv",l,ua),i.getVertexAttribute("uv",c,da),h.uv=new _t().addScaledVector(ha,d.x).addScaledVector(ua,d.y).addScaledVector(da,d.z)),r&&(i.getVertexAttribute("uv1",a,ha),i.getVertexAttribute("uv1",l,ua),i.getVertexAttribute("uv1",c,da),h.uv1=new _t().addScaledVector(ha,d.x).addScaledVector(ua,d.y).addScaledVector(da,d.z)),o&&(i.getVertexAttribute("normal",a,wu),i.getVertexAttribute("normal",l,Eu),i.getVertexAttribute("normal",c,Tu),h.normal=new D().addScaledVector(wu,d.x).addScaledVector(Eu,d.y).addScaledVector(Tu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};dr.getNormal(aa,la,ca,u.normal),h.face=u,h.barycoord=d}return h}var ro=class extends $e{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,h=Ue,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new Ee,Cu=new Ee,ga=[],Pu=new vi,gp=new Ee,Yr=new Xt,qr=new ji,Bi=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Pu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),qr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Cu.multiplyMatrices(n,$s),Yr.matrixWorld=Cu,Yr.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){let l=ga[o];l.instanceId=r,l.object=this,e.push(l)}ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(s*this.count),s,this.count,cl,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ss=new ji,xp=new _t(.5,.5),xa=new D,ts=class{constructor(t=new En,e=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],x=r[10],m=r[11],M=r[12],C=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,m-p,E-M).normalize(),s[1].setComponents(c+o,f+h,m+p,E+M).normalize(),s[2].setComponents(c+a,f+d,m+v,E+C).normalize(),s[3].setComponents(c-a,f-d,m-v,E-C).normalize(),n)s[4].setComponents(l,u,x,A).normalize(),s[5].setComponents(c-l,f-u,m-x,E-A).normalize();else if(s[4].setComponents(c-l,f-u,m-x,E-A).normalize(),e===Jn)s[5].setComponents(c+l,f+u,m+x,E+A).normalize();else if(e===ar)s[5].setComponents(l,u,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=xp.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new Ee,Ua=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oo=class extends $e{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ue,this.minFilter=Ue,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this}};var ao=class extends $e{constructor(t=[],e=zi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends $e{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends $e{constructor(t,e,n=qn,s,r,o,a=Ue,l=Ue,c,h=_i,d=1){if(h!==_i&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends hi{constructor(t,e=qn,n=zi,s,r,o=Ue,a=Ue,l,c=_i){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wn=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function p(v,x,m,M,C,A,E,S,g,w,B){let I=A/g,H=E/w,W=A/2,O=E/2,Y=S/2,J=g+1,it=w+1,Z=0,at=0,tt=new D;for(let ot=0;ot<it;ot++){let xt=ot*H-O;for(let It=0;It<J;It++){let he=It*I-W;tt[v]=he*M,tt[x]=xt*C,tt[m]=Y,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[x]=0,tt[m]=S>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(It/g),d.push(1-ot/w),Z+=1}}for(let ot=0;ot<w;ot++)for(let xt=0;xt<g;xt++){let It=u+xt+J*ot,he=u+xt+J*(ot+1),q=u+(xt+1)+J*(ot+1),et=u+(xt+1)+J*ot;l.push(It,he,et),l.push(he,q,et),at+=6}a.addGroup(f,at,B),f+=at,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xn=class i extends en{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],x=n/2,m=0;M(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function M(){let A=new D,E=new D,S=0,g=(e-t)/n;for(let w=0;w<=r;w++){let B=[],I=w/r,H=I*(e-t)+t;for(let W=0;W<=s;W++){let O=W/s,Y=O*l+a,J=Math.sin(Y),it=Math.cos(Y);E.x=H*J,E.y=-I*n+x,E.z=H*it,d.push(E.x,E.y,E.z),A.set(J,g,it).normalize(),u.push(A.x,A.y,A.z),f.push(O,1-I),B.push(p++)}v.push(B)}for(let w=0;w<s;w++)for(let B=0;B<r;B++){let I=v[B][w],H=v[B+1][w],W=v[B+1][w+1],O=v[B][w+1];(t>0||B!==0)&&(h.push(I,H,O),S+=3),(e>0||B!==r-1)&&(h.push(H,W,O),S+=3)}c.addGroup(m,S,0),m+=S}function C(A){let E=p,S=new _t,g=new D,w=0,B=A===!0?t:e,I=A===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,x*I,0),u.push(0,I,0),f.push(.5,.5),p++;let H=p;for(let W=0;W<=s;W++){let Y=W/s*l+a,J=Math.cos(Y),it=Math.sin(Y);g.x=B*it,g.y=x*I,g.z=B*J,d.push(g.x,g.y,g.z),u.push(0,I,0),S.x=J*.5+.5,S.y=it*.5*I+.5,f.push(S.x,S.y),p++}for(let W=0;W<s;W++){let O=E+W,Y=H+W;A===!0?h.push(Y,Y+1,O):h.push(Y+1,Y,O),w+=3}c.addGroup(m,w,A===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ho=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fa=class extends ho{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lu=new D,Du=new D,Uc=new Mh,Fc=new Mh,Oc=new Mh,vn=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Du.subVectors(s[0],s[1]).add(s[0]),c=Du);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Uc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,x),Fc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,x),Oc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,x)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Fc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Oc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Uc.calc(l),Fc.calc(l),Oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function _p(i,t){let e=1-i;return e*e*t}function yp(i,t){return 2*(1-i)*i*t}function vp(i,t){return i*i*t}function Jr(i,t,e,n){return _p(i,t)+yp(i,e)+vp(i,n)}function bp(i,t){let e=1-i;return e*e*e*t}function Mp(i,t){let e=1-i;return 3*e*e*i*t}function Ap(i,t){return 3*(1-i)*i*i*t}function Sp(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return bp(i,t)+Mp(i,e)+Ap(i,n)+Sp(i,s)}var Oa=class extends jn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends jn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y),Qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends jn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends jn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends jn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends jn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y),Jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Nu(a,l.x,c.x,h.x,d.x),Nu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},wp=Object.freeze({__proto__:null,ArcCurve:Fa,CatmullRomCurve3:vn,CubicBezierCurve:Oa,CubicBezierCurve3:Ba,EllipseCurve:ho,LineCurve:za,LineCurve3:Cs,QuadraticBezierCurve:ka,QuadraticBezierCurve3:uo,SplineCurve:Ha});var ns=class i extends en{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new _t,f=new D,p=new D,v=new D,x=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:x=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-x,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:x=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-x,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let M=0;M<=e;M++){let C=n+M*h*s,A=Math.sin(C),E=Math.cos(C);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*A,d.y=t[S].y,d.z=t[S].x*E,o.push(d.x,d.y,d.z),u.x=M/e,u.y=S/(t.length-1),a.push(u.x,u.y);let g=l[3*S+0]*A,w=l[3*S+1],B=l[3*S+0]*E;c.push(g,w,B)}}for(let M=0;M<e;M++)for(let C=0;C<t.length-1;C++){let A=C+M*t.length,E=A,S=A+t.length,g=A+t.length+1,w=A+1;r.push(E,S,w),r.push(g,w,S)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Dn=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],v=[],x=[];for(let m=0;m<h;m++){let M=m*u-o;for(let C=0;C<c;C++){let A=C*d-r;p.push(A,-M,0),v.push(0,0,1),x.push(C/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let C=M+c*m,A=M+c*(m+1),E=M+1+c*(m+1),S=M+1+c*m;f.push(C,A,S),f.push(A,E,S)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var is=class i extends en{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],v=[],x=[];for(let m=0;m<=n;m++){let M=[],C=m/n,A=o+C*a,E=t*Math.cos(A),S=Math.sqrt(t*t-E*E),g=0;m===0&&o===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let B=w/e,I=s+B*r;d.x=-S*Math.cos(I),d.y=E,d.z=S*Math.sin(I),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),x.push(B+g,1-C),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let C=h[m][M+1],A=h[m][M],E=h[m+1][M],S=h[m+1][M+1];(m!==0||o>0)&&f.push(C,A,S),(m!==n-1||l<Math.PI)&&f.push(A,E,S)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fo=class i extends en{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let v=0;v<=n;v++){let x=o+v/n*a;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(t+e*Math.cos(x))*Math.cos(M),f.y=(t+e*Math.cos(x))*Math.sin(M),f.z=e*Math.sin(x),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let x=1;x<=s;x++){let m=(s+1)*v+x-1,M=(s+1)*(v-1)+x-1,C=(s+1)*(v-1)+x,A=(s+1)*v+x;l.push(m,M,A),l.push(M,C,A)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var bi=class i extends en{constructor(t=new uo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new _t,h=new D,d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function v(){for(let C=0;C<e;C++)x(C);x(r===!1?e:0),M(),m()}function x(C){h=t.getPointAt(C/e,h);let A=o.normals[C],E=o.binormals[C];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,w=Math.sin(g),B=-Math.cos(g);l.x=B*A.x+w*E.x,l.y=B*A.y+w*E.y,l.z=B*A.z+w*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let C=1;C<=e;C++)for(let A=1;A<=s;A++){let E=(s+1)*(C-1)+(A-1),S=(s+1)*C+(A-1),g=(s+1)*C+A,w=(s+1)*(C-1)+A;p.push(E,S,w),p.push(S,g,w)}}function M(){for(let C=0;C<=e;C++)for(let A=0;A<=s;A++)c.x=C/e,c.y=A/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var po=class extends ci{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uu(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ep(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Ed={clone:Ns,merge:bn},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ui=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xr=class extends ui{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var mo=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_r=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ga=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,a=2*e-n;break;case Vc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=t,l=2*n-e;break;case Vc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,x=v*p,m=-u*x+2*u*v-u*p,M=(1+u)*x+(-1.5-2*u)*v+(-.5+u)*p+1,C=(-1-f)*x+(1.5+f)*v+.5*p,A=f*x-f*v;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+M*o[c+E]+C*o[l+E]+A*o[d+E];return r}},Xa=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ya=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qa=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),v=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*v+o[l+x]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],x=o[l+p],m=f*u+p*2,M=d[m],C=d[m+1],A=t*u+p*2,E=h[A],S=h[A+1],g=Pp(n,e,M,E,s);r[p]=Td(g,v,C,S,x)}return r}};function Td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Td(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Cp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_a(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_a(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_a(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ff(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Ia;var rs=class extends Yn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=jr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="color";var Ka=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="number";var Ja=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},go=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Yn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=jr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new ja,$a=class{constructor(t){this.manager=t!==void 0?t:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Bc=new Ee,Bu=new D,zu=new D,_o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ya=new D,va=new Gn,gi=new D,yo=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ya,va,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,va,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ya,va,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,va,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new D,ku=new _t,Hu=new _t,xn=class extends yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Hu),e.subVectors(Hu,ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gc=class extends _o{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends xo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},vo=class extends yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wc=class extends _o{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,nr=1,yr=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new xn(er,nr,t,e);r.layers=this.layers,this.add(r);let o=new xn(er,nr,t,e);o.layers=this.layers,this.add(o);let a=new xn(er,nr,t,e);a.layers=this.layers,this.add(a);let l=new xn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new xn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",Ip=new RegExp("["+Sh+"]","g"),wh="[^"+Sh+"]",Lp="[^"+Sh.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",wh),Np=/(WCOD+)?/.source.replace("WCOD",Lp),Up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),Op=new RegExp("^"+Dp+Np+Up+Fp+"$"),Bp=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],Xc=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(e.objectIndex)||ba.includes(s)||ba.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Xc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);var Vu=new Ee,Mo=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vu),this}intersectObject(t,e=!0,n=[]){return Yc(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yc(t[s],this,n,e);return n.sort(Gu),n}};function Gu(i,t){return i.distance-t.distance}function Yc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Yc(r[o],t,e,!0)}}var Mi=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ih=class Ih{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ih.prototype.isMatrix2=!0;var qc=Ih;var Ao=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Fi=zp();function zp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function kp(i){Math.abs(i)>65504&&Jt("DataUtils.toHalfFloat(): Value out of range."),i=ie(i,-65504,65504),Fi.floatView[0]=i;let t=Fi.uint32View[0],e=t>>23&511;return Fi.baseTable[e]+((t&8388607)>>Fi.shiftTable[e])}function Hp(i){let t=i>>10;return Fi.uint32View[0]=Fi.mantissaTable[Fi.offsetTable[t]+(i&1023)]+Fi.exponentTable[t],Fi.floatView[0]}var vr=class{static toHalfFloat(t){return kp(t)}static fromHalfFloat(t){return Hp(t)}};function Eh(i,t,e,n){let s=Vp(n);switch(e){case hh:return i*t;case cl:return i*t/s.components*s.byteLength;case hl:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case ul:return i*t*2/s.components*s.byteLength;case uh:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case dl:return i*t*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case xl:case _l:case vl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:case Lo:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Bl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case Un:case oh:return{byteLength:1,components:1};case Ar:case ah:case Zn:return{byteLength:2,components:1};case al:case ll:return{byteLength:2,components:4};case qn:case ol:case Cn:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qp(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],x=u[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let x=u[p];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ANISOTROPY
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
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Xm=`uniform sampler2D dfgLUT;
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
}`,Ym=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,d0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,v0=`#define TOON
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
}`,b0=`uniform float size;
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
}`,M0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Zp,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:Qp,alphatest_fragment:jp,alphatest_pars_fragment:$p,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:dm,color_fragment:fm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:xm,defaultnormal_vertex:_m,displacementmap_pars_vertex:ym,displacementmap_vertex:vm,emissivemap_fragment:bm,emissivemap_pars_fragment:Mm,colorspace_fragment:Am,colorspace_pars_fragment:Sm,envmap_fragment:wm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Tm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:zm,envmap_vertex:Cm,fog_vertex:Pm,fog_pars_vertex:Im,fog_fragment:Lm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Um,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Om,lights_pars_begin:Bm,lights_toon_fragment:km,lights_toon_pars_fragment:Hm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:Ym,lights_fragment_maps:qm,lights_fragment_end:Zm,lightprobes_pars_fragment:Km,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:$m,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:dg,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:yg,iridescence_pars_fragment:vg,opaque_fragment:bg,packing:Mg,premultiplied_alpha_fragment:Ag,project_vertex:Sg,dithering_fragment:wg,dithering_pars_fragment:Eg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ng,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Hg,transmission_pars_fragment:Vg,uv_pars_fragment:Gg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:Yg,background_vert:qg,background_frag:Zg,backgroundCube_vert:Kg,backgroundCube_frag:Jg,cube_vert:Qg,cube_frag:jg,depth_vert:$g,depth_frag:t0,distance_vert:e0,distance_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:o0,meshbasic_vert:a0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:d0,meshnormal_vert:f0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:x0,meshphysical_frag:_0,meshtoon_vert:y0,meshtoon_frag:v0,points_vert:b0,points_frag:M0,shadow_vert:A0,shadow_frag:S0,sprite_vert:w0,sprite_frag:E0},Us=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Si});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=Tn),new yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Xt(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(i,t,e){return new Us(i,{minFilter:ki,generateMipmaps:t,type:Zn,colorSpace:ws,depthBuffer:e})}function Er(i,t,e){return new Nn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:fn,blending:Si,depthTest:!1,depthWrite:!1})}function Cd(i){return Er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(i){return Er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T0=256,Id=256,R0=512,Nh=class{constructor(t){this._cubeMapGenerator=new Yl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Uo(6/r),16),T0),a=Math.min(2*o,Id),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ql(o,!1,!1),n.texture.minFilter=Tn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=C0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Uo(s),Id),R0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function C0(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ri={basic:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:bn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:bn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:bn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:bn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:bn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:bn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:bn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:bn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:bn([Tt.common,Tt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:bn([Tt.lights,Tt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ri.physical={uniforms:bn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Wl={r:0,b:0,g:0},P0=new Ee,Qd=new ee;Qd.set(-1,0,0,0,1,0,0,0,1);function I0(i,t,e,n,s,r){let o=new jt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let g=S.mapping;(g===zi||g===us||g===Eo||g===To)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(E):S=t.get(S)}return S}function x(E){let S=E.background,g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));let w=E.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==w){let B=S.image;if(!(B&&(S.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new Nh(i)),g.renderTarget=p.fromTexture(S,w,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function m(E){let S=!1,g=v(E);g===null?C(o,a):g&&g.isColor&&(C(g,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,S){let g=v(S);g&&g.isCubeTexture?(c===void 0&&(c=new Xt(new Wn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ns(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qd),c.material.toneMapped=xe.getTransfer(g.colorSpace)!==Le,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Xt(new Dn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ns(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=xe.getTransfer(g.colorSpace)!==Le,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function C(E,S){E.getRGB(Wl,Ah(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,S,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,C(o,a)},render:m,addToRenderList:M,dispose:A}}function L0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(H,W,O,Y,J){let it=!1,Z=d(H,Y,O,W);r!==Z&&(r=Z,c(r.object)),it=f(H,Y,O,J),it&&p(H,Y,O,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,A(H,W,O,Y),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function d(H,W,O,Y){let J=Y.wireframe===!0,it=n[W.id];it===void 0&&(it={},n[W.id]=it);let Z=H.isInstancedMesh===!0?H.id:0,at=it[Z];at===void 0&&(at={},it[Z]=at);let tt=at[O.id];tt===void 0&&(tt={},at[O.id]=tt);let ot=tt[J];return ot===void 0&&(ot=u(l()),tt[J]=ot),ot}function u(H){let W=[],O=[],Y=[];for(let J=0;J<e;J++)W[J]=0,O[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:O,attributeDivisors:Y,object:H,attributes:{},index:null}}function f(H,W,O,Y){let J=r.attributes,it=W.attributes,Z=0,at=O.getAttributes();for(let tt in at)if(at[tt].location>=0){let xt=J[tt],It=it[tt];if(It===void 0&&(tt==="instanceMatrix"&&H.instanceMatrix&&(It=H.instanceMatrix),tt==="instanceColor"&&H.instanceColor&&(It=H.instanceColor)),xt===void 0||xt.attribute!==It||It&&xt.data!==It.data)return!0;Z++}return r.attributesNum!==Z||r.index!==Y}function p(H,W,O,Y){let J={},it=W.attributes,Z=0,at=O.getAttributes();for(let tt in at)if(at[tt].location>=0){let xt=it[tt];xt===void 0&&(tt==="instanceMatrix"&&H.instanceMatrix&&(xt=H.instanceMatrix),tt==="instanceColor"&&H.instanceColor&&(xt=H.instanceColor));let It={};It.attribute=xt,xt&&xt.data&&(It.data=xt.data),J[tt]=It,Z++}r.attributes=J,r.attributesNum=Z,r.index=Y}function v(){let H=r.newAttributes;for(let W=0,O=H.length;W<O;W++)H[W]=0}function x(H){m(H,0)}function m(H,W){let O=r.newAttributes,Y=r.enabledAttributes,J=r.attributeDivisors;O[H]=1,Y[H]===0&&(i.enableVertexAttribArray(H),Y[H]=1),J[H]!==W&&(i.vertexAttribDivisor(H,W),J[H]=W)}function M(){let H=r.newAttributes,W=r.enabledAttributes;for(let O=0,Y=W.length;O<Y;O++)W[O]!==H[O]&&(i.disableVertexAttribArray(O),W[O]=0)}function C(H,W,O,Y,J,it,Z){Z===!0?i.vertexAttribIPointer(H,W,O,J,it):i.vertexAttribPointer(H,W,O,Y,J,it)}function A(H,W,O,Y){v();let J=Y.attributes,it=O.getAttributes(),Z=W.defaultAttributeValues;for(let at in it){let tt=it[at];if(tt.location>=0){let ot=J[at];if(ot===void 0&&(at==="instanceMatrix"&&H.instanceMatrix&&(ot=H.instanceMatrix),at==="instanceColor"&&H.instanceColor&&(ot=H.instanceColor)),ot!==void 0){let xt=ot.normalized,It=ot.itemSize,he=t.get(ot);if(he===void 0)continue;let q=he.buffer,et=he.type,Lt=he.bytesPerElement,Gt=et===i.INT||et===i.UNSIGNED_INT||ot.gpuType===ol;if(ot.isInterleavedBufferAttribute){let Et=ot.data,$t=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ye=ot.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Ot=0;Ot<tt.locationSize;Ot++)m(tt.location+Ot,Et.meshPerAttribute);H.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Ot=0;Ot<tt.locationSize;Ot++)x(tt.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ot=0;Ot<tt.locationSize;Ot++)C(tt.location+Ot,It/tt.locationSize,et,xt,$t*Lt,(Ye+It/tt.locationSize*Ot)*Lt,Gt)}else{if(ot.isInstancedBufferAttribute){for(let Et=0;Et<tt.locationSize;Et++)m(tt.location+Et,ot.meshPerAttribute);H.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Et=0;Et<tt.locationSize;Et++)x(tt.location+Et);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Et=0;Et<tt.locationSize;Et++)C(tt.location+Et,It/tt.locationSize,et,xt,It*Lt,It/tt.locationSize*Et*Lt,Gt)}}else if(Z!==void 0){let xt=Z[at];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(tt.location,xt);break;case 3:i.vertexAttrib3fv(tt.location,xt);break;case 4:i.vertexAttrib4fv(tt.location,xt);break;default:i.vertexAttrib1fv(tt.location,xt)}}}}M()}function E(){B();for(let H in n){let W=n[H];for(let O in W){let Y=W[O];for(let J in Y){let it=Y[J];for(let Z in it)h(it[Z].object),delete it[Z];delete Y[J]}}delete n[H]}}function S(H){if(n[H.id]===void 0)return;let W=n[H.id];for(let O in W){let Y=W[O];for(let J in Y){let it=Y[J];for(let Z in it)h(it[Z].object),delete it[Z];delete Y[J]}}delete n[H.id]}function g(H){for(let W in n){let O=n[W];for(let Y in O){let J=O[Y];if(J[H.id]===void 0)continue;let it=J[H.id];for(let Z in it)h(it[Z].object),delete it[Z];delete J[H.id]}}}function w(H){for(let W in n){let O=n[W],Y=H.isInstancedMesh===!0?H.id:0,J=O[Y];if(J!==void 0){for(let it in J){let Z=J[it];for(let at in Z)h(Z[at].object),delete Z[at];delete J[it]}delete O[Y],Object.keys(O).length===0&&delete n[W]}}}function B(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:x,disableUnusedAttributes:M}}function D0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function N0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==di&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Un&&g!==Cn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:A,maxSamples:E,samples:S}}function U0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new En,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,C=M*4,A=m.clippingState||null;l.value=A,A=h(p,u,C,f);for(let E=0;E!==C;++E)A[E]=e[E];m.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,x=null;if(v!==0){if(x=l.value,p!==!0||x===null){let m=f+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let C=0,A=f;C!==v;++C,A+=4)o.copy(d[C]).applyMatrix4(M,a),o.normal.toArray(x,A),x[A+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}var Ld=256,F0=3,O0=20,jd=256,$d=16,B0=3,z0=new D,k0=new jt,wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=z0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(k0));let x=new yr(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ld,Uo(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===us?this._setSize(t.image.length===0?Ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ql(t,!1,!1),n=Math.log2(t)-F0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=H0(),this._integrationMaterial=V0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$d);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-B0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function H0(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function V0(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function G0(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O0}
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
	`)}function W0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Eo||f===To)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Us(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Eo||f===To,v=f===zi||f===us;if(p||v){let x=e.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new wr(i)),x=p?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return p&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new wr(i)),x=p?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,f){return f===Eo?u.mapping=zi:f===To&&(u.mapping=us),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function X0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let x in v)t.update(v[x],i.ARRAY_BUFFER)}function d(p){let v=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let M=v!==null?v.count:x.count-1,C=x.count>=65535?pr:fr,A=new C(Math.ceil(M/3)*6,1),E=A.array;if(v!==null){let g=v.array;m=v.version;for(let w=0,B=0;w<M;w+=3){let I=g[w+0],H=g[w+1],W=g[w+2];E[B++]=I,E[B++]=H,E[B++]=H,E[B++]=W,E[B++]=W,E[B++]=I}}else{m=x.version;for(let g=0,w=0;g<M;g+=3){let B=g+0,I=g+1,H=g+2;E[w++]=B,E[w++]=I,E[w++]=I,E[w++]=H,E[w++]=H,E[w++]=B}}A.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,A)}function u(p){let v=r.get(p);if(v){let x=p.index;x!==null&&v.version<x.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function q0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let x=0;x<f;x++)v+=u[x];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Z0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K0(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let B=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),v===!0&&(C=3);let A=a.attributes.position.count*C,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let S=new Float32Array(A*E*4*d),g=new no(S,A,E,d);g.type=Cn,g.needsUpdate=!0;let w=C*4;for(let I=0;I<d;I++){let H=x[I],W=m[I],O=M[I],Y=A*E*4*I;for(let J=0;J<H.count;J++){let it=J*w;f===!0&&(s.fromBufferAttribute(H,J),S[Y+it+0]=s.x,S[Y+it+1]=s.y,S[Y+it+2]=s.z,S[Y+it+3]=0),p===!0&&(s.fromBufferAttribute(W,J),S[Y+it+4]=s.x,S[Y+it+5]=s.y,S[Y+it+6]=s.z,S[Y+it+7]=0),v===!0&&(s.fromBufferAttribute(O,J),S[Y+it+8]=s.x,S[Y+it+9]=s.y,S[Y+it+10]=s.z,S[Y+it+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new _t(A,E)},n.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function J0(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Q0={[jc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[wo]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function j0(i,t,e,n,s,r){let o=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new en;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(h,d),f=new vo(-1,1,1,-1,0,1),p=null,v=null,x=!1,m,M=null,C=[],A=!1,E=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),l!==null&&l.setSize(S,g);for(let w=0;w<C.length;w++){let B=C[w];B.setSize&&B.setSize(S,g)}},this.setEffects=function(S){C=S,A=C.length>0&&C[0].isRenderPass===!0;let g=o.width,w=o.height;C.length>0&&a===null&&(a=new _n(g,w,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(g,w,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&C.some(I=>I.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&c===null&&(c=new hi(g,w),r===!0&&(c.format=Ei,c.type=Ds)),o.dispose(),o.depthTexture=B?c:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let I=0;I<C.length;I++){let H=C[I];H.setSize&&H.setSize(g,w),B&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(S,g){if(x||S.toneMapping===wi&&C.length===0)return!1;if(M=g,g!==null){let w=g.width,B=g.height;(o.width!==w||o.height!==B)&&this.setSize(w,B)}return A===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=wi,!0},this.hasRenderPass=function(){return A},this.end=function(S){S.toneMapping=m,x=!0;let g=performance.now(),w=(g-E)/1e3;E=g;let B=o,I=a;for(let H=0;H<C.length;H++){let W=C[H];W.enabled!==!1&&(W.render(S,I,B,w),W.needsSwap!==!1&&(B=I,I=I===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},xe.getTransfer(p)===Le&&(d.defines.SRGB_TRANSFER="");let H=Q0[v];H&&(d.defines[H]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,S.setRenderTarget(M),S.render(u,f),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var tf=new $e,ef=new hi(1,1),nf=new lo(1),sf=new no,rf=new Na,of=new ao,Dd=[],Nd=[],Ud=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Od.set(n),i.uniformMatrix2fv(this.addr,!1,Od),an(e,n)}}function sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),an(e,n)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),an(e,n)}}function ox(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Kl(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(ef):r=tf,e.setTexture2D(t||r,s)}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rf,s)}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(nf):r=of,e.setTextureCube(t||r,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sf,s)}function _x(i){switch(i){case 5126:return $0;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}function yx(i,t){i.uniform1fv(this.addr,t)}function vx(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function bx(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Mx(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ax(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sx(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wx(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ex(i,t){i.uniform1iv(this.addr,t)}function Tx(i,t){i.uniform2iv(this.addr,t)}function Rx(i,t){i.uniform3iv(this.addr,t)}function Cx(i,t){i.uniform4iv(this.addr,t)}function Px(i,t){i.uniform1uiv(this.addr,t)}function Ix(i,t){i.uniform2uiv(this.addr,t)}function Lx(i,t){i.uniform3uiv(this.addr,t)}function Dx(i,t){i.uniform4uiv(this.addr,t)}function Nx(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Kl(ef):o=tf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ux(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rf,r[o])}function Fx(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Kl(nf):o=of;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ox(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sf,r[o])}function Bx(i){switch(i){case 5126:return yx;case 35664:return vx;case 35665:return bx;case 35666:return Mx;case 35674:return Ax;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_x(e.type)}},Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bx(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Bd(i,t){i.seq.push(t),i.map[t.id]=t}function zx(i,t,e){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),o=Lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bd(e,c===void 0?new Uh(a,i,t):new Fh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Oh(a),Bd(e,d)),e=d}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);zx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var kx=37297,Hx=0;function Vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kd=new ee;function Gx(i){xe._getMatrix(kd,xe.workingColorSpace,i);let t=`mat3( ${kd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vx(i.getShaderSource(t),a)}else return r}function Wx(i,t){let e=Gx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xx={[jc]:"Linear",[$c]:"Reinhard",[th]:"Cineon",[wo]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[eh]:"Custom"};function Yx(i,t){let e=Xx[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new D;function qx(){xe.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Kx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Oo(i){return i!==""}function Vd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(Qx,jx)}function jx(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bh(e)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace($x,t_)}function t_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var e_={[Ps]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function n_(i){return e_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i_={[us]:"ENVMAP_MODE_REFRACTION"};function s_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r_={[sl]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r_[i.combine]||"ENVMAP_BLENDING_NONE"}function a_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=n_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s_(e),d=o_(e),u=Zx(e),f=Kx(r),p=s.createProgram(),v,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),x.length>0&&(x+=`
`)):(v=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),x=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?se.tonemapping_pars_fragment:"",e.toneMapping!==wi?Yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Wx("linearToOutputTexel",e.outputColorSpace),qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Bh(o),o=Vd(o,e),o=Gd(o,e),a=Bh(a),a=Vd(a,e),a=Gd(a,e),o=Wd(o),a=Wd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+v+o,C=m+x+a,A=zd(s,s.VERTEX_SHADER,M),E=zd(s,s.FRAGMENT_SHADER,C);s.attachShader(p,A),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(E)||"",Y=H.trim(),J=W.trim(),it=O.trim(),Z=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,E);else{let tt=Hd(s,A,"vertex"),ot=Hd(s,E,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+tt+`
`+ot)}else Y!==""?Jt("WebGLProgram: Program Info Log:",Y):(J===""||it==="")&&(at=!1);at&&(I.diagnostics={runnable:Z,programLog:Y,vertexShader:{log:J,prefix:v},fragmentShader:{log:it,prefix:x}})}s.deleteShader(A),s.deleteShader(E),g=new Sr(s,p),w=Jx(s,p)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,kx)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=E,this}var l_=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}};function c_(i){return i===ds||i===Lo||i===Do}function h_(i,t,e,n,s,r){let o=new hr,a=new zh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,w,B,I,H,W){let O=I.fog,Y=H.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,it=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=t.get(g.envMap||J,it),at=u[g.type],tt=n.precision;g.precision!==null&&(tt=n.getMaxPrecision(g.precision),tt!==g.precision&&Jt("WebGLProgram.getParameters:",g.precision,"not supported, using",tt,"instead."));let ot=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xt=ot!==void 0?ot.length:0,It=0;Y.morphAttributes.position!==void 0&&(It=1),Y.morphAttributes.normal!==void 0&&(It=2),Y.morphAttributes.color!==void 0&&(It=3);let he,q,et,Lt;if(at){let St=Ri[at];he=St.vertexShader,q=St.fragmentShader}else{he=g.vertexShader,q=g.fragmentShader;let St=a.getVertexShaderStage(g),te=a.getFragmentShaderStage(g);a.update(g,St,te),et=St.id,Lt=te.id}let Gt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),$t=H.isInstancedMesh===!0,Ye=H.isBatchedMesh===!0,Ot=!!g.map,ve=!!g.matcap,be=!!Z,fe=be&&Z.isPMREMTexture===!0,Se=!!g.aoMap,Fe=!!g.lightMap,hn=!!g.bumpMap&&g.wireframe===!1,Oe=!!g.normalMap,On=!!g.displacementMap,qe=!!g.emissiveMap,pn=!!g.metalnessMap,Ze=!!g.roughnessMap,Mn=g.anisotropy>0,z=g.clearcoat>0,Pn=g.diffuseRoughness>0,pe=g.dispersion>0,we=g.retroreflectivity>0,ft=g.iridescence>0,Ke=g.sheen>0,Vt=g.transmission>0,Wt=Mn&&!!g.anisotropyMap,T=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,V=z&&!!g.clearcoatRoughnessMap,ht=Pn&&!!g.diffuseRoughnessMap,st=ft&&!!g.iridescenceMap,vt=ft&&!!g.iridescenceThicknessMap,pt=Ke&&!!g.sheenColorMap,nt=Ke&&!!g.sheenRoughnessMap,$=!!g.specularMap,Mt=!!g.specularColorMap,Dt=!!g.specularIntensityMap,P=Vt&&!!g.transmissionMap,j=Vt&&!!g.thicknessMap,ct=!!g.gradientMap,gt=!!g.alphaMap,At=g.alphaTest>0,yt=!!g.alphaHash,Yt=!!g.extensions,lt=wi;g.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let ne=fe?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Q={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:he,fragmentShader:q,defines:g.defines,customVertexShaderID:et,customFragmentShaderID:Lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:tt,batching:Ye,batchingColor:Ye&&H._colorsTexture!==null,instancing:$t,instancingColor:$t&&H.instanceColor!==null,instancingMorph:$t&&H.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ot,matcap:ve,envMap:be,envMapMode:be&&Z.mapping,envMapPMREM:fe,envMapMaxLod:fe?ne.length-1:null,envMapSize:fe?ne[0].width:null,aoMap:Se,lightMap:Fe,bumpMap:hn,normalMap:Oe,displacementMap:On,emissiveMap:qe,normalMapObjectSpace:Oe&&g.normalMapType===fd,normalMapTangentSpace:Oe&&g.normalMapType===No,packedNormalMap:Oe&&g.normalMapType===No&&c_(g.normalMap.format),metalnessMap:pn,roughnessMap:Ze,anisotropy:Mn,anisotropyMap:Wt,clearcoat:z,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:V,diffuseRoughness:Pn,diffuseRoughnessMap:ht,dispersion:pe,retroreflection:we,iridescence:ft,iridescenceMap:st,iridescenceThicknessMap:vt,sheen:Ke,sheenColorMap:pt,sheenRoughnessMap:nt,specularMap:$,specularColorMap:Mt,specularIntensityMap:Dt,transmission:Vt,transmissionMap:P,thicknessMap:j,gradientMap:ct,opaque:g.transparent===!1&&g.blending===Mr&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:At,alphaHash:yt,combine:g.combine,mapUv:Ot&&f(g.map.channel),aoMapUv:Se&&f(g.aoMap.channel),lightMapUv:Fe&&f(g.lightMap.channel),bumpMapUv:hn&&f(g.bumpMap.channel),normalMapUv:Oe&&f(g.normalMap.channel),displacementMapUv:On&&f(g.displacementMap.channel),emissiveMapUv:qe&&f(g.emissiveMap.channel),metalnessMapUv:pn&&f(g.metalnessMap.channel),roughnessMapUv:Ze&&f(g.roughnessMap.channel),anisotropyMapUv:Wt&&f(g.anisotropyMap.channel),clearcoatMapUv:T&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(g.sheenRoughnessMap.channel),specularMapUv:$&&f(g.specularMap.channel),specularColorMapUv:Mt&&f(g.specularColorMap.channel),specularIntensityMapUv:Dt&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:j&&f(g.thicknessMap.channel),alphaMapUv:gt&&f(g.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Oe||Mn),vertexNormals:!!Y.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(Ot||gt),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Y.attributes.normal===void 0&&Oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ot&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===Le,decodeVideoTextureEmissive:qe&&g.emissiveMap.isVideoTexture===!0&&xe.getTransfer(g.emissiveMap.colorSpace)===Le,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ai,flipSided:g.side===fn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Yt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&g.extensions.multiDraw===!0||Ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Q.vertexUv1s=l.has(1),Q.vertexUv2s=l.has(2),Q.vertexUv3s=l.has(3),l.clear(),Q}function v(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let B in g.defines)w.push(B),w.push(g.defines[B]);return g.isRawShaderMaterial===!1&&(x(w,g),m(w,g)),w.push(g.customProgramCacheKey),w.join()}function x(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let w=u[g.type],B;if(w){let I=Ri[w];B=Ed.clone(I.uniforms)}else B=g.uniforms;return B}function C(g,w){let B=h.get(w);return B!==void 0?++B.usedTimes:(B=new a_(i,w,g,s),c.push(B),h.set(w,B)),B}function A(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:C,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:S}}function u_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,v,x,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:x,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=o(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=x,M.group=m),t++,M}function l(u,f,p,v,x,m,M){M.reversedDepth===!0&&(x=-x);let C=a(u,f,p,v,x,m);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):e.push(C)}function c(u,f,p,v,x,m){let M=a(u,f,p,v,x,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||d_),n.length>1&&n.sort(f||Yd),s.length>1&&s.sort(f||Yd)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function f_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qd,i.set(n,[o])):s>=r.length?(o=new qd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new jt};break;case"SpotLight":e={position:new D,direction:new D,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g_=0;function x_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function __(i){let t=new p_,e=m_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ee,o=new Ee;function a(c){let h=0,d=0,u=0,f=0,p=0,v=0,x=0,m=0,M=0,C=0,A=0,E=0,S=0,g=0,w=0,B=0;c.sort(x_);for(let H=0,W=c.length;H<W;H++){let O=c[H],Y=O.color,J=O.intensity,it=O.distance,Z=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ds?Z=O.shadow.map.texture:Z=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=Y.r*J,d+=Y.g*J,u+=Y.b*J;else if(O.isSunLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let tt=O.shadow,ot=e.get(O);ot.shadowIntensity=tt.intensity,ot.shadowBias=tt.bias,ot.shadowNormalBias=tt.normalBias,ot.shadowRadius=tt.radius,ot.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=ot,n.sunShadowMap[p]=Z;let xt=tt.getViewportCount();for(let It=0;It<xt;It++)n.sunShadowMatrix[v+It]=tt.getMatrix(It),n.sunShadowCascade[v+It]=tt._cascadeData[It];v+=xt,p++}n.sun[f]=at,f++}else if(O.isDirectionalLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let tt=O.shadow,ot=e.get(O);ot.shadowIntensity=tt.intensity,ot.shadowBias=tt.bias,ot.shadowNormalBias=tt.normalBias,ot.shadowRadius=tt.radius,ot.shadowMapSize=tt.mapSize,n.directionalShadow[x]=ot,n.directionalShadowMap[x]=Z,n.directionalShadowMatrix[x]=O.shadow.matrix,E++}n.directional[x]=at,x++}else if(O.isSpotLight){let at=t.get(O);at.position.setFromMatrixPosition(O.matrixWorld),at.color.copy(Y).multiplyScalar(J),at.distance=it,at.coneCos=Math.cos(O.angle),at.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),at.decay=O.decay,n.spot[M]=at;let tt=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,tt.updateMatrices(O),O.castShadow&&B++),n.spotLightMatrix[M]=tt.matrix,O.castShadow){let ot=e.get(O);ot.shadowIntensity=tt.intensity,ot.shadowBias=tt.bias,ot.shadowNormalBias=tt.normalBias,ot.shadowRadius=tt.radius,ot.shadowMapSize=tt.mapSize,n.spotShadow[M]=ot,n.spotShadowMap[M]=Z,g++}M++}else if(O.isRectAreaLight){let at=t.get(O);at.color.copy(Y).multiplyScalar(J),at.halfWidth.set(O.width*.5,0,0),at.halfHeight.set(0,O.height*.5,0),n.rectArea[C]=at,C++}else if(O.isPointLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),at.distance=O.distance,at.decay=O.decay,O.castShadow){let tt=O.shadow,ot=e.get(O);ot.shadowIntensity=tt.intensity,ot.shadowBias=tt.bias,ot.shadowNormalBias=tt.normalBias,ot.shadowRadius=tt.radius,ot.shadowMapSize=tt.mapSize,ot.shadowCameraNear=tt.camera.near,ot.shadowCameraFar=tt.camera.far,n.pointShadow[m]=ot,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=O.shadow.matrix,S++}n.point[m]=at,m++}else if(O.isHemisphereLight){let at=t.get(O);at.skyColor.copy(O.color).multiplyScalar(J),at.groundColor.copy(O.groundColor).multiplyScalar(J),n.hemi[A]=at,A++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==x||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==C||I.hemiLength!==A||I.numSunShadows!==p||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==g||I.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=x,n.spot.length=M,n.rectArea.length=C,n.point.length=m,n.hemi.length=A,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-B,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=B,I.sunLength=f,I.directionalLength=x,I.pointLength=m,I.spotLength=M,I.rectAreaLength=C,I.hemiLength=A,I.numSunShadows=p,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=g,I.numSpotMaps=w,n.version=g_++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,x=0,m=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let A=c[M];if(A.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(m),d++}else if(A.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(A.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(A.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(A.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Zd(i){let t=new __(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function y_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zd(i),t.set(s,[a])):r>=o.length?(a=new Zd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`,M_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],A_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Kd=new Ee,Fo=new D,Dh=new D;function S_(i,t,e){let n=new ts,s=new _t,r=new _t,o=new He,a=new _r,l=new Ga,c={},h=e.maxTextureSize,d={[hs]:fn,[fn]:hs,[Ai]:Ai},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:v_,fragmentShader:b_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new en;p.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xt(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let m=this.type;this.render=function(S,g,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===Yu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let B=i.getRenderTarget(),I=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Si),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=m!==this.type;O&&g.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(J=>J.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,J=S.length;Y<J;Y++){let it=S[Y],Z=it.shadow;if(Z===void 0){Jt("WebGLShadowMap:",it,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let at=Z.getFrameExtents();s.multiply(at),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,Z.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=tt,Z.map===null||O===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===br){if(it.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new _n(s.x,s.y,{format:ds,type:Zn,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),Z.map.texture.name=it.name+".shadowMap",Z.map.depthTexture=new hi(s.x,s.y,Cn),Z.map.depthTexture.name=it.name+".shadowMapDepth",Z.map.depthTexture.format=_i,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ue,Z.map.depthTexture.magFilter=Ue}else it.isPointLight?(Z.map=new Us(s.x),Z.map.depthTexture=new lo(s.x,qn)):(Z.map=new _n(s.x,s.y),Z.map.depthTexture=new hi(s.x,s.y,qn)),Z.map.depthTexture.name=it.name+".shadowMap",Z.map.depthTexture.format=_i,this.type===Ps?(Z.map.depthTexture.compareFunction=tt?mh:ph,Z.map.depthTexture.minFilter=Tn,Z.map.depthTexture.magFilter=Tn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ue,Z.map.depthTexture.magFilter=Ue);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ot=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();it.isPointLight!==!0&&Z.updateMatrices(it,w);let xt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:w.layers;for(let It=0;It<ot;It++){let he=Z.getCamera(It);if(it.isPointLight){let q=Z.camera,et=Z.matrix,Lt=it.distance||q.far;Lt!==q.far&&(q.far=Lt,q.updateProjectionMatrix()),Fo.setFromMatrixPosition(it.matrixWorld),q.position.copy(Fo),Dh.copy(q.position),Dh.add(M_[It]),q.up.copy(A_[It]),q.lookAt(Dh),q.updateMatrixWorld(),et.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Kd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Kd,q.coordinateSystem,q.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,It),i.clear();else{It===0&&(i.setRenderTarget(Z.map),i.clear());let q=Z.getViewport(It);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),W.viewport(o)}n=Z.getFrustum(It),A(g,w,he,it,xt,this.type)}Z.isPointLightShadow!==!0&&this.type===br&&M(Z,w),Z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(B,I,H)};function M(S,g){let w=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:ds,type:Zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,w,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,w,f,v,null)}function C(S,g,w,B){let I=null,H=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(H!==void 0)I=H;else if(I=w.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=I.uuid,O=g.uuid,Y=c[W];Y===void 0&&(Y={},c[W]=Y);let J=Y[O];J===void 0&&(J=I.clone(),Y[O]=J,g.addEventListener("dispose",E)),I=J}if(I.visible=g.visible,I.wireframe=g.wireframe,B===br?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:d[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let W=i.properties.get(I);W.light=w}return I}function A(S,g,w,B,I,H){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&H===br)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let Y=t.update(S),J=S.material;if(Array.isArray(J)){let it=Y.groups;for(let Z=0,at=it.length;Z<at;Z++){let tt=it[Z],ot=J[tt.materialIndex];if(ot&&ot.visible){let xt=C(S,ot,B,H);S.onBeforeShadow(i,S,g,w,Y,xt,tt),i.renderBufferDirect(w,null,Y,xt,S,tt),S.onAfterShadow(i,S,g,w,Y,xt,tt)}}}else if(J.visible){let it=C(S,J,B,H);S.onBeforeShadow(i,S,g,w,Y,it,null),i.renderBufferDirect(w,null,Y,it,S,null),S.onAfterShadow(i,S,g,w,Y,it,null)}}let O=S.children;for(let Y=0,J=O.length;Y<J;Y++)A(O[Y],g,w,B,I,H)}function E(S){S.target.removeEventListener("dispose",E);for(let w in c){let B=c[w],I=S.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}function w_(i,t){function e(){let P=!1,j=new He,ct=null,gt=new He(0,0,0,0);return{setMask:function(At){ct!==At&&!P&&(i.colorMask(At,At,At,At),ct=At)},setLocked:function(At){P=At},setClear:function(At,yt,Yt,lt,ne){ne===!0&&(At*=lt,yt*=lt,Yt*=lt),j.set(At,yt,Yt,lt),gt.equals(j)===!1&&(i.clearColor(At,yt,Yt,lt),gt.copy(j))},reset:function(){P=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ct=null,gt=null,At=null;return{setReversed:function(yt){if(j!==yt){let Yt=t.get("EXT_clip_control");yt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),j=yt;let lt=At;At=null,this.setClear(lt)}},getReversed:function(){return j},setTest:function(yt){yt?Et(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(yt){ct!==yt&&!P&&(i.depthMask(yt),ct=yt)},setFunc:function(yt){if(j&&(yt=Ad[yt]),gt!==yt){switch(yt){case Sa:i.depthFunc(i.NEVER);break;case sr:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=yt}},setLocked:function(yt){P=yt},setClear:function(yt){At!==yt&&(At=yt,j&&(yt=1-yt),i.clearDepth(yt))},reset:function(){P=!1,ct=null,gt=null,At=null,j=!1}}}function s(){let P=!1,j=null,ct=null,gt=null,At=null,yt=null,Yt=null,lt=null,ne=null;return{setTest:function(Q){P||(Q?Et(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Q){j!==Q&&!P&&(i.stencilMask(Q),j=Q)},setFunc:function(Q,St,te){(ct!==Q||gt!==St||At!==te)&&(i.stencilFunc(Q,St,te),ct=Q,gt=St,At=te)},setOp:function(Q,St,te){(yt!==Q||Yt!==St||lt!==te)&&(i.stencilOp(Q,St,te),yt=Q,Yt=St,lt=te)},setLocked:function(Q){P=Q},setClear:function(Q){ne!==Q&&(i.clearStencil(Q),ne=Q)},reset:function(){P=!1,j=null,ct=null,gt=null,At=null,yt=null,Yt=null,lt=null,ne=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,x=!1,m=null,M=null,C=null,A=null,E=null,S=null,g=null,w=new jt(0,0,0),B=0,I=!1,H=null,W=null,O=null,Y=null,J=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,at=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Z=at>=1):tt.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Z=at>=2);let ot=null,xt={},It=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),q=new He().fromArray(It),et=new He().fromArray(he);function Lt(P,j,ct,gt){let At=new Uint8Array(4),yt=i.createTexture();i.bindTexture(P,yt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<ct;Yt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(j+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return yt}let Gt={};Gt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Et(i.DEPTH_TEST),o.setFunc(rr),Oe(!1),On(Zc),Et(i.CULL_FACE),Fe(Si);function Et(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function $t(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ye(P,j){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(i.bindFramebuffer(P,j),u[P]=j,!0)}function Ot(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ve(P,j){let ct=p,gt=!1;if(P){ct=f.get(j),ct===void 0&&(ct=[],f.set(j,ct));let At=P.textures;if(ct.length!==At.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Yt=At.length;yt<Yt;yt++)ct[yt]=i.COLOR_ATTACHMENT0+yt;ct.length=At.length,gt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ct)}function be(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let fe={[Ls]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};fe[Ku]=i.MIN,fe[Ju]=i.MAX;let Se={[Qu]:i.ZERO,[il]:i.ONE,[ju]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[td]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[ed]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(P,j,ct,gt,At,yt,Yt,lt,ne,Q){if(P===Si){x===!0&&($t(i.BLEND),x=!1);return}if(x===!1&&(Et(i.BLEND),x=!0),P!==nl){if(P!==m||Q!==I){if((M!==Ls||E!==Ls)&&(i.blendEquation(i.FUNC_ADD),M=Ls,E=Ls),Q)switch(P){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFunc(i.ONE,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",P);break}else switch(P){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",P);break}C=null,A=null,S=null,g=null,w.set(0,0,0),B=0,m=P,I=Q}return}At=At||j,yt=yt||ct,Yt=Yt||gt,(j!==M||At!==E)&&(i.blendEquationSeparate(fe[j],fe[At]),M=j,E=At),(ct!==C||gt!==A||yt!==S||Yt!==g)&&(i.blendFuncSeparate(Se[ct],Se[gt],Se[yt],Se[Yt]),C=ct,A=gt,S=yt,g=Yt),(lt.equals(w)===!1||ne!==B)&&(i.blendColor(lt.r,lt.g,lt.b,ne),w.copy(lt),B=ne),m=P,I=!1}function hn(P,j){P.side===Ai?$t(i.CULL_FACE):Et(i.CULL_FACE);let ct=P.side===fn;j&&(ct=!ct),Oe(ct),P.blending===Mr&&P.transparent===!1?Fe(Si):Fe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let gt=P.stencilWrite;a.setTest(gt),gt&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(P){H!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),H=P)}function On(P){P!==Wu?(Et(i.CULL_FACE),P!==W&&(P===Zc?i.cullFace(i.BACK):P===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),W=P}function qe(P){P!==O&&(Z&&i.lineWidth(P),O=P)}function pn(P,j,ct){P?(Et(i.POLYGON_OFFSET_FILL),(Y!==j||J!==ct)&&(Y=j,J=ct,o.getReversed()&&(j=-j,ct=-ct),i.polygonOffset(j,ct))):$t(i.POLYGON_OFFSET_FILL)}function Ze(P){P?Et(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function Mn(P){P===void 0&&(P=i.TEXTURE0+it-1),ot!==P&&(i.activeTexture(P),ot=P)}function z(P,j,ct){ct===void 0&&(ot===null?ct=i.TEXTURE0+it-1:ct=ot);let gt=xt[ct];gt===void 0&&(gt={type:void 0,texture:void 0},xt[ct]=gt),(gt.type!==P||gt.texture!==j)&&(ot!==ct&&(i.activeTexture(ct),ot=ct),i.bindTexture(P,j||Gt[P]),gt.type=P,gt.texture=j)}function Pn(){let P=xt[ot];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function ft(){try{i.texSubImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function _(){try{i.texStorage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function V(){try{i.texImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function ht(){try{i.texImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function st(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function vt(P,j){d[P]!==j&&(i.pixelStorei(P,j),d[P]=j)}function pt(P){q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),q.copy(P))}function nt(P){et.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),et.copy(P))}function $(P,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let gt=ct.get(P);gt===void 0&&(gt=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,gt,gt),ct.set(P,gt))}function Mt(P,j,ct){let At=c.get(j).get(P);l[At]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ct),l[At]=ct)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ot=null,xt={},u={},l={},f=new WeakMap,p=[],v=null,x=!1,m=null,M=null,C=null,A=null,E=null,S=null,g=null,w=new jt(0,0,0),B=0,I=!1,H=null,W=null,O=null,Y=null,J=null,q.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Et,disable:$t,bindFramebuffer:Ye,getBoundFramebuffer:Ot,drawBuffers:ve,useProgram:be,setBlending:Fe,setMaterial:hn,setFlipSided:Oe,setCullFace:On,setLineWidth:qe,setPolygonOffset:pn,setScissorTest:Ze,activeTexture:Mn,bindTexture:z,unbindTexture:Pn,compressedTexImage2D:pe,compressedTexImage3D:we,texImage2D:V,texImage3D:ht,pixelStorei:vt,getParameter:st,updateUBOMapping:$,uniformBlockBinding:Mt,texStorage2D:T,texStorage3D:_,texSubImage2D:ft,texSubImage3D:Ke,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Wt,scissor:pt,viewport:nt,reset:Dt}}function E_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(T=>p.delete(T)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return x?new OffscreenCanvas(T,_):to("canvas")}function M(T,_,V){let ht=1,st=Wt(T);if((st.width>V||st.height>V)&&(ht=V/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let vt=Math.floor(ht*st.width),pt=Math.floor(ht*st.height);u===void 0&&(u=m(vt,pt));let nt=_?m(vt,pt):u;return nt.width=vt,nt.height=pt,nt.getContext("2d").drawImage(T,0,0,vt,pt),Jt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+vt+"x"+pt+")."),nt}else return"data"in T&&Jt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function C(T){return T.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function A(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,_,V,ht,st,vt=!1){if(T!==null){if(i[T]!==void 0)return i[T];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt;ht&&(pt=t.get("EXT_texture_norm16"),pt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=_;if(_===i.RED&&(V===i.FLOAT&&(nt=i.R32F),V===i.HALF_FLOAT&&(nt=i.R16F),V===i.UNSIGNED_BYTE&&(nt=i.R8),V===i.UNSIGNED_SHORT&&pt&&(nt=pt.R16_EXT),V===i.SHORT&&pt&&(nt=pt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.R8UI),V===i.UNSIGNED_SHORT&&(nt=i.R16UI),V===i.UNSIGNED_INT&&(nt=i.R32UI),V===i.BYTE&&(nt=i.R8I),V===i.SHORT&&(nt=i.R16I),V===i.INT&&(nt=i.R32I)),_===i.RG&&(V===i.FLOAT&&(nt=i.RG32F),V===i.HALF_FLOAT&&(nt=i.RG16F),V===i.UNSIGNED_BYTE&&(nt=i.RG8),V===i.UNSIGNED_SHORT&&pt&&(nt=pt.RG16_EXT),V===i.SHORT&&pt&&(nt=pt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RG8UI),V===i.UNSIGNED_SHORT&&(nt=i.RG16UI),V===i.UNSIGNED_INT&&(nt=i.RG32UI),V===i.BYTE&&(nt=i.RG8I),V===i.SHORT&&(nt=i.RG16I),V===i.INT&&(nt=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),V===i.UNSIGNED_INT&&(nt=i.RGB32UI),V===i.BYTE&&(nt=i.RGB8I),V===i.SHORT&&(nt=i.RGB16I),V===i.INT&&(nt=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),V===i.UNSIGNED_INT&&(nt=i.RGBA32UI),V===i.BYTE&&(nt=i.RGBA8I),V===i.SHORT&&(nt=i.RGBA16I),V===i.INT&&(nt=i.RGBA32I)),_===i.RGB&&(V===i.UNSIGNED_SHORT&&pt&&(nt=pt.RGB16_EXT),V===i.SHORT&&pt&&(nt=pt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),_===i.RGBA){let $=vt?$r:xe.getTransfer(st);V===i.FLOAT&&(nt=i.RGBA32F),V===i.HALF_FLOAT&&(nt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(nt=$===Le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&pt&&(nt=pt.RGBA16_EXT),V===i.SHORT&&pt&&(nt=pt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function g(T,_){let V;return T?_===null||_===qn||_===Ds?V=i.DEPTH24_STENCIL8:_===Cn?V=i.DEPTH32F_STENCIL8:_===Ar&&(V=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===qn||_===Ds?V=i.DEPTH_COMPONENT24:_===Cn?V=i.DEPTH_COMPONENT32F:_===Ar&&(V=i.DEPTH_COMPONENT16),V}function w(T,_){return C(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ue&&T.minFilter!==Tn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function B(T){let _=new WeakRef(T);n.get(T).__ref=_,p.add(_),v.register(T,_,_)}function I(T){let _=n.get(T).__ref;_!==void 0&&(p.delete(_),v.unregister(_))}function H(T){O(T.target)}function W(T){Y(T.target)}function O(T){T.removeEventListener("dispose",H),I(T),it(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function Y(T){T.removeEventListener("dispose",W),I(T),at(T)}function J(){for(let T of p){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?Y(_):O(_))}p.clear(),d.clear()}function it(T){let _=n.get(T);if(_.__webglInit===void 0)return;let V=T.source,ht=f.get(V);if(ht){let st=ht[_.__cacheKey];st.usedTimes--,st.usedTimes===0&&Z(T),Object.keys(ht).length===0&&f.delete(V)}n.remove(T)}function Z(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let V=T.source,ht=f.get(V);delete ht[_.__cacheKey],o.memory.textures--}function at(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&O(V),T.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(_.__webglFramebuffer[st]))for(let vt=0;vt<_.__webglFramebuffer[st].length;vt++)i.deleteFramebuffer(_.__webglFramebuffer[st][vt]);else i.deleteFramebuffer(_.__webglFramebuffer[st]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[st])}else{if(Array.isArray(_.__webglFramebuffer))for(let st=0;st<_.__webglFramebuffer.length;st++)i.deleteFramebuffer(_.__webglFramebuffer[st]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let st=0;st<_.__webglColorRenderbuffer.length;st++)_.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[st]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ht=T.textures;for(let st=0,vt=ht.length;st<vt;st++){let pt=n.get(ht[st]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(ht[st])}n.remove(T)}let tt=0;function ot(){tt=0}function xt(){return tt}function It(T){tt=T}function he(){let T=tt;return T>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,T}function q(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function et(T,_){let V=n.get(T);if(T.isVideoTexture&&Ke(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let ht=T.image;if(ht===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(V,T,_);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function Lt(T,_){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Fe(V,T,_);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function Gt(T,_){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Fe(V,T,_);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function Et(T,_){let V=n.get(T);if(T.version>0&&V.__version!==T.version){hn(V,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let $t={[or]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Ye={[Ue]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[rh]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[ud]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Ot={[md]:i.NEVER,[gh]:i.ALWAYS,[gd]:i.LESS,[ph]:i.LEQUAL,[xd]:i.EQUAL,[mh]:i.GEQUAL,[_d]:i.GREATER,[yd]:i.NOTEQUAL};function ve(T,_){let V=_.magFilter,ht=_.minFilter;if(_.type===Cn&&_.format!==_i&&_.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((V!==Ue||ht!==Ue&&ht!==rl)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ue,ht=ht!==Ue&&ht!==Tn&&_.mipmaps.length>0?rl:Ue),i.texParameteri(T,i.TEXTURE_WRAP_S,$t[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,$t[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,$t[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ye[V]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ye[ht]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ot[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ue||_.minFilter!==rh&&_.minFilter!==ki||_.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function be(T,_){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",H),B(_));let ht=_.source,st=f.get(ht);st===void 0&&(st={},f.set(ht,st));let vt=q(_);if(vt!==T.__cacheKey){st[vt]===void 0&&(st[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[vt].usedTimes++;let pt=st[T.__cacheKey];pt!==void 0&&(st[T.__cacheKey].usedTimes--,pt.usedTimes===0&&Z(_)),T.__cacheKey=vt,T.__webglTexture=st[vt].texture}return V}function fe(T,_,V){return Math.floor(Math.floor(T/V)/_)}function Se(T,_,V,ht){let vt=T.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,V,ht,_.data);else{vt.sort((Dt,P)=>Dt.start-P.start);let pt=0;for(let Dt=1;Dt<vt.length;Dt++){let P=vt[pt],j=vt[Dt],ct=P.start+P.count,gt=fe(j.start,_.width,4),At=fe(P.start,_.width,4);j.start<=ct+1&&gt===At&&fe(j.start+j.count-1,_.width,4)===gt?P.count=Math.max(P.count,j.start+j.count-P.start):(++pt,vt[pt]=j)}vt.length=pt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Dt=0,P=vt.length;Dt<P;Dt++){let j=vt[Dt],ct=Math.floor(j.start/4),gt=Math.ceil(j.count/4),At=ct%_.width,yt=Math.floor(ct/_.width),Yt=gt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,At,yt,Yt,lt,V,ht,_.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function Fe(T,_,V){let ht=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ht=i.TEXTURE_3D);let st=be(T,_),vt=_.source;e.bindTexture(ht,T.__webglTexture,i.TEXTURE0+V);let pt=n.get(vt);if(vt.version!==pt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let lt=xe.getPrimaries(xe.workingColorSpace),ne=_.colorSpace===Hi?null:xe.getPrimaries(_.colorSpace),Q=_.colorSpace===Hi||lt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let $=M(_.image,!1,s.maxTextureSize);$=Vt(_,$);let Mt=r.convert(_.format,_.colorSpace),Dt=r.convert(_.type),P=S(_.internalFormat,Mt,Dt,_.normalized,_.colorSpace,_.isVideoTexture);ve(ht,_);let j,ct=_.mipmaps,gt=_.isVideoTexture!==!0,At=pt.__version===void 0||st===!0,yt=vt.dataReady,Yt=w(_,$);if(_.isDepthTexture)P=g(_.format===Ei,_.type),At&&(gt?e.texStorage2D(i.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,Mt,Dt,null));else if(_.isDataTexture)if(ct.length>0){gt&&At&&e.texStorage2D(i.TEXTURE_2D,Yt,P,ct[0].width,ct[0].height);for(let lt=0,ne=ct.length;lt<ne;lt++)j=ct[lt],gt?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,Mt,Dt,j.data):e.texImage2D(i.TEXTURE_2D,lt,P,j.width,j.height,0,Mt,Dt,j.data);_.generateMipmaps=!1}else gt?(At&&e.texStorage2D(i.TEXTURE_2D,Yt,P,$.width,$.height),yt&&Se(_,$,Mt,Dt)):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,Mt,Dt,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){gt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,P,ct[0].width,ct[0].height,$.depth);for(let lt=0,ne=ct.length;lt<ne;lt++)if(j=ct[lt],_.format!==di)if(Mt!==null)if(gt){if(yt)if(_.layerUpdates.size>0){let Q=Eh(j.width,j.height,_.format,_.type);for(let St of _.layerUpdates){let te=j.data.subarray(St*Q/j.data.BYTES_PER_ELEMENT,(St+1)*Q/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,j.width,j.height,1,Mt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,$.depth,Mt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,P,j.width,j.height,$.depth,0,j.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,$.depth,Mt,Dt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,P,j.width,j.height,$.depth,0,Mt,Dt,j.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{gt&&At&&e.texStorage2D(i.TEXTURE_2D,Yt,P,ct[0].width,ct[0].height);for(let lt=0,ne=ct.length;lt<ne;lt++)j=ct[lt],_.format!==di?Mt!==null?gt?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,P,j.width,j.height,0,j.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,Mt,Dt,j.data):e.texImage2D(i.TEXTURE_2D,lt,P,j.width,j.height,0,Mt,Dt,j.data)}else if(_.isDataArrayTexture)if(gt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,P,$.width,$.height,$.depth),yt)if(_.layerUpdates.size>0){let lt=Eh($.width,$.height,_.format,_.type);for(let ne of _.layerUpdates){let Q=$.data.subarray(ne*lt/$.data.BYTES_PER_ELEMENT,(ne+1)*lt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,$.width,$.height,1,Mt,Dt,Q)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Mt,Dt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,Mt,Dt,$.data);else if(_.isData3DTexture)gt?(At&&e.texStorage3D(i.TEXTURE_3D,Yt,P,$.width,$.height,$.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Mt,Dt,$.data)):e.texImage3D(i.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,Mt,Dt,$.data);else if(_.isFramebufferTexture){if(At)if(gt)e.texStorage2D(i.TEXTURE_2D,Yt,P,$.width,$.height);else{let lt=$.width,ne=$.height;for(let Q=0;Q<Yt;Q++)e.texImage2D(i.TEXTURE_2D,Q,P,lt,ne,0,Mt,Dt,null),lt>>=1,ne>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==lt){lt.appendChild($),d.add(_),lt.onpaint=te=>{let Be=te.changedElements;for(let un of d)Be.includes(un.image)&&(un.needsUpdate=!0)},lt.requestPaint();return}let ne;try{ne=lt.getElementImageDefaultSize($)}catch(te){if(te.name!=="InvalidStateError")throw te;lt.requestPaint();return}let Q=Math.ceil(ne.width),St=Math.ceil(ne.height);if(Q===0||St===0)return;(At||T.__width!==Q||T.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Q,St,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Q,T.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Q,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(gt&&At){let lt=Wt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Yt,P,lt.width,lt.height)}for(let lt=0,ne=ct.length;lt<ne;lt++)j=ct[lt],gt?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Mt,Dt,j):e.texImage2D(i.TEXTURE_2D,lt,P,Mt,Dt,j);_.generateMipmaps=!1}else if(gt){if(At){let lt=Wt($);e.texStorage2D(i.TEXTURE_2D,Yt,P,lt.width,lt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Dt,$)}else e.texImage2D(i.TEXTURE_2D,0,P,Mt,Dt,$);C(_)&&_.mipmapsAutoUpdate===!0&&A(ht),pt.__version=vt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function hn(T,_,V){if(_.image.length!==6)return;let ht=be(T,_),st=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let vt=n.get(st);if(st.version!==vt.__version||ht===!0){e.activeTexture(i.TEXTURE0+V);let pt=xe.getPrimaries(xe.workingColorSpace),nt=_.colorSpace===Hi?null:xe.getPrimaries(_.colorSpace),$=_.colorSpace===Hi||pt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Mt=_.isCompressedTexture||_.image[0].isCompressedTexture,Dt=_.image[0]&&_.image[0].isDataTexture,P=[];for(let St=0;St<6;St++)!Mt&&!Dt?P[St]=M(_.image[St],!0,s.maxCubemapSize):P[St]=Dt?_.image[St].image:_.image[St],P[St]=Vt(_,P[St]);let j=P[0],ct=r.convert(_.format,_.colorSpace),gt=r.convert(_.type),At=S(_.internalFormat,ct,gt,_.normalized,_.colorSpace),yt=_.isVideoTexture!==!0,Yt=vt.__version===void 0||ht===!0,lt=st.dataReady,ne=w(_,j);ve(i.TEXTURE_CUBE_MAP,_);let Q;if(_.isDepthTexture){if(At=g(_.format===Ei,_.type),Yt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,j.width,j.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,At,j.width,j.height,0,ct,gt,null)}else if(Mt){yt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,At,j.width,j.height);for(let St=0;St<6;St++){Q=P[St].mipmaps;for(let te=0;te<Q.length;te++){let Be=Q[te];_.format!==di?ct!==null?yt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,0,0,Be.width,Be.height,ct,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,At,Be.width,Be.height,0,Be.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,0,0,Be.width,Be.height,ct,gt,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,At,Be.width,Be.height,0,ct,gt,Be.data)}}}else{if(Q=_.mipmaps,yt&&Yt){Q.length>0&&ne++;let St=Wt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,At,St.width,St.height)}for(let St=0;St<6;St++)if(Dt){yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,P[St].width,P[St].height,ct,gt,P[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,At,P[St].width,P[St].height,0,ct,gt,P[St].data);for(let te=0;te<Q.length;te++){let un=Q[te].image[St].image;yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,0,0,un.width,un.height,ct,gt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,At,un.width,un.height,0,ct,gt,un.data)}}else{yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ct,gt,P[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,At,ct,gt,P[St]);for(let te=0;te<Q.length;te++){let Be=Q[te];yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,0,0,ct,gt,Be.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,At,ct,gt,Be.image[St])}}}C(_)&&_.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),vt.__version=st.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Oe(T,_,V,ht,st,vt){let pt=r.convert(V.format,V.colorSpace),nt=r.convert(V.type),$=S(V.internalFormat,pt,nt,V.normalized,V.colorSpace),Mt=n.get(_),Dt=n.get(V);if(Dt.__renderTarget=_,!Mt.__hasExternalTextures){let P=Math.max(1,_.width>>vt),j=Math.max(1,_.height>>vt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,vt,$,P,j,_.depth,0,pt,nt,null):e.texImage2D(st,vt,$,P,j,0,pt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ft(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,st,Dt.__webglTexture,0,we(_)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,st,Dt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function On(T,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let ht=_.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,vt=g(_.stencilBuffer,st),pt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(_),vt,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(_),vt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,vt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,T)}else{let ht=_.textures;for(let st=0;st<ht.length;st++){let vt=ht[st],pt=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),$=S(vt.internalFormat,pt,nt,vt.normalized,vt.colorSpace);ft(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(_),$,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(_),$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(T,_,V){let ht=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(_.depthTexture);st.__renderTarget=_;let vt=ht?_.depthTexture.image[0]:_.depthTexture.image;(!st.__webglTexture||vt.width!==_.width||vt.height!==_.height)&&(vt.width=_.width,vt.height=_.height,_.depthTexture.needsUpdate=!0),ht?Et(_.depthTexture,0):et(_.depthTexture,0);let pt=st.__webglTexture,nt=we(_),$=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Mt=_.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===_i)ft(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,$,pt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,$,pt,0);else if(_.depthTexture.format===Ei)ft(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,$,pt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,$,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(T){let _=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let ht=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ht){let st=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),_.__depthDisposeCallback=st}_.__boundDepthTexture=ht}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(V)for(let ht=0;ht<6;ht++)qe(_.__webglFramebuffer[ht],T,ht);else T.texture.mipmaps.length>0?qe(_.__webglFramebuffer[0],T,0):qe(_.__webglFramebuffer,T,0);else if(V){_.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ht]),_.__webglDepthbuffer[ht]===void 0)_.__webglDepthbuffer[ht]=i.createRenderbuffer(),On(_.__webglDepthbuffer[ht],T,!1);else{let st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=_.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,vt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),On(_.__webglDepthbuffer,T,!1);else{let st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(T,_,V){let ht=n.get(T);_!==void 0&&Oe(ht.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&pn(T)}function Mn(T){let _=T.texture,V=n.get(T),ht=n.get(_);T.addEventListener("dispose",W),B(T);let st=T.textures,vt=T.isWebGLCubeRenderTarget===!0,pt=st.length>1;if(pt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=_.version,o.memory.textures++),vt){V.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(_.mipmaps.length>0){V.__webglFramebuffer[nt]=[];for(let $=0;$<_.mipmaps.length;$++)V.__webglFramebuffer[nt][$]=i.createFramebuffer()}else V.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(_.mipmaps.length>0){V.__webglFramebuffer=[];for(let nt=0;nt<_.mipmaps.length;nt++)V.__webglFramebuffer[nt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(pt)for(let nt=0,$=st.length;nt<$;nt++){let Mt=n.get(st[nt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ft(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let $=st[nt];V.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[nt]);let Mt=r.convert($.format,$.colorSpace),Dt=r.convert($.type),P=S($.internalFormat,Mt,Dt,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),j=we(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,V.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),On(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),ve(i.TEXTURE_CUBE_MAP,_);for(let nt=0;nt<6;nt++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)Oe(V.__webglFramebuffer[nt][$],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,$);else Oe(V.__webglFramebuffer[nt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);C(_)?A(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let nt=0,$=st.length;nt<$;nt++){let Mt=st[nt],Dt=n.get(Mt),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Dt.__webglTexture),ve(P,Mt),Oe(V.__webglFramebuffer,T,Mt,i.COLOR_ATTACHMENT0+nt,P,0),C(Mt)&&A(P)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(nt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,ht.__webglTexture),ve(nt,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)Oe(V.__webglFramebuffer[$],T,_,i.COLOR_ATTACHMENT0,nt,$);else Oe(V.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,nt,0);C(_)?A(nt):_.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&pn(T)}function z(T){let _=T.textures;for(let V=0,ht=_.length;V<ht;V++){let st=_[V];if(C(st)&&st.mipmapsAutoUpdate===!0){let vt=E(T),pt=n.get(st).__webglTexture;e.bindTexture(vt,pt),A(vt),e.unbindTexture()}}}let Pn=[];function pe(T){if(T.samples>0){if(ft(T)===!1){let _=T.textures,V=T.width,ht=T.height,st=i.COLOR_BUFFER_BIT,vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(T),nt=_.length>1;if(nt)for(let Mt=0;Mt<_.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Mt=0;Mt<_.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Mt]);let Dt=n.get(_[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,V,ht,0,0,V,ht,st,i.NEAREST),l===!0&&(Pn.length=0,Pn.push(i.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Pn.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<_.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Mt]);let Dt=n.get(_[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function we(T){return Math.min(s.maxSamples,T.samples)}function ft(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ke(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Vt(T,_){let V=T.colorSpace,ht=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==ws&&V!==Hi&&(xe.getTransfer(V)===Le?(ht!==di||st!==Un)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",V)),_}function Wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=ot,this.getTextureUnits=xt,this.setTextureUnits=It,this.setTexture2D=et,this.setTexture2DArray=Lt,this.setTexture3D=Gt,this.setTextureCube=Et,this.rebindTextures=Ze,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=ft,this.dispose=J}function T_(i,t){function e(n,s=Hi){let r,o=xe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===ah)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===uh)return i.RGB;if(n===di)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===Ro||n===Co||n===Po||n===Io)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===_l||n===yl||n===vl||n===bl||n===Lo||n===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===_l)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Sl||n===wl||n===El||n===Tl||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Hl||n===Do||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",x=new Hh,m={},M=e.getContextAttributes(),C=null,A=null,E=[],S=[],g=new _t,w=null,B=null,I=new xn;I.viewport=new He;let H=new xn;H.viewport=new He;let W=[I,H],O=new tl,Y=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=E[q];return et===void 0&&(et=new ur,E[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=E[q];return et===void 0&&(et=new ur,E[q]=et),et.getGripSpace()},this.getHand=function(q){let et=E[q];return et===void 0&&(et=new ur,E[q]=et),et.getHandSpace()};function it(q){let et=S.indexOf(q.inputSource);if(et===-1)return;let Lt=E[et];Lt!==void 0&&(Lt.update(q.inputSource,q.frame,c||o),Lt.dispatchEvent({type:q.type,data:q.inputSource}))}function Z(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",at);for(let q=0;q<E.length;q++){let et=S[q];et!==null&&(S[q]=null,E[q].disconnect(et))}Y=null,J=null,x.reset();for(let q in m)delete m[q];if(t.setRenderTarget(C),f=null,u=null,d=null,s=null,A=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),B!==null){let q=B.camera;q.fov=B.fov,q.zoom=B.zoom,q.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",at),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,Et=null;M.depth&&(Et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=M.stencil?Ei:_i,Gt=M.stencil?Ds:qn);let $t={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new _n(u.textureWidth,u.textureHeight,{format:di,type:Un,depthTexture:new hi(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new _n(f.framebufferWidth,f.framebufferHeight,{format:di,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at(q){for(let et=0;et<q.removed.length;et++){let Lt=q.removed[et],Gt=S.indexOf(Lt);Gt>=0&&(S[Gt]=null,E[Gt].disconnect(Lt))}for(let et=0;et<q.added.length;et++){let Lt=q.added[et],Gt=S.indexOf(Lt);if(Gt===-1){for(let $t=0;$t<E.length;$t++)if($t>=S.length){S.push(Lt),Gt=$t;break}else if(S[$t]===null){S[$t]=Lt,Gt=$t;break}if(Gt===-1)break}let Et=E[Gt];Et&&Et.connect(Lt)}}function tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let et=q.near,Lt=q.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(Lt=x.depthFar)),O.near=H.near=I.near=et,O.far=H.far=I.far=Lt,(Y!==O.near||J!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,J=O.far),O.layers.mask=q.layers.mask|6,I.layers.mask=O.layers.mask&-5,H.layers.mask=O.layers.mask&-3;let Gt=q.parent,Et=O.cameras;tt(O,Gt);for(let $t=0;$t<Et.length;$t++)tt(Et[$t],Gt);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),B===null&&q.isPerspectiveCamera&&(B={camera:q,fov:q.fov,zoom:q.zoom}),ot(q,O,Gt)};function ot(q,et,Lt){Lt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(Lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=cr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(q){return m[q]};let xt=null;function It(q,et){if(h=et.getViewerPose(c||o),p=et,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let Gt=!1;Lt.length!==O.cameras.length&&(O.cameras.length=0,Gt=!0);for(let Ot=0;Ot<Lt.length;Ot++){let ve=Lt[Ot],be=null;if(f!==null)be=f.getViewport(ve);else{let Se=d.getViewSubImage(u,ve);be=Se.viewport,Ot===0&&(t.setRenderTargetTextures(A,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(A))}let fe=W[Ot];fe===void 0&&(fe=new xn,fe.layers.enable(Ot),fe.viewport=new He,W[Ot]=fe),fe.matrix.fromArray(ve.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ve.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(be.x,be.y,be.width,be.height),Ot===0&&(O.matrix.copy(fe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Gt===!0&&O.cameras.push(fe)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ot=d.getDepthInformation(Lt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(Ot,s.renderState)}if(Et&&Et.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Ot=0;Ot<Lt.length;Ot++){let ve=Lt[Ot].camera;if(ve){let be=m[ve];be||(be=new co,m[ve]=be);let fe=d.getCameraImage(ve);be.sourceTexture=fe}}}}for(let Lt=0;Lt<E.length;Lt++){let Gt=S[Lt],Et=E[Lt];Gt!==null&&Et!==void 0&&Et.update(Gt,et,c||o)}xt&&xt(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let he=new Jd;he.setAnimationLoop(It),this.setAnimationLoop=function(q){xt=q},this.dispose=function(){}}},P_=new Ee,af=new ee;af.set(-1,0,0,0,1,0,0,0,1);function I_(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Ah(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,M,C,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&f(x,m,A)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,M,C):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===fn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===fn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=t.get(m),C=M.envMap,A=M.envMapRotation;C&&(x.envMap.value=C,x.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(af),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,M,C){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=C*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let M=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,t,e,n){let s={},r={};function o(M,C){let A=C.program;n.uniformBlockBinding(M,A,s[M.id])}function a(M,C){let A=s[M.id];A===void 0&&(p(M),A=l(M),s[M.id]=A,M.addEventListener("dispose",x));let E=C.program;n.updateUBOMapping(M,E);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let C=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],A=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let S=0,g=A.length;S<g;S++){let w=A[S];if(Array.isArray(w))for(let B=0,I=w.length;B<I;B++)h(w[B],S,B,E);else h(w,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,C,A,E){if(u(M,C,A,E)===!0){let S=M.__offset,g=M.value;if(Array.isArray(g)){let w=0;for(let B=0;B<g.length;B++){let I=g[B],H=v(I,!0);d(I,M.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function d(M,C,A){typeof M=="number"||typeof M=="boolean"?C[A]=M:M.isMatrix3?(C[A]=M.elements[0],C[A+1]=M.elements[1],C[A+2]=M.elements[2],C[A+3]=0,C[A+4]=M.elements[3],C[A+5]=M.elements[4],C[A+6]=M.elements[5],C[A+7]=0,C[A+8]=M.elements[6],C[A+9]=M.elements[7],C[A+10]=M.elements[8],C[A+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-A),A):M.toArray(C,A)}function u(M,C,A,E){let S=M.value,g=C+"_"+A;if(Array.isArray(S)){E[g]===void 0&&(E[g]=[]);let w=E[g],B=!1;for(let I=0;I<S.length;I++)f(S[I],w,I)===!0&&(B=!0);return B}return f(S,E,g)}function f(M,C,A){if(C[A]===void 0)return typeof M=="number"||typeof M=="boolean"?C[A]=M:ArrayBuffer.isView(M)?C[A]=M.slice():C[A]=M.clone(),!0;{let E=C[A];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return C[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){let C=M.uniforms,A=0,E=16;for(let g=0,w=C.length;g<w;g++){let B=Array.isArray(C[g])?C[g]:[C[g]];for(let I=0,H=B.length;I<H;I++){let W=B[I],O=Array.isArray(W.value)?W.value:[W.value],Y=Array.isArray(C[g])||Array.isArray(W.value),J=A;for(let Z=0,at=O.length;Z<at;Z++){let tt=O[Z],ot=v(tt,Y),xt=A%E,It=xt%ot.boundary,he=xt+It;A+=It,he!==0&&E-he<ot.storage&&(A+=E-he),Z===0&&(J=A),A+=ot.storage}let it=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new it((A-J)/Float32Array.BYTES_PER_ELEMENT),W.__offset=J}}let S=A%E;return S>0&&(A+=E-S),M.__size=A,M.__cache={},this}function v(M,C){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function x(M){let C=M.target;C.removeEventListener("dispose",x),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var D_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function N_(){return Ti===null&&(Ti=new ro(D_,16,16,ds,Zn),Ti.name="DFG_LUT",Ti.minFilter=Tn,Ti.magFilter=Tn,Ti.wrapS=xi,Ti.wrapT=xi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Bo=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,x=new Set([dl,ul,hl]),m=new Set([Un,qn,Ar,Ds,al,ll]),M=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,g=[],w=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,H=!1,W=null,O=null,Y=null,J=null;this._outputColorSpace=je;let it=0,Z=0,at=null,tt=-1,ot=null,xt=new He,It=new He,he=null,q=new jt(0),et=0,Lt=e.width,Gt=e.height,Et=1,$t=null,Ye=null,Ot=new He(0,0,Lt,Gt),ve=new He(0,0,Lt,Gt),be=!1,fe=new ts,Se=new Ua,Fe=!1,hn=!1,Oe=new Ee,On=new D,qe=new He,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Mn(){return at===null?Et:1}let z=n;function Pn(y,N){return e.getContext(y,N)}let pe,we,ft,Ke,Vt,Wt,T,_,V,ht,st,vt,pt,nt,$,Mt,Dt,P,j,ct,gt,At,yt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Q,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let N="webgl2";if(z=Pn(N,y),z===null)throw Pn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(y){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Kt("WebGLRenderer: "+y.message),y}function Yt(){pe=new X0(z),pe.init(),gt=new T_(z,pe),we=new N0(z,pe,t,gt),ft=new w_(z,pe),we.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),O=z.createFramebuffer(),Y=z.createFramebuffer(),J=z.createFramebuffer(),Ke=new Z0(z),Vt=new u_,Wt=new E_(z,pe,ft,Vt,we,gt,Ke),T=new W0(I),_=new qp(z),At=new L0(z,_),V=new Y0(z,_,Ke,At),ht=new J0(z,V,_,At,Ke),P=new K0(z,we,Wt),$=new U0(Vt),st=new h_(I,T,pe,we,At,$),vt=new I_(I,Vt),pt=new f_,nt=new y_(pe),Dt=new I0(I,T,ft,ht,p,l),Mt=new S_(I,ht,we),yt=new L_(z,Ke,we,ft),j=new D0(z,pe,Ke),ct=new q0(z,pe,Ke),Ke.programs=st.programs,I.capabilities=we,I.extensions=pe,I.properties=Vt,I.renderLists=pt,I.shadowMap=Mt,I.state=ft,I.info=Ke}v!==Un&&(B=new j0(v,e.width,e.height,a,s,r));let lt=new Vh(I,z);this.xr=lt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=pe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=pe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(y){y===void 0||y===Et||(Et=y,this.setSize(Lt,Gt,!1))},this.getSize=function(y){return y.set(Lt,Gt)},this.setSize=function(y,N,K=!0){if(lt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=y,Gt=N,e.width=Math.floor(y*Et),e.height=Math.floor(N*Et),K===!0&&(e.style.width=y+"px",e.style.height=N+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Lt*Et,Gt*Et).floor()},this.setDrawingBufferSize=function(y,N,K){Lt=y,Gt=N,Et=K,e.width=Math.floor(y*K),e.height=Math.floor(N*K),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(v===Un){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(xt)},this.getViewport=function(y){return y.copy(Ot)},this.setViewport=function(y,N,K,G){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,N,K,G),ft.viewport(xt.copy(Ot).multiplyScalar(Mn()).round())},this.getScissor=function(y){return y.copy(ve)},this.setScissor=function(y,N,K,G){y.isVector4?ve.set(y.x,y.y,y.z,y.w):ve.set(y,N,K,G),ft.scissor(It.copy(ve).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(y){ft.setScissorTest(be=y)},this.setOpaqueSort=function(y){$t=y},this.setTransparentSort=function(y){Ye=y},this.getClearColor=function(y){return y.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,K=!0){let G=0;if(y){let X=!1;if(at!==null){let wt=at.texture.format;X=x.has(wt)}if(X){let wt=at.texture.type,Ut=m.has(wt),bt=Dt.getClearColor(),mt=Dt.getClearAlpha(),kt=bt.r,qt=bt.g,re=bt.b;Ut?(M[0]=kt,M[1]=qt,M[2]=re,M[3]=mt,z.clearBufferuiv(z.COLOR,0,M)):(C[0]=kt,C[1]=qt,C[2]=re,C[3]=mt,z.clearBufferiv(z.COLOR,0,C))}else G|=z.COLOR_BUFFER_BIT}N&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),W=y},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",St,!1),B!==null&&B.dispose(),Dt.dispose(),pt.dispose(),nt.dispose(),Wt.dispose(),Vt.dispose(),T.dispose(),ht.dispose(),V.dispose(),At.dispose(),yt.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",In),lt.removeEventListener("sessionend",Bn),ti.stop()};function ne(y){y.preventDefault(),eo("WebGLRenderer: Context Lost."),H=!0}function Q(){eo("WebGLRenderer: Context Restored."),H=!1;let y=Ke.autoReset,N=Mt.enabled,K=Mt.autoUpdate,G=Mt.needsUpdate,X=Mt.type;Yt(),Ke.autoReset=y,Mt.enabled=N,Mt.autoUpdate=K,Mt.needsUpdate=G,Mt.type=X}function St(y){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function te(y){let N=y.target;N.removeEventListener("dispose",te),Be(N)}function Be(y){un(y),Vt.remove(y)}function un(y){let N=Vt.get(y).programs;N!==void 0&&(N.forEach(function(K){st.releaseProgram(K)}),(y.isShaderMaterial||y.isNodeMaterial)&&st.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,K,G,X,wt){N===null&&(N=pn);let Ut=X.isMesh&&X.matrixWorld.determinantAffine()<0,bt=Dr(y,N,K,G,X);ft.setMaterial(G,Ut);let mt=K.index,kt=1;if(G.wireframe===!0){if(mt=V.getWireframeAttribute(K),mt===void 0)return;kt=2}let qt=K.drawRange,re=K.attributes.position,Ft=qt.start*kt,oe=(qt.start+qt.count)*kt;wt!==null&&(Ft=Math.max(Ft,wt.start*kt),oe=Math.min(oe,(wt.start+wt.count)*kt)),mt!==null?(Ft=Math.max(Ft,0),oe=Math.min(oe,mt.count)):re!=null&&(Ft=Math.max(Ft,0),oe=Math.min(oe,re.count));let ke=oe-Ft;if(ke<0||ke===1/0)return;At.setup(X,G,bt,K,mt);let Ce,ue=j;if(mt!==null&&(Ce=_.get(mt),ue=ct,ue.setIndex(Ce)),X.isMesh)G.wireframe===!0?(ft.setLineWidth(G.wireframeLinewidth*Mn()),ue.setMode(z.LINES)):ue.setMode(z.TRIANGLES);else if(X.isLine){let We=G.linewidth;We===void 0&&(We=1),ft.setLineWidth(We*Mn()),X.isLineSegments?ue.setMode(z.LINES):X.isLineLoop?ue.setMode(z.LINE_LOOP):ue.setMode(z.LINE_STRIP)}else X.isPoints?ue.setMode(z.POINTS):X.isSprite&&ue.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ue.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,Nt=X._multiDrawCounts,Xe=X._multiDrawCount,Me=mt?_.get(mt).bytesPerElement:1,ei=Vt.get(G).currentProgram.getUniforms();for(let sn=0;sn<Xe;sn++)ei.setValue(z,"_gl_DrawID",sn),ue.render(We[sn]/Me,Nt[sn])}else if(X.isInstancedMesh)ue.renderInstances(Ft,ke,X.count);else if(K.isInstancedBufferGeometry){let We=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nt=Math.min(K.instanceCount,We);ue.renderInstances(Ft,ke,Nt)}else ue.render(Ft,ke)};function Pi(y,N,K,G){W!==null&&y.isNodeMaterial&&W.setObject(G,y),Fe===!0&&$.setState(y,K,!1),y.transparent===!0&&y.side===Ai&&y.forceSinglePass===!1?(y.side=fn,y.needsUpdate=!0,pi(y,N,G),y.side=hs,y.needsUpdate=!0,pi(y,N,G),y.side=Ai):pi(y,N,G)}this.compile=function(y,N,K=null){K===null&&(K=y),W!==null&&W.renderStart(y,N,K),S=nt.get(K),S.init(N),w.push(S),K.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),y!==K&&y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),W!==null&&W.updateLights(S.state.lightsArray),hn=this.localClippingEnabled,Fe=$.init(this.clippingPlanes,hn),Fe===!0&&$.setGlobalState(this.clippingPlanes,N),W!==null&&Mt.render(S.state.shadowsArray,K,N);let G=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let wt=X.material;if(wt)if(Array.isArray(wt))for(let Ut=0;Ut<wt.length;Ut++){let bt=wt[Ut];Pi(bt,K,N,X),G.add(bt)}else Pi(wt,K,N,X),G.add(wt)}),S=w.pop(),W!==null&&W.renderEnd(),G},this.compileAsync=function(y,N,K=null){let G=this.compile(y,N,K);return new Promise(X=>{function wt(){if(G.forEach(function(Ut){let mt=Vt.get(Ut).currentProgram;(mt===void 0||mt.isReady())&&G.delete(Ut)}),G.size===0){X(y);return}setTimeout(wt,10)}pe.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Vi=null;function ec(y){Vi&&Vi(y)}function In(){ti.stop()}function Bn(){ti.start()}let ti=new Jd;ti.setAnimationLoop(ec),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(y){Vi=y,lt.setAnimationLoop(y),y===null?ti.stop():ti.start()},lt.addEventListener("sessionstart",In),lt.addEventListener("sessionend",Bn),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;W!==null&&W.renderStart(y,N);let K=lt.enabled===!0&&lt.isPresenting===!0,G=B!==null&&(at===null||K)&&B.begin(I,at);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(N),N=lt.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,N,at),S=nt.get(y,w.length),S.init(N),S.state.textureUnits=Wt.getTextureUnits(),w.push(S),Oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Se.setFromArrayCamera(N):fe.setFromProjectionMatrix(Oe,Jn,N.reversedDepth),hn=this.localClippingEnabled,Fe=$.init(this.clippingPlanes,hn),E=pt.get(y,g.length),E.init(),g.push(E),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ut=I.xr.getDepthSensingMesh();Ut!==null&&Ir(Ut,N,-1/0,I.sortObjects)}Ir(y,N,0,I.sortObjects),E.finish(),W!==null&&W.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort($t,Ye),Ze=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ze&&Dt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&$.beginShadows();let X=S.state.shadowsArray;if(Mt.render(X,y,N),Fe===!0&&$.endShadows(),(G&&B.hasRenderPass())===!1){let Ut=E.opaque,bt=E.transmissive;if(S.setupLights(),N.isArrayCamera){let mt=N.cameras;if(bt.length>0)for(let kt=0,qt=mt.length;kt<qt;kt++){let re=mt[kt];ms(Ut,bt,y,re)}Ze&&Dt.render(y);for(let kt=0,qt=mt.length;kt<qt;kt++){let re=mt[kt];Ve(E,y,re,re.viewport)}}else bt.length>0&&ms(Ut,bt,y,N),Ze&&Dt.render(y),Ve(E,y,N)}at!==null&&Z===0&&(Wt.updateMultisampleRenderTarget(at),Wt.updateRenderTargetMipmap(at)),G&&B.end(I),y.isScene===!0&&y.onAfterRender(I,y,N),At.resetDefaultState(),tt=-1,ot=null,w.pop(),w.length>0?(S=w[w.length-1],Wt.setTextureUnits(S.state.textureUnits),Fe===!0&&$.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,W!==null&&W.renderEnd()};function Ir(y,N,K,G){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let Ut=N.isArrayCamera?Se:fe;if(!y.frustumCulled||y.intersectsFrustum(Ut)){G&&qe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Oe);let bt=ht.update(y),mt=y.material;mt.visible&&E.push(y,bt,mt,K,qe.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Ut=N.isArrayCamera?Se:fe;if(!y.frustumCulled||y.intersectsFrustum(Ut)){let bt=ht.update(y),mt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qe.copy(y.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),qe.copy(bt.boundingSphere.center)),qe.applyMatrix4(y.matrixWorld).applyMatrix4(Oe)),Array.isArray(mt)){let kt=bt.groups;for(let qt=0,re=kt.length;qt<re;qt++){let Ft=kt[qt],oe=mt[Ft.materialIndex];oe&&oe.visible&&E.push(y,bt,oe,K,qe.z,Ft,N)}}else mt.visible&&E.push(y,bt,mt,K,qe.z,null,N)}}}let wt=y.children;for(let Ut=0,bt=wt.length;Ut<bt;Ut++)Ir(wt[Ut],N,K,G)}function Ve(y,N,K,G){let{opaque:X,transmissive:wt,transparent:Ut}=y;S.setupLightsView(K),Fe===!0&&$.setGlobalState(I.clippingPlanes,K),G&&ft.viewport(xt.copy(G)),X.length>0&&Gi(X,N,K),wt.length>0&&Gi(wt,N,K),Ut.length>0&&Gi(Ut,N,K),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ms(y,N,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Ft=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new _n(1,1,{generateMipmaps:!0,type:Ft?Zn:Un,minFilter:ki,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let wt=S.state.transmissionRenderTarget[G.id],Ut=G.viewport||xt;wt.setSize(Ut.z*I.transmissionResolutionScale,Ut.w*I.transmissionResolutionScale);let bt=I.getRenderTarget(),mt=I.getActiveCubeFace(),kt=I.getActiveMipmapLevel();I.setRenderTarget(wt),I.getClearColor(q),et=I.getClearAlpha(),et<1&&I.setClearColor(16777215,.5),I.clear(),Ze&&Dt.render(K);let qt=I.toneMapping;I.toneMapping=wi;let re=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Fe===!0&&$.setGlobalState(I.clippingPlanes,G),Gi(y,K,G),Wt.updateMultisampleRenderTarget(wt),Wt.updateRenderTargetMipmap(wt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let oe=0,ke=N.length;oe<ke;oe++){let Ce=N[oe],{object:ue,geometry:We,material:Nt,group:Xe}=Ce;if(Nt.side===Ai&&ue.layers.test(G.layers)){let Me=Nt.side;Nt.side=fn,Nt.needsUpdate=!0,ze(ue,K,G,We,Nt,Xe),Nt.side=Me,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Wt.updateMultisampleRenderTarget(wt),Wt.updateRenderTargetMipmap(wt))}I.setRenderTarget(bt,mt,kt),I.setClearColor(q,et),re!==void 0&&(G.viewport=re),I.toneMapping=qt}function Gi(y,N,K){let G=N.isScene===!0?N.overrideMaterial:null;for(let X=0,wt=y.length;X<wt;X++){let Ut=y[X],{object:bt,geometry:mt,group:kt}=Ut,qt=Ut.material;qt.allowOverride===!0&&G!==null&&(qt=G),bt.layers.test(K.layers)&&ze(bt,N,K,mt,qt,kt)}}function ze(y,N,K,G,X,wt){W!==null&&X.isNodeMaterial&&W.setObject(y,X),y.onBeforeRender(I,N,K,G,X,wt),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(I,N,K,G,y,wt),X.transparent===!0&&X.side===Ai&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,I.renderBufferDirect(K,N,G,X,y,wt),X.side=hs,X.needsUpdate=!0,I.renderBufferDirect(K,N,G,X,y,wt),X.side=Ai):I.renderBufferDirect(K,N,G,X,y,wt),y.onAfterRender(I,N,K,G,X,wt)}function Lr(y){let N=0;for(let K of y)K.texture!==null&&N++;return N}function pi(y,N,K){N.isScene!==!0&&(N=pn);let G=Vt.get(y),X=S.state.lights,wt=S.state.shadowsArray,Ut=X.state.version,bt=st.getParameters(y,X.state,wt,N,K,S.state.lightProbeGridArray),mt=st.getProgramCacheKey(bt),kt=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let qt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=T.get(y.envMap||G.environment,qt),G.envMapRotation=G.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,kt===void 0&&(y.addEventListener("dispose",te),kt=new Map,G.programs=kt,G.programVariants=new Map);let re=kt.get(mt);if(re!==void 0){if(G.currentProgram===re&&G.lightsStateVersion===Ut)return Vo(y,bt),re}else bt.uniforms=st.getUniforms(y),W!==null&&y.isNodeMaterial&&W.build(y,K,bt),y.onBeforeCompile(bt,I),re=st.acquireProgram(bt,mt),kt.set(mt,re),G.uniforms=bt.uniforms;let Ft=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ft.clippingPlanes=$.uniform),Vo(y,bt),G.needsLights=Go(y),G.lightsStateVersion=Ut,G.needsLights&&(Ft.ambientLightColor.value=X.state.ambient,Ft.sunLights.value=X.state.sun,Ft.sunLightShadows.value=X.state.sunShadow,Ft.directionalLights.value=X.state.directional,Ft.directionalLightShadows.value=X.state.directionalShadow,Ft.spotLights.value=X.state.spot,Ft.spotLightShadows.value=X.state.spotShadow,Ft.rectAreaLights.value=X.state.rectArea,Ft.ltc_1.value=X.state.rectAreaLTC1,Ft.ltc_2.value=X.state.rectAreaLTC2,Ft.pointLights.value=X.state.point,Ft.pointLightShadows.value=X.state.pointShadow,Ft.hemisphereLights.value=X.state.hemi,Ft.sunShadowMatrix.value=X.state.sunShadowMatrix,Ft.sunShadowCascade.value=X.state.sunShadowCascade,Ft.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ft.spotLightMatrix.value=X.state.spotLightMatrix,Ft.spotLightMap.value=X.state.spotLightMap,Ft.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=Lr(S.state.lightProbeGridArray),G.currentProgram=re,G.uniformsList=null,re}function nc(y,N,K,G,X){let wt=Vt.get(y),Ut=wt.currentProgram.id+","+G+","+X,bt=wt.programVariants.get(Ut);return bt===void 0?(bt=pi(y,N,K),wt.programVariants.set(Ut,bt)):(wt.currentProgram=bt,wt.uniformsList=null,wt.outputColorSpace=G,wt.toneMapping=X),bt}function gs(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Sr.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Vo(y,N){let K=Vt.get(y);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function Dr(y,N,K,G,X){N.isScene!==!0&&(N=pn),Wt.resetTextureUnits();let wt=N.fog,Ut=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,bt=at===null?I.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:xe.workingColorSpace,mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,kt=T.get(G.envMap||Ut,mt),qt=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,re=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!K.morphAttributes.position,oe=!!K.morphAttributes.normal,ke=!!K.morphAttributes.color,Ce=wi;G.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ce=I.toneMapping);let ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,We=ue!==void 0?ue.length:0,Nt=Vt.get(G),Xe=S.state.lights;if(Fe===!0&&(hn===!0||y!==ot)){let _e=y===ot&&G.id===tt;$.setState(G,y,_e)}let Me=!1,ei=!1;G.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Xe.state.version||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==kt||G.fog===!0&&Nt.fog!==wt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==$.numPlanes||Nt.numIntersection!==$.numIntersection)||Nt.vertexAlphas!==qt||Nt.vertexTangents!==re||Nt.morphTargets!==Ft||Nt.morphNormals!==oe||Nt.morphColors!==ke||Nt.morphTargetsCount!==We||Nt.numLightProbeGrids!==Lr(S.state.lightProbeGridArray)?Me=!0:(Nt.outputColorSpace!==bt||Nt.toneMapping!==Ce)&&(ei=!0):(Me=!0,Nt.__version=G.version);let sn=Nt.currentProgram;(Me===!0||ei===!0)&&(sn=ei===!0?nc(G,N,X,bt,Ce):pi(G,N,X),W&&G.isNodeMaterial&&W.onUpdateProgram(G,sn,Nt));let xs=!1,Pe=!1,An=!1,de=sn.getUniforms(),Je=Nt.uniforms;if(ft.useProgram(sn.program)&&(xs=!0,Pe=!0,An=!0),G.id!==tt&&(tt=G.id,Pe=!0),xs||ot!==y){ft.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),de.setValue(z,"projectionMatrix",y.projectionMatrix),de.setValue(z,"viewMatrix",y.matrixWorldInverse);let De=de.map.cameraPosition;De!==void 0&&De.setValue(z,On.setFromMatrixPosition(y.matrixWorld)),we.logarithmicDepthBuffer&&de.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),ot!==y&&(ot=y,Pe=!0,An=!0)}if(Nt.needsLights&&(Xe.state.sunShadowMap.length>0&&de.setValue(z,"sunShadowMap",Xe.state.sunShadowMap,Wt),Xe.state.directionalShadowMap.length>0&&de.setValue(z,"directionalShadowMap",Xe.state.directionalShadowMap,Wt),Xe.state.spotShadowMap.length>0&&de.setValue(z,"spotShadowMap",Xe.state.spotShadowMap,Wt),Xe.state.pointShadowMap.length>0&&de.setValue(z,"pointShadowMap",Xe.state.pointShadowMap,Wt)),X.isSkinnedMesh){de.setOptional(z,X,"bindMatrix"),de.setOptional(z,X,"bindMatrixInverse");let _e=X.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),de.setValue(z,"boneTexture",_e.boneTexture,Wt))}X.isBatchedMesh&&(de.setOptional(z,X,"batchingTexture"),de.setValue(z,"batchingTexture",X._matricesTexture,Wt),de.setOptional(z,X,"batchingIdTexture"),de.setValue(z,"batchingIdTexture",X._indirectTexture,Wt),de.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&de.setValue(z,"batchingColorTexture",X._colorsTexture,Wt));let Ln=K.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&P.update(X,K,sn),(Pe||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,de.setValue(z,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Je.envMapIntensity.value=N.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=N_()),Pe){if(de.setValue(z,"toneMappingExposure",I.toneMappingExposure),Nt.needsLights&&Nr(Je,An),wt&&G.fog===!0&&vt.refreshFogUniforms(Je,wt),vt.refreshMaterialUniforms(Je,G,Et,Gt,S.state.transmissionRenderTarget[y.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let _e=A,De=0;for(let Sn of S.state.lightProbeGridArray)Sn.texture!==null&&(_e.textures[De]=Sn.texture,_e.min[De]=Sn.boundingBox.min,_e.max[De]=Sn.boundingBox.max,_e.resolution[De]=Sn.resolution,_e.intensity[De]=Sn.intensity,De++);for(let Sn in _e)_e[Sn].length=De;Je.probesSH.value=_e.textures,Je.probesMin.value=_e.min,Je.probesMax.value=_e.max,Je.probesResolution.value=_e.resolution,Je.probesIntensity.value=_e.intensity}Sr.upload(z,gs(Nt),Je,Wt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Sr.upload(z,gs(Nt),Je,Wt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(z,"center",X.center),de.setValue(z,"modelViewMatrix",X.modelViewMatrix),de.setValue(z,"normalMatrix",X.normalMatrix),de.setValue(z,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let _e=G.uniformsGroups;for(let De=0,Sn=_e.length;De<Sn;De++){let Xo=_e[De];yt.update(Xo,sn),yt.bind(Xo,sn)}}return sn}function Nr(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Go(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(y,N,K){let G=Vt.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Vt.get(y.texture).__webglTexture=N,Vt.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let K=Vt.get(y);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,K=0){at=y,it=N,Z=K;let G=null,X=!1,wt=!1;if(y){let bt=Vt.get(y);if(bt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(z.FRAMEBUFFER,bt.__webglFramebuffer),xt.copy(y.viewport),It.copy(y.scissor),he=y.scissorTest,ft.viewport(xt),ft.scissor(It),ft.setScissorTest(he),tt=-1;return}else if(bt.__webglFramebuffer===void 0)Wt.setupRenderTarget(y);else if(bt.__hasExternalTextures)Wt.rebindTextures(y,Vt.get(y.texture).__webglTexture,Vt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let qt=y.depthTexture;if(bt.__boundDepthTexture!==qt){if(qt!==null&&Vt.has(qt)&&(y.width!==qt.image.width||y.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(y)}}let mt=y.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(wt=!0);let kt=Vt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?G=kt[N][K]:G=kt[N],X=!0):y.samples>0&&Wt.useMultisampledRTT(y)===!1?G=Vt.get(y).__webglMultisampledFramebuffer:Array.isArray(kt)?G=kt[K]:G=kt,xt.copy(y.viewport),It.copy(y.scissor),he=y.scissorTest}else xt.copy(Ot).multiplyScalar(Et).round(),It.copy(ve).multiplyScalar(Et).round(),he=be;if(K!==0&&(G=O),ft.bindFramebuffer(z.FRAMEBUFFER,G)&&ft.drawBuffers(y,G),ft.viewport(xt),ft.scissor(It),ft.setScissorTest(he),X){let bt=Vt.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,K)}else if(wt){let bt=N;for(let mt=0;mt<y.textures.length;mt++){let kt=Vt.get(y.textures[mt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+mt,kt.__webglTexture,K,bt)}}else if(y!==null&&K!==0){let bt=Vt.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bt.__webglTexture,K)}tt=-1};function Wo(y){let N=Vt.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=we.textureFormatReadable(y.format),N.__typeReadable=we.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,K,G,X,wt,Ut,bt=0){if(!(y&&y.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ut!==void 0&&(mt=mt[Ut]),Array.isArray(mt)&&(mt=mt[0]),mt){let kt=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,mt);try{let qt=y.textures[bt],re=qt.format,Ft=qt.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bt);let oe=Wo(qt);if(oe.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-G&&K>=0&&K<=y.height-X&&z.readPixels(N,K,G,X,gt.convert(re),gt.convert(Ft),wt)}finally{ft.bindFramebuffer(z.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(y,N,K,G,X,wt,Ut,bt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ut!==void 0&&(mt=mt[Ut]),Array.isArray(mt)&&(mt=mt[0]),mt)if(N>=0&&N<=y.width-G&&K>=0&&K<=y.height-X){let kt=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,mt);let qt=y.textures[bt],re=qt.format,Ft=qt.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bt);let oe=Wo(qt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ke),z.bufferData(z.PIXEL_PACK_BUFFER,wt.byteLength,z.STREAM_READ),z.readPixels(N,K,G,X,gt.convert(re),gt.convert(Ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(z.READ_FRAMEBUFFER,kt);let Ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Md(z,Ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ke),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ke),z.deleteSync(Ce),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,K=0){let G=Math.pow(2,-K),X=Math.floor(y.image.width*G),wt=Math.floor(y.image.height*G),Ut=N!==null?N.x:0,bt=N!==null?N.y:0;Wt.setTexture2D(y,0),ft.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Ut,bt,X,wt),ft.unbindTexture()},this.copyTextureToTexture=function(y,N,K=null,G=null,X=0,wt=0){let Ut,bt,mt,kt,qt,re,Ft,oe,ke,Ce=y.isCompressedTexture?y.mipmaps[wt]:y.image;if(K!==null)Ut=K.max.x-K.min.x,bt=K.max.y-K.min.y,mt=K.isBox3?K.max.z-K.min.z:1,kt=K.min.x,qt=K.min.y,re=K.isBox3?K.min.z:0;else{let de=Math.pow(2,-X);Ut=Math.floor(y.width*de),bt=Math.floor(y.height*de),y.isDataArrayTexture?mt=Ce.depth:y.isData3DTexture?mt=Math.floor(Ce.depth*de):mt=1,kt=0,qt=0,re=0}G!==null?(Ft=G.x,oe=G.y,ke=G.z):(Ft=0,oe=0,ke=0);let ue=gt.convert(N.format),We=gt.convert(N.type),Nt;N.isData3DTexture?(Wt.setTexture3D(N,0),Nt=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Wt.setTexture2DArray(N,0),Nt=z.TEXTURE_2D_ARRAY):(Wt.setTexture2D(N,0),Nt=z.TEXTURE_2D),ft.activeTexture(z.TEXTURE0),ft.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),ft.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ft.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let Xe=ft.getParameter(z.UNPACK_ROW_LENGTH),Me=ft.getParameter(z.UNPACK_IMAGE_HEIGHT),ei=ft.getParameter(z.UNPACK_SKIP_PIXELS),sn=ft.getParameter(z.UNPACK_SKIP_ROWS),xs=ft.getParameter(z.UNPACK_SKIP_IMAGES);ft.pixelStorei(z.UNPACK_ROW_LENGTH,Ce.width),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ce.height),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,kt),ft.pixelStorei(z.UNPACK_SKIP_ROWS,qt),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,re);let Pe=y.isDataArrayTexture||y.isData3DTexture,An=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let de=Vt.get(y),Je=Vt.get(N),Ln=Vt.get(de.__renderTarget),_e=Vt.get(Je.__renderTarget);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let De=0;De<mt;De++)Pe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(y).__webglTexture,X,re+De),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(N).__webglTexture,wt,ke+De)),z.blitFramebuffer(kt,qt,kt+Ut,qt+bt,Ft,oe,Ft+Ut,oe+bt,z.DEPTH_BUFFER_BIT,z.NEAREST);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Vt.has(y)){let de=Vt.get(y),Je=Vt.get(N);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Y),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,J);for(let Ln=0;Ln<mt;Ln++)Pe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.__webglTexture,X,re+Ln):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,X),An?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.__webglTexture,wt,ke+Ln):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Je.__webglTexture,wt),X!==0?z.blitFramebuffer(kt,qt,kt+Ut,qt+bt,Ft,oe,Ft+Ut,oe+bt,z.COLOR_BUFFER_BIT,z.NEAREST):An?z.copyTexSubImage3D(Nt,wt,Ft,oe,ke+Ln,kt,qt,Ut,bt):z.copyTexSubImage2D(Nt,wt,Ft,oe,kt,qt,Ut,bt);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else An?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(Nt,wt,Ft,oe,ke,Ut,bt,mt,ue,We,Ce.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,wt,Ft,oe,ke,Ce.width,Ce.height,mt,ue,Ce.data):z.texSubImage3D(Nt,wt,Ft,oe,ke,Ut,bt,mt,ue,We,Ce):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,wt,Ft,oe,Ut,bt,ue,We,Ce.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,wt,Ft,oe,Ce.width,Ce.height,ue,Ce.data):z.texSubImage2D(z.TEXTURE_2D,wt,Ft,oe,Ut,bt,ue,We,Ce);ft.pixelStorei(z.UNPACK_ROW_LENGTH,Xe),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,ei),ft.pixelStorei(z.UNPACK_SKIP_ROWS,sn),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,xs),wt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),ft.unbindTexture()},this.initRenderTarget=function(y){Vt.get(y).__webglFramebuffer===void 0&&Wt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Wt.setTextureCube(y,0):y.isData3DTexture?Wt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Wt.setTexture2DArray(y,0):Wt.setTexture2D(y,0),ft.unbindTexture()},this.resetState=function(){it=0,Z=0,at=null,ft.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var cf={type:"change"},Wh={type:"start"},uf={type:"end"},Jl=new Rs,hf=new En,U_=Math.cos(70*ps.DEG2RAD),ln=new D,Fn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gh=1e-6,Ql=class extends Ao{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Gn,this._lastTargetPosition=new D,this._quat=new Gn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mi,this._sphericalDelta=new Mi,this._scale=1,this._panOffset=new D,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new D,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=O_.bind(this),this._onPointerDown=F_.bind(this),this._onPointerUp=B_.bind(this),this._onContextMenu=X_.bind(this),this._onMouseWheel=H_.bind(this),this._onKeyDown=V_.bind(this),this._onTouchStart=G_.bind(this),this._onTouchMove=W_.bind(this),this._onMouseDown=z_.bind(this),this._onMouseMove=k_.bind(this),this._interceptControlDown=Y_.bind(this),this._interceptControlUp=q_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(cf),this.update(),this.state=Re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Fn:n>Math.PI&&(n-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ln.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Jl.origin.copy(this.object.position),Jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jl.direction))<U_?this.object.lookAt(this.target):(hf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jl.intersectPlane(hf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gh||this._lastTargetPosition.distanceToSquared(this.target)>Gh?(this.dispatchEvent(cf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fn/60*this.autoRotateSpeed*t:Fn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function F_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function O_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function B_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(uf),this.state=Re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function z_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case ls.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case ls.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Wh)}function k_(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function H_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(Wh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(uf))}function V_(i){this.enabled!==!1&&this._handleKeyDown(i)}function G_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1){this.state=Re.NONE;break}this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1){this.state=Re.NONE;break}this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Wh)}function W_(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function X_(i){this.enabled!==!1&&i.preventDefault()}function Y_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function q_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zo=new D;function $n(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;zo.copy(t),zo[n]=0,zo.normalize();let c=.5*o/(o+a),h=1-zo.angleTo(i)/l;return Math.sign(zo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ci=class i extends Wn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,v=new D,x=.5/o;for(let m=0,M=0;m<d.length;m+=3,M+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),f[M+0]=$n(v,c,"z","y",r,n),f[M+1]=1-$n(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[M+0]=1-$n(v,c,"z","y",r,n),f[M+1]=1-$n(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[M+0]=1-$n(v,c,"x","z",r,t),f[M+1]=$n(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[M+0]=1-$n(v,c,"x","z",r,t),f[M+1]=1-$n(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[M+0]=1-$n(v,c,"x","y",r,t),f[M+1]=1-$n(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[M+0]=$n(v,c,"x","y",r,t),f[M+1]=1-$n(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function jl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new en;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=df(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let p=df(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function df(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Cn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new rn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+d,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Z_=new Float64Array(1),oM=new Int32Array(Z_.buffer);var ff="abcde",K_="fghij",J_={1:0,2:1,4:2,5:3,6:4,7:5,9:6,10:7,11:8,12:9,14:10,15:11,16:12,17:13,19:14,20:15,21:16,22:17,24:18,25:19,26:20,27:21,29:22,31:26,32:27,34:28},Q_={30:"RUN",33:"AGND",35:"ADC_VREF",36:"3V3",37:"3V3_EN",39:"VSYS",40:"VBUS"},pf=Array.from({length:40},(i,t)=>{let e=t+1,n=J_[e],s=n!==void 0?`GP${n}`:Q_[e]||"GND",r=e<=20?e:41-e;return{n:e,gp:n,name:s,row:r,net:r+(e<=20?"L":"R"),gnd:s==="GND"||s==="AGND"}});function ko(i){let t=/^(\d+)([a-j])$/.exec(i);return t&&+t[1]>=1&&+t[1]<=30?{row:+t[1],col:t[2],net:t[1]+(ff.includes(t[2])?"L":"R")}:(t=/^([LR])([+-])(\d+)$/.exec(i),t&&+t[3]>=1&&+t[3]<=30&&+t[3]%6!==0?{rail:t[1]+t[2],row:+t[3],net:t[1]+t[2]}:null)}function mf(i,t){let e=ko(i);return e?t?.battery?i!==t.battery.a&&i!==t.battery.b:!!e.rail||e.row>20||!"cdefgh".includes(e.col):!1}var gf=()=>{let i=[];for(let t=1;t<=30;t++){for(let e of ff+K_)i.push(t+e);if(t%6)for(let e of["L+","L-","R+","R-"])i.push(e+t)}return i},Fs=.254,nn=.85;function cn(i){let t=ko(i),e=(t.row-15.5)*Fs;if(t.rail)return[(t.rail[0]==="L"?-1:1)*(t.rail[1]==="+"?2:2.254),nn,e];let n="abcdefghij".indexOf(t.col);return[n<5?-(.381+Fs*(4-n)):.381+Fs*(n-5),nn,e]}var $l=i=>i.replace(/f$/,"e");var tc=class extends Qi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Wn;t.deleteAttribute("uv");let e=new ui({side:fn}),n=new ui,s=new as(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Xt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Bi(t,n,6),a=new yn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Xt(t,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Xt(t,Rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Xt(t,Rr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Xt(t,Rr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Xt(t,Rr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Xt(t,Rr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Rr(i){return new mo({color:0,emissive:16777215,emissiveIntensity:i})}var Xh=[41.65625,30.734375,13.1328125,4.80859375,2.017578125],xf=`
7L3pji3Lch4WEVW1pu7dezznXg4aYMsySQEGLcuUbNLCJUHRogRBMARD8Ev4MfwAegg/lH/6SZxjxBeZWav7XNECJMbXvXv3sKoyMjLmjKz1fxEJ7bJnXNLnZbeP9tkg+TN9KNKFFZw+mdO/jfO/LYGP/PXIn/BR
fs5/3ThfV26S/y8/5f+EWPIHlf+pfrZB+jdUx00vzr/K15bryzfE8GruNybC29Y7sN2N9V/51IHb/204URL6Ler30ijpcyjDFJb00fuvhOGvDtLJFfuiBFAfrv9OR9eXetTfAgH9V45XyktPe3+d3p0WC9BYb5d7
IsoNuC1An0wnCxabBybYjJRXbCsF4+T/xEgDvnCTDa6XMfADeMvD0ASktS/tNVWqmpSbQJbZ7wTi2afVx906CZWoYeoTbA3IqIMV6/OnxnipwwMHyFaA6/BbnX9bRPb3HhbUhiOUBeUHscpg+SYZg6a+ne+gf2no
Yghoy+vfhl6s+ApOPtslbeYm98lgZYvVTFBXjSasXIY/sjHKLOgWajX2SntOSKrD1LlTGf0ilQAVEdX3MvxROMBsC+s40OwJ0wcIcIaPC/OrfW5GWNxiZtZXQ1tY0CXXzWZQVzBv75KTZy/7LTmKW3EGKiFtBTiP
vx3XQkBxC7p27KSuSzPaRfGSyTLJaZH9/bbfbpeyAl0C+hTyom/Z0xzF09gCTGtf5VLH9Y7GkYSuh/Pwae4JaXz0gl3QNi6u7jjaCijvlc+EYgfjduvi/mgr06QsC1+affqQS1VA9GmZ5XX49IWP4pj9UMrzviBk
dswoAPurgp+v2NM3l8vl9rgU/icrhLpRlr/wv0z/KI6e2xg0+vPm9Yhmzzs4AJSDtOiXR5K/S1dA9f1SA5ESeBQGFAVg43p3Q+Rckc5dnZR0TnX/z+DbRbLsJ/5n9qsPNK9Xgp8W6TCyH1wlTNTiCXT84IFRefIf
s/xl5HCMREaLthUG1NHTR/PA6EDYGVhdG3LzZzEZUZlkasavWJ/d7D+r+6j6V4O8Yv/aJNQIi6lBHR3Z6wMACM4g7CjR6qXEouD/+iwrA7iqHjMReHsh513LZFUcyEc/wHP2cUKxv9n/Afct/qjONxNQ/S8EXU3x
GdyAWQNG74fTn/1WloDy2RliVoIrBRXEEFergmq8xOR9A3CcTuOUFvpUwytzOFmjD27/FkEOhhVN+nCV5xBpdEj5572IIbCn659xgNTz0cmtxCLEIfA6DVO4h0B19pYh4FqpxSNceTmJKxjiq5ntg/dRZa2Dd30l
F3tSl+saqU63GKd04hzRXwkOrdJyGtGxxdwaQS854KSSRl0CSsDHgKGe5QbzH1FWocOZxOmUMeLcLkE+yZje6W3ZhXk5Ht7ZogM5kUJ+NjrDrDXX4mpkSnBNPDFPBbSkCBoeLWavrB14Yu7PaxBbgMk9tCP0ViCJ
Uo0UBMiQVbtoBOmGqKvdDKZvDqZY94M27vbVmNCkrVYqipWscsBkqXI3+HVQjXcm5gsIvYY3Uv3bUf2rpZiWntcAuVZOLj1AdoENcn+8HKIuHhLDnjCkuR/X63GM4YU6qOwfc4BgERJGFoIhD/Go80PUxVNpIUf3
92tCIaDl+U1OOE93L8PfLjlEVB9pjt3sSf5vswybLfjxxRy3Ljm+vV5fXq73o8d3Yoa5eMcyeIpQU5DYsmQ2x2oxYPmObXWNAMyYxPOgzP/6cr9XAhji+xYd7jk8fzwyAXuePwtk1N0Xi1oUzLy8SZdF6loUoMz/
5Z5FoJoCkKiaHTwySogIhaq+tlbv6BLYJyxQo1mxv74qzf96Txy4XrMACJvolLKE3Or4tx1XH4QANCzHSmIChMPzwiP1UmMmILM/a6BVu6r85ewk8b6kh1Ah8eGNloN6dqD2fTW8paP1HkX9qwJSDa+tsLZX6b9o
du6SR63E2Pyh0mKFopVbUCb3ELsYYdXhNr3MgFqttfgQghNb2T5/iw+wUDQPDoFrrfXW1NrcIPfsvJeHm+YBBzBea/NnEPDnS291tOaAe2bP5KJ6+1DDOxb5zF00+TMFOCkUiTcLMHQzPaDX3ekLVMx8AA3hIgPf
18ObY7AXkS8xo1m12uwYeAy1LCgu05MymS6gy4WH4jqEx5pv0AcLWwxflzYfayM8MGWOGXXNsUzfFsbtFWAxbswGhngKLKePNEnr9lqN1hIxo/+UZV1RWPr0wBUv43/LolUIsKoBOxVq609jbszAdqhcWKXGV6xW
lXi0JZZCQxlfeMp7dBFAX2994Fa9oiEisahlzD/oJD/ujkwweTnlw2svAuSIulsWK5I65bOIbKyheEKEcfNEBYNkkc++NSpb3tqMKi2GX2SIjoTFAjuNlVU6LV/qHg3V2fe8nbVWy6MwnaXIwkMtqIuA0HkKTvyt
G6/C/7ZvYhxgcbbPs/9k2lZnERq0AKxJwxcxK0paOOlpka+DfbxMz0gASO4si180r9HUrgfVRIsy3JPyhJcQuxAz6AlvkHH10bcWFWEZFrT7WYVk3MZZmyEICh5aacj/2eqzZ/+pqC+3SGDvzOwSLdlwG+oWLbnu
G2duF4zOTM56+8prjg3tdODiUgstLmDA+Y70LYo7sNvnk4k5oNp9yZN17xa3Y8nrNi3KhMNv3X7rkEOJVYJZNO1yi0C2Wy8M2YiLD2Tawx81wKwgyaK45VoFiAfvy1AUXGxVn/3k4rvBdWjoxVBS9wGFVQWhg2Ge
17owrA4ZOcy4iU1oHJvDnTYorDKA0vchC4hqiru4w/yhyNSXGseCWEsTFyDp6Z7x6AJHBjCUJKnnP64PwufnmAyfs2AWEt9SgMETxCXJ4gmUOCcpnPIV/hj73bXGwqn6RVZBm0PPU7Pzi3zh1Jvjt754aImRHv4I
n6dEz00i+Mm1D8Auo831hPhKy2JdPxAJYBfJIIA89LE0gytjexL2BxjlH2uewEaUUQMXAei23vXgwXfw4paTrRv8gs1z3tj2ewXYo0SupAtFWHaBFfyOeAx4fb+Oqz+gQtSo1+U1mr1gIUZomZayi+vPFgMDQZr7
1BgbIqBWh9YA7QX5uNL2PtWoO3o8AWOhvyig20Tr+ilzuocbjStGk3dsow7IZD5qMdlXiHS/AhvPfNBA0779VN3A0q2vPwk4nlZME+3JqAO32tG4sULYxIWLaGohVkGbjJXwyIZqejeT5Ta6bi7SO1tzmFcuYhof
a81dXlp9U1nu05c5V5h2KGiQP7d5sQpKZNz36gmHeOaXTStPAY8R7bg6o7MHaz+U/yAlqQKwQeWobh3xPhTu2FWsBXZ8cWdovL3v8zFj4ApvVj3XfTPctFsOPxoRX3/wWbcJnLj+RVOeXnhS4ZOmAgybvi4HeeIC
fdeCrO2hEqL+BzS/FpBZrOWQ141bPqKedxen+ieTDM2+reIEPaV1AWQh/MB8bNnBOAHVfN64J7eb6KufyoG+YSFkWZOMzB8qp3LSy0nGJhm6THG/zOyvdAHs1ds5+jqrqsH+jSy6tXlaDctSGCqmZducRuvjtgVd
l+7Kxljtb2b/ULht/WqwQUQibsuex37cX5IAeW+wokZlsDdqNONPQ/Zx4gCG2cwu3lGwkD0Z9K9P/qwp1rZJfEDkuutWQiAYRK77L8SRgJ7MFcHGVuBFeLDa6J7arBf9F6p6YHvGVjjhuQQmY4MvNnHRwho47rHq
HllLPZxw4FW7+oelEM8ITCZJBv53HXynyGc7sb5BQpb7G+x90nSMgmG3SE4L3GvZB3laKRmPh0tMfKyzxY8OOw3sQ0zfrurrSWrdZyc7e6SVTbCgd+pB9B1GQou+DMEYaZX2LGoSPoAdGqWm0j9mQ+L3tFySIBgm
i5v+3HvXjIKM4c54SMFtS6MCs/vGb0W5juLhdMgQjiDzcVMXld43m41RiQzFAuGxm1eWBim/doeNYu57Ma5FezE8nx1RGHviXD8pkGBU7E7xdD+fx20t4afln/nP04kbHxx1Ki7i1JnNKry/zXVeBBee6jGeAOXB
jWVoW/TdDmM35kkVQ37BhoALUS4y5OJE75aYFie+1qEBnuCZD/eU/24WavT+4bMmCNzoH7OzgS5/GktGnwCKeYMJgwCcFFtYln6bTkajfijlpG6ffr7Zos/Gh8YscBVFeS4sDo1gDjgwgeQGBd9p4f3JHMw35x5a
15Cw8PaD3+2UXIRXo7N31zykL7xKsdxJAYGawTMNubRMkJedJ9Psz/jPLsMaOXAWm6SPizsjODj7YfZDjVzG8NUHFo4Dp0zYaSV2SAAh/8fQVaZckLFWSq4WsGLcfrrwfnAe8t0xghegaJZCC2HG+tDOUA/0vHeD
yxjvLaRvkgDs7TqRP1mNvua9LOwOL6KwkYRJF1a6M3Sp08n0VyvuV2EkAdtjF0ZBhhITjm7bicSLGS/uM5HgJ7JSQV/gohXzhw0QOWkhwxyTXUS6IEGwadeP7qfuNgBOOCDjChjzSXxywkNp+dnoQiP3+QOdD7hd
g8Ij3gfIKjkJBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQOBv
J/4DJ9B+eXz5+e/+gz/64z/557/5q3/5r/7Vv/yL3/yzP/6Dv/vtcv369/7RP/3zv/53//7/+Pf/7q//9B/9nc/XI72cpHwqOH/kz/KvfU2/a3/YeEs4tuO4Xo9r+rodXO8iepf8jeRfXET2fb/IZd/Td5LvUa5O
1x35MuH6eq4XMfUf82+EG2HpTpxvVyhtf+wUcf0ufS+OFemnPX3Z06iFgPQ1/aIRkEfftjIvu4A7Haz/JN1Vyo33Mj2loI3NOjy7wcslmeZEQCYhzf6SGFAYVBmY+Je+oc6ABco8pc+E8tX5FpmmfBcFbX101gWs
X+rF5bo8emKAlIvz+JyHz/w/JyAPz2W+mY2Fj3UK0sSgfVDjYiGW6zLWX9Z7y14uL7fIK1lo3mhjVpLzpcP66SrmGaQJZBkqNym3rxMoPNzabXQmdfqJwvY95+GlDZ85WVZtIzd6+0mcIFUGlvW77Lf9ctnrCqYx
j6wAWZQzFwtHOivLXPLwTXfKryoPGgfKDKSPKrPw6h/b8l32x+W23zIDqC7fURVwy9Nnm4dxn+rapGluVBeRlAN7vXHT1ypmrCYASKk6lOZ9uzxuafi9aHCdfNH9LMXEIP1sBqSuUGUDl3kUBlQ2lDVt/G10sw6q
k89Knwa9XV7T8Hn8LD5l8sX0JMtz1GVu91B1LmNmHm2Fgq1oQ+V/1cb61cye2Pzz8GUB6vBJ8m6vt8fjkVZ/L3c+quW7XpsRqbpWeNhFIAv3Vu1MJaEOUuZfcbkYAcLNpjkGcFmzvPa3x+trGT5ZHt4q76+FA/ne
xNwtp96jaNdWZLRJaSNgz8KUBi/YRbz1IzUcTQLL2t9eO/vz9KvhLyjT32DYbghItrL0R5aRLf3LP1XTWQZPK1puKI0AQeqlszNL6H7JrE//6uozHVyHvx+N/X3BlO4mgXkBinsqX6qxo6JL+62I86NMSPp4fgGq
QGRq8/hl+EvR68zR63Fv7FcHUo01mzdrAlheds+UVi3IjiBP/tFntLZ70rgl5aWJ1IRi+cr0i+xdy+pXC8lmrlUWMq3bdbs3UUliUyRKMvPTLdOSXi51+gvn2aefhL8sfaFVslA1zb9fs3Y1nta1Av3r/jlRWwi4
50uKoc4LcHk0lhZv1ome+VC05VJGr7LaXXeeehGq/KqdnBY7Aoq23JusXoulKnfMCtXFT9QAewKK996ljF10VYpNbTp1zTqVmVQ8s0qNxS1VkTLDmraWMKktaRo/T3+vBrAZYLTBDdlvZwtwKX6XzaY0xS+2FKM3
c8QtJinBxlGN1XbkES5FpBMNSfh2VgKoSY5439uNpdTZ1Mhva2avWHM0IhCB1EADKcgLVkLCpH9leOnCV3nWnRfGHpmEvc2Qi0kp1rTqXbGlFzIGqPxx02BqcSxv18oyrhbgUhZ/76FlE0LnBHQ2og5lo+ZNmLsk
p5VBL1I8AM6/OcPmDbbmB/N1JaAkmQI+sjGbCPdQr96gBa1l9ByT7IJeDOJJNYqdByVK56LVewkkWoxqpkOdgLKxEZ59eWV+izXyHC7mkmVcf3XJGoJtVL0w9UiAYNk8Ewhnn63ccTRf3gJ2KTpxS3axLL90jjGM
z82wVAbUiH2TTkAL5AeNG0PhEmgVyW06V0fPInx5VLO8dxumnmsUoCLHmzGnJzRuoZcoIVTxdOnf1tOsErkUp5RM2KWuo64AD/FssYO2DBpT9gzF234epT970HtGtvd5/s0nJNa/5qAge1AXQjCwHsKCRkcfoAZX
yi4X++OKJIU7ri/Xl5f7vQYbzSTmgOitWPC9cbKlamZ/zKLycnVltPesv2EUgLT8afhPmQXZ3eVoNMXir69vjxKR0a5a1K61uL6bNTJe9PTSPsnnADzk4ZwX4OXTPXPg2Kr1StFwxi0L38672koWxjhcWlLFTTzB
ugBpYDfQBTFIwEum4CX73Gp2kuyVxS+q34x0n/XWLZD4+TcKe3A3JT36AiHUJC7x5r1KQBG/4r5fH681IKkEsMkxT0m4Mbe5F+nM0dnyFDqptBSXnwgoApi9x16jp5SNNQsqpJyulmYUKyeNOv/u71gzoLZKYyJf
DH+JYYv1yR6vjt7MmI4mdf1N+gZDSMv5N5erwzOqSg5ohWu2W4bnGr/30QksuK6wDs5dKTWhXcx/wQ7UVQ3juIfaPeSQ7rqb06oT2ECSu1KqckB5QngKFxfmv1ju/Nut+OGaRFIP29z0uxEwQyAD98XJloyVF+l6
4w1QM6q9VCJM6Dl7+qiun8miOBYTbB7yO8YKB/vUy7sxhnpSKWRAYWT0GNnPieO/8wVOuFYs75psGos+DR3YkLHrmvYyDFi9cfilp7dIaKAN5FAYRjeTr7zNPw3yh+XNyRGNNEhnK3ddFuQ/8eQhhGVImpgJ5Urs
x3nG3WhZqanIFmsUKZuzxN2ZDMOymE+RrcsZ05O6IoYcZJGQSrYlhD2e0EjaFNkSR4h+ewZGzpqsBh8LbhqYsvhoSes6W4/niEFY/H02U2Q+E7QVE0oeusuYErAVNFoFvi2YytdAwybEzwcluBbVrdTXZV9nJG3s
Wq6f/RvIOCPrkY41wxgLPiJzSqQ5TCv0a4l1UbDItcH3Jk/OKAH7WXpiwGbaIWxiX+c8KdhvrpDkwjpwv27dVcxFwwlVSyGNa7kp92mlvAy7zT7MMVtg/Xu2rcFoYYC6MrVuUM6w8EYN/EACL6WNvL0Yxc/GXN3S
WWKU/0XNaJtVDkIvqG1CtKfEDMlgi0bF7Q+g8Fmq78Z3vlvs9WyOSrp37uX3ufZAltW4uNastrKBZTl+N1WusqTWHaJPS30WVtFFg45bgpxoA2w05XEY1pt3c/XWTows3BMPjOmiq39Sf1T8r+qTjJ5ACBRaUCR0
dItRBZUWjIaXFuNvJ2ybTZ1F3lBZhiQHYzO2Itwo2brukOzq/Mnzn0XFaow9YGtVeIyFBqdu5klcid1uoIFPF4nNpZ887uOiQfXhmDj5Y1hSTw+7zWGXUFOvs0AmqO5wcMdjyUlgxaEirNymaeqEhVON9jcwqRh5
YaZx4qCsCM5OJZ2lYRqGJnD4hf/sTPy8/mcRsAunhriCLV3mk9s1Dm7eVL4HTPhkzr0gr55CyiFzaAQeAnb2I/N2t7ScCdffxQ1n2+RtSTYV1fPwc7nPi9nU4Fu1NH8qPJB/dC1lJO08JBrzNx8vjN+zF2GXkdXv
N825iUneywLmzG+0/f7HldTCXNO/Q6Yq0PszZ8FNZwwsUP6G3QmzuuhMN4z2eCVyLKe6YPsWzunQsrg+Bclq/7tV/nD2IfPyY2oB1pFXxXoI3/L6424eSJ+8Fzy/I5y6Aq6aiTEgt4wV2gGs6nSeFln6y/Ju4uCk
ztkHtf+0sPTs95V5dkVDTCnOAQx2eCh8CMQLmzMHZop8UWmoRg22cLLETkZwQVH5a/Vla2TLxDbhodI7lDrdxs86ua78GwNlmyYkUrUu6GqSYxBNQ4LegxWXVUMniuMVlExYS8V1/7c1q2ldvHHGXuetuDlMrDFN
uVW5n7SWmB6aaYeY7vaKvlLmIgKUxsjv0/ba4ezh2ParoD6k4oo139qxAlmslWVHFs+F5q3tdZ4buF4ecO1BloGU4gdfehuiuFRXeBR72KbtzQobuw1EdGxtZOmbTXWBfV233OVmHYIkpxo3MJ+gl5BXgVnddKS2
2b/YvNK2zUd9LWNdnhb+a6yElA3azfoxx64g3bQloUXa2bNbfrXS8DJ1WfxW+/W2XuLxKWIbnkp1TFamWotSTG808Z1c/ul5byF032XXXQs0wEK2/lruNBNrmQO9ymQUu+yNrIK8pRb5ufaDboPZ6aVJEGvnszF/
LfOnlQbzSclOYwVtNRB2DBY0Pq4x0jyDOYU3P+xyN8G7TY2Vmgpa9CQWF8pyy9yahrV48MbLPfgx3Ffz5Yu8WuNzIUHfKRctiC1ilrbcbxDysr2CJ97bxJwB3xbmR4ZyEA0tIrhn8jo7N7buCIyVBfWo711bCx/y
YIq2oZrlNvFJXn2StBy7C5SfXg8hFlZluYjiGyoaqa/adOH3UYWmvQ6iOfdhdrs+FrVCZ++wBeNN2itboj6GjpYOiYUOGByaG0Hq1X7ghvpJ1yA90LlOhYths8lKSMCOoVdEi1Gwp4YltSEYe5D5WtjdHQwymzr1
F4p1LzF0oT5Lo3GIjhtUXnlOvRiN8RhbiovFhiK+S8vHrNk0/TbEd+N2DYN8ik+5SmQH0SKB69IWQfVLvPCBefylj2XYB2SoTJMrP7QCfJM1K3PCBgGNBHhJFLrAfoeMYtODcBVxgQhWXBcNLYstuLFpXZNIxO6K
b2O0a3EyeTWEPUjj/XtVBFAFJWKfNs/G3QhvYgUzbxn23Kb9jnnPy5UBhWALZTE0CoCOJzRwwFpfXCfRmgKcaG1YP+tpgxC4mvl2tsT1IEJLWm2mYKixY1vB8yqSuB0iiOXq0Qyxln3x8YTA5hc7Cww1d9NDlkUs
RW5zGNpfmDBTNB0Y1FDNq6+gWM2dxo3vYRNcsIbs2l/YnfDqSbJV3/vevUAzq+0CWrw8MGEoo0BDDrZ/QJtz71RRAvyeB5gLM45ep1THxdvEfm6A4EXk9hwaIzb1iwLx2yJslKnQiBsPXhD6WbGx88JttjQXtGl3
MUiAkcnCU7XBtaYseeCLOdABqyvbJdFyXYEjBBo4WPld6FTxZx5otWDR7yLsyuU13Jbp7KHAaSato0xtusM+jhLQfRhwfi4X14MaDA3esCG/CYOLlkU6ax0vNA8i7+zzmEr0aoePvVgrQbXsgCZ1Cvu8PxQWflLE
dFWTyoGhoam7ph7rdgYs9trHoxJ6YuN5DRWoLXuF7LJJSEC4n0/TFbVaL+6SLIsVi61Tto132/Qtu3XqhYz13eEIULBumVplJev2mKGK2qfJsONpnlFrDq2apk25QmtBGDyg85Rn+YJAuqtlObYlERN+sZMQ7GVx
igps72ds/2DxFVvmNn8eAjPWw8PQkOKKCssZscxbGI5CWAI9JIaN+VD8a9WW3bEeEh6QgwUHhg0kVyDC/LOeZthU+KUHxljqw/rO2EQ0qACL9X2SS1bGs0Vm54sjZMLtYhE7IeGbbUAHsWNi4IAsmup9A5T23lQR
3HoFVrrN3fVYF+bTmM2u14BJ3B4KQVe59XZAt2Av+vqV73qPLYhWa2GsOQ2xqd8Qg66FyYfVcgOerW/Odm+Lz3aCyM6XPBXCQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQC
gUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCBf9hl73ioh/2X/3XIPlT8mcF5Y8Ozh8VW/7InxVH/XeUj/yl/ZA/0ytZuN1B+ke7ZfqDpLv2Qdrv
pf4mf+Xyijq6Ib+OxX4l/o/1z/3S9F/+ttwThgbonWQggQuBPI6Shy5/VMImAnSWdWTG65ABfQA5Xb1+axui3kOpBrLarR2TpaxbX8EyXH/NMIgAj1ZsauPqS4YFURIaRaJfGgN0PdsXQiZRY6jRN4/ev9ZRPNcZ
b039BfmfCBcJZDEh0ld58isTTLiATayyoRIho1w7gtr006/2NL4JQWMOGw3DVKXyyUZtrGG7tP8zbtjECVWofD4OpkNVaBQ9Exr7vc7MFoYHISfqSgovh7uL/pPXZCdoYwI10NctCfCMQGYPJBBP6mE3KnPPH9+O
SkB7sQ7vZ0xmaWapmOS8q4yKWl8pN3rlwO8e12QFaUvGE19HslgNolMzBTpGzv6pWDZZyRcL70rAf3U9joMrB4B0XUEhJzOEQonyz2ImZGkVlCFF7pX///A4rkfxA0yMlrzdj0ATyTHVrb9yvA9vFkSNYR8+/dd8
V/rxj7bEgOtW/BbxwvarWR7/RF0qeDTAOPwgl9XokPHgH+fhs0vk6kHXRl7MqMq45KN345FNJhuV+42Calv/2TUPXwngbocYzR14GTeKillnD6tHdsvQGNRXrNhc6eJH//y43gsDighUW6wDoc4Je4UE+et8psHM
qjrpvSrrk9FtfGD5TZr7tXCgyeBgqJV2z+4mbt3oetPTQwxS8ehTpyp6lfnll3+55QXIDEgsqCKIKtD55yOjEwnoyy99KTzT1Og14St//asckF2v1/SVkyvYICAwO2yGHA2ZWlMzOmAGxtCrsV9A//PXv0pxYOUA
F0tcnWE3NjJovdoSW+82Nwbtnx1OU3qqUatKY3rBX3JifBOAI8eunQGDF8D5SI+wBObPTg66+BPae7ElUAf1F2nIZH+uoAKEqgPBBwt41W7NwbDxszi/qbwI6FK+wZ+lAQ/O89+ONj4TC68Dzc5nsLvo72QdDNTl
FlU8CK34Tyi5npIbVP5XCXRrDX5PrY75HbOIYO2dHVDR3ysBBOsm/10KAKklJG14Nh2clF6G+Qu5uPGU+03tVPDVbvxBucGWmX9U3nNzAxAIjPrI5FjTbpftO/hd4EubfDc8GJD/fgmBKWdrRfjb6AxRw8r+kUy+
Pv2A5hiXjkzw2fxKed0P2akofJF+ql6wWcE+Ce/3bMbiAgQeY/5JAAkkr4eylwvtexlx68OaBpK4BVg4HqBw8gI4eHe3Alpd5r/lxDr9MYu8RkBMmsTJYALAmfr0dEh2/M9Va3zcVr3j18slFwDSfba22uxcCQ8E
DOsw+aNBJtRiqeL2WKHp9+/tl0utK5Allzp/ly+hyVnEwDyaHgtkMem0YLXw6Q9vl0xArmvAK9TEugUzQtTz6wr1eQ/ZL2Mc5VKEJk3/fRr+cqtCsA/LbKE2MqPb2tnxC3Kfx5KEfaNCnF7yp2n0/FkIEA3TSEYD
jknZiZUDCsA7DeqIVj294F/cbpdbXoMkhtJ9Yy9i2OSnJNzJPybbNFQ8UDAFnGr747/Oo2cS9kvRQ00RBqnnZrpBJUUlBSImHtRQXDDRqyumO/9bGvuRl+BRtAAiE6yEQSAufRXncKerBRNGJUOBZCgD/O95+o+8
ArdsBQQlXFwIKLMygv3RBXACyUPdixjqd3X+cit47FkCkpfCcbwJ4B655fvskPmJGa1RGKcaEA1J2b+5pIEviQG3i1ykmkpVQcEJWxYi6lR5ZQWN04MNsHBN/+N/IZdiAYoG1OisFyb9/JEYpxd6T3d7nnVzKEPV
m/xPSerz2HuxQZqWzSsgLiGYCxM4fZi9m/WgLRl/mGIyqeVmFT9xUY5Je03ZXVnCL7B3O+yKFIN76Ov7e1xq2ZkLsreawFB3mWy/+9ZJs1/z6dvZYNJnquWIIvsyEAAFMFB+ZUCfWZclrSi7/EMGElgI3Ou1R2i8
a00KZN9zY1QJAjV3obD9bkqN1fjWF28anjF59+OZgHVTNb+kKu34zF0dRunstXnNpUqqocVIFrep4EKOSfQ1qGMUeVDGMRDDaoYWTMgV473zH/cbxJVueymBsYAOCgi8hzLNWDk1/ZgsPIPfgTRL7XD6SCqbMwcq
XGSv9vOejKaLY3bGo60fN1y0gIh8kmw29rLN1CN2xtHAFLA5zjlQF/BJY3Cr3s0iSUvncuSw05bLRzVnlFH7LZw924/C2opjs7c0DHaxUpyM5uPt7XGh4+Xl0/3gHjNPTnCoi84WyPYUViUPLMW6Ysbt8fbly9uF
rp++f/p0HFsjYMxHTnfirCRpYcEytBRyq1NYmtb+9uXHj2+PGx2fvv709eW6bTT4PZ7SFFeapaG+ZIsxBzkkmIznIGG/vH778fO3tzT+y9effvqeCBg9EEaijq9WOsVCnda7BcR24kQzUrK/vv349bdvrxfZ0vi/
+tXnKzPPi0puV8DtbvBK54Rnbz8l/mnN9tvrj4TX112O66effuenr/diBhb8ttKgSRokt4tqt5BP2obtn7xptt/evnz79vaa9I+vSQB++nwd1h8uYidCmNw921MV3NHDPSAuluc1Kd8jhU3Mx/3l8+f7fbMcRGlm
3EWYw6WVvM87um5TtFcTUsBUcrayf3gcxz1Xj227AsozLtrnsZA5p2fybKsZLqg2N0dOuxAzL0zqM8PjwjZXZWBZ0oFqm4zu/ZpYfmQr/LhlMXTuAhPeEzGeN/NGjcNNDjGHmqez8f3l69fPn64HXR6v3758+XJr
5QNI0Fim4WcjOy4AW2kLC0B+55rpuH7+/qtfff10ZXl8+/a7P769PaCyq0GRMyU8+RdoBdBsb+IW43Z0W68kci8//c7v/N7XT8d++/br3/39n7/ddsEIbdg2YtDioR7DuOHIU9/CtKFbiUhW51e/93u/8/lOjy8/
//r3f50soWtHGUQWq5VCfrPe9w5M9mcIm2t4VVfgd371/dN2ef3x659//eWRK1hjqjDYVB5Sxh4nru0P05zMaoTHmQOfv3992ej25cuPL6+3XjuADTfv3obSNZnvsVXghf2BXSzZekSZy6XJ8L0cByVb+Ej5c6+d
9DCex3rbyQz5HfuAGTRDrk+ltyjFHblJqdVucNpWQqNl64CWrBl7jXy+PP7G6hvU251qJKo7OxjKCrb1gHNnTB/5fDvPbR+6zoJmBrrNbbuadXCZ9BxyjUU1f9q4ntymS+rY72xhTtolaQyW2JWtcOhx87ylRjQG
Y0M9k9gXGgRSSJYhXLOdAt/gpIFIluohKZ4GhB/YB7aMaZtoGI0pLFAgYynSxyvLTTwXq7AXhClExTzSgklvj62HpOw5YMcaky8pDTm81uZdnifT6Cwod0aEa2wamqSIvN+b9zKsguNb1lyOjBtMc7UYeAHmnGCv
A1+FHVSO+cJjX5vtfoovVGDBeeWbeKyck+8GJKxhK/NlUVv3RRJb+tGnI3+FeblvAzaAR0318rhI2icXKM4hsRMUPvcATLifsOjrYvNfbk1dymodHK4fZJg/DwHpwvg6i8NjVV1cxVJwl05oLOhoQZNq1cQvv/X1
TYV1LGIuGxQW34vZ/DHKG7TJdnuhbcobaRYaeTW1qMpcvHfNg04amZ1XtcHUIvn9Ai3nsDhfhgXR9fbBun2UiRap4GiIsW69+IOcGWKzBtD/5mlgHvcsMWDz/TTst/t9gclpu+ublKGzFQsNEE6IK9FNLcWeRJ81
uD0Jorl0PCS/6GW7EcAQhYctPUEWYJ497QQ72Z47R8VCjB7oD3uEEB5CB++0RrIoNCBjhYa01uX9ULsefLrm78P24RimreomPFpdmYNeyIl61/4cZsiqeO5jRbYYn4eG6S4DnQ/izZvqZb0FNx4s8jOai/hzfXG4
ALYvIAPgkzYu6r0msOHMvU2FzqwebuEjCX6nZGgcZFfcUee3oSrZEsq4rz90lC0TXbCa4htVYQq+L4o0ALT5QAw9yKAMTe7LVtVhk0hdNU/VrfzqzVc/SIN5gqow+f2Uof9p6ArC8BZPp3jCu5fbUKoEtnWWlSLX
5Tylyij4vj+DVNDGJo5tbO3S9thFYmQHD8j3n0K3NGo+pKy9q0p8TyptwyaQaDo5ttGILf+USVuBATf7waVDW5crQJR2P7e1UBsVWeYqlGu3ncV5OA/gzwYlM9NbW9ltOm22HUeiHyP/z9psxXXqj7GN4+EmPGxT
lREONJW9TXDckBq7ac7aMxfNeWLix/2LWMcub2wHMlp7KDRoYgXb1+ZO+jx5PKZiha4mAsUSWMPsAcMLYXfyXPwloUn9JtvuCglwKoJ6ZyNGfMIHDM87Ngn6DRuea9rD4YPxQILfgiAjgLrLyV8O28vVHXgZPP3c
ZwJZ5SLFhQWAHcRWsiImjKSuO/ee+F37NMFlzYNj8PKsId2raflvUzFQAo4ueDY8D30V1koAZXlYYdiZofUJPt0hp37IgrufPLrG73YoA7fg3LbhvKUxhlUu9pmrndyKdpvWPo/ac2Q9shOvrTIExx7P92igMXE6
xNcMYC16lsg3+18hIGBu6HQtU6uh11tGdv4GfWLvbdasZ+tqTzKUa3koAS42q2xL/oQGt22nBf9GQrl+E3ceB7LRsSiCVVTNJofqzeKQBiydaH9vyzrYQh4LfJhOInyNtmXYnrD+ED7pjQJFaQTI1uNCOIzGwidd
beCJeLJ2iyxjUgE7sNFtoTlj8sXzuW1wcZ71vNVe90qWKmDRILfiw+DvZTi8dFaWpZPzwvN+vT/SbNsH3TJq0+Eiylh0zA3K6cKtFTPm/dRayNe0gETcKYpFsD11URLucIs7iSpjiD9WPVhPHXPfLJLVVi/PM8dc
yroa3BHhoWXb4iD4vW5i9WCX0VqxDOdWT8IQms550vqglrZ44OHqZoTEWu5OF5xdFIi94ew7Fsgd1FpU3nwI//7GWyAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgE
AoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCfzvw/wiRUPlS/9l/RAxfy8sq2gvk7J48fMP4hUn/5U9hkvqF6r/6JxuB/TjtmvxLPhtf+nDtRVLvWEcQav/q
J+nw+gdyo7Yf85+kz0cHl9O5i5JgFPh/OmkxYrjTOsy73E36cggDXYu5G3FsFDQWtKkrAdL+aEsgfeyB8+UV6fWNR/xEqIA/E/91osZ/o6ATR7rCfvE7WUynEsi/mP+4BLYMyoQ+Sll10dGF1jyQX8x/YAA5TRjU
oRLQ7vk3yn9RCnUZViQwLsx6AZjW8g8DrPjfZBt+a4PZfOEXZ/IvTgT6TZ8KgH3riFoIoo3+nP8r9p8JAKr/KIRGwvDVsfkj7J8EwP6bGYBrgNxDcT5ZgBX7lwLwZAkWOsDD3d41//yuAHRbPlEwigB8OVl9oYkT
C/avpU8cMUR0IoFMEwvMMM0/vMd+p3VPFYAdA2Hq8p75+6D+rVRw5oAZCPqI/jkKluzvL12IwuK1wwLA4LLSPhBBYMEJ+91S0HsLMC4/n2jf3/z688DakxWQ9fqPBEwTHylaaYD++aPuz2heGSAa1/35Aswr4AWA
ZxEEshcGqNr/jy7AuAKTAMhS/9cC6C3f8wVYqMBT/QdJfmr/P7gAMwveEQA5FUAUoaf2Z7pAvPjx86TKKJi5P9BA02+H30wGwPNq7f6H156oP/5pCsBOVmCwP3y2+O/Yn1P5IzqTv3FZ1oswyd/C/gw8HFfbm4Yz
8/fbyh8tPcCJ+tGZ+PNvLX/e/62pe2qAxtFlYf4GmXa65BXwTABmFVws3eDwzhWAFivwXABOlVKYziXQKcCZ+M3uT9ai/NvIP+on0zPztxjOq/9KQuQXyT8vJjOa4FMOjGTQ0lTSGecW0vfMAJyz57ew/ysCTsSv
FFRosMFrC7gm/Wn88a77l6fkv8+bZdD7jqC53z4jYSkdwnSugPib5RpO5LBj4WSCJpqfqv/qt6empo7VKosLc7d0QO+t0Zmqn1691dovy/vKd0bjh1+zcj9HLT3Lk2ktHOBzAzD88YmBET6oFcBHDpyy4Bfbn7Xs
tm+vUsvvQMEcDk/+/5fZn2ekX7H+/0G8O/z5Ak43uE67D+8s5LrkMEWi/DG65Fr3NVieMmBMV1aWdhkAvTuDe53+vKPysbUWemYOlwvgKbu2LZAPSMCZb/ztBaOMj/tPLL9csD5O7erCg7v9kV88/H+8ZqTxmw+U
pgFIwnvW7n3tfv9OR/PAff3/YznwS7Fxm3O3Q+9N6MMs/tgLOaEJX3PC/2k5wDkEYCeCH6Xgt9C2dwiQ//TrnxeA2qTll4ng38hKSREA0IG/MQZ8jLydGwE2uhPB6S5/w/KZxk8xYCVAeGcUwfeGWvz95BL99fT3
nXjLMtgWY+2H/n/UyUtmPisBjffysTGfLU779r3b7E0D+s7CEwFc3HG4O/9y1cnzL6PDXrt8/E7udaeU1X375S3TgrfRzQ/MI5wOA/njMpM8F9H2396jfLaxzqR1PYPlXvh7etB/YumNJcK9HMDvLebH1QH0+Oyi
LnNlXCaeUmC4muWDBDx5AU/SJdKsHltf0H+c4ns67Sazeqb/pfQ1VRPIfvg1J9+la/Wqsyu4dlTV6L18cI/jnw32jIBTqe2sNw3g2tPVtJDn+Y+8Y3mnbjPZ+rUrsZ/3FvuWqVcCnvFuuZhreyAfMUB7E7/WjsaY
SXpRncwvr9pfRn6RLJdA2Z+mv1e9L37gA8KHQjz2xsnyEm2bWojULnvrzBuUzwnLuZnHwt9EGAxsfPDTuHXz27kvfL62JwrB0z6Y8t428LWVya/ApayCrTsTnTPgg+pP1qY2blaMOpjmz839PDd8AwHPmi+H0Vmw
QWRUihvD4gt3sZxJ/Zj+4+h9aL3jHF+wXFT1zvOZE/0/Uz8/735rwejKprXTvPLr1e8ku/ZYmaSwj07S/Yn+SbTEYHJ0UcUDo8CjqjolnPQP5KuvYedpsSvFt9Y6o8XXfduh1aDP7c5scZ/Zfrb1tIm14QsD+pZf
a2bckfc6+1FLnDV9Fl51bhZrItZk3NnfuGATO2njRAIWVms2ORa8sboxFT0dvgQ7NdWdAyHVsKWzRJO6XIVmZ2sMgTolLc7uUxfttK7R5/uxgrMAQ3u4AD+aId8q99ufXWIvventadhwwv1ZA2lsxM4jb5rQtcqq
Blh9p816MUdJX5i+lf0/MX4lhi35dDWkPbYUt1VdxZFH0ZuE3xmqoSV7JX8td2gL0NTdCEBD/zxJxd9ODgBZLSunq/mcnhYQjW6F0SwM6YmbveO8i6JGAfT+tclgn3pd+y6aNcI04VyOviLAqeCp/WPXzdBOSoj+
iptZyq/bxK/CQvpX3uc9CqjLua57q+aoP1Cn1MMOFDUv/dYJj/YHtlsW9qeMV/7t3dQREQY4DAdAluynWf9P1n9hf6ql2dXQuyiA2FEiC6/TRh+JeLL+w0EQLeTmyKKt/Sj4eCyGsNrGosFK/2+t/0v30x2amvq2
JdS9oi48TVkOnC2wzgFxQjC54KnkoRGmuFKyrgALnCfSH/r6uz5f6IkaWfCO/heW77NFIHGHmdo5Fqdy0MFQTXRz3cACOA10ZgBkEWmX9RcI8lgw1WHtr7dtmsp+YWPB+wLQY8sW3oBXFMbv3IErggM9WHrQ5hA7
8TMLgFcEAQ2AmeAxMtFTNAzLICgTdliCyIJFY4Gb+9wKidW7qfawaDxmXHSsPkDMoL0yDI5cnggAm2UVKOnR1MfAZMwH49AiRirBWhVFWYQA09E4DbMYCpouuFdm2GkyO5on6hr6dggLpm3jkailAxYNBNpxqWUi
J8MhwTY2uwIs5EuiR6/kAxpIstVqoqBzHdIZcV6Ih+BIa9EWrePhuKUIMGxg8Zh5D+f7/MKBZ1IRNTK4N6h4KVy0P3mzxzQchjRfw6jFvgJkUcRCDGR9Mm/0QS3e8aUPbF4EG8xiwYE7qmQbspg2C4bOsq6/yVhI
VrWX7szYsYnBUWitjAVLF5C4y9kK9JwKF0B1xzfjSU8DeGCWj+cFhcC0W85MEO6hsFkTnls16hps6nacKbXNCFRGFUw8gSurQpyLMZbZejfCKnvCQyJnBGjGnAsGtZ5hazCVQFRe5jAHv6kz2YjQCeLsaeSB9C1K
FnudnDjhqZg6SFQPzhgED60tGGVHQjk0QiYMjAKPRTZGL8Qki/pCmT9j7oL5P2OwxGYD2rEVV8pCTrCo+uQGD8Egn2UocGxo88WbCosHMCdWM2i+Tc5qwQx2R4D/dquj3KIlLWMzLe4LgvMYQjwZRRDyQHYFHFSn
9pLNRUqqW+yLkgzGwMlJFkceT6Hpy1wlVFCUWNCKBQKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQ
CAQCgUAgEAgEAoFAIBAIBAKBQCDwtxz/p8hecOkf+s1unw3ppenlUkH5o4GJ82fClj+3/NlxlH9H/WIf+TXpGiLhfAcp3+WP9l/6IP1so8D3DuW3/Uu/slMmVG5JLPjRXkb9pVzpWBNAy1Eb5eUbvYkS2udEOov2
4S4W+8YmrwRQn0q9SFbTtm/q6DD9yhGS9unY2ynA+Y8EkHhe0gn7PU2NsdTIlspjNqYJA+v0WxUD45FSQcBXeSICfXhug4uuq60pj6OQ+5VKAfCLRBeAhYC5MGh/Rfs1TJf6Xaf51om1VaZBMoBfJoBuNVjmRel3
6n+icfVtCWhB0jh0V4g+H10GLwm6KH1tbQXPVOb0V44WsA3jUOP6jxLzAZxL8yieTZ/LQsg4SSRiHP59Yk5ZNbxC1LzY8pa/2LryLGwnszQTofcfRMvxGZRQxgVR5tsXoHoc3Cy1Kc/HF6V4HKGVCGT/Q6hH3mqp
RYfR4acFef5vzQ6mD6XCWKUOkEBVTjwWCwgxw6qisxv8D6nyZa+7q9NQr0bV+RYy5mV2vm+YHzM5e+It7MCAPP09s0DaS7rRLINvhQIkwA0P6qtmGCRGBjeufgQ4ILSXaKVFH53aPO8aTmRKVPrbpeZGwe03RqAR
ba7aBwrmvqvwS4uMaHern8Od4zhyQEPKA3HRyBB3qE1nW1x4ga0WMEDq8Lccj5XgqxO5URr9mv71JRC1RmqQnPsHn4a2ZQi/2OKXLn377fLIBDQhbKEfHXn8exp/UwF0nocWIQXb+oMfHAggtrAnrXma/uP2uN0u
l0pA0/TM/Pv1fr0ebQH0fuDbx5BCbP0Zw88hNnDKt+fhH5mAXaR5ZsoB73G9vtxf7nUBprCL3KTM0Qqb36rrYU7axYrN8u77LQ//msffpXvmNOD1OF6uLy/3wgAmXsYdBINrcEnsfD3+eQg4s95fLrfH6+vjtYhA
N1uUVj0x/1NiQKKDGWVvcoMQ3KH8rabMNBqfMv/XQsClqEAzvHn57y8vn+73a1fBZ37XjcPLP/tf1BUt6leGTxJQBKBRwNv1yMv/6eVlO5iH8M/dbo6vNmWyYzzj6HX5ec/8f80LcOkC2Pi/Xa95+ZMAbJswOHXv
yDHwtii0Tu69iKn4vsutCODt0UwQNfnfkvbf8/DXjZg/Hltl0yljsHF2UeH/Lat/0v9igqui5aTzyAzIw2/mAIaweKapua53UxoNd1IqnJBHr+xv+svVAGULWFzQ4OYxzpkH4+X0we+Xb4umS3F+OUO/lCScQQOy
AU7297AAwCIIl7+OY/Hs9MQnFv2nLO9JBIsDzn4YVjJbwCSE29FW37tbS8znVDGv/0kU6NPY7gGolyBYNDflaoPz4nevTn54jQWmfJEx5vLBITop6bn6nt1AjQNbHFau2qgFIH0YH2dMVQC3/roqcCEGqBiGUfW8
mgOI1V+q7e+xOubyMwN0uE2WcceCABhSRtdQlECNaZ8GpEMDA1zcLsgrmvnPdnGL/3sKJl6O2RJQwvC0FwNgRTD+8nEhxGdsBQSLRXvg1WM/TXyZfBKvTs0qEeQjwGr/SXyIavGZQAHFEj/1O/P8ZUhAhMHVYh1s
Wn+a617oplUGegJIc5rJMjtTjcDUKU/xL9Oy7tUd3+gwnehpFtKjvlWxrjPPlwJ7UWqbCm/gKJ0r6WGwWHhNbCvMy5zSRTEYFKqe8Fh9scoHXNzzFWkkTA6bCe7MXjcEw0zGYIyS4YKAdxmADHHSvP4aB5BJyWjS
fTEQzCxj3D8IDZMr4uoIGiovohQN5Rd/M7ZaeLsNlUeojLKmJ/1b59wxbS2L37NSqJp6YRTIS/q8tqEYOdRDCQo8tb5OPE6924tamQdFWauCGcRM5YbSMAst1PXSR3Gx3EO8/vcmkwk5LBLy1aqZAvc35iE1mcIA
E4KcY5cUi9mlJ3U/Iu9c7JdqIHiulovPdftvt1VQbqU1y6Wzf01hZiFh28gStpoZ5NA0BaY1L500QMvRXlSr/HkKFmWxFlGnMDdF2SnKvdY0o8+zMD4H5q8pLxG4d5ezkR8C/2+jrk0hcx8nj/9SkFN93jQx2+VW
ErMvb2+PvSvBtOQ4snQNlSJ/a6FDt19XII3/qSBnuoVzpR6WZ58m/+XLj9fXiw0vqtQEdcsur9w1lVd1bPerbgmYj/vL14TPn3KmW6aVQ+Gy9G9fvv38Jc1/Vw+tzprhi1HTfrmdF6YxjGpB7vXT5+8/ff/6qWR6
JR7Ps0/Tf3378usf3966AraQq3/2eQur/+o0bcvNJBawfYWAYgG268vn75kBL7nY0wQ/K97j7cvPP759eVx2iBBarNaGBudhRpLokHnvyBuIbv1Koef+8vnr1yQA12vSx0xYSghyWpzH//Jah5cec9TRtWSspopN
AJNSz6khmO5ubLlboJzmf05mIMc72QpkIvbL4/Hty5fGfVjvNv3deK4y2I3w5hM9l4X0qqAJIOVM/57Vv0lErXjtt9e3t1IUUlZLt8k2dwYydL7bVCtH9oO3bCSU/dyW5RZDnORAcmGmDy9YMOoc6JrvNxSb/LmQ
2KriWh/suxzNAxcH0AOHrWTwWQRlb4sNWUqplqtHEOct2zAHuTSn73YJ1EYZnVHd567fVNPI0hTRON83K8SthzEagoyNfE0YNnx1CTTC6v8x1Jklu7C9i7lOXvdKXCwkmov2Lxu5LI9lKk1DkZA1Y/WVfshK0NQ7
Wzttp9UvG2xZ96BcnLPEKJBNaJv1StSoyWVwPc7UM8mQDmhSdkDZH6q25F6lLriWy8wlyZa12xJjdgVjnblPYyAwrDYEmhF0N5icJuj2wKAQIuziKRm2y2ayxqTo0G0KEw728YqMSYAa5JIOc4vIvYRrmCu8igb1
x80yArb4FCMGZWLTC9ZkX4sD0McwBTknpVeNKY3l4gs1xV3bnmNb/Gr6mIEVg9qMg0DuO6VUif/GctuKaIHCXl1I82iwz7j13UaoS7DrTiAn+ENPApK3ES5ANw7NkO+63WhJZqkz5U/qBQ9ZtiWsWjVkzik3csWd
PotsOvey36f1puoB6j5jzoM2bDeYKmUy5sC42eHiXzB+On0pVb69Md8EqBr/rbsgv2G12rKHheAlBzT+N5ssLaPZe6lLzP8VBpB5wGme5EN/v/Oz4MCmFpHtMnXdkJt29nfJ2yxAWLZlWXFMoEqykgHcCy/f7j12
qzrZnZ30Gp9exLSonbsSi0/oZLnhQ1ihkt5nUBeV0fGS7rDnOrDvkoEq3uTw1KIvGLAzmNYet7LurDaO2+gW2jajtOgUYYG6tet3mhmwo11wu3Qa67Q5szKqBZYstEzxGSSNXWfXggE3coppMzc57xGPy/azZYJo
Cnu4zFeya88aGFAvfkxF027gIdCzuKcGddYACTv9c08Ut704Ky9iIl5HfCXXtdLD7D76puLXBL2bJtoJDbPQ2LbWdJRd1RdrgfXKV4Guocqk3k6iSYaUXUrLqco2DImPthYlw847Bvkb+z7ehs6lyrOtOKa+7BvU
WnpS1UtdAonSOHpbQLs9tiUSjg80NI3fQPPENum6b2x5zbLSZBS0O7C4/QQTQsHxCTN9wqXXXVptwWpCuGrNFIsT2Vho+wkY2rGOr3sApJldW3oeBLvsxFIr88iiamByrBxkcvspBCS8YYZL1s5UZVB4bJqtI+6k
rWDYP+MbbdRf0xhj6ApI1j/BnrGms8xW7h07wlozxmrdh07LthvOKwlsSvDGGH1YpaHNfqoIcvfPJCeuH3dkthYou00XxgzkYbV8M0EWYvOqKa/nmYJ7xbAEJgDARBdimwy8Yn7nlZd4EbViaWcu70LPTd8WbRpl
wTEmTEw317gNrr5vps6dcAQh6dmGl+3t256Bn37nvw/MGGWAkScsPrGdKjmTC2J3E52+uArXzbLTSQawm84nlroNBZ5TXAzXyyU0E+Bk8EbDDfzcl60zVtEb3KlgwUr3b9i6zPxJgfz15qNA18kK8udHz/EfL7cZ
uzLBimIoNFe5L26C2vPGtTKylP7eg8qnnseFOr16O7U7FQJuo45DrQf644YcTmQefLnlBrfiuVkb57+IgoSnvanehctTUWLedRTcvSIMCMEFX8waWoTCYq5v3kwXgt5EljGj79WD3rdFbJJYnYtAOLuP/YfOCpFF
rrj5KtjfhT3k5BtGbUPU7FrPNdslF3POrnnDqBDCXgBpLdCek4MOVi8stjmIPNAyWnn57vc7GV8svkO17l5A4+nkHlyjQ99sEcuJsIrXvt9dG5xTAPESq1s4IpqDTvvwLt8StZTkdrghJmiNxEMHEi4HJCxls63X
eM0/eb11mVBtWMHCO7sqHss+JF6DUR82YXU/BQLr+TAUpmJi+32++UD5Dw1YrkJhPTaQOLWievWr/PwARY9O+nbLQEAdafftaoTnsZpgNOng2oBWlhVq8PMxHBmSXiKZNyA6BTs2HvlWWSUCFlpqvdmFJzwU13is
AoOUTJ0pgi0PhHmykIsHMPDTtOb55iWWxuSkCrhbpzlju5BGGY7NbW/PB6enbgiy4mFcIbSRvDg2BAUWNUc949GyyKJvkdb9jAKnCBwJctLF0vTMZeZtOlgAx6Iz2gJxKZm1oo19ALzjsTCIHWD3mOHIE4Hwtd5Z
HteVadFt61tLrXAgs+5WkRXYznK9gS03FF7VHXHb0DVeIhFDdf7koJHMKkPs999oXVN3bnHq5/DFSVlJLuydjRsHaHpOT8LNHBiqlSqO61vArof1StjOS6uLynAsFe0QbvqwuKNAngmy6jSGXsNmvwQL5oPo8yR/
uMfGNJwiInfaw62T7vuAdHQ91aoaa7PfWM5cMQC3XOcTzTQc7ISTfdDHIliThfxQBhHEwqK4NRgVgfxu/NhnjVpqu3iQFTEttlMcGX4HE3Z25lNtLGP9SMaOIeu5rJtGQxFv0akoNDEAJMGIEL/7PeRP1kLF4hIZ
PttLINc6YPvci/1F7tGZUWNBgpufHpkTrCaszBefdLuZDNJCCAOBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAI
BAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQ+FuO/3uX/bLv6Z999C/1X4WkT0mfGZQ+SdoNuH4UbPkzfWzlX8bRvhz9i35TwFu6EVP70iGcfsyf6cZtHBb3ovRj+Q3XF/c/1MuoXlh/Y9+x3Rt/3/9S79M/qFNg
JIzot6l3bK/kYSqeLBY/6vxSf0mlIE+1DdTHrbMn4k68DW48ICZk2jB2eyl9gIJ+P2Ijmu1FqxH89M7nWefgh3UUSJ1emU5ZdNbBiW3tfonIg7QYJ0GynCDq6I0DpATwLxz2CQfkjFBpo4sY7VnZ8hcxAhY34E6x
/p1lMRy3P7GcEFHG3qlofXpRnj9z/TdNvyxQV00/OR1m/J175UhF4X7GLkoAUzYxhYZGAEtbizqyJ6D9xjRGQHXKDeorgDa4uti6bPryRyW627eyDGaK+hj6abKtxqoPUgkGyoUG2rrccx622uFKQJl9s59FGHE4
4D8rA5mk/8EWQXmAnAci+0vSkNUTXDIFkn6fWH8c2/U4jmzwUSnVGiD/jQHtD/D3umht3eDPulzZ7BX3dLskFCFIXE/Tv14zAXkJCBjI/UagmNJfgPdvmlx+zdJFQXDubQZZ7PLwnYB8wZYYcL3eEwW81THBCJvr
MhMF69Knx2pfYf4Ezqea3PTKvPgJt1uRgaIB25bmnwnYmMEIgieD3+hQdv++KOVlMH9PQF2DnfL4t1tiwn4pSlgW4Ljfr50Bo+9eOwK4PwloHzH4Xvym2b+9MiAvQFGBrHZp/CPN/7odJfZYm3cxI8gjAeABpzAC
/X+WQcnyf0sykP7P8lg0MAlA/sxWYJ69+T4Xfdj90TGzd8jombmZ30JAjcTqrCoBafpNA+QdX2f08CwhbuQhRmkq0GPB9F31QNkCpeWvJui5JwN5ABJcJKd2aBFKZMI6BUX/pNrgGkUy+1GdezklxOI94P8wbzVr
3NYgW2Eq8ifFBabhuflhDWG6JzmjoY8+sv8kKKjyUTxtZgGV6UtlXyIgySGY2G7sjBBa0TH77LPByy3y4FsTsUIAlWCghf09JmUMNMzAuxDkLOyZ4zeGOJfpyKzmMoR0f1zEoEdmLOzCfZlDkA/EgqMEd+FoolYV
rQ5fbGLmwi4iXZvM3aGNnYKQaZJuASYPnV1sUrOje/vmkZIqXGpK1oJzGeePq2IJzIopPM8cQsssZ0c2dZkFZo9qnni5GAPU3AqjkTcJOFPNTYjGEMYiumxqtuzqqrMpt8uTT2M/Lrc9a4TlPiTnC0DizAQGKJ79
Ojp1BmRf81ICnmzt03hp+FtGjolGMUInxz6QnWNTG99CRBi9xPqUw5379Z7d/ZZfkKQuecPHIxPQ+L9KRGTIWyESdbE4+wwB5l6DA2XA/bhy8ZbZHz9uj8fj0vzRnDbODCC3zBifTya3Z/3dPW6Uwo1rIqD4u8T/
zP5EwC07JJKn2Z0TAc0PkNvcYwQ/OsNl2d3meOdadKA4o9vtNS+/yFnexjQUGVAEUA42IZcIgOJofaXYoMT/7PCyL9iL9N/a8LJUbCgDOAaQlzT1s+TlnjDD5iyEnOON4nJaSJ4d4mpwXABXZqEeLXtNY52Dju4k
s/KglpTycglnFbgU5RfNbp5Zd3Hlmua12lVbTwZM7genxK3GVapb9aWyaz54kjdjGcOcM6wAzl4XgMbF199nQZVSY8sDqhv02dpo5Z+uQP9kTBRo5Q570aWthGhZgJAAkqeeVZdCM6Y6/CZOOtdhAndlVS/TR4No
a+lhoHTlZUAFETNlL3oWoxkFzrh6YVbeji4Gs1GGhKS8eBNfr5kNhyboi1hCyKXcy5hPBjPc8rFGLvtUeb7ISqKzcVlHXO/EXsIgBnn+ED08C4Zd2iQW3YwSyEuDKMhlqNQyzzq3kkBM5bDGgEUFtTazRQLx9yzY
XK1iZIPxFqO5PrxgxDUtwLqkZyJYb7HRsABLLWQZ/oy+6mMLMFLQ6OeV0fNyhNkMzpc+sABPUsE67e35ws/ZjBURJgFcL8DaOfevm/A7OQkaV6ylEI8hP4PBe66E9tptZWw8A23xrZiHMb+4sporxT2rbVcy+Nzw
r3Jpxn0J3IFp8xcf7bOcG4S6BhuNAcdS+nSufQ9kKu2Iz8NdKvYkONnWugb1YrbcCqRtyrmZnEzSII5nUrgJP9mTmDNJHuzfUPVlWjHgiTBu55UBMZ/mggc/WSzuWaZLUynmhAHb2cTR7YgLoHF3EnwhpjzKNLAB
ayZsi4FdFWDk6lzidUsykbp0R0/57yvh5G46jcUu4AcTjDntk7hgW/F9NH2w/CP/haaq8Vh3dwHa2fiO+8NVoIC85D9uWU8mYMg4B1HbTobvV3nlH6ZKp3V/44xPOJEF5RfbangoAxFjCuO1H9d/1MBx4wl3fXDb
d1sNP4Y9vBA18GG00EBnLcRvk0G0lZJ7GTVvWv4x2HYlbOGlBhKkmjQGcWfy7wvIEz9xux3CRl5pIE31nqURKhmtgMew/a9x/jJbH/hxpYErAeChInEIeT89LD9EPjOfLeaBXRtI5GBpZFSBduvNcYjcLiGGJjKJ
H08bbLO5HANRqLkN8odJOTh+KEh4Szetyzh/clWeMyek6z/oHno+7G7B7TNnFlcyzu/aYJaNZtUH2zdq35RLCW78is8V/HxnE5i/O4TFDT/YvjPxG+oqPiqamy/m9acuf372thXsSoGj+Pnanqw27j7WnLLRuIXW
VdAxeOFora4l1iPDi5ouDynPNL7xTRaR2KzLvjesNKMJbLi3ulqrX7vixVQRrV0kZsPPdjNPnFmdeN2REigX1lmX7WXGDhXPInEtGDS0ny161NbtOblJQkTAIioBxg/tW2KCPMnvfMyFnieazL0zSahtTXpfhX1a
bmjupJHQuPe/aGEa9/BBAFohdG8dibuviwEz6hTrdkrNefT3u5s2lvz8JmXPenEPt1SCa4NSfYG1q42eubVL9dYp1h3Gy1Djk7mtDBsmvKGvvVEg0aKji25ruA3lOv5GrX2K5Tbo/DS8dSoJDx0utTmqMQUUAuuz
QE9fgsaBkvnzQ7MdPza6Hkj7CNpTbBuYG4NLbbxbQ2zbgzJ9oWHrVX164K68T/zB9fJKC6vMtS0aqQRAz17jUO3exH0Cm37626uL9aZWWHRIwlOYLWRb8SzGcTFhEPyu72pWCczfv/oSn0wFSFh8MsesDUyq1F0j
3GiE34qrcTaj8OoKLWd1QJBP5RP38iH0AAkLeiPsEsBOzm7307/XoYfCVSPZBVfei2kj5qZVsCwSbvkby00W+q/NIL5OXHdVnLVBkMZzLg1Y3IcXXH6kALjRPrnbxMe6/MbrDmXMCbij7GF0jXRDafNuZ7/Yr1v/
yOOkc5WHStBsHXMjVusNYWjV7UZhpKHPfFiEx3nteYyHPTeKJc1NOOZLCnk6dptxl8gmH8aC6p0eY7jGrjH0SUBie5Lm5sW2pkS50ZZ/NylsBOXf3nwTNkNCQ6ehQLVYzZN0awYhnFmixhExiyytjagx9UYuHnEy
x7LwjGItC234De2J2/HpPtmUoi2/KAkXDHGnwWfPKKio3DfQuKuhFdTFomPo4+7Rom6f3maBH9pFXc8YkGe210I+th1NdoFIN0w9WJbeU35ZCDy5MPC0QNw3xsVi7vYjQ5QLLVJ9BUjPkEiPf5y+wVkMOmvP6tNW
SwahNQ/xrjMA1NvZKwUX2+K2ttOzXWjBPQB1vcgx/0871J17sv17qtEbo745GzNUbqxvGptH2ZspC/f7YjDunZGOXxhw+dDo2B9hHS7QPuD2ikc+CBO0Kjbj2EjYh7APDuG4ksKcjpPLMXyHf3PuBHxwXcUqArQ/
2fojyDUX/RF2/oAXWxeNCMz3WIk0BuzzRaPNOYkMNYUY9cTuRti1wO7okEjPX2ZTK27s0+HnFVjv4uDL2AoXZe6ykzt4QB8fHnblmU7cFdxQ1aLvyUnxifsUYay6dE97AswbPTnthN0b0JPUvbKPMAZNfH5MzPUQ
0hOSWTv+IZhvJtgPPpV3n+wlzweynnJMi4pWPxEZmuaeWuC5xW2UQR7N6fnaNf5P8d3pkbKpw0UDaTBxfhlOqejVwHKmhtcnJ2avR9gka/lFLqMKOyYsqJg9uuj5Oj5r2RIewkMsK0iJK6jbWkfBigM2VVvAfTH0
iaGRmYc7ZmOOAncyZzH9lpKzrBvVVgvHvqTb8wmrMrETBAhnfY8P7gSKLI4mLDu0ZSgcN0cOe1pazlwxAZNYVCU5O57QYm12W+rkGSDU7Kev+XkKkAlGia8OrSlAN+/788Tnd+bpW/TLPqEGm2DsxyYeb/4F+s/9
Joh1kInFMYtm0YmCYe/E6pQydQ5j8R2iC2yNdVEEgQozyAKKotoENGN1rv7cs4xbf9rrxK41sjFQfC8m+eh33gtwKgD2f0UANWflzkO5owy+wIUkaOznRFGTbkFu28EwjPzmY85OBQWWgMQrUi/PWMTD3gNarZTz
eTJZHRB1Kc2qMc/n2UMnMo9FeD714IFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQC
gUAgEAgEAoFAIBAIBOj/JZF9v1xut8ftkT8fr4/XhLeE17fH43IRoW07rveXT5++fv36+fPXz58+vdyv12NjImm3Sf+ztB/z/0Kyp4907/IjU/rgg5k3rt+n1xsRkn6AO1G5Wi675MHTB6cbbOnSbUv/KN+iDNdu
IoUOlk5OvibNKeGyZxLKnzhfvB35BpUA0fFZbA51+Iz9tt/S9Xu+Wbs8TTnfgPsN8i36xZ16rtPPY99ul1tiQhkiEX0cx/VId2Au9FOjgBvtjYPl8nyDS1qQW51Ael0iO12dmH50Dnbi66iFGZmifvmeVzSt3l7o
S0Om0a/5+joBnToT8L0wVcr8L2X82yXzLw+XqD/u6fLDhi8j8ixSiYi90P9I9JfrKa9dHv1ahieg3kjpEymkZPovefi9Dk+J83o5k64/bW3mnf56mzyBtHyZfXVRMv+2axIA5V2bOXfOs5uA1CXMq9/4lxZwA971
5dpg5XUmmRwp4i99kbMAUdOYvlyk9CPSHBo50haUKwXlmkLQ3qQuv46dFLd1KTLGRciBxVRJ2vNN2w06/Wz0F65y5leer15dOJKWNbNkJ9X8jZQWVgKKuB1FWjaVqWRkLkWj9qrT9R6HEHkOFMLTYl1fXrK4c2NF
uvpRJKqIlPQV4KaDVRkb+xKux6eXfINsMKo83F7z9UUkadc129qlsjUTku+Ylf2eDN7Ly1E4kMbLo7++lvF3svmL8q9NgttiZ4P5cr+XCWTGZ3VMlz86+e3yasqMeXUaXNQ9UZDtRRlrL/r4uGX2NSHofNfRua5i
sa7Z1l27upaFzyb+0i0iSCHcoXOwLmBag6NOn3ini2RtuuSlryrdTP3eXm82oUtAUphsq7hoWOLZLnsVP+Vd/nJp1rkoFrNJANVr26/EUNSiUp/u8GiqUa4oIws3GSBWY5FNEhVnVO2jWmp65aoFmWBq0lQu2qhN
itWnCJfZq5PK/H5UucsK0xSu88EuZnVLnWusHHgow5nVtHUaGDRbxn/1148620q/XdTNBqm5apZV+tDt/2JfK8Mr/0CVmo1XGvQmiQ+sP4DU5aXeSHBgM6k6Z+7Shypf5tCWDl2CqLEGoaN+t24cmx5aXNB1uVtQ
kLh+p/r7ramhwLrVyELAPQrjpX3sPPENuC3o17tbqj9Wx8xNcoEVmwUgYosmuvKMjILR+403+JtNlsEkC9vCofRVBh0tYqmaYU7Eu6SuMboAevuty1VVEYJIzrgHEuT8XA4M6guKYu+dKSuIihzSleffyC+hpnGL
m4bj/wLMaoK+1cuzTe9exVhP3MdV/rbJUJeOLQcLeAOWYeXcCioTu3hxC3fNPHSBFx7nr06jcanqaQ23E+92x1x16RpEyCjLPYirQ+eJ9DuPg7elg3s0epilhfvdIAPTGXWfTX5Ve1Wrq1luvx+HZkwuTLxIg12g
iru0A/+EfcjlbE+7WmAgXsx+TlPaNC5UddoF023CQgPF5LOlfOlF1I+r0nMTNIbAUliDXKfFt84ytbrtcp+T8PIO6Rc3cgGMsEuJQBXgRnjjS7cYEEKD7pgGqWq4W9ANbK4wXt0vJgbdB9NV+Xhj0ni5KR0TcE8n
qnaX0Yal9VPK3eVMMwfBmumPF8jjmrW3V8vKC3ZK1P8yZIHPIAwpZsdFr15cwaPBHRZAov4RCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgcB/CfiLn3//H/zRP/mff/OXf/WXv/mTf/hr+f7f/On/+m//7b/583/6
h3/nV59L+2vtRX/99u3Hz7/7889fHjsfn7//9Du/96tf/er718/32lcge+6Xz92xJNt2TR/MvSmk9DZdcgdrbUfPjdRH6Q3mje698WSXW+4Qzi8onaOu9Tj38l8e+c97bs6tra25uXi711ZRyp0U5fra0LhBS4q0
dvTLIxGQfns97tfrPXeDp0uvpdW1UFuHyU2q7cRCaxSp1Of23UfudjnK5bmTPh8luNZm3dIrXdqEExGyt0ZTbj1ltRv+9fVy29Plx8v9pfSy50E/1WMN19ps3Y4d5D7d0hOWp5C/S79Ll98eexr++nJPuGaiE3n3
cnlujk/g3Dh/KwcHLr3Pt7bG5d7pRP5OpTE5XZ5nn6f3Upqt6+GAdKPcZ/24pZHKSvR+VcnN+I/HbRfe0vDXlzx66dpM899qt3bmSlr1NIHb6+P1Yn3W5TDH5VaEg3MTf+6Krp3wmZuVf3n8zFPiyqq81tooLWVt
08KUvupKem3oTeNTZUDuNk9/OdJcH2WlLiKtpbE1J+Zmy+2oJyDa+ZD03zX/1liY7pw7rR+XW+lT10b78qrrVq6WfDohL1Em4Wi9t7nh/Z5uwnmxbhftU289xGni20s+QJGlJHdi39rhknttluZytCQLZKEsc78I
Yuvgz9NOUpNXndJalqMViYI0wrU1/+bzBVWMqfJK+7xLM3i6PPfDJwbLpRzxeVQRSetHvV27KlI9uFAGl9JWlG9/PdLFnz/dr1ta3yzJWcIyjXLtJxOod2uX1aoNnZV5mb35+NDLp+uVpS7vrZ0EkHthb+3fLs2c
paGQdlHxrfQfL5/y8Pn6NHjShEs9XXS3/nXpHcTU2rSldy1uWWfvRb6oSOKtEp9wsHXqsp1Cga5AKWd/ssm5pslWS3e5NPHer2K9d9yacaG/v7aEltMUR5buTFweubbCpz8e2sfJ0J1md6nHZyoJfHA7h1GPcuQ/
H6QN2NSaz8iay6gf3ymy0c4C1DMgbXZHlW+C8wu11a52V7YJVBEvMlKMfTniU+g72vrVi7VFs59EqoaQNtmsHb+eMCq84cR/0aMD0HysPdatqbXpQT/tYW30Vzv3oS+0VkPrcKv96cDatrwH9M1h5zZ1AyV4Vqk0
qWvzXJ7aVXzLNvAAJ8LIpk5E/neFwcVa90V7rsV3d+p/zbkc/iyXvbyeutG+SoFr++mbPOR17DmnLlDWLW+tnWz8q0Sk9e/Nh/AqgTN12gaPi0x690NHJG3Ct/Zp7ThlayKFi6n2n1cK7DiL9dxrHy02vxb+9i7Z
rbcyt9Mz2D1PtqJw/kEY+ph1qXq/KoQdPHBVwwGC17ef7LhGtWB6lINRXsR61Ptkdz3LQ7h+zWlxO1VRZ767bun6wps1vYOMNXuARw2ld+lbu3T+90quq1pbvqn09m81EOs32Jva93bf9Kc3O0wjYAKqUShnPm32
Qs2nih3//KJ93dh2W/lYLFY/VCTUjw+RqTnRl3UXbJPWjdXktAZ9aT6hm9pvznoYAXUGNTTVxltgXleYL2g1lAeiLoUYjhBRo743n6cvX8j367NZb+mHkJzO+PZ/enPq4q1T76iHXnRrXG9UPMRZXrY+f5Vr685W
LTAv9zDtYueDKsOamjCsLxxByLGUtlIrB1oDvYCauKVlguNzF3Jet7OrHIZwkt5JJ3eOiXe1p+JOAFr4Ya3hvnfbyQSBUFpEQmCB9R64QhCoIAWV3fpqtnPZ7LvHW3xhx2ftKKFroEdXOt5BzwaZHlSrge68x2OL
QwSTAjJav8Jm4Z3w2BaMh0chO1Obr2c8HyOLgeBEWYu91Ev1s3xmetzBD1sxsfNobEdg6mFGdlfb7N2hNLQndlKj2x0WPVzTlZftBmQnae1LC8br0bAahLETMXOMxFEACQQCgUAgEAgEAoFAIBAIBAKBQCAQCAQC
gUDgvwD85uV+5LbbPfeY32pzbOmPvZRW9tIQX3vq6yOtP6XP9O/+Up8lv/3YtqP3icGTKls7BbWHt5M28ejTYuv/8uvczp97l8U9qNwa6ODD98DVj7+fG6dzE/mGDZjQ+dIbsKldztRauEpXifzB9Vp6r1k71frj
QqENDx6ITNZYmp9kvf/xtT7Vvz7cnV2HozYA9rZXvUF7Vm66wz/ZrtfDHsvfe+ikNzwyQf9T7zpqH7lB/c+OtCzlwfjtyfrT02bxOdCt+ao2lZQjBr/Jg9/xnQ3wobUMd2j8bK3Vufc6twD/xVE6o498eOCwp9FL
78S1xlF9YnR7GHf98pt02b08LD5dfmCLrEBnp7KikFUe5V2fyE1/llcvHwkoRxIOhmYtMXHQKfV+Gn2Y+D+m/KTzI1991Ed4K/nuoZzc36VBJ19v9A9zD+yRzzWUJvr6PH9heESu7+ztjYj9gb8/lwbn3Lt/8MaO
T8TwmN/ew9ubsnsPteg7PNReS9EuJGx38hJcmhjb44o/9zdJyI/Qbs3ZDL1SOrh+VRIKL//r0kt/qb9M9O/clNxas/TB3oQ63FT4f3zkcz35KMPO+HR2a9HuT8jfoP3YXvbn9X0qynEOUKzedqUPlLfn06shKGT+
63IuKNu7og/tOcit0dPeuoQI33XDHuAtf73XB/Onyy+tvXS31v3e/9faubSxTk2E/HWxupdKQF/ZvrZ1AvX59mRPhxft5xT+X2ivZ2sKAfXQkJiIk/Qny+PT4ckas/+HcjjqciuHltpbM0izLvmkAtXTUeV9Erb+
dgVqpEj+23ZcpC5APRVQBby8A0d+75j2rh398fr+2bp/p7YF7/WLsq0dmXpc6CiHnbZOv1PmdKvvBNZo1wdC54NUj7cvbw++fvqc38ZhUzdkj0XPP32uB1ao67O+e83+eP3249tDXr5//5ycXTu64N+uJOGl20Pr
cSw3S+707cfPP7/y/aefvr/c63E2ay/s3/BRmzhBqOvpE7lc3t5+fLvJy6ef0vhbF2FxfeK5v1i8rtfHeLczX7cbbZl/tQ1a8JyENmrq6QBs2S9GieqxOn1+slu5fiIDurGxA3zjIx85OhIbXh+3vbUw4j2SRgur
2wevVUU+Xf79p+9Xevv287fXWzlRx76Dc7POZKcY7R1Erp+//uqnT/T661//eLtd7DgScJBb32e30KwncVI8cX/5nFaeH19+JDG66CKb+Bc6L6qY/c1HqJ2nym9g8unKl9e3t8etnwg0k9as0oWZND6hLmPlwE8+
UXdQWcZdHy9vPcB1+W7OuPTez/aGRVns6VIOmlXDRIJvSpBt6qOc7LEgoZs6bh6ldN2341zYh9on/MaHBmgMzbP1LTWqBFF9z4+d4A5NwuitmydmtNRq73q4s2vg5486fKnWaSOw0BvGjKJvEKAyaG+cQvyjvk0J
dR5S1/P2URvBXQOx4HPZf2zHZm+AYn7KLu8twIQL2CwQ07eDeuBFZF3L/eL+5iPGOmE8zkNfetxnb55iqwCnXsS9dYOdS3kt50DtbFRXAYv7hNFftkXqZwboVphdIg+M+cFCtmNI/b2dmtnqc9vbGQnRtydhghXu
IRAEr/rGRtLPZLG9+wSJs87kn4Eu7S0f4A3IjnLwtzlbIXgEPITBEE3XFWY9yfbJ3O0Ob8LB+nYJbN66Hzkifa+X5H/qO19IDT2moyh2cqqvxNZPWtYl+94cZ32zKfIGYnhfK33PCdNP+mlvZ0V7FIgv1gZ81yje
32+nyM1Pxe+XWIFkfn8PF8zbAaOtv2VPGv9SYwU9iQCnvfRoFo1+p7OQv5f3Fbr0yXc+25kz8X6vR6Q9qPpa3pgK35NpOCagYa8ez2S1cenzaz633sIed6iBppv4t+1oNu7zXk+iknt3H+/pvHcjcx7pDi/73sNG
fX8ZNRmmCcP73TH5gDYQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgcB/znhYY5N1/LR+TBkfFuu6o7i33lBr27BnFvcnYE7dBfaI695gD8+47E0L7B527K91X+t1pI+1tIckLm6gxwJ6a7u0ZmaGx2uS60Ks/9nz
nOG5xgyPg1RSWFuUrMcOHr7K2lmPrSR43960ItB1bvSI9SNZj1HvUseXwsXuEaBMfv7aJc7Y82/8wgf6Uu+IZ3v4bFuy3qUztA558o1MFsJHZQIH7MmWMLo9EZjgGZva2ib2yPKROaxSTULwWHK7h/6RkfXaXAxt
OK13x1ZHfB83zM46l4SQf717zb2kk6idSjJQZ/1snfv6nFB4oLU94Zrhr9Zqak8F10M6rjnMn3WAoxcGTyFPj3Flgr+J5x7RSKHqCrvTMjTcnOfh7XHFvQsVHwhMcHbI9425FmYgwD0QGZsrsScaHkAsLNBAns97
kGvW8vxnnB10P+sQW+t6xBmQ8DQB7Rwb5r/Z87+Hoexh1OyHBCLz+wcIUIAX9vnzOA3H00MfNo3PyndrgTTRxD/t/Rweb+yHmwc2/rUFcCZwgjCNHewFW3vI7jz4POgK7R0BWEh+K/9rh2Lot7sD907c5/NnoeXf
pZ54Eu+kZvN9/is0IvJs+NmNd+nUp1J3Ze7mX4a4gScHBo2l+loYTC0/+hhHhtiBgGW80ZkDl4MD165RHolYeT8w4Grlq+S2gwMWH/jpm/EHKyP9nTQYgjcWGtwnE7Qh03iDnfrD9lkvZAgowIn6M5DtBnsRIT3f
pYSje4RThOwOT9V3N2Jyo4/v9QAHQfvNtNk3f4e3dvS7ZnfuTfn9wfDN4u7W7W7TH9nXLt/M1HS5ERetDR6YwHjmhmOBtyVpBwNYoGcePJQ97J77g/FbsO2P+4jY4/3N7RgB5tYb8cNT0KfzTIMHw3ia4J1tvLif
OVsIwLqVtdNHdhTLBW0+pMKpkr55gz/NxwRnLMUFBJAlCDzsvqcxoocmhO1dGsb0gu3MMlCPB27IPysfUxGcuwvnGNhgqmvHNcCMLRyUnbJgl7mxrJyJoIu091hgwXMrag/hDT2AEYIHAtRu04aMsJHFUcPu3BPm
VfWt2xjf00ZptZMA49TtcLJsZIdmNaIWtFJKia42CvZB07vGmDfXnno8EE4u2dl48Bysl2iCAsxUE832/kvcDz2wJSkMR3703I8Obsub4jf2mRdbiqnv4mSiDLEsLd8dIxAIBAKBQCAQCAQCgUAgEAgEAoFAIBAI
BAKBwH9++Psvd+bytOX8GOvXx2v5zMhvACD50eTb9Xq9X++Ga/7MD33f6vNv+4MWpT2dnfrTZluXCOnTHgnbdmo7xF4fGq4PHW9Pf7ajB/1xk/0RpwwX5+926Jxpz4rVx2e3wcvD+esTqKfTBSzYNNIvr8+zrA8H
pvIE7Pa8R9cLpy0bdnV9dPbenqpZXndwfsR8e74/PoU8M27brQ2/Pfm5PpE7PxdS2nPdyxsUHO0NAuzhrOVdGfKX3d5aoNB+uZSnshcO5Acxl/cHYKVAYArXHXt2yvh7eaJ4fiZ6Zs1W3mDgflwbE+FZ8vmba3+q
MPWly8/9vj0er7fHvmemH/lByPd7uk97gjUci0jXC+/wgNoy+9vl8ZqfGn3L3X3bcc/vN5FusG2bPYe+4woPk2+P1k+Tf7yVpy5fJD+H+eWlPAL8OLbarQtLz3IXgf6oPv3X1y9fyvWybff7p8+fP93vx8bQ7NM7
Ba+kvbf9ye35ic2vX96+vN72zL/rPV3++Z7fo0BbELXZvI7fO3QKLxIBif63t9fX/Pj0Qv/nT5n++gxxwmYx4Xt7yn69w145mPifGVj1Nz+H+1Mdvj/mFzh4JXvsalXhvRBwywYgSVCadLo2v9tHJd8/S5XoTiLu
vRay/pQHyl9ue1FuLm8QsbU3uCAVPWnjs2gLbufinh8IW55IT0WA8xts2NPGXaP4lbrwcP9D5sWFLs2ElGdxb/Uh1w3WIV+uF9aTNFwbKusj4ffeZ5avLkK/E9uBo/rNncS1urdHaAu8hQK1Dutk5kSPSbQncefx
mfZNz1uUNtPytHs77pNet7dH++NznMsfD+1+LBJVjFRX9q0eyyrGrD5mV9vCtLftwAdNFx5ne5MsfpWX9iT+/AYFezOJncf1BneR/tDzOtWNssFI+vJy3eobyyRhfH2rb1Ggz9HWp/VePefyw6CLxn7/+lKeer/L
4/Hly7dvr/kG/Uia7E1QOMsPvElElpbkr16+fv760/dP98QcSbr07ecf395eL6+061ss7J2NV/Mm7anCR/J3n7//9P2nT58ycZfXbz9+/t1kDR5ZIptzsM7va5fn9jh8ztb65eX71+/fPyeblx/f/uXHzz/evtwe
WaD1cmn9fHeyDuJ2fbKUL5++fv706bin25b3IXj98njcpDwpWJ/2S11+zR1ReZZ2sdifPr1c70mMRJIxeyRb9mhOiWS3fsB6fX/2vWz5I8/gOLKLP/LhkEt5g4tKvfTLzTlf4ZxL7bOuN9iyAOU35UnisyeDXt9N
ojjX7PO1CfzqT5dIl8Ajf5Ye3Sy6t/IWE00r+2PC/7/27mVHjiM7wHBEZOSl7tVd3U1STYoiJZISNDJnYMuAMBaMAbyxYcCAF17NC/gRDHgxjzMLLw2v/AB+Dj+J45wTtywNvBU1/X8zurFuWVFZWRGZ55LjJ/vU
l/wM+gTp92aU9BzZ910sAxfduor+kAdfQ9lrcLP+5qb/h0HuGUOub93/VuQxbF8/18UnyxFHjpebKAcXK+7t1hX022+QW4UI+7If5J5Gpap3/n3q0w3l1WOfZ1l3Itf90Efv/nR+i/7J1M2EpO1BK2Xf97Mov1Hr
gtHyBNsaVKofnBtsopS/49IhyfnQSu63BiD5R3Dvahj0YK0IhnwcDrUbSwv4zYXbuwSJfYnrtRGzNk728tagqO9mU+Zwvjbocce6YYNtQL6Dsz099i0LatnwLoPkXHouWMOEPMm03jgx76zd4A3+KnT+6Fz/mQ/5
YJobkoTQSv7r3uraJNI+gqPFQ+ei9FqKv/wi1kf3WWy1z0H+k71V5Hfyxe9v7Bvp9Lu6q2/A7re3vd/KytfC+qH01+q/18G1WPGaMLG3g0bwrQtBjvmuA1++oDUfo+u2IfufK/t636Gni8P3V3XdW/eNZAnt0NVW
BnkW4WsF+fYEIW9sPuQv9UucsyZadkt9M64dcEJN1Mg3LOW70PVt8uU4UvbF9o2r21C2dCk9hboMwnIYu67v3h156i/+5Nq+XJdwZZM0LWl92FiVuc8zzpaqGrvdza+zNOqL+1W+4tRlf7VjTVm4rRrWlIyn/vgX
YrdltYeE61o++dauo41w/STd1OLpgw993Xy/Wq5cPUHNC4mrsanvoPWca2m4od8RyohE1+8xXXeSP1mdvyZI+y4BqPUFCV3+/arn108SK//fXEEAAAAAAAAAAAAAAPDLskQN997u9/tjtpXAYYsCHC0OT/45axiv
/DVaaJ/3YdpK+EsroW9BWxaFYCHzflUccxXPoJHrYx+770INtZNAKotibWVjXQ5bsVgw/fvcAgFz2oC8HYt7HySATwK6uuL3viu4moyrUPKosa5xkcj7tGXyrtNz9PFaNY5JS7H6YVXFXWJdJfZd8iZiDnseR98F
NZVK86GryDq0yttpA6JETmvgtQThbmbZghoz15V5twGQeD3vuyfQ2HV5grQB8viNpGgMrguAae/WW7hwq59tuQ/6+lsJPJfHb/LrO9fFCOn70LrjEq0X+jL3Emu5TPIGnIYBzzIALd6u1Q6tEbeDu4pw0tjx9Cmm
ARz14euinRotW57EhVzW1pcgQHkTU6yZK6Mf1qFVTpNNupLmQ6n3m+PPNHhb90J9p622bGsuUDfVBwu3K7FUEr5neR55Rw59GHhozQbqG9GIvlIJ3WnssO51Fnc75ZBpd9Xzor542sKxBuY5ix1On5qMWgyS0CMj
uQ7Z8l25dnnJoQ+Hk1wR+dTnMX23p/2y3y46EOW7179+Dk+aW8+O+vqy27m4LJKCMEW3Kjmcu26UTQ6jz18Ki5iSZCPZ7dIOIgclScGI7ifBSyXCKf3LHFr8dw78le/d4GOUtz/FeFUwuR2IdATH1gXB509QQ4fT
m5avUgz5A6jjVqvo2nDM7QuVY/cl8lcid9OWLxJ3vHrtqzrowc1dpX6Jt8tBsBp5H0OOuO9Hry+K73L8f3lLNYbdW0qIxmu3erSrsuS5TPfcNqcEHA45g0EOB6uCwG7VacSeb3bBdwHsLpcy1x2mhUt7d90vpRw1
2+uvi3zne4e2r68GMJSGLLMrO1DbD/tvS7gauVWXmBw/77vuCr6lp9VYzKtvngU05zi8uX6rVlXkfehKnQe/jjmvr6/x712h+fy47tdu/Sbae6kh1PNqvNqvTBmD0Fdcv9qAmj/Qb8F1Ify6y61KUtdfk7k/rrhV
ix0f1l1t1nWI86CMfa+aPjer9p4Iqx32+jg41gP0aj9w9bNryS7dT1Con9BY439bIHD9rSnZRMFfB0zW+upD97LlvfdB+hbI7dYF0tcF8duftNTGVgZbo8hbCGw7XId1MevVE7WXL32cuoNObjagv1yaiuHc1YdY
gqCD5mvYQWi1l7bfyqmf2627FnnLWYol8aGExob64PS3JfSV9stvdR3+0oIqtNL1LbZZnmJfh8yF9R60iv0OXUC7b8kAzh+7lgV9pXvfvc+a2OlCzWAqT3Fc7RWhb5bic0ZETosL5aekJPDo/Y512Frfm7IbWj6D
7wPy85PEuhVH13UtqHPDvKMMks3kbaJkx/O6HWWn2K/bZ6x6WJTMuVrcPdRxLCm2Nv5uPTPyJUq/vIH2ncgjEC3FN/3b/upD64/lPk9QfJ93a3tCzH+F7fr3a7UltosMNSuhzBRDGYW0HdurT8137cNCyaWpy5ja
oMfyU9Lft/0Xru+DUJoLlKxhv+oTEHJ6TFj6XObWR6LPyql5M6tw9rzcmq7arPluoVBXCi1Bou9UoB/k4l3X/a3fh0KbpMosvwvmr/Xt0444taNF+SRXB7D2s14mB3Uj9Rmm1aaHLmTelXTw0nPuKnfc7jD99OHt
t6+miuV2D96vd/GWD9Y+d9//OobW8sEe7btjr94ytfYbwa8Ovy2dvU0vu7TxfJfYz0jXq4t61Gm/FnVvqveb2sHS9/knbfRC+/Wp2TeBuv8AAAAAAAAAAAAAAPwZeRhClArJL794+/7r928/v9uH+ebx9Zfv3r15
/exy2FhwQykqv0wS76AdAbQeudaY1jKIMUzTtkae19vd4EtZ97idtAqxhOhutB75kKNzNFIhTlGbDkhMs9Qeni10fi6FDUNYpCx9dPn5vUWmzyWYQQu/S7ivBFHPuVa83u5KPVuNWtIgYYvRlts3OcRLq7+WEuVe
S2ZrfNKmBFINmgOhaQ/yQlafPKTHa81VyTXQ3ggSOSz5FFstnx+CPP+goejzvDvsNnMab8m2sCj/EOZc81oDp9MdxsFNkzRhmBatNz1aVLQUhZYy+ul9Oy2vv0g56smFOWjNaklX0DYNwyCBy4uFPruoBWeHElg+
ag16zfiYrBh0HHPYtdeXkCYDuX3BpJHfEl9pYVjSgGCwYDS9g4U/afy3z6FuVvu3hIfpzRbf7XL8To42DyUETRJAcoFf+xjC0FJBLKhtDC0IsLWacDU4yZdnK3wfsCyPaC/Wh1+1cFXd0KuwbF9Kx7ZbS1xrLfZs
/zW5PiCwPIOV5Jc7TCH8JPWiK7cv9WNrUHUNK2pVTsOS798ie/yqlOzUitq2qFVfC9SH5Sq8rtTSzeGVHAABAHiC/vD+V3/xq/cvj+OzD999/Ob1zTjdvXz71RefneN8c//i2eUmOOtGFYLNmqW7kzQmsjy78V7z
JaPl2UnbhCjT9CmUHjLPpAmMs/lkXkZoY6hhlCXA6B+HPOfUyXu0uak8XPKM02T1lcxc07zRmlLJnDfqHH/YDJIk6F5ZxqSTWbH2mNFMk7RCkczItDmvBktiDpKsrBsuN0qCoHZ6mh4tzdn7KOuXSRpO6TTa50TU
R5sX639rNqVP8/jNnJ5Pe2TFFzY5l1GQjE15+EZm+U7ycNM7eaZza2+dcGSMhnEnq4QQND1xurckCzfk3GlJe00j4yz/c4qX2pNCYsWlWrwMTVp2yYIpPeFNbhyR2yi5oNsjOSeSjOziwVpO5Bmipvza81lqj9uU
/IY+XWCosedh9K4Lv7fmD7UOf6itc3IuqyubWtoDaQuI3N7A8ivzCiBPdK1/Q+kMkVdgOUNDN2rfT1J9zkbRJYEtzM5tHuvzUszVKv7p8cf2WvaEQ04Zt+0ejrUTk3Ntqdg/ftU3wrcJvv37Vrt2rZI7QjfLd0u+
2dXGI613kDxiCV1iVZ7jhy7PbiktGbyvN/d5UN38vzSFW+W7Ti50Ccpu1Xwm0AQAAIAn6d8vl9NuTpPX7f54PN+eb4/7xY2H0/3l/nTYDO4rmz4PJV/b+trJqfQ0FU9z1K8HqdJivUnLWXSdzOqaYJp+pSemrSNl
bbJWmoQmXzs9r251ZtoMUbrI6oT7vXRwlRfwlkasCdVaaMYe/5m1qB10mVHKX7iyaJmmfQw2rSzVEGwaWnvsjtHKDVnjX2eXB/TsrS017qfcyjfkhqR2rtwavSZfBuu1G61eS5QrAWOe78vDvpOKQPl/sj6Rqxey
sMlJ5fE7W1Clm6Tl6jbdro0X9e3INn1w0e4wSVfZ7RRs+TGU3lSvpMOjvBW9w3byg7XK9bmSx0WTbOXT0k2M0lB2GEtPZbly4ENu3OWca23EfG5BGG1toSf4tS5KWuBp5rbtC/4oy5d8fURKzzi9ihNttp486HJE
ry7Iwmj0i94ey2WRl9ZocdCek7M8frFLJ9Z3efh81DvoBRK5/uLs4ot8Urqueqm32qJHBl5Skm0tKp/kmF5/9DmH3EbF+voFZ22dh6N8Vna+PxdOycUKdE8f0tzdB9szXNeOzZdvgnT4DDq4XeOvUolG/r8L+jWx
zp9teWUjkv52U5s152aFmvFury3v/GK7jlS1yv2k88DrqPnhRsotLXGxyzlaR8cWnPkVDnKzPD5vgb20XcuRf3IEBADg6fljLhCVp7M2SynTm0HOM9diLK08Wi3u5VcdX7siVLVdb7SHhtXNoa/vVWoydcVffGtQ
G9anU9vjwyrQo4vf8LXmWS3S0oqRXRcb6mq09V2p3U/vch3D0W9MqQ/2J+7QV4Dz3Ry71Okp25gLbJWybzXQpfUfrjVnSnxHG9JQq+NdbXetDdU2pdus/hV93b7SDr0/717LrLarBOEn7/OqDFFXdiZcFUnKldm0
53p9E76rJFnLtpVe26X9r3PdzfUt+75Jryu1wGpBMN/tGV0ht1Cqhq5bFK92qFz8ytdPqJQ+Ku936Nr0lvbJZX+2yDFXN6nVuW1705iXFaFeF1kXHBxd35Q6fyG6Gk9jXzqo69dePqixLIvrPuquynECAICn5r8O
o9uen7/84qu3b18+HON4evbqzbt37968eXy8vzltopXVl7PLcjo+zVXmcZPP+OdT9VGr5m+X/bLEmG7eaQlyjdrx5VKAnrw+LkuaUG00DH4e7azsLmrqwLLs9+fjfol+czgcdrvNaLXb/cFK+i/b/fl8Psrtu5vT
abfJVwTcRR6utx9vz7fbOGxOp4vG2Vvp92c5qGi7PZ9vj9tp2Bwup0MtTO9eyMlbeQa5/rHfx2HW1x+HXE7+UaPk5az3kt6CxD3t9AR7ORX8KpbwdDkxnkZLw4V8rf346Oykq10YyTVQNXreTkM/OjvXnEZVcx40
ecDC9zWE/tGuSEjywOFmt/FxOco1mu02n+Z+IbPHcUg339xfbnZj3N893N2dNb9AFnXP5NmH9OSny+XZ5TDG493z53cy1BrT5TS+SJ/+dH+57MZwvH14uJWRstLrN1bVfdwcTjLuQ1zOt3Jz2gB9/ZNWjZeYqbSB
u3kIi46jnsOPmv9g2QebtFvs5jQbnWQcl6WcEbd658M8bCy7QjsgWCKHjaxuvzWh8BZKNlnmhK0t7by95D/oJaBSd18/E2/1Te10uF0gCrnwbChLkMWtUhdKhd+6XFtqHdrQJugulPh6t+3Lw7q2Yi0LtG2N/ckr
ndBCdHx+fC3gW3NZyvrISX6A3rYqj55jnryr9WPt6WqIUIsBWtaLsm6RxtQfAICn6m/isr99eJ7mhMfJz2mSeLncnA4HmT+nqebx1msCpYYw6Nw2h5bkaKA0s7MZlWarStOsechTKUsJ9XOwyHddPKSJ5jDnrmBe
J4bDxvJFLcVAHm/xRTlYPK0PbK4iawSJ5BnzraHEpxxy2fWYo+fzvHwIFoPhb2osS5n61dPeuv64yW0SZHKprxJyIoP24nH+oj19ZII7SOauzctt7iSv4e/1jVhubRoxicWIoWWfpvm1swm09kSy3lah3cHd59AU
Xc9IjoGMY6i9Z9Lt5Q41tiXWThjpTy4uJ/jq8iIvLSyCXGeoFwvPH6xTlSUZ5NB+HYdTjurXAc+Zu93N7hC6DgiaghBqJw3Nv87NDXyX2RtDOzM/lvDzwU7al7zhNh0OfV+DnI5rDUfkaafSX6w7i64z/5Dn1/Xy
U57+1mexhde+zp1DF31WukdI/4zQNzXJHedyc4b0LMdWn7/uk5bxbkN17NrG5H4TtWOIvMJx/f7yd6e0Vwlh31/HKXP8mkMR3L7rRdFis8rbtP4XtUNeaBdAykJh23clciXvwXVXngAAwFPzj6dh+/yLt5+f/c2r
d1++ebHRE9nbJTpJQx2HnfR4k0RX6Qeb5sAXmf1MmgCs59Bf6NwyTYbsfLt7rdH4kqDq9MT7u/Tfm91uHoOc+J2md2kNIKf4ByftQbfLB8kETuuNMSz7/X6JX0p9HznDHix/9nWwZYck6Moa5IXW8Mk9VtNfNyVk
Kc9m5HqCpsnabMfPdiK5tsXyOZjbryNc8ET958Pz2+0UJrks8nB7d/ciOs0h1yzztGu/cdaRWlInZOr/wQokaaEpyUT5bsyXuKLVGvo4WHK2ztfTevI7TS4PGgiU1o/xgybTOAnAd5I18spaaWsKuazsbmxZ663S
VO0vaik4sjiJdsljyKxBsCv5AuNWL3zkZrxpXbqviyN70L52KrPXYQ942v5b2rjvb8/nrWT6xOXBEkO0a6Vc9b3ThCdNy9LLtLdlDStnI+SqcGklOVhJgklSs5Y4yQ6cTzZoxQf5uZC9zv5A86C0bMO29t+zhJVb
PZ0xjlrJIH11nssrzfpkchV0fNAzOFZ6TgqePQ96QkUvMm42u82DFj9z1j/9kP5brktL1TrNP9rtPtumH52l1FnYbNgDnrb/zW3SpTCHVtBz7RKsTBDmVdNtr/2Cu/BNN7YA6XyCp5y8yxljNSaznpQJV610WzBv
yF152ya4ITdsLBU3RquTV/tnzqUnZC6aMbYktu720oK21PPI558cfSCfuv/54utf/9Wv3543r//yxx9/+M0Ht2yPx/Nx8puTxJuMc5qW396dF384XU6HebxM2/Pt3e3W7zRxeHyTvj/n9OvhdzenTTrEf+M02Ce6
2Q7431u5TU0YlqiOH8Zxt7vZzVEetd9OP8y70+X+fhPOn30mYSvfb3Y3988uu3j7/Pnz2/3ycd4dLpfLGNIETXKT38lq4ZSWC/ujBrG80KqX8xDjXtcLFz0Xn741mhEbw05nSppxrKfOZ2vK7EsDX/aApy1KvdWQ
9t77y2Ez+HDScDavFVvlZP691HUK0ZKY06H1tV6tCjlmaHDvXD6U5upH3/pazEmP7h/z1H7SaCoXPtq1JrkSpH/wjc7KZY09aameN1bEKGrCbzo+3+e1bVnG7oKlTJRrOD6XNtWc+aDXwZzraoFOdker2iTxQvUa
Acd+OPfHF9/89p9+OG0uw7DZ3Mbh1Xg4hIfoPm5O93cPMf52dzi9TwfS3+0Ot8/TTv338/jVlFa2f785fh4GF3/u7b87vvzn3//DX3/1xp12t+clfDvMr27vtsv34/zonp+X34zD5su78/FDWil/Ox+3X4bJvXiz
7F+k78Hm3bD9ubf/67svXkrY6jkdEdJv5vg+HY7cZjP/y3aKw3jZ/V4anKelzd95C2D8td+kH7slvpUS2Okn7ufe/s+kwMbu4P91SEs7H7f/JgeouL39W7eX8nPbjRxM3ZQOjVI7YpEzGt5tl7CkmameJfmZ/cfL
z+6m8f7xMKXVb1o0PqZjvZzY+TbdNg/T9P0Qhs2wnX50czqyT8uPaQ0aol9+l2Y30ydQQO0Pcby5f/F4eJV+RzbDfvom/dzswnH6eEhr27T0/bi5Gfe3w/RtWt7cLcPwzeDO6Us7vvPbWzf//McffoQAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ8CzxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAD4BniEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwCPEMAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgEeIYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAPAJ8AwBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAT4BkCAAAAAAAAAAAAAAAAAAAAAAA+eYEhAAAAAAAAAAAAAAAAAAAA
AADgk0f8PwAAAAAAAAAAAAAAAAAAAAAAnz7i/wEAAAAAAAAAAAAAAAAAAAAA+PQR/w8AAAAAAAAAAAAAAAAAAAAAwKeP+H8AAAAAAAAAAAAAAAAAAAAAAD59A0MAAAAAMP8HAAAAwPwfAAAAwC8W9T8BAACAp4Pz
/wAAAADzfwAAAAB/fkaGAE9YZAjA/g88SZz/BPN/gP0feGrmX/j2T2w/28/+/4v1fw==`;var Yh="envmap_common_pars_fragment",_f="ENVMAP_MAX_LOD * r * ( 2.0 - r )",yf=1023,qh=Xh.length,Zh=null;async function j_(){let i=Uint8Array.from(atob(xf.replace(/\s/g,"")),o=>o.charCodeAt(0)),t=new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),e=t.length/2,n=vr.toHalfFloat(1),s=[],r=0;for(let o=0;o<qh;o++){let a=128>>o,l=a*a,c=Uint16Array.from({length:yf+1},(h,d)=>vr.toHalfFloat((d/yf)**3*Xh[o]));for(let h=0;h<6;h++){let d=new Uint16Array(l*4).fill(n),u=new Int16Array(l),f=new Int16Array(l);for(let p=0;p<3;p++)for(let v=0,x=0;v<a;v++)for(let m=0;m<a;m++,x++,r++){let M=t[r]|t[e+r]<<8,C=m&&v?f[x-1]+f[x-a]-f[x-a-1]:m?f[x-1]:v?f[x-a]:0,A=M&1?-(M+1)/2:M/2;p?A+=u[x]:u[x]=A,f[x]=C+A,d[x*4+p]=c[f[x]]}s.push(d)}}return s}var vf=(async()=>{if(!se[Yh].includes(_f))throw new Error("three.js changed its environment shader");let i=await j_();se[Yh]=se[Yh].replace(_f,"max( 0.0, ( ENVMAP_MAX_LOD + 1.0 ) * r * ( 2.0 - r ) - 1.0 )"),Zh=i})().catch(i=>console.info("Room light is made in the browser:",i.message));function Kh(i){if(!Zh){let r=new wr(i),o=r.fromScene(new tc,.04).texture;return r.dispose(),o}let t=new Us(128,{minFilter:ki,generateMipmaps:!1,type:Zn,colorSpace:ws,depthBuffer:!1}),e=t.texture;for(let r=0;r<qh;r++)e.mipmaps.push({width:128>>r,height:128>>r});e.name="PMREM",e.isPMREMTexture=!0,i.initRenderTarget(t);let n=i.getContext(),s=i.state;s.bindTexture(n.TEXTURE_CUBE_MAP,i.properties.get(e).__webglTexture);for(let[r,o]of[[n.UNPACK_FLIP_Y_WEBGL,!1],[n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[n.UNPACK_ALIGNMENT,4]])s.pixelStorei(r,o);for(let r=0;r<qh;r++)for(let o=0;o<6;o++)n.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+o,r,0,0,128>>r,128>>r,n.RGBA,n.HALF_FLOAT,Zh[r*6+o]);return s.unbindTexture(),e}var me=D,fi=matchMedia("(prefers-reduced-motion: reduce)").matches,ye=(i,t=.5,e=0,n={})=>new ui({color:i,roughness:t,metalness:e,...n}),Pr={yellow:16754688,black:1513759,red:14032684,green:2071893,white:15330543,orange:16738835,blue:2845664},Jh={...Pr,black:1328856},Mf=document.currentScript?.src||location.href,$_=i=>new Promise((t,e)=>document.head.append(Object.assign(document.createElement("script"),{src:new URL(i,Mf),onload:t,onerror:e}))),Qh=new Map,ty=i=>(Qh.has(i)||Qh.set(i,(async()=>{location.protocol==="file:"&&!globalThis.localImages&&await $_("local-images.js");let t=new Image;return t.src=location.protocol==="file:"?globalThis.localImages[i]:new URL(i,Mf),await t.decode(),createImageBitmap(t,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>t)})()),Qh.get(i)),Ho=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(i=>setTimeout(i));async function ey(i,{layout:t,onMove:e,onSelect:n,onHover:s,onPress:r,interactive:o=!0,labels:a=!0,view:l="3d",clear:c=!1}){let h=performance.now(),d=async()=>{performance.now()-h>8&&(await Ho(),h=performance.now())},u={alpha:!0,powerPreference:"high-performance"},f=Math.min(devicePixelRatio,2),p=new Bo({...u,antialias:!0,stencil:!0}),v=p.getContext(),x=v.getExtension("WEBGL_debug_renderer_info"),m=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(v.getParameter(x?x.UNMASKED_RENDERER_WEBGL:v.RENDERER)),M=m;m&&(p.dispose(),v.getExtension("WEBGL_lose_context")?.loseContext(),p=new Bo({...u,antialias:!1,preserveDrawingBuffer:!0}),v=p.getContext()),p.setPixelRatio(f),p.debug.checkShaderErrors=!1,await d(),p.shadowMap.enabled=!0,p.shadowMap.type=Ps,p.shadowMap.autoUpdate=!1,p.toneMapping=wo,p.toneMappingExposure=1.02;let C=p.domElement;i.prepend(C);let A=new Qi,E=new xn(27,1,.5,200);await vf,await d(),A.environment=Kh(p),A.environmentIntensity=.5,await d();let S=new bo(16774112,2.5);S.position.set(-6,13,4),S.castShadow=!0,S.shadow.mapSize.set(2048,2048),Object.assign(S.shadow.camera,{left:-7,right:7,top:t.battery?11:7,bottom:-7,near:2,far:30}),S.shadow.normalBias=.02,S.shadow.radius=4,A.add(S);let g=1,w=2,B=3,I=4,H=(b,R=g)=>(b.layers.set(R),b);S.layers.enableAll();let W=new as(16722456,0,7,1.8);W.layers.enableAll();let O=[],Y=b=>{let R=new $e;return O.push(ty(b).then(k=>{R.image=k,R.flipY=k instanceof HTMLImageElement,R.needsUpdate=!0,J&&Pe()},k=>console.warn(b,k))),R},J=!1,it=c?new $e:Y("bench.webp");it.colorSpace=je,it.wrapS=it.wrapT=or,it.repeat.set(4,4),it.anisotropy=8;let Z=new Xt(new Dn(90,90),c?new po({opacity:.42}):ye(16777215,.8,0,{map:it}));Z.rotation.x=-Math.PI/2,Z.receiveShadow=!0,A.add(Z),c||(A.fog=new io(802674,30,60));let at=new Set,tt=b=>{let R=[];for(let k of b)k.traverse(F=>{let L=F.material&&F.material.visible!==!1&&F.material.uuid+!!F.isInstancedMesh;L&&!at.has(L)&&(at.add(L),R.push(F))});return R};{let b=new Wn,R=new $e,k=ut=>new Rn(ut),F=Object.assign(new $e,{colorSpace:je}),L={blending:Is,depthWrite:!1},U=[ye(16777215),Z.material,ye(16777215,.5,0,{map:F}),k(),k({transparent:!0}),k({map:F,transparent:!0}),new xr({clearcoat:.5,transparent:!0})].map(ut=>Object.assign(new Xt(b,ut),{receiveShadow:!0}));U.push(new Bi(b,k(),1),new Ts(new $i({map:R,...L}))),A.add(W);for(let ut of U)p.compile(ut,E,A),await d();let rt=new _n(1,1);p.setRenderTarget(rt),p.compile(new Xt(b,new _r),S.shadow.camera,A),p.setRenderTarget(null),rt.dispose(),await d()}let ot=new Map,xt=(b,R,k=0,F=0,L=0,U=0)=>{let rt=b.index?b.toNonIndexed():b;U&&rt.rotateY(U);let ut=rt.attributes.position.array;for(let Bt=0;Bt<ut.length;Bt+=3)ut[Bt]+=k,ut[Bt+1]+=F,ut[Bt+2]+=L;for(let Bt of Object.keys(rt.attributes))["position","normal","uv"].includes(Bt)||rt.deleteAttribute(Bt);ot.has(R)||ot.set(R,[]),ot.get(R).push(rt)},It=b=>{for(let[R,k]of ot){let F=new Xt(jl(k),R);F.castShadow=F.receiveShadow=!0,b.add(F)}ot.clear()},he=new Wn(1,1,1).toNonIndexed(),q=(b,R,k)=>{let F=new en,L=he.attributes.position.array.slice();for(let U=0;U<L.length;U+=3)L[U]*=b,L[U+1]*=R,L[U+2]*=k;return F.setAttribute("position",new rn(L,3)),F.setAttribute("normal",new rn(he.attributes.normal.array.slice(),3)),F.setAttribute("uv",new rn(he.attributes.uv.array.slice(),2)),F},et={plastic:ye(15132642,.55),groove:ye(12171958,.6),hole:new Rn({color:1316380}),red:ye(14229546,.5),blue:ye(1525448,.5),pcb:ye(479278,.5),gold:ye(15248965,.28,1),steel:ye(13948892,.3,.85),can:ye(11843515,.36,.95),chip:ye(1776672,.45),black:ye(1381914,.42),cream:ye(15723485,.45),tan:ye(10910797,.5),cable:ye(15001064,.45)},Lt=new Qe;A.add(Lt);let Gt=!!t.battery;xt(new Ci(5.5,nn,8.2,3,.06),et.plastic,0,nn/2,0),xt(q(.26,.004,8.16),et.groove,0,nn+.001,0);for(let b of[-1,1])xt(q(.035,.004,7.4),et.red,b*1.84,nn+.002,0),xt(q(.035,.004,7.4),et.blue,b*2.43,nn+.002,0);It(Lt),await d();let Et=gf(),$t=new Bi(new Dn(.104,.104).rotateX(-Math.PI/2),et.hole,Et.length),Ye=new Ee;Et.forEach((b,R)=>{let k=cn(b);$t.setMatrixAt(R,Ye.makeTranslation(k[0],nn+.004,k[2]))}),Lt.add($t),await d();{let b=document.createElement("canvas"),R=200;b.width=5.5*R,b.height=8.2*R;let k=b.getContext("2d",{willReadFrequently:!0});k.fillStyle="#3c4048",k.textAlign="center",k.textBaseline="middle";let F=(rt,ut,Bt,ae)=>{k.font=`600 ${ae*R}px Arial, sans-serif`,k.fillText(rt,(ut+2.75)*R,(Bt+4.1)*R)};for(let rt of"abcdefghij")for(let ut of[-3.93,3.93])F(rt,cn("1"+rt)[0],ut,.17);for(let rt of[1,5,10,15,20,25,30])for(let ut of[-1.62,1.62])F(rt,ut,cn(rt+"a")[2],.15);for(let rt of[-1,1])for(let ut of[-3.86,3.86])k.fillStyle="#d9202a",F("+",rt*2,ut,.24),k.fillStyle="#1746c8",F("\u2212",rt*2.254,ut,.24),k.fillStyle="#3c4048";let L=new es(b);L.colorSpace=je,L.anisotropy=8;let U=new Xt(new Dn(5.5,8.2),new Rn({map:L,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));U.rotation.x=-Math.PI/2,U.position.y=nn+.003,Lt.add(U)}await d();let Ot=new Qe;Ot.position.set(0,nn+.012,cn("1c")[2]+2.413),A.add(Ot);let ve=.25,be=ve+.1,fe=ye(10470554,.4),Se=(b,R,k,F,L,U,rt=0)=>xt(q(b/10,k/10,R/10),U,F/10,be+rt/10+k/20,-L/10);xt(q(2.1,.1,5.1),et.pcb,0,ve+.049,0);let Fe=Y("pico_top.webp");Fe.colorSpace=je,Fe.anisotropy=16;let hn=new Xt(new Dn(2.09,5.09),ye(16777215,.5,0,{map:Fe}));hn.rotation.x=-Math.PI/2,hn.position.y=be+.002,hn.receiveShadow=!0,Ot.add(hn),Se(7.6,5.6,2.6,0,24,et.steel),xt(q(.62,.15,.02),et.chip,0,be+.14,-2.683),Se(3.4,4.3,1,-3.4,13.9,et.steel),Se(2.3,3.3,.9,-3.4,13.9,et.cream,1),Se(4.1,3.6,1,2.3,14.6,et.chip),Se(2.3,2.9,1.6,6,14.8,et.chip),Se(1.5,2.8,1.1,5.8,19.2,et.chip),Se(3.2,2.2,.8,-3.4,9,et.chip);for(let b of[-1,1])for(let R=0;R<14;R++)Se(.22,.35,.15,(R-6.5)*.42,1.8+b*3.6,et.steel),Se(.35,.22,.15,b*3.6,1.8+(R-6.5)*.42,et.steel);Se(7,7,.9,0,1.8,et.chip),Se(3.2,2.3,.8,-4.8,-4.6,et.steel),Se(12,10.3,2,0,-12.2,et.can);for(let[b,R,k,F]of[[1.9,18.2,2.4,1.4],[1.9,11,2.4,1.4],[1.9,9.3,2.4,1.4],[5.3,11,1.8,.9],[-4.6,5.2,1.1,.6],[5,7,1.6,1],[6.1,1.6,.6,1.2],[-1.3,-21,1.4,.7],[1.3,-21,1.4,.7]])Se(k,F,.7,b,R,et.steel),Se(k>F?k*.55:k*1.02,k>F?F*1.02:F*.55,.74,b,R,k>1.2?et.tan:et.chip);Se(1.6,.9,.6,-5.7,20.6,fe),await d();let Oe=b=>b<=20?[-.889,-2.413+.254*(b-1)]:[.889,-2.413+.254*(40-b)];for(let b of[-1,1])xt(q(.25,ve,5.08),et.black,b*.889,ve/2,0);let On=new Xn(.036,.08,.15,14).toNonIndexed();for(let b of pf){let[R,k]=Oe(b.n);xt(On.clone(),et.gold,R,be+.075,k)}await d();{let b=document.createElement("canvas");b.width=b.height=256;let R=b.getContext("2d");R.fillStyle="#8b8f97",R.textAlign="center",R.font="600 44px Arial",R.fillText("RP2040",128,118),R.font="600 26px Arial",R.fillText("PICO W",128,160),R.beginPath(),R.arc(28,28,9,0,7),R.fill();let k=new es(b);k.colorSpace=je;let F=new Xt(new Dn(.68,.68),new Rn({map:k,transparent:!0,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.set(0,be+.093,-.18),Ot.add(F)}It(Ot),await d();let qe=new Qe,pn=[];if(Ot.add(qe),xt(q(.68,.18,.6),et.steel,0,be+.14,-2.95),xt(new Ci(1.05,.55,1.6,3,.14),et.cable,0,be+.14,-3.95),xt(new bi(new vn([[0,.49,-4.6],[0,.3,-5.8],[.5,-.65,-8.5],[-1,-.68,-14],[1,-.68,-26]].map(b=>new me(...b))),50,.18,10),et.cable),It(qe),await d(),Ot.visible=!Gt,Gt){let b=new Qe,R=ye(2051998,.35,.3),k=ye(15769630,.3,.4);b.position.z=-7.4,A.add(b),xt(q(6.3,.25,3.4),et.black,0,.125,0);for(let L of[-1.66,0,1.66])xt(q(6.3,1,.1),et.black,0,.5,L);for(let L of[-3.1,3.1])xt(q(.12,1.15,3.4),et.black,L,.57,0);let F=(L,U,rt,ut,Bt)=>{let ae=new Xn(L,L,U,32);ae.rotateZ(Math.PI/2),xt(ae,rt,ut,.9,Bt)};for(let[L,U]of[[-.83,1],[.83,-1]])F(.71,3.8,R,-.6*U,L),F(.71,1.05,k,1.83*U,L),F(.27,.25,et.steel,2.5*U,L);It(b);{let L=document.createElement("canvas");L.width=600,L.height=320;let U=L.getContext("2d");U.fillStyle="#fff",U.textAlign="center",U.textBaseline="middle";for(let[Bt,ae]of[[77,1],[243,-1]])U.font="700 74px Arial",U.fillText("+",300+185*ae,Bt),U.fillText("\u2212",300-225*ae,Bt),U.font="700 46px Arial",U.fillText("AA 1.5 V",300-60*ae,Bt);let rt=new es(L);rt.colorSpace=je;let ut=new Xt(new Dn(6,3.2),new Rn({map:rt,transparent:!0,depthWrite:!1}));ut.rotation.x=-Math.PI/2,ut.position.y=1.64,b.add(ut)}for(let[L,U,rt,ut]of[[t.battery.a,-1.7,Pr.red,Jh.red],[t.battery.b,-2.6,Pr.black,Jh.black]]){let[Bt,,ae]=cn(L);xt(q(.235,.8,.235),et.black,Bt,nn+.42,ae),xt(q(.25,.2,.25),ye(ut,.4),Bt,nn+.72,ae),xt(new bi(new vn([[U,.3,-5.66],[U,.8,-5.1],[Bt,nn+1.6,ae-.5],[Bt,nn+.8,ae]].map(ce=>new me(...ce)),!1,"centripetal"),40,.08,10),ye(rt,.38))}It(Lt),await d()}let Ze=new Qe;Ze.visible=!1,A.add(Ze),et.clip=ye(14725216,.3,.9);let Mn=[et.plastic,et.groove];function z(){for(let b=1;b<=30;b++)for(let R of["c","h"]){let[k,,F]=cn(b+R);xt(q(5*Fs-.05,.04,.17),et.clip,k,.14,F);for(let L=-2;L<=2;L++)for(let U of[-1,1])xt(q(.17,.46,.024),et.clip,k+L*Fs,.38,F+U*.085)}for(let b of["L+","L-","R+","R-"]){let[R]=cn(b+"1");xt(q(.17,.04,7.4),et.clip,R,.14,0);for(let k=1;k<=30;k++)if(k%6)for(let F of[-1,1])xt(q(.024,.46,.17),et.clip,R+F*.085,.38,cn(b+k)[2])}It(Ze)}let Pn=Ot.position.y,pe={up:0,out:0,dark:0,inside:0},we={up:0,out:0,dark:0,inside:0},ft=new Map,Ke=new Rn({visible:!1}),Vt=(b,R,k,F)=>{let L=b.map(Bt=>Bt.isVector3?Bt:new me(...Bt)),U=new vn(L,!1,"centripetal"),rt=F?jl(L.slice(1).map((Bt,ae)=>new bi(new Cs(L[ae],Bt),1,R,10))):new bi(U,44,R,12),ut=new Xt(rt,k);return ut.castShadow=!0,ut},Wt=et.steel,T=ye(13212255,.45),_={orange:ye(15753226,.45),brown:ye(4858896,.45),gold:ye(13081146,.3,.8),red:ye(13114910,.45),black:ye(1052688,.45)},V={100:["brown","black","brown"],330:["orange","orange","brown"],1e3:["brown","black","red"],1e4:["brown","black","orange"]},ht=(()=>{let b=document.createElement("canvas");b.width=b.height=128;let R=b.getContext("2d"),k=R.createRadialGradient(64,64,2,64,64,64);return k.addColorStop(0,"rgba(255,120,90,.95)"),k.addColorStop(.25,"rgba(255,40,25,.5)"),k.addColorStop(1,"rgba(255,0,0,0)"),R.fillStyle=k,R.fillRect(0,0,128,128),new es(b)})(),st=new Map,vt=(b,R)=>(st.has(b)||st.set(b,R()),st.get(b)),pt=(b,R)=>vt(b,()=>Object.assign(R(),{userData:{keep:!0}})),nt=(b,R)=>vt(b+"/"+R,()=>ye(b,R)),$=!0;function Mt(b){b.traverse(R=>{!R.isSprite&&!R.geometry?.userData.keep&&R.geometry?.dispose()}),A.remove(b),$=!0}function Dt(b){$=!0,b.spots=null;let R=b.group,k=new Qe,{part:F}=b,L=b.ends.a,U=b.ends.b,rt=(Rt,Pt)=>(Rt.userData.end=Pt,Rt.userData.id=F.id,k.add(Rt),Rt),ut=(Rt,Pt,Ht)=>{let Qt=rt(new Xt(Rt,Ke),Ht);Qt.position.copy(Pt),Qt.userData.proxy=!0},Bt=U.clone().sub(L).setY(0),ae=Bt.length()||.001,ce=Bt.clone().divideScalar(ae);if(F.type==="wire"){let Rt=nt(Jh[F.color]??Pr.red,.4),Pt=nt(Pr[F.color]??Pr.red,.38);for(let[ge,Te]of[["a",L],["b",U]]){let kn=rt(new Xt(pt("plug",()=>new Ci(.235,1.1,.235,2,.025)),et.black),ge);kn.position.copy(Te).y+=.57,kn.castShadow=!0;let Yi=rt(new Xt(pt("collar",()=>new Ci(.25,.2,.25,2,.02)),Rt),ge);if(Yi.position.copy(Te).y+=1,b.lift?.[ge]){let Df=rt(new Xt(q(.06,.5,.06),et.gold),ge);Df.position.copy(Te).y-=.2}ut(pt("grip",()=>q(.42,1.5,.42)),Te.clone().setY(Te.y+.7),ge)}let Ht=L.x<0&&U.x<0?-1:L.x>0&&U.x>0?1:0,Qt=Ht*Math.min(1.7,.18+ae*.55),zt=Ht?.5+ae*.2:.9+ae*.28,dt=(ge,Te)=>ge.clone().setY(ge.y+Te),Ct=L.clone().add(U).multiplyScalar(.5);Ct.x+=Qt,Ct.y+=1.12+zt;let Zt=dt(L,1.5),Ae=dt(U,1.5);Zt.x+=Qt*.25,Ae.x+=Qt*.25;let le=[dt(L,1.02),Zt,Ct,Ae,dt(U,1.02)];rt(Vt(le,.072,Pt),"body"),b.path=new vn([dt(L,0),...le,dt(U,0)],!1,"centripetal"),b.r=.092;let Ie=rt(new Xt(new bi(new vn(le,!1,"centripetal"),16,.17,6),Ke),"body");Ie.userData.proxy=!0}else if(F.type==="resistor"){let Rt=ae>=.8,Pt=Math.max(L.y,U.y)+(Rt?.22:.5),Ht=L.clone().add(U).multiplyScalar(.5).setY(Pt),Qt=[[0,-.32],[.07,-.315],[.115,-.28],[.12,-.22],[.1,-.16],[.092,-.1],[.092,.1],[.1,.16],[.12,.22],[.115,.28],[.07,.315],[0,.32]].map(ge=>new _t(...ge)),zt=new Qe;zt.position.copy(Ht),zt.quaternion.setFromUnitVectors(new me(0,1,0),ce),rt(zt,"body");let dt=new Xt(pt("resistor",()=>new ns(Qt,28)),T);dt.castShadow=!0,dt.userData={id:F.id,end:"body"},zt.add(dt);let Ct=[...V[F.ohms]||V[330],"gold"];[[-.215,.1235],[-.09,.0965],[.02,.0965],[.215,.1235]].forEach(([ge,Te],kn)=>{let Yi=new Xt(pt("band"+Te,()=>new Xn(Te,Te,.056,28)),_[Ct[kn]]);Yi.position.y=ge,zt.add(Yi)});let Zt=Ht.clone().addScaledVector(ce,-.3),Ae=Ht.clone().addScaledVector(ce,.3),le=ge=>ge.clone().setY(Pt-.03),Ie=Rt?[L,le(L),Zt,Ae,le(U),U]:[L,L.clone().addScaledVector(ce,-(.42-ae/2)).setY(Pt),Zt,Ae,U.clone().addScaledVector(ce,.42-ae/2).setY(Pt),U];rt(Vt(Ie,.027,Wt,!0),"body"),b.path=new vn(Ie,!1,"catmullrom",.05),b.r=.05,ut(new is(.3),Ht,"body"),ut(q(.24,.4,.24),L.clone().setY(L.y+.1),"a"),ut(q(.24,.4,.24),U.clone().setY(U.y+.1),"b")}else if(F.type==="button"){let Rt=L.clone().add(U).multiplyScalar(.5),Pt=Math.max(L.y,U.y);Rt.x-=.381,Rt.y=Pt;let Ht=(zt,dt,Ct,Zt,Ae)=>{let le=rt(new Xt(zt,dt),"body");return le.position.set(Rt.x+Ct,Pt+Zt,Rt.z+Ae),le.castShadow=!0,le};Ht(pt("tact",()=>new Ci(.6,.3,.6,2,.02)),et.black,0,.15,0),Ht(pt("tactplate",()=>new Ci(.59,.04,.59,2,.012)),et.can,0,.32,0);for(let zt of[-1,1])for(let[dt,Ct]of[[L,-1],[U,1]])Ht(pt("tactleg",()=>q(.024,.32,.07)),Wt,zt*.37,-.04,dt.z-Rt.z),Ht(pt("tactfoot",()=>q(.09,.024,.07)),Wt,zt*.33,.11,dt.z-Rt.z),Ht(pt("rivet",()=>new Xn(.03,.045,.022,14)),et.black,zt*.215,.35,Ct*.215);b.capY=Pt+.35,b.cap=Ht(pt("tactcap",()=>new Xn(.168,.175,.16,32)),et.black,0,.35,0),b.cap.position.y=b.capY-(Q.press?.055:0);let Qt=(zt,dt)=>zt.clone().setY(Pt+dt);b.path=new vn([L,Qt(L,.3),new me(Rt.x+.2,Pt+.42,L.z),new me(Rt.x+.12,Pt+.5,Rt.z),new me(Rt.x+.2,Pt+.42,U.z),Qt(U,.3),U],!1,"centripetal"),b.r=.05,ut(pt("tactgrip",()=>q(.8,.6,.74)),Rt.clone().setY(Pt+.3),"body")}else if(F.type==="thermistor"){let Rt=L.clone().add(U).multiplyScalar(.5),Pt=Math.max(L.y,U.y),Ht=Rt.clone().setY(Pt+1.05),Qt=.15,zt=(le,Ie,ge,Te)=>Rt.clone().addScaledVector(ce,Ie*ge).setY(Pt+Te),dt=rt(new Xt(pt("bead",()=>new ns([[0,-1.9],[.26,-1.85],[.4,-1.55],[.66,-1.05],[.92,-.5],[1,0],[.84,.56],[.5,.9],[0,1.02]].map(([le,Ie])=>new _t(le*Qt,Ie*Qt)),32)),et.bead||=new ui({color:1513500,roughness:.3,emissive:16734736,emissiveIntensity:0})),"body");dt.position.copy(Ht),dt.castShadow=!0;let Ct=ae/2,Zt=[L,zt("a",-1,Ct,.05),zt("a",-1,Ct*.92,.23),zt("a",-1,.08,.65),zt("a",-1,.05,.85)],Ae=[U,zt("b",1,Ct,.05),zt("b",1,Ct*.92,.23),zt("b",1,.08,.65),zt("b",1,.05,.85)];rt(Vt(Zt,.021,Wt),"a"),rt(Vt(Ae,.021,Wt),"b"),b.path=new vn([...Zt,Ht,...Ae.slice().reverse()],!1,"centripetal"),b.r=.045,ut(new is(.34),Ht,"body"),ut(q(.24,.5,.24),L.clone().setY(L.y+.15),"a"),ut(q(.24,.5,.24),U.clone().setY(U.y+.15),"b")}else if(F.type==="ldr"){let Rt=L.clone().add(U).multiplyScalar(.5),Pt=Math.max(L.y,U.y),Ht=.62,Qt=new Qe;Qt.position.copy(Rt).setY(Pt+Ht),Qt.rotation.y=Math.atan2(-ce.z,ce.x),rt(Qt,"body");let zt=new Xt(pt("ldr",()=>new Xn(.25,.25,.1,36)),et.ldr||=ye(15326662,.5));zt.castShadow=!0,Qt.add(zt);let dt=new Xt(pt("ldrface",()=>new Xn(.215,.215,.012,36)),et.ldrface||=ye(14256700,.35));dt.position.y=.052,Qt.add(dt);let Ct=[[-.15,-.11],[.1,-.11],[.15,-.055],[-.15,-.055],[-.15,0],[.15,0],[.15,.055],[-.15,.055],[-.1,.11],[.15,.11]].map(([Te,kn])=>new me(Te,.062,kn));Qt.add(new Xt(pt("ldrzig",()=>jl(Ct.slice(1).map((Te,kn)=>new bi(new Cs(Ct[kn],Te),1,.011,6)))),et.ldrzig||=ye(5907472,.5)));let Zt=(Te,kn)=>Te.clone().setY(Pt+kn),Ae=Zt(Rt,Ht).addScaledVector(ce,-.12),le=Zt(Rt,Ht).addScaledVector(ce,.12),Ie=[L,Zt(L,.12),Ae.clone().setY(Pt+.4),Ae],ge=[U,Zt(U,.12),le.clone().setY(Pt+.4),le];rt(Vt(Ie,.022,Wt),"a"),rt(Vt(ge,.022,Wt),"b"),b.path=new vn([...Ie,Zt(Rt,Ht+.1),...ge.slice().reverse()],!1,"centripetal"),b.r=.045,ut(new is(.32),Zt(Rt,Ht),"body"),ut(q(.24,.4,.24),L.clone().setY(L.y+.1),"a"),ut(q(.24,.4,.24),U.clone().setY(U.y+.1),"b")}else if(F.type==="buzzer"){let Rt=L.clone().add(U).multiplyScalar(.5),Pt=Math.max(L.y,U.y)+.02,Ht=new Qe;Ht.position.copy(Rt).setY(Pt),Ht.rotation.y=Math.atan2(ce.z,-ce.x),rt(Ht,"body");let Qt=new Xt(pt("buzzer",()=>new ns([[0,0],[.585,0],[.6,.015],[.6,.92],[.57,.95],[.1,.95],[.095,.93],[.095,.7],[0,.7]].map(dt=>new _t(...dt)),56)),et.buzz||=ye(2106153,.4));Qt.castShadow=!0,Ht.add(Qt);for(let[dt,Ct]of[[.18,.045],[.045,.18]]){let Zt=new Xt(q(dt,.012,Ct),et.mark||=ye(16053746,.6));Zt.position.set(.37,.954,0),Ht.add(Zt)}for(let dt of[L,U])rt(new Xt(pt("buzleg",()=>q(.06,.5,.06)),Wt),"body").position.copy(dt).setY(Pt-.24);let zt=(dt,Ct)=>dt.clone().setY(Pt+Ct);b.horn=zt(Rt,1),b.path=new vn([L,zt(L,.5),zt(L,1),zt(Rt,1.12),zt(U,1),zt(U,.5),U],!1,"centripetal"),b.r=.05,ut(new Xn(.62,.62,1),zt(Rt,.5),"body")}else{let Rt=Math.max(L.y,U.y)+1.15,Pt=L.clone().add(U).multiplyScalar(.5).setY(Rt),Ht=[[0,0],[.29,0],[.29,.1],[.25,.1],[.25,.58]];for(let Ie=1;Ie<=12;Ie++){let ge=Math.PI/2*Ie/12;Ht.push([.25*Math.cos(ge),.58+.25*Math.sin(ge)])}b.lens||=new xr({color:14685210,roughness:.22,clearcoat:.5,transparent:!0,opacity:.9,emissive:16716808,emissiveIntensity:0}),b.core||=new ui({color:10035746,emissive:16756880,emissiveIntensity:0});let Qt=new Qe;Qt.position.copy(Pt),Qt.rotation.y=Math.atan2(ce.z,-ce.x),rt(Qt,"body");let zt=H(new Xt(pt("lens",()=>{let Ie=new ns(Ht.map(Te=>new _t(...Te)),40),ge=Ie.attributes.position;for(let Te=0;Te<ge.count;Te++)ge.getY(Te)<.11&&ge.getX(Te)<-.25&&ge.setX(Te,-.25);return Ie}),b.lens));zt.castShadow=!0,Qt.add(zt);let dt=new Xt(q(.13,.2,.07),b.core);dt.position.set(-.07,.22,0);let Ct=new Xt(q(.05,.26,.06),b.core);Ct.position.set(.09,.22,0),Qt.add(dt,Ct);let Zt=Pt.clone().addScaledVector(ce,-.127),Ae=Pt.clone().addScaledVector(ce,.127),le=(Ie,ge)=>Ie.clone().setY(Rt-ge);rt(Vt([Zt,le(Zt,.35),L],.027,Wt,!0),"a"),rt(Vt([Ae,le(Ae,.35),U],.027,Wt,!0),"b"),b.glow||=H(new Ts(new $i({map:ht,blending:Is,depthWrite:!1,opacity:0}))),b.glow.position.copy(Pt).y+=.45,b.glow.scale.setScalar(2.6),k.add(b.glow),b.light||=new as(16722456,0,7,1.8),b.light.layers.enableAll(),b.light.position.copy(Pt).y+=.9,k.add(b.light),b.path=new vn([L,le(Zt,.35),Zt,Pt.clone().setY(Rt+.3),Ae,le(Ae,.35),U],!1,"catmullrom",.05),b.r=.05,ut(new Xn(.36,.36,.95),Pt.clone().setY(Rt+.42),"body"),ut(q(.24,.7,.24),L.clone().setY(L.y+.2),"a"),ut(q(.24,.7,.24),U.clone().setY(U.y+.2),"b")}b.group=k,A.add(k),R&&(b.glow&&(R.remove(b.glow),R.remove(b.light),b.glow.parent!==k&&k.add(b.glow,b.light)),Mt(R))}let P=b=>new me(...Array.isArray(b)?b:cn(b)),j=new Qe,ct=new Qe,gt=new Qe;A.add(j,gt),gt.add(ct);let At=b=>{let R=new Xt(new fo(.13,.026,10,32).rotateX(Math.PI/2),new Rn({color:b}));return R.visible=!1,ct.add(H(R,w)),R};for(let b=0;b<6;b++)pn.push(At(16761370));let yt={a:At(16777215),b:At(16777215),to:At(3530890)},Yt=200,lt=new Bi(new is(1,10,8),new Rn({color:16774857}),Yt);lt.count=0,lt.frustumCulled=!1,gt.add(H(lt,w));function ne(b,R,k=.75){let F=/^(\d+)([LR])$/.exec(b),L=new Rn({color:R,transparent:!0,opacity:k,depthWrite:!1}),U;if(F){let rt=cn(F[1]+(F[2]==="L"?"c":"h"));U=new Xt(new Ci(5*Fs-.03,.02,.215,2,.01),L),U.position.set(rt[0],nn+.012,rt[2])}else{let rt=cn(b+"1");U=new Xt(q(.2,.012,7.5),L),U.position.set(rt[0],nn+.01,0)}U.renderOrder=1,j.add(H(U))}let Q={layout:t,analysis:null,on:!1,duty:null,sound:0,press:!1,show:!0,sel:null,labels:a};function St(b){for(let R of[...j.children])R.geometry.dispose(),R.material.dispose(),j.remove(R);if(Q.show&&Q.analysis){let R=new jt(4029439),k=new jt(16757760),F=(Q.layout.code?.light!==void 0?Q.on:Q.layout.code?.button===void 0||Q.press)?Q.analysis.hi:Q.analysis.lo;for(let L of new Set(Q.layout.parts.flatMap(U=>(U.type==="button"?[U.a,U.b,$l(U.a),$l(U.b)]:[U.a,U.b]).map(rt=>ko(rt).net))))ne(L,R.clone().lerp(k,Math.min(1,Math.max(0,F.at(L)/3.3))),.62)}if(!Q.analysis)for(let R of Q.rows||[])ne(R,16757760,.75);b&&ne(b,3530890,.8)}function te(b,R=!0){Q.layout=b;let k=new Set(b.parts.map(F=>F.id));for(let[F,L]of ft)k.has(F)||(Mt(L.group),ft.delete(F));for(let F of b.parts){let L=P(F.a),U=P(F.b),rt=ft.get(F.id);if(!rt){rt={part:F,ends:{a:L,b:U}},ft.set(F.id,rt),Dt(rt);continue}let ut=rt.part.ohms===F.ohms&&rt.ends.a.equals(L)&&rt.ends.b.equals(U)&&!rt.lift;rt.part=F,rt.lift=null,!ut&&(R&&!fi?rt.move={t:0,from:{a:rt.ends.a.clone(),b:rt.ends.b.clone()},to:{a:L,b:U}}:(rt.ends={a:L,b:U},rt.move=null,Dt(rt)))}et.bead&&(et.bead.emissiveIntensity=Math.min(1.1,Math.max(0,((b.code?.temp??25)-25)/18))),W.visible=![...ft.values()].some(F=>F.light),Q.sel&&!k.has(Q.sel.id)&&(Q.sel=null),St(),Pe()}let Be=document.createElementNS("http://www.w3.org/2000/svg","svg"),un=document.createElement("div");Be.setAttribute("class","lab-lines"),un.className="lab-tags",Be.setAttribute("aria-hidden","true"),un.setAttribute("aria-hidden","true"),i.append(Be,un);let Pi=new Map,Vi=b=>{let[R,k]=Oe(b);return new me(R,Ot.position.y+be+.17,k+Ot.position.z)};function ec(){let b=[],R=[];for(let[k,F]of Q.pins||[])b.push({key:"pin"+k,text:F,at:Vi(k),left:k<=20,kind:/GND|ground/i.test(F)?"black":"yellow"}),R.push(k);for(let[k,F,L,U,rt]of Q.spots||[])b.push({key:"spot"+U,text:U,at:Gt?new me(k/10,L/10,F/10):new me(k/10,Ot.position.y+be+L/10,-F/10+Ot.position.z),left:!!rt});if(Q.count){let k=fi?40:Math.max(1,Math.min(40,Math.floor((Q.count.t-.9)/.13)));for(let F of[1,20,21,40])(k>F||k===40)&&(b.push({key:"pin"+F,text:"Pin "+F,at:Vi(F),left:F<=20}),R.push(F));k<40&&(b.push({key:"count",text:String(k),at:Vi(k),left:k<=20,kind:"led"}),R.push(k))}return pn.forEach((k,F)=>{k.visible=F<R.length,k.visible&&k.position.copy(Vi(R[F]))}),b}let In=1,Bn=1,ti=b=>{let R=b.clone().project(E);return[(R.x*.5+.5)*In,(-R.y*.5+.5)*Bn]};function Ir(){let b=new Set,R=[];if(Q.labels)for(let[F,L]of ft)for(let U of["a","b"]){if(Array.isArray(L.part[U])&&!L.part.tags?.[U])continue;let rt=F+U;b.add(rt);let ut=Pi.get(rt);ut||(ut={el:document.createElement("span"),ln:document.createElementNS("http://www.w3.org/2000/svg","line")},ut.el.className="tag",un.append(ut.el),Be.append(ut.ln),Pi.set(rt,ut));let Bt=L.part.type==="wire"?L.part.color:L.part.type,ae=L.part.tags?.[U]??(L.part.type==="led"||L.part.type==="buzzer"?U==="a"?"+ ":"\u2212 ":L.part.type==="button"?$l(L.part[U])+" ":"")+L.part[U];ut.txt!==ae&&(ut.el.textContent=ut.txt=ae),ut.el.dataset.kind=Bt,ut.ln.dataset.kind=Bt,ut.el.classList.toggle("sel",Q.sel?.id===F);let ce=L.ends[U],Rt=ti(L.part.type==="wire"?ce.clone().setY(ce.y+.35):ce.clone().setY(ce.y+.04).setX(ce.x-(L.cap?.762:0))),Pt=L.part.type==="wire"||Array.isArray(L.part[U])?ce.x<0:ce.x>0;R.push({t:ut,q:Rt,left:Pt,y:Rt[1]})}for(let F of ec()){b.add(F.key);let L=Pi.get(F.key);L||(L={el:document.createElement("span"),ln:document.createElementNS("http://www.w3.org/2000/svg","line")},L.el.className="tag",un.append(L.el),Be.append(L.ln),Pi.set(F.key,L)),L.txt!==F.text&&(L.el.textContent=L.txt=F.text),L.el.dataset.kind=L.ln.dataset.kind=F.kind||"yellow";let U=ti(F.at);R.push({t:L,q:U,left:F.left,y:U[1]})}for(let[F,L]of Pi)b.has(F)||(L.el.remove(),L.ln.remove(),Pi.delete(F));let k=Math.max(54,Math.min(92,In*.12));for(let F of[!0,!1]){let L=R.filter(U=>U.left===F).sort((U,rt)=>U.y-rt.y);for(let U=1;U<L.length;U++)L[U].y<L[U-1].y+25&&(L[U].y=L[U-1].y+25)}for(let{t:F,q:L,left:U,y:rt}of R){let ut=Math.max(30,Math.min(In-30,L[0]+(U?-k:k*1.55)));F.el.style.transform=`translate(${ut}px,${rt}px) translate(-50%,-50%)`,F.ln.setAttribute("x1",L[0]),F.ln.setAttribute("y1",L[1]),F.ln.setAttribute("x2",ut),F.ln.setAttribute("y2",rt)}}let Ve=new Ql(E,C);Object.assign(Ve,{enableDamping:!fi,dampingFactor:.09,enablePan:!1,minDistance:6,maxDistance:t.battery?130:75,maxPolarAngle:1.42,minPolarAngle:.001});let ms=b=>b==="top"?9:b.fov||27,Gi=b=>Math.tan(b*Math.PI/360),ze=null,Lr=l,pi=!1;function nc(b){if(typeof b=="object"){let L=new me(...b.at),U=b.d*Math.max(1,(b.fit||1)/(In/Bn));return[new me(...b.dir).normalize().multiplyScalar(U).add(L),L]}let R=In/Bn,k=Math.tan(ms(b)*Math.PI/360);if(Gt&&b==="top"){let L=Math.max(7/k,(o?8.4:6.6)/2/k/R)+nn;return[new me(0,L,-2.5),new me(0,0,-2.52)]}if(Gt){let L=b==="close",U=L?Math.max(12,9/R):Math.max(27,16/R),rt=L?new me(-.9,1,-.6):new me(0,.6,-2.2);return[new me(-.34,1,.78).normalize().multiplyScalar(U).add(rt),rt]}if(b==="top"){let U=o?8.4:6.2,rt=Math.max(8.9/2/k,U/2/k/R)+nn;return[new me(0,rt,.02),new me(0,0,0)]}if(b==="hero"){let L=Math.max(21.5,18/R),U=new me(0,.3,.1);return[new me(-.36,1,.82).normalize().multiplyScalar(L).add(U),U]}if(b==="close"){let L=Math.max(13,10/R);return[new me(-.42,.95,.9).normalize().multiplyScalar(L).add(new me(-.7,1,2)),new me(-.7,1,2)]}let F=Math.max(20,15.2/R);return[new me(-.34,1,.78).normalize().multiplyScalar(F).add(new me(0,.6,.35)),new me(0,.6,.35)]}function gs(b,R){Lr=b,pi=!1;let[k,F]=nc(b),L=!ze&&E.fov===ms(b)&&E.position.distanceTo(k)<1e-4&&Ve.target.distanceTo(F)<1e-4;R||fi||L?(E.fov=ms(b),E.updateProjectionMatrix(),E.position.copy(k),Ve.target.copy(F),ze=null,Ve.update()):ze={t:0,f0:E.fov,f1:ms(b),p0:new Mi().setFromVector3(E.position.clone().sub(Ve.target)),t0:Ve.target.clone(),p1:new Mi().setFromVector3(k.clone().sub(F)),t1:F},Pe()}Ve.addEventListener("start",()=>{ze=null,pi=!0}),Ve.addEventListener("change",()=>Pe());let Vo=b=>{ze=null,pi=!0;let R=E.position.clone().sub(Ve.target);R.setLength(Math.min(Ve.maxDistance,Math.max(Ve.minDistance,R.length()*b))),E.position.copy(Ve.target).add(R),Pe()},Dr=!1;C.addEventListener("wheel",b=>{!Dr&&!b.ctrlKey&&b.stopImmediatePropagation()},{capture:!0,passive:!0}),C.addEventListener("pointerleave",()=>{Dr=!1});let Nr=new Mo,Go=new _t,Wo=new En(new me(0,1,0),-nn),y=b=>{let R=C.getBoundingClientRect();Go.set((b.clientX-R.left)/R.width*2-1,-((b.clientY-R.top)/R.height)*2+1),Nr.setFromCamera(Go,E)},N=()=>{let b=[];for(let L of ft.values())L.group.traverse(U=>{U.userData.proxy&&b.push(U)});let R=Nr.intersectObjects(b,!1);if(!R.length)return null;let k=R.filter(L=>L.distance<R[0].distance+.5),F=k.find(L=>L.object.userData.end!=="body")||R[0];return{id:F.object.userData.id,end:F.object.userData.end}},K=()=>Nr.ray.intersectPlane(Wo,new me),G=b=>new Set(Q.layout.parts.filter(R=>R.id!==b).flatMap(R=>[R.a,R.b]));function X(b,R,k,F=.45){let L=null,U=F,rt=G(R);for(let ut of Et){if(ut===k||rt.has(ut)||!mf(ut,Q.layout))continue;let Bt=cn(ut),ae=Math.hypot(Bt[0]-b.x,Bt[2]-b.z);ae<U&&(U=ae,L=ut)}return L}let wt=(b,R,k,F,L)=>{let U=cn(b);return X(new me(U[0]+R,0,U[2]+k),F,L,.14)};function Ut(b,R,k,F){let L=Q.layout.parts.find(ce=>ce.id===b);if(R!=="body"){let ce=X(k,b,L[R==="a"?"b":"a"]);return ce&&{a:L.a,b:L.b,[R]:ce}}let U=cn(L.a),rt=F?new me(U[0]+k.x-F.x,0,U[2]+k.z-F.z):k,ut=X(rt,b,null);if(!ut)return null;let Bt=cn(ut),ae=wt(L.b,Bt[0]-U[0],Bt[2]-U[2],b,ut);return ae&&{a:ut,b:ae}}function bt(b,R){Q.sel=b;for(let k of["a","b"])yt[k].visible=!1;yt.to.visible=!1,St(),R||n?.(b),Pe()}let mt=null,kt=null;if(o===!1&&(Ve.enabled=!1,C.style.touchAction="auto"),o){C.addEventListener("pointerdown",R=>{if(Dr=!0,kt!==null||R.button>0)return;y(R);let k=N();mt={x:R.clientX,y:R.clientY,h:k,moved:!1,to:null,grab:K(),push:!!(k&&ft.get(k.id).cap&&!Q.sel)},kt=R.pointerId,mt.push&&r?.(!0),k&&(Ve.enabled=!1,R.stopImmediatePropagation(),C.setPointerCapture(R.pointerId))},{capture:!0}),C.addEventListener("pointermove",R=>{if(mt&&R.pointerId===kt){if(!mt.moved&&Math.hypot(R.clientX-mt.x,R.clientY-mt.y)>6&&(mt.moved=!0,mt.push&&r?.(!1),mt.h&&bt(mt.h)),mt.moved&&mt.h){y(R);let k=K();if(!k)return;let F=ft.get(mt.h.id),L=Ut(mt.h.id,mt.h.end,k,mt.grab);mt.to=L,F.move=null;let U=k.clone().sub(mt.grab),rt=Q.layout.parts.find(Bt=>Bt.id===mt.h.id);F.lift={};for(let Bt of["a","b"])(mt.h.end==="body"||mt.h.end===Bt)&&(F.ends[Bt]=P(rt[Bt]).add(new me(U.x,.3,U.z)),F.lift[Bt]=!0);Dt(F);let ut=mt.h.end==="b"?"b":"a";yt.to.visible=!!L,L&&(yt.to.position.set(...cn(L[ut])).y+=.03),St(L?ko(L[ut]).net:null),s?.(L?L[ut]:null),Pe()}}else if(R.pointerType==="mouse"){y(R);let k=N();if(C.style.cursor=k?"grab":Q.sel?"pointer":"",Q.sel&&!k){let F=K(),L=Q.sel.end==="b"?"b":"a",U=F&&Ut(Q.sel.id,Q.sel.end,F);yt.to.visible=!!U,U&&(yt.to.position.set(...cn(U[L])).y+=.03),s?.(U?U[L]:null),Pe(!1)}}});let b=(R,k)=>{if(R.pointerId!==kt)return;let F=mt;if(mt=null,kt=null,Ve.enabled=!0,!!F){if(F.push&&!F.moved){r?.(!1);return}if(F.h&&F.moved){let L=ft.get(F.h.id);yt.to.visible=!1,s?.(null),!k&&F.to&&e(F.h.id,F.to)||te(Q.layout),bt(null)}else if(!F.moved&&!k){if(F.h)bt(Q.sel&&Q.sel.id===F.h.id&&Q.sel.end===F.h.end?null:F.h);else if(Q.sel){y(R);let L=K(),U=L&&Ut(Q.sel.id,Q.sel.end,L);U&&e(Q.sel.id,U),s?.(null),bt(null)}}}};C.addEventListener("pointerup",R=>b(R)),C.addEventListener("pointercancel",R=>b(R,!0))}let qt=!0,re=0,Ft=0,oe=0,ke=0,Ce=!1,ue=!0,We=!0,Nt=!0,Xe=0,Me=-1,ei=0,sn=0,xs=!1,Pe=(b=!0)=>{b?ue=We=!0:Nt=!0,oe=0,!Ft&&qt&&J&&!Ce&&(re=0,Ft=requestAnimationFrame(dc))},An=[],de=()=>{for(let b of An)b.rt.dispose(),b.id="";Je="",Os.forEach(b=>{b.key=null}),dn=ni=null,zn=1},Je="",Ln=()=>{let b=new _n(1,1,{samples:4,depthTexture:new hi(1,1,qn)}),R=b.texture;return b.isXRRenderTarget=!0,R.colorSpace=je,R.internalFormat="RGBA8",R.minFilter=R.magFilter=Ue,{rt:b,id:""}},_e=new Xt(new Dn(2,2),new Nn({uniforms:{c:{value:null},d:{value:null},z:{value:null},k:{value:1}},depthFunc:sr,blending:Si,toneMapped:!1,fog:!1,vertexShader:"void main() { gl_Position = vec4( position.xy, 0.0, 1.0 ); }",fragmentShader:"uniform sampler2D c, z; uniform float k; uniform highp sampler2D d; void main() { ivec2 p = ivec2( gl_FragCoord.xy ); vec4 q = texelFetch( c, p, 0 ); if ( k < 1. ) { vec4 o = texelFetch( z, p, 0 ); q = vec4( pow( mix( pow( o.rgb, vec3( 2.2 ) ), pow( q.rgb, vec3( 2.2 ) ), k ), vec3( 1. / 2.2 ) ), mix( o.a, q.a, k ) ); } gl_FragColor = q; gl_FragDepth = texelFetch( d, p, 0 ).r; }"}));_e.frustumCulled=!1,_e.renderOrder=-1,_e.layers.set(B),m&&A.add(_e);let De=(...b)=>{E.layers.disableAll();for(let R of b)E.layers.enable(R)},Sn=()=>{p.shadowMap.needsUpdate=$,$=!1};function Xo(){Sn(),A.add(gt),De(0,g,w),p.render(A,E)}function ic(b){let R=An.find(k=>k.id===b);if(R)An.splice(An.indexOf(R),1);else{R=An.length<2?Ln():An.shift();let k=p.getDrawingBufferSize(new _t);(R.rt.width!==k.x||R.rt.height!==k.y)&&R.rt.setSize(k.x,k.y),Sn(),De(0,g),p.setRenderTarget(R.rt),p.render(A,E),p.setRenderTarget(null),R.id=b}An.push(R),_e.material.uniforms.k.value=1,_e.material.uniforms.c.value=R.rt.texture,_e.material.uniforms.d.value=R.rt.depthTexture}let Af=[Z,Lt,Ot,Ze],jh=[],$h=b=>{b&&(jh=Af.filter(R=>R.visible),gt.updateMatrixWorld());for(let R of jh)R.visible=!b;A.matrixWorldAutoUpdate=!b};function tu(b,R=()=>ic(b)){R(),$h(!0),p.autoClear=!1;let[k,F,L,U]=Xi.map((ut,Bt)=>(Bt<2?Math.min:Math.max)(ut,nu[Bt])),rt=Je===b;p.setScissorTest(rt),rt&&p.setScissor(k,F,Math.max(0,L-k),Math.max(0,U-F)),Je=b,De(w,B),p.render(A,E),p.setScissorTest(!1),p.autoClear=!0,nu=Xi,$h(!1),De(0,g,w)}let _s=new Qi,Ur=new Qe,Os=[],Fr=new _t,dn=null,ni=null,zn=1;_s.fog=A.fog;let eu=`uniform sampler2D a, b; uniform float k, op; void main() { ivec2 p = ivec2(gl_FragCoord.xy); vec4 c = texelFetch(b, p, 0);
    if (k < 1.) { vec4 o = texelFetch(a, p, 0); c = vec4(pow(mix(pow(o.rgb, vec3(2.2)), pow(c.rgb, vec3(2.2)), k), vec3(1. / 2.2)), mix(o.a, c.a, k)); } gl_FragColor = c * op; }`,Wi={a:{value:null},b:{value:null},k:{value:1}},sc=new Xt(new Dn(2,2),new Nn({uniforms:{...Wi,op:{value:1}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:eu,depthTest:!1,depthWrite:!1,blending:Si})),Or=new Xt(new en,new Rn({colorWrite:!1}));Or.frustumCulled=!1,Or.renderOrder=-1;let Sf=new Nn({uniforms:{...Wi,op:{value:.9}},vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:eu,transparent:!0,depthWrite:!1,blending:nl,blendSrc:il,blendDst:So}),rc=new $i({map:ht,blending:Is,depthWrite:!1,opacity:0,stencilWrite:!0,stencilRef:1,stencilFunc:fh});sc.frustumCulled=!1,sc.renderOrder=-2,_s.add(sc,Ur);let wf=[lt,...ct.children].map(b=>Object.assign(b.material,{stencilRef:1,stencilZPass:dh})),Yo=b=>{for(let R of wf)R.stencilWrite=b};function Ef(){Ur.clear(),Or.geometry.dispose();let b=new me,R=[],k=9,F=-9,L=9,U=-9,rt=0,ut=1/Math.tan(E.fov*Math.PI/360),Bt=ut/E.aspect;if(Q.sel||ct.children.some(Rt=>Rt.visible))[k,F,L,U]=[-9,9,-9,9];else for(let Rt of ft.values())for(let Pt=0;Pt<=24;Pt++){Rt.path.getPoint(Pt/24,b);let Ht=.35/b.distanceTo(E.position);b.project(E),k=Math.min(k,b.x-Ht*Bt),F=Math.max(F,b.x+Ht*Bt),L=Math.min(L,b.y-Ht*ut),U=Math.max(U,b.y+Ht*ut)}A.traverseVisible(Rt=>{if(!Rt.isMesh||Rt.isInstancedMesh||Rt===Z||Rt.material.transparent||Rt.material.visible===!1||Rt.parent===ct)return;let Pt=Rt.geometry;Pt.boundingSphere||Pt.computeBoundingSphere();let Ht=Pt.boundingSphere.radius*Rt.matrixWorld.getMaxScaleOnAxis(),Qt=b.copy(Pt.boundingSphere.center).applyMatrix4(Rt.matrixWorld),zt=Ht/Math.max(.1,Qt.distanceTo(E.position)-Ht);Qt.project(E),!(Qt.x+zt*Bt<k||Qt.x-zt*Bt>F||Qt.y+zt*ut<L||Qt.y-zt*ut>U)&&(R.push(Rt),rt+=(Pt.index||Pt.attributes.position).count*3)});let ae=new Float32Array(rt),ce=0;for(let Rt of R){let{index:Pt,attributes:{position:Ht}}=Rt.geometry,Qt=Ht.array,zt=Rt.matrixWorld.elements,dt=(Pt||Ht).count;for(let Ct=0;Ct<dt;Ct++){let Zt=(Pt?Pt.array[Ct]:Ct)*3,Ae=Qt[Zt],le=Qt[Zt+1],Ie=Qt[Zt+2];ae[ce++]=zt[0]*Ae+zt[4]*le+zt[8]*Ie+zt[12],ae[ce++]=zt[1]*Ae+zt[5]*le+zt[9]*Ie+zt[13],ae[ce++]=zt[2]*Ae+zt[6]*le+zt[10]*Ie+zt[14]}}Or.geometry=new en().setAttribute("position",new rn(ae,3)),Ur.add(Or);for(let Rt of ft.values())if(Rt.lens){Rt.group.traverse(Ht=>{if(Ht.material!==Rt.lens)return;let Qt=new Xt(Ht.geometry,Sf);Qt.matrixAutoUpdate=!1,Qt.matrix.copy(Ht.matrixWorld),Qt.renderOrder=1,Ur.add(Qt)});let Pt=new Ts(rc);Pt.position.copy(Rt.glow.position),Pt.scale.copy(Rt.glow.scale),Pt.renderOrder=2,Ur.add(Pt)}}function oc(b){let R=Os.find(k=>k.key===b);return R||(R=Os.length<2?Os[Os.push({})-1]:Os.find(k=>k!==dn),p.getDrawingBufferSize(Fr),(!R.tex||R.tex.image.width!==Fr.x||R.tex.image.height!==Fr.y)&&(R.tex?.dispose(),R.tex=new oo(Fr.x,Fr.y),R.tex.minFilter=R.tex.magFilter=Ue),dn||Ef(),Sn(),De(0,g),p.render(A,E),p.copyFramebufferToTexture(R.tex),De(0,g,w),R.key=b,R)}function Tf(b,R,k){if(dn?.key!==b){let F=dn;ys(R),dn=oc(b),ni=F&&F!==dn?F:null,zn=ni?0:1,ni&&(ni.lv=ii),dn.lv=R}return zn<1&&(zn+=(1-zn)*Math.min(1,k*22),1-zn<.004&&(zn=1)),ii=zn<1?ni.lv+(R-ni.lv)*zn:R,rc.opacity=Math.min(.9,ii*.5),Wi.a.value=(ni||dn).tex,Wi.b.value=dn.tex,Wi.k.value=zn,_s.add(gt),Yo(!0),p.render(_s,E),Yo(!1),zn<1}function Rf(b,R,k){let F=Xe+"|"+b,L=Xe+"|"+R;if(dn?.key!==F||(ni||dn).key!==L){ys(R),dn=oc(L);let U=dn;ys(b),dn=oc(F),ni=U}zn=k,ii=R+(b-R)*k,rc.opacity=Math.min(.9,ii*.5),Wi.a.value=ni.tex,Wi.b.value=dn.tex,Wi.k.value=k,_s.add(gt),Yo(!0),p.render(_s,E),Yo(!1)}function Cf(b,R,k){let F=Math.round(k*24)/24,L=_e.material.uniforms;tu(`${Xe}|${b}|${R}|${F}`,()=>{ys(R),ic(Xe+"|"+R),L.z.value=L.c.value,ys(b),ic(Xe+"|"+b),L.k.value=F})}let ii=0,ys=b=>{ii=b;for(let R of ft.values())R.lens&&(R.lens.emissiveIntensity=b*.95,R.core.emissiveIntensity=b*2.2,R.glow.material.opacity=Math.min(.9,b*.5),R.light.intensity=b*(3.2+pe.dark*16))},ac=[1e5,1e5,0,0],Pf=new me,Xi=ac,nu=ac,lc=(b,R)=>{let k=R*Bn/(2*E.position.distanceTo(b)*Math.tan(E.fov*Math.PI/360))+3,F=Pf.copy(b).project(E),L=(F.x*.5+.5)*In,U=(F.y*.5+.5)*Bn;Xi=[Math.max(0,Math.min(Xi[0],Math.floor(L-k))),Math.max(0,Math.min(Xi[1],Math.floor(U-k))),Math.max(Xi[2],Math.ceil(L+k)),Math.max(Xi[3],Math.ceil(U+k))]},cc=1,hc=0,iu=!1;function If(b,R){b&&iu&&R>0&&(hc=R>70?hc+1:0,hc>5&&(M=!0)),iu=b;let k=M&&b?.5:1;k!==cc&&(cc=k,p.setPixelRatio(f*cc),de(),ue=!0)}let su=[],uc=200,Br=new me,ru=new Ee,Bs=b=>b*b*(3-2*b);function dc(b){if(xs&&!ue&&!Nt&&b-sn<45){Ft=requestAnimationFrame(dc);return}sn=b,Ft=0,Ce=!0;try{Lf(b),i.classList.add("live")}finally{Ce=!1}}function Lf(b){let R=re?b-re:0,k=re?Math.min(.05,R/1e3):.016;re=b;let F=!1,L=!!mt?.moved;if(ze){ze.t=Math.min(1,ze.t+k/.8);let dt=Bs(ze.t),Ct=ps.lerp(ze.f0,ze.f1,dt),Zt=new Mi(ps.lerp(ze.p0.radius*Gi(ze.f0),ze.p1.radius*Gi(ze.f1),dt)/Gi(Ct),Math.max(.002,ps.lerp(ze.p0.phi,ze.p1.phi,dt)),ze.p0.theta+(((ze.p1.theta-ze.p0.theta+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*dt);E.fov=Ct,E.updateProjectionMatrix(),Ve.target.lerpVectors(ze.t0,ze.t1,dt),E.position.setFromSpherical(Zt).add(Ve.target),ze.t===1&&(ze=null),F=L=!0}Ve.enabled&&Ve.update()?F=L=!0:Ve.enabled||E.lookAt(Ve.target);{let dt=E,Ct=[dt.position.x,dt.position.y,dt.position.z,dt.quaternion.x,dt.quaternion.y,dt.quaternion.z,dt.quaternion.w,dt.fov,dt.aspect];Ct.some((Zt,Ae)=>Zt!==su[Ae])&&(su=Ct,ue=We=!0,E.updateMatrixWorld())}for(let dt of["up","out","dark","inside"])if(pe[dt]!==we[dt]){let Ct=we[dt]-pe[dt],Zt=k/(dt==="dark"?.5:.8);pe[dt]=fi||Math.abs(Ct)<=Zt?we[dt]:pe[dt]+Math.sign(Ct)*Zt,F=ue=We=!0,dt!=="dark"&&($=L=!0)}Ot.position.y=Pn+Bs(pe.up)*2.1,qe.position.z=-Bs(pe.out)*2.6,qe.position.y=pe.out?-Math.min(1,pe.out*2)*.12:0;{let dt=1-Bs(pe.dark);S.intensity=.05+2.45*dt,A.environmentIntensity=.035+.465*dt,p.toneMappingExposure=1.02,et.hole.color.setHex(1316380).multiplyScalar(.12+.88*dt)}if(Ze.visible!==pe.inside>0){Ze.children.length||z(),Ze.visible=pe.inside>0;for(let dt of Mn)dt.transparent=Ze.visible,dt.depthWrite=!Ze.visible,dt.needsUpdate=!0}for(let dt of Mn)dt.opacity=1-.86*Bs(pe.inside);Q.count&&(Q.count.t+=k,Q.count.t<7&&(F=We=!0));for(let dt of ft.values())if(dt.move){let Ct=dt.move;Ct.t=Math.min(1,Ct.t+k/.4);let Zt=Bs(Ct.t),Ae=Math.sin(Ct.t*Math.PI)*.45;for(let le of["a","b"])dt.ends[le].lerpVectors(Ct.from[le],Ct.to[le],Zt),Ct.from[le].equals(Ct.to[le])||(dt.ends[le].y+=Ae);Dt(dt),Ct.t===1&&(dt.move=null),F=L=ue=We=!0}let U=Q.analysis,rt=Q.duty,ut=!!U&&rt!==null,Bt=U&&(ut||Q.on?U.hi:U.lo),ae=dt=>{let Ct=0;for(let[Zt,Ae]of ft)if(Ae.lens){let le=dt&&dt.ledI[Zt]||0;Ct=Q.analysis?.danger&&le>.02?1.5:Math.min(1.1,Math.sqrt(le/.004))}return Ct},ce=ae(Bt),Rt=ut?ae(U.lo):0,Pt=ut?Rt+(ce-Rt)*rt:ce,Ht=0;if(Xi=ac,ke=(ke+k)%1e3,Bt&&Q.show)for(let[dt,Ct]of ft){let Zt=(ut?Bt.partI[dt]*rt+U.lo.partI[dt]*(1-rt):Bt.partI[dt])||0;if(Math.abs(Zt)<5e-5||Ct.lift)continue;Ct.spots||=Ct.path.getSpacedPoints(uc);let Ae=Ct.path.getLength(),le=Math.max(2,Math.round(Ae/.42)),Ie=fi?0:(.5+.35*Math.log10(1+Math.abs(Zt)*1e4))/Ae;for(let ge=0;ge<le&&Ht<Yt;ge++){let Te=(ge/le+ke*Ie)%1;Zt<0&&(Te=1-Te);let kn=Te*uc,Yi=Math.min(uc-1,Math.floor(kn));lt.setMatrixAt(Ht++,ru.makeScale(Ct.r,Ct.r,Ct.r).setPosition(Br.lerpVectors(Ct.spots[Yi],Ct.spots[Yi+1],kn-Yi))),m&&lc(Br,Ct.r)}fi||(F=!0)}if(Q.sound>0&&Q.show){for(let dt of ft.values())if(dt.horn&&!dt.lift){for(let Ct=0;Ct<3;Ct++){let Zt=fi?(Ct+.5)/3:(ke*.9+Ct/3)%1,Ae=.2+Zt*1.25,le=.06*(1-Zt*.75)*(.5+.5*Q.sound);for(let Ie=0;Ie<20&&Ht<Yt;Ie++){let ge=Ie/20*Math.PI*2;Br.set(dt.horn.x+Math.cos(ge)*Ae,dt.horn.y+.05+Zt*.5,dt.horn.z+Math.sin(ge)*Ae),lt.setMatrixAt(Ht++,ru.makeScale(le,le,le).setPosition(Br)),m&&lc(Br,le)}}fi||(F=!0)}}if(lt.count=Ht,Ht&&(lt.instanceMatrix.needsUpdate=!0),Q.sel){let dt=ft.get(Q.sel.id);for(let Ct of["a","b"]){let Zt=dt&&(Q.sel.end==="body"||Q.sel.end===Ct);yt[Ct].visible=!!Zt,Zt&&(yt[Ct].position.copy(dt.ends[Ct]).y+=.03,yt[Ct].scale.setScalar(1.35+(fi?0:Math.sin(b/180)*.12)))}F||=!fi}else yt.a.visible=yt.b.visible=!1;if(A.fog){let dt=E.position.distanceTo(Ve.target);A.fog.near=dt+10,A.fog.far=dt+40}If(L,R),We&&(Ir(),We=!1),ue&&Xe++;let Qt=Xe+"|"+Pt,zt=Pt!==Me;if(Me=Pt,m){(ue||zt)&&ys(Pt);for(let dt of ct.children)dt.visible&&lc(dt.position,.25);(ue||zt||Ht||ei||Q.sel||Q.count||Nt)&&(ut?Cf(ce,Rt,rt):tu(Qt)),xs=!L&&(!zt||ut)}else if(ue||!ut&&!dn&&ii!==Pt){let dt=(Pt-ii)*Math.min(1,k*22);ys(!ut&&Math.abs(Pt-ii-dt)>.004?ii+dt:Pt),ii!==Pt&&(F=!0),Xo(),de()}else(Ht||ei||zt||!ut&&zn<1||Q.sel||Q.count||Nt)&&(ut?Rf(ce,Rt,rt):Tf(Qt,Pt,k)&&(F=!0));ue=Nt=!1,ei=Ht,oe=F||mt?0:oe+1,qt&&oe<3?Ft=requestAnimationFrame(dc):re=0}let ou=()=>{let b=i.getBoundingClientRect();!b.width||!b.height||J&&b.width===In&&b.height===Bn||(In=b.width,Bn=b.height,p.setSize(In,Bn,!1),de(),E.aspect=In/Bn,E.updateProjectionMatrix(),Be.setAttribute("viewBox",`0 0 ${In} ${Bn}`),pi?Pe():gs(Lr,!0))};ou(),gs(l,!0),te(t,!1),await d();for(let b of tt([A]))p.compile(b,E,A),await d();{let b=R=>new Promise(k=>setTimeout(k,R));if(v.getExtension("KHR_parallel_shader_compile"))for(;!p.info.programs.every(R=>R.isReady());)await b(20);await Promise.race([Promise.all(O),b(4e3)]);for(let R of[it,Fe])R.image?.width&&(await Ho(),p.initTexture(R))}{let{rt:b}=Ln(),R=[],k=m?1:3;A.traverse(U=>{U.material&&U.material.visible!==!1&&U!==_e&&R.push(U)}),await Ho();let F=()=>{p.setRenderTarget(b),p.render(A,E),p.setRenderTarget(null)},L=async()=>{if(!m)return Ho();let U=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);v.flush();do await new Promise(rt=>setTimeout(rt,20));while(!v.isContextLost()&&v.getSyncParameter(U,v.SYNC_STATUS)!==v.SIGNALED);v.deleteSync(U)};for(let U=0;U<R.length;U+=k){let rt=R.slice(U,U+k);for(let ut of rt)ut.layers.enable(I);De(I),F();for(let ut of rt)ut.layers.disable(I);await L()}De(0,g,w),Sn(),F(),b.dispose(),await L(),m||p.compile(_s,E)}return await Ho(),J=!0,C.addEventListener("webglcontextrestored",()=>{A.environment=Kh(p),de(),$=!0,Pe()}),new ResizeObserver(ou).observe(i),new IntersectionObserver(b=>{qt=b.at(-1).intersectionRatio>=.001,qt?Pe():de()},{threshold:[0,.001]}).observe(i),Pe(),{sync:te,setView:gs,zoom:Vo,select:bt,setAnalysis(b){Q.analysis=b,St(),Pe()},setOn(b){Q.on!==b&&(Q.on=b,Q.layout.code?.light!==void 0?($=!0,St(),Pe()):Pe(!1))},setSound(b){Q.sound!==b&&(Q.sound=b,Pe(!1))},setDuty(b){Q.duty!==b&&(Q.duty=b,Pe(!1))},setShow(b){Q.show=b,St(),Pe()},setPressed(b){if(Q.press!==b){Q.press=b;for(let R of ft.values())R.cap&&(R.cap.position.y=R.capY-(b?.055:0));$=!0,St(),Pe()}},setDark(b){we.dark=b?1:0,Pe()},setScene({layout:b,view:R,up:k,out:F,dark:L,inside:U,pins:rt,spots:ut,rows:Bt,count:ae,labels:ce=!0}){Q.labels=ce,we.up=k?1:0,we.out=F?1:0,we.dark=L?1:0,we.inside=U?1:0,Q.pins=rt,Q.spots=ut,Q.rows=Bt,Q.count=ae?{t:0}:null,Q.analysis=null,te(b),gs(R)},setLabels(b){Q.labels=b,Pe()},screenOf(b){let R=C.getBoundingClientRect(),k=ti(P(b));return[R.left+k[0],R.top+k[1]]},ends:()=>Object.fromEntries([...ft].map(([b,R])=>[b,[R.part.a,R.part.b]]))}}globalThis.createLab=ey;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
