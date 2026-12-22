(()=>{var dh="abcde",Cd="fghij",Id={1:0,2:1,4:2,5:3,6:4,7:5,9:6,10:7,11:8,12:9,14:10,15:11,16:12,17:13,19:14,20:15,21:16,22:17,24:18,25:19,26:20,27:21,29:22,31:26,32:27,34:28},Pd={30:"RUN",33:"AGND",35:"ADC_VREF",36:"3V3",37:"3V3_EN",39:"VSYS",40:"VBUS"},De=Array.from({length:40},(i,t)=>{let e=t+1,n=Id[e],s=n!==void 0?`GP${n}`:Pd[e]||"GND",r=e<=20?e:41-e;return{n:e,gp:n,name:s,row:r,net:r+(e<=20?"L":"R"),gnd:s==="GND"||s==="AGND"}}),bl=i=>De.find(t=>t.gp===i);function ge(i){let t=/^(\d+)([a-j])$/.exec(i);return t&&+t[1]>=1&&+t[1]<=30?{row:+t[1],col:t[2],net:t[1]+(dh.includes(t[2])?"L":"R")}:(t=/^([LR])([+-])(\d+)$/.exec(i),t&&+t[3]>=1&&+t[3]<=30&&+t[3]%6!==0?{rail:t[1]+t[2],row:+t[3],net:t[1]+t[2]}:null)}var ca=i=>{let t=ge(i);return t.rail?`${t.rail[0]==="L"?"left":"right"} ${t.rail[1]==="+"?"+":"\u2212"} rail`:i};function El(i){let t=ge(i);return t?!!t.rail||t.row>20||!"cdefgh".includes(t.col):!1}var fh=()=>{let i=[];for(let t=1;t<=30;t++){for(let e of dh+Cd)i.push(t+e);if(t%6)for(let e of["L+","L-","R+","R-"])i.push(e+t)}return i},tr=.254,an=.85;function $e(i){let t=ge(i),e=(t.row-15.5)*tr;if(t.rail)return[(t.rail[0]==="L"?-1:1)*(t.rail[1]==="+"?2:2.254),an,e];let n="abcdefghij".indexOf(t.col);return[n<5?-(.381+tr*(4-n)):.381+tr*(n-5),an,e]}var Ld={led:1.3,resistor:3.4,wire:99};function ph(i,t,e){let n=i.parts.find(c=>c.id===t),s=c=>c[0].toUpperCase()+c.slice(1);for(let c of[e.a,e.b]){if(!ge(c))return`\u201C${c}\u201D is not a hole on this breadboard. Try something like 23a.`;if(!El(c))return`Hole ${c} is under the Pico. Use a, b, i or j in rows 1 to 20.`;let h=i.parts.find(d=>d.id!==t&&(d.a===c||d.b===c));if(h)return`Hole ${c} already holds the ${ii(h)}. Any other free hole in that row does the same job.`}if(e.a===e.b)return"Both ends cannot share one hole.";let[r,,a]=$e(e.a),[o,,l]=$e(e.b);return Math.hypot(r-o,a-l)>Ld[n.type]?`${s(ii(n))} legs do not reach that far. Move the other leg closer first, or drag the whole part.`:null}var oa=1.8,la=15,Dd=40,lh=.05,Nd={wire:"wire",resistor:"resistor",led:"LED"},ii=i=>i.label||Nd[i.type];function Ud(i,t){let e=t.length;for(let s=0;s<e;s++){let r=s;for(let a=s+1;a<e;a++)Math.abs(i[a][s])>Math.abs(i[r][s])&&(r=a);[i[s],i[r]]=[i[r],i[s]],[t[s],t[r]]=[t[r],t[s]];for(let a=s+1;a<e;a++){let o=i[a][s]/i[s][s];if(o){for(let l=s;l<e;l++)i[a][l]-=o*i[s][l];t[a]-=o*t[s]}}}let n=new Array(e).fill(0);for(let s=e-1;s>=0;s--){let r=t[s];for(let a=s+1;a<e;a++)r-=i[s][a]*n[a];n[s]=r/i[s][s]}return n}function is(i,t,{powered:e=!0}={}){let n=new Map,s=x=>{for(n.has(x)||n.set(x,x);n.get(x)!==x;)x=n.get(x);return x};for(let x of De)s(x.net);for(let x of i.parts){let A=ge(x.a).net,w=ge(x.b).net;s(A),s(w),x.type==="wire"&&n.set(s(A),s(w))}let r=[...new Set(i.parts.flatMap(x=>[ge(x.a).net,ge(x.b).net]))],a=new Map(r.map((x,A)=>[x,A])),o=x=>a.get(x),l=[];for(let x of De){let A=null,w=1;if(x.gnd)A=0,w=.01;else if(x.name==="VBUS")A=5,w=.5;else if(x.name==="VSYS")A=4.7,w=2;else if(x.name==="3V3_EN")A=4.7,w=1e5;else if(e)x.name==="3V3"?(A=3.3,w=.5):x.name==="ADC_VREF"?(A=3.3,w=200):x.name==="RUN"?(A=3.3,w=5e4):x.gp===i.code.pin&&(A=t?3.3:0,w=Dd);else continue;A!==null&&l.push({pin:x,v:A,g:1/w,node:o(x.net),net:x.net})}let c=i.parts.filter(x=>x.type!=="led"),h=i.parts.filter(x=>x.type==="led"),d=h.map(()=>!0),u;for(let x=0;x<24;x++){let A=r.length,w=Array.from({length:A},()=>new Array(A).fill(0)),R=new Array(A).fill(0);for(let S=0;S<A;S++)w[S][S]+=1e-9;let b=(S,I,E)=>{S!==I&&(w[S][S]+=E,w[I][I]+=E,w[S][I]-=E,w[I][S]-=E)};for(let S of l)S.node!==void 0&&(w[S.node][S.node]+=S.g,R[S.node]+=S.g*S.v);for(let S of c)b(o(ge(S.a).net),o(ge(S.b).net),1/(S.ohms||lh));h.forEach((S,I)=>{if(!d[I])return;let E=o(ge(S.a).net),N=o(ge(S.b).net);E!==N&&(b(E,N,1/la),R[E]+=oa/la,R[N]-=oa/la)}),u=Ud(w,R);let _=!1;if(h.forEach((S,I)=>{let E=o(ge(S.a).net),N=o(ge(S.b).net),P=u[E]-u[N],C=E!==N&&P>oa+(d[I]?0:1e-6);C!==d[I]&&(d[I]=C,_=!0)}),!_)break}let f=new Map(l.map(x=>[x.net,x.v])),p=x=>a.has(x)?u[o(x)]:f.get(x)||0,M={},m={};h.forEach((x,A)=>{M[x.id]=m[x.id]=d[A]?Math.max(0,(p(ge(x.a).net)-p(ge(x.b).net)-oa)/la):0});for(let x of c)m[x.id]=(p(ge(x.a).net)-p(ge(x.b).net))/(x.ohms||lh);let g={};for(let x of l)g[x.pin.n]=(x.v-p(x.net))*x.g;return{at:p,same:(x,A)=>s(x)===s(A),ledI:M,partI:m,pinI:g}}var er=5e-5,Sl=i=>(i*1e3>=1?(i*1e3).toFixed(1):(i*1e3).toFixed(2))+" mA",ch=i=>i>=1e3?i/1e3+" k\u03A9":i+" \u03A9",hh=i=>({code:{...i.code},parts:i.parts.map(t=>({...t}))});function mh(i){let t=is(i,!0),e=De[36],n=De[29];return t.at(e.net)<.8?{off:"3V3_EN",hi:is(i,!0,{powered:!1}),lo:is(i,!1,{powered:!1})}:t.at(n.net)<.8?{off:"RUN",hi:is(i,!0,{powered:!1}),lo:is(i,!1,{powered:!1})}:{off:null,hi:t,lo:is(i,!1)}}var uh=(i,t)=>{let e=mh(i);return e.hi.ledI[t]>er||e.lo.ledI[t]>er};function wl(i){let t=mh(i),{hi:e,lo:n}=t,s=i.parts.filter(P=>P.type==="led"),r={hi:e,lo:n,off:t.off,danger:!1,current:0,verdict:null},a=(P,C,O)=>(r.verdict={tone:P,title:C,text:O},r.danger=P==="danger",r),o=P=>Math.max(Math.abs(e.pinI[P]||0),Math.abs(n.pinI[P]||0)),l=(P,C)=>De.some(O=>O.name===P&&e.same(O.net,C)),c=bl(i.code.pin);r.current=Math.max(0,...s.map(P=>Math.max(e.ledI[P.id],n.ledI[P.id])));for(let P of De)if(P.gp!==void 0&&Math.max(e.at(P.net),n.at(P.net))>3.6)return a("danger",`Too much voltage on ${P.name}`,`Pin ${P.n} (${P.name}) is made for 3.3 V, but this wiring puts about ${Math.max(e.at(P.net),n.at(P.net)).toFixed(1)} V on it. On a real board that can kill the pin for good. Pin 40 (VBUS) and pin 39 (VSYS) carry the higher voltage.`);if(l("VBUS",De[35].net)||l("VSYS",De[35].net))return a("danger","5 V is feeding the 3.3 V pin","Pin 36 is the board\u2019s own 3.3 V output. Pushing 5 V into it can destroy the chip.");for(let[P,C]of[[40,"Pin 40 (5 V)"],[39,"Pin 39 (VSYS)"],[36,"Pin 36 (3.3 V)"]])if(De.some(O=>O.gnd&&e.same(O.net,De[P-1].net)))return a("danger","Short circuit",`${C} is joined straight to ground with nothing in between. A huge current would flow and things get hot. Unplug the USB cable first, then fix the wire.`);for(let P of s){let C=Math.max(e.ledI[P.id],n.ledI[P.id]);if(C>.02)return a("danger","Too much current",`About ${Math.round(C*1e3)} mA wants to flow, because no resistor is limiting it. The LED is meant for 20 mA at most and a Pico pin for about 12 mA. It may glow very bright, then the LED or the pin fails. Put the resistor back in the path.`)}if(o(c.n)>.012){let P=De.some(C=>C.gnd&&e.same(C.net,c.net));return a("danger",P?`${c.name} is wired straight to ground`:`${c.name} is overloaded`,`When the code changes the pin, about ${Math.round(o(c.n)*1e3)} mA flows through it. A Pico pin is made for about 12 mA. ${P?"The current should go through the resistor and the LED on its way to ground.":"Look for a wire that skips the resistor and the LED."}`)}if(t.off)return a("bad","The board has switched off",t.off==="RUN"?"Pin 30 (RUN) is held at ground, and that keeps the Pico in reset. Your code cannot run until you move that wire.":"Pin 37 (3V3_EN) is held at ground, and that turns the board\u2019s 3.3 V supply off. Move that wire and it wakes up again.");if(!s.length)return a("bad","There is no LED in the circuit","Press Reset to put it back.");let h=s[0],d=e.ledI[h.id]>er,u=n.ledI[h.id]>er,f=r.current,p=i.parts.filter(P=>P.type==="resistor"&&Math.max(Math.abs(e.partI[P.id]),Math.abs(n.partI[P.id]))>er),M=f<7e-4;if(d&&u)return a("ok","The LED is on, but it never blinks",`It is getting power from a pin that is always on, not from ${c.name}. The code still runs, it just has no say over this LED. ${Sl(f)} flows.`);if(u)return a("good","It blinks, but the other way round",`Now the LED lights when ${c.name} is off. Current comes from a pin that is always on and flows into ${c.name} when it goes low. This is called sinking current, and it is a normal trick.`);if(d)return M?a("ok","It blinks, but very dimly",`Only ${Sl(f)} flows, because ${p.length?ch(p.reduce((P,C)=>P+C.ohms,0)):"this path"} holds back most of the current. A smaller resistor makes it brighter.`):a("good","The LED blinks",`When ${c.name} turns on, ${Sl(f)} flows from pin ${c.n}, through the ${p.length===1?ch(p[0].ohms)+" resistor":"resistors"} and the LED, to ground. That is a safe amount.`);let m=ge(h.a).net,g=ge(h.b).net;if(e.same(m,g))return a("bad","Both LED legs are joined together","The two legs sit in the same connected row, or a wire joins them, so the current goes around the LED and not through it. Put the legs in different rows.");let x=hh(i),A=x.parts.find(P=>P.id===h.id);if([A.a,A.b]=[A.b,A.a],uh(x,h.id))return a("bad","The LED is in backwards","Current goes through an LED one way only: in at the long leg (+), out at the short leg (\u2212). Nothing is damaged. Turn it around and it works.");for(let P of De){if(P.gp===void 0||P.gp===i.code.pin)continue;let C=hh(i);if(C.code.pin=P.gp,uh(C,h.id))return a("bad","The code is talking to a different pin",`Your wire is on pin ${P.n}, which is ${P.name}, but the code switches ${c.name}. Change the code to Pin(${P.gp}), or move the wire to pin ${c.n}.`)}let w=P=>{let C=new Set([P]),O=!0;for(;O;){O=!1;for(let H of i.parts){if(H.type==="led")continue;let $=ge(H.a).net,X=ge(H.b).net;C.has($)!==C.has(X)&&(C.add($),C.add(X),O=!0)}}return C},R=w(m),b=w(g),_=R.has(c.net),S=De.some(P=>P.gnd&&b.has(P.net)),I=[];for(let P of i.parts)for(let C of["a","b"]){let O=ge(P[C]).net;!De.some($=>$.net===O)&&!i.parts.some($=>$!==P&&[$.a,$.b].some(X=>ge(X).net===O))&&I.push({p:P,h:P[C]})}let E=!_&&!S?"Neither leg of the LED is connected all the way.":_?"The LED\u2019s short leg has no path to ground.":`Nothing from ${c.name} reaches the LED\u2019s long leg.`,N=I.length?` Look at ${I.slice(0,2).map(P=>`the ${ii(P.p)} in ${ca(P.h)}`).join(" and ")}: nothing else shares that row.`:" Follow the path from the pin, hole by hole, to find the gap.";return a("bad","The path is broken",`Current needs a full loop: pin, resistor, LED, ground. ${E}${N}`)}var Ai={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tu=0,oc=1,eu=2;var Ji=1,nu=2,Ws=3,Ci=0,Ye=1,Kn=2,Ki=0,Xs=1,Gr=2,lc=3,cc=4,iu=5;var ji=100,su=101,ru=102,au=103,ou=104,lu=200,cu=201,hu=202,uu=203,hc=204,uc=205,du=206,fu=207,pu=208,mu=209,gu=210,_u=211,xu=212,yu=213,vu=214,Ga=0,Va=1,Wa=2,Es=3,Xa=4,qa=5,Ya=6,Za=7,bo=0,Mu=1,Su=2,jn=0,dc=1,fc=2,pc=3,Vr=4,mc=5,gc=6,_c=7;var xc=300,ui=301,Ii=302,Wr=303,Xr=304,ws=1e3,Wn=1001,$a=1002,Re=1003,Eo=1004;var yc=1005;var cn=1006,bu=1007;var Qi=1008;var fn=1009,vc=1010,Mc=1011,qs=1012,wo=1013,Bn=1014,hn=1015,zn=1016,To=1017,Ao=1018,ts=1020,Sc=35902,bc=35899,Ec=1021,wc=1022,kn=1023,Xn=1026,Qn=1027,Ro=1028,Co=1029,Pi=1030,Io=1031;var Po=1033,qr=33776,Yr=33777,Zr=33778,$r=33779,Lo=35840,Do=35841,No=35842,Uo=35843,Fo=36196,Oo=37492,Bo=37496,zo=37488,ko=37489,Jr=37490,Ho=37491,Go=37808,Vo=37809,Wo=37810,Xo=37811,qo=37812,Yo=37813,Zo=37814,$o=37815,Jo=37816,Ko=37817,jo=37818,Qo=37819,tl=37820,el=37821,nl=36492,il=36494,sl=36495,rl=36283,al=36284,Kr=36285,ol=36286;var mr=2300,Ja=2301,za=2302,jl=2303,Ql=2400,tc=2401,ec=2402;var Eu=3200;var jr=0,wu=1,di="",Ve="srgb",gr="srgb-linear",_r="linear",_e="srgb";var ka=7680;var Tu=519,Au=512,Ru=513,Cu=514,Tc=515,Iu=516,Pu=517,Ac=518,Rc=519,Cc=35044;var Ic="300 es",Sn=2e3,Ts=2001;function Fd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Od.Float16Array=Float16Array);function Bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lu(){let i=As("canvas");return i.style.display="block",i}var gh={},Rs=null;function xr(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function Du(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Du(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=Du(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bn(...i){let t=i.join(" ");t in gh||(gh[t]=!0,Vt(...i))}function Nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uu={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[Es]:qa,[Va]:Va,[Ya]:Wa,[Za]:Za,[qa]:Es},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,ur=Math.PI/180,Cs=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Pc(i,t){return(i%t+t)%t}function zd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kd(i,t,e){return i!==t?(e-i)/(t-i):0}function dr(i,t,e){return(1-e)*i+e*t}function Hd(i,t,e,n){return dr(i,t,1-Math.exp(-e*n))}function Gd(i,t=1){return t-Math.abs(Pc(i,t*2)-t)}function Vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qd(i,t){return i+Math.random()*(t-i)}function Yd(i){return i*(.5-Math.random())}function Zd(i){i!==void 0&&(_h=i);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $d(i){return i*ur}function Jd(i){return i*Cs}function Kd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Qr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Di={DEG2RAD:ur,RAD2DEG:Cs,generateUUID:Li,clamp:Qt,euclideanModulo:Pc,mapLinear:zd,inverseLerp:kd,lerp:dr,damp:Hd,pingpong:Gd,smoothstep:Vd,smootherstep:Wd,randInt:Xd,randFloat:qd,randFloatSpread:Yd,seededRandom:Zd,degToRad:$d,radToDeg:Jd,isPowerOfTwo:Kd,ceilPowerOfTwo:jd,floorPowerOfTwo:Qr,setQuaternionFromProperEuler:Qd,normalize:Dc,denormalize:Lc},zc=class zc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zc.prototype.isVector2=!0;var mt=zc,_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*M;m<0&&(u=-u,f=-f,p=-p,M=-M,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),A=Math.sin(x);g=Math.sin(g*x)/A,o=Math.sin(o*x)/A,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+M*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+M*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kc=class kc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kc.prototype.isVector3=!0;var U=kc,Tl=new U,xh=new _n,Hc=class Hc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],M=s[0],m=s[3],g=s[6],x=s[1],A=s[4],w=s[7],R=s[2],b=s[5],_=s[8];return r[0]=a*M+o*x+l*R,r[3]=a*m+o*A+l*b,r[6]=a*g+o*w+l*_,r[1]=c*M+h*x+d*R,r[4]=c*m+h*A+d*b,r[7]=c*g+h*w+d*_,r[2]=u*M+f*x+p*R,r[5]=u*m+f*A+p*b,r[8]=u*g+f*w+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(t,e)),this}rotate(t){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hc.prototype.isMatrix3=!0;var Zt=Hc,Al=new Zt,yh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tf(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:yh,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:yh,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var oe=tf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=As("canvas")),ss.width=t.width,ss.height=t.height;let s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ef=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rl(s[a].image)):r.push(Rl(s[a]))}else r=Rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var nf=0,Cl=new U,tn=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=cn,a=Qi,o=kn,l=fn,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Li(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=xc;tn.DEFAULT_ANISOTROPY=1;var Gc=class Gc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(f+1)/2,R=(g+1)/2,b=(h+u)/4,_=(d+M)/4,S=(p+m)/4;return A>w&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=_/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-M)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gc.prototype.isVector4=!0;var ve=Gc,ja=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var So=class So{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,M,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,M=c*d;e[0]=u+M*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,M=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sf,t,rf)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),gi.crossVectors(n,mn),gi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),gi.crossVectors(n,mn)),gi.normalize(),ha.crossVectors(mn,gi),s[0]=gi.x,s[4]=ha.x,s[8]=mn.x,s[1]=gi.y,s[5]=ha.y,s[9]=mn.y,s[2]=gi.z,s[6]=ha.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],M=n[6],m=n[10],g=n[14],x=n[3],A=n[7],w=n[11],R=n[15],b=s[0],_=s[4],S=s[8],I=s[12],E=s[1],N=s[5],P=s[9],C=s[13],O=s[2],H=s[6],$=s[10],X=s[14],st=s[3],J=s[7],rt=s[11],Tt=s[15];return r[0]=a*b+o*E+l*O+c*st,r[4]=a*_+o*N+l*H+c*J,r[8]=a*S+o*P+l*$+c*rt,r[12]=a*I+o*C+l*X+c*Tt,r[1]=h*b+d*E+u*O+f*st,r[5]=h*_+d*N+u*H+f*J,r[9]=h*S+d*P+u*$+f*rt,r[13]=h*I+d*C+u*X+f*Tt,r[2]=p*b+M*E+m*O+g*st,r[6]=p*_+M*N+m*H+g*J,r[10]=p*S+M*P+m*$+g*rt,r[14]=p*I+M*C+m*X+g*Tt,r[3]=x*b+A*E+w*O+R*st,r[7]=x*_+A*N+w*H+R*J,r[11]=x*S+A*P+w*$+R*rt,r[15]=x*I+A*C+w*X+R*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],M=t[7],m=t[11],g=t[15],x=l*f-c*u,A=o*f-c*d,w=o*u-l*d,R=a*f-c*h,b=a*u-l*h,_=a*d-o*h;return e*(M*x-m*A+g*w)-n*(p*x-m*R+g*b)+s*(p*A-M*R+g*_)-r*(p*w-M*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],M=t[13],m=t[14],g=t[15],x=e*o-n*a,A=e*l-s*a,w=e*c-r*a,R=n*l-s*o,b=n*c-r*o,_=s*c-r*l,S=h*M-d*p,I=h*m-u*p,E=h*g-f*p,N=d*m-u*M,P=d*g-f*M,C=u*g-f*m,O=x*C-A*P+w*N+R*E-b*I+_*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return t[0]=(o*C-l*P+c*N)*H,t[1]=(s*P-n*C-r*N)*H,t[2]=(M*_-m*b+g*R)*H,t[3]=(u*b-d*_-f*R)*H,t[4]=(l*E-a*C-c*I)*H,t[5]=(e*C-s*E+r*I)*H,t[6]=(m*w-p*_-g*A)*H,t[7]=(h*_-u*w+f*A)*H,t[8]=(a*P-o*E+c*S)*H,t[9]=(n*E-e*P-r*S)*H,t[10]=(p*b-M*w+g*x)*H,t[11]=(d*w-h*b-f*x)*H,t[12]=(o*I-a*N-l*S)*H,t[13]=(e*N-n*I+s*S)*H,t[14]=(M*A-p*R-m*x)*H,t[15]=(h*R-d*A+u*x)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,M=a*h,m=a*d,g=o*d,x=l*c,A=l*h,w=l*d,R=n.x,b=n.y,_=n.z;return s[0]=(1-(M+g))*R,s[1]=(f+w)*R,s[2]=(p-A)*R,s[3]=0,s[4]=(f-w)*b,s[5]=(1-(u+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+A)*_,s[9]=(m-x)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let c=1/a,h=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,e.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,M;if(l)p=r/(a-r),M=a*r/(a-r);else if(o===Sn)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ts)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,M;if(l)p=1/(a-r),M=a/(a-r);else if(o===Sn)p=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ts)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};So.prototype.isMatrix4=!0;var he=So,rs=new U,In=new he,sf=new U(0,0,0),rf=new U(1,1,1),gi=new U,ha=new U,mn=new U,Mh=new he,Sh=new _n,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},af=0,bh=new U,as=new _n,si=new he,ua=new U,nr=new U,of=new U,lf=new _n,Eh=new U(1,0,0),wh=new U(0,1,0),Th=new U(0,0,1),Ah={type:"added"},cf={type:"removed"},os={type:"childadded",child:null},Il={type:"childremoved",child:null},Pl=!0,Ll=!0,en=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new qn,n=new _n,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Zt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Pl,this.matrixWorldAutoUpdate=Ll,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ua.copy(t):ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(nr,ua,this.up):si.lookAt(ua,nr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),as.setFromRotationMatrix(si),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ah),os.child=t,this.dispatchEvent(os),os.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cf),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ah),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll=t}};en.DEFAULT_UP=new U(0,1,0);var Qe=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function Dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Pc(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Dl(a,r,t+1/3),this.g=Dl(a,r,t),this.b=Dl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return oe.workingToColorSpace(Ke.copy(this),t),Math.round(Qt(Ke.r*255,0,255))*65536+Math.round(Qt(Ke.g*255,0,255))*256+Math.round(Qt(Ke.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Ve){oe.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(ki),Pn.s===0&&(Pn.h=ki.h),ki.s===0&&(ki.h=Pn.h);let n=dr(Pn.h,ki.h,e),s=dr(Pn.s,ki.s,e),r=dr(Pn.l,ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new qt;qt.NAMES=Fu;var vr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xi=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new U,ri=new U,Nl=new U,ai=new U,ls=new U,cs=new U,Rh=new U,Ul=new U,Fl=new U,Ol=new U,Bl=new ve,zl=new ve,kl=new ve,Ds=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ri.subVectors(n,e),Nl.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(ri),l=Ln.dot(Nl),c=ri.dot(ri),h=ri.dot(Nl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bl.setScalar(0),zl.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ri.subVectors(t,e),Ln.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Ln.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),Ul.subVectors(t,n);let l=ls.dot(Ul),c=cs.dot(Ul);if(l<=0&&c<=0)return e.copy(n);Fl.subVectors(t,s);let h=ls.dot(Fl),d=cs.dot(Fl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ls,a);Ol.subVectors(t,r);let f=ls.dot(Ol),p=cs.dot(Ol);if(p>=0&&f<=p)return e.copy(r);let M=f*c-l*p;if(M<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(cs,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Rh.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Rh,o);let g=1/(m+M+u);return a=M*g,o=u*g,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ir),fa.subVectors(this.max,ir),hs.subVectors(t.a,ir),us.subVectors(t.b,ir),ds.subVectors(t.c,ir),!Hl(uf,hs,us,ds,fa)))return!1;_i.subVectors(us,hs),xi.subVectors(ds,us),Hi.subVectors(hs,ds);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Hi.z,Hi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Hi.z,0,-Hi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Hi.y,Hi.x,0];return Hl(e,hs,us,ds,fa)?(pa.crossVectors(_i,xi),e=[pa.x,pa.y,pa.z],Hl(e,hs,us,ds,fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new U,new U,new U,new U,new U,new U,new U,new U],Dn=new U,da=new Yn,hs=new U,us=new U,ds=new U,_i=new U,xi=new U,Hi=new U,ir=new U,fa=new U,pa=new U,Gi=new U,uf=[1,0,0,0,1,0,0,0,1];function Hl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ne=new U,ma=new mt,df=0,dn=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dc(t,this.array)}};var Ns=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ff=new Yn,sr=new U,Gl=new U,vi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Gl)),this.expandByPoint(sr.copy(t.center).sub(Gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pf=0,Mn=new he,Vl=new en,fs=new U,gn=new Yn,rr=new Yn,Gn=new U,ga=new U,_a=new U,nn=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fd(t)?Us:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,gn.min),_a.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(ga.addVectors(gn.min,rr.min),_a.addVectors(gn.max,rr.max),gn.expandByPoint(ga),gn.expandByPoint(_a)):(gn.expandByPoint(rr.min),gn.expandByPoint(rr.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(t,c),Gn.add(fs)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;let h=new U,d=new U,u=new U,f=new mt,p=new mt,M=new mt,m=new U,g=new U;function x(I,E,N){c[I]=c[E]=c[N]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),M.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(f),M.sub(f);let P=1/(p.x*M.y-M.x*p.y);isFinite(P)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-M.x).multiplyScalar(P),o[I].add(m),o[E].add(m),o[N].add(m),l[I].add(g),l[E].add(g),l[N].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,E=A.length;I<E;++I){let N=A[I],P=N.start,C=N.count;for(let O=P,H=Math.min(t.count,P+C);O<H;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new U,R=new U,b=new U,_=new U;function S(I){b.fromBufferAttribute(s,I),_.copy(b);let E=o[I];w.copy(E),w.sub(b.multiplyScalar(b.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),R.crossVectors(_,E);let P=R.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,P)}for(let I=0,E=n.count;I<E;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new dn(u,h,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ch(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ch(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ch(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var on=new U,Fs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ll(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dc(t,this.data.array)}},Wl=new U,mf=new U,gf=new Zt,ln=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wl.subVectors(n,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gf.getNormalMatrix(t),s=this.coplanarPoint(Wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_f=0,Un=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Xs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Os=class extends Un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ps,ar=new U,ms=new U,gs=new U,_s=new mt,or=new mt,Ou=new he,xa=new U,lr=new U,ya=new U,Ih=new mt,Xl=new mt,Ph=new mt,Sr=class extends en{constructor(t=new Os){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new nn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mr(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Fs(n,3,0,!1)),ps.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Ou.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;va(xa.set(-.5,-.5,0),gs,a,ms,s,r),va(lr.set(.5,-.5,0),gs,a,ms,s,r),va(ya.set(.5,.5,0),gs,a,ms,s,r),Ih.set(0,0),Xl.set(1,0),Ph.set(1,1);let o=t.ray.intersectTriangle(xa,lr,ya,!1,ar);if(o===null&&(va(lr.set(-.5,.5,0),gs,a,ms,s,r),Xl.set(0,1),o=t.ray.intersectTriangle(xa,ya,lr,!1,ar),o===null))return;let l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:Ds.getInterpolation(ar,xa,lr,ya,Ih,Xl,Ph,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function va(i,t,e,n,s,r){_s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(or.x=r*_s.x-s*_s.y,or.y=s*_s.x+r*_s.y):or.copy(_s),i.copy(t),i.x+=or.x,i.y+=or.y,i.applyMatrix4(Ou)}var li=new U,ql=new U,Ma=new U,Sa=new U,qi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ql.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=Sa.dot(this.direction),l=-Sa.dot(Ma),c=Sa.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ql).addScaledVector(Ma,u),f}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,M=e.y-a.y,m=e.z-a.z,g=n.x-a.x,x=n.y-a.y,A=n.z-a.z,w=Math.abs(l),R=Math.abs(c),b=Math.abs(h),_,S,I,E,N,P,C,O,H,$,X,st;if(w>=R&&w>=b?(I=l,P=d,H=p,st=g,l>=0?(_=c,S=h,E=u,N=f,C=M,O=m,$=x,X=A):(_=h,S=c,E=f,N=u,C=m,O=M,$=A,X=x)):R>=b?(I=c,P=u,H=M,st=x,c>=0?(_=h,S=l,E=f,N=d,C=m,O=p,$=A,X=g):(_=l,S=h,E=d,N=f,C=p,O=m,$=g,X=A)):(I=h,P=f,H=m,st=A,h>=0?(_=l,S=c,E=d,N=u,C=p,O=M,$=g,X=x):(_=c,S=l,E=u,N=d,C=M,O=p,$=x,X=g)),I===0)return null;let J=_/I,rt=S/I,Tt=1/I,Et=E-J*P,$t=N-rt*P,K=C-J*H,Mt=O-rt*H,It=$-J*st,Ot=X-rt*st,bt=It*Mt-Ot*K,Jt=Et*Ot-$t*It,Ae=K*$t-Mt*Et;if(s){if(bt<0||Jt<0||Ae<0)return null}else if((bt<0||Jt<0||Ae<0)&&(bt>0||Jt>0||Ae>0))return null;let kt=bt+Jt+Ae;if(kt===0)return null;let ue=Tt*(bt*P+Jt*H+Ae*st);return(kt>0?ue<0:ue>0)?null:this.at(ue/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lh=new he,Vi=new qi,ba=new vi,Dh=new U,Ea=new U,wa=new U,Ta=new U,Nh=new U,Uh=new U,Fh=new U,Aa=new mt,Ra=new mt,Ca=new mt,Yl=new ve,Ia=new ve,Oh=new U,Pa=new U,ie=class extends en{constructor(t=new nn,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ia.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Yl.fromBufferAttribute(a[c],e),o?Ia.addScaledVector(Yl,d):Ia.addScaledVector(Yl.sub(n),d))}n.add(Ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(ba.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ba,Dh)===null||Vi.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,M=u.length;p<M;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=x,R=A;w<R;w+=3){let b=o.getX(w),_=o.getX(w+1),S=o.getX(w+2);s=La(this,g,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=p,g=M;m<g;m+=3){let x=o.getX(m),A=o.getX(m+1),w=o.getX(m+2);s=La(this,a,t,n,c,h,d,x,A,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,M=u.length;p<M;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=x,R=A;w<R;w+=3){let b=w,_=w+1,S=w+2;s=La(this,g,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=p,g=M;m<g;m+=3){let x=m,A=m+1,w=m+2;s=La(this,a,t,n,c,h,d,x,A,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function xf(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ea),i.getVertexAttribute("position",l,wa),i.getVertexAttribute("position",c,Ta);let h=xf(i,t,e,n,Ea,wa,Ta,Oh);if(h){let d=new U;Ds.getBarycoord(Oh,Ea,wa,Ta,d),s&&(i.getVertexAttribute("uv",o,Aa),i.getVertexAttribute("uv",l,Ra),i.getVertexAttribute("uv",c,Ca),h.uv=new mt().addScaledVector(Aa,d.x).addScaledVector(Ra,d.y).addScaledVector(Ca,d.z)),r&&(i.getVertexAttribute("uv1",o,Aa),i.getVertexAttribute("uv1",l,Ra),i.getVertexAttribute("uv1",c,Ca),h.uv1=new mt().addScaledVector(Aa,d.x).addScaledVector(Ra,d.y).addScaledVector(Ca,d.z)),a&&(i.getVertexAttribute("normal",o,Nh),i.getVertexAttribute("normal",l,Uh),i.getVertexAttribute("normal",c,Fh),h.normal=new U().addScaledVector(Nh,d.x).addScaledVector(Uh,d.y).addScaledVector(Fh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Ds.getNormal(Ea,wa,Ta,u.normal),h.face=u,h.barycoord=d}return h}var br=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Re,h=Re,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new he,Bh=new he,Da=[],zh=new Yn,yf=new he,cr=new ie,hr=new vi,Mi=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),zh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),hr.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Bh.multiplyMatrices(n,xs),cr.matrixWorld=Bh,cr.raycast(t,Da);for(let a=0,o=Da.length;a<o;a++){let l=Da[a];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(s*this.count),s,this.count,Ro,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wi=new vi,vf=new mt(.5,.5),Na=new U,Si=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],M=r[9],m=r[10],g=r[11],x=r[12],A=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,g-p,R-x).normalize(),s[1].setComponents(c+a,f+h,g+p,R+x).normalize(),s[2].setComponents(c+o,f+d,g+M,R+A).normalize(),s[3].setComponents(c-o,f-d,g-M,R-A).normalize(),n)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,f-u,g-m,R-w).normalize();else if(s[4].setComponents(c-l,f-u,g-m,R-w).normalize(),e===Sn)s[5].setComponents(c+l,f+u,g+m,R+w).normalize();else if(e===Ts)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=vf.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kh=new he,to=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(kh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Er=class extends tn{constructor(t=[],e=ui,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yi=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends tn{constructor(t,e,n=Bn,s,r,a,o=Re,l=Re,c,h=Xn,d=1){if(h!==Xn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends hi{constructor(t,e=Bn,n=ui,s,r,a=Re,o=Re,l,c=Xn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function p(M,m,g,x,A,w,R,b,_,S,I){let E=w/_,N=R/S,P=w/2,C=R/2,O=b/2,H=_+1,$=S+1,X=0,st=0,J=new U;for(let rt=0;rt<$;rt++){let Tt=rt*N-C;for(let Et=0;Et<H;Et++){let $t=Et*E-P;J[M]=$t*x,J[m]=Tt*A,J[g]=O,c.push(J.x,J.y,J.z),J[M]=0,J[m]=0,J[g]=b>0?1:-1,h.push(J.x,J.y,J.z),d.push(Et/_),d.push(1-rt/S),X+=1}}for(let rt=0;rt<S;rt++)for(let Tt=0;Tt<_;Tt++){let Et=u+Tt+H*rt,$t=u+Tt+H*(rt+1),K=u+(Tt+1)+H*(rt+1),Mt=u+(Tt+1)+H*rt;l.push(Et,$t,Mt),l.push($t,K,Mt),st+=6}o.addGroup(f,st,I),f+=st,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zi=class i extends nn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,M=[],m=n/2,g=0;x(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function x(){let w=new U,R=new U,b=0,_=(e-t)/n;for(let S=0;S<=r;S++){let I=[],E=S/r,N=E*(e-t)+t;for(let P=0;P<=s;P++){let C=P/s,O=C*l+o,H=Math.sin(O),$=Math.cos(O);R.x=N*H,R.y=-E*n+m,R.z=N*$,d.push(R.x,R.y,R.z),w.set(H,_,$).normalize(),u.push(w.x,w.y,w.z),f.push(C,1-E),I.push(p++)}M.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let E=M[I][S],N=M[I+1][S],P=M[I+1][S+1],C=M[I][S+1];(t>0||I!==0)&&(h.push(E,N,C),b+=3),(e>0||I!==r-1)&&(h.push(N,P,C),b+=3)}c.addGroup(g,b,0),g+=b}function A(w){let R=p,b=new mt,_=new U,S=0,I=w===!0?t:e,E=w===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),p++;let N=p;for(let P=0;P<=s;P++){let O=P/s*l+o,H=Math.cos(O),$=Math.sin(O);_.x=I*$,_.y=m*E,_.z=I*H,d.push(_.x,_.y,_.z),u.push(0,E,0),b.x=H*.5+.5,b.y=$*.5*E+.5,f.push(b.x,b.y),p++}for(let P=0;P<s;P++){let C=R+P,O=N+P;w===!0?h.push(O,O+1,C):h.push(O+1,O,C),S+=3}c.addGroup(g,S,w===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new he;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ar=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},eo=class extends Ar{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hh=new U,Gh=new U,Zl=new Nc,$l=new Nc,Jl=new Nc,Fn=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gh.subVectors(s[0],s[1]).add(s[0]),c=Gh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),p<1e-4&&(p=M),m<1e-4&&(m=M),Zl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,M,m),$l.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,M,m),Jl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,M,m)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),$l.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Jl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Zl.calc(l),$l.calc(l),Jl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Mf(i,t){let e=1-i;return e*e*t}function Sf(i,t){return 2*(1-i)*i*t}function bf(i,t){return i*i*t}function fr(i,t,e,n){return Mf(i,t)+Sf(i,e)+bf(i,n)}function Ef(i,t){let e=1-i;return e*e*e*t}function wf(i,t){let e=1-i;return 3*e*e*i*t}function Tf(i,t){return 3*(1-i)*i*i*t}function Af(i,t){return i*i*i*t}function pr(i,t,e,n,s){return Ef(i,t)+wf(i,e)+Tf(i,n)+Af(i,s)}var no=class extends Tn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends Tn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y),pr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends Tn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zs=class extends Tn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Tn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends Tn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y),fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Vh(o,l.x,c.x,h.x,d.x),Vh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Rf=Object.freeze({__proto__:null,ArcCurve:eo,CatmullRomCurve3:Fn,CubicBezierCurve:no,CubicBezierCurve3:io,EllipseCurve:Ar,LineCurve:so,LineCurve3:zs,QuadraticBezierCurve:ro,QuadraticBezierCurve3:Rr,SplineCurve:ao});var ks=class i extends nn{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new U,u=new mt,f=new U,p=new U,M=new U,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(p)}for(let x=0;x<=e;x++){let A=n+x*h*s,w=Math.sin(A),R=Math.cos(A);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*w,d.y=t[b].y,d.z=t[b].x*R,a.push(d.x,d.y,d.z),u.x=x/e,u.y=b/(t.length-1),o.push(u.x,u.y);let _=l[3*b+0]*w,S=l[3*b+1],I=l[3*b+0]*R;c.push(_,S,I)}}for(let x=0;x<e;x++)for(let A=0;A<t.length-1;A++){let w=A+x*t.length,R=w,b=w+t.length,_=w+t.length+1,S=w+1;r.push(R,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var On=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],M=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let A=0;A<c;A++){let w=A*d-r;p.push(w,-x,0),M.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let A=x+c*g,w=x+c*(g+1),R=x+1+c*(g+1),b=x+1+c*g;f.push(A,w,b),f.push(w,R,b)}this.setIndex(f),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(M,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hs=class i extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],p=[],M=[],m=[];for(let g=0;g<=n;g++){let x=[],A=g/n,w=a+A*o,R=t*Math.cos(w),b=Math.sqrt(t*t-R*R),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let I=S/e,E=s+I*r;d.x=-b*Math.cos(E),d.y=R,d.z=b*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(I+_,1-A),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let A=h[g][x+1],w=h[g][x],R=h[g+1][x],b=h[g+1][x+1];(g!==0||a>0)&&f.push(A,w,b),(g!==n-1||l<Math.PI)&&f.push(w,R,b)}this.setIndex(f),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(M,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cr=class i extends nn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new U,f=new U,p=new U;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let g=(s+1)*M+m-1,x=(s+1)*(M-1)+m-1,A=(s+1)*(M-1)+m,w=(s+1)*M+m;l.push(g,x,w),l.push(x,A,w)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var bi=class i extends nn{constructor(t=new Rr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new mt,h=new U,d=[],u=[],f=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function M(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),x(),g()}function m(A){h=t.getPointAt(A/e,h);let w=a.normals[A],R=a.binormals[A];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,S=Math.sin(_),I=-Math.cos(_);l.x=I*w.x+S*R.x,l.y=I*w.y+S*R.y,l.z=I*w.z+S*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=e;A++)for(let w=1;w<=s;w++){let R=(s+1)*(A-1)+(w-1),b=(s+1)*A+(w-1),_=(s+1)*A+w,S=(s+1)*(A-1)+w;p.push(R,b,S),p.push(b,_,S)}}function x(){for(let A=0;A<=e;A++)for(let w=0;w<=s;w++)c.x=A/e,c.y=w/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ir=class extends Un{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wh(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function Wh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Bu={clone:es,merge:sn},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oo=class extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pr=class extends $n{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Lr=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lo=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends Ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tc:r=t,o=2*e-n;break;case ec:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:a=t,l=2*n-e;break;case ec:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),M=p*p,m=M*p,g=-u*m+2*u*M-u*p,x=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*p+1,A=(-1-f)*m+(1.5+f)*M+.5*p,w=f*m-f*M;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+x*a[c+R]+A*a[l+R]+w*a[d+R];return r}},uo=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},fo=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},po=class extends Ei{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),M=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let M=a[c+p],m=a[l+p],g=f*u+p*2,x=d[g],A=d[g+1],w=t*u+p*2,R=h[w],b=h[w+1],_=Df(n,e,x,R,s);r[p]=zu(_,M,A,b,m)}return r}};function zu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Df(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=zu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Lf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ua(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ua(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ua(this.settings)&&(qh(this.settings.inTangents,t),qh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Bd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let M=e[d+p];if(M!==e[u+p]||M!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ja;var wi=class extends yn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=mr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="color";var go=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};go.prototype.ValueTypeName="number";var _o=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Dr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends yn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=mr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="vector";var Ha={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Yh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Yh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var yo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new yo,Gs=class{constructor(t){this.manager=t!==void 0?t:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,vo=class extends Gs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ha.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=vs.get(a);d===void 0&&(d=[],vs.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=As("img");function l(){h(),e&&e(this);let d=vs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}vs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Ha.remove(`image:${t}`);let u=vs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ha.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Nr=class extends Gs{constructor(t){super(t)}load(t,e,n,s){let r=new tn,a=new vo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ur=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Kl=new he,Zh=new U,$h=new U,Fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new U,Oa=new _n,Vn=new U,Or=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Oa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fa,Oa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new U,Jh=new mt,Kh=new mt,je=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,Kh),e.subVectors(Kh,Jh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nc=class extends Fr{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0}},$i=class extends Ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Br=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ic=class extends Fr{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ms=-90,Ss=1,Vs=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new je(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let a=new je(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let o=new je(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let l=new je(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let c=new je(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Mo=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",Nf=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",Uf="[^"+Fc.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",Oc),Of=/(WCOD+)?/.source.replace("WCOD",Uf),Bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),kf=new RegExp("^"+Ff+Of+Bf+zf+"$"),Hf=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],sc=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nf,"")}static parseTrackName(t){let e=kf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(n)||Ba.includes(e.objectIndex)||Ba.includes(s)||Ba.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=sc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sx=new Float32Array(1);var jh=new he,kr=class{constructor(t,e,n=0,s=1/0){this.ray=new qi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Gt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(t,e=!0,n=[]){return rc(t,this,n,e),n.sort(Qh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rc(t[s],this,n,e);return n.sort(Qh),n}};function Qh(i,t){return i.distance-t.distance}function rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rc(r[a],t,e,!0)}}var Jn=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vc=class Vc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vc.prototype.isMatrix2=!0;var ac=Vc;var Hr=class extends Nn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Bc(i,t,e,n){let s=Gf(n);switch(e){case Ec:return i*t;case Ro:return i*t/s.components*s.byteLength;case Co:return i*t/s.components*s.byteLength;case Pi:return i*t*2/s.components*s.byteLength;case Io:return i*t*2/s.components*s.byteLength;case wc:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Po:return i*t*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:case Uo:return Math.max(i,16)*Math.max(t,8)/4;case Lo:case No:return Math.max(i,8)*Math.max(t,8)/2;case Fo:case Oo:case zo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Jr:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rl:case al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kr:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gf(i){switch(i){case fn:case vc:return{byteLength:1,components:1};case qs:case Mc:case zn:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case Bn:case wo:case hn:return{byteLength:4,components:1};case Sc:case bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ld(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let M=u[f],m=u[p];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,M=u.length;p<M;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Np=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zp=`#ifdef USE_ANISOTROPY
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`uniform sampler2D dfgLUT;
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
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
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform float backgroundBlurriness;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,vg=`#define TOON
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
}`,Mg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Zf,alphahash_pars_fragment:$f,alphamap_fragment:Jf,alphamap_pars_fragment:Kf,alphatest_fragment:jf,alphatest_pars_fragment:Qf,aomap_fragment:tp,aomap_pars_fragment:ep,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:ap,iridescence_fragment:op,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:up,clipping_planes_vertex:dp,color_fragment:fp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:_p,defaultnormal_vertex:xp,displacementmap_pars_vertex:yp,displacementmap_vertex:vp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:Ep,envmap_fragment:wp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ap,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:zp,envmap_vertex:Cp,fog_vertex:Ip,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Np,lightmap_pars_fragment:Up,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:kp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:Zp,lightprobes_pars_fragment:$p,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Qp,map_fragment:tm,map_pars_fragment:em,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:am,morphcolor_vertex:om,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:hm,normal_fragment_begin:um,normal_fragment_maps:dm,normal_pars_fragment:fm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:ym,iridescence_pars_fragment:vm,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:bm,project_vertex:Em,dithering_fragment:wm,dithering_pars_fragment:Tm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Im,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Dm,skinning_pars_vertex:Nm,skinning_vertex:Um,skinnormal_vertex:Fm,specularmap_fragment:Om,specularmap_pars_fragment:Bm,tonemapping_fragment:zm,tonemapping_pars_fragment:km,transmission_fragment:Hm,transmission_pars_fragment:Gm,uv_pars_fragment:Vm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:Ym,background_frag:Zm,backgroundCube_vert:$m,backgroundCube_frag:Jm,cube_vert:Km,cube_frag:jm,depth_vert:Qm,depth_frag:tg,distance_vert:eg,distance_frag:ng,equirect_vert:ig,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:ag,meshbasic_vert:og,meshbasic_frag:lg,meshlambert_vert:cg,meshlambert_frag:hg,meshmatcap_vert:ug,meshmatcap_frag:dg,meshnormal_vert:fg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:_g,meshphysical_frag:xg,meshtoon_vert:yg,meshtoon_frag:vg,points_vert:Mg,points_frag:Sg,shadow_vert:bg,shadow_frag:Eg,sprite_vert:wg,sprite_frag:Tg},na=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ki});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=cn),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ul=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new ie(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dl(i,t,e){return new na(i,{minFilter:Qi,generateMipmaps:t,type:zn,colorSpace:gr,depthBuffer:e})}function $s(i,t,e){return new Zn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Ye,blending:Ki,depthTest:!1,depthWrite:!1})}function Hu(i){return $s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(i){return $s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ag=256,Vu=256,Rg=512,qc=class{constructor(t){this._cubeMapGenerator=new ul(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qr(6/r),16),Ag),o=Math.min(2*a,Vu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dl(a,!1,!1),n.texture.minFilter=cn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ui||t.mapping===Ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qr(s),Vu),Rg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cg(){return $s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ei={basic:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:sn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:sn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new qt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:sn([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:sn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:sn([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:sn([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:sn([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:sn([wt.lights,wt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ei.physical={uniforms:sn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var cl={r:0,b:0,g:0},Ig=new he,cd=new Zt;cd.set(-1,0,0,0,1,0,0,0,1);function Pg(i,t,e,n,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function M(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ui||_===Ii||_===Wr||_===Xr)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(R):b=t.get(b)}return b}function m(R){let b=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let S=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new qc(i)),_.renderTarget=p.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(R){let b=!1,_=M(R);_===null?A(a,o):_&&_.isColor&&(A(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,b){let _=M(b);_&&_.isCubeTexture?(c===void 0&&(c=new ie(new wn(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:es(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=oe.getTransfer(_.colorSpace)!==_e,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ie(new On(2,2),new Zn({name:"BackgroundMaterial",uniforms:es(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,b){R.getRGB(cl,Uc(i)),e.buffers.color.setClear(cl.r,cl.g,cl.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:g,addToRenderList:x,dispose:w}}function Lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,P,C,O,H){let $=!1,X=d(N,O,C,P);r!==X&&(r=X,c(r.object)),$=f(N,O,C,H),$&&p(N,O,C,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,w(N,P,C,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,P,C,O){let H=O.wireframe===!0,$=n[P.id];$===void 0&&($={},n[P.id]=$);let X=N.isInstancedMesh===!0?N.id:0,st=$[X];st===void 0&&(st={},$[X]=st);let J=st[C.id];J===void 0&&(J={},st[C.id]=J);let rt=J[H];return rt===void 0&&(rt=u(l()),J[H]=rt),rt}function u(N){let P=[],C=[],O=[];for(let H=0;H<e;H++)P[H]=0,C[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:O,object:N,attributes:{},index:null}}function f(N,P,C,O){let H=r.attributes,$=P.attributes,X=0,st=C.getAttributes();for(let J in st)if(st[J].location>=0){let Tt=H[J],Et=$[J];if(Et===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Et=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Et=N.instanceColor)),Tt===void 0||Tt.attribute!==Et||Et&&Tt.data!==Et.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function p(N,P,C,O){let H={},$=P.attributes,X=0,st=C.getAttributes();for(let J in st)if(st[J].location>=0){let Tt=$[J];Tt===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Tt=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Tt=N.instanceColor));let Et={};Et.attribute=Tt,Tt&&Tt.data&&(Et.data=Tt.data),H[J]=Et,X++}r.attributes=H,r.attributesNum=X,r.index=O}function M(){let N=r.newAttributes;for(let P=0,C=N.length;P<C;P++)N[P]=0}function m(N){g(N,0)}function g(N,P){let C=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;C[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),H[N]!==P&&(i.vertexAttribDivisor(N,P),H[N]=P)}function x(){let N=r.newAttributes,P=r.enabledAttributes;for(let C=0,O=P.length;C<O;C++)P[C]!==N[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function A(N,P,C,O,H,$,X){X===!0?i.vertexAttribIPointer(N,P,C,H,$):i.vertexAttribPointer(N,P,C,O,H,$)}function w(N,P,C,O){M();let H=O.attributes,$=C.getAttributes(),X=P.defaultAttributeValues;for(let st in $){let J=$[st];if(J.location>=0){let rt=H[st];if(rt===void 0&&(st==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),st==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor)),rt!==void 0){let Tt=rt.normalized,Et=rt.itemSize,$t=t.get(rt);if($t===void 0)continue;let K=$t.buffer,Mt=$t.type,It=$t.bytesPerElement,Ot=Mt===i.INT||Mt===i.UNSIGNED_INT||rt.gpuType===wo;if(rt.isInterleavedBufferAttribute){let bt=rt.data,Jt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ae=rt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let kt=0;kt<J.locationSize;kt++)g(J.location+kt,bt.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let kt=0;kt<J.locationSize;kt++)m(J.location+kt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let kt=0;kt<J.locationSize;kt++)A(J.location+kt,Et/J.locationSize,Mt,Tt,Jt*It,(Ae+Et/J.locationSize*kt)*It,Ot)}else{if(rt.isInstancedBufferAttribute){for(let bt=0;bt<J.locationSize;bt++)g(J.location+bt,rt.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let bt=0;bt<J.locationSize;bt++)m(J.location+bt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let bt=0;bt<J.locationSize;bt++)A(J.location+bt,Et/J.locationSize,Mt,Tt,Et*It,Et/J.locationSize*bt*It,Ot)}}else if(X!==void 0){let Tt=X[st];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(J.location,Tt);break;case 3:i.vertexAttrib3fv(J.location,Tt);break;case 4:i.vertexAttrib4fv(J.location,Tt);break;default:i.vertexAttrib1fv(J.location,Tt)}}}}x()}function R(){I();for(let N in n){let P=n[N];for(let C in P){let O=P[C];for(let H in O){let $=O[H];for(let X in $)h($[X].object),delete $[X];delete O[H]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let P=n[N.id];for(let C in P){let O=P[C];for(let H in O){let $=O[H];for(let X in $)h($[X].object),delete $[X];delete O[H]}}delete n[N.id]}function _(N){for(let P in n){let C=n[P];for(let O in C){let H=C[O];if(H[N.id]===void 0)continue;let $=H[N.id];for(let X in $)h($[X].object),delete $[X];delete H[N.id]}}}function S(N){for(let P in n){let C=n[P],O=N.isInstancedMesh===!0?N.id:0,H=C[O];if(H!==void 0){for(let $ in H){let X=H[$];for(let st in X)h(X[st].object),delete X[st];delete H[$]}delete C[O],Object.keys(C).length===0&&delete n[P]}}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:x}}function Dg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==fn&&_!==hn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:b}}function Ug(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,A=x*4,w=g.clippingState||null;l.value=w,w=h(p,u,A,f);for(let R=0;R!==A;++R)w[R]=e[R];g.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let M=d!==null?d.length:0,m=null;if(M!==0){if(m=l.value,p!==!0||m===null){let g=f+M*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,w=f;A!==M;++A,w+=4)a.copy(d[A]).applyMatrix4(x,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Wu=256,Fg=3,Og=20,hd=256,ud=16,Bg=3,zg=new U,kg=new qt,Zs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ul(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=zg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(kg));let m=new Vs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wu,Qr(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Ii?this._setSize(t.image.length===0?Wu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dl(t,!1,!1),n=Math.log2(t)-Fg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=Gg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ud);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Hg(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function Gg(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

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
	`)}function Vg(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Og}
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
	`)}function Wg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Wr||f===Xr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let M=new na(p.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Wr||f===Xr,M=f===ui||f===Ii;if(p||M){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Zs(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new Zs(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Wr?u.mapping=ui:f===Xr&&(u.mapping=Ii),u}function l(u){let f=0,p=6;for(let M=0;M<p;M++)u[M]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Xg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function qg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(p){let M=p.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function d(p){let M=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=M!==null?M.count:m.count-1,A=m.count>=65535?Us:Ns,w=new A(Math.ceil(x/3)*6,1),R=w.array;if(M!==null){let _=M.array;g=M.version;for(let S=0,I=0;S<x;S+=3){let E=_[S+0],N=_[S+1],P=_[S+2];R[I++]=E,R[I++]=N,R[I++]=N,R[I++]=P,R[I++]=P,R[I++]=E}}else{g=m.version;for(let _=0,S=0;_<x;_+=3){let I=_+0,E=_+1,N=_+2;R[S++]=I,R[S++]=E,R[S++]=E,R[S++]=N,R[S++]=N,R[S++]=I}}w.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,w)}function u(p){let M=r.get(p);if(M){let m=p.index;m!==null&&M.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Yg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $g(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),M===!0&&(A=3);let w=o.attributes.position.count*A,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*R*4*d),_=new yr(b,w,R,d);_.type=hn,_.needsUpdate=!0;let S=A*4;for(let E=0;E<d;E++){let N=m[E],P=g[E],C=x[E],O=w*R*4*E;for(let H=0;H<N.count;H++){let $=H*S;f===!0&&(s.fromBufferAttribute(N,H),b[O+$+0]=s.x,b[O+$+1]=s.y,b[O+$+2]=s.z,b[O+$+3]=0),p===!0&&(s.fromBufferAttribute(P,H),b[O+$+4]=s.x,b[O+$+5]=s.y,b[O+$+6]=s.z,b[O+$+7]=0),M===!0&&(s.fromBufferAttribute(C,H),b[O+$+8]=s.x,b[O+$+9]=s.y,b[O+$+10]=s.z,b[O+$+11]=C.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new mt(w,R)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Jg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Kg={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[Vr]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function jg(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let d=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,d),f=new Br(-1,1,1,-1,0,1),p=null,M=null,m=!1,g,x=null,A=[],w=!1,R=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<A.length;S++){let I=A[S];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){A=b,w=A.length>0&&A[0].isRenderPass===!0;let _=a.width,S=a.height;A.length>0&&o===null&&(o=new xn(_,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(_,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new hi(_,S),r===!0&&(c.format=Qn,c.type=ts)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<A.length;E++){let N=A[E];N.setSize&&N.setSize(_,S),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===jn&&A.length===0)return!1;if(x=_,_!==null){let S=_.width,I=_.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return w===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=jn,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),S=(_-R)/1e3;R=_;let I=a,E=o;for(let N=0;N<A.length;N++){let P=A[N];P.enabled!==!1&&(P.render(b,E,I,S),P.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(p!==b.outputColorSpace||M!==b.toneMapping){p=b.outputColorSpace,M=b.toneMapping,d.defines={},oe.getTransfer(p)===_e&&(d.defines.SRGB_TRANSFER="");let N=Kg[M];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(x),b.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var dd=new tn,fd=new hi(1,1),pd=new wr(1),md=new yr,gd=new Qa,_d=new Er,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),$u=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function i0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),Be(e,n)}}function s0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),Be(e,n)}}function r0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),Be(e,n)}}function a0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function h0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function ml(i){return i.version===0&&(i.compareFunction=Rc,i.needsUpdate=!0),i}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ml(fd):r=dd,e.setTexture2D(t||r,s)}function m0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function g0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ml(pd):r=_d,e.setTextureCube(t||r,s)}function _0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function x0(i){switch(i){case 5126:return Qg;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function y0(i,t){i.uniform1fv(this.addr,t)}function v0(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function M0(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function S0(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function b0(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E0(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w0(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function T0(i,t){i.uniform1iv(this.addr,t)}function A0(i,t){i.uniform2iv(this.addr,t)}function R0(i,t){i.uniform3iv(this.addr,t)}function C0(i,t){i.uniform4iv(this.addr,t)}function I0(i,t){i.uniform1uiv(this.addr,t)}function P0(i,t){i.uniform2uiv(this.addr,t)}function L0(i,t){i.uniform3uiv(this.addr,t)}function D0(i,t){i.uniform4uiv(this.addr,t)}function N0(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ml(fd):a=dd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function U0(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gd,r[a])}function F0(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ml(pd):a=_d;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function O0(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||md,r[a])}function B0(i){switch(i){case 5126:return y0;case 35664:return v0;case 35665:return M0;case 35666:return S0;case 35674:return b0;case 35675:return E0;case 35676:return w0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return I0;case 36294:return P0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}var Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x0(e.type)}},Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B0(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,t){i.seq.push(t),i.map[t.id]=t}function z0(i,t,e){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),a=Wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ju(e,c===void 0?new Yc(o,i,t):new Zc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new $c(o),Ju(e,d)),e=d}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);z0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ku(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k0=37297,H0=0;function G0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ju=new Zt;function V0(i){oe._getMatrix(ju,oe.workingColorSpace,i);let t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+G0(i.getShaderSource(t),o)}else return r}function W0(i,t){let e=V0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X0={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[Vr]:"ACESFilmic",[gc]:"AgX",[_c]:"Neutral",[mc]:"Custom"};function q0(i,t){let e=X0[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hl=new U;function Y0(){oe.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),t=hl.y.toFixed(4),e=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function $0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ea(i){return i!==""}function td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(K0,j0)}function j0(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jc(e)}var Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(Q0,t_)}function t_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var e_={[Ji]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function n_(i){return e_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i_={[Ii]:"ENVMAP_MODE_REFRACTION"};function s_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r_={[bo]:"ENVMAP_BLENDING_MULTIPLY",[Mu]:"ENVMAP_BLENDING_MIX",[Su]:"ENVMAP_BLENDING_ADD"};function a_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r_[i.combine]||"ENVMAP_BLENDING_NONE"}function o_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=n_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s_(e),d=a_(e),u=Z0(e),f=$0(r),p=s.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ea).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ea).join(`
`),m.length>0&&(m+=`
`)):(M=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),m=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?se.tonemapping_pars_fragment:"",e.toneMapping!==jn?q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,W0("linearToOutputTexel",e.outputColorSpace),Y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),a=Jc(a),a=td(a,e),a=ed(a,e),o=Jc(o),o=td(o,e),o=ed(o,e),a=nd(a),o=nd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+M+a,A=g+m+o,w=Ku(s,s.VERTEX_SHADER,x),R=Ku(s,s.FRAGMENT_SHADER,A);s.attachShader(p,w),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(R)||"",O=N.trim(),H=P.trim(),$=C.trim(),X=!0,st=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,R);else{let J=Qu(s,w,"vertex"),rt=Qu(s,R,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+J+`
`+rt)}else O!==""?Vt("WebGLProgram: Program Info Log:",O):(H===""||$==="")&&(st=!1);st&&(E.diagnostics={runnable:X,programLog:O,vertexShader:{log:H,prefix:M},fragmentShader:{log:$,prefix:m}})}s.deleteShader(w),s.deleteShader(R),_=new Ys(s,p),S=J0(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,k0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var l_=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jc(t),e.set(t,n)),n}},jc=class{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}};function c_(i){return i===Pi||i===Jr||i===Kr}function h_(i,t,e,n,s,r){let a=new Ps,o=new Kc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,I,E,N,P){let C=E.fog,O=N.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||H,$),st=u[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let rt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Tt=rt!==void 0?rt.length:0,Et=0;O.morphAttributes.position!==void 0&&(Et=1),O.morphAttributes.normal!==void 0&&(Et=2),O.morphAttributes.color!==void 0&&(Et=3);let $t,K,Mt,It;if(st){let yt=ei[st];$t=yt.vertexShader,K=yt.fragmentShader}else{$t=_.vertexShader,K=_.fragmentShader;let yt=o.getVertexShaderStage(_),Yt=o.getFragmentShaderStage(_);o.update(_,yt,Yt),Mt=yt.id,It=Yt.id}let Ot=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Jt=N.isInstancedMesh===!0,Ae=N.isBatchedMesh===!0,kt=!!_.map,ue=!!_.matcap,xe=!!X,te=xe&&X.isPMREMTexture===!0,Ie=!!_.aoMap,Me=!!_.lightMap,We=!!_.bumpMap&&_.wireframe===!1,ae=!!_.normalMap,un=!!_.displacementMap,we=!!_.emissiveMap,Xe=!!_.metalnessMap,Rt=!!_.roughnessMap,ke=_.anisotropy>0,B=_.clearcoat>0,Ue=_.diffuseRoughness>0,me=_.dispersion>0,de=_.retroreflectivity>0,pt=_.iridescence>0,Pe=_.sheen>0,Ut=_.transmission>0,zt=ke&&!!_.anisotropyMap,T=B&&!!_.clearcoatMap,v=B&&!!_.clearcoatNormalMap,k=B&&!!_.clearcoatRoughnessMap,ot=Ue&&!!_.diffuseRoughnessMap,nt=pt&&!!_.iridescenceMap,at=pt&&!!_.iridescenceThicknessMap,gt=Pe&&!!_.sheenColorMap,Q=Pe&&!!_.sheenRoughnessMap,tt=!!_.specularMap,ft=!!_.specularColorMap,Pt=!!_.specularIntensityMap,L=Ut&&!!_.transmissionMap,j=Ut&&!!_.thicknessMap,lt=!!_.gradientMap,dt=!!_.alphaMap,_t=_.alphaTest>0,vt=!!_.alphaHash,Bt=!!_.extensions,ct=jn;_.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Kt=te?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Nt={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:$t,fragmentShader:K,defines:_.defines,customVertexShaderID:Mt,customFragmentShaderID:It,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:Ae,batchingColor:Ae&&N._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&N.instanceColor!==null,instancingMorph:Jt&&N.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:ue,envMap:xe,envMapMode:xe&&X.mapping,envMapPMREM:te,envMapMaxLod:te?Kt.length-1:null,envMapSize:te?Kt[0].width:null,aoMap:Ie,lightMap:Me,bumpMap:We,normalMap:ae,displacementMap:un,emissiveMap:we,normalMapObjectSpace:ae&&_.normalMapType===wu,normalMapTangentSpace:ae&&_.normalMapType===jr,packedNormalMap:ae&&_.normalMapType===jr&&c_(_.normalMap.format),metalnessMap:Xe,roughnessMap:Rt,anisotropy:ke,anisotropyMap:zt,clearcoat:B,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:Ue,diffuseRoughnessMap:ot,dispersion:me,retroreflection:de,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:at,sheen:Pe,sheenColorMap:gt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:ft,specularIntensityMap:Pt,transmission:Ut,transmissionMap:L,thicknessMap:j,gradientMap:lt,opaque:_.transparent===!1&&_.blending===Xs&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:vt,combine:_.combine,mapUv:kt&&f(_.map.channel),aoMapUv:Ie&&f(_.aoMap.channel),lightMapUv:Me&&f(_.lightMap.channel),bumpMapUv:We&&f(_.bumpMap.channel),normalMapUv:ae&&f(_.normalMap.channel),displacementMapUv:un&&f(_.displacementMap.channel),emissiveMapUv:we&&f(_.emissiveMap.channel),metalnessMapUv:Xe&&f(_.metalnessMap.channel),roughnessMapUv:Rt&&f(_.roughnessMap.channel),anisotropyMapUv:zt&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:tt&&f(_.specularMap.channel),specularColorMapUv:ft&&f(_.specularColorMap.channel),specularIntensityMapUv:Pt&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:j&&f(_.thicknessMap.channel),alphaMapUv:dt&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ae||ke),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(kt||dt),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Et,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:we&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kn,flipSided:_.side===Ye,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function M(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let S=u[_.type],I;if(S){let E=ei[S];I=Bu.clone(E.uniforms)}else I=_.uniforms;return I}function A(_,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new o_(i,S,_,s),c.push(I),h.set(S,I)),I}function w(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:b}}function u_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,M,m,g){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:g},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=M,x.renderOrder=u.renderOrder,x.z=m,x.group=g),t++,x}function l(u,f,p,M,m,g,x){x.reversedDepth===!0&&(m=-m);let A=o(u,f,p,M,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(u,f,p,M,m,g){let x=o(u,f,p,M,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||d_),n.length>1&&n.sort(f||sd),s.length>1&&s.sort(f||sd)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function f_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rd,i.set(n,[a])):s>=r.length?(a=new rd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new qt};break;case"SpotLight":e={position:new U,direction:new U,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g_=0;function __(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x_(i){let t=new p_,e=m_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new he,a=new he;function o(c){let h=0,d=0,u=0,f=0,p=0,M=0,m=0,g=0,x=0,A=0,w=0,R=0,b=0,_=0,S=0,I=0;c.sort(__);for(let N=0,P=c.length;N<P;N++){let C=c[N],O=C.color,H=C.intensity,$=C.distance,X=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Pi?X=C.shadow.map.texture:X=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*H,d+=O.g*H,u+=O.b*H;else if(C.isSunLight){let st=t.get(C);if(st.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,rt=e.get(C);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=X;let Tt=J.getViewportCount();for(let Et=0;Et<Tt;Et++)n.sunShadowMatrix[M+Et]=J.getMatrix(Et),n.sunShadowCascade[M+Et]=J._cascadeData[Et];M+=Tt,p++}n.sun[f]=st,f++}else if(C.isDirectionalLight){let st=t.get(C);if(st.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,rt=e.get(C);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=C.shadow.matrix,R++}n.directional[m]=st,m++}else if(C.isSpotLight){let st=t.get(C);st.position.setFromMatrixPosition(C.matrixWorld),st.color.copy(O).multiplyScalar(H),st.distance=$,st.coneCos=Math.cos(C.angle),st.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),st.decay=C.decay,n.spot[x]=st;let J=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,J.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[x]=J.matrix,C.castShadow){let rt=e.get(C);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,n.spotShadow[x]=rt,n.spotShadowMap[x]=X,_++}x++}else if(C.isRectAreaLight){let st=t.get(C);st.color.copy(O).multiplyScalar(H),st.halfWidth.set(C.width*.5,0,0),st.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=st,A++}else if(C.isPointLight){let st=t.get(C);if(st.color.copy(C.color).multiplyScalar(C.intensity),st.distance=C.distance,st.decay=C.decay,C.castShadow){let J=C.shadow,rt=e.get(C);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,rt.shadowCameraNear=J.camera.near,rt.shadowCameraFar=J.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=st,g++}else if(C.isHemisphereLight){let st=t.get(C);st.skyColor.copy(C.color).multiplyScalar(H),st.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[w]=st,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==A||E.hemiLength!==w||E.numSunShadows!==p||E.numDirectionalShadows!==R||E.numPointShadows!==b||E.numSpotShadows!==_||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=A,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=x,E.rectAreaLength=A,E.hemiLength=w,E.numSunShadows=p,E.numDirectionalShadows=R,E.numPointShadows=b,E.numSpotShadows=_,E.numSpotMaps=S,n.version=g_++)}function l(c,h){let d=0,u=0,f=0,p=0,M=0,m=0,g=h.matrixWorldInverse;for(let x=0,A=c.length;x<A;x++){let w=c[x];if(w.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(w.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function ad(i){let t=new x_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function y_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ad(i),t.set(s,[o])):r>=a.length?(o=new ad(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`,S_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],b_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],od=new he,ta=new U,Xc=new U;function E_(i,t,e){let n=new Si,s=new mt,r=new mt,a=new ve,o=new lo,l=new co,c={},h=e.maxTextureSize,d={[Ci]:Ye,[Ye]:Ci,[Kn]:Kn},u=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:v_,fragmentShader:M_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new nn;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let g=this.type;this.render=function(b,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===nu&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ki),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=g!==this.type;C&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=b.length;O<H;O++){let $=b[O],X=$.shadow;if(X===void 0){Vt("WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let st=X.getFrameExtents();s.multiply(st),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||C===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ws){if($.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xn(s.x,s.y,{format:Pi,type:zn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),X.map.texture.name=$.name+".shadowMap",X.map.depthTexture=new hi(s.x,s.y,hn),X.map.depthTexture.name=$.name+".shadowMapDepth",X.map.depthTexture.format=Xn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Re,X.map.depthTexture.magFilter=Re}else $.isPointLight?(X.map=new na(s.x),X.map.depthTexture=new wr(s.x,Bn)):(X.map=new xn(s.x,s.y),X.map.depthTexture=new hi(s.x,s.y,Bn)),X.map.depthTexture.name=$.name+".shadowMap",X.map.depthTexture.format=Xn,this.type===Ji?(X.map.depthTexture.compareFunction=J?Ac:Tc,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Re,X.map.depthTexture.magFilter=Re);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let rt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();$.isPointLight!==!0&&X.updateMatrices($,S);let Tt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Et=0;Et<rt;Et++){let $t=X.getCamera(Et);if($.isPointLight){let K=X.camera,Mt=X.matrix,It=$.distance||K.far;It!==K.far&&(K.far=It,K.updateProjectionMatrix()),ta.setFromMatrixPosition($.matrixWorld),K.position.copy(ta),Xc.copy(K.position),Xc.add(S_[Et]),K.up.copy(b_[Et]),K.lookAt(Xc),K.updateMatrixWorld(),Mt.makeTranslation(-ta.x,-ta.y,-ta.z),od.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(od,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Et),i.clear();else{Et===0&&(i.setRenderTarget(X.map),i.clear());let K=X.getViewport(Et);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),P.viewport(a)}n=X.getFrustum(Et),w(_,S,$t,$,Tt,this.type)}X.isPointLightShadow!==!0&&this.type===Ws&&x(X,S),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,E,N)};function x(b,_){let S=t.update(M);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new xn(s.x,s.y,{format:Pi,type:zn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,M,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,f,M,null)}function A(b,_,S,I){let E=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)E=N;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=E.uuid,C=_.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let H=O[C];H===void 0&&(H=E.clone(),O[C]=H,_.addEventListener("dispose",R)),E=H}if(E.visible=_.visible,E.wireframe=_.wireframe,I===Ws?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=S}return E}function w(b,_,S,I,E,N){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Ws)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let O=t.update(b),H=b.material;if(Array.isArray(H)){let $=O.groups;for(let X=0,st=$.length;X<st;X++){let J=$[X],rt=H[J.materialIndex];if(rt&&rt.visible){let Tt=A(b,rt,I,N);b.onBeforeShadow(i,b,_,S,O,Tt,J),i.renderBufferDirect(S,null,O,Tt,b,J),b.onAfterShadow(i,b,_,S,O,Tt,J)}}}else if(H.visible){let $=A(b,H,I,N);b.onBeforeShadow(i,b,_,S,O,$,null),i.renderBufferDirect(S,null,O,$,b,null),b.onAfterShadow(i,b,_,S,O,$,null)}}let C=b.children;for(let O=0,H=C.length;O<H;O++)w(C[O],_,S,I,E,N)}function R(b){b.target.removeEventListener("dispose",R);for(let S in c){let I=c[S],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function w_(i,t){function e(){let L=!1,j=new ve,lt=null,dt=new ve(0,0,0,0);return{setMask:function(_t){lt!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),lt=_t)},setLocked:function(_t){L=_t},setClear:function(_t,vt,Bt,ct,Kt){Kt===!0&&(_t*=ct,vt*=ct,Bt*=ct),j.set(_t,vt,Bt,ct),dt.equals(j)===!1&&(i.clearColor(_t,vt,Bt,ct),dt.copy(j))},reset:function(){L=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,lt=null,dt=null,_t=null;return{setReversed:function(vt){if(j!==vt){let Bt=t.get("EXT_clip_control");vt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),j=vt;let ct=_t;_t=null,this.setClear(ct)}},getReversed:function(){return j},setTest:function(vt){vt?bt(i.DEPTH_TEST):Jt(i.DEPTH_TEST)},setMask:function(vt){lt!==vt&&!L&&(i.depthMask(vt),lt=vt)},setFunc:function(vt){if(j&&(vt=Uu[vt]),dt!==vt){switch(vt){case Ga:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=vt}},setLocked:function(vt){L=vt},setClear:function(vt){_t!==vt&&(_t=vt,j&&(vt=1-vt),i.clearDepth(vt))},reset:function(){L=!1,lt=null,dt=null,_t=null,j=!1}}}function s(){let L=!1,j=null,lt=null,dt=null,_t=null,vt=null,Bt=null,ct=null,Kt=null;return{setTest:function(Nt){L||(Nt?bt(i.STENCIL_TEST):Jt(i.STENCIL_TEST))},setMask:function(Nt){j!==Nt&&!L&&(i.stencilMask(Nt),j=Nt)},setFunc:function(Nt,yt,Yt){(lt!==Nt||dt!==yt||_t!==Yt)&&(i.stencilFunc(Nt,yt,Yt),lt=Nt,dt=yt,_t=Yt)},setOp:function(Nt,yt,Yt){(vt!==Nt||Bt!==yt||ct!==Yt)&&(i.stencilOp(Nt,yt,Yt),vt=Nt,Bt=yt,ct=Yt)},setLocked:function(Nt){L=Nt},setClear:function(Nt){Kt!==Nt&&(i.clearStencil(Nt),Kt=Nt)},reset:function(){L=!1,j=null,lt=null,dt=null,_t=null,vt=null,Bt=null,ct=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],M=null,m=!1,g=null,x=null,A=null,w=null,R=null,b=null,_=null,S=new qt(0,0,0),I=0,E=!1,N=null,P=null,C=null,O=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,st=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=st>=2);let rt=null,Tt={},Et=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),K=new ve().fromArray(Et),Mt=new ve().fromArray($t);function It(L,j,lt,dt){let _t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(L,vt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<lt;Bt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(j+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return vt}let Ot={};Ot[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Es),ae(!1),un(oc),bt(i.CULL_FACE),Me(Ki);function bt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Jt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ae(L,j){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[L]===j?!1:(i.bindFramebuffer(L,j),u[L]=j,!0)}function kt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function ue(L,j){let lt=p,dt=!1;if(L){lt=f.get(j),lt===void 0&&(lt=[],f.set(j,lt));let _t=L.textures;if(lt.length!==_t.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Bt=_t.length;vt<Bt;vt++)lt[vt]=i.COLOR_ATTACHMENT0+vt;lt.length=_t.length,dt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(lt)}function xe(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let te={[ji]:i.FUNC_ADD,[su]:i.FUNC_SUBTRACT,[ru]:i.FUNC_REVERSE_SUBTRACT};te[au]=i.MIN,te[ou]=i.MAX;let Ie={[lu]:i.ZERO,[cu]:i.ONE,[hu]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[gu]:i.SRC_ALPHA_SATURATE,[pu]:i.DST_COLOR,[du]:i.DST_ALPHA,[uu]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[mu]:i.ONE_MINUS_DST_COLOR,[fu]:i.ONE_MINUS_DST_ALPHA,[_u]:i.CONSTANT_COLOR,[xu]:i.ONE_MINUS_CONSTANT_COLOR,[yu]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(L,j,lt,dt,_t,vt,Bt,ct,Kt,Nt){if(L===Ki){m===!0&&(Jt(i.BLEND),m=!1);return}if(m===!1&&(bt(i.BLEND),m=!0),L!==iu){if(L!==g||Nt!==E){if((x!==ji||R!==ji)&&(i.blendEquation(i.FUNC_ADD),x=ji,R=ji),Nt)switch(L){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",L);break}else switch(L){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",L);break}A=null,w=null,b=null,_=null,S.set(0,0,0),I=0,g=L,E=Nt}return}_t=_t||j,vt=vt||lt,Bt=Bt||dt,(j!==x||_t!==R)&&(i.blendEquationSeparate(te[j],te[_t]),x=j,R=_t),(lt!==A||dt!==w||vt!==b||Bt!==_)&&(i.blendFuncSeparate(Ie[lt],Ie[dt],Ie[vt],Ie[Bt]),A=lt,w=dt,b=vt,_=Bt),(ct.equals(S)===!1||Kt!==I)&&(i.blendColor(ct.r,ct.g,ct.b,Kt),S.copy(ct),I=Kt),g=L,E=!1}function We(L,j){L.side===Kn?Jt(i.CULL_FACE):bt(i.CULL_FACE);let lt=L.side===Ye;j&&(lt=!lt),ae(lt),L.blending===Xs&&L.transparent===!1?Me(Ki):Me(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let dt=L.stencilWrite;o.setTest(dt),dt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Xe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function un(L){L!==tu?(bt(i.CULL_FACE),L!==P&&(L===oc?i.cullFace(i.BACK):L===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Jt(i.CULL_FACE),P=L}function we(L){L!==C&&(X&&i.lineWidth(L),C=L)}function Xe(L,j,lt){L?(bt(i.POLYGON_OFFSET_FILL),(O!==j||H!==lt)&&(O=j,H=lt,a.getReversed()&&(j=-j,lt=-lt),i.polygonOffset(j,lt))):Jt(i.POLYGON_OFFSET_FILL)}function Rt(L){L?bt(i.SCISSOR_TEST):Jt(i.SCISSOR_TEST)}function ke(L){L===void 0&&(L=i.TEXTURE0+$-1),rt!==L&&(i.activeTexture(L),rt=L)}function B(L,j,lt){lt===void 0&&(rt===null?lt=i.TEXTURE0+$-1:lt=rt);let dt=Tt[lt];dt===void 0&&(dt={type:void 0,texture:void 0},Tt[lt]=dt),(dt.type!==L||dt.texture!==j)&&(rt!==lt&&(i.activeTexture(lt),rt=lt),i.bindTexture(L,j||Ot[L]),dt.type=L,dt.texture=j)}function Ue(){let L=Tt[rt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function pt(){try{i.texSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function T(){try{i.texStorage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function ot(){try{i.texImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function nt(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function at(L,j){d[L]!==j&&(i.pixelStorei(L,j),d[L]=j)}function gt(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function Q(L){Mt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Mt.copy(L))}function tt(L,j){let lt=c.get(j);lt===void 0&&(lt=new WeakMap,c.set(j,lt));let dt=lt.get(L);dt===void 0&&(dt=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,dt,dt),lt.set(L,dt))}function ft(L,j,lt){let _t=c.get(j).get(L);l[_t]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,lt),l[_t]=lt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},rt=null,Tt={},u={},l={},f=new WeakMap,p=[],M=null,m=!1,g=null,x=null,A=null,w=null,R=null,b=null,_=null,S=new qt(0,0,0),I=0,E=!1,N=null,P=null,C=null,O=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Jt,bindFramebuffer:Ae,getBoundFramebuffer:kt,drawBuffers:ue,useProgram:xe,setBlending:Me,setMaterial:We,setFlipSided:ae,setCullFace:un,setLineWidth:we,setPolygonOffset:Xe,setScissorTest:Rt,activeTexture:ke,bindTexture:B,unbindTexture:Ue,compressedTexImage2D:me,compressedTexImage3D:de,texImage2D:k,texImage3D:ot,pixelStorei:at,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:ft,texStorage2D:T,texStorage3D:v,texSubImage2D:pt,texSubImage3D:Pe,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:gt,viewport:Q,reset:Pt}}function T_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,M=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return m?new OffscreenCanvas(T,v):As("canvas")}function x(T,v,k){let ot=1,nt=zt(T);if((nt.width>k||nt.height>k)&&(ot=k/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let at=Math.floor(ot*nt.width),gt=Math.floor(ot*nt.height);u===void 0&&(u=g(at,gt));let Q=v?g(at,gt):u;return Q.width=at,Q.height=gt,Q.getContext("2d").drawImage(T,0,0,at,gt),Vt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+at+"x"+gt+")."),Q}else return"data"in T&&Vt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function A(T){return T.type===hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,v,k,ot,nt,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8),k===i.UNSIGNED_SHORT&&gt&&(Q=gt.R16_EXT),k===i.SHORT&&gt&&(Q=gt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),v===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8),k===i.UNSIGNED_SHORT&&gt&&(Q=gt.RG16_EXT),k===i.SHORT&&gt&&(Q=gt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&gt&&(Q=gt.RGB16_EXT),k===i.SHORT&&gt&&(Q=gt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let tt=at?_r:oe.getTransfer(nt);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=tt===_e?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&gt&&(Q=gt.RGBA16_EXT),k===i.SHORT&&gt&&(Q=gt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(T,v){let k;return T?v===null||v===Bn||v===ts?k=i.DEPTH24_STENCIL8:v===hn?k=i.DEPTH32F_STENCIL8:v===qs&&(k=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Bn||v===ts?k=i.DEPTH_COMPONENT24:v===hn?k=i.DEPTH_COMPONENT32F:v===qs&&(k=i.DEPTH_COMPONENT16),k}function S(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Re&&T.minFilter!==cn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function I(T){let v=new WeakRef(T);n.get(T).__ref=v,p.add(v),M.register(T,v,v)}function E(T){let v=n.get(T).__ref;v!==void 0&&(p.delete(v),M.unregister(v))}function N(T){C(T.target)}function P(T){O(T.target)}function C(T){T.removeEventListener("dispose",N),E(T),$(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function O(T){T.removeEventListener("dispose",P),E(T),st(T)}function H(){for(let T of p){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):C(v))}p.clear(),d.clear()}function $(T){let v=n.get(T);if(v.__webglInit===void 0)return;let k=T.source,ot=f.get(k);if(ot){let nt=ot[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&X(T),Object.keys(ot).length===0&&f.delete(k)}n.remove(T)}function X(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let k=T.source,ot=f.get(k);delete ot[v.__cacheKey],a.memory.textures--}function st(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T&&C(k),T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let at=0;at<v.__webglFramebuffer[nt].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[nt][at]);else i.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[nt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ot=T.textures;for(let nt=0,at=ot.length;nt<at;nt++){let gt=n.get(ot[nt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(T)}let J=0;function rt(){J=0}function Tt(){return J}function Et(T){J=T}function $t(){let T=J;return T>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,T}function K(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Mt(T,v){let k=n.get(T);if(T.isVideoTexture&&Pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let ot=T.image;if(ot===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(k,T,v);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function It(T,v){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Me(k,T,v);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function Ot(T,v){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Me(k,T,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function bt(T,v){let k=n.get(T);if(T.version>0&&k.__version!==T.version){We(k,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let Jt={[ws]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},Ae={[Re]:i.NEAREST,[Eo]:i.NEAREST_MIPMAP_NEAREST,[yc]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[bu]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},kt={[Au]:i.NEVER,[Rc]:i.ALWAYS,[Ru]:i.LESS,[Tc]:i.LEQUAL,[Cu]:i.EQUAL,[Ac]:i.GEQUAL,[Iu]:i.GREATER,[Pu]:i.NOTEQUAL};function ue(T,v){let k=v.magFilter,ot=v.minFilter;if(v.type===hn&&v.format!==Xn&&v.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((k!==Re||ot!==Re&&ot!==Eo)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Re,ot=ot!==Re&&ot!==cn&&v.mipmaps.length>0?Eo:Re),i.texParameteri(T,i.TEXTURE_WRAP_S,Jt[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Jt[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Jt[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ae[k]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ae[ot]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,kt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Re||v.minFilter!==yc&&v.minFilter!==Qi||v.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function xe(T,v){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",N),I(v));let ot=v.source,nt=f.get(ot);nt===void 0&&(nt={},f.set(ot,nt));let at=K(v);if(at!==T.__cacheKey){nt[at]===void 0&&(nt[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),nt[at].usedTimes++;let gt=nt[T.__cacheKey];gt!==void 0&&(nt[T.__cacheKey].usedTimes--,gt.usedTimes===0&&X(v)),T.__cacheKey=at,T.__webglTexture=nt[at].texture}return k}function te(T,v,k){return Math.floor(Math.floor(T/k)/v)}function Ie(T,v,k,ot){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,ot,v.data);else{at.sort((Pt,L)=>Pt.start-L.start);let gt=0;for(let Pt=1;Pt<at.length;Pt++){let L=at[gt],j=at[Pt],lt=L.start+L.count,dt=te(j.start,v.width,4),_t=te(L.start,v.width,4);j.start<=lt+1&&dt===_t&&te(j.start+j.count-1,v.width,4)===dt?L.count=Math.max(L.count,j.start+j.count-L.start):(++gt,at[gt]=j)}at.length=gt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Pt=0,L=at.length;Pt<L;Pt++){let j=at[Pt],lt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),_t=lt%v.width,vt=Math.floor(lt/v.width),Bt=dt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,_t,vt,Bt,ct,k,ot,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function Me(T,v,k){let ot=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=xe(T,v),at=v.source;e.bindTexture(ot,T.__webglTexture,i.TEXTURE0+k);let gt=n.get(at);if(at.version!==gt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ct=oe.getPrimaries(oe.workingColorSpace),Kt=v.colorSpace===di?null:oe.getPrimaries(v.colorSpace),Nt=v.colorSpace===di||ct===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let tt=x(v.image,!1,s.maxTextureSize);tt=Ut(v,tt);let ft=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),L=b(v.internalFormat,ft,Pt,v.normalized,v.colorSpace,v.isVideoTexture);ue(ot,v);let j,lt=v.mipmaps,dt=v.isVideoTexture!==!0,_t=gt.__version===void 0||nt===!0,vt=at.dataReady,Bt=S(v,tt);if(v.isDepthTexture)L=_(v.format===Qn,v.type),_t&&(dt?e.texStorage2D(i.TEXTURE_2D,1,L,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,L,tt.width,tt.height,0,ft,Pt,null));else if(v.isDataTexture)if(lt.length>0){dt&&_t&&e.texStorage2D(i.TEXTURE_2D,Bt,L,lt[0].width,lt[0].height);for(let ct=0,Kt=lt.length;ct<Kt;ct++)j=lt[ct],dt?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,ft,Pt,j.data):e.texImage2D(i.TEXTURE_2D,ct,L,j.width,j.height,0,ft,Pt,j.data);v.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(i.TEXTURE_2D,Bt,L,tt.width,tt.height),vt&&Ie(v,tt,ft,Pt)):e.texImage2D(i.TEXTURE_2D,0,L,tt.width,tt.height,0,ft,Pt,tt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,lt[0].width,lt[0].height,tt.depth);for(let ct=0,Kt=lt.length;ct<Kt;ct++)if(j=lt[ct],v.format!==kn)if(ft!==null)if(dt){if(vt)if(v.layerUpdates.size>0){let Nt=Bc(j.width,j.height,v.format,v.type);for(let yt of v.layerUpdates){let Yt=j.data.subarray(yt*Nt/j.data.BYTES_PER_ELEMENT,(yt+1)*Nt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,yt,j.width,j.height,1,ft,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,tt.depth,ft,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,L,j.width,j.height,tt.depth,0,j.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,tt.depth,ft,Pt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,L,j.width,j.height,tt.depth,0,ft,Pt,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(i.TEXTURE_2D,Bt,L,lt[0].width,lt[0].height);for(let ct=0,Kt=lt.length;ct<Kt;ct++)j=lt[ct],v.format!==kn?ft!==null?dt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,ft,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,L,j.width,j.height,0,j.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,ft,Pt,j.data):e.texImage2D(i.TEXTURE_2D,ct,L,j.width,j.height,0,ft,Pt,j.data)}else if(v.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,tt.width,tt.height,tt.depth),vt)if(v.layerUpdates.size>0){let ct=Bc(tt.width,tt.height,v.format,v.type);for(let Kt of v.layerUpdates){let Nt=tt.data.subarray(Kt*ct/tt.data.BYTES_PER_ELEMENT,(Kt+1)*ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,tt.width,tt.height,1,ft,Pt,Nt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Pt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,tt.width,tt.height,tt.depth,0,ft,Pt,tt.data);else if(v.isData3DTexture)dt?(_t&&e.texStorage3D(i.TEXTURE_3D,Bt,L,tt.width,tt.height,tt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Pt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,L,tt.width,tt.height,tt.depth,0,ft,Pt,tt.data);else if(v.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(i.TEXTURE_2D,Bt,L,tt.width,tt.height);else{let ct=tt.width,Kt=tt.height;for(let Nt=0;Nt<Bt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,L,ct,Kt,0,ft,Pt,null),ct>>=1,Kt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ct){ct.appendChild(tt),d.add(v),ct.onpaint=Yt=>{let jt=Yt.changedElements;for(let qe of d)jt.includes(qe.image)&&(qe.needsUpdate=!0)},ct.requestPaint();return}let Kt;try{Kt=ct.getElementImageDefaultSize(tt)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;ct.requestPaint();return}let Nt=Math.ceil(Kt.width),yt=Math.ceil(Kt.height);if(Nt===0||yt===0)return;(_t||T.__width!==Nt||T.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Nt,T.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Nt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&_t){let ct=zt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,L,ct.width,ct.height)}for(let ct=0,Kt=lt.length;ct<Kt;ct++)j=lt[ct],dt?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,ft,Pt,j):e.texImage2D(i.TEXTURE_2D,ct,L,ft,Pt,j);v.generateMipmaps=!1}else if(dt){if(_t){let ct=zt(tt);e.texStorage2D(i.TEXTURE_2D,Bt,L,ct.width,ct.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Pt,tt)}else e.texImage2D(i.TEXTURE_2D,0,L,ft,Pt,tt);A(v)&&v.mipmapsAutoUpdate===!0&&w(ot),gt.__version=at.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function We(T,v,k){if(v.image.length!==6)return;let ot=xe(T,v),nt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);let at=n.get(nt);if(nt.version!==at.__version||ot===!0){e.activeTexture(i.TEXTURE0+k);let gt=oe.getPrimaries(oe.workingColorSpace),Q=v.colorSpace===di?null:oe.getPrimaries(v.colorSpace),tt=v.colorSpace===di||gt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ft=v.isCompressedTexture||v.image[0].isCompressedTexture,Pt=v.image[0]&&v.image[0].isDataTexture,L=[];for(let yt=0;yt<6;yt++)!ft&&!Pt?L[yt]=x(v.image[yt],!0,s.maxCubemapSize):L[yt]=Pt?v.image[yt].image:v.image[yt],L[yt]=Ut(v,L[yt]);let j=L[0],lt=r.convert(v.format,v.colorSpace),dt=r.convert(v.type),_t=b(v.internalFormat,lt,dt,v.normalized,v.colorSpace),vt=v.isVideoTexture!==!0,Bt=at.__version===void 0||ot===!0,ct=nt.dataReady,Kt=S(v,j);ue(i.TEXTURE_CUBE_MAP,v);let Nt;if(v.isDepthTexture){if(_t=_(v.format===Qn,v.type),Bt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,j.width,j.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,j.width,j.height,0,lt,dt,null)}else if(ft){vt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,_t,j.width,j.height);for(let yt=0;yt<6;yt++){Nt=L[yt].mipmaps;for(let Yt=0;Yt<Nt.length;Yt++){let jt=Nt[Yt];v.format!==kn?lt!==null?vt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,0,0,jt.width,jt.height,lt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,_t,jt.width,jt.height,0,jt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,0,0,jt.width,jt.height,lt,dt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,_t,jt.width,jt.height,0,lt,dt,jt.data)}}}else{if(Nt=v.mipmaps,vt&&Bt){Nt.length>0&&Kt++;let yt=zt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,_t,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Pt){vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,L[yt].width,L[yt].height,lt,dt,L[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,L[yt].width,L[yt].height,0,lt,dt,L[yt].data);for(let Yt=0;Yt<Nt.length;Yt++){let qe=Nt[Yt].image[yt].image;vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,0,0,qe.width,qe.height,lt,dt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,_t,qe.width,qe.height,0,lt,dt,qe.data)}}else{vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,lt,dt,L[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,lt,dt,L[yt]);for(let Yt=0;Yt<Nt.length;Yt++){let jt=Nt[Yt];vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,0,0,lt,dt,jt.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,_t,lt,dt,jt.image[yt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),at.__version=nt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ae(T,v,k,ot,nt,at){let gt=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),tt=b(k.internalFormat,gt,Q,k.normalized,k.colorSpace),ft=n.get(v),Pt=n.get(k);if(Pt.__renderTarget=v,!ft.__hasExternalTextures){let L=Math.max(1,v.width>>at),j=Math.max(1,v.height>>at);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,at,tt,L,j,v.depth,0,gt,Q,null):e.texImage2D(nt,at,tt,L,j,0,gt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,Pt.__webglTexture,0,de(v)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,Pt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function un(T,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let ot=v.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,at=_(v.stencilBuffer,nt),gt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(v),at,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(v),at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,T)}else{let ot=v.textures;for(let nt=0;nt<ot.length;nt++){let at=ot[nt],gt=r.convert(at.format,at.colorSpace),Q=r.convert(at.type),tt=b(at.internalFormat,gt,Q,at.normalized,at.colorSpace);pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(v),tt,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(v),tt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,tt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(T,v,k){let ot=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(v.depthTexture);nt.__renderTarget=v;let at=ot?v.depthTexture.image[0]:v.depthTexture.image;(!nt.__webglTexture||at.width!==v.width||at.height!==v.height)&&(at.width=v.width,at.height=v.height,v.depthTexture.needsUpdate=!0),ot?bt(v.depthTexture,0):Mt(v.depthTexture,0);let gt=nt.__webglTexture,Q=de(v),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ft=v.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xn)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,tt,gt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ft,tt,gt,0);else if(v.depthTexture.format===Qn)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,tt,gt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ft,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(T){let v=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ot=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ot){let nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=ot}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let ot=0;ot<6;ot++)we(v.__webglFramebuffer[ot],T,ot);else T.texture.mipmaps.length>0?we(v.__webglFramebuffer[0],T,0):we(v.__webglFramebuffer,T,0);else if(k){v.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ot]),v.__webglDepthbuffer[ot]===void 0)v.__webglDepthbuffer[ot]=i.createRenderbuffer(),un(v.__webglDepthbuffer[ot],T,!1);else{let nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),un(v.__webglDepthbuffer,T,!1);else{let nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(T,v,k){let ot=n.get(T);v!==void 0&&ae(ot.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Xe(T)}function ke(T){let v=T.texture,k=n.get(T),ot=n.get(v);T.addEventListener("dispose",P),I(T);let nt=T.textures,at=T.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=v.version,a.memory.textures++),at){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let tt=0;tt<v.mipmaps.length;tt++)k.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else k.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)k.__webglFramebuffer[Q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(gt)for(let Q=0,tt=nt.length;Q<tt;Q++){let ft=n.get(nt[Q]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&pt(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let tt=nt[Q];k.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let ft=r.convert(tt.format,tt.colorSpace),Pt=r.convert(tt.type),L=b(tt.internalFormat,ft,Pt,tt.normalized,tt.colorSpace,T.isXRRenderTarget===!0),j=de(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),un(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),ue(i.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)ae(k.__webglFramebuffer[Q][tt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else ae(k.__webglFramebuffer[Q],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let Q=0,tt=nt.length;Q<tt;Q++){let ft=nt[Q],Pt=n.get(ft),L=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Pt.__webglTexture),ue(L,ft),ae(k.__webglFramebuffer,T,ft,i.COLOR_ATTACHMENT0+Q,L,0),A(ft)&&w(L)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),ue(Q,v),v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)ae(k.__webglFramebuffer[tt],T,v,i.COLOR_ATTACHMENT0,Q,tt);else ae(k.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Q,0);A(v)?w(Q):v.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Xe(T)}function B(T){let v=T.textures;for(let k=0,ot=v.length;k<ot;k++){let nt=v[k];if(A(nt)&&nt.mipmapsAutoUpdate===!0){let at=R(T),gt=n.get(nt).__webglTexture;e.bindTexture(at,gt),w(at),e.unbindTexture()}}}let Ue=[];function me(T){if(T.samples>0){if(pt(T)===!1){let v=T.textures,k=T.width,ot=T.height,nt=i.COLOR_BUFFER_BIT,at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(T),Q=v.length>1;if(Q)for(let ft=0;ft<v.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ft=0;ft<v.length;ft++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let Pt=n.get(v[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,k,ot,0,0,k,ot,nt,i.NEAREST),l===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+ft),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ue.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ft=0;ft<v.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let Pt=n.get(v[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function de(T){return Math.min(s.maxSamples,T.samples)}function pt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pe(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Ut(T,v){let k=T.colorSpace,ot=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==gr&&k!==di&&(oe.getTransfer(k)===_e?(ot!==kn||nt!==fn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",k)),v}function zt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=rt,this.getTextureUnits=Tt,this.setTextureUnits=Et,this.setTexture2D=Mt,this.setTexture2DArray=It,this.setTexture3D=Ot,this.setTextureCube=bt,this.rebindTextures=Rt,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=pt,this.dispose=H}function A_(i,t){function e(n,s=di){let r,a=oe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vc)return i.BYTE;if(n===Mc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===wc)return i.RGB;if(n===kn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===Pi)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===qr||n===Yr||n===Zr||n===$r)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Do||n===No||n===Uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Jr||n===Ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zo)return r.COMPRESSED_R11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===Ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===jo||n===Qo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Go)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===al||n===Kr||n===ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R_=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Zn({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Nn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,M=typeof XRWebGLBinding<"u",m=new Qc,g={},x=e.getContextAttributes(),A=null,w=null,R=[],b=[],_=new mt,S=null,I=null,E=new je;E.viewport=new ve;let N=new je;N.viewport=new ve;let P=[E,N],C=new Mo,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Mt=R[K];return Mt===void 0&&(Mt=new Ls,R[K]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(K){let Mt=R[K];return Mt===void 0&&(Mt=new Ls,R[K]=Mt),Mt.getGripSpace()},this.getHand=function(K){let Mt=R[K];return Mt===void 0&&(Mt=new Ls,R[K]=Mt),Mt.getHandSpace()};function $(K){let Mt=b.indexOf(K.inputSource);if(Mt===-1)return;let It=R[Mt];It!==void 0&&(It.update(K.inputSource,K.frame,c||a),It.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",st);for(let K=0;K<R.length;K++){let Mt=b[K];Mt!==null&&(b[K]=null,R[K].disconnect(Mt))}O=null,H=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,w=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",st),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Ot=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=x.stencil?Qn:Xn,Ot=x.stencil?ts:Bn);let Jt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new xn(u.textureWidth,u.textureHeight,{format:kn,type:fn,depthTexture:new hi(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new xn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(K){for(let Mt=0;Mt<K.removed.length;Mt++){let It=K.removed[Mt],Ot=b.indexOf(It);Ot>=0&&(b[Ot]=null,R[Ot].disconnect(It))}for(let Mt=0;Mt<K.added.length;Mt++){let It=K.added[Mt],Ot=b.indexOf(It);if(Ot===-1){for(let Jt=0;Jt<R.length;Jt++)if(Jt>=b.length){b.push(It),Ot=Jt;break}else if(b[Jt]===null){b[Jt]=It,Ot=Jt;break}if(Ot===-1)break}let bt=R[Ot];bt&&bt.connect(It)}}function J(K,Mt){Mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Mt=K.near,It=K.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(It=m.depthFar)),C.near=N.near=E.near=Mt,C.far=N.far=E.far=It,(O!==C.near||H!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,H=C.far),C.layers.mask=K.layers.mask|6,E.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;let Ot=K.parent,bt=C.cameras;J(C,Ot);for(let Jt=0;Jt<bt.length;Jt++)J(bt[Jt],Ot);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),rt(K,C,Ot)};function rt(K,Mt,It){It===null?K.matrix.copy(Mt.matrixWorld):(K.matrix.copy(It.matrixWorld),K.matrix.invert(),K.matrix.multiply(Mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Mt.projectionMatrix),K.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(K){return g[K]};let Tt=null;function Et(K,Mt){if(h=Mt.getViewerPose(c||a),p=Mt,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Ot=!1;It.length!==C.cameras.length&&(C.cameras.length=0,Ot=!0);for(let kt=0;kt<It.length;kt++){let ue=It[kt],xe=null;if(f!==null)xe=f.getViewport(ue);else{let Ie=d.getViewSubImage(u,ue);xe=Ie.viewport,kt===0&&(t.setRenderTargetTextures(w,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(w))}let te=P[kt];te===void 0&&(te=new je,te.layers.enable(kt),te.viewport=new ve,P[kt]=te),te.matrix.fromArray(ue.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ue.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(xe.x,xe.y,xe.width,xe.height),kt===0&&(C.matrix.copy(te.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ot===!0&&C.cameras.push(te)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let kt=d.getDepthInformation(It[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,s.renderState)}if(bt&&bt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let kt=0;kt<It.length;kt++){let ue=It[kt].camera;if(ue){let xe=g[ue];xe||(xe=new Tr,g[ue]=xe);let te=d.getCameraImage(ue);xe.sourceTexture=te}}}}for(let It=0;It<R.length;It++){let Ot=b[It],bt=R[It];Ot!==null&&bt!==void 0&&bt.update(Ot,Mt,c||a)}Tt&&Tt(K,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),p=null}let $t=new ld;$t.setAnimationLoop(Et),this.setAnimationLoop=function(K){Tt=K},this.dispose=function(){}}},I_=new he,xd=new Zt;xd.set(-1,0,0,0,1,0,0,0,1);function P_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Uc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,A,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ye&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ye&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),A=x.envMap,w=x.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,t,e,n){let s={},r={};function a(x,A){let w=A.program;n.uniformBlockBinding(x,w,s[x.id])}function o(x,A){let w=s[x.id];w===void 0&&(p(x),w=l(x),s[x.id]=w,x.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(x,R);let b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let A=i.createBuffer(),w=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(x){let A=s[x.id],w=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,_=w.length;b<_;b++){let S=w[b];if(Array.isArray(S))for(let I=0,E=S.length;I<E;I++)h(S[I],b,I,R);else h(S,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,A,w,R){if(u(x,A,w,R)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let I=0;I<_.length;I++){let E=_[I],N=M(E,!0);d(E,x.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function d(x,A,w){typeof x=="number"||typeof x=="boolean"?A[w]=x:x.isMatrix3?(A[w]=x.elements[0],A[w+1]=x.elements[1],A[w+2]=x.elements[2],A[w+3]=0,A[w+4]=x.elements[3],A[w+5]=x.elements[4],A[w+6]=x.elements[5],A[w+7]=0,A[w+8]=x.elements[6],A[w+9]=x.elements[7],A[w+10]=x.elements[8],A[w+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-w),w):x.toArray(A,w)}function u(x,A,w,R){let b=x.value,_=A+"_"+w;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let S=R[_],I=!1;for(let E=0;E<b.length;E++)f(b[E],S,E)===!0&&(I=!0);return I}return f(b,R,_)}function f(x,A,w){if(A[w]===void 0)return typeof x=="number"||typeof x=="boolean"?A[w]=x:ArrayBuffer.isView(x)?A[w]=x.slice():A[w]=x.clone(),!0;{let R=A[w];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return A[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(x){let A=x.uniforms,w=0,R=16;for(let _=0,S=A.length;_<S;_++){let I=Array.isArray(A[_])?A[_]:[A[_]];for(let E=0,N=I.length;E<N;E++){let P=I[E],C=Array.isArray(P.value)?P.value:[P.value],O=Array.isArray(A[_])||Array.isArray(P.value),H=w;for(let X=0,st=C.length;X<st;X++){let J=C[X],rt=M(J,O),Tt=w%R,Et=Tt%rt.boundary,$t=Tt+Et;w+=Et,$t!==0&&R-$t<rt.storage&&(w+=R-$t),X===0&&(H=w),w+=rt.storage}let $=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new $((w-H)/Float32Array.BYTES_PER_ELEMENT),P.__offset=H}}let b=w%R;return b>0&&(w+=R-b),x.__size=w,x.__cache={},this}function M(x,A){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(x){let A=x.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var D_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function N_(){return ti===null&&(ti=new br(D_,16,16,Pi,zn),ti.name="DFG_LUT",ti.minFilter=cn,ti.magFilter=cn,ti.wrapS=Wn,ti.wrapT=Wn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var fl=class{constructor(t={}){let{canvas:e=Lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let M=f,m=new Set([Po,Io,Co]),g=new Set([fn,Bn,qs,ts,To,Ao]),x=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,P=null,C=null,O=null,H=null;this._outputColorSpace=Ve;let $=0,X=0,st=null,J=-1,rt=null,Tt=new ve,Et=new ve,$t=null,K=new qt(0),Mt=0,It=e.width,Ot=e.height,bt=1,Jt=null,Ae=null,kt=new ve(0,0,It,Ot),ue=new ve(0,0,It,Ot),xe=!1,te=new Si,Ie=new to,Me=!1,We=!1,ae=new he,un=new U,we=new ve,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function ke(){return st===null?bt:1}let B=n;function Ue(y,D){return e.getContext(y,D)}let me,de,pt,Pe,Ut,zt,T,v,k,ot,nt,at,gt,Q,tt,ft,Pt,L,j,lt,dt,_t,vt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),B===null){let D="webgl2";if(B=Ue(D,y),B===null)throw Ue(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(y){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Gt("WebGLRenderer: "+y.message),y}function Bt(){me=new Xg(B),me.init(),dt=new A_(B,me),de=new Ng(B,me,t,dt),pt=new w_(B,me),de.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),C=B.createFramebuffer(),O=B.createFramebuffer(),H=B.createFramebuffer(),Pe=new Zg(B),Ut=new u_,zt=new T_(B,me,pt,Ut,de,dt,Pe),T=new Wg(E),v=new Yf(B),_t=new Lg(B,v),k=new qg(B,v,Pe,_t),ot=new Jg(B,k,v,_t,Pe),L=new $g(B,de,zt),tt=new Ug(Ut),nt=new h_(E,T,me,de,_t,tt),at=new P_(E,Ut),gt=new f_,Q=new y_(me),Pt=new Pg(E,T,pt,ot,p,l),ft=new E_(E,ot,de),vt=new L_(B,Pe,de,pt),j=new Dg(B,me,Pe),lt=new Yg(B,me,Pe),Pe.programs=nt.programs,E.capabilities=de,E.extensions=me,E.properties=Ut,E.renderLists=gt,E.shadowMap=ft,E.state=pt,E.info=Pe}M!==fn&&(I=new jg(M,e.width,e.height,o,s,r));let ct=new th(E,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=me.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=me.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(y){y===void 0||y===bt||(bt=y,this.setSize(It,Ot,!1))},this.getSize=function(y){return y.set(It,Ot)},this.setSize=function(y,D,V=!0){if(ct.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=y,Ot=D,e.width=Math.floor(y*bt),e.height=Math.floor(D*bt),V===!0&&(e.style.width=y+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(It*bt,Ot*bt).floor()},this.setDrawingBufferSize=function(y,D,V){It=y,Ot=D,bt=V,e.width=Math.floor(y*V),e.height=Math.floor(D*V),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(M===fn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Tt)},this.getViewport=function(y){return y.copy(kt)},this.setViewport=function(y,D,V,z){y.isVector4?kt.set(y.x,y.y,y.z,y.w):kt.set(y,D,V,z),pt.viewport(Tt.copy(kt).multiplyScalar(ke()).round())},this.getScissor=function(y){return y.copy(ue)},this.setScissor=function(y,D,V,z){y.isVector4?ue.set(y.x,y.y,y.z,y.w):ue.set(y,D,V,z),pt.scissor(Et.copy(ue).multiplyScalar(ke()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(y){pt.setScissorTest(xe=y)},this.setOpaqueSort=function(y){Jt=y},this.setTransparentSort=function(y){Ae=y},this.getClearColor=function(y){return y.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,V=!0){let z=0;if(y){let G=!1;if(st!==null){let ut=st.texture.format;G=m.has(ut)}if(G){let ut=st.texture.type,At=g.has(ut),ht=Pt.getClearColor(),xt=Pt.getClearAlpha(),Dt=ht.r,Ft=ht.g,Wt=ht.b;At?(x[0]=Dt,x[1]=Ft,x[2]=Wt,x[3]=xt,B.clearBufferuiv(B.COLOR,0,x)):(A[0]=Dt,A[1]=Ft,A[2]=Wt,A[3]=xt,B.clearBufferiv(B.COLOR,0,A))}else z|=B.COLOR_BUFFER_BIT}D&&(z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&B.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),P=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),I!==null&&I.dispose(),Pt.dispose(),gt.dispose(),Q.dispose(),zt.dispose(),Ut.dispose(),T.dispose(),ot.dispose(),k.dispose(),_t.dispose(),vt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Fi),ct.removeEventListener("sessionend",Ml),Rn.stop()};function Kt(y){y.preventDefault(),xr("WebGLRenderer: Context Lost."),N=!0}function Nt(){xr("WebGLRenderer: Context Restored."),N=!1;let y=Pe.autoReset,D=ft.enabled,V=ft.autoUpdate,z=ft.needsUpdate,G=ft.type;Bt(),Pe.autoReset=y,ft.enabled=D,ft.autoUpdate=V,ft.needsUpdate=z,ft.type=G}function yt(y){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Yt(y){let D=y.target;D.removeEventListener("dispose",Yt),jt(D)}function jt(y){qe(y),Ut.remove(y)}function qe(y){let D=Ut.get(y).programs;D!==void 0&&(D.forEach(function(V){nt.releaseProgram(V)}),(y.isShaderMaterial||y.isNodeMaterial)&&nt.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,V,z,G,ut){D===null&&(D=Xe);let At=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=q(y,D,V,z,G);pt.setMaterial(z,At);let xt=V.index,Dt=1;if(z.wireframe===!0){if(xt=k.getWireframeAttribute(V),xt===void 0)return;Dt=2}let Ft=V.drawRange,Wt=V.attributes.position,Ct=Ft.start*Dt,Ht=(Ft.start+Ft.count)*Dt;ut!==null&&(Ct=Math.max(Ct,ut.start*Dt),Ht=Math.min(Ht,(ut.start+ut.count)*Dt)),xt!==null?(Ct=Math.max(Ct,0),Ht=Math.min(Ht,xt.count)):Wt!=null&&(Ct=Math.max(Ct,0),Ht=Math.min(Ht,Wt.count));let Xt=Ht-Ct;if(Xt<0||Xt===1/0)return;_t.setup(G,z,ht,V,xt);let ee,le=j;if(xt!==null&&(ee=v.get(xt),le=lt,le.setIndex(ee)),G.isMesh)z.wireframe===!0?(pt.setLineWidth(z.wireframeLinewidth*ke()),le.setMode(B.LINES)):le.setMode(B.TRIANGLES);else if(G.isLine){let He=z.linewidth;He===void 0&&(He=1),pt.setLineWidth(He*ke()),G.isLineSegments?le.setMode(B.LINES):G.isLineLoop?le.setMode(B.LINE_LOOP):le.setMode(B.LINE_STRIP)}else G.isPoints?le.setMode(B.POINTS):G.isSprite&&le.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(me.get("WEBGL_multi_draw"))le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,Lt=G._multiDrawCounts,rn=G._multiDrawCount,fe=xt?v.get(xt).bytesPerElement:1,Bi=Ut.get(z).currentProgram.getUniforms();for(let Ze=0;Ze<rn;Ze++)Bi.setValue(B,"_gl_DrawID",Ze),le.render(He[Ze]/fe,Lt[Ze])}else if(G.isInstancedMesh)le.renderInstances(Ct,Xt,G.count);else if(V.isInstancedBufferGeometry){let He=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Lt=Math.min(V.instanceCount,He);le.renderInstances(Ct,Xt,Lt)}else le.render(Ct,Xt)};function Ui(y,D,V,z){P!==null&&y.isNodeMaterial&&P.setObject(z,y),Me===!0&&tt.setState(y,V,!1),y.transparent===!0&&y.side===Kn&&y.forceSinglePass===!1?(y.side=Ye,y.needsUpdate=!0,W(y,D,z),y.side=Ci,y.needsUpdate=!0,W(y,D,z),y.side=Kn):W(y,D,z)}this.compile=function(y,D,V=null){V===null&&(V=y),P!==null&&P.renderStart(y,D,V),b=Q.get(V),b.init(D),S.push(b),V.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),y!==V&&y.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),We=this.localClippingEnabled,Me=tt.init(this.clippingPlanes,We),Me===!0&&tt.setGlobalState(this.clippingPlanes,D),P!==null&&ft.render(b.state.shadowsArray,V,D);let z=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ut=G.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){let ht=ut[At];Ui(ht,V,D,G),z.add(ht)}else Ui(ut,V,D,G),z.add(ut)}),b=S.pop(),P!==null&&P.renderEnd(),z},this.compileAsync=function(y,D,V=null){let z=this.compile(y,D,V);return new Promise(G=>{function ut(){if(z.forEach(function(At){let xt=Ut.get(At).currentProgram;(xt===void 0||xt.isReady())&&z.delete(At)}),z.size===0){G(y);return}setTimeout(ut,10)}me.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ni=null;function ns(y){ni&&ni(y)}function Fi(){Rn.stop()}function Ml(){Rn.start()}let Rn=new ld;Rn.setAnimationLoop(ns),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(y){ni=y,ct.setAnimationLoop(y),y===null?Rn.stop():Rn.start()},ct.addEventListener("sessionstart",Fi),ct.addEventListener("sessionend",Ml),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;P!==null&&P.renderStart(y,D);let V=ct.enabled===!0&&ct.isPresenting===!0,z=I!==null&&(st===null||V)&&I.begin(E,st);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(D),D=ct.getCamera()),y.isScene===!0&&y.onBeforeRender(E,y,D,st),b=Q.get(y,S.length),b.init(D),b.state.textureUnits=zt.getTextureUnits(),S.push(b),ae.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ie.setFromArrayCamera(D):te.setFromProjectionMatrix(ae,Sn,D.reversedDepth),We=this.localClippingEnabled,Me=tt.init(this.clippingPlanes,We),R=gt.get(y,_.length),R.init(),_.push(R),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let At=E.xr.getDepthSensingMesh();At!==null&&Le(At,D,-1/0,E.sortObjects)}Le(y,D,0,E.sortObjects),R.finish(),P!==null&&P.updateLights(b.state.lightsArray),E.sortObjects===!0&&R.sort(Jt,Ae),Rt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Rt&&Pt.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),Me===!0&&tt.beginShadows();let G=b.state.shadowsArray;if(ft.render(G,y,D),Me===!0&&tt.endShadows(),(z&&I.hasRenderPass())===!1){let At=R.opaque,ht=R.transmissive;if(b.setupLights(),D.isArrayCamera){let xt=D.cameras;if(ht.length>0)for(let Dt=0,Ft=xt.length;Dt<Ft;Dt++){let Wt=xt[Dt];pi(At,ht,y,Wt)}Rt&&Pt.render(y);for(let Dt=0,Ft=xt.length;Dt<Ft;Dt++){let Wt=xt[Dt];ra(R,y,Wt,Wt.viewport)}}else ht.length>0&&pi(At,ht,y,D),Rt&&Pt.render(y),ra(R,y,D)}st!==null&&X===0&&(zt.updateMultisampleRenderTarget(st),zt.updateRenderTargetMipmap(st)),z&&I.end(E),y.isScene===!0&&y.onAfterRender(E,y,D),_t.resetDefaultState(),J=-1,rt=null,S.pop(),S.length>0?(b=S[S.length-1],zt.setTextureUnits(b.state.textureUnits),Me===!0&&tt.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,P!==null&&P.renderEnd()};function Le(y,D,V,z){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let At=D.isArrayCamera?Ie:te;if(!y.frustumCulled||y.intersectsFrustum(At)){z&&we.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ae);let ht=ot.update(y),xt=y.material;xt.visible&&R.push(y,ht,xt,V,we.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let At=D.isArrayCamera?Ie:te;if(!y.frustumCulled||y.intersectsFrustum(At)){let ht=ot.update(y),xt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),we.copy(y.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),we.copy(ht.boundingSphere.center)),we.applyMatrix4(y.matrixWorld).applyMatrix4(ae)),Array.isArray(xt)){let Dt=ht.groups;for(let Ft=0,Wt=Dt.length;Ft<Wt;Ft++){let Ct=Dt[Ft],Ht=xt[Ct.materialIndex];Ht&&Ht.visible&&R.push(y,ht,Ht,V,we.z,Ct,D)}}else xt.visible&&R.push(y,ht,xt,V,we.z,null,D)}}}let ut=y.children;for(let At=0,ht=ut.length;At<ht;At++)Le(ut[At],D,V,z)}function ra(y,D,V,z){let{opaque:G,transmissive:ut,transparent:At}=y;b.setupLightsView(V),Me===!0&&tt.setGlobalState(E.clippingPlanes,V),z&&pt.viewport(Tt.copy(z)),G.length>0&&Oi(G,D,V),ut.length>0&&Oi(ut,D,V),At.length>0&&Oi(At,D,V),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function pi(y,D,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ct=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new xn(1,1,{generateMipmaps:!0,type:Ct?zn:fn,minFilter:Qi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let ut=b.state.transmissionRenderTarget[z.id],At=z.viewport||Tt;ut.setSize(At.z*E.transmissionResolutionScale,At.w*E.transmissionResolutionScale);let ht=E.getRenderTarget(),xt=E.getActiveCubeFace(),Dt=E.getActiveMipmapLevel();E.setRenderTarget(ut),E.getClearColor(K),Mt=E.getClearAlpha(),Mt<1&&E.setClearColor(16777215,.5),E.clear(),Rt&&Pt.render(V);let Ft=E.toneMapping;E.toneMapping=jn;let Wt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),Me===!0&&tt.setGlobalState(E.clippingPlanes,z),Oi(y,V,z),zt.updateMultisampleRenderTarget(ut),zt.updateRenderTargetMipmap(ut),me.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Ht=0,Xt=D.length;Ht<Xt;Ht++){let ee=D[Ht],{object:le,geometry:He,material:Lt,group:rn}=ee;if(Lt.side===Kn&&le.layers.test(z.layers)){let fe=Lt.side;Lt.side=Ye,Lt.needsUpdate=!0,Qs(le,V,z,He,Lt,rn),Lt.side=fe,Lt.needsUpdate=!0,Ct=!0}}Ct===!0&&(zt.updateMultisampleRenderTarget(ut),zt.updateRenderTargetMipmap(ut))}E.setRenderTarget(ht,xt,Dt),E.setClearColor(K,Mt),Wt!==void 0&&(z.viewport=Wt),E.toneMapping=Ft}function Oi(y,D,V){let z=D.isScene===!0?D.overrideMaterial:null;for(let G=0,ut=y.length;G<ut;G++){let At=y[G],{object:ht,geometry:xt,group:Dt}=At,Ft=At.material;Ft.allowOverride===!0&&z!==null&&(Ft=z),ht.layers.test(V.layers)&&Qs(ht,D,V,xt,Ft,Dt)}}function Qs(y,D,V,z,G,ut){P!==null&&G.isNodeMaterial&&P.setObject(y,G),y.onBeforeRender(E,D,V,z,G,ut),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(E,D,V,z,y,ut),G.transparent===!0&&G.side===Kn&&G.forceSinglePass===!1?(G.side=Ye,G.needsUpdate=!0,E.renderBufferDirect(V,D,z,G,y,ut),G.side=Ci,G.needsUpdate=!0,E.renderBufferDirect(V,D,z,G,y,ut),G.side=Kn):E.renderBufferDirect(V,D,z,G,y,ut),y.onAfterRender(E,D,V,z,G,ut)}function F(y){let D=0;for(let V of y)V.texture!==null&&D++;return D}function W(y,D,V){D.isScene!==!0&&(D=Xe);let z=Ut.get(y),G=b.state.lights,ut=b.state.shadowsArray,At=G.state.version,ht=nt.getParameters(y,G.state,ut,D,V,b.state.lightProbeGridArray),xt=nt.getProgramCacheKey(ht),Dt=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ft=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=T.get(y.envMap||z.environment,Ft),z.envMapRotation=z.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Dt===void 0&&(y.addEventListener("dispose",Yt),Dt=new Map,z.programs=Dt,z.programVariants=new Map);let Wt=Dt.get(xt);if(Wt!==void 0){if(z.currentProgram===Wt&&z.lightsStateVersion===At)return Z(y,ht),Wt}else ht.uniforms=nt.getUniforms(y),P!==null&&y.isNodeMaterial&&P.build(y,V,ht),y.onBeforeCompile(ht,E),Wt=nt.acquireProgram(ht,xt),Dt.set(xt,Wt),z.uniforms=ht.uniforms;let Ct=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ct.clippingPlanes=tt.uniform),Z(y,ht),z.needsLights=St(y),z.lightsStateVersion=At,z.needsLights&&(Ct.ambientLightColor.value=G.state.ambient,Ct.sunLights.value=G.state.sun,Ct.sunLightShadows.value=G.state.sunShadow,Ct.directionalLights.value=G.state.directional,Ct.directionalLightShadows.value=G.state.directionalShadow,Ct.spotLights.value=G.state.spot,Ct.spotLightShadows.value=G.state.spotShadow,Ct.rectAreaLights.value=G.state.rectArea,Ct.ltc_1.value=G.state.rectAreaLTC1,Ct.ltc_2.value=G.state.rectAreaLTC2,Ct.pointLights.value=G.state.point,Ct.pointLightShadows.value=G.state.pointShadow,Ct.hemisphereLights.value=G.state.hemi,Ct.sunShadowMatrix.value=G.state.sunShadowMatrix,Ct.sunShadowCascade.value=G.state.sunShadowCascade,Ct.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ct.spotLightMatrix.value=G.state.spotLightMatrix,Ct.spotLightMap.value=G.state.spotLightMap,Ct.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=F(b.state.lightProbeGridArray),z.currentProgram=Wt,z.uniformsList=null,Wt}function et(y,D,V,z,G){let ut=Ut.get(y),At=ut.currentProgram.id+","+z+","+G,ht=ut.programVariants.get(At);return ht===void 0?(ht=W(y,D,V),ut.programVariants.set(At,ht)):(ut.currentProgram=ht,ut.uniformsList=null,ut.outputColorSpace=z,ut.toneMapping=G),ht}function Y(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Ys.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Z(y,D){let V=Ut.get(y);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function q(y,D,V,z,G){D.isScene!==!0&&(D=Xe),zt.resetTextureUnits();let ut=D.fog,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ht=st===null?E.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:oe.workingColorSpace,xt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Dt=T.get(z.envMap||At,xt),Ft=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ct=!!V.morphAttributes.position,Ht=!!V.morphAttributes.normal,Xt=!!V.morphAttributes.color,ee=jn;z.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ee=E.toneMapping);let le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,He=le!==void 0?le.length:0,Lt=Ut.get(z),rn=b.state.lights;if(Me===!0&&(We===!0||y!==rt)){let Se=y===rt&&z.id===J;tt.setState(z,y,Se)}let fe=!1,Bi=!1;z.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==rn.state.version||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==Dt||z.fog===!0&&Lt.fog!==ut||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==tt.numPlanes||Lt.numIntersection!==tt.numIntersection)||Lt.vertexAlphas!==Ft||Lt.vertexTangents!==Wt||Lt.morphTargets!==Ct||Lt.morphNormals!==Ht||Lt.morphColors!==Xt||Lt.morphTargetsCount!==He||Lt.numLightProbeGrids!==F(b.state.lightProbeGridArray)?fe=!0:(Lt.outputColorSpace!==ht||Lt.toneMapping!==ee)&&(Bi=!0):(fe=!0,Lt.__version=z.version);let Ze=Lt.currentProgram;(fe===!0||Bi===!0)&&(Ze=Bi===!0?et(z,D,G,ht,ee):W(z,D,G),P&&z.isNodeMaterial&&P.onUpdateProgram(z,Ze,Lt));let aa=!1,mi=!1,zi=!1,ce=Ze.getUniforms(),Ge=Lt.uniforms;if(pt.useProgram(Ze.program)&&(aa=!0,mi=!0,zi=!0),z.id!==J&&(J=z.id,mi=!0),aa||rt!==y){pt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ce.setValue(B,"projectionMatrix",y.projectionMatrix),ce.setValue(B,"viewMatrix",y.matrixWorldInverse);let Fe=ce.map.cameraPosition;Fe!==void 0&&Fe.setValue(B,un.setFromMatrixPosition(y.matrixWorld)),de.logarithmicDepthBuffer&&ce.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ce.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),rt!==y&&(rt=y,mi=!0,zi=!0)}if(Lt.needsLights&&(rn.state.sunShadowMap.length>0&&ce.setValue(B,"sunShadowMap",rn.state.sunShadowMap,zt),rn.state.directionalShadowMap.length>0&&ce.setValue(B,"directionalShadowMap",rn.state.directionalShadowMap,zt),rn.state.spotShadowMap.length>0&&ce.setValue(B,"spotShadowMap",rn.state.spotShadowMap,zt),rn.state.pointShadowMap.length>0&&ce.setValue(B,"pointShadowMap",rn.state.pointShadowMap,zt)),G.isSkinnedMesh){ce.setOptional(B,G,"bindMatrix"),ce.setOptional(B,G,"bindMatrixInverse");let Se=G.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ce.setValue(B,"boneTexture",Se.boneTexture,zt))}G.isBatchedMesh&&(ce.setOptional(B,G,"batchingTexture"),ce.setValue(B,"batchingTexture",G._matricesTexture,zt),ce.setOptional(B,G,"batchingIdTexture"),ce.setValue(B,"batchingIdTexture",G._indirectTexture,zt),ce.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&ce.setValue(B,"batchingColorTexture",G._colorsTexture,zt));let Cn=V.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&L.update(G,V,Ze),(mi||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,ce.setValue(B,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Ge.envMapIntensity.value=D.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=N_()),mi){if(ce.setValue(B,"toneMappingExposure",E.toneMappingExposure),Lt.needsLights&&it(Ge,zi),ut&&z.fog===!0&&at.refreshFogUniforms(Ge,ut),at.refreshMaterialUniforms(Ge,z,bt,Ot,b.state.transmissionRenderTarget[y.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Se=w,Fe=0;for(let Hn of b.state.lightProbeGridArray)Hn.texture!==null&&(Se.textures[Fe]=Hn.texture,Se.min[Fe]=Hn.boundingBox.min,Se.max[Fe]=Hn.boundingBox.max,Se.resolution[Fe]=Hn.resolution,Se.intensity[Fe]=Hn.intensity,Fe++);for(let Hn in Se)Se[Hn].length=Fe;Ge.probesSH.value=Se.textures,Ge.probesMin.value=Se.min,Ge.probesMax.value=Se.max,Ge.probesResolution.value=Se.resolution,Ge.probesIntensity.value=Se.intensity}Ys.upload(B,Y(Lt),Ge,zt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ys.upload(B,Y(Lt),Ge,zt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ce.setValue(B,"center",G.center),ce.setValue(B,"modelViewMatrix",G.modelViewMatrix),ce.setValue(B,"normalMatrix",G.normalMatrix),ce.setValue(B,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Se=z.uniformsGroups;for(let Fe=0,Hn=Se.length;Fe<Hn;Fe++){let oh=Se[Fe];vt.update(oh,Ze),vt.bind(oh,Ze)}}return Ze}function it(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function St(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(y,D,V){let z=Ut.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ut.get(y.texture).__webglTexture=D,Ut.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let V=Ut.get(y);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,V=0){st=y,$=D,X=V;let z=null,G=!1,ut=!1;if(y){let ht=Ut.get(y);if(ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(B.FRAMEBUFFER,ht.__webglFramebuffer),Tt.copy(y.viewport),Et.copy(y.scissor),$t=y.scissorTest,pt.viewport(Tt),pt.scissor(Et),pt.setScissorTest($t),J=-1;return}else if(ht.__webglFramebuffer===void 0)zt.setupRenderTarget(y);else if(ht.__hasExternalTextures)zt.rebindTextures(y,Ut.get(y.texture).__webglTexture,Ut.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ft=y.depthTexture;if(ht.__boundDepthTexture!==Ft){if(Ft!==null&&Ut.has(Ft)&&(y.width!==Ft.image.width||y.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(y)}}let xt=y.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let Dt=Ut.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Dt[D])?z=Dt[D][V]:z=Dt[D],G=!0):y.samples>0&&zt.useMultisampledRTT(y)===!1?z=Ut.get(y).__webglMultisampledFramebuffer:Array.isArray(Dt)?z=Dt[V]:z=Dt,Tt.copy(y.viewport),Et.copy(y.scissor),$t=y.scissorTest}else Tt.copy(kt).multiplyScalar(bt).round(),Et.copy(ue).multiplyScalar(bt).round(),$t=xe;if(V!==0&&(z=C),pt.bindFramebuffer(B.FRAMEBUFFER,z)&&pt.drawBuffers(y,z),pt.viewport(Tt),pt.scissor(Et),pt.setScissorTest($t),G){let ht=Ut.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,V)}else if(ut){let ht=D;for(let xt=0;xt<y.textures.length;xt++){let Dt=Ut.get(y.textures[xt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xt,Dt.__webglTexture,V,ht)}}else if(y!==null&&V!==0){let ht=Ut.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ht.__webglTexture,V)}J=-1};function ne(y){let D=Ut.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=de.textureFormatReadable(y.format),D.__typeReadable=de.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,V,z,G,ut,At,ht=0){if(!(y&&y.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&At!==void 0&&(xt=xt[At]),Array.isArray(xt)&&(xt=xt[0]),xt){let Dt=pt.getBoundFramebuffer(B.READ_FRAMEBUFFER);pt.bindFramebuffer(B.READ_FRAMEBUFFER,xt);try{let Ft=y.textures[ht],Wt=Ft.format,Ct=Ft.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ht);let Ht=ne(Ft);if(Ht.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-z&&V>=0&&V<=y.height-G&&B.readPixels(D,V,z,G,dt.convert(Wt),dt.convert(Ct),ut)}finally{pt.bindFramebuffer(B.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(y,D,V,z,G,ut,At,ht=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&At!==void 0&&(xt=xt[At]),Array.isArray(xt)&&(xt=xt[0]),xt)if(D>=0&&D<=y.width-z&&V>=0&&V<=y.height-G){let Dt=pt.getBoundFramebuffer(B.READ_FRAMEBUFFER);pt.bindFramebuffer(B.READ_FRAMEBUFFER,xt);let Ft=y.textures[ht],Wt=Ft.format,Ct=Ft.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ht);let Ht=ne(Ft);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xt),B.bufferData(B.PIXEL_PACK_BUFFER,ut.byteLength,B.STREAM_READ),B.readPixels(D,V,z,G,dt.convert(Wt),dt.convert(Ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(B.READ_FRAMEBUFFER,Dt);let ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Nu(B,ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ut),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Xt),B.deleteSync(ee),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,V=0){let z=Math.pow(2,-V),G=Math.floor(y.image.width*z),ut=Math.floor(y.image.height*z),At=D!==null?D.x:0,ht=D!==null?D.y:0;zt.setTexture2D(y,0),pt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,V,0,0,At,ht,G,ut),pt.unbindTexture()},this.copyTextureToTexture=function(y,D,V=null,z=null,G=0,ut=0){let At,ht,xt,Dt,Ft,Wt,Ct,Ht,Xt,ee=y.isCompressedTexture?y.mipmaps[ut]:y.image;if(V!==null)At=V.max.x-V.min.x,ht=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,Dt=V.min.x,Ft=V.min.y,Wt=V.isBox3?V.min.z:0;else{let ce=Math.pow(2,-G);At=Math.floor(y.width*ce),ht=Math.floor(y.height*ce),y.isDataArrayTexture?xt=ee.depth:y.isData3DTexture?xt=Math.floor(ee.depth*ce):xt=1,Dt=0,Ft=0,Wt=0}z!==null?(Ct=z.x,Ht=z.y,Xt=z.z):(Ct=0,Ht=0,Xt=0);let le=dt.convert(D.format),He=dt.convert(D.type),Lt;D.isData3DTexture?(zt.setTexture3D(D,0),Lt=B.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(zt.setTexture2DArray(D,0),Lt=B.TEXTURE_2D_ARRAY):(zt.setTexture2D(D,0),Lt=B.TEXTURE_2D),pt.activeTexture(B.TEXTURE0),pt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),pt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pt.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let rn=pt.getParameter(B.UNPACK_ROW_LENGTH),fe=pt.getParameter(B.UNPACK_IMAGE_HEIGHT),Bi=pt.getParameter(B.UNPACK_SKIP_PIXELS),Ze=pt.getParameter(B.UNPACK_SKIP_ROWS),aa=pt.getParameter(B.UNPACK_SKIP_IMAGES);pt.pixelStorei(B.UNPACK_ROW_LENGTH,ee.width),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ee.height),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,Dt),pt.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,Wt);let mi=y.isDataArrayTexture||y.isData3DTexture,zi=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let ce=Ut.get(y),Ge=Ut.get(D),Cn=Ut.get(ce.__renderTarget),Se=Ut.get(Ge.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Cn.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Fe=0;Fe<xt;Fe++)mi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(y).__webglTexture,G,Wt+Fe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(D).__webglTexture,ut,Xt+Fe)),B.blitFramebuffer(Dt,Ft,Dt+At,Ft+ht,Ct,Ht,Ct+At,Ht+ht,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Ut.has(y)){let ce=Ut.get(y),Ge=Ut.get(D);pt.bindFramebuffer(B.READ_FRAMEBUFFER,O),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Cn=0;Cn<xt;Cn++)mi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ce.__webglTexture,G,Wt+Cn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ce.__webglTexture,G),zi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.__webglTexture,ut,Xt+Cn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ge.__webglTexture,ut),G!==0?B.blitFramebuffer(Dt,Ft,Dt+At,Ft+ht,Ct,Ht,Ct+At,Ht+ht,B.COLOR_BUFFER_BIT,B.NEAREST):zi?B.copyTexSubImage3D(Lt,ut,Ct,Ht,Xt+Cn,Dt,Ft,At,ht):B.copyTexSubImage2D(Lt,ut,Ct,Ht,Dt,Ft,At,ht);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zi?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(Lt,ut,Ct,Ht,Xt,At,ht,xt,le,He,ee.data):D.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,ut,Ct,Ht,Xt,ee.width,ee.height,xt,le,ee.data):B.texSubImage3D(Lt,ut,Ct,Ht,Xt,At,ht,xt,le,He,ee):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ut,Ct,Ht,At,ht,le,He,ee.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ut,Ct,Ht,ee.width,ee.height,le,ee.data):B.texSubImage2D(B.TEXTURE_2D,ut,Ct,Ht,At,ht,le,He,ee);pt.pixelStorei(B.UNPACK_ROW_LENGTH,rn),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,fe),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,Bi),pt.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,aa),ut===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&B.generateMipmap(Lt),pt.unbindTexture()},this.initRenderTarget=function(y){Ut.get(y).__webglFramebuffer===void 0&&zt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?zt.setTextureCube(y,0):y.isData3DTexture?zt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?zt.setTexture2DArray(y,0):zt.setTexture2D(y,0),pt.unbindTexture()},this.resetState=function(){$=0,X=0,st=null,pt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var yd={type:"change"},nh={type:"start"},Md={type:"end"},gl=new qi,vd=new ln,F_=Math.cos(70*Di.DEG2RAD),ze=new U,pn=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eh=1e-6,_l=class extends Hr{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ai.ROTATE,MIDDLE:Ai.DOLLY,RIGHT:Ai.PAN},this.touches={ONE:Ri.ROTATE,TWO:Ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new _n,this._lastTargetPosition=new U,this._quat=new _n().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jn,this._sphericalDelta=new Jn,this._scale=1,this._panOffset=new U,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new U,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=B_.bind(this),this._onPointerDown=O_.bind(this),this._onPointerUp=z_.bind(this),this._onContextMenu=q_.bind(this),this._onMouseWheel=G_.bind(this),this._onKeyDown=V_.bind(this),this._onTouchStart=W_.bind(this),this._onTouchMove=X_.bind(this),this._onMouseDown=k_.bind(this),this._onMouseMove=H_.bind(this),this._interceptControlDown=Y_.bind(this),this._interceptControlUp=Z_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(yd),this.update(),this.state=pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ze.copy(e).sub(this.target),ze.applyQuaternion(this._quat),this._spherical.setFromVector3(ze),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pn:n>Math.PI&&(n-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ze.setFromSpherical(this._spherical),ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ze.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(gl.origin.copy(this.object.position),gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gl.direction))<F_?this.object.lookAt(this.target):(vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),gl.intersectPlane(vd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eh||this._lastTargetPosition.distanceToSquared(this.target)>eh?(this.dispatchEvent(yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ze.setFromMatrixColumn(e,0),ze.multiplyScalar(-t),this._panOffset.add(ze)}_panUp(t,e){this.screenSpacePanning===!0?ze.setFromMatrixColumn(e,1):(ze.setFromMatrixColumn(e,0),ze.crossVectors(this.object.up,ze)),ze.multiplyScalar(t),this._panOffset.add(ze)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ze.copy(s).sub(this.target);let r=ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function O_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function B_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function z_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Md),this.state=pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function k_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ai.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pe.DOLLY;break;case Ai.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}break;case Ai.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(nh)}function H_(i){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function G_(i){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(i.preventDefault(),this.dispatchEvent(nh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Md))}function V_(i){this.enabled!==!1&&this._handleKeyDown(i)}function W_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ri.ROTATE:if(this.enableRotate===!1){this.state=pe.NONE;break}this._handleTouchStartRotate(i),this.state=pe.TOUCH_ROTATE;break;case Ri.PAN:if(this.enablePan===!1){this.state=pe.NONE;break}this._handleTouchStartPan(i),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case Ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pe.TOUCH_DOLLY_PAN;break;case Ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(nh)}function X_(i){switch(this._trackPointer(i),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pe.NONE}}function q_(i){this.enabled!==!1&&i.preventDefault()}function Y_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xl=class extends Xi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new wn;t.deleteAttribute("uv");let e=new $n({side:Ye}),n=new $n,s=new $i(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ie(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Mi(t,n,6),o=new en;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ie(t,Ks(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ie(t,Ks(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ie(t,Ks(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ie(t,Ks(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new ie(t,Ks(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new ie(t,Ks(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ks(i){return new Lr({color:0,emissive:16777215,emissiveIntensity:i})}var ia=new U;function An(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ia.copy(t),ia[n]=0,ia.normalize();let c=.5*a/(a+o),h=1-ia.angleTo(i)/l;return Math.sign(ia[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ni=class i extends wn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,M=new U,m=.5/a;for(let g=0,x=0;g<d.length;g+=3,x+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:M.set(1,0,0),f[x+0]=An(M,c,"z","y",r,n),f[x+1]=1-An(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),f[x+0]=1-An(M,c,"z","y",r,n),f[x+1]=1-An(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),f[x+0]=1-An(M,c,"x","z",r,t),f[x+1]=An(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),f[x+0]=1-An(M,c,"x","z",r,t),f[x+1]=1-An(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),f[x+0]=1-An(M,c,"x","y",r,t),f[x+1]=1-An(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),f[x+0]=An(M,c,"x","y",r,t),f[x+1]=1-An(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function ih(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Sd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][u]);let p=Sd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Sd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?hn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new dn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let M=h.getComponent(u,p);o.setComponent(u+d,p,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var $_=new Float64Array(1),uM=new Int32Array($_.buffer);var bd="data:image/webp;base64,UklGRh6qAABXRUJQVlA4IBKqAADwKAOdASp2AvoFPmEwlUekIyIjovKZ6IAMCWNu+8k58/oAfY09jv6di6PSP7h4U+v2zi4JDcoH/rWkJ7R8j/D/4D/If5X9//TrjX199g/xn+I/wv9y/cX0hs+fUf7Z/g/7d/dP2i+47+7/qPJftn/t/231lPM/0j/f/2//Oftb82v81/d/7l+Mn0+/T/+0/xX7+fQD/Gf5n/u/7X/j/2x+jH/o/WL3W/4b/2/ir8Af6v/c//d/m/3////1Mf7P/wf3H3V/4b/Vf+z/Hf6P5AP7B/nP/x/wP+1763sU/uz///cH/nv+j/9P/H9s39yf+/8pn9e/437i/9D3n////pf/T8AH/69QD/29af5v/V/9J/Yf8R7lPoP8D/r/7/+5PpL5g/ZX7v+4n+E+bu+n2kao/zT7u/wv8b+8nx2/n/9x/j/3C/zfo789/9X1Bfy/+f/738w/8VwzO2+YL7PfbP+V/l/Vr+x/7/+f9T/tz/3vtx+wH+i/4b/y+wvfefk//N7Av9I/zn7Y+7p/i/t36DPrf9u/gN/Yr08P///9fhr+8///94scKyDC9JIpWR28LseuA+VWo2cMoazPGk90uJyC2LiuKMnYylw8rb++drAmpEiadh8AwXzVmwCMvCUesBpYcobHsr6NibgB37pmkddVU0EDXHUFs8/whmgs9jN66tJJYnILYuK4gjZwamCUxMVBzZ1rh8pGQV3HnrXXeGueb+f7FqfUBZXwXaWmPsVxMeAJ40b6yhyC1l0V15sFq7p3WTUNI2xcVxRorb5rHoENvAUGgXjUXIqGmhpsBVGhe+ON0U+n1QrFsXFbIogTJOZ+o1u5fJAkuZcqb1Xtq/dKYVKwSNQWC3OKNFcJZupOhlqQib8mlEHRT0/kxGIXt1x8YxGc6lncx6zcP3/EinbtXZVQ5Ki7AMtsQIQ499eQcgYMEkFnDoXEq0QPeQ0F+X1/nzN22S5vskb5IuJk44DXmRGumOrSjtH8G/GLYFt1kVAc+5iVHDn0BsPPtF9jzrQRBodB6UPsVxRorhLOFtKkZsazQzwvsSIly/VSuUZuQSw66Z8Im1uShKZzeC/1rU22JrQ+xioVlWtbxOZGQ39958lxKLyoxf+nDFzFlNMoFxXFGiuDzovyvJlOVajUgl4c/YOcV6ftDBWfSbKQf9QIkGP4X7VwvT3fcMgp+8ObgkbQc5WmD3PSlRXHgsepQ1cIHwzun3DaiPf8kgs4dC4nIJu46e5YuwJfNb6gznyxN+6/u0vnffkYLUCGG/FhinBPOB7LUGXKWhZuR1d8lJRXzqYWuvzrCnzP/1K0cNIZRQ7KM9Vwk/7qQWcOhcTkF1t8rv0e62/V3B5664yVBVGmRcIwOJCsp5XSBI7oPXU7MUgynokXicgti4rijS/gyxTF5lug3bMo4mKPsMyJDvhXj3UVOg1r8q/okVtXZEuIt2nDAsjwMdTux4KJkCep8nB5o1Sweb5LnOHRxc291ZxsU4cK5miwcy5qe8EwJs92hUycLuOxiUAkL7CMWYNgTsSfprt4ENwIoT5LapbM67xToovbKNBgYGFBZ/+Myy/udhHHCaAPmRyp3EaOxuzbCaaLnFGi65ejPmbqBW5fobuq6TpYnILZhdFBpYq5U8m/dJbz5FEe3GeanZ+5fVGeHVnx3czg2QoG+mIZyAob/Os9/dijw2DUie4h7e9OowWcOakEugeWkRcdNDWmmxyMWOmvfhT3FThTCkh/ztG0NZksBjTJGm53Md9P0NFWwWfWhQYltWFsoq1fQhUuh1AGdiOvrL6Dk2ItT2y24SzhlkVVE5nAYDdTa4lZO568fDpAtfQMyhfC5z0n1x1kiJkmQIvlt/xSV571qeAtKcHxcP8Kj3KC4njMrsKVqCVWBueOq7ZnJNRSTYm1Ce2yUqi+uQUamZRJXAXmo2Ow7LQDbmvE57jFT6enBxKn3ogGUCcl+XPAQgG/4xYk+VhO/UuGF0rtL4/6KahwbO6SVzxtOGEZ2QIHITkvaihwjmYiLNzfa2bmhHgSESSbojGUFYnILYOIrf4LliaOs8/LDJhmw2LTti5wM3UC0oS+OEUbIgF0CsKtGcQvWzkIBDDQV98GjXXF/LQ7+VsSSuRaymSnhAR1AKuBfwK/2vKH7aPii4PZs3Wy3x5E6M7G/Cnyr+oFimGQjeVtqkkFm/WnJX0xA4B5V/PEg8jgvM7XXmRSgXFbNRH4ZCU9UvVz4VtGqbNt6Y6BcQWxcVxLmbqrs867kv1p4Pzm4nH0RzKY7c64eQ96uBOH76+HcO3R5MJ6u3uFpUHkUqSDOHBMGC5JE32pyC2Liu1adXBaJWgTXRx30McUS3jKIkpnM5yR2ABZgEA/yyj+3TDhnTPOIpBChrOd/aHXi3IF1kU3E4e2E6A7yc/jmYyKsLEasXECyCZJFwTzFAu8vzB5JBZDB28QIpMGweQroI7jzrg98b9Sd8l52nk+jCmOQRdjLhY+kFhQPDwWiEUFyVgY7RLYL3I/Is7YnHyVm6QfNVuXJ61Q0VtD3Q3HDBxrcPor7X8olw0qsTseg8vNuizxdR5IYsQ4FEn6zPJrLcecNgrz0a4fxlC4gkabc21JsWTpJKtCO11qfh1EXtOAPrv6powwuz+RrLIDh28JT7f5SfA9p8O3sh7WcVxRouYZFwKx5NJ6wxyWDmgR2uvN+0lYUQ0/AzzG7ImbexHcOwiH6kbEAUCyrWomH1ojpChT/mB7QFJLZAo0VwlnFUaDc9Ky88P1yky7zLdmgjSykxOa4pQeQBU8670hrRitJIToFGHqrcsYe50jrdKjaPadXC6ed6JsiL/XDicgti4qOWcQrYqy3IK6IpoGO07FaJp+XQvBK8wLhGNGl3FRl5xL12tHrGicMtdU8bB63RjPO7oVkI9V0k8dYYGrijNxZY2hdSErIKv+OsEkGQBIvhr1F+Z7MizdM6SnzLl9vQ1+x16XoB+QvFrD/elworhLOHm7E5LA3Qe43VyFC5LcpwfFoa5cF+BC9ngQVTbVPlKmvnF1YKAyk++81NXFGiuEsy2hzSl62M6w07W+V+KZKimcPs1vwoSqS4Lkuqq8UrLzBrP41eew1S3WmyfNjKyBs1oXE5BbFw+Kyb9KZholoKZCnjjuGXbUjOzGO23fxfk3VXvrkFsIhpHXs04TD6DHsSDsBw3DNAJzPeOM/gwAW+DoXE5BbFop+hQaGPiIwmsFfWUOz1djqGAlul0KFoWbkNcuC/AG9Sn2tPPTSgwgwaAvzdPWkhCi9wHgi4UCca1F0Nh0lANk7FsXFb9gGgeiNAKfI0ol+hmdES5rqazE/ZkWC5Wj+qpBzBMuvMilKRdOSnSEJUsa5QpajNijRXCUvMhjodk7C5GvoDO02jTZr+6DX+B9s4kP2u0xw2twdLVeb2wEl6kuOjeY1RWHHSfB0Licgti4XeqZsLRpXxamRtIGPLirXodKh8lM3/KJQLQR3UxXOgHHo14rPmO1SgSVNKdb8UTJ1OP53dOP/DQdJIrgf7zzAaq9Rh1wEhVRE14Ee5ktYwoRmwn3qtsc5uJyC5Ukj6baaxjgNSVl46hmNydzkkgzmvgHFCZ+H3Flr7DkatR8IIxMJEphQh5svAUAs3T7emqfZstMyQfpN8fwtUTLWSBhjqAgs4dC4lv9WPvsRv6VohaSwNEpmdzU6oMWeZai3YGTtkLNlquHQ0AvvGjy96T0FoQVULYnH99run6NHCRWj9tXUv+KetcW3KfmjcSzhy7ybU0LvBvrNHDT+7mDYpkncLZXlhXwrbE4+fwJOrar4UjDuHvPaKBqNLy14/fSZsq4GCv8H9/2LSjGzdZTn6GvvN7nb8HsrfMayT+WFZpyQK7lDZpCN2aQs0r9Zh3NnXPKA0/m60TVw/TbpwNbDRP94m3QErGFWZERaiB+oO9W1i2C4LwyuGIdgpRuZHNayjYac5h1x+jxqJjhAnPt9Z5mRAI6h5gmLiuJNRP+MBj+GyTrjukkHggSwqPO85ZcQx2svOyFkPUXHYv/jJtscV40+woFwkXHDRTCP2suHWcUaK4SGgDNu1zx9tHTh4qfLrU+79d+Bbo8sHQuJqi9JgSaFxOQWxcVxC6YcBT9eKZnMbtJbIXFWbLJRVR2+sDoCcr3dbqKFKDySCzhpZj1XwlAZzJSfDEcx/zHEeWMd1s+dbOL8AFjRmm6Y8/VSXB/cMy9ZhEMerR3TsuqfZRsQIjau04ujv4SvbMlsBt6xq4oyeTc2eK4mOUQtxReD7N2W/tDgVHIyUE+9o4fEVL/l1afr4LcKJZrmlaLad2yMB6iZJOOPepXLmSC1RAuK25FSZM39fRdxnU9kMYGOUrko+h7bCmMweAD89dilDODmb9nQVtztxrBdbIX/6nbJllBsQMxxQoIt5xk6fxBbBZvFyd8sIDmNJTecZ4wf8idYe0NfbTR5Fq+y+uIiN2q4VNaFsAxVCP1bTMdpdRullNBceAuJxbiFi1kWYI4nHEVPHCo/Acu8dPceDS5qvLK/v6M06P1rRggx0Qs2Wq4dZUhOggYSEayX+dvgqwYP3gvrNKV4LTkFsqY+bntQE8HvZB3TOeMrgosTIEnkwaNBhyngOTUggAQAwoFyQbW4OBfXVCupF3IhIaDyE2+tAz92XEjB+tjmo0nnjcqsFnDoXC1Te03iSwJ1RdFg9e3ugvgrp9oE5qWhZuQ1ciO0DH2Bs8Ioo3eOg8qDw+BBvPplWogoFns8gFV3mLn9oP3wc5bFzCnFiwrE5BVeoe/1LPMz5+NDUNIILBskQ5VVjmb/v0amMv6LWy5BXPGth7+nFJZRxUrQFbJRpLqgyRIs3KaHsPlyvzCP7lWW9AH6W6macep7rO/8bt9VRr3AdjjksRdUCOZqlFkSDKnfCY54jtEcNYQDdiYCwfnksFTQeUdk9KqCc0WwIn8p0mTmex5aK38fQmJ/rpmSAbFyGWipotAh0zDGe+YNOzRpUOx15fFT7kFrd9UB2dFUslcCBtatZU3XDCfukW6p1SGEDVYhrX3pZeR1EAoO5MsFhs/nF0lrQ/VqVf8oSqlnaffp2BtQrfdDWJCcVPLVgnwarmbTvIS0Sk2bpDMyfvuDHgRos96Dj23UM5L2Qn/1Pxod1WeUUyK3RtQwr6EkxebjUeKLR/WzYrJrT8ENT8oI4eC+kdi4tIWOsnOhZO9YRX58evGHCV6qerERAj6j1lYkqMwJs4WmaYlAnZ4Ntd14iQclnbaKdD2hr7DqCYO6g+YnY40jJkK/48tuZ2BUc64pTkY326jjwRV1IxKC5DiBjFboRJsb2sfRuCwbAJ4K7hqYlhc8Hj+N59w1C25f7fYcFEs0LtXwv1C6wqUiMQJ7nECpix/nYohh6QZw9THeBP71cDqY2CB6A7Wloz+P9w2LNxTjhbkffYfqXc8KEpnM5zdC/lPTFu85+7mL6JK6mnad1+aEafG67j8WAfhdLm1EAWNzBv3JYMCdHd+Q9t/XH03oUB7Iri89ktuXO5aVBO14kLjkeiUayz+y8v0LX/WQk3KFPVfuoi6QtOPojCRvTXXmREJGLpol4qKOZfd7MlA/VldpcqO2+zxciaYBWAoV5x6CcBgxIzlmGoNy5nOBM5LxYTSWfKq3IVO2IlrOLyH9vRzfuq2+swmVbfak1Ba0hYFPNtmebO5yiSnSIopnJQlM3/foy8nUQrXgsZOE4FhQAcOSBBtkk/i/Ob1oARlT9K/08Y8jLMj6P80HODR3TFJBiJKWAxWoyM8vZIfUhGlatPxkfSpxdeS7KzAO43PVZdQ9XsqijSl09TfqgFnDoXKeV5xWi6+yFQfaiuCA+cc3b9tUCKcWBlVFzZSxz5XgDhb36o0HJR6xW64x6b9sg5NqwNJfiu1Y71GSN4o5twPN5mg+XXc+r6hI/6sHqidWwaTRdVXyl1S7hXD7iOiptrzzrgiOOgoc3ArlUaJiEkvdLpUbMHqcWl3ptVITRwyIMbOSJkWyFm0MewOWSf/ghyBeXt91n5yV4CCOnG+kCTPPI9ZgnILYsnWvUbad6Qtrl3OYd5XCrREOOC0hZxNeo07iwGsFLqc1FCXNm3KSB/uAENM+zjwVXnE+scBRQVxmAW9CwP8ugRUsXkcO9guK4oy9RVsM62dOYjdjT+1rqV/+h7/8MA86wHlnHfQMZeDYPlN86OCcAfCXvWnW8eiO3sm1hsSCuZ0uMx5KnbaqgjrZ7bWWMJMY0XsS/Jk39cUaK4gKLnlGj7wRpwNJVc3QUHzCqzqNn2sU2hJuBBM2JyC0YA25geu8UWT0rbKYkp1wjz4vVEpSWzj/i2C4nILYeIelVTAQh9UzvnH9ew9Cg82GF2V7Mc0EWJy67wZfFZne8jqx9sTJnxy6aMd8206cRZuCbQ00tiZc5xkb/tp2rQouMTCdlMrh7sljA3xJpm/4ipAL63Uvq4pOsVRxFLyyFb0BQY41cqfhbVPQ37Esfg+Y7e14Xgj10IqBBkgjcUxiwLicJwfP8C00amJU0Ff5gdQ7MzPNo2Nvx7gzHXGKx4kaDRhLlWyDJCcriCa30BFntr9ccDMc2Nh77ga0Tzt/2Z7yResfzs9O2gRmeRmKUT08baQmcBt6UrAvJysnchIFQYp7wvQTMyYD7u4Z+m1IUUyfm90kT10ML8ABgkHNa83E4MeBvPAd5STYQ12juXtp3MHN5QFC51glnuuM1t1W9yxJ7ufK28IzbLeKHodVsSrpG+OBbAjJ6Nl1syfN7+L08Atv+1rXPXnK2B67itQRObp/qoyHyBdlSY/0no6Cuk2QxRbjxKzNYrs5qSU8VgXesolJLVV1hlbDw2cZY2D8i956dSPrksVMXBlNQJH2DrPcpA2TcYrJl1FSOIJK/PL9cmWdG1mXeDX8vgcXSF7NMs0OwBumo4phrgjlet4rmZ2j/BlVDbc5PRcHxZVyNgvwIaKTOj4JUdzv2nQFA7SczDfjTn0PhEUkgSj88FB0z5JBZw6Fp7oh/k9RNeVuT0ysqMwPPZ5QlM5nOmaQRe9byTDIX0G10bdKtytU0NB6+Fv6i3kF5bHLsVXTn3e5EhhxRZcTkFpH/LlTtD0ljktQQ5TYrFTMf+MmQ9r/jxO1MPFr1RIc5t8i3iMVMAMql4IqvQbLijPmphTQ8wy4JC/5/9Esma3j/8Vii1SLkLrT/rM4Dvqi4WM+6wCuIh6B9dm/cAe4xnu/NZxk9rMm8p/pAzEYm2Atd85nFPCjW45oR2iKoKMD/DMEfg5nuc566tFdTolQo4MP9NVncftYixC6YcB4jxUgJAEDtWAvRdITp4Ndeb3VEXz2M9X+GRbChWA3XyLkK1nDoXE5Kw4udFHYtfVXwAvipdoaMqgoDZOfz4EzsByCuZICxVLCv1zgq1AXFcUSA/A3dzx/AfwY7+PUMVh/LciufxdH2+jW/ChKpMDIoGJAYnp0J/qoXYE2Jq1+dng4Rs9PDWKnILYuK4P6mEip7O4CE2cjnj7tre/x37RCh1pMc4o0LgmqB4ju+r/xiQEdhMy55ceNxLOHQuJyVhfWu1mOd+s/X4K9GLWT8QensZerO5ybsOYdscs5LQPA5qKjmMjDX/A9/knAIvNO2f//4S8t0jDXlukYa395ivPn+i+OoPVAPZ7/lzAtMz+WO4+pdjhKZv/AVRMKsheYsErSnCEFWOzOfKRmZxbVV9OcH5y/zEk7+DWxEItOvMac7c4o0VwlnDoXE5BbGarsDxBKl6k4xWMipSkLko+EKmwXCL1YuK4o0VwlnDoXE4gt4d5CDRfEIo0Vwmv4gxrdO/7qpyC2LiuKNFcJZw6C9He78KMjqzuY9ZuH7/lCOiheSzySCzh0Licgti4qwPTjBJ+Yy07RtDTR2wM4EiINzFbHyarGRC4nILYuK4o0VwlnFkpm4OEZdeZFNMO/KXnnENkTrjxvTeFxXFGiuEs4dC4nIKRH4O21fFPH9cLZX6TEfjd/adLphoUbML62o00y+V8LZax96ob0JaVicgti4rijQ90QTfwPxZwH09CzCsZmFh/L1SWjqLiXEHRVM2O0ZWe5FIeCMQrerzN8pTSXTaLrLpikX91UGwP4Szh0LicG57pb/6wQaHGW2gscH8S7JOPCCM/pGBjnrlTNvQ1+wU1TujUTyAJDSD5Jjf5Eo6Qh3Ij81fSuUP0a4xcVxRorg1YAjre4R/DQJHFA+syHO3TCNBqjTty0dtEIQDLEj85KCol/9v+evb6nm1dXOqG1JdP3xAOCRNsFVOIsFnDoXE4+mZAvxHcUVpT6EZEGa4FoRL3q7JTN/39DxxfNOk68NEKmDeJuHbSBiOP7V5IFhER2NdRRXCWcOhZMKJBkDaSg5fmBx29BJxX7PIIoPp6qwAHUuamxFeQkx5Go9EDGQGqDI6T6T9pp1DW0DbKef1op84KBfNPvYPri3Ob4CsWGD+8UDRwiEx6QAv/iNuwojehShmmrIm8SUL8amd6+KmzC0+AGJZBlIDx1lnc5ftA/VJYfzw5LbS5t9ejimlCBNY1S+m1dhwvHjTMznykZmc+Txi4e+wQpMbiVxGL0r+CbmyXFyvFPsVw/BrlzLV6FxxZtYf5B8cP/Vwowi3fs8hYti4rijRXCWmgeTdHuRaTPlspVLV8W+AA/upCR0x4w5ERaozYXAyvaN6ytXoP6INfn5qHC0vJNEuWdj8/E8mmMc3iq4bVr++9CMQ3GTxEr+bI/g3O0kQVbWA1Z/xMagBL97rcUWzG6sUzQgdZQ0jM/n/vlCgtqbZnFFEzNMdmnjzUBoUplw8xIX33lx3dxQR6qB5opMzitcK25CsZhrJ6wfGediHsVy+v7j/Jc9soEOAak240YBCmLks8h/+vRypjnNOnAPirbtwuraMNpgABFbQrJeb5AM9UlJgfjgaq9TWe48jy4x3wTLPeH2AlWzLUJs/b6HYb/38qyHDqMLluUVyg26A1I+dmRueUbfXSEZa7k1QX4J4mRl0lm3Hm0ZZ9h6ITb7O3rKG1yybhxmUXQVx3MtmSKXPISwxdyy5+n8wXIvurJM+CQHgLTQVLghn/6emEVjTifY6yBYGV2ireGHb+lnjyO0pDTaCe5u9rz+MFMWKTgIAs8eD709mpNE9Pf1k+iHK9Qxn+Duti1fFclhd0Be1wzP+zkyw5x3sBFv0dgIsKlVpR0zxm8xqVNIBcQX+4GiPZvKCh9FF18k4eTBw0AyZ7Fj+XJoY3yUaortyhFGUX/O882Rpl/O4MgydFszeUwURqYsFnFstK7piMNFHLmeUqioVBUX0DWgjR10sSFdjSJPwfFcQ6qxx5M3gn3uOL9+be5bOCiAbizmOIPVCnvMVuCBbeJs7tnZdJetWeCeiBzLW6dpWSKilUP/QhpKgM2LKSsnF9wv5eP4N/HrCwkZcQ3Uf/YjGcaF//TDit5cUQL8tR1tB7LuTRpjo/74aGcJ8Nqf0iw1qoFvwJ0hhLj32O1dXb7RAqMeZkibX28A4+/vQtZQ+gDbtzD0w6seRjgAG4xStL2MBCu268NyZU1kUG/9L7Knq6tIqxuiLcw43yQaKbRrW+pj/em8BzaqysPqFcP/hJD+Tm/9lCqET/nJxyoYoPnXH+wMOu1RbtRwwl1CDlbJ+CPgABE7W0EPFduiRa+FXiPaAQO/dJy1GuVmPg6kxkCDs3BQUuNRRkOmH1wkFJWPSf21T60FzF9J1BLhS0grAXS1wUQ+4VfrgrEp79h7Lc6CqZUn5jXKfnz/EPaIrSC1shlH7K8Jx/rDy/qcegMjEGq4+gr+LOo26mEtch8pSLuer8oZtz3ADNaJzgEO8qoPNjRn+KKzeZUr4/09iRYTuA9mIiVBcxXtlSSaTxP5RLLnm4i6vzidFaUasGcLnf+vOEXFjYCPmZN4ZDGj78a28msI6nvWNrQVGgW3mSnViLsEsQJgh2UD9xKqGzSAYF235wJvPFdbxYgd2d7EzU1/gbNwpYtB9wDlU7Adu2Jm68jR4fylk0PwPJWJuvylnCtS7EfPBSXaTE1xH2SKTsd2dIYyHMT7Ev9qLMAG40O4q32N5kyIjTz7ffLHQec8J0Kjl3cA7mdVbqdcXTy+cNZPvyy2MeY/3jyzBXvSEzcs/X8IX6Plr8xYaUcPXxUrRtzy2fWf/c7aLNJvVcotOp1JAgWlbCG1meoH/L873EI/hjlE1DEMuNT7/LjZ6BoiqjdeDbmIORZ8BLQ64hMYGNjf3tZhsnDImMwX8w4y6kISqDIu5D2yvAPgc3GJETu7vC8MgJInOOw269U3/M4HIneO1n8X2PWmIByBwxQysNeQMV6TXbVFznwhXzuvNfZsCNYwKnNkDE3ZiQ33cgZrKfKwYLIlG9bHf4G7pngipBxhwDgJeHp2Z2Qb+PlTD+AKgmoRVLbd5gOJurngoPFrQGoEowY6IUv5xVeGtAPxttwdCN5BIFuOxavGd79phPQMIekm+dY1/TtYbdME29UwNHdvlfUgpI65emyJ8x3Y+WbG3wNuuk+TMvqesKu2bZf0Z0e1QL4k8gx4QbyYn7CIcAqAArg72GFeQZwRSMAj/Vq7npeU47s3LHWm+4F8Gk7GCElVeYSwbDXvoFWME8Ni//cOqva4SpSsSDTuqdLV+WVcLO6OgObiyLAzwHuQO77j467XseOPtYAhkXFmTd2FHBPfTCVEyd1ODnQXGicTl2uoIBb6gWP4nJMJ3NDyyJiAq12MItMyyVgDxu9wprExqr4ohGHt3oCdvL76IdeDnpC6NDbyNU3rlxVGQHCDLFeGGvH5/6KBMxCAeDSM1kP0L935veNhtU0VpuguSvK0rJiJ82e0itDRUs7cxM3xt/3sPnBkXq1jjZSRmR2Nti+eFyeMiatRrQEXszCtfJcF2yhbIKVMnl6qe5Bc52M/8OSRWnyr66CJFcgiDwmOUkedQXLFdbLolBE0OIvZdjstsdSMOodzaQIJgDGXzYmtcjWkmBE+WmXfDbcmvgAi65XJvyhcwTJQOaZfzvDRgLKEWsANuupfODCrGYmV7vD/df35jP9kynV2cONZlhYVLfhkLBPHNXD2DNn8osx1JGUj2tkHiKrc8QYcBYDWDa+Nn/PND5ZjvkXDUS89ANeL8bPw0K++9kEBVwGj9qYBkUKjPK9148qJI2zo6MHHBHg48UsEqC8H/0HkwwGEFGf5jmOcRQcIVDgG9l7T7roiKRvnawKvIMI18wxe/mBd1M5PzeuQeSJWUw/gb9901EswI/aF9gT/FMpOUFIGY2x5gkiPAO/rd14FymuWtfFzFf60LZBR0tN1vMy3CTyS/puUBMtbBQdvJTUZWXb3uaAAPL0Of4m+5AbjEkRslbIab06elSojrHPxKlVOudDDnff2Z2dNybY5QfJrGKXnMoKTNlO838aBZeraaY0kV8As0H+2sXWlg7UWul8ZYC7eGqJh4jeKqwMl7O86LswUSRmOsHy+DJ+VSSKECRAYb/5Iq/lXOUjObYBWf5V913IHcQ6ditscOWUjP8CYFFZJyuLYdWhgtAF/xeCBiYhkTRlFY+cLIuvNZ9Fd0e7w1bbY4Wz4u4js8wtCPdHlxD8QZiJ3IRC8pHMPxew9LqMl/hjJNhgP+qxjYzptBgOywLtIiFC5bIYkb5ryFEBNBy40Um4mJIGaXty4VGixS+OkMtrXnchTAAZxD5n8YZ2J0oCEyJYq4sWmqwiAA1ZviJdhSSwiJaOV6Fn4lFCy00jBMnyPVgJ+2VzUBtd90XiyHTH4uMeIf7/3bmYMIXDTqU09sgdVBQAmlTRamFUnq+KARrulKlDT++wO3Jq2dLtuJWdlyTwbWFe3as/y8zq0gEwVqd33YcKrC07SPdB987Rkny3br8KlDqe6wMa4Gs0P0KNTEGjlzIW+FYzSzbXL3fcYAQhUGrIYjrfyZD0mk94fJ/sNH0kShyHKr2ejXUhnKL/vpmk5APX8RAAKM2k6WdK6Yz04j9YHOl03FC7toxJzommibJnvD8Ida5rN3Se35cl1owbeG6wgqoLZEqPFGVSp8bjnZa3JzWmG4a4RcIy3ITYM3NwRCfkxqpFZIdSvnFuIvdIbFE91ygkxuOk27yRX19jb/2FpSMebgHGgOZ730VIyzB9Nw3v2ceMnCkkJbwh/jP1ZX5jO0PxqXECJOzvJbXLnWX2PgolfNSiIVpHEKN97Ti947Fd/3USF15+2v0kMdNlkfDW0ZjH0xQ9QOMEzsv4ijR+qC4Fkby8VfbymnoN/G1/sgxCabSFRgjdxKH2ikQSl6EvlO+eH35IHCS9KWPSUab7VnO3WhtRIxTIzxFBT0KZSi45tkQPcdK6CJK05M88Z+1KVClGzqE9g8HQPEGWqjhR3QURvUTOOEpWVV50p5t8TPexOPHvWfWazd/O3xyZ1mspne1RiUPIrU763FoST7VjZBDw7b5Ax/KsYdYS9fz03oZC3Z0m0e17TPWwBGYCczTycIvaZu82uVFaFVCelzau6nxb/KPSDNUodTXM2RWN5lb/vgzAZ4USFexxAV8YZ3R3gxZR0IAG31v58r00pX32y3zEW6vnwo/D1+7noiUvgiR+JAQLbJEdgax8nkqI86UZKgieIp9GZHZq87e8f49eZPjnoSyseAuAsoeiZv0bnzJiAAmp7hzgTkl8sxcL2F+cc5HXx7IQ7ctwvtDj5XFmXZeQShHBfxWUIdxH6tel4Y5qFH/cCX8DRbsrfwAAIN4Ff1/spI4uSbN80moOgaei0UkWR161RZDrMG8Mt3++Xeard7K7Njuyt27dLfRFPIPm2XNSYISP8Fe2aetJ2zar13qvQxXQlhPplq+nD8Ab8Ziu4oEe8GslWv6YIYNdYDpxGSC86Cl16Dzi13KnNpMlY8iwFHXQWgLMyn3lbj2W+I6jmxo8dvAaZa/XhjwQamHEJBwqwCmfztBF3g8ETPYLxGVQuPhItCn7+AA740dYkmnELKmFfDnDObps6Bj0DZTgPkk1Pddl8AP300I1t6376BKzmRb+8fZ9gIbpfrHsgZ+EOFGwrN53dWv8BKO7TIEAeWF2YlDuuQdZLA5lDUQFRXfUH7fJiqD0BK7AcmNppfJnZvzkwuTEcSwCa3fTYxYXZ8zYaXcby092pqwvoXecsZNEsnvaRFiuSbItw9PvD8LuP4qUk/7D1VvT3e7B+mIKJCWzzMLclQgHpkI9OvCiMI35PVukK3KT0QGIVNCb8FoV7Gicc9amHg1t6ZvgnEwcDliHcYWPBamhjE24CDWT3XfXJU87qQAL3EefL14VMYTn06acVtweQcKTysW9O5e5AQtTXxhGdp51oQtb2nzyLqD+5/zhuUnsj6lv4MGz9fOT2NFkBFobRW9k5N4XhRXeaFly41jutzzUbCk7JcrOC11i09pfjGS4nJ+sCoDxXE1KFW8+w8lnBD2aQY4PZ4C3VZxo89OGCgXgU6KVlnGjPmTr6iFfMoxudRs+DWfa6vxo50r79l60qZ3IdxSPqHAmILtl6sqmDgdvLKiL5HDO8CTmH/5wzkisloO4s+f8lr/IQR5ZSXCOps72QuE6aDte/ByMJhVDD4SOQV+AYGPjCt0TLLjPamgUsEjdhG1iCqWrwSbGinppSmzpUd6EWubXxG38GcxfcRQgwqsUiaTKx7C6pJNUPnJnRKWw2UBMTsNoLj3P5IAt8I8E6d91P2aUPOQ948kAAAS4/KRbnEU/kTFDc7drNRWLopmYgWhSj3WQqcWvVFlMAVQnlweQaThi7vSz/NI54ItMP/3bur7NrH8hcM/dxIPmt/Q7VKFkKb2llxYBc7WpeBlBtEy0TpT313sf1Y3llfu0QHTfm9PYegllltVVS87TDSRsRef37m3u86r9BehKVFEQnW+197emoYU2HsJiUgDQTfWeotvqVVRPfKXQwybJncfTVE/R4PqDQ+cNkl4iic8lffGrnp/7H0p0wl4exXO71G+QC2Rb/nPwgLy9K4mFy+3IEPY3ZC+G7YsNVearSW9Cn8QXs2ghXCAJMTi778zcIzIGbyEXjV/kg9vqtv3EIVfL3R1UHFrYbDtqKdTHr2YwT2cEgi/6AzXDJHy2oEj5BWWDZcYqH16hnNtq5nRkQhiHWS+0tygYAzGAG6VW+xIhlezpL4+8ZEkG4eRdHXv9MJeq2TDu9noYQFMRcQuskeev36bCxgOYPdXOLoeHbEsqLgMZNNCo0weHzgzgcSDLLAAAs0bDiUaZ9nBx0l8ztd71Nsc+ew6bHBOaE7gowI47h/0BgfvufnARDA6+8NLSo6R3dcCNIeGyob1M/w9iGzk0ICHzmou6NkkdsebLPS8z9p3RPrQoKSC7t6iHuXd0KzfeDmxNq8TNhHIxQVcZ9zfasuErEU0kvRCviPG9+oC+PDUmAYcc+5Mf6SZWYfoBfAiGN80W8Xw2dhZxNdY5rraaVONfUnjIbyimpP8W7iorBiKhSGdjbvQicxpDBEUnKjTomV6Ii9J5Okv1cZnnzzQwNaPErRBUo0YfLM1f9SfXdQ/AFMETgOADCCgZlbt5BK4FLTranFrJQAAJkpCZA9giyzr47M9upjVIorzq3/doV0QxtN1d9sfT/ZWBaMszh6SN42ESXQ5QPJBUvygoeJbjuXNBEMmy0j+JD3Mlq+lgFgDP6ho6vf09rRclfG2KHfZ5SpfE5rIdM75zcwNenHd93NHF3jooab5XBKPOvStwbeNHG8Z/yc/TrjdZvUw+xjixzVYjlfM1NrHd8Oh7e/fznzwNNbd/oy8qrPgCGOkRSzdyzaRkRroFikSj9Jon1ooKe40ONB36omrqmR65oLS/UclrXHADCJivrd0MLb2DXLZIgk1KM1m7e6k4R2iCA23+ixuVxny3FCcOmrPaAV5dNYOZnrzMI0mmM81y1oQRBlTDkTGorPVNuz3JaoOA1NJqHLqVvUfsSKzk/6vAkzD+9tp6//KDOTQfiPgdTJ0or2duOlWCq91ESJ0uZaM1GMFqMn2J5BhGXkRCvEX3VCul1uo57dVQq4sWbxbSSglAr16hMajAqMRmSg9E0Mp523yzIDHqs5M6STNIW2n2VjrCUgkcW7FgUoTaVgOJkBsXlyKxE59tdAUajNOHTvmDIjDRi+QnvSLk+0aDfjQKRj3opuFrnDa8mooAVhzCB/lR6kqK0BZTxoKop+TJNuc6Vl2KupN+Yp77B7447UHSCrvbOA/qI2UkFNZVdA+atsGecVVcPLiXnYuR1Rx5GNw1jfZcT9+bQNYh+p7nH+mL5pHrnIoWSan97JhWroMSo9SjAcTCTIqc2mAAV7qJQCVnwGkyLuAHjeiV8fHGBBpMt6a58zJqyj65Wrv5qVaXJyi3AFaVyLS2IXs+RHt3K6EL3Rca0LFrkhQfWzGAaBrcevyHvzU+lx/lRJjjZLhbzjegn0u2PE2V3hvfEnSOKMNT8HB8A3fFYt4u/Q/6KsFzdyHATDkPsyO85/KbYtimm/N29uDxHGJZeugXMsd4GYbuuOaTvH2/ztkpFAMDCmLmpn3iIDp6XnLJ5Bc9EkcDQ4E5CQ+j1BEeWyCp/+uoTjNa0WilBKJdKkI5Solb7MF1n1RuD+wMlFhxAerKQF7hHXx2MAAqUMS+7t5579jgAC8rF37oZCNW7jR1aWK47ji3I68UM7v0NZ16vBd79XGTEW4Td/ZT+PXwFg3zmBpDcmICAivrAXJ3mTb01rDO3/CZGnjfK2bNKvBnHZKOoR7dXR+zNkbFaTiXdkEDVs3wrXwiLrvIXcywsfJbIqz73vBfNspKxYjPVvPi/ouK0MeJm4+QDidcqPL7spYhNAo6HAW4te3dK2vhEWzg20zitWVi6EAo2d/RVywTxnlFprrnntpUoty+4qIg1VEaD8Vk3DOQPy7DvbRC3zwWgdBbe0N/vrrKxrFj5NjiBNt9iO+0TfH0XCLPw/flOv75I6aEIr2BYWq5gd+UsKeLnvmi7nwXc5NvCwg2Uz/ku+CTPN1wRwotWbMBokr3ls3snphSS8fX3hL5fVcNyluMd/RNiwaiIlnfGOFrdVx305wwN3+0GzdBcbN8o1xRvJTp1YFzqf1qC4q+2n2NjGdGFNeJrevOTnLBmyW9ASe6mMiVM8MmqUdO/7TFg/sckaW4QQIhOIlwJgLlELnX1AA4vEYlNGYmZPPF8FkPwEG8RPzOR3Fg08bVZ4QiHJ91YWiJkb1LlhHghTv20V2PfQLtm7nEmT19NmHdVjqPvX4nvMo0yyIvix15Chqmhx+weil2Z5cUMazHGxkoNId/88A+pMBun3tgWsq7vErL77wZ2tc9UIxyTPWMOO+BOMa2zAOL5Ue7HSB/N164/uL/0OGyiN9qbMg2v+PyEvlBRtPcvcqL3bL6eCoMtqSBbo8IuAevPKlfn8+jeUvw9ZDSuvHyYcXaiC26EU+hBfdJQShAWhNiXJUZDPtenP44cwf28LLhanahqDppbOi6UfLulgwiJjKPWz8Jtg/0ZpOQzvYjz9ykBrhe59u5G4TzgGDOyQoHN0uO9DH4yz41uUmG2rsoqlHbGpT7UXkH+OaFSKreL7IVBx+Tf7cKFnvqBfE6qkkUL8cH2gSHnru2mps13tc2kox12XJuZVNLkd8h0saK2PgToBGghqv7P6OrfTp59H8tBWXj6KJTKnQHVr9sLxTZgs+z2kw59d51o+zmurzNyGo3Kl5Q1ZBOZFCwa9P1ggOT1jhwSCSpg/VWlcfmVO9Z5DuvdZ4z1fUreKdW8xXJpkh9BAH2gxfSl1t/C+zht4h9GL0xslEUQ3Gtm4dP1LB7FOdm4F1Jyp8gBhBr/QMirj+m5nsnuGzwFlZ6ajNteMejxM9uN75yKYSsDXPil+E9/yU8rRQNjKA7PeH+LkyrkuWPoOqCdcym4XmvMoHscWvGvM1A7rzVhTe7P6RELx/HrWUcwugK3hKbsl+aGf2wKwOLh39K1ZdfafZztlH0cMgaD2fivMb0IlqEyN5YkvcWTn3UwKB9kQcIiGu2uMeARKJWOLFhb610JAp2DFTNYEOvcpBo6MHYaU1crfIVGjkT9v9zhmj6z0DVfirCFcy7y6eOtmWGVXPyI5a33VhfKEfQ27Gg8+mWBM4MtD3Xy8AAEHdDIUKUSKDIvZD3WymCnZ/vhg8C6SUDqpMseLTbIKN1W1+qfz0sVc5DuYBGzeUC4aVMFfXrJQOe0LgDQUBuP6DuoXY5EpcbGxhXO67C3UvkMs1s8CccHugA2ZxnTi5o/WRDkxtG0pUAMDPaBgIaCKZipxvlVZPbdLzjlFzw0Sq3YEk1jq3acUYM5FpcLG8zcTIjbu7bTr4Xpy2KDlyQj1hG5RkskerHk60FPaXAQ+oTWtSlEVtHzmWFVf6ptgcvYEzK/b7HpDUkkmPalP4RYKvlHSMIkBn5fw69eJ4Ozh2N2F/u9f9x2/wazcoLZfYwsL/Bx/fG2BV56FPWhfeIECpDdEIVPvyDPKkZQ76zxmefKke7bFBjkFD3R+SqUpALBxXo4HG0S0H4zgwW7UeyjMZNnOx/q94FLKN5TK4vJCy8c3aQ8b8NorFBUBDrqCMw1IOoza5zaAdh4WwQ9ik89bZ4d3AAWnPqMJwAD3oj3e0nlTogAFCBmjFI/SSns9PAk/ESvuHMDJibYFdYTlYVrWFTkSzDjMBriLPUsnZnNqFX+tS6940WUNtsrkx+reVBXAFSt60dXQKGup/dBGnEvWkAO63/2i8Pzp9IKneGD6UhR7vEeqkROhC9k2qYc5tUTTFEDcVv1tiBUmYUPFQBpIV2OEN+RET18ra9dYxXVhZAiFr4m5bxAUCUZmZn5OhpmCDawKu3pPYZ0o2sL1bOBrJ7o8sKGEU7y40MtVRW9/N+WpcWl7de+F1KQAbnxnl3khUOfVFA0eF1qksx0eXqjAIMtftsLBBWNnJCsEIGKsc+2ERP8HRKKIRzGh9gMip3ZUrMA/YLXv6xilZWEfFNzvPDNoxhJrRtAi7TRQtV+mA2Ouw+EPT++6Mbx4jxfWEc0neqnmdrLdkSqTz49i0mUtx0fihX2dPR5kEkTJYomgXx+0AjzQBO5oXAGm7mhD2Jvv1usTM9X8Flw9xmCFnzw5JzLF9MqMLFvSGRQP7G2JjoFeyPdfq/WpJ3FNbXPpJCJXhRPYz0vCb3dj3ZVj8yXhuDIJaP3JIYz3rcFUOiz0TImyh2rBkvEcoVe4MJKOR/R0MKUJkMjM3NvJnQDBCJGUBGmcdRezeua/fYdb8yhVKXsF3+wCPUT17DBqL1RaO7TXl/tQxLXV6CkUFHJQqGg0aruPJtOlNZaP3V0KqoHDzDYuXAI61l9iO/XFFEItJ8tw7NdVf4c/sniJnMfUc0hweDYF695NtL4ug9wRMPy6W0rdqyE81DUVFHdg4qCcbccGWQ+yLcpcML4MOeTC4aq6Hv0Vl8sddgagYtmFRaSSoVIF4mRwt49atC2UczR+8nfLwJ2qi3sRoUnSp56BEVcA/A9Xp0IgINR2nXgMiK9PcchbskF0fEQT41FTfiarBhhhgVT5vJ8x7gOK8qhhTv6xmoc2mE4myFwflmTv3XGEmgs1ZVdAqK7ENGPM5/ambohsZBVVjqbMkEOPrYz4Wo+1p7kNj7/DCtNRIeU4bcPWK8mulD69dHwl7s2LstqMVqFlpDRYm/Yonmcs0xDylUoVzPER7v4qlxyC7XlJB1hA+6oYVTvaRr4JiwXMoVutoCswRrFJNteQIT7rrBKypHkfpq16SxDHHlmBLC7H6VrY8XQD1ffgZ/U7NGgqQHjfLPTXkWH+1nylPnSAEHV2h3HyFzc+3x0KiQuAAr9qgEbJu6T0PdKOhQVwqxT5xB531/UeGtZTo9W1nhesa8WODFnD4PedLclxZqPKFIpMSXa9MXy5oqyOO9R2CH0UURpMzuSjiL7mbRh1Oayu4PpDhJzBBpzYY0wDvjlnC7v+qTjPu4tWZuQz3LdoS5Myng011cFy3pnmccp0dJzgsWn8y8t8dt0aY6t2eX8PQShNG2ZOMAQfbtRp+QA3m9BLYqa4w0LiWfsm9pp92jG4MZXOXnGX3oQG+LfQ/OP12MoxOESpIvQj+fMf7w+zjH9Oro+iu9Z9BPBJQ4uuv88UbuAX0P04EeEklpAQNdCrB/sZtWqAozP0ua1FiDPDyJD3AyrXcW9R6l0Sh4IYuOyPzqner1+Hv8WTwaPz/3ojH8R58qUfMKmfF93gYcmC2MobMQT7h5O8KjxvEyRSggjy2Y/r5lAQsM2WkP0Ql2neKO8wGmtYuGU2avcuSbV83q8S1XomUSIjk8mRLDxjwCBXe7IIPBAf7ItLxEEINBwOr3HIhJm9WwBErq4Xr+vb8cOWkOU4MlrXENNBDj83r6pHuC8DKEl+zBh7NGXqBLQ/y8skg6pfgCBSffRpc5CMxM+Jths+K/F8DtCvvTEQTjdISBWRmLchYnZNzoo+pwJatnO0Owi4/1uyZQbrFwLNzfE1GlVoeAwAEuQdpJl7A8SjHS4/NA5t1xWMZw8fENhDttrKgwZPQBQvLTzKkSaC4xm+kpe/OVY80N+TJf66HSJwlYlRlboMxJkvqP9yjAhsGRItxA0YucXJs7vavbEuvlmzwHqAxCvQTK+fNvg1bVgvaw35L+tSdfyrOfDKOE7BwvQy+yUs688Tvf1zlJgQWak5jQZsehWPAi84N7sdg+FRu+/NcDuPMQzuiFmHCVeqjX7Dck8vl16m3EOOl7X79SXcJpeGQsBJo9FBeu8bBqvgxP3e+w9CnMmbMDXJPxUnULvx+6e66d72uKqHlSYdMrkrcTvV8Qq4lPtUtl9UfAKeLuCU75RHV+qearzx93ZgHwg6axjBb0yk/FaNmNgtN3ZMzHWoomXP5F16o2RKMujPlOGn9qyj/OKfcpA7gBSCZD58ncWUxt/oBG9hCf/XUoszjgdaA3kjQjK2zdsOLSHO9UQAnL5D55gBq+gsI6i223qQu3xvV//iopCGFyxzbmbc2hrJDCia/C0Q0Sj+qEaGkMOUcbelDaW9MP7y23SXBHgb86gTIxB8xSJGXztlSF91SRguRRJoL26kvoNKH08qnZF/NDKb1Qdz1zvkbb02d9pE0bYpHN5IAgIGr5nodMLtj4bg+1pb9i+z9qia3prAZg3ZiO96cKRjU4OhN48HMKJ0OvENmYjUDENEVirTob2A5ZnaTIkQD4lapxTHO2pxAUZQsnA21EjJnN+gV2ovp/oc27QAJICm+/7XslewSXr0G8091xZJnI818JHsbKSUU8QvAN97Y/P483bzejcPKSQYDd9lRClE3MqqjbFw2ii1s7nAS4F4Jz0YIvv/l14zmN8HEvaQjxLlUrJxDqc/lNe6/X77o8Y9dErNI9E3HvUwbhkfGM9JzRl2eMRGdy3tRKmNM9xZY2d8Th8E4fir7uOQCNvI36Br47lkoKw/q5T2MX113I/XcjK2FGpVPSmgzpMWrTgGFxt10sMPk4z+wz5jrAqULX2q4xP6WBnGy+k/nGy+v/PIq20J0c46P2z35QKnYpRc6eCbgsTqMoCRZZsbzbNtcDvTqhz7TyfAHCTg4aFfTKBj6vMO/AqasKOb+BjH1HzJlWTApUnuGtLOoQTkk1/xGzq0gwHsCu+YldXIAVPudlRxaMlrJ2YYQaAkZbTRTR/MMaQgbOux4SlG+RKh9r744Pk5qu5bkEKmpBOEkKvInsJFWmF0+D+zEN6ULmOaTtLOHr1D/S1rsp4a45gsnYZpyeaZLDSZaGktlK3ADLZW/P7wtGeqKdnr/BZ3u0BRUp/AmX0/IrQ3lmFlKscxjSCARNSFUurUH81kUvZXnpO1npi/6/ct3ijehveVHILLHWWJuY/XYIm8UEF0pKjveZfUnAAANLBi5J5F1ua39GPVeAY/tCXj4h2hWNIYdowaAmXA6d9wgOpUSV6ohRy32vqVruziNFRspY9ERHaISJkRsgapg5nEAjuNaXzB9TE73xGVZ2uwn4Krkb3hCiX+FmPmx+itp2ydvOMbZJ1SBqC5rIzlPlWROyjxZdDrr7OUIywLExOoAuvxWeGvWBpf9EFIvh5LNWayaMOFmwrJjY32j9rzer44cy93TItfEt5G6pa7ASFa2PH0fIdOTDxx8ysoJ7x22hnxHi7NO6bptDllHmmFiBj/lhtgA3XQti9MXIaOHKeMXllkRUz6E4zt6WgFkA6Gf7Hkl07jj+OQPJ06gwa9WHWUABCaV5IM4hDZX25B33IGxDyu3k2iOYFZV1Hmhb0NPLuJ85E6CL9QmGFqGQPDwOqPwB22x50CH/26hwogvfYUFFDNsrXfiHUrEdvK8EUdpkBL1NlgKlCaM2YSjYGSz7RwLgrqUYLc1lsbaF6qW9iAXFuKlXrNYM0NXk3JYEUsotaiibVpaGQXWNrx77Ew+wRxLyTJr5EvcvjaPU9a7Ckgy4lvb5CC2mHmp1wf/I2xPRkEB9GdvDHodguwDAZGTXoF4Hp3TR2TfxqCf+5afJg2aSTxnLoqNCqU4QqoGQx7Q7oSPuOCVtRxS5UFgKoJS1LI2gI/QkN9DbnM6c4rFNP2aK+Pm53CDyNCVFgBNGzisvkBUY1qoHoF9qUaaikBjIFEHq8QFwDvSMQ/pdchOAwn/QM2lvQnXZ0UcbrG2siqJmTxipTVCxYcOOarEJFIDNiO+L5fPr0+REwl83P/7ZhDjbvOdMRF4jTHAFM5obpdWDMCTJdU9CJU2df6ly4Q7pLUSskg4ViGQmX5TsvDv/e4xB+qYP7RB+R3bN9hdjfHlZwHB9MLemT2hjYGvXWUb5BeF16iARYMTIRsY9ZDM0IZdSYkNGsYPJQt0hXxd0WrCo3TFZ0HweLNv0KkORXclHmjjzQ6wRAaO4N+cwTbNzKVAIvTrZLQYC8Gk7kscjKifSCbJymt1eyLQyg57Ol9FxJ/Rfn4pYxv7FaxGPLG9L9RsqG0vHrs9nMikMNltb3bOabFUjbvBWO94prhFjdDUAtFl20a97JZ/YQwZGtefpCYbc2seLVwVzeJ/YSVzdUeylJLV16oX9J090Nk62a6m0iHICAKsHg+Y+Ic6BwFYFWDvvat8ZLMXUIsMu8JyWg/0w28w0e9z2YfmAAgoMmmB6EEbmxjIsow4/Vpeix84MOEROzGYC43B22n+k80pE4aAQOiXKQVKOMez0pq+k3Z+4oz7/67BxyxT0SYxmRbZlTKpuE/cNyqej92oNGn8+3uPfv4oUKVDwfkJlLUc/En2yjFiz9oEP0IQGo4rU45ot3GV/OqK8ItVVpIEOXR4/WH8EP8uHTo/L+TAdMY21OTGNGTV5pIoZe0Fia5+QZz3f4+LN3BdjTZ8tNcWJrYcQeTgqG3+8LdhOef33/JAkxa3dJhZFCMhDvRNetPzNxjIW5PQbOo740P7CFHdoPTkXSpMHxnCapOfJuhmT1nfgrV2Y8HFHIQZkS4Gw8pbynrGGRESJNZT7mbbulkYxzVo+51FqOFgIRgf4hQ+NIOhshi+Ej1HOGS3nB15kKbsYHfgSVk2iP/yKj6RQB4+7wrUUOj0rNV3iYopA650ZHo2dSRRWwj0PW+etOkWsBuoAKSsM0vCsfUyNBURNq9IUM3rX4AzSYS3KNPeY53+qK507vmdCryS2c5YQlLMclgwblUJkNky51iDuBv/bJOPFxlCHGkstKzpUoVIudKLUB+Ee60B9kXOp1maj7PcVkDCbbPx8r/gryIUC44Hl2glsxy5G4+ELVuYQdySyKzSsCuKUz/rXv+DoOe0qWsUlAq8QYIx6VrHEwYcgzSQTupTRTqIS8Aq6SX8lb/N0/Hk4OyxR17aTB/4dqIVYrfZrKfSxCrHrgsNEuQYyianIue7aEdwBxzxTwnUZIEScLHkWvpkztbbLCme4+ebO7xFkNcsy7YG/w+RXzfxDQpoiXhwmZ7Oe82gnS8ftXQsHzRW0YShnu3Vk5kWLM2MAjk9lgVAdjH/BaGB2tZc0KfAROEFOrPwroQANAZamlHQkqmrEnTTXRJ+OEGECPlTH2QGF4TF5Hmtb5ptdTti26vyOIL3SWd6GwthqCxXyEw1Y7C+US/ZUAgHDnKnPYZMh6tf9pmlFU7qSlrRjavKHVstQ040pgjOthASBJOrYEvuHfhjXaILZfkzBA+1zGDyWb+Wm2UFR9E0RddN+xpU0T7EkVbZvd4m2Gvwb8tTyi9BDcKoLKSdjxbDpjNt0p3vxTLj94mxzW0Aclf7iMOWKt+vS0nUj5vOEqaT8GleNA8TtgnYBG4eEav8rr2ZfU296Mv8ZgzTsLx2I+wFShKuP2VkcFPIKvOt2dGXaVN2g93DgOipAIhB7/gxVPF0dLRAKvQHUxNb3lDXnC7xsFONXapowiwIXrwpmgu1gzpJlsbrZBTtUewwuUsJU1fK8ziRbtZP6InZa61tA5ibA/hM2/SOqQscvunYL9LmJj8nVeBFQRYoB2wRJttSFdsSRB1oGuNhxzA90HQb4yZk35wV3+8eHtddut/SKz0aLVOyYCFrQ6QACn+QksLqH7Xp446qvOhDqt/YBbhlP72xr2YPCXDigD6WsUBt93mZrxjFbgR4f+VH1y7r8e/GVAp6XlSx7UaC4P27ZGt4J1Sr/cZr/gpcZUjx3oxbSawmHc8T9gtO/e2KlyzGd5EVHIT8QIy+jeFdfN8jJ4dx62ASdOXcRVzh3sZF5roqyJd6mLauJrOsEzk/5f3Yt4675rN22Q97WVZoxInuQDYQ2EC2qZWRolODMY2s4OR3RmVpKYgTpBGImDVpDA1SYzHaWXsZcGyqC8H4bmc92tsd4DKrV3Mr5ssWyzSAp8VUYYFQHz0ZWV569uEja3mPmWmaGXuA2qANeUzD5JQeSBKhMUoTyytMWP2LwjpXSCGBSgKziktZIqXE7mMRObvjNJ5t9eWCGYpaFmVKcnpfZPpar0JG7Db2suyYnB3RVkcNLZiWbfwRxoVQoI+l0KlnoLSo8nOLeWIIMhNrEp74ptcAw0IBlj2GcdpFmVXoWe2vomswweJWdNeHIMeQP5QxZJAnRJ98CKzq9EkTBWV6gZ3DqHkuoAAGRLps3kFXcte1CQgmKqHaTTrxsuG0wSILfLEhzD5d+PWkEfponesohT77E3hP7IOM7We2NG7PDXULhOHTvkquDePVTS8J6buvoqoOMg4Koegvo1zcYpK7V45cAs7dC4QW0XQssOGNdAIfkjeViZcGdvF2OKZRZCccTiKMPcmKjlF0TzB4yFGfI/Q65Mcwn0deWaOZMxgkrpu4PgGoZalTBsux4bzbKgM4NeREPA2eHK3LU+yRKclLr0WvsMRPvR3lmGFd5DgLEgBoQFhR/tYDSz8Yd7rSFgeGezh13JiRAOKIRBzlSEWxTYugHkAWrgpFaVGoQPDww+sTAg/GmNMpFQbl/Kw07Y+xvRC+DpL4pFGV5xgIPi4t7FCslhkl3ZqOEQMw4k4g9Se1XIwkjfWIkxPa/E+/6W4Rs4JuHDOCiKrWXAdCgvRIMs3ZU6qbQkadKZRO9MebOcYEYcZPYpYxdVspXNkoQF10xSEXyc1kZIA8UMPMAQMEIXUzQmYA3XXntyzq5IC1kkAmgZyXYev1yvHYsuw+2DS39nZyD/NOV3DnkVSg+HkpPO2ra3qYxv0dHZWHqEbObk6fZvrMwvoapKiP1tDdwcNhS97+4qHAiC7YvDjWNS/YH+H5G6AXici9zRu5tVpNhEUFIdPjnJVXB9QY/qJxuD+JTucBCSv3iMuA5soHSm3Jla6GGyKQuTRZkxuDbn9R4NzvC+o49k2iAsBB7eJoaKANrm6peSCvuYp+aSKRLpNnxpZtYvyacLB4veArmUg3Hk7BO4RM+PUXMyNZklVfLMvLJlHUqmlWZP9iqdDNQzUAhrrKX0dM/JL8Yyo+nj2BXrAxsrsnT4vFccWrcdgNJtLSKC7KWgAApX/359EUcvUvW68sDxGBlcclDpOygHWUG5mPPNdoHm1pWCJ4pyYuaOfrdX6bLlzDcJ3rNxG+dwwpN/517RaRzUwWRlRjsQQWj969aMskcj9JcLpPs779T0TD+/RhJrBNwCmsFXkM2BBLXeTD2LhltqF/TinZ8enYsPlGjgUSOiOG10khEyBaxbkBzkNjnKCR7YzfY55ZZSUd6V/pRBqFj4Y7aAAaJPykAnFcTxl2GGt046FGn3oebFQLfh1huj6JGFr6JozqXXK41cLJ/7Lcf7BC88J4Yuj0gbdKnGzfNFU66ZUEkkrHgcOqLKzIcjzH/wVs3+wCHsVZhv1C5IxRccZ5hrodQMTPEUUx+Da+8MGUPhwgtjAQKsxBCabSHqXfBrd3im1e6wbh2W9mPGy4f3j3UIVMKBDq4XK1B3Uu+9PurtMODG+arjuqNE30vOYWwBB8eXSoolouUv5ansOJAZAORdyKaaB5HmEmODA5YGqJ184MUtAmmdCJJIS1uqy0czB1Oj8uaLBDTFOwuQa/2bkk8JZrlCxXrvCTVjcrKAriJJSLttzuujoFAt1hbQfk+AAJKPIHqDjIeyH6+FH/FrVxiIPJtq8aUuhkeJ+zTw/ImT5uK1ywWpzsfJn0oE9QG8UF2cHCAABsZCarA1vgh6/iG0hQY8vi765HNaPxrx6Xfz86KIht7CcqtMkpYUujCZn8x9zuo5OZrdWfAGyb3NYOU0nqakaqmfp28m5Ne1FTZKdXCqKq6fImcFOh7/rU9m20x0MBoU/skqOEP1PPXrgMLawMT3XtZAkgj/tIAUoXIDh5l8+91FtitMFMWS3I/h/pdeRn3i6H2mtMUWxVi9DxBVmwNrZmjoRGbN1fmw1GmUQDGUEokFhsZgBlq9PSJIUR3wAJTVDZArbF9E9wPJn1CdTmVjCoe2rFvM536RPLcAMB2fJHVIJ4XQGhoCx8o+XekMtsq9xEJh2qqIfutMbbAAFUwqI1d8Fc7aYA2AhNU5b3PoqfEUjn9VyRD//Z4n9MRpfTVb5EabaeuXxQp9zEAPYG7dMtFn8A5ZOvB+Hh1li3iTGBhrRWCkX8Nwdxth78Qypuio654FicLbVKjDrIgNVJjG0EoYotJezThtf4Wnqcars/JpYv9IdOWyjZPVsDwbnWWwAttK2NiH66BVjL4yKnxa8Gwg7PsxYAE/YyH0OHMVuywbKGM4NyhjrHwEObUvbYTlLirt/eUYqaNl/6uOt/GPwKgIRVFikkagsjHVpJVGQLD0H4B3JBGfKXtuCfciUrYyM8MpSdoOllWkulhH3fVvXResL7hN2EmIqo4orAtX6WVQBxhSvdKoRlt8DyffwacFOtEpBUhG637YkX2VmTi1nkWcblFERn//FVdhSRroXB/Z7IcXuG92kLDj+s9x3aNh31AeHW7hJ+WLXDC3urch7OwBY1JiDGYRR//5yUyVF8kXkJ/2f+PmPefyLwavkgXw+BI0nbUUgDvHbtEw4cc/M8UlNM1dk0xZUZ5vEAbAkHI1sgusP2NlVgWtoII+WRseBV0eMftu7SgX0qxDtRIcgDEZaet/4pbNUUl+omSkZ0BU4YnWoXaIbdDMbItCGe4gER7Oy2tMYxLP68PV7TdZg6ut3ogOBLfz6/6Rc3h5nRAc2h08UHog0KFPyVA7VEo1RqIx/wlYPPjrFuOBJhYXjzG0P/vX2wR1k0r1wT+1aCG5JD+mquZqVBs0y6ho4lyArQhuN7kPuTNjcelirynQ2bFTFi1cIE7cMo9Xdhuo3l1QSez0ct7QsOWtqUeXzjXqyzjthKm1AY1DdSlYCt1IFcDFMxZ3s6wABF7lizHS30xSmZfs0bV37fdktkZawMqaqjSc0rvpvBKr8rFZhWnJRIFhEJo/c1S64kJujsnmE108ZokRk9B+JTZDf2/xZg40G6vD9YDboi2unTWQSAQL6CjygwCniJVTUO0EbI/Qb30K+cFmUhoO/K4jLrh7FkT+7ZRg40ivjjieAxebQKm49OTfIqejj8bGVH8hMX1yvnkzPAAGXsVpq3/CXlNqPqfV+OTnah3wAZUmHQ7AAJmQbXfeTWPRjbYjhqfWH6S06yoCzmtvGvYQKRUVCyShK160jFPbw9aGvRsouEAAcAzEnOF9GW1HqibIfn6xHRm8SRRedjv1vKOsFt/NTem63cc772GeVmHIZC6BaK1mU9Mw7lCFwTJaCQXXjF+1iDzuTgWKSpOCj+2972/AJ3UMDYw52TiFS8ezOhmcpwCIImlhk3WElDxlzfJOvnKf6eyML8a/vlEzB5T+q6d126ekEOESsRjDltY/n6voKPdf3nN747ivcwZWzlD5rKtjcBkmzmTpjSK0iIzqKdimKGUty5R9MGi+3tGFEvwWVJpDyEHgye0YBdqEm0ZLqsW4+21TKuRK2kp+0gLmpj3Q0/r4zsNEeyMF169ySLWjkZ91TXXBq5WqGPPQyEscHNB1UVAKHyqcgOIYBfMv1diGHe49KaQJRrYicluqWQpBIho4DMajQe8bCsaT4TWQ9qxPR0FaHSfkq3dIzFT5MARcAlgx8A1n331zxV1D7Ct0giNNBuuwNahvZ7P4GCL+lSpL5lf7sgiKwMzeS4cpbB1ufYwPh+50DEqzm6eea/LO4kVZleol32b+T1N/JVVeF2EMA/ZT3MKQVjAAGkSIA4EvuQpTJxIAnN6hQ0yus1KLZMafnnT/Ic8IusPBKvTdMVZqv3YN9rPOEKC9BMXfs+MAE5G59mSNRYvrB/y2fGBLQHjruHA6adbmnMAWlNwv3GA6jYjRd3YlgBXsH/zcBk1P2ANaHfSXbDqs8vRvp3FoPXG9kFloMPbAIziosl3O0L3lPxjiR3OdDIYizdLYM52ujJAW3n04ZHVAXmICiRIiclwwDcO0mZOyNXwHEoVYUJxyYQZWSK14o7OWvBvabb2OOfb/TR61NDQB1iGITDlUlrWzcYoE76yB6dS5NZqdRQ1teyI9AOjIrrRmy4YDNmMv2vh/NezaFuhx1xQ/lq2tcuIEk03hKoZtdembZx7uiScNGYA8ADMU5cyHdnUkMiAIB+/R/QfsDS1RxqCJPnRBuImdh3gzUOcSZBjZ+kbp152/pxYHUyoUh8z8nWFhypNdH986BUkftmqcf46NbrxdcXvG0xoZjlX9dY5KqwVGVDHIAk+d4w0o9YeJxONMgw57nconr2a9BfO3aawA/NGSu98xEwD+E5co5aTCAQA6/CV4+20BTtowAgpNWO03JgMfo5Ngn9WQeaaFLaGTazXr8pC/dYjgrozyh5kL4bUFk/dgysll3/i2pTiXNLzvfkuV0sC7PS5ZEReYMaKT40QMM2HsVyoWgJ7dNGTEhkNVtiZ5dykheJsvsV5/3InjACo8tNHnx2iY2TZ1WAuqzy2s3BJLqX4qzd1stOr9OX5qaMjaCluPOLLVOjtVJWqcFx/yN+c7bdt9U9ofybMFFwcDQEJaL4/cY7Muj6RMFrQEs4UQ3OF6wBYQD5pgqsGmY9RgIqHTLMOjAwg+blAIzSXXZvjZgfHHHM1c/gNi0Yw1OKAgqThUQeEoLk7Ssrr1Xfi3Sw8ms+Tf1VI3v69CMeM9LXHttzo6q7QC/SVVqgMx4B62XoP270a1tzz/8/rXDX8DzWxGUOLUCk/Md4rDPsFRDXUkR5OaQo+oN+gjDMSvXXFZqu9v1ZWnVrBzRf/SLoOHhBDV1by0l0tR8VJmtIfs7CwjvSrW2CyUf08qIPJq3bWwY8BJsXWeYJH8ux1nHv2lPErPlfe4yaIFsKNUULJVuVbqYeCPdqoGjwklP1um0phfItNwRnjNoQHRJD+JFXb/wP1pckpPmAEBkOaaSGa4NDdlXeDJP98uUr0WQxSaJnU5m3vLSTUbrIp7ktUjfPwGKh6oI8HbCa9gida9Y9msKSjofoz2BTk/dBYjK6X3bzVQei3cG1Hdq6Rm1SxDG0NnKF6MQ1TVSYxtBEL+4mrgcSFS6VqP5C7tu2ZFboMdvjuJQdbCQTw45WTagEBkuPWEZkTUIxkkihSdwrlSNYEC2qZ8QDuXLqQ8GGns9zu0P0TDs1Ccr20eVVD7m+GP5fWNYyg7s6FgPlpHkb20iNY/hjXrxnETKyzJOG9jmO67eEArcAuFIXVa5RwpdJ06fQOTFnEzX/mUngO536BhX5AicUYinJWAojeQU6ml61QZKxIy7GlyXc6Z2ZyVuCqRdIH49xsT8qeDQ/V3RH7OID6Q9YDInNK8Nnp1pXSn5KA31xD+9D2mTS9HJMRwGYPuP/S4CY0LyHbzsr3040zcUp5RUKpU9X0fy3TXYbpfzsBIxevBEANHDw7jp0XKlp8o6gAv9hiP5xJM1FNSwBs+QeqEkCyudSizi46Die65oUznNOwhc9w9XORJoNBqJcpvkA9oM7lGlCoIBBA1t6a+CgHcpkwBHnsqUvX1dj3VtTxw5acts7ywZEP69W00jF1FDnnS/uOqAEKm19upUv6Q7ddHHurjHT9FwItkCeVs76EfZIj83JF716WSJqzLieVnFp7FGrDnUo4FHgkJnlXyzcevXuj3f3R0hiV8yVZAeMhnwdMVrYcRTMVP3EURaNwOm6PeGa2LT/Mke+wB2AiLv7obwwv2kmJQoXih9DcWUFjFkqBT4tBAWBH3Tw5iSkpjuUDqBJj7K7X3P89a24Vm/OXJHvpDykdvzIgAQAsciVXfjiXW0ZHQhmEFvK5+PTxHmOlzucuueXV69FlydPxBuJm6j26nN0UgACrPsrmyn9Np7ZabdAFfIBSCxKP1cYlDVwVnkEKOEkbHICrfXz0tw4+yqih1mH6AXhAC2wNFpMSBTrajFIHDkFvMExdvlxVqOhsl1xbyHN8sC6Bi+fxMoAcNMt+J5A2I3OXjd/BAvbBzvdqOwWsfTaVyseDsN1/Dcg6CSJo3G6OZHr3Y7R7LKMhqS1jm7URFrmoPJF4oJivkIem4reIy/SWUFYmnj/kKPiSQpwoXD+L0Vo4mkaw4M1zMbUEGQA7nGM8WKRZ0PrTIGCqAiZUYKpjuzeALZwLMjwOb7vrfnXL9vJWJMo/c2nq5vmo7gALIQ4DqxHXp/80qCd0dJTQvlofZUto0J9J7hUep6vq8vnJWni7sJQso8wsQ4jW1y9DGiLSgah2lUV1rYBirz1Xpk9QUv7DhUdCu0Xs2+R5jWhNIyTd0V4hciBaNcFVGLCgi2QVrmgLAmBAZ+nJan/DlDICzIAUTW3j+HQPWg3TyfZ/DAxOf7oSNvAq9MZ9qSnTeI+1dgCWe04P5hCdxmHjnTf3Arqo8AASc6Z5AIYAISsCE+G/cahlixqwZiHGr8mvc69CfvkAdlEvVA72EXTzH+EcJt7a4rpBmW3CVULWMK+Oi6SPeV2W4Nsy1h208Q8ZeUjvcHRpe4KLEcrBGaSv024mEJlix4T51dj3e6NeSXpw1FsGdRKwZu9Y9oNiJDejF7N/fAqlCbBoghwf1m9i29dCSNqMFb+raAAIzpZv7KNQVRY+El2MDhoy5kS9gu1LeSgwzHrG5HB8/4RqNR/WTEdJv111gNHd1EkYrSGt7Q2yAeDBw8hU3BvidXdL8gx1z+cJn2TMp8zFjf1WBJR0YkPexY3RD8VTaA4IMhhl1aNn+uDUnjStyyPI5JbWUfrg3xTpTZb+dfUUhtWGANkJ22M7MlRfezQW4wvKED0R3isnYaGMgLI7sdDOea+0f4GS25NUC9+NIjufh4OMKxD6TV5r1jF2/yxwjo0D30dS15qtQvF8KYBd3cF6KX/uw6XXqwcNB1xLHqgvZBb9SYVbWyIVyLLisNP+hXNpT1hCQ3hpxkHEKeYRMhBEOlXwwdgd1ZB/rLMbRwIcW0KauScvPPb7wb8IauArGuAro/98jCx1ieV3ty3TIPyE6Xb14UYs/W4pp7nBlzl1YaWtUc7jSis0L1TEccdPQfiWffDzGnugcE2ms++E38AP24dbVK2jePyS51bC23gRLholRZZT72/x1/W+VBIJrtiM1An6Ypp0SupaHwGJQWF4ByRcgktFBmQQlH44eFHEwQUj9lkzkRWyNKPPvi2cNo/MA4wiMMBJEsPACiqrksYG/jaku3VmtlyS+NtsG+xsJGn1n/2wwY8CAerFHoeldz7wkXinDXydYeMePqxJPDw+2xPdEiWNG3gN7x0eYlj5y6pw5Z8v8tbnk/DqI48r9Epz1nlOJD4GScdSU46RetNk24LhWZ87SF0Qrsqx08DKVTTMC48CbiD1/asb2DqVFdc9/0EO/jik2hf6hyDKKH7ShDtXJQ8gbRDfCBkDN0Zaru02eBxjnjmm9KP4YM4FIbVPZt0C3ByYv3ATzb8M5ZkMVXAowaC8WBvN9HQ9GGfEuioY0tSqDi6mWW+DS83M99t7H8J8iaiOUSTKOEXt63kq8g38/TjrpgPdM9hCeQ5+JUhw3+YmkCZzCOacaOKEXd62yK0dIkuYpben2q+4Lin/pYX3+PELYIFjOKhNdc21NEVgKAMfAvzQJv10i5k4ycHXnhAAApIVdYAsCXiIOc4w+U2xwlRtaBsBp9KZmPhX+98JdYOKLqRRWFr+RuA9oaGLAB9dx5zpoNGFBesKox6gOtso17WOgtW1sAsgA88f/+Eo4IgBCHnent8AAAwjg20Ot3QD9rKklG9Umoqz6lRBHC7LTLztmkVXzV87Bx+UrxmDJ74XoUtdly3XuRno2KjujnRE0YNb7RbfUxEG37kjnQDBdkTyNYgpqk/EUWtWnq4mdCh0TqsLzeYsz4l0VDGigLuHVfqI8P9NcZJvlyf7JdpGV1UjYneJTlpe7USQtFTeGRDWLNzP5dDwE1e8boUm0j0Od0rL5xDcEJ1tAZYLDy6nHgjjfYDDybQXrYhM9OigeMOGlWE0bYjH5xa9bCDR6sAYwlhd4yTrR/lM/t2yracHJEEI3OBvzcpMYwoWc5SV1Ig8Ii4hPQMp4JcxGqTxrR87MmfEwv2hgjTfvRbp2+cEqvstykzJolWzrGCHf3N0e7+CDt8Ag9eBG3xxfqIt/J6ZGNnbnNNulYcAujJwXQw4BLPnj0IxZkeKPwCIWRnl8qSrJgjkCM6jXmqnASXYew1ygyPMGCVgk5pXJTohhsJYC8l8KxlypjUCxmZLd1QO0SbQqiMaHsM5MEJwDCRQxvttrUAAAOmzoMaVJrcKmzn1D07EopWcuT6w39ndbUuieNg0zhe7rgtSB4Hb2pSgnofIVZoy+kysxfaXWsbmxi5mFMc6xPT5MLLhxsiatDZ4SxBnG4Vtvaw5hz9WGJnoXyLm1gdJHSX/AI2s8gJ5ZxYBQPbM+ZLvY+xHb6ct/9Q05FnsDdiTTQ6Rz71ZMuk/bKicSFGD33mcJbeTMCINYPvMqFgRMSiPg0qqPECsFDtRj/I2rUig2ggc0XQ54nwamzvsh8ZNfhKfFgDMjRQU2HWRkcXMpK4jbwAWgrfGX7vQ9BMyPqm8KYFbrSPUsAwHJ75h0rrxSm/wnJLufEY3Bpyn8v8LOSUrNb/p28uHN1Vy6NkGrlqcdCsNJwvWuTHGtaw2CyIwursml4GmT8pAJxEog772q6LwDn+th8JQXxNv7BroZ/NWAtBI3FNvgnFMDCw4bL/G5P1Mw7VVwG8StxuygijKA73ZDCgkQYRf58lfJegNduB81+TcLV3kJvyeMV9JUlCn+fYe+hxXKWLB/e7DZh6K2fLasGoV7dJh3jymsWoWCA5wTrkhKxxL3sAVqiIUwWnkgQMa30B3PFPLNswlBAFRgyl8PMyNQYw8fWFITuwHQcRT2xqTM1CcuTClEi/WPtcitkLB8U//MWjD61WzptPhLORELUK80qSMJgaZKanNFZHLEto0jLLQGQDQ96Suvtz4asxA64HWR/FJFHCvSjpAzgNGtJKwvxXv7ghLYMTSBth+sf84HDcZowQEdo32SMW2b2Or8uEaMDfQGHgBSPYcxHXouJcTha2VHtr7MpUejuFe1Ti7FPSVw8Ie2/VooRF+BGu1MrmCvE/hLzSRYGqq3SQpHxCfBpaUVMkCmEAKJMO07YYa+1YEzAjYT+1lh2wiPSLZFVkuI+iTVwT63UTuEklN0Nh9qXFSiRvSGicAOgGT3OJfyIqUMReuTvH9SkjgeChR4RWsmNWwAAh+I/CXCDsv0VU4LAKxm3zRBYBrgxbGD8QLLEJZVdxGB0AxvrHdzi3ZuzusNJYtKrYbfuoYMa/n2S0REwAIkWAIN6tZ3ZIN9xbx7Iwm8CCjfZcZqJd3YxTwANbVBBeroTuQdbdAGCkjQvyqC6xlbsS6Bo29fbxvplKKrehtOKXAKsxl9RE1iaGAN0SdLcgUJmcIY3fvltPhLNbnxMfxhQ0lLdtRygyBuKb5A7DXtulrsmriW8WQC6IAkq0b1AVWzu8ckZhEliUxr7hLO/OoMN3nBfDvLbWs8Sq7ZAaTjn63uRQiM3VGV2qVlZhKpS9kbHI4ZfWx/6O/6ErXShi0pNid2qPBo4rZvnMiVMUtijGH47JVQg3TVKVf3ElD2ux3ZbVNkV23Ng+/Iu+K3W1ktd1LLb0ie5Uy2pDHcM6KYaB6V0coghZM3pP+0+cP2w/04uum2UfKMm5do+4faujbgOp1oBV7Q14P0aDkBujMIS/jQYI1++a0IvEUkOXsU30GYWE4bZdssFAfC4KHcqel6fJPoUQAKo9IBfoS+/3i0lYlVn5EIBRHQgMZagdbUmHWmwNzqWALloHAR8Re0kgwZJW1QAw9ZqXT08GCoJOVXcEAB5zNn3PbZqu939Q1atLtMwNR5y6TsVTpvUe5PJGfSjl60aN0cY/cN7G0uf+MGKlwQCb9ZA9OpcmtvzxURS2tFOUTZi9OTTEJKN9AwfXJWHWAFJIyLaflb0dHLBZ6NnphwX/Mbaf5MOBhGKTroTMZI4F9pGTqO7mcyRVTgSrXnGyG+M37QWB3nUaiiWBH2iLh6L6pkYTQAVgJaFXSfC5Xe6UbydQ78nckJIS6cU8a1hKYGGRPhbc3q1trgd+FEmDdGLAjy17f9wzoCoWZShsSK3p/sZTpzqHj6vMFeT8sSkRJIgpjUnSdW7uUmfHi8kxGJFivSRg8HOX2D8/RdC8KnBQgKE2hCL7U8Fyv1y0jnHRibh3JHI132qwzkRNW+EA7Ef+Yrr/PsKO9XRSBze418m4a3JXdUNj6+1XAX8B0C0QygWztJzLxX+mwLAhDloKSDse6hBpsvnFZP0vSiNyztJgr25C8ArswYghhUE0ePzXUOTX5+lgkm8tqhmVTVNAIxcEU4oH0bwzb4h42rUZs7c940LC3LC8GmaIL7LnUzmZL8UBU34A/ZPeIY/I+kOXIKs17GJzAMqpTtAnkbVWHxCw3Mh+o429Iq4+PUhat3ojcwZEnDg02DzomnqT/ZlyPIQZeuby4HjrffolpGf+sDf+kIa8gkZbbsFPWE+nYACdK6S1XGApKqUa4GETI1VJpBtTkUHI3Bo1hVXbWLmesRgy/KUmeMGQDofBEUcNdvosnjE+QZMYg7YkddPW58zHHqfJkGrHCNHFCAvQxgZgvVqen1nk5OEIHM5CBRFlm8oW9btXggNCJ3W5lxFULyDt3MEAYQ9XVWlUEdd4bs03ypZtnPm3iHSGdnLFum5S+MAMjowrcGW3jLbE4kLEzycWY3kaz3x2DwJ7B5t7V+Rj0I+6+HRPVDGVYuOOHyM5TrEmP/KgkE12xGagT9MU06JXUtD4DEoLC8A5PLaZMzixbJQNT31f0tITyOfogHEr6evL188UXx9VH3kYo6tm5KcKtS+RRTvU9WuDsDB+xFXDr6oUdj5J4D0+qoMuNLXiDj2nSYXlOWUpOQ2ZDb+eKd61vChlY4v3Mme1F2hf6z1SMrQIYTVIgXpTEnIvxyxl+7lzKsOpfomXzRtLzd4yVaXT/WQDSm8ii/lGc6zVvxQoFpyoGilkEsnM4JKM32jsb4pt53/yOx+wP2bVf3e6/7YeHBFB/DeyjrM/hfY6HSNWCs9mL8AH5HaPO5tirvH4ayhIu9j7phlS41sYgOkj0GP8E1rEOaSsXcSYbaqBezeg+bd7ZG4yu73SXngzzzPaXrmzgPXbeFs+ABSm3nKccjocX1JVx2lOufQARGhJV3gw4dqUkwLBY/CAI9UKXUckgi2Wz8uCNwkf0quJ+DqL1c3Hd6KYekolIPi8O4HnR0LHPCIknL9sJSSYmZ6C6w88FcILF10yvnDeoSlDXRC9hq6zdBMIMt4V9eHJhAABFLKyjW+ZTbDv2X7es/InWgdltqpKJ93QAcFgXPe1umxJpRyGm7QIMQ9USuo11vq6Y6BpYelOWF0XQO/RmheB+0+Esey5YYbkfJTHpjntnmYNstuWOzvGCNF6/zN2yluBkZ+fjWArF3PJzKOkf2DWjb8Pbz7NnPE1QrnAU4KEuvQQg3E/vOks2vYtxu7/hfq+Bd7+UmCz+7zbnfdzp8iua6KcwIejNGYgykUWDe0pnZVvaRuzIh4lktCd1biaYqaRXHqifEfrw1/Zb000Pzu2B35CPHS49B3WL12dLPCJXl2LWHueUUh8oRqjNcjjcOvlsCbYMmRqQBpnFaxPGhyW1kHJCiNphIzHb1AkP7OT4WkpkOnwGWsAurn6/VEBLxyo1RZUQUY15VsB3jLHScj7+YSS96zUKRGtQYUXIsoY8ugRjhKXPKtG3qezFnJx/zZrDjGVjEM90OW7XHkzgY6kGMeTjib+QkMjKxOVGqoOXAVS2b0+mJ9pixGaxfX/+Php2aerb3dKB5APKQEJhES7cBPI65ZH5P6vjcxbeCSmPBVLlh64lMoo1aDrC3vpKyqCoZhRkhHujMthGSTPOXh2vGM9PSBZyrmr7q7Cfk95feELYjvCCl2pgU8JM2EIrRad/0XTlQQQfUjE7aODcDbooLFl65QhqoIGGsH0421p2an8zbgBnjdKvwuPf4Gu4ueBucPPotYLLLgyD9EPXM+aHpbdNdxw6srlD7sgnufZEdeDr3osInTuiwPM0FeE4r61bv/nGjekFTN/e79SpUydYr4D/avtCmS/jZ90A4VgEqDXqZoZEV8H5Fkd5puIsut+Ofvnqvp0tJmYBNfHfAqubhB5lWXnnd7OmQhxBh4UC6yxaRywOQ8H7TsX6hMbvkXm/N/Zkd0LxYf/TdN8nlS/wwBh9nkTj7mKD213/gHOyOPg0xR5TOTxBmCJR67CvnBTkp/lm2+IYJWNEuPpPs+aa2LJ2dm/MzUPRxhxEEHEMfe6/zEN35BS/o+chVILB0pNnkWkxeurejZq2nN/xb6mcad7BVerBPRzyX3Uo4MM1fGxUbIT8lYrfVTF81MRSaIHyGYZC1c3msb9GQRKgXBQ8Df8oAkLAJXpOIrMbspw4GqX8aF9DsmG7jRnr8E0/issQQ7VHAJL8e3wfY9X3jfCYXXT9Fh7GEBEJsxImVn6MErTROkyuUCHSaAUEVDHiDle9ngxErN8nSCuUSJHz0E6lMM35v0d2zCgwGcJzDFmOOp1xLHkye7OZ4tspf39Cylm1rZxSkgY1OUGTa6rCXrRe5bUR5y5UxJYTlYpPy6SUeGe83CWqTyKScOLQ7BDUeEsl2AB/pKUu6PP6bXGE0rS3A265oqwL036E83E/h+7wggcRfEutPHoF1Ep8tKR/9ZPjqWenqM1t/5EiPyvm32vRU8Y8Rby3mol8Dom98pnAybtAGBn3S8NZuKbT79zFxwgoEkttvEQ/FlU+TY2vjbQr0W/84dmno4M1eW4n72IoxiL6OopK1oZIwpUBOicU2ccMf6o9Lq7piFQJO03MB26Jd2IzBctl+O4NBU64YeDcg4FBONkt+b0blL9Ekl0PyKMXjnB0p+d1MRO61B66vONeDpfZJ6yAK/QOuiqTvr/Xip8ABzWxFd2VmLG6dB29oggALGiRBOBlpXMb7IgUK0tFD5dOpV2l8T07gR3+u93GFukNssJE+7rIMus38N+E2FlDokcO8XVyMgkdXaQMouOZLUy3VA/iRA3748eSgXGt4/hJJ1uIXd+hhf2a++ApCGnJ9tPBnVZKs7oUI9XtadS+BsLq9x2HWrZKs+gjZWDc+pAjmDglh/k+e2CnYaVrtfSxbzj1MEddMq5JRLzO4bWhNG6yZwfdac8F+2IYmXNy7W48ox4AEdPIbMRCPxFI/zP2c59sDr9cCFwM2CJM9kIDh3bVBulOL9kBoxQDVjaU0Y44xKx5ubYdM/TbeuldrpoQBJec5dJV9e1ASnHIvlk8JtbH6ZgIvxfIEgInX/HpHElJepypcXurBohmXS4eE+eUQcGEjvkqZw+hXFQbsBqqbyjflDuylCDDpu/C300y2jWMO/pXSV8UIG9b73RcRCqjoN4JBhOCZImJ1dL+PD76MmYkB9DnoxOG7NCqoAJJcuH6EKmvS5Lza/gHRS0nyHDIlaixMK2Ve0d9ErFW+iKI+leku54CNK4HEIVG4oEft+O2uoB9ySq3PRf+vHUnGyMg5OoYuUHujh5d779h7AFYHuD0Dv9SxJYQ6D3aM2t9/y8T0XwT+GxBhuu76Igzk0ybt0ftNxhR2gbAQrgazphU1FvgfvdQbFHogEmwiUuWP0bSKr1f86f/8l4z0qa6L97N24ppKhQZJ7DVaZGhQ30c30CUlNPot86l8E/7NkiyjkTqRRG9mW7VJuYmGPLKvl+Z1zkmmokQJi425+R7NqGz/n/rRh7v59RfV4hAFOSTOoDh9CilylbsDfNjmXlryNDM6wJw4sysiHBetECsNRBrDKjrZPQrf3Ph0wEKMY2UkcvAh6/58VqUKcJeCcIzxabg2gX8PFYq0UIbUs6ayDjjkqmv6vSM0rPZNB3fWeOreEFzdkFtAP1VreORpHPp3/JznwnR8Cs0cea0Oyj3mLwIa8kW7db5jcjWKShhENYkMVROeMhHEram/HAU7+QmAIvE/9nK5lOJTqlPA01DCmpdvajBuL35znaFdR3x/e39PmVCf9sjkpkXdNOcwgLqFYR3Njv24q/CbY7L0Ces3n7wLrE7Rim0vMZGPYGo+QhLngpcCVmoIDxBv8lLi4fs0kCoPI1Mzu18fx5yWgRBMwqV+3Ksn5eHNfsFKMfAwqwlvgXYAQp6RVnQ28ApiJ3XMxRG4U6BB+XqStwGs6QHludBP5PxQaQIJPDq1Y5iPW5PNe04/NHkbBQ2m2/Tg5gkmnv0xQ+GWiEUbSCX39654ZrDP0pzE7l0UH6kHvz16Rtry4NuE1HJ3SJID4teLI2PL3x+M+cQ/BHKNAXyml582Jr6lrcR3uVOw5Z39WogAAR3XcscLnfhKPIRJmMslBO7DkpQcIVqXzilY1he2lVTbOdiaAezYo66zycfdOSWTUJnEYT8lZI9YJTkqx8K3PFusUI3S+cAsBPxuVOuAxVaovXP9ZgQyNyNf0rAzAJenEZfYiB6XKSWdH58PUfpuMvlWKLetTxWKmctoeUT8uqx4Hdp1ABa89FTOqfI1j7SP1q4sbDcfvLG6IieJDwsioD/B04qjxdpLeOqVoQ+z1lHMaHQnftZ82NjlgNoCGwDt8q5WamugcQnKJfF4S4qLknPVuZzOvuOKksCc9+LBViwWr1CNzy78OXE5QIWbwRsndg++aXneNyVm6UHLQwkDGV2Lb1RxQL+ZklM6kwl6cLamR9CjerP+RXvDYeqfRh6tIo3Ue5RixLwXh9sousmRG8Qp5bbVtmLEcw0Rboq4mcOQMELthwkpL+HaKaFMnJSU2S3ooy5vbUie8rilm52M3Enxn1Q4ucc1FReQ0k0qBIW9D5Iwor0K/1DnLcl41k9DSsZjsa51vhv+CnKekGfuAV0Hbun+S41rL3wE1sQUk2cWLCvd+CAVqDH/5LzIZCPJntMd81v9si/mjC7OHQSoG4gdCBH9LtdK33wsjatQI4ZAXowpBbd35QMNXHoZh+K2sL5XCrpsEJLOvF7kTdWXAdTLpREUDL8ULxVX0ZtIgCHSJJOlZDFY6hCqNzB1WeMr1eChgn+hkYGIgDCs5Q458VTLEsXRXZ/5irdEh+mzyvi4VaHlHEySSkor22aLZmFZiuvNJeqGw1bmjqeQFe+F1DYNbgeVwMPBdzOmrDQO/91rd9beMAGf9Hvnyl9dHsN8ctf8wubLesGLT7AzTapTdgvitgJDUO6yNbYhm6nS51WyTbpL/oUzOOOdRZRGYAMIrLUK9VzRHzB004I9QviN+d5WmvIfYiP33AjCBTQwu6DQtxyf/De6psgIkJ6CChWOiJH02QrZ6FO0svxHMeHW7bAG6FfBKllrO4jXqCa2bVUpDw8s6xsZLTGQXBcmW1E2QiZjh8ZZcyCYiBaDKpC2r9X70MVs2q6VGVO3wkcfGl8zeeajQklWgAmK/mXJ74VPZ9cKHiObd1Sl7ihTaLn5uivIbs38ke+SI8NbXKxAYUQd09sYbb4fd2zJ1zQnzTzTGHM3dSn3uymNV9N4+RtLEseU/eJAH4LHaXMTku4OePC+NzGscsv8nm0w7FEGl+wXGtmajhRc8ah10cPkRsusOzPTKvfhC6J6+Pwycjpn9TBnb1eFpG7yDZ7O4RDkFITh0ppNC2lpkErGYj6rSH7GvzgcjuDL6lWvVVkgXnZARrVy422oBvhvD6earCy4v4niKCAJt/FneSjWsKNDqD3ZnQlDDNfOteZM25NI+M/TdFhCZf4zebH6fCGil5ZzSyfhvM8Wm5DX5VfnWrJzDqIiNdxRj5GDNLXfoydIR/2o2xFNkc2pbNM8zwVa9gUTFkfnxPzTYXB074nDPkVce+vWbLigGvdHH91w+oQBOl9snzFrlktYWubZizTedjZ5VvQ8UTni6RgJFYxIH5i+cDGUrENxqyUdPnHECPZYsrzP5X2EU+pYUPZdE8FDoeNhZwI97b83Os6lVvixJdWzBnfPEhcaXnaHV3UEo7pjOt1Hvnue8sgsl5IFkxKhh934MM1vS6kyyP0Wi6IyJhZIQtr/WYC5DYJIlP4r6+A0YCRDL7pEj2+XSeZJkC8dyeZLq9J8yLTWoCbkoGvHKA/ZyAADEllytmLYOxAn+3c4aYyjY2yMLiGTgNsQiBbrafpjhSPAxTtdldz+v8pjqhxqj43jie5Z8+is9aScZT3AQvOlCOq5Zev+3KJ+M5zKlau5H8l4gv/e0rvQUYq0V+Kkwfn7maqBOcpy5FKeYG/SNst5NF0hrdjyNXtWziwHDEXxwNtn6BJtviKG05JRer4RjD3TXVG6ZbV6x5/ScnpeD3CK0cCDGMiBFa/pXLiY2CWLYpyMCXglRW6EB4Rz/4WXDM6ijGo+Zzxnh+49R/j3jdVny+Wm2wnqVRCy1b/mb6CSKQkK/ZRqtLNWd0YIcpEQ65NthR+UP9RfqQ+euqvzRO91KFe5Ddefd7QyUQEzjTFUVW/hwyegS8kATthCtJUyUVsHUTK2xXbeDeocsCHacaIjA5Fkj4pLKVEd79Z695CkD0Br/pkNmFURfOk9i38BDrmCugXnPuNOuiZv1jvv3W9ixU83CsRKHKMB/lu321RPrkT/y50U/dw1ZAIN5IkcXjQaAw4dKLQtfNo7AhOo3FPzR0Gb27Pnh9hgpxZpPtjEN3k12SQvzAGAZKiUiXui3Hn1pnu89YpLuEn+2DeMGobI49DT2iC2zA9JH8Mqw+/LdZl1lkvqknIoZsahOmj/jv0uvTStZ/tsOv7HgEA1hQDfcnoH+6ndVVuIa8Rt3908Qel3bW090lGwrRAaIcQCXyekI8Peef8iphPd2vaNEC3gmyf8nSsjgyC4P/aHFXYWEo+LAVwM//+DhBH/k9LGHyMDYnUpRHyJ/wt9RMJZVUOEQE6VEvqhd7fP3gX85uueT8alucn8Kje4t0yJK4nJzWpEJnf1tl12ArzGp4my4G7AhvvMnNvZsQ6hR9Nxxs755J8EJDNIQk5rOgAzyS9AkNcN4WpoIxL/HiMq5CVlxH3v+5A2m0i3pf7gyF7W41G7uRMqwWd40lcR/QPWUbSt2wE9sVAgvh661CgYE4YHOoLaxP5IXbDYvWBvylKMn4hGk+B/qB1GO+TkYRbgdwNaLuKnAQgw42E7JuzEl/nx7IB49UZPtlY3I1DEc9tVW1xE9P1cxNIRZuYfNCEbo3Mid68/v+FfYdReNuUsIp8iC4otd0ciXRk6Gupi6sFiMp03CXlLWO3b97ftY4QVsJZExmvAhvao5kK10GOY/zOE2cXJfAKdqq8Icf4Jo93iE3+lhYxfL/s9uXf+gI5ybNAH1+cv+l4wCaujZp3eEguANnUyk4S0aRjhHb3nBapMr7q3yzpegisLMC7nHxime6Vs/vgvJKxBZEmkjRe97xECFxZmaHeMTUSWILQDxLwMS57oTeEAS945IUDNs0c99uMHYyCUcL/rZ8nMQVnWl143vmsB+0EVitYUcCuzmR4MIjHNRdiA1rgHQxaQijEX0OiuM0DeyrxrMZqJwcKkgnGnb+RDJ65+HxQpQ/w9UFxqb/acvguGgV9707JY2ZeSx7kiRJifsqKooS+r/wC4RPJt8CJhYtVWVNEM2stYqpr3jn97Shoe8+SFxvMsK7/lihnZAu3+aHZoXqwROtKHTAqMz2X8c8M3bYyE4+2tW0M3LpaJSWBHdS+JMQzRRjMhijt+aMFYWm24/1Zuf1egkFYP9q3Ol2swPJUrL4LeALUSYwXDzt64lly1kUBXVjPj8o4WWlmNc/snBscSNXFHDWQMY0ufmNp4Ufa1W2v5HPPlriBUJy76qR6VeqBqcQCpvoB2MErnhRgEhLa3j2YbCJgjpmce2sow7nSr+sOfdgN+IRuxzmXcQUOb6kA0/cyWHbjESlLYz3Z24oQhwom4mF7f1fhtvrFQBQFS/TLH7Sjg3ayvOZB1SQb+vnDlmFjajly2xy34rHX/MkZ0D51gerbqM5EUOU3I6kMhXEMYY85tLaqcph4EpBOOKXqs/0BmEhtJ0wJEB/15rvZpBzioTgdW2t4pdw97CQcKxPYrPdu/YG0in8/krBAET1MOhEdoey/do3Hv67wj4uKrc3mQOguJxcc2tTsxXaz93AtOhe5WyY5tp8dU3/ll7aTCozYZFPpO340ugin/CnGP5LZo+KXxIkWBo3ayp0LIshkw+8XJgAis9QIqcdOi9vx5FvE69h5bpyURrHPjiDNKmridVWSX8/Gs2YyvfzPDV0Mi7jx2NpVMi2gp7CEzUewloZ7QrHUHv0EHNHSQ4EKZSRf8pKpRQ9UiAnSJS1FSwFWB2O6Mq2G7OB40Or1J91nTcYNmd8jhcKZ9de3mcW+OSQkPCe3zQmQIzCdNhNs1gPeKHtPa2euLgv5K18UKDGqbvPRqyh84FYLOJCgEie26TLGD5lVNg6FKrOkMuxu/PApGuXMW2aVJVSLPzOIkTOzK1H0CI4FR5LgD6FlE+df+Zfd2JTcffp60q3EWkfc9RNfuequMkw6RDmajSjxwkxdMXaaIaL8LLXx7Cs/gbXsTonvXvsSN/94K70Lcz1orZl8Lg6jOFj5izreqF/bik10XlHKe1LKarTfO0wEvZTfGDSVOpvoZBRj9qiIW4QWhzbMqzkH6fIP63ggm+ns/oIuoJ/1osmbuMQApjOzgg1NzM3YFzfxiMEPj/KeWxX5DuN0kt+qH5nn+o0+ZWlK7Ujx2Nv/W10ThZRpj0AvDs2mpXw0Mqs+teI29lDVnBVeOAER+7IatqF+QH+maRmgqjJWt8iBGzZ9xZ/CU7Qq8WtKwHCxUtkkf15xr5jl9iV4R+7iAFz6YMGuxSOl1CpQPSrYYdaGwE0VmeMrKihGr0ZQtf0KUw2tsBBVe/Lg0GzcMqVno7xBppGAsm1fZFxLhdIONuUuif7uVI6P5xCcHIo6JojUrAy+YVqbwll5LrZI2vIuTeFt/nK9KKSkHvq8yLaIoPWMQ421CgNYwAqIfKXc7zDMisiXIGmkplQJm9JDKQEafnNCHCqxM5KRRX4q30KVRP7DY+oG5kQzYM0Z05qI79xe68fJvK8tXMY7Iwcey7KyUJXLJky7nticmDr7SzBk4h/z19OrSd+HiO64eKsALSkXOJv6G2Lp4N8EGAbAYYCLjZM+W1vD1mtfakQyaGFCgXlkJawp66BZuAOnlIs30qNwuZKyOMrFCmNUVR2Ewp3jiWhz4ZhhSK27pzANWU52B0831I58H4NSN5HOvzkK2zSAMm40RvibQg99kDFNsR9rezLdH1pqtjeZJLFnx8fA4/tMNDOHuuzTvEsuV5z0DqMTcRVLOsOfK16nlbTtNWeM4dnz76YilBdEzgJgdA3mcje6diznLiURS9XxB6yTP4itz36VQX8nhkMy+QMrJMFiECFgY5DUy+m3/LtdmZBbUI/Ne2zvuUjF4Rs0NeQFOJm1MtzR/mivOKbFQgDclK9ev4Dx2E9VhYuZstPgu7EMkOXUJYjTSDPlbaEdMmMAmUZQY6rf0yVDmGhKZHI78JXeVoC5IgjLK/DoiJ3Fn1mrtWqg2hgPkU2XS9B+u+XPtOCjCuW8tVT+zt3+l1ab1sadAQNr9pIh+k0zyXspSCexk00mW35NULsa8k8JfjA9ipMVOIzy4q2UF+UL7FCMfsk5nbbZDfW3Eg9ofTwNG33n7gyAbec6Hqee1Xez2gjnVXOusMUvxf6Bwdo537RKOlkfOW5w4eJDe9P039PFZVqv9OKgC3lu3jO/xU6TQWCw96CrJMjDVwBhmtEV8wCpUlVVmyyC4rFvYWh9W7S3WTB9NM+j0LPQE5vXTqf1WfWYqr/b0IqRDLimpKSiZx65C39GlQzeuuvt+CNbcfp3aZVu0I/HwN+pjsMf4ANvvhx3152itL3aWABIpvqusggvzsydr9tcCsnH5pk4aXssGDS5ZGbDrJM+VZq1Z5wAf3RonpQzmvITbFwINwmvDrtZPXd49Is46ZtPU84aAICuDeMRHPbqwV8HJaQ5qwUAmOom7Y/8mtdG2EN6UQclr3YN6BBnTbIXmwImiTYj096/l0t83JR/w/KTJ4gYR/Q9fU3XrJagRjSmffxXVyfXZZPo8NZ6nmhmFR8CvzwyxjyHvHw7Iy+XSa8CKu2zgpoSriSPwXT4DgXI8I/4Wa++zCvdw1FYULe1VkK8DFxfXYQhQEP1VR3XR1yj42pnuvq/Qi01aSHR+fDJNO5xnZXRu3Ev0XtCrGJwtr5d7S9WkyzhTSNshfdpUft9cl8+FSSvpd99ZDMHZB7XRV+/NJ7uQL5dndR+OCJpcm0z8fINeidjZ7quBZwvEhD56Ki6yOzxPYyCu9tzMXNITLHpcXhMR9LwXB5At0PSPP5G1b5Q5R9xzH1LdjdJ/lptm7/wqm2P03YJtd9MdsB46Z43zDYniX6mVhBcTJi2Hs62B1oIRweHgz09i/uvh71qNjYIL7J+ayxn5LK+WYHM2WW59UAM8wIfrTUMZciIpYXyTgwhsAA67/dNUBXUodo/HPhZPYS0Zo1yGNjKV77muoHELifOczNvMZAwlPuF9zOTFkRln9eg7eTkLWhifqxSx+VWd0IhGCufTWh67dq394OdKz3/ByiUbELFVS6tAA3Umd+JxOdwEZp/AEM1c+QDNAaRkS2zK4RDhO8B5Tu8PJGBqKFjWTExu4D6Xh3zza6eR74firICfFw2faF+9kaes3tubNghQACePbWTpeE3ilzeEwnmuJZG6g+O+BLVlQfF+loSXX8b1fUNdOpQXP7gIRaAWJI8xdshp+GAttwsDQvKKY1N4W2J8+WyPCJMXZH3vd+zyubniXdMPz2VJoSggkfkOZUgymgNmc0VdTrqeurBUH7D/jJ0L1Itgx1GQhFyj4I+V3KEf5dpQdWrqtgCdGmw/De+O0/PB7+6aOoWcxPjprK21+IARIxV5APKujfwxMA52OejuLeMvmIVonwE3CuTsEEEOsa4DtfG/XAf7FzR1xLRXG5Hk7ITIKZO6L6YoHQdYAC1A2xTFJSGgACo1ie8CY/5/0TbWyujtXvpASksm+orhPvTvwO7sPgF18slFx0oKt/79+766g4gSU1WdeRAyDV4+RUIEdc0NLFjKPzuwryo555bu7Y/PCq7Ejc9FUF7M0/c99BUi303+NdCazYLwnvfDLxd1ptpqgtEpeoiR9yQw2JDI41jKW/QvfhiLE15dJz+xK2PumsFM8XtSwTXiaJCLWrYVOWb0zt0wMef90eFmkTyCIYHcPBBrUdf7L9mXW8GaUxEmL+TGG752XXZftwUFfJZDwoaxKvCWxgzQFSUGdUNMauJvT/MsN1Lejr8jj8mGsXyRZyGNN91nKMCrds64kDoM/dOS7Be1jlp8mk6jUEtXfRulHWj1yqrYIKTQwsVUac6qODfGUxUzWcTk6glAilrhGoB5BbDXf/mfgo4dBeGEgvzHHOOMVRMMi6a78CrhiERrdO+ulrt9RX3hFRiW028faEZ3tmJfEqYH2yGfXPiUD96oqLK6EgoGcuXIt7RwB580mrP798XhzK0iYIUOnWtsjAmk9SRMs64/XRPDxa3nOSCnVZpBhj7I6V4qI4Au/t59ptKChpfcLoyqF2s0jMIA/sGn56e7ar76py5Y1UPtyMpu2gz0swaGr+xGkjR+6J8rjwXNye0pEscI8ABAwj91jqc8EL3B2AyXQqYjpAoDB408syv3bl1x2+6GbCsbqe/+o7x2AVeF5Cogr/G34lenJkCxbNF3v1Ka+0o6OxvaoMww6cnCPw2aLOql4hfwr1uqT/AjK9PMRcN1YPdm3z3ZBNxZaiV8P88G7I7C47SiiRjYa8yV6Q7z3ixEF2YUHdGn/ycDAfWqiz7cco/zboxVKzUfI1XDsSdQz6AnOH9Qqkdhbc1JU0ux3hPMlI23/zgdkg48kQ8N51/bXf9roPjJjSZfLXYcmPAI1m6zfZnnoNirH0YnaSrTqG2Od6q5eTV9ffnyzBBfs1SBppkIFpbf3ppqe6W5PmeKjgVA0P23ar+lXfPH7apd16ZpO5o/FgiHi9Zqnw6r29AuqL7mhObEMQZGEiNUKVkMIPJqUyCOCnxQaSk89Zp10ThIORrZBqgSLnCiK8qqWxtVlZc3qmmwugAw9ZOnKa2uIU9ppJbd2GMZTq4xCmirUkyQ+xwOM6yahMw+yAG2T8gMfHLX/bRiPO3Knvl4dyN37gBq5IeuPqQuwybFhX2rkuBUEtrnf33dY4pnSWydfpE7i7+cNgTlBv+E/YDnvI+DZwzfDQ2t8n5wqtXlGA8MyS9JlH6F4hOPnzVtTATZHafpEne5w1AQvaijDyhewYXn4g9MaYJgfgrVWGCBUgYSdCKREBtUJ2B1pqt08dWdqB1YBbuwuqdU7DSy0luwRu4vlfmSvntjjZRrDBrEIZlQnwHjWaFXPh/WJAPkcBPNuexgn79WGjvxkoNHdOx/DwvhnGfMajfSfmdmOZV4+62nv3rwTFsHc+b99dU3G4n7YnydYDX6rTGjP/cHDiHXjlcEaMBCAYl8dSOpvnKaHXoV6rpLsaIH6FOAchOkexKp5Lf6RYWRI7lGxupqEn7dPrtS/Jh8i9cvNatT2gifpiL5yecHGkskddSzTjfXkNE+y9C9Hp4O3kLedgHVWCtYOeruxOmaRCJgo5jEpbVS9fSi5HiomX6C6AKLhR1wW5PxuhKXLSFgtaEdKlM6AlW3RK6MBbKTSlZWvS596mPekwqU6JJj8SnfMhnFvyCdCrX1YsxLpD9BbcUDQUaVv1//JPirUtmryzyUdj55lXzsdSP9MEj+fPby4h3a9rgoFkhu8xriO8QOxB/jBW0NRFoSwG9fGJRCttaHgBw2pzMhZ0z3jFsWODq/s/7/ekxrXp8cATByff1i9Hs/qRNiMwU6tA0UuQP9YfgwnDJ9Ioh2DrJCqab9fw2DTRhhBrjd8tCcDkulomQAq5G3waVD2CqToA9qblKpMGaqXNms9fHyp7zrwjE1cR77SGjrORzVRYUavxzFbDTXTrwhjJCZwcW2XoMVduQ7NFWFSuD8Ei40TOVdEgXBDo3vu1V3NGnBwbiIg0wty7bRnZgDrVKccon0AMa5YGAcdJQqg91iYpy+fGuULOHce28ttWoKArOVF8OTs1Eby0YIpCgqCc2HZYC4YVt9JfwukzRpCl1nPC/9ywqZtir9n6fX9L6mLlRdnYkBL1JiheGn5BB1hWQ/TZud6WxlMlAxROu42H1HXl9IVChhGXTUwAAy8DvSsXLu9uLDXjPi4sQQ42scIF+xXqjkdUMXlBvGr0jU6D063cRAaE4nDlfwUId1Kod3l59AeFmEbU69S6wCb7b0S/sK8bhA/Yj/XUemUVku1V5wUBjmZ+pBJmf+iaYe5pxdOyaW3/FCY+8ypmPyXqGGoQMBpsBciafT9Q64f/MVNdSL01KhsJA/2NsdqQ1B04jCZ38nYp3hmJcTUjaOOA5/zD5T2u6mbokMSTOOtUdyMu5eNXXC3hv2VO8tIgtlAOPxo+uOd4SHsOyoYJBIMJlG8v3JUCGLwe+IZLF36NiIwhzLFkj7QhgnegdrUMRibdScf31boa3SPnDJdrft2gN6pTbWPto+Qqp2bWac2CHBU1WxTb+zvfuDPaM3CjxGaH42vnEMHWbsK5wG+c+ArFUY7jvchItc0TlqclAA4dkxE5f6/FyS6vONAVMQ4qvxy8auuky1CHkJlw/qGzl9usWCYPHBOeeelkITqVaydXc7zZTjHgfIJIrAr6VRFSOgFp0TjLp6wH1c5iSncJH4sgKU/adlay/oKHgwa22x25a4JhSStg8MRc+VoratFrv8LQLmBhMR36VMm9iIjXa5GQvLFW22JgcsNJqBkpkipzbEi4JkGDLtpD0VTdafm1Epq/DCBCMYUvWIKrxlVPSdBfTMtn2W6RZHuk+cgz7mmC+Hj6yDFabuwwtjk1HkWWLv3mPBOtBfy+qUUkIXf3fL8zawWpuIu3MkgMmx3ttZ7FwgicqK9JQL4vyxN+4tfrk1iUp/mfYq/lWbNxmHKoRPD3/DhGvbMppHJfprso/OcCpd0AcsNP4piKPD5MTKjMrWS/GVG/69/YiufbN7lOGyQQ0J60iJldkoGto3MxOJxCZp6Fp49uvl+HCfICxRfhP8kP4O8Aze5qkOwsEjnsTUY11hbH0rN11U6+kc7lwa8uDQNaUZTNb7RTErdaSgXbJzO4T9TxJbclSqKsgmGeq0ZJLJhVuu1idyoMTodZMUS2dYCdt7C1SsIyR4pBbXul35TlZXRz2jM5xRTZv9z6/JVIqd8w4NdahdWOjszc5cmfv+CfqKoENZIQSDibWdX5un/DyzgM2Dv5tIkvIlLYRLyGr80y0/1gDxwifePW1owGmbm7dSnKFCpb/coAE08o3grFjtlqtoTyW0K4hItUa2H3jrmkYs4b/hzeEisO57WW6CXh3E87PGX0CapvPInLpyvMpZXOxQCbN7bXkgQDtMzIk2HAaO8Hofx4/BTV5+JBhOJ7zixKJTMRg/JyLt3kgv75SkcCFmKd0tk3kf2RWFYAgBsmoPPlTHOHMjGSALMQoCy1RAp4UWjwDIqU5bYDfXtwHzpuz1cPTAA+hOYfXagDpQut1oXsddoQJXo7Pk8YgJdQrAPQvaWolUOEjeYGJVU/caYg4jjMlu34b4jxJHMFECISMOU6QD/uw9RD/drkCmi2S62DACDInxMjKubNbzM0xabNKKEz9/x6c2KAlhdKGQtGwqbVjWBqjy0RVimxs+U84tbHaQxHteYFCMhUss4bPWdSLxGNtYFq4UAfL3NsqY10BAF0TC+iMC/h7XnxbjVe1geET2QXpaBeISuYsPHrJZxyFDD0kogoij46fFcPOdk9beoPjsswBRBuhW1OUwjx3pPFBEuMTg/L/XD6Cj/XrnQBntQKWWYWY3Azy16AfhgaF3Hju5htTmZCzpo6eOHMWl/UIDjJv5rUAApWWpx04p4SuAADZojacCxVUpjAIiVIrkXIMvqJ9eQvV30HFXXDlwAiWcvPykUgZNu6PhyefPBSXoJMpnI97Fs6ZgALWUEaEembwBBZoEHDUUgRRNWtKLhEF/wn9zILD0ulZRoI28lwZDm+AgqBXPY6nfcxEtJzoD7gIlcAahzGvwXABDVk6soe57QwDViNP6dsHL+UnER6Nx7ZNrffnwNKyOKpYYxnnlxqTCLNyCdFPhecEVobblBAoaWWm+BUZiSGXdKe9YTHTmZ85p7KlnRVdxfXZUn8MPu5yYUnVFcJdf8u78HaW7ZQGf4fZfVgshjokMytwSY2CWLYlPWzr41vSRDaf6qB0X2Htz4yIxPwYePQy2DKIwzwfsG6wHRQmHjjLX9X61JOPw6Gz2xJ37NpKZvs0t1w0XZEZn0QAi2kyC3AbEZmxfbaMn/Rl1AzhLBUtvz2poS5hyDhWr6lU7b5jTaZ2TL/5wUigAOj1RxTCBryADuzQiwoXfhtHekb+5WnMDLsMSIZ7ViPTfHNJv2UAMr6mvVDsVPQ2C241+i4h/i2a1UZmyhJY+fAkxH5YGrxuxayNFvlYOqD+RWnRF8xYvefGsWGbrzMxZUAAOQnMShFcBTElr/PnfJ+wguQ/qKuLPzMFnZ1Kd5RhA6KxEmvbLwhsDzjdaQBM52z17a++sdfDOh08inS1luh8t8o6Z7bs57AlNhy3/dN2YATyphwKL8EfV5P4Pt42FPs9CpkPNmkJBQhWfe19pj2uChxcd9JPZ+eGC0nQV1rN07cBs3ZsY0Lc0C+D2vlT1sJAvqnpCmEaDsyCEo+/QWQcndDBdAvysO3JK4Yam9IBTk2xUIki0vczXgIe8KIcDWl26QIy9rvZaEF5eHriAabJtU9BwJXi62Xy7/epSR0+ovWB4AVS8KsY4s9KCKQo+GkgWo6efP59FLAFB8+1cQsMLlCPm7lPvb/OGEwKRSs+Ex4ilRQoApyGpdWLoY7DFciMMq4QdMr40X5urqzyMZ6BIHBEGUAgM/IJaf5i7fH6dLorwEC73wbgaraJqpcNfuADcjBwyZxaFnDwv+SRmXTkCzc5YNCzD0gjjpxXHMofsBGkGK7jI80WIkLd5yI4pCVhH91dmHehOKvpMZP0/ta+wCKnFDvQhOtLld61rMs5JBBWPdoj3BTbAB89HCi7FaQSCUkPd0dDnb43uqvz1zS8cXK/LuV/gFMyAhrbWRFoHYY3XUflqLd94r4uUYA6eizy/8eWe68dKDWIRkoQ9yvRZbaFcwwow76p8lEYaWuGEobt11e8Xl/y9BMBXMEOYUxKqa+t3XtsBGceGQqruXlu7ra+vfKEYJU6XJEqPHthHfOvb32C5vi/3ukKmQRSGfAaxZFZ/c/Ryh9mcZCkgII8gkTrL7wrhoQCpYFnkACnP8TwBAyzCRte0ngX3hmtZ0SwgEjnIkbmFs/LMgjlHtFZtBd42ZS8evg9Co/qchhgI5M/tvPcPHODJaIi4YZbp+9SHlmU2dKPFOcvfknZ0RYtkRzMfZJtiaRq09VpUQGHI0ZKcSm0s3tlf/m04y1RUyylXRX9clSqNDZjKPZ0PLIClXvB+OiXc5XWzZt+WteAPkO4OqAReB4rsDo/FwB876laWiDpBzrLhZKzwaQ63g3muXD8G814JCUgPIXt3NxExHpo3x0MQJOp5q5NvNI0twvR3PUBTU3cejAb2dMmbOe1SSgB9lQHHzWPvvg1K8HRTitxaV8ANEWpMo0IQo7cQw7gRSje43rIEWKD+q3iju/RCQu862v7uOnrXVGtLmCo6xgF/tvfpLPQee9Knr6B2YZX7zMi57Y/UuIbo9GWNiD8NPPrFIKM+tQxEr/14uwEyW4j4J/JmBgo17u3y0dfjzDYd27IxoShwvhl84Y0I2jqK2Cl2hIJ/WnYjUrKRfACfDgA8NRkuPdyRyljywql8Hcym0DeiFO00Rc3SloLPlVqNhRJMXdg7vb2TZp7AvO4PTGWkqWUTQ+sKgr7TElaN/o/QnPc8oBVUtB/j17dxJxxRyB5CuK1+o4fuxNkCtia3MWo7/DIqj/QdsoTfBZpR47Gp8hAAwsAdDB/odO9xOfkyYJn/MerRC1oxOEKrQuV2JT/OBfSHtdh0FVHjraAU5RbJjT8D9xg9R5Clo6od+ge1eTGaCb8H9DpbHd6s3um6S+4TSjrW798d/twfzVMF8otkxpuziWhRpwcObIcpBIGmCQaxLB3GU51ZANQVyL6aABTsOYL0UkSAMqFLM8oLwRU9R4wW90TMP/Y9tF4pISY6MFAYhAdaxjqryUv0VHwB6aTDnAr1ppnHX5GKfmQF/UYySJ7gDuxZhjNAiIr6Nw9WiQS5OINnv9IFAYPfVbheLjz2MNPkM/gBM0T0Z3BoymsqPouhZb6gtI1/UwIvDSSdcvAMTQCs+oW8+STHDTcA7sGF+DjnwMDJNME3jjd1gJbxJyO1FL0WeZtm9nkQIO9hC6Zyd53auzM+Rs22lcmsgl0aM9XS/AAgkrrf5+UMJHB8i6pKT0vCMtYJ67iShGIaqIcmxgaqgfPTr6WrB4WogXWeQJT1CadSSjF/vs5mHk2ijiJIPJEOb4sWnIw7wK4v4CXiVuju1WiE9zphxb06cL+fddKjGBdhlyXpi8kJDD8qYVFzrh8yve2dlnNgf/8BFF7Li7dJZ3Ltytr3vI/xxSyBukiyYlIZ/8S55FhWojoiijbcYMNAiGZS/hwE8NrrUj5TkAajZCmiK/WHbpRc0M1maP1YPz6seVjcRPcXRNDpE/hFlf/1udR84WajhZqOFmo3gUbuNZ2hB+YS1KuHNDmpxb/U6zECCSqYlmfYbwokNq9X/BC+Ke5aVVN/S0lnwaZxDZlwr/EOtzg/VTWhrqpIcnfLfoSj+KveGPmzt1Uo0BJiRwGHmYnaUoE9EIWgFrU1nlnBLRa7OCUBDDboBefPyiUPOlGgwAAAAAAAL/w1TBoSPbTs8lWLEUAhMIeyug2dAE8oVqfZAzHBW+POJzM7fwd3L+pWdLNXU3pww8NT7H1YgMkZ/5nqpLGqSxqksao4xUzx8AAAABwgVeHuclcad5SHlqUwmOqCUK6bjvf3iIuaKoynVfXHHokHJusJKPXVEYqafNyu2RgJAfggcrlYf5C+NXnuy3bpFHEy2/uuU+LAAAAFQCAgoP9x4IOHNR9yXAregYsp/yXcRGszzmGAXVrBBQhniz4uKiSKUAAAAsLVjQmloWP7UlpT2oENtu4GKrWJ8RPS2STrThAhuVDoOXGc9Zsn6gp5hU4RCu16o+4XVO/8I2DtpF4AAABOd/n0Bg5vo4lY5okg4ZS1njeE28bN7dQk124aTHS9t1l5LQoA9JAwFPXv+oILAmYKAs/cGq362xJbYPvS0WgESQm0S1x4Hti0HJyRP01raYlKB5Ja8rw+TgoHxfUqYVIlgAAAF+mmM/pdN1j0am7j0bzOA8k7kR1cSrCuH268XaCQKbHjPwW5oVuYk6XEqQdPh/GKEEV4UwQ8WUQDXVqlRnyDASdcxUNIwCnQkdfqM8LtY01PndLK6ch8sUu2ZHy8eVnHpNsE0oHwXMDGT1A9mYVdual4DNSTMCS/LzUZWgo5QLBoBtU8Tcq4AAAAWS9qF8bRqCWaT8nasycmsc7LeFiBW5zqpC9m/KPgBuFOWuMdQVBnHO/uec2zqgXCsPCvZPofgFilbGstcfiSpY1y6dlJkHakZ+i3Sxb0/iSw+NEgqjVOgXp+Nm6Ab11Kh6d+zMJz+m3COmN3fiIWBfx6sAXkUn6/sSxKIaAeEqScJ6UR1a0F49hl2GiD6Zmioyz/pbxsBChZVFoqgIU4bKirMhChfQxwBcyRwRxcGXUgnGX5T55VxZDQbGpp3drgtiIeA5EIEpSLmt+TCfxX73I2yZfG2SI+H55O02jbNOsbQSouwSkf3qXiICJOHeUn60mU+S/ZBdj2ZFO+BlLcZKuRl5N8NUIOqz2cjqStrUqyTcCKhy64ye0gQAAI7w/whEpKaUtogondOnSZmV9Sq3+tzQ6HaorloxxTg323tnWB5mbllC3QLag22Vfi0csso5QdR8XVqmdXm+auvQRCo/nGTmzncKOw3VLlnsbRyeDdZ49Y4F3BZWjxSnPC89EBgL202G5ZSTzSmJjjIsolSL3B2+iBIhNwjzKFZv9v9C3eUQDBuBTKmy1PE6ga9gBKzxd+uQItLDGig2eBTtyiDoD513897KZfpdkwcjmAJBet09feTEO9gywYxAN2s5c/tuMHQtFBRFw2oD8naegDX1hBtDW34KFYVMrpPCEkUPGvKQnGvHWNttOXdOxWh6fb2AnLTH+zrcy8VcdbnGb5dIRIoIQTUiqHwwXTeI1scYuVXnEjvUrRRvCmDEhoE2cw2mgFdE2lnUmiGSvEgxjnN2+3sLuiFRdWWBkAhUItGgYozgV3AkWoRVcNqp6mjXtJTmZ1714OrzGXBwQVIZM2MyKuRQ+cRe5LPmTIyF/jQtIDMQm970MPd8XZ1sWi/mzYUUINWQTsWci9MVLxGdY0bXTi941SxHL1/SUCQBsBg7RL/hvXPtFsw5P+jHmK9yANT1hGGpgA5GQPGGr3bS87vAU6cLrwDew0h7vmTtZvGc9llO/tlrvijbvIwYPD+ccRh7yw5BDC5IAcNGB5OxNquJxLkyeO9rbo3R7fU230OtoDPwfxatstgAVw/161oxSLzB/Fan69hAcRJbAORM5Dfh4LLcFvUSr9H9KBEmvwAhMsa8+/Oo3mfKVoBfJw0b8kMFRGCegmhqhqJKg0Kvp4J8HiEj4UirNs0cYud5SGW4ZIqtBNg5O6JbdUfPLwAxVA8aDhM535vYTHe7tJvoFB4yFMAssTQLrPfGYgU9AXlakvScVyHH1EMj7qsRoVJdTGFviChWRQgtDHcCfGYHp2MnMehwclH2WBgKCoQbQr4BBWrJjvYpHfiM/nilv6iOPsFIMOxXU5CMpFsXZGtUC+U/lg5QC99GVxqeoUIIVMN17IWLQysBQVH0lZXG8zDWVB1OmPx4ACCWKf6di7+fA7IH5wQM/igxGMAvn7hASARE5gTElDrY/nWYwXBj2rVmCCt4kIXKlcYKZ3T3QQwsQh8X4YtnxF9XHMo6HR3w9Ux/8SW+nlmr9fiUw6PxU9+nwTF8THTTT9A8H+l8LE2q360uwH+lpKwxCNddXq21L26DJvk6YsjSiP4GGUi3G/89Rk7fFbI5gZ0YLicTY8pYJmlqOetGfrYFgP+w+RjUIu5zIsMWG/nGXA73iBACudi6ZL5VRbsoC53g0XMGtDwFxPAEGmrG17G98+5+RG6rJ2ziiOq3zlJA2kn8UBAScWSEmhqKQPaDun2hkehUW08pBXFcuHGbhYNbB85JxzQ4gJ2/b5PesmFVaBTF+Xkr0aa5hAS1XLvMq+e5iZpg6qZFU2OZgBUxWZh1693FGC1DCduiW7dVb0mPPNypMKy2S7SXMpICD59ZEqT5PgggpR7SDFWkGzYLhblWAC5X3+nr+gIo7U+Ehmc7e3tJN3+MuBVmkJAm1KWZ442OA7CiYeyDyVTt6ls71kxuvOGjqxX3L5Lf2kP4jeFvFoY7C4cBNYSlYHHwq/af/COpueJJJWAVMW4FQlCj4V7PizbzZ7fl5XIJhtdj8FfEBHEhnHbA+FI0upvkZJCSs4PjL7Pf9lr0wOxz95DHvMdmp0nwWR3Pxek3WrpzJo9yHo90JlGSFSqe1knM+Oz2zy5J6Nie8hCM/7gV1ZvIPeVDizpJNlDfX+RwH+GXUp23gP6XNwSdERXlaah0jFITX1dXhI4j/XjaL3TTeQB6v/ss6YvlRz7JGj7kUs0WVPFWsnF14a0MAzBlViz/Ii6y64dUN44CRtA8wUiC3uJDFljQfJ5d2KBPbEXL6YvyXy9Mb9JuB+YT55gT9WEx2wRRDRDyS34I0+W/p1Kgl50iHnbRMK4DRBWs1hqDcon0SIAbcisXvH4Qg8XGEtIZkIIw7pe2xfOELMz8yrzJZplE5byGxL+Il1MitC+i+GoTGj6k+V2MtdkrTKZodT6UhRlXD5D9mtMnZIU56f/zUNSh7M8AXX9I7clts/DcK4TiTAk7AEHhaenv0Ww6qQH5fEYwJRPhz8SjNfneuz5xqEeUDl1V2jspnYX9GcgLAYdBsjLQReQB4uL0MzdaKHM+qYc4DpGACP7U4AA+6TsC17AAK+ht+2heRQgj5uTGZ47NYM9ApH4MiGCWdzQxMBZevecDzYBWPiOUa22+zPrhVEs0R2XohN/jYuX92ksjRbJXA8w0tGQ1H8Lf6KT5D4axFeYw5RMLIymy+TARCrTETUwwZ0y/3ZdHTLB6zclM6M09H29rHjP2kkpzWyd3fOQQ0mDsutaB5OYO6b6i95+2V1YuzD+Mo0qZeLXolEtCxeWVuKee8ZTblVUdDDK2e/vTtlBktmxQjfXbCMNmIgG6JbIQg1HV/fHsZ2zqQYRDhsJV27Yl7Lh47OCAhmWWRUgujJ8bahYLof2BPYTcdN62d9gt4AB1gMubPiTTKY6NgdKhJpnjpQW2ikLPQNAngCadOOM9NIHRN1aQmZ2os42OFgyPIPMNVu9IvCGSqFbObd6mtVYuvoDqqD522FghRCaX3AQWJRE1X8hb+sGOmFIYf8y+JHcFHMxXXECTHz4UkMS/cWn3+TkqydRmEhLs83osMb/J4yNaQgthXA1n52kwiSlSFAn7G5yPOr7t0eCYBv7cqAATSDbtwgGtzu3OB/v+Dc1roj13wc/ScairPRX3okOZrEYC/NoSpdb8EO5faM4vTSC2G5f9rx5knVt7RUw4D9rPehauZgrGnoeMAChkaw0DAuGlIZPohmIk4i8YaTP4A78Oxlw1+yxePs3zXcgWSxQ1P2no8qJwlMHRW4E7ETotEk7kT3B3y9d/Ym6VH6reNTDaQVzgfkWFtUiyhWp/I/S/CpCwDzSgfx/sy/nXWepM5R2l53APx1tX/Dc/hd+5lNTFwgyHrO/1kJotR69M7Y7n6ve6WqQ3rPDf8uJYpgP42k3jEwJdt5JuHxwZhVx8apQ/G8AOscyyH2Zac9ikvJAsQx93z5bSIFXHJILP4lGJAMkjS3lKA2R0jqgmWapHt0PH+4YbVOL0ryon9yI2WDE2IHVF7VumRjWFmCoTeBkY+uaIYCEPFzjfdm8U4XFDCFtL5VHSLnVIETKKAzVxJPZ54LrFupHH+bvP0avhvnOAeMl7qIk+Gf3jFDj/u1hub5038aE9EiUBG2SPCeV2m4Y6R9OespB5w0aBGwQnZUAX9Yn6Qlf5HnQ00H4stF4BRwzlddAUW0gRp457YKokHvMoBfCr9B6K39b+YaqHBUDlFIzcHkdQHJC8lMVDWy+EaFo7IiLLeiXfvjxX70pBWb4uMTZ+h4PWn2tgwIoubbiQ4DY1gQqSRL4xXaJEAUPri7RX61yVfELV06MowLddBQTgdEWYpL+6tBfhOUD/jZ4SBhgjd2ypsilxYCJZh8kRm6OX32o2pPlMSpBEg2wtMkcZUtBLZN7ngd0aE1nxUAR92dShV9s/BraceqGYZuqF3rtDxKxmRKar6flDahxD4Dj/o1QhYtoCzwOsBODDVY3Bn6kizfAJ3P2w3dCGDIg0F/c4Ene1R/uFwHlK7w/FH0Wvm0I1eQadYTeUenM+UG+Tw4nKJcP2VJTm3dC34AEh9kjBUX+5+s8XflJApuG9tAAl1W4CckrpV7nzJiHB/wwkTGdvtt7/tB4fB5MxB4w5PjR4lZovTdjI4Q3kOSdCHuERN4CL6YwYySEsiJba7kx19uE8zmqSjyGTdeqlGR4LAfobS8u6uhAcBdxeYW780ZWtLimKNZeY6ckQzetMxwsuKB7oBtoOEg8Gg9pCvjoAikAcU8fYB2ylvSAa+HROykVc2aIRL0xLCyKsXGXFuzvnsa9hkpJa3ujsWHYfEKv5hFWX6EvjtztOghVnFLtbPOgq26D+kultJEktO2kXdgXL98fhtb9k5Fxd7SHTX86B5PoRnYLRizO756RCERb8Gynoj87zK+Ob+4/uj7D6gM8TUKgby3v+IdvBy2GPC2/nE9kZ51dh0yueBV+U+fdxyiL1gU6jM8nUBtfuiZtHH4eIfSc83fAo3T/M96WMpWjhFJvZf6Ba6ILvDf/rLqfXQOVYOJdtDRHcEemo1FcOx+aW6f/9PlUZukI3tmqxUyBp/XSp+Thmf5Pr+GKe0GHfVUT7oYWvntIAyL5ekAO8m2jJTGYX3CRzPZY9UFSEP+XI1Bt6JD1ejLiSeXHHEcv0eWQpgp8/twt7/2ULpAAnSqOWHunNqgQ9+S7ZWxIgPlQFJDm1NvPPb5xibss9NhnbyNH+yW6n5nuLH1axVNGRrY7mo+iGgbrRP1VHZdnhm/v/y2XKb/kr9E7LO4h5nGAk8TOaDHgl9Jk5fqyUJC6hRMNwTmPKXDk/G4zVz1ozYLSwvaqeGKCLq87mlrWouHK4fUfuaVgmaerWojnq2BZnq/O2lFF0YVeQvIbg7zPY7KuQD3/GvAuvCiv1ATzy+LYBjs1+EA/bgqQ5lozIDmJDvM0Hb1RvOcBrZ1gsoAAGwcDZ39lcAlswWaVHP9ayIZsFzVISom0euciu0n+WEJGS4nfrPJNbVQGKRATy6wPO1WkKtMnqYjKPxVr6PXsZtI5OeFOpfC0EOdBvCBJqOykui3Ej0YXKRTHZv9JW+OROmJYoLB4p2LiUutgA7eJvs0H1jfuIAfK+mI0F2G94CA0TDwUeUaorJxrA8p7wEXAJUGHRX/4nSE+Ji5YUi5R0Z9xjFNQOsHdaqeUpL/c5yJLy2K4XfAawmmQu0rev0guZgo8jtIpTkV8NDosYMsHaaoq6dQnHW6JxJGIWOsm5iEke7biurWrj+TRO+34o7GbEnM2YO1r/Q1CVazBlGjlbVBKkiJWPUK64wIAFb6MSRzMBAyqNDqF7HJ5+HTf7uZ5Oy8bmRWB4sCTk1d3dhu5t0Goh0N8YDEPvK+Z5lpcF7R1cF6RT3eGJRqnnVgysGwQm81ykpriVTZAaywAONysoHxBvS9Y4AAADpZFFL6sUqg5WP58QRIOimhBc4moMI62L7ULMQv2X7Swd0yogCb2aUfsQ/ijF1KU96t8M9CTnIYFS2X2GJffFr4KkGMfB3vLGsu4P1iMEphcHEvBvYnoyC3hPz9VEfYAAAAAAAA==";var Ed="data:image/webp;base64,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";var Ce=U,fi=matchMedia("(prefers-reduced-motion: reduce)").matches,Te=(i,t=.5,e=0,n={})=>new $n({color:i,roughness:t,metalness:e,...n}),yl={yellow:16754688,black:1513759,red:14032684,green:2071893,white:15330543,orange:16738835},j_={...yl,black:1328856};function sh(i,{layout:t,onMove:e,onSelect:n,onHover:s,interactive:r=!0,labels:a=!0,view:o="3d",clear:l=!1}){let c=new fl({antialias:!0,alpha:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(devicePixelRatio,2)),c.shadowMap.enabled=!0,c.shadowMap.type=Ji,c.toneMapping=Vr,c.toneMappingExposure=1.02;let h=c.domElement;i.prepend(h);let d=new Xi,u=new je(27,1,.5,200),f=new Zs(c);d.environment=f.fromScene(new xl,.04).texture,d.environmentIntensity=.5;let p=new zr(16774112,2.5);p.position.set(-6,13,4),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:2,far:30}),p.shadow.normalBias=.02,p.shadow.radius=4,d.add(p);let M=new Nr,m=M.load(Ed,()=>Le());m.colorSpace=Ve,m.wrapS=m.wrapT=ws,m.repeat.set(4,4),m.anisotropy=8;let g=new ie(new On(90,90),l?new Ir({opacity:.42}):Te(16777215,.8,0,{map:m}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,d.add(g),l||(d.fog=new vr(802674,30,60));let x=new Map,A=(F,W,et=0,Y=0,Z=0,q=0)=>{let it=F.index?F.toNonIndexed():F;q&&it.rotateY(q),it.translate(et,Y,Z);for(let St of Object.keys(it.attributes))["position","normal","uv"].includes(St)||it.deleteAttribute(St);x.has(W)||x.set(W,[]),x.get(W).push(it)},w=F=>{for(let[W,et]of x){let Y=new ie(ih(et),W);Y.castShadow=Y.receiveShadow=!0,F.add(Y)}x.clear()},R=(F,W,et)=>new wn(F,W,et),b={plastic:Te(15132642,.55),groove:Te(12171958,.6),hole:new En({color:1316380}),red:Te(14229546,.5),blue:Te(1525448,.5),pcb:Te(479278,.5),gold:Te(15248965,.28,1),steel:Te(13948892,.3,.85),can:Te(11843515,.36,.95),chip:Te(1776672,.45),black:Te(1381914,.42),cream:Te(15723485,.45),tan:Te(10910797,.5),cable:Te(15001064,.45)},_=new Qe;d.add(_),A(new Ni(5.5,an,8.2,3,.06),b.plastic,0,an/2,0),A(R(.26,.004,8.16),b.groove,0,an+.001,0);for(let F of[-1,1])A(R(.035,.004,7.4),b.red,F*1.84,an+.002,0),A(R(.035,.004,7.4),b.blue,F*2.43,an+.002,0);w(_);let S=fh(),I=new Mi(new On(.104,.104).rotateX(-Math.PI/2),b.hole,S.length),E=new he;S.forEach((F,W)=>{let et=$e(F);I.setMatrixAt(W,E.makeTranslation(et[0],an+.004,et[2]))}),_.add(I);{let F=document.createElement("canvas"),W=200;F.width=5.5*W,F.height=8.2*W;let et=F.getContext("2d");et.fillStyle="#3c4048",et.textAlign="center",et.textBaseline="middle";let Y=(it,St,ne,y)=>{et.font=`600 ${y*W}px Arial, sans-serif`,et.fillText(it,(St+2.75)*W,(ne+4.1)*W)};for(let it of"abcdefghij")for(let St of[-3.93,3.93])Y(it,$e("1"+it)[0],St,.17);for(let it of[1,5,10,15,20,25,30])for(let St of[-1.62,1.62])Y(it,St,$e(it+"a")[2],.15);for(let it of[-1,1])for(let St of[-3.86,3.86])et.fillStyle="#d9202a",Y("+",it*2,St,.24),et.fillStyle="#1746c8",Y("\u2212",it*2.254,St,.24),et.fillStyle="#3c4048";let Z=new Yi(F);Z.colorSpace=Ve,Z.anisotropy=8;let q=new ie(new On(5.5,8.2),new En({map:Z,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));q.rotation.x=-Math.PI/2,q.position.y=an+.003,_.add(q)}let N=new Qe;N.position.set(0,an+.012,$e("1c")[2]+2.413),d.add(N);let P=.25,C=P+.1,O=Te(10470554,.4),H=(F,W,et,Y,Z,q,it=0)=>A(R(F/10,et/10,W/10),q,Y/10,C+it/10+et/20,-Z/10);A(R(2.1,.1,5.1),b.pcb,0,P+.049,0);let $=M.load(bd,()=>Le());$.colorSpace=Ve,$.anisotropy=16;let X=new ie(new On(2.09,5.09),Te(16777215,.5,0,{map:$}));X.rotation.x=-Math.PI/2,X.position.y=C+.002,X.receiveShadow=!0,N.add(X),H(7.6,5.6,2.6,0,24,b.steel),A(R(.62,.15,.02),b.chip,0,C+.14,-2.683),H(3.4,4.3,1,-3.4,13.9,b.steel),H(2.3,3.3,.9,-3.4,13.9,b.cream,1),H(4.1,3.6,1,2.3,14.6,b.chip),H(2.3,2.9,1.6,6,14.8,b.chip),H(1.5,2.8,1.1,5.8,19.2,b.chip),H(3.2,2.2,.8,-3.4,9,b.chip);for(let F of[-1,1])for(let W=0;W<14;W++)H(.22,.35,.15,(W-6.5)*.42,1.8+F*3.6,b.steel),H(.35,.22,.15,F*3.6,1.8+(W-6.5)*.42,b.steel);H(7,7,.9,0,1.8,b.chip),H(3.2,2.3,.8,-4.8,-4.6,b.steel),H(12,10.3,2,0,-12.2,b.can);for(let[F,W,et,Y]of[[1.9,18.2,2.4,1.4],[1.9,11,2.4,1.4],[1.9,9.3,2.4,1.4],[5.3,11,1.8,.9],[-4.6,5.2,1.1,.6],[5,7,1.6,1],[6.1,1.6,.6,1.2],[-1.3,-21,1.4,.7],[1.3,-21,1.4,.7]])H(et,Y,.7,F,W,b.steel),H(et>Y?et*.55:et*1.02,et>Y?Y*1.02:Y*.55,.74,F,W,et>1.2?b.tan:b.chip);H(1.6,.9,.6,-5.7,20.6,O);let st=F=>F<=20?[-.889,-2.413+.254*(F-1)]:[.889,-2.413+.254*(40-F)];for(let F of[-1,1])A(R(.25,P,5.08),b.black,F*.889,P/2,0);for(let F of De){let[W,et]=st(F.n);A(new Zi(.036,.08,.15,14),b.gold,W,C+.075,et)}{let F=document.createElement("canvas");F.width=F.height=256;let W=F.getContext("2d");W.fillStyle="#8b8f97",W.textAlign="center",W.font="600 44px Arial",W.fillText("RP2040",128,118),W.font="600 26px Arial",W.fillText("PICO W",128,160),W.beginPath(),W.arc(28,28,9,0,7),W.fill();let et=new Yi(F);et.colorSpace=Ve;let Y=new ie(new On(.68,.68),new En({map:et,transparent:!0,depthWrite:!1}));Y.rotation.x=-Math.PI/2,Y.position.set(0,C+.093,-.18),N.add(Y)}w(N);let J=new Qe,rt=[];N.add(J),A(R(.68,.18,.6),b.steel,0,C+.14,-2.95),A(new Ni(1.05,.55,1.6,3,.14),b.cable,0,C+.14,-3.95),A(new bi(new Fn([[0,.49,-4.6],[0,.3,-5.8],[.5,-.65,-8.5],[-1,-.68,-14],[1,-.68,-26]].map(F=>new Ce(...F))),50,.18,10),b.cable),w(J);let Tt=N.position.y,Et={up:0,out:0,dark:0},$t={up:0,out:0,dark:0},K=new Map,Mt=new En({visible:!1}),It=(F,W,et,Y)=>{let Z=F.map(ne=>ne.isVector3?ne:new Ce(...ne)),q=new Fn(Z,!1,"centripetal"),it=Y?ih(Z.slice(1).map((ne,y)=>new bi(new zs(Z[y],ne),1,W,10))):new bi(q,44,W,12),St=new ie(it,et);return St.castShadow=!0,St},Ot=b.steel,bt=Te(13212255,.45),Jt={orange:Te(15753226,.45),brown:Te(4858896,.45),gold:Te(13081146,.3,.8),red:Te(13114910,.45),black:Te(1052688,.45)},Ae={100:["brown","black","brown"],330:["orange","orange","brown"],1e3:["brown","black","red"],1e4:["brown","black","orange"]},kt=(()=>{let F=document.createElement("canvas");F.width=F.height=128;let W=F.getContext("2d"),et=W.createRadialGradient(64,64,2,64,64,64);return et.addColorStop(0,"rgba(255,120,90,.95)"),et.addColorStop(.25,"rgba(255,40,25,.5)"),et.addColorStop(1,"rgba(255,0,0,0)"),W.fillStyle=et,W.fillRect(0,0,128,128),new Yi(F)})();function ue(F){F.traverse(W=>{W.geometry?.dispose(),W.userData.own&&W.material.dispose()}),d.remove(F)}function xe(F){let W=F.group,et=new Qe,{part:Y}=F,Z=F.ends.a,q=F.ends.b,it=(V,z)=>(V.userData.end=z,V.userData.id=Y.id,et.add(V),V),St=(V,z,G)=>{let ut=it(new ie(V,Mt),G);ut.position.copy(z),ut.userData.proxy=!0},ne=q.clone().sub(Z).setY(0),y=ne.length()||.001,D=ne.clone().divideScalar(y);if(Y.type==="wire"){let V=Te(j_[Y.color]??yl.red,.4),z=Te(yl[Y.color]??yl.red,.38);for(let[Xt,ee]of[["a",Z],["b",q]]){let le=it(new ie(new Ni(.235,1.1,.235,2,.025),b.black),Xt);le.position.copy(ee).y+=.57,le.castShadow=!0;let He=it(new ie(new Ni(.25,.2,.25,2,.02),V),Xt);if(He.position.copy(ee).y+=1,F.lift?.[Xt]){let Lt=it(new ie(R(.06,.5,.06),b.gold),Xt);Lt.position.copy(ee).y-=.2}St(R(.42,1.5,.42),ee.clone().setY(ee.y+.7),Xt)}let G=Z.x<0&&q.x<0?-1:Z.x>0&&q.x>0?1:0,ut=G*Math.min(1.7,.18+y*.55),At=G?.5+y*.2:.9+y*.28,ht=(Xt,ee)=>Xt.clone().setY(Xt.y+ee),xt=Z.clone().add(q).multiplyScalar(.5);xt.x+=ut,xt.y+=1.12+At;let Dt=ht(Z,1.5),Ft=ht(q,1.5);Dt.x+=ut*.25,Ft.x+=ut*.25;let Wt=[ht(Z,1.02),Dt,xt,Ft,ht(q,1.02)],Ct=it(It(Wt,.072,z),"body");Ct.userData.own=!0,F.path=new Fn([ht(Z,0),...Wt,ht(q,0)],!1,"centripetal"),F.r=.092;let Ht=it(new ie(new bi(new Fn(Wt,!1,"centripetal"),16,.17,6),Mt),"body");Ht.userData.proxy=!0}else if(Y.type==="resistor"){let V=y>=.8,z=Math.max(Z.y,q.y)+(V?.22:.5),G=Z.clone().add(q).multiplyScalar(.5).setY(z),ut=[[0,-.32],[.07,-.315],[.115,-.28],[.12,-.22],[.1,-.16],[.092,-.1],[.092,.1],[.1,.16],[.12,.22],[.115,.28],[.07,.315],[0,.32]].map(Ht=>new mt(...Ht)),At=new Qe;At.position.copy(G),At.quaternion.setFromUnitVectors(new Ce(0,1,0),D),it(At,"body");let ht=new ie(new ks(ut,28),bt);ht.castShadow=!0,ht.userData={id:Y.id,end:"body"},At.add(ht);let xt=[...Ae[Y.ohms]||Ae[330],"gold"];[[-.215,.1235],[-.09,.0965],[.02,.0965],[.215,.1235]].forEach(([Ht,Xt],ee)=>{let le=new ie(new Zi(Xt,Xt,.056,28),Jt[xt[ee]]);le.position.y=Ht,At.add(le)});let Dt=G.clone().addScaledVector(D,-.3),Ft=G.clone().addScaledVector(D,.3),Wt=Ht=>Ht.clone().setY(z-.03),Ct=V?[Z,Wt(Z),Dt,Ft,Wt(q),q]:[Z,Z.clone().addScaledVector(D,-(.42-y/2)).setY(z),Dt,Ft,q.clone().addScaledVector(D,.42-y/2).setY(z),q];it(It(Ct,.027,Ot,!0),"body"),F.path=new Fn(Ct,!1,"catmullrom",.05),F.r=.05,St(new Hs(.3),G,"body"),St(R(.24,.4,.24),Z.clone().setY(Z.y+.1),"a"),St(R(.24,.4,.24),q.clone().setY(q.y+.1),"b")}else{let V=Math.max(Z.y,q.y)+1.15,z=Z.clone().add(q).multiplyScalar(.5).setY(V),G=[[0,0],[.29,0],[.29,.1],[.25,.1],[.25,.58]];for(let Xt=1;Xt<=12;Xt++){let ee=Math.PI/2*Xt/12;G.push([.25*Math.cos(ee),.58+.25*Math.sin(ee)])}F.lens||=new Pr({color:14685210,roughness:.22,clearcoat:.5,transparent:!0,opacity:.9,emissive:16716808,emissiveIntensity:0}),F.core||=new $n({color:10035746,emissive:16756880,emissiveIntensity:0});let ut=new Qe;ut.position.copy(z),ut.rotation.y=Math.atan2(D.z,-D.x),it(ut,"body");let At=new ks(G.map(Xt=>new mt(...Xt)),40),ht=At.attributes.position;for(let Xt=0;Xt<ht.count;Xt++)ht.getY(Xt)<.11&&ht.getX(Xt)<-.25&&ht.setX(Xt,-.25);let xt=new ie(At,F.lens);xt.castShadow=!0,ut.add(xt);let Dt=new ie(R(.13,.2,.07),F.core);Dt.position.set(-.07,.22,0);let Ft=new ie(R(.05,.26,.06),F.core);Ft.position.set(.09,.22,0),ut.add(Dt,Ft);let Wt=z.clone().addScaledVector(D,-.127),Ct=z.clone().addScaledVector(D,.127),Ht=(Xt,ee)=>Xt.clone().setY(V-ee);it(It([Wt,Ht(Wt,.35),Z],.027,Ot,!0),"a"),it(It([Ct,Ht(Ct,.35),q],.027,Ot,!0),"b"),F.glow||=Object.assign(new Sr(new Os({map:kt,blending:Gr,depthWrite:!1,opacity:0})),{}),F.glow.position.copy(z).y+=.45,F.glow.scale.setScalar(2.6),et.add(F.glow),F.light||=new $i(16722456,0,7,1.8),F.light.position.copy(z).y+=.9,et.add(F.light),F.path=new Fn([Z,Ht(Wt,.35),Wt,z.clone().setY(V+.3),Ct,Ht(Ct,.35),q],!1,"catmullrom",.05),F.r=.05,St(new Zi(.36,.36,.95),z.clone().setY(V+.42),"body"),St(R(.24,.7,.24),Z.clone().setY(Z.y+.2),"a"),St(R(.24,.7,.24),q.clone().setY(q.y+.2),"b")}F.group=et,d.add(et),W&&(F.glow&&(W.remove(F.glow),W.remove(F.light),F.glow.parent!==et&&et.add(F.glow,F.light)),ue(W))}let te=F=>new Ce(...Array.isArray(F)?F:$e(F)),Ie=new Qe,Me=new Qe;d.add(Ie,Me);let We=F=>{let W=new ie(new Cr(.13,.026,10,32).rotateX(Math.PI/2),new En({color:F}));return W.visible=!1,Me.add(W),W};for(let F=0;F<6;F++)rt.push(We(16761370));let ae={a:We(16777215),b:We(16777215),to:We(3530890)},un=140,we=new Mi(new Hs(1,10,8),new En({color:16774857}),un);we.count=0,we.frustumCulled=!1,d.add(we);function Xe(F,W,et=.75){let Y=/^(\d+)([LR])$/.exec(F),Z=new En({color:W,transparent:!0,opacity:et,depthWrite:!1}),q;if(Y){let it=$e(Y[1]+(Y[2]==="L"?"c":"h"));q=new ie(new Ni(5*tr-.03,.02,.215,2,.01),Z),q.position.set(it[0],an+.012,it[2])}else{let it=$e(F+"1");q=new ie(R(.2,.012,7.5),Z),q.position.set(it[0],an+.01,0)}q.renderOrder=1,Ie.add(q)}let Rt={layout:t,analysis:null,on:!1,show:!0,sel:null,labels:a};function ke(F){for(let W of[...Ie.children])W.geometry.dispose(),W.material.dispose(),Ie.remove(W);if(Rt.show&&Rt.analysis){let W=new qt(4029439),et=new qt(16757760);for(let Y of new Set(Rt.layout.parts.flatMap(Z=>[ge(Z.a).net,ge(Z.b).net])))Xe(Y,W.clone().lerp(et,Math.min(1,Math.max(0,Rt.analysis.hi.at(Y)/3.3))),.62)}if(!Rt.analysis)for(let W of Rt.rows||[])Xe(W,16757760,.75);F&&Xe(F,3530890,.8)}function B(F,W=!0){Rt.layout=F;let et=new Set(F.parts.map(Y=>Y.id));for(let[Y,Z]of K)et.has(Y)||(ue(Z.group),K.delete(Y));for(let Y of F.parts){let Z=te(Y.a),q=te(Y.b),it=K.get(Y.id);if(!it){it={part:Y,ends:{a:Z,b:q}},K.set(Y.id,it),xe(it);continue}let St=it.part.ohms===Y.ohms&&it.ends.a.equals(Z)&&it.ends.b.equals(q)&&!it.lift;it.part=Y,it.lift=null,!St&&(W&&!fi?it.move={t:0,from:{a:it.ends.a.clone(),b:it.ends.b.clone()},to:{a:Z,b:q}}:(it.ends={a:Z,b:q},it.move=null,xe(it)))}Rt.sel&&!et.has(Rt.sel.id)&&(Rt.sel=null),ke(),Le()}let Ue=document.createElementNS("http://www.w3.org/2000/svg","svg"),me=document.createElement("div");Ue.setAttribute("class","lab-lines"),me.className="lab-tags",Ue.setAttribute("aria-hidden","true"),me.setAttribute("aria-hidden","true"),i.append(Ue,me);let de=new Map,pt=F=>{let[W,et]=st(F);return new Ce(W,N.position.y+C+.17,et+N.position.z)};function Pe(){let F=[],W=[];for(let[et,Y]of Rt.pins||[])F.push({key:"pin"+et,text:Y,at:pt(et),left:et<=20,kind:/GND|ground/i.test(Y)?"black":"yellow"}),W.push(et);for(let[et,Y,Z,q,it]of Rt.spots||[])F.push({key:"spot"+q,text:q,at:new Ce(et/10,N.position.y+C+Z/10,-Y/10+N.position.z),left:!!it});if(Rt.count){let et=fi?40:Math.max(1,Math.min(40,Math.floor((Rt.count.t-.9)/.13)));for(let Y of[1,20,21,40])(et>Y||et===40)&&(F.push({key:"pin"+Y,text:"Pin "+Y,at:pt(Y),left:Y<=20}),W.push(Y));et<40&&(F.push({key:"count",text:String(et),at:pt(et),left:et<=20,kind:"led"}),W.push(et))}return rt.forEach((et,Y)=>{et.visible=Y<W.length,et.visible&&et.position.copy(pt(W[Y]))}),F}let Ut=1,zt=1,T=F=>{let W=F.clone().project(u);return[(W.x*.5+.5)*Ut,(-W.y*.5+.5)*zt]};function v(){let F=new Set,W=[];if(Rt.labels)for(let[Y,Z]of K)for(let q of["a","b"]){if(Array.isArray(Z.part[q])&&!Z.part.tags?.[q])continue;let it=Y+q;F.add(it);let St=de.get(it);St||(St={el:document.createElement("span"),ln:document.createElementNS("http://www.w3.org/2000/svg","line")},St.el.className="tag",me.append(St.el),Ue.append(St.ln),de.set(it,St));let ne=Z.part.type==="wire"?Z.part.color:Z.part.type,y=Z.part.tags?.[q]??(Z.part.type==="led"?q==="a"?"+ ":"\u2212 ":"")+Z.part[q];St.txt!==y&&(St.el.textContent=St.txt=y),St.el.dataset.kind=ne,St.ln.dataset.kind=ne,St.el.classList.toggle("sel",Rt.sel?.id===Y);let D=Z.ends[q],V=T(Z.part.type==="wire"?D.clone().setY(D.y+.35):D.clone().setY(D.y+.04)),z=Z.part.type==="wire"||Array.isArray(Z.part[q])?D.x<0:D.x>0;W.push({t:St,q:V,left:z,y:V[1]})}for(let Y of Pe()){F.add(Y.key);let Z=de.get(Y.key);Z||(Z={el:document.createElement("span"),ln:document.createElementNS("http://www.w3.org/2000/svg","line")},Z.el.className="tag",me.append(Z.el),Ue.append(Z.ln),de.set(Y.key,Z)),Z.txt!==Y.text&&(Z.el.textContent=Z.txt=Y.text),Z.el.dataset.kind=Z.ln.dataset.kind=Y.kind||"yellow";let q=T(Y.at);W.push({t:Z,q,left:Y.left,y:q[1]})}for(let[Y,Z]of de)F.has(Y)||(Z.el.remove(),Z.ln.remove(),de.delete(Y));let et=Math.max(54,Math.min(92,Ut*.12));for(let Y of[!0,!1]){let Z=W.filter(q=>q.left===Y).sort((q,it)=>q.y-it.y);for(let q=1;q<Z.length;q++)Z[q].y<Z[q-1].y+25&&(Z[q].y=Z[q-1].y+25)}for(let{t:Y,q:Z,left:q,y:it}of W){let St=Math.max(30,Math.min(Ut-30,Z[0]+(q?-et:et*1.55)));Y.el.style.transform=`translate(${St}px,${it}px) translate(-50%,-50%)`,Y.ln.setAttribute("x1",Z[0]),Y.ln.setAttribute("y1",Z[1]),Y.ln.setAttribute("x2",St),Y.ln.setAttribute("y2",it)}}let k=new _l(u,h);Object.assign(k,{enableDamping:!fi,dampingFactor:.09,enablePan:!1,minDistance:6,maxDistance:75,maxPolarAngle:1.42,minPolarAngle:.001});let ot=F=>F==="top"?9:F.fov||27,nt=F=>Math.tan(F*Math.PI/360),at=null,gt=o,Q=!1;function tt(F){if(typeof F=="object"){let Z=new Ce(...F.at),q=F.d*Math.max(1,(F.fit||1)/(Ut/zt));return[new Ce(...F.dir).normalize().multiplyScalar(q).add(Z),Z]}let W=Ut/zt,et=Math.tan(ot(F)*Math.PI/360);if(F==="top"){let q=r?8.4:6.2,it=Math.max(8.9/2/et,q/2/et/W)+an;return[new Ce(0,it,.02),new Ce(0,0,0)]}if(F==="hero"){let Z=Math.max(21.5,18/W),q=new Ce(0,.3,.1);return[new Ce(-.36,1,.82).normalize().multiplyScalar(Z).add(q),q]}if(F==="close"){let Z=Math.max(13,10/W);return[new Ce(-.42,.95,.9).normalize().multiplyScalar(Z).add(new Ce(-.7,1,2)),new Ce(-.7,1,2)]}let Y=Math.max(20,15.2/W);return[new Ce(-.34,1,.78).normalize().multiplyScalar(Y).add(new Ce(0,.6,.35)),new Ce(0,.6,.35)]}function ft(F,W){gt=F,Q=!1;let[et,Y]=tt(F);W||fi?(u.fov=ot(F),u.updateProjectionMatrix(),u.position.copy(et),k.target.copy(Y),at=null,k.update()):at={t:0,f0:u.fov,f1:ot(F),p0:new Jn().setFromVector3(u.position.clone().sub(k.target)),t0:k.target.clone(),p1:new Jn().setFromVector3(et.clone().sub(Y)),t1:Y},Le()}k.addEventListener("start",()=>{at=null,Q=!0}),k.addEventListener("change",()=>Le());let Pt=F=>{at=null,Q=!0;let W=u.position.clone().sub(k.target);W.setLength(Math.min(k.maxDistance,Math.max(k.minDistance,W.length()*F))),u.position.copy(k.target).add(W),Le()},L=!1;h.addEventListener("wheel",F=>{!L&&!F.ctrlKey&&F.stopImmediatePropagation()},{capture:!0,passive:!0}),h.addEventListener("pointerleave",()=>{L=!1});let j=new kr,lt=new mt,dt=new ln(new Ce(0,1,0),-an),_t=F=>{let W=h.getBoundingClientRect();lt.set((F.clientX-W.left)/W.width*2-1,-((F.clientY-W.top)/W.height)*2+1),j.setFromCamera(lt,u)},vt=()=>{let F=[];for(let Z of K.values())Z.group.traverse(q=>{q.userData.proxy&&F.push(q)});let W=j.intersectObjects(F,!1);if(!W.length)return null;let et=W.filter(Z=>Z.distance<W[0].distance+.5),Y=et.find(Z=>Z.object.userData.end!=="body")||W[0];return{id:Y.object.userData.id,end:Y.object.userData.end}},Bt=()=>j.ray.intersectPlane(dt,new Ce),ct=F=>new Set(Rt.layout.parts.filter(W=>W.id!==F).flatMap(W=>[W.a,W.b]));function Kt(F,W,et,Y=.45){let Z=null,q=Y,it=ct(W);for(let St of S){if(St===et||it.has(St)||!El(St))continue;let ne=$e(St),y=Math.hypot(ne[0]-F.x,ne[2]-F.z);y<q&&(q=y,Z=St)}return Z}let Nt=(F,W,et,Y,Z)=>{let q=$e(F);return Kt(new Ce(q[0]+W,0,q[2]+et),Y,Z,.14)};function yt(F,W,et,Y){let Z=Rt.layout.parts.find(D=>D.id===F);if(W!=="body"){let D=Kt(et,F,Z[W==="a"?"b":"a"]);return D&&{a:Z.a,b:Z.b,[W]:D}}let q=$e(Z.a),it=Y?new Ce(q[0]+et.x-Y.x,0,q[2]+et.z-Y.z):et,St=Kt(it,F,null);if(!St)return null;let ne=$e(St),y=Nt(Z.b,ne[0]-q[0],ne[2]-q[2],F,St);return y&&{a:St,b:y}}function Yt(F,W){Rt.sel=F;for(let et of["a","b"])ae[et].visible=!1;ae.to.visible=!1,ke(),W||n?.(F),Le()}let jt=null,qe=null;if(r===!1&&(k.enabled=!1,h.style.touchAction="auto"),r){h.addEventListener("pointerdown",W=>{if(L=!0,qe!==null||W.button>0)return;_t(W);let et=vt();jt={x:W.clientX,y:W.clientY,h:et,moved:!1,to:null,grab:Bt()},qe=W.pointerId,et&&(k.enabled=!1,W.stopImmediatePropagation(),h.setPointerCapture(W.pointerId))},{capture:!0}),h.addEventListener("pointermove",W=>{if(jt&&W.pointerId===qe){if(!jt.moved&&Math.hypot(W.clientX-jt.x,W.clientY-jt.y)>6&&(jt.moved=!0,jt.h&&Yt(jt.h)),jt.moved&&jt.h){_t(W);let et=Bt();if(!et)return;let Y=K.get(jt.h.id),Z=yt(jt.h.id,jt.h.end,et,jt.grab);jt.to=Z,Y.move=null;let q=et.clone().sub(jt.grab),it=Rt.layout.parts.find(ne=>ne.id===jt.h.id);Y.lift={};for(let ne of["a","b"])(jt.h.end==="body"||jt.h.end===ne)&&(Y.ends[ne]=te(it[ne]).add(new Ce(q.x,.3,q.z)),Y.lift[ne]=!0);xe(Y);let St=jt.h.end==="b"?"b":"a";ae.to.visible=!!Z,Z&&(ae.to.position.set(...$e(Z[St])).y+=.03),ke(Z?ge(Z[St]).net:null),s?.(Z?Z[St]:null),Le()}}else if(W.pointerType==="mouse"){_t(W);let et=vt();if(h.style.cursor=et?"grab":Rt.sel?"pointer":"",Rt.sel&&!et){let Y=Bt(),Z=Rt.sel.end==="b"?"b":"a",q=Y&&yt(Rt.sel.id,Rt.sel.end,Y);ae.to.visible=!!q,q&&(ae.to.position.set(...$e(q[Z])).y+=.03),s?.(q?q[Z]:null),Le()}}});let F=(W,et)=>{if(W.pointerId!==qe)return;let Y=jt;if(jt=null,qe=null,k.enabled=!0,!!Y){if(Y.h&&Y.moved){let Z=K.get(Y.h.id);ae.to.visible=!1,s?.(null),!et&&Y.to&&e(Y.h.id,Y.to)||B(Rt.layout),Yt(null)}else if(!Y.moved&&!et){if(Y.h)Yt(Rt.sel&&Rt.sel.id===Y.h.id&&Rt.sel.end===Y.h.end?null:Y.h);else if(Rt.sel){_t(W);let Z=Bt(),q=Z&&yt(Rt.sel.id,Rt.sel.end,Z);q&&e(Rt.sel.id,q),s?.(null),Yt(null)}}}};h.addEventListener("pointerup",W=>F(W)),h.addEventListener("pointercancel",W=>F(W,!0))}let Ui=!0,ni=0,ns=0,Fi=0,Ml=0,Rn=0,Le=()=>{Fi=0,!ns&&Ui&&(ni=0,ns=requestAnimationFrame(Oi))},ra=new he,pi=F=>F*F*(3-2*F);function Oi(F){ns=0;let W=ni?Math.min(.05,(F-ni)/1e3):.016;ni=F;let et=!1;if(at){at.t=Math.min(1,at.t+W/.8);let q=pi(at.t),it=Di.lerp(at.f0,at.f1,q),St=new Jn(Di.lerp(at.p0.radius*nt(at.f0),at.p1.radius*nt(at.f1),q)/nt(it),Math.max(.002,Di.lerp(at.p0.phi,at.p1.phi,q)),at.p0.theta+(((at.p1.theta-at.p0.theta+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*q);u.fov=it,u.updateProjectionMatrix(),k.target.lerpVectors(at.t0,at.t1,q),u.position.setFromSpherical(St).add(k.target),at.t===1&&(at=null),et=!0}k.enabled&&k.update()?et=!0:k.enabled||u.lookAt(k.target);for(let q of["up","out","dark"])if(Et[q]!==$t[q]){let it=$t[q]-Et[q],St=W/(q==="dark"?.5:.8);Et[q]=fi||Math.abs(it)<=St?$t[q]:Et[q]+Math.sign(it)*St,et=!0}N.position.y=Tt+pi(Et.up)*2.1,J.position.z=-pi(Et.out)*2.6,J.position.y=Et.out?-Math.min(1,Et.out*2)*.12:0;{let q=1-pi(Et.dark);p.intensity=.05+2.45*q,d.environmentIntensity=.035+.465*q,c.toneMappingExposure=1.02,b.hole.color.setHex(1316380).multiplyScalar(.12+.88*q)}Rt.count&&(Rt.count.t+=W,Rt.count.t<7&&(et=!0));for(let q of K.values())if(q.move){let it=q.move;it.t=Math.min(1,it.t+W/.4);let St=pi(it.t),ne=Math.sin(it.t*Math.PI)*.45;for(let y of["a","b"])q.ends[y].lerpVectors(it.from[y],it.to[y],St),it.from[y].equals(it.to[y])||(q.ends[y].y+=ne);xe(q),it.t===1&&(q.move=null),et=!0}let Y=Rt.analysis&&(Rt.on?Rt.analysis.hi:Rt.analysis.lo);for(let[q,it]of K)if(it.lens){let St=Y&&Y.ledI[q]||0,ne=Rt.analysis?.danger&&St>.02?1.5:Math.min(1.1,Math.sqrt(St/.004));it.lv=(it.lv||0)+(ne-(it.lv||0))*Math.min(1,W*22),Math.abs(ne-it.lv)>.004?et=!0:it.lv=ne,it.lens.emissiveIntensity=it.lv*.95,it.core.emissiveIntensity=it.lv*2.2,it.glow.material.opacity=Math.min(.9,it.lv*.5),it.light.intensity=it.lv*(3.2+Et.dark*16)}let Z=0;if(Rn=(Rn+W)%1e3,Y&&Rt.show)for(let[q,it]of K){let St=Y.partI[q]||0;if(Math.abs(St)<5e-5||it.lift)continue;let ne=it.path.getLength(),y=Math.max(2,Math.round(ne/.42)),D=fi?0:(.5+.35*Math.log10(1+Math.abs(St)*1e4))/ne;for(let V=0;V<y&&Z<un;V++){let z=(V/y+Rn*D)%1;St<0&&(z=1-z);let G=it.path.getPointAt(z);we.setMatrixAt(Z++,ra.makeScale(it.r,it.r,it.r).setPosition(G))}fi||(et=!0)}if(we.count=Z,we.instanceMatrix.needsUpdate=!0,Rt.sel){let q=K.get(Rt.sel.id);for(let it of["a","b"]){let St=q&&(Rt.sel.end==="body"||Rt.sel.end===it);ae[it].visible=!!St,St&&(ae[it].position.copy(q.ends[it]).y+=.03,ae[it].scale.setScalar(1.35+(fi?0:Math.sin(F/180)*.12)))}et||=!fi}else ae.a.visible=ae.b.visible=!1;if(d.fog){let q=u.position.distanceTo(k.target);d.fog.near=q+10,d.fog.far=q+40}c.render(d,u),v(),Fi=et||jt?0:Fi+1,Ui&&Fi<3?ns=requestAnimationFrame(Oi):ni=0}let Qs=()=>{let F=i.getBoundingClientRect();!F.width||!F.height||(Ut=F.width,zt=F.height,c.setSize(Ut,zt,!1),u.aspect=Ut/zt,u.updateProjectionMatrix(),Ue.setAttribute("viewBox",`0 0 ${Ut} ${zt}`),Q?Le():ft(gt,!0))};return new ResizeObserver(Qs).observe(i),new IntersectionObserver(([F])=>{Ui=F.isIntersecting,Ui&&Le()}).observe(i),Qs(),ft(o,!0),B(t,!1),{sync:B,setView:ft,zoom:Pt,select:Yt,setAnalysis(F){Rt.analysis=F,ke(),Le()},setOn(F){Rt.on!==F&&(Rt.on=F,Le())},setShow(F){Rt.show=F,ke(),Le()},setDark(F){$t.dark=F?1:0,Le()},setScene({layout:F,view:W,up:et,out:Y,dark:Z,pins:q,spots:it,rows:St,count:ne,labels:y=!0}){Rt.labels=y,$t.up=et?1:0,$t.out=Y?1:0,$t.dark=Z?1:0,Rt.pins=q,Rt.spots=it,Rt.rows=St,Rt.count=ne?{t:0}:null,Rt.analysis=null,B(F),ft(W)},setLabels(F){Rt.labels=F,Le()},screenOf(F){let W=h.getBoundingClientRect(),et=T(te(F));return[W.left+et[0],W.top+et[1]]},ends:()=>Object.fromEntries([...K].map(([F,W])=>[F,[W.part.a,W.part.b]]))}}var vl={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."},rh=.2,wd=i=>i.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,10);function Td(i){let t=[];return[...i].forEach((e,n)=>{[...vl[e]].forEach(s=>t.push({on:!0,units:s==="."?1:3,letter:n},{on:!1,units:1,letter:n})),t[t.length-1].units=3}),t.length&&(t[t.length-1].units=7),t}var Ad=(i,t,e)=>`from machine import Pin
from time import sleep

led = Pin(${t}, Pin.OUT)  # pin ${e}
unit = ${rh}

word = "${i}"
MORSE = {
${[...new Set(i)].sort().map(n=>`    "${n}": "${vl[n]}",`).join(`
`)}
}

while True:
    for letter in word:
        for mark in MORSE[letter]:
            led.on()
            sleep(unit if mark == "." else unit * 3)
            led.off()
            sleep(unit)
        sleep(unit * 2)
    sleep(unit * 4)`;var re=(i,t=document)=>t.querySelector(i),vn=(i,t=document)=>[...t.querySelectorAll(i)],Ee=(i,t={},...e)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(t))s.startsWith("on")?n.addEventListener(s.slice(2),r):r===!0?n.setAttribute(s,""):r!==!1&&r!=null&&n.setAttribute(s,r);return n.append(...e.flat().filter(s=>s!=null)),n},js=i=>structuredClone(i),sa=i=>i[0].toUpperCase()+i.slice(1),Q_=[[100,"100 \u03A9"],[330,"330 \u03A9"],[1e3,"1 k\u03A9"],[1e4,"10 k\u03A9"]],tx=["red","green","white","orange"],ex=i=>{let t=ge(i),e=!t.rail&&De.find(n=>n.net===t.net);return`${t.rail?sa(ca(i)):"Hole "+i}${e?`, joined to pin ${e.n} (${e.name})`:""}`};function nx(i){let t=JSON.parse(re('script[type="application/json"]',i).textContent),e=!i.hasAttribute("data-compact"),n=js(t.layout),s,r=[],a=!1,o=performance.now(),l=null,c=re(".stage",i),h=re(".verdict",i),d=re(".stage-tip",i),u=null;try{u=sh(c,{layout:n,view:i.dataset.view||"3d",labels:e,clear:!e,onMove:g,onSelect:p,onHover:I=>{d.textContent=I?ex(I):f}}),i.classList.add("has-3d")}catch(I){console.warn("3D is not available",I),i.classList.add("no-3d")}let f=d?.textContent||"";function p(I){if(!I){d.textContent=f;return}let E=n.parts.find(N=>N.id===I.id);d.textContent=I.end==="body"?`${sa(ii(E))} picked. Tap a hole to move all of it.`:`${sa(ii(E))} in ${ca(E[I.end])} picked. Tap a new hole.`}let M=I=>{let E=re(".lab-note",i);E?E.textContent=I||"":I&&(d.textContent=I)};function m(I,E=null){return r.push({layout:js(n),trying:l}),r.length>60&&r.shift(),I(),l=E,M(""),x(),!0}function g(I,E){let N=ph(n,I,E);if(N)return M(N),!1;let P=n.parts.find(C=>C.id===I);return P.a===E.a&&P.b===E.b?!1:m(()=>Object.assign(P,E),l)}function x(I=!0){s=wl(n);let E=s.verdict;h.dataset.key!==E.title+E.text&&(h.dataset.key=E.title+E.text,h.dataset.tone=E.tone,h.replaceChildren(Ee("h3",{},E.title),Ee("p",{},E.text))),u?.sync(js(n),I),u?.setAnalysis(s),e&&_()}let A=()=>!s.off;function w(){let{on:I,off:E}=n.code,N=(performance.now()-o)/1e3%(I+E),P=A()&&!a&&N<I;u?.setOn(P),e||document.body.classList.toggle("led-on",Math.max(0,...Object.values((P?s.hi:s.lo).ledI))>5e-5);let C=re(".meter-pin",i);if(C){let O=Math.max(0,...Object.values((P?s.hi:s.lo).ledI)),H=`${P?"on, 3.3 V":"off, 0 V"}`,$=`${(O*1e3).toFixed(1)} mA`;C.textContent!==H&&(C.textContent=H);let X=re(".meter-led",i);X.textContent!==$&&(X.textContent=$)}vn("[data-line]",i).forEach(O=>O.classList.toggle("now",A()&&!a&&O.dataset.line==="on"===P))}setInterval(w,50);let R=!1;function b(I,E){let N=`${sa(ii(I))}, ${I.type==="led"?E==="a"?"long leg (+)":"short leg (\u2212)":E==="a"?"from":"to"}`,P=Ee("input",{value:I[E],size:4,maxlength:5,"aria-label":N,spellcheck:"false",autocapitalize:"none",autocomplete:"off",enterkeyhint:"done","data-f":I.id+E}),C=()=>{if(R)return;let O=P.value.trim().replace("\u2212","-"),H=/^[lr][+-]/i.test(O)?O.toUpperCase():O.toLowerCase();if(H===I[E]){P.value=H;return}g(I.id,{a:I.a,b:I.b,[E]:H})||(P.value=I[E])};return P.addEventListener("change",C),P.addEventListener("focus",()=>{P.select(),u?.select({id:I.id,end:E},!0)}),P.addEventListener("blur",()=>u?.select(null,!0)),P}function _(){let I=re(".wires tbody",i),E=document.activeElement?.dataset?.f;R=!0,I.replaceChildren(...n.parts.map(C=>Ee("tr",{},Ee("th",{scope:"row"},Ee("i",{class:"dot","data-kind":C.type==="wire"?C.color:C.type}),sa(ii(C))),Ee("td",{},C.type==="led"?Ee("span",{class:"leg","aria-hidden":"true"},"+"):null,b(C,"a")),Ee("td",{},C.type==="led"?Ee("span",{class:"leg","aria-hidden":"true"},"\u2212"):null,b(C,"b")),Ee("td",{class:"act"},C.type==="led"?Ee("button",{type:"button","data-f":"flip",onclick:()=>m(()=>{[C.a,C.b]=[C.b,C.a]})},"Flip"):null,C.type==="resistor"?Ee("select",{"aria-label":"Resistor value","data-f":"ohms",onchange:O=>m(()=>{C.ohms=+O.target.value})},Q_.map(([O,H])=>Ee("option",{value:O,selected:O===C.ohms},H))):null,C.type==="wire"?Ee("button",{type:"button","data-f":"rm"+C.id,"aria-label":`Remove the ${ii(C)}`,onclick:()=>m(()=>{n.parts=n.parts.filter(O=>O!==C)})},"Remove"):null)))),R=!1,E&&re(`[data-f="${E}"]`,i)?.focus({preventScroll:!0}),re(".undo",i).disabled=!r.length,re(".add",i).disabled=n.parts.filter(C=>C.type==="wire").length>=6;let N=n.code,P=bl(N.pin);re(".c-pin",i).value=N.pin,re(".c-on",i).value=N.on,re(".c-off",i).value=N.off,re(".c-note",i).textContent=`# pin ${P.n}`,vn(".try button",i).forEach(C=>C.setAttribute("aria-pressed",String(C.dataset.name===l)))}if(e){re(".c-pin",i).append(...De.filter(E=>E.gp!==void 0).sort((E,N)=>E.gp-N.gp).map(E=>Ee("option",{value:E.gp},E.gp))),re(".c-pin",i).addEventListener("change",E=>m(()=>{n.code.pin=+E.target.value},l));for(let E of["on","off"])re(".c-"+E,i).addEventListener("change",N=>{let P=Math.round(Math.min(5,Math.max(.2,parseFloat(N.target.value)||1))*10)/10;P===n.code[E]?N.target.value=P:m(()=>{n.code[E]=P,o=performance.now()},l)});re(".undo",i).addEventListener("click",()=>{let E=r.pop();E&&(n=E.layout,l=E.trying,M(""),x())}),re(".reset",i).addEventListener("click",()=>m(()=>{n=js(t.layout)})),re(".add",i).addEventListener("click",()=>{let E=n.parts.map(H=>H.color),N=tx.find(H=>!E.includes(H))||"red",P=n.parts.flatMap(H=>[H.a,H.b]),C=[30,29,28,27,26,25,24,23,22,21].find(H=>!P.includes(H+"j")&&!P.includes(H+"g")),O=1;for(;n.parts.some(H=>H.id==="s"+O);)O++;C&&(m(()=>n.parts.push({id:"s"+O,type:"wire",label:`${N} wire`,color:N,a:C+"g",b:C+"j"}),l),M(`A ${N} wire is waiting in row ${C}. Move its ends where you want them.`))}),re(".pause",i).addEventListener("click",E=>{a=!a,o=performance.now(),E.currentTarget.textContent=a?"Run":"Stop"});let I=re(".try",i);for(let E of t.experiments)I.append(Ee("li",{},Ee("button",{type:"button","data-name":E.name,"aria-pressed":"false",onclick:()=>{m(()=>{n=js(t.layout);for(let[C,O]of Object.entries(E.change))Object.assign(C==="code"?n.code:n.parts.find(H=>H.id===C),O)},E.name);let N=c.getBoundingClientRect();Math.min(N.bottom,innerHeight)-Math.max(N.top,0)<Math.min(N.height,innerHeight)*.85&&c.scrollIntoView({block:"start"})}},Ee("b",{},E.name),Ee("span",{},E.ask))));vn("[data-view]",i).filter(E=>E.tagName==="BUTTON").forEach(E=>E.addEventListener("click",()=>{u?.setView(E.dataset.view),vn("button[data-view]",i).forEach(N=>N.setAttribute("aria-pressed",String(N===E)))})),vn("[data-zoom]",i).forEach(E=>E.addEventListener("click",()=>u?.zoom(+E.dataset.zoom))),re(".t-dark",i).addEventListener("change",E=>u?.setDark(E.target.checked)),re(".t-lab",i).addEventListener("change",E=>u?.setLabels(E.target.checked)),re(".t-flow",i).addEventListener("change",E=>u?.setShow(E.target.checked))}else re(".reset",i)?.addEventListener("click",()=>m(()=>{n=js(t.layout)}));let S=re(".lights",i);S?.addEventListener("click",()=>{let I=S.getAttribute("aria-pressed")!=="true";S.setAttribute("aria-pressed",String(I)),document.body.classList.toggle("dark-bench",I),u?.setDark(I)}),x(!1),w(),i.lab={lab:u,get layout(){return n},get result(){return s}}}vn(".lab").forEach(nx);vn("[data-guide]").forEach(i=>{let t=JSON.parse(re('script[type="application/json"]',i).textContent),e=vn(".chapter",i),n=Object.fromEntries(t.layout.parts.map(p=>[p.id,p])),s=wl(t.layout),r=performance.now(),a=p=>({code:t.layout.code,parts:[...(p.parts||[]).map(M=>({...n[M]})),...Object.entries(p.float||{}).map(([M,m])=>({...n[M],...m}))]}),o,l=t.scenes[0];try{o=sh(re(".stage",i),{layout:a(l),view:l.view,interactive:!1}),i.classList.add("has-3d")}catch(p){console.warn("3D is not available",p),i.classList.add("no-3d");return}let c=-1,h=p=>{if(p===c)return;c=p;let M=t.scenes[p];o.setScene({...M,layout:a(M)}),M.run&&o.setAnalysis(s),e.forEach((m,g)=>{m.classList.toggle("on",g===p),m.classList.toggle("done",g<p)}),i.dataset.chapter=p+1},d=()=>{let p=i.getBoundingClientRect();if(p.bottom<-200||p.top>innerHeight+200)return;let M=innerHeight*(innerWidth<=1e3?.72:.5),m=0;e.forEach((g,x)=>{g.getBoundingClientRect().top<=M&&(m=x)}),h(m),i.style.setProperty("--p",Math.min(1,Math.max(0,(M-p.top)/p.height)))},u=0,f=()=>{u||=requestAnimationFrame(()=>{u=0,d()})};addEventListener("scroll",f,{passive:!0}),addEventListener("resize",f),h(0),d(),setInterval(()=>{let p=t.scenes[c],{on:M,off:m}=t.layout.code;o.setOn(!!p.run&&(p.solid||(performance.now()-r)/1e3%(M+m)<M))},50),i.lab={lab:o}});vn(".morse").forEach(i=>{let t=re("#word",i),e=re(".marks",i),n=re(".bulb",i),s=re("#morse-src",i),r=re(".morse-hint",i),{pin:a,phys:o}=i.dataset,l=[],c=0,h=0,d=!1,u=()=>{if(clearTimeout(h),!d||!l.length){n.classList.remove("lit");return}let p=l[c];n.classList.toggle("lit",p.on),[...e.children].forEach((M,m)=>M.classList.toggle("now",m===p.letter)),c=(c+1)%l.length,h=setTimeout(u,p.units*rh*1e3)},f=()=>{let p=wd(t.value),M=t.value.trim()!==""&&p!==t.value.toUpperCase().trim();if(r.textContent=p?M?`Only A to Z and 0 to 9 have codes here, so this sends ${p}.`:"Letters and numbers, up to 10.":"Type at least one letter or number.",!p){l=[],e.replaceChildren(),u();return}l=Td(p),c=0,s.textContent=Ad(p,a,o),e.replaceChildren(...[...p].map(m=>Ee("span",{},Ee("b",{},m),Ee("span",{},[...vl[m]].map(g=>Ee("i",{class:g==="."?"dit":"dah"})))))),u()};t.addEventListener("input",f),new IntersectionObserver(([p])=>{p.isIntersecting!==d&&(d=p.isIntersecting,c=0,u())}).observe(i),f()});var Rd=(i,t=0)=>i.replaceChildren(Ee("iframe",{src:i.dataset.src+(t?`&start=${t}`:""),title:i.dataset.title,allow:"autoplay; encrypted-media; picture-in-picture; fullscreen",allowfullscreen:!0,referrerpolicy:"strict-origin-when-cross-origin"}));vn(".video[data-src]").forEach(i=>re("button",i)?.addEventListener("click",()=>Rd(i)));vn("[data-seek]").forEach(i=>i.addEventListener("click",()=>{let t=re("#video");t&&(Rd(t,+i.dataset.seek),t.scrollIntoView({block:"center"}))}));vn(".copy").forEach(i=>i.addEventListener("click",async()=>{let t=re(i.dataset.target).textContent,e=!0;try{await navigator.clipboard.writeText(t)}catch{let n=getSelection(),s=document.createRange();s.selectNodeContents(re(i.dataset.target)),n.removeAllRanges(),n.addRange(s),e=document.execCommand("copy")}i.textContent=e?"Copied":"Press Ctrl+C",setTimeout(()=>{i.textContent="Copy code"},1800)}));var ah=vn(".toc a");if(ah.length){let i=new IntersectionObserver(t=>t.forEach(e=>{e.isIntersecting&&ah.forEach(n=>n.hash==="#"+e.target.id?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current"))}),{rootMargin:"-20% 0px -70% 0px"});ah.forEach(t=>{let e=re(t.hash);e&&i.observe(e)})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
