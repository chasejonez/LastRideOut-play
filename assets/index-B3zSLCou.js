(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=!!globalThis.__lroBuild9,t=e=>document.getElementById(e),n={meta:`lro.meta.v1`,meta2:`lro.meta.v2`,roster:`lro.roster.v1`,pick:`lro.pick`,gfx:`lro.gfx`,tilt:`lro.tilt`,journey:`lro.journey.v1`};function r(e){try{return localStorage.getItem(e)}catch{return null}}function i(e,t){try{localStorage.setItem(e,t)}catch{}}function a(e){try{localStorage.removeItem(e)}catch{}}var o=`v1`;function s(e){try{let t=JSON.parse(r(e)||`null`);if(t&&typeof t.caps==`number`)return{caps:t.caps,lv:{...t.lv||{}}}}catch{}return null}function c(t){i(e?n.meta:n.meta2,JSON.stringify(t)),e||(o=`v2`)}var l={drifter:{n:`Drifter`,d:`Pistol. Nothing special, nothing to lose.`,w:{pistol:1},c:`#c7782f`,fw:`gun`,b:`barricade`},deputy:{n:`Deputy`,d:`Pistol at level 2. All damage +15%.`,w:{pistol:2},dmg:.15,c:`#7a7350`,fw:`gun`,b:`flare`},farmhand:{n:`Farmhand`,d:`Starts with the bat instead of a gun. +30 max health.`,w:{pistol:0,bat:1},hp:30,c:`#8a5a32`,fw:`melee`,b:`spikes`},nurse:{n:`Nurse`,d:`Pistol. First aid kits heal twice as much.`,w:{pistol:1},med:2,c:`#4f9aa3`,fw:`gun`,b:`aid`},mechanic:{n:`Mechanic`,d:`Pistol. Starts the truck with just 1 part.`,w:{pistol:1},need:1,c:`#34508a`,fw:`gun`,b:`fence`},hunter:{n:`Hunter`,d:`Shotgun instead of a pistol.`,w:{pistol:0,shotgun:1},c:`#4f6b3a`,fw:`spread`,b:`trap`}},u=`drifter`,d=[`fuel`,`battery`,`keys`],f={lockedPerMap:1,maxPerJourney:2,genericShirts:[`#7d7a70`,`#6f7a82`,`#8a7560`,`#6c7560`,`#857a8a`]},p=[`Mara`,`Dale`,`Rosa`,`Hank`,`June`,`Earl`,`Tess`,`Cody`,`Lou`,`Nadine`,`Wes`,`Bea`,`Otis`,`Ruth`],m={state:`menu`,menuScr:`title`,G:null,P:null,LV:0,curSeed:0,menuSeed:1,nextSeed:null,b9Seed:0,stressTier:0,zgrid:new Map,fpsOn:!1,meta:function(){if(!e){let e=s(n.meta2);if(e)return o=`v2`,e}return o=`v1`,s(n.meta)||{caps:0,lv:{}}}(),roster:[u],chosen:u};{let e=function(e,t){let i=[t],a=t;try{let o=JSON.parse(r(n.roster)||`[]`);Array.isArray(o)&&(i=[...new Set([t,...o.filter(e)])]);let s=r(n.pick);i.includes(s)&&(a=s)}catch{}return{roster:i,chosen:a}}(e=>!!l[e],u);m.roster=e.roster,m.chosen=e.chosen}var h=[],g=[],_=[],v=[],y=[],b=[],x=[],S=[],C=[],w=[],T=e=>{e.length=0},E=(e,t)=>{let n=e.filter(t);e.length=0,e.push(...n)},D=e=>m.meta.lv[e]||0,O={number:33,date:`23 Dec`,note:`M2: vehicles out, their perks, and losing the last ride`},k=()=>`Build ${O.date} · ${O.number} (${O.note})`,A={halfW:90,exitDist:400,timeFloorMin:6.5,spawnPerSec:2.5,capBase:48,capPerDensity:44,maxZ:380,speed:7.2,hp:100,magnet:3.2,finaleSec:50,despawn:75,dmgPerThreat:.16,maxFollowers:2,rescues:3,barCost:4,barHp:180,scrapChance:.08,medChance:.008,medChanceBrute:.35,medHeal:.2},ee={base:5,perLevel:4,perLevelSq:.45},te=e=>Math.floor(ee.base+e*ee.perLevel+e*e*ee.perLevelSq),j=[0,.08,.35,.55,.85],ne=[.08,.35,.55,.85,1],re={lvl:[1,4,9,15,23],perStop:12},ie=[.5,1,2,3.5,5,6.5],ae={finaleBase:.4,finaleRamp:.8,stressPerTier:.5,hpPerThreat:.32},M={capMaxMul:1.6,spawnOneCapMul:1.25,spawnOneCapPad:55,finaleCapBase:20,finaleCapRamp:40,finaleRateBase:1.3,finaleRateRamp:.7,noiseRate:.08,noiseRateMax:.9,noiseDecay:.35,radiusPad:3,radiusTopMul:1.45,ringJitter:4,burstJitter:6,hordeJitter:8,tries:8,hordeArc:.9,zoneBurstBase:12,zoneBurstPerZone:10,nightThreshold:1.15,nightDensity:1.25},oe={firstAt:80,minMapTime:40,warnAt:4,base:16,perThreat:9,showFor:4,nextMin:70,nextMax:95,nextPerThreat:5,nextFloor:45},se={burst:20,shake:.6,nightMinTod:.85},N={radius:.4,contactPad:.45,hurtFlash:.25,shakeRate:2,shakeMax:.35,lowHp:.3,beatEvery:.85,revive:{hp:.5,invuln:2.5,pushRadius:7,pushTime:.3,pushSpeed:16},gooSlow:.55,waterSlow:.6},P={gemCap:700,scrapCap:400,medCap:40,medLife:45,medCrewHeal:.25,pickupDist:.7,medDist:1.6,pullMin:12,pullMax:30,pullFalloff:2},ce={radius:1.5,scrapChance:.55,scrapMin:2,scrapRand:3,medChance:.8,xpFrac:.4,medOffset:.9},F={radius:2.4,seen:45,scrapMin:4,scrapRand:5,ruralScrap:3,ruralZone:3,leadChance:.65,healMaxHp:25,firstAid:25,upgradeChance:.4,firstAidChance:.7,xpFrac:.7},le={seen:45,joinDist:3,fullToastEvery:4},ue={nearShort:5,nearLong:6.5,longOver:6},de={startSpeed:3,accel:10,maxSpeed:28,fadeAt:1.5,loadAt:2.5,heal:.25},fe={perStop:15,killsPer:50,perCompanion:10,winMul:2,scrapPerTab:2},I={killsPer:8,perLevel:2,perZone:6,perEscape:40,winBonus:60},pe={choices:3,weightNewWeapon:1.3,weightWeapon:1,weightPassive:.8,weightCrew:.9,maxWeapon:5,maxPassive:5},me={groanMin:1.5,groanRand:3,groanMinZombies:3},he={mapSeconds:600},L={max:9999999},ge=`attached`,R=1e3,z=1001,_e=1002,ve=1003,ye=1004,be=1005,xe=1006,Se=1007,Ce=1008,we=1009,Te=1010,Ee=1011,et=1012,tt=1013,nt=1014,rt=1015,it=1016,at=1017,ot=1018,st=1020,ct=35902,lt=1021,ut=1022,dt=1023,ft=1024,pt=1025,mt=1026,ht=1027,gt=1028,_t=1029,vt=1030,yt=1031,bt=1033,xt=33776,St=33777,Ct=33778,wt=33779,Tt=35840,Et=35841,en=35842,tn=35843,nn=36196,rn=37492,an=37496,on=37808,sn=37809,cn=37810,ln=37811,un=37812,dn=37813,fn=37814,pn=37815,mn=37816,hn=37817,gn=37818,_n=37819,vn=37820,yn=37821,bn=36492,xn=36494,Sn=36495,Cn=36283,wn=36284,Tn=36285,En=36286,er=2200,tr=2201,nr=2202,rr=2300,ir=2301,ar=2302,or=2400,sr=2401,cr=2402,lr=2500,ur=2501,dr=3200,fr=3201,pr=`srgb`,mr=`srgb-linear`,hr=`linear`,gr=`srgb`,_r=7680,vr=35044,yr=35048,br=2e3,xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},Sr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Cr=1234567,wr=Math.PI/180,Tr=180/Math.PI;function Er(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Sr[e&255]+Sr[e>>8&255]+Sr[e>>16&255]+Sr[e>>24&255]+`-`+Sr[t&255]+Sr[t>>8&255]+`-`+Sr[t>>16&15|64]+Sr[t>>24&255]+`-`+Sr[n&63|128]+Sr[n>>8&255]+`-`+Sr[n>>16&255]+Sr[n>>24&255]+Sr[r&255]+Sr[r>>8&255]+Sr[r>>16&255]+Sr[r>>24&255]).toLowerCase()}function ei(e,t,n){return Math.max(t,Math.min(n,e))}function ti(e,t){return(e%t+t)%t}function ni(e,t,n){return(1-n)*e+n*t}function ri(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function ii(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var ai={DEG2RAD:wr,RAD2DEG:Tr,generateUUID:Er,clamp:ei,euclideanModulo:ti,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ni,damp:function(e,t,n,r){return ni(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ti(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Cr=e);let t=Cr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*wr},radToDeg:function(e){return e*Tr},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ii,denormalize:ri},B=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ei(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(si.makeScale(e,t)),this}rotate(e){return this.premultiply(si.makeRotation(-e)),this}translate(e,t){return this.premultiply(si.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},si=new oi;function ci(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function li(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ui(){let e=li(`canvas`);return e.style.display=`block`,e}var di={};function fi(e){e in di||(di[e]=!0,console.warn(e))}function pi(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function mi(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hi(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var gi={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_i(e.r),e.g=_i(e.g),e.b=_i(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vi(e.r),e.g=vi(e.g),e.b=vi(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?hr:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function _i(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yi=[.64,.33,.3,.6,.15,.06],bi=[.2126,.7152,.0722],xi=[.3127,.329],Si=new oi().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ci=new oi().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gi.define({[mr]:{primaries:yi,whitePoint:xi,transfer:hr,toXYZ:Si,fromXYZ:Ci,luminanceCoefficients:bi,workingColorSpaceConfig:{unpackColorSpace:pr},outputColorSpaceConfig:{drawingBufferColorSpace:pr}},[pr]:{primaries:yi,whitePoint:xi,transfer:gr,toXYZ:Si,fromXYZ:Ci,luminanceCoefficients:bi,outputColorSpaceConfig:{drawingBufferColorSpace:pr}}});var wi,Ti=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=li(`canvas`)),wi.width=e.width,wi.height=e.height;let n=wi.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=li(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_i(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_i(t[e]/255)*255):t[e]=_i(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ei=0,ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=Er(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ta(r[t].image)):e.push(ta(r[t]))}else e=ta(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ta(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ti.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var na=0,ra=class e extends xr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=z,i=z,a=xe,o=Ce,s=dt,c=we,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=Er(),this.name=``,this.source=new ea(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oi,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case R:e.x-=Math.floor(e.x);break;case z:e.x=e.x<0?0:1;break;case _e:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case R:e.y-=Math.floor(e.y);break;case z:e.y=e.y<0?0:1;break;case _e:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ra.DEFAULT_IMAGE=null,ra.DEFAULT_MAPPING=300,ra.DEFAULT_ANISOTROPY=1;var ia=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends xr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ia(0,0,e,t),this.scissorTest=!1,this.viewport=new ia(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let i=new ra(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++)this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ea(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},oa=class extends aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends ra{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=z,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ca=class extends ra{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=z,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},la=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ei(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(da.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(da.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ei(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new V,da=new la,fa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ma.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ma.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ma.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ma):ma.fromBufferAttribute(r,t),ma.applyMatrix4(e.matrixWorld),this.expandByPoint(ma);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ma),ma.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),Ca.subVectors(this.max,Sa),ga.subVectors(e.a,Sa),_a.subVectors(e.b,Sa),va.subVectors(e.c,Sa),ya.subVectors(_a,ga),ba.subVectors(va,_a),xa.subVectors(ga,va);let t=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-xa.z,xa.y,ya.z,0,-ya.x,ba.z,0,-ba.x,xa.z,0,-xa.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-xa.y,xa.x,0];return!Ea(t,ga,_a,va,Ca)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,ga,_a,va,Ca))?!1:(wa.crossVectors(ya,ba),t=[wa.x,wa.y,wa.z],Ea(t,ga,_a,va,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ma).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ma).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pa=[new V,new V,new V,new V,new V,new V,new V,new V],ma=new V,ha=new fa,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=new V,wa=new V,Ta=new V;function Ea(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ta.fromArray(e,a);let o=i.x*Math.abs(Ta.x)+i.y*Math.abs(Ta.y)+i.z*Math.abs(Ta.z),s=t.dot(Ta),c=n.dot(Ta),l=r.dot(Ta);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eo=new fa,to=new V,no=new V,ro=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},io=new V,ao=new V,oo=new V,so=new V,co=new V,lo=new V,uo=new V,fo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,io)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=io.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(io.copy(this.origin).addScaledVector(this.direction,t),io.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ao.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),so.copy(this.origin).sub(ao);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=so.dot(this.direction),s=-so.dot(oo),c=so.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ao).addScaledVector(oo,d),f}intersectSphere(e,t){io.subVectors(e.center,this.origin);let n=io.dot(this.direction),r=io.dot(io)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,io)!==null}intersectTriangle(e,t,n,r,i){co.subVectors(t,e),lo.subVectors(n,e),uo.crossVectors(co,lo);let a=this.direction.dot(uo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;so.subVectors(this.origin,e);let s=o*this.direction.dot(lo.crossVectors(so,lo));if(s<0)return null;let c=o*this.direction.dot(co.cross(so));if(c<0||s+c>a)return null;let l=-o*so.dot(uo);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},H=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/po.setFromMatrixColumn(e,0).length(),i=1/po.setFromMatrixColumn(e,1).length(),a=1/po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ho,e,go)}lookAt(e,t,n){let r=this.elements;return yo.subVectors(e,t),yo.lengthSq()===0&&(yo.z=1),yo.normalize(),_o.crossVectors(n,yo),_o.lengthSq()===0&&(Math.abs(n.z)===1?yo.x+=1e-4:yo.z+=1e-4,yo.normalize(),_o.crossVectors(n,yo)),_o.normalize(),vo.crossVectors(yo,_o),r[0]=_o.x,r[4]=vo.x,r[8]=yo.x,r[1]=_o.y,r[5]=vo.y,r[9]=yo.y,r[2]=_o.z,r[6]=vo.z,r[10]=yo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*ie,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*ie,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*ie,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=po.set(r[0],r[1],r[2]).length(),a=po.set(r[4],r[5],r[6]).length(),o=po.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],mo.copy(this);let s=1/i,c=1/a,l=1/o;return mo.elements[0]*=s,mo.elements[1]*=s,mo.elements[2]*=s,mo.elements[4]*=c,mo.elements[5]*=c,mo.elements[6]*=c,mo.elements[8]*=l,mo.elements[9]*=l,mo.elements[10]*=l,t.setFromRotationMatrix(mo),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=br){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=br){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},po=new V,mo=new H,ho=new V(0,0,0),go=new V(1,1,1),_o=new V,vo=new V,yo=new V,bo=new H,xo=new la,So=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ei(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ei(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ei(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ei(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ei(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ei(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xo.setFromEuler(this),this.setFromQuaternion(xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};So.DEFAULT_ORDER=`XYZ`;var Co=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wo=0,To=new V,Eo=new la,es=new H,ts=new V,ns=new V,rs=new V,is=new la,as=new V(1,0,0),os=new V(0,1,0),ss=new V(0,0,1),cs={type:`added`},ls={type:`removed`},us={type:`childadded`,child:null},ds={type:`childremoved`,child:null},fs=class e extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=Er(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new So,r=new la,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new oi}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(as,e)}rotateY(e){return this.rotateOnAxis(os,e)}rotateZ(e){return this.rotateOnAxis(ss,e)}translateOnAxis(e,t){return To.copy(e).applyQuaternion(this.quaternion),this.position.add(To.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(as,e)}translateY(e){return this.translateOnAxis(os,e)}translateZ(e){return this.translateOnAxis(ss,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ts.copy(e):ts.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ns,ts,this.up):es.lookAt(ts,ns,this.up),this.quaternion.setFromRotationMatrix(es),r&&(es.extractRotation(r.matrixWorld),Eo.setFromRotationMatrix(es),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cs),us.child=e,this.dispatchEvent(us),us.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ls),ds.child=e,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cs),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,rs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,is,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};fs.DEFAULT_UP=new V(0,1,0),fs.DEFAULT_MATRIX_AUTO_UPDATE=!0,fs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ps=new V,ms=new V,hs=new V,gs=new V,_s=new V,vs=new V,ys=new V,bs=new V,xs=new V,Ss=new V,Cs=new ia,ws=new ia,Ts=new ia,Es=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ps.subVectors(e,t),r.cross(ps);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ps.subVectors(r,t),ms.subVectors(n,t),hs.subVectors(e,t);let a=ps.dot(ps),o=ps.dot(ms),s=ps.dot(hs),c=ms.dot(ms),l=ms.dot(hs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gs)!==null&&gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gs.x),s.addScaledVector(a,gs.y),s.addScaledVector(o,gs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Cs.setScalar(0),ws.setScalar(0),Ts.setScalar(0),Cs.fromBufferAttribute(e,t),ws.fromBufferAttribute(e,n),Ts.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cs,i.x),a.addScaledVector(ws,i.y),a.addScaledVector(Ts,i.z),a}static isFrontFacing(e,t,n,r){return ps.subVectors(n,t),ms.subVectors(e,t),ps.cross(ms).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ps.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),ps.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_s.subVectors(r,n),vs.subVectors(i,n),bs.subVectors(e,n);let s=_s.dot(bs),c=vs.dot(bs);if(s<=0&&c<=0)return t.copy(n);xs.subVectors(e,r);let l=_s.dot(xs),u=vs.dot(xs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(_s,a);Ss.subVectors(e,i);let f=_s.dot(Ss),p=vs.dot(Ss);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vs,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ys.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ys,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_s,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ec={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},tc={h:0,s:0,l:0},nc={h:0,s:0,l:0};function rc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gi.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=gi.workingColorSpace){return this.r=e,this.g=t,this.b=n,gi.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=gi.workingColorSpace){if(e=ti(e,1),t=ei(t,0,1),n=ei(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=rc(i,r,e+1/3),this.g=rc(i,r,e),this.b=rc(i,r,e-1/3)}return gi.toWorkingColorSpace(this,r),this}setStyle(e,t=pr){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pr){let n=ec[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pr){return gi.fromWorkingColorSpace(ic.copy(this),e),Math.round(ei(ic.r*255,0,255))*65536+Math.round(ei(ic.g*255,0,255))*256+Math.round(ei(ic.b*255,0,255))}getHexString(e=pr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gi.workingColorSpace){gi.fromWorkingColorSpace(ic.copy(this),t);let n=ic.r,r=ic.g,i=ic.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gi.workingColorSpace){return gi.fromWorkingColorSpace(ic.copy(this),t),e.r=ic.r,e.g=ic.g,e.b=ic.b,e}getStyle(e=pr){gi.fromWorkingColorSpace(ic.copy(this),e);let t=ic.r,n=ic.g,r=ic.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(tc),this.setHSL(tc.h+e,tc.s+t,tc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tc),e.getHSL(nc);let n=ni(tc.h,nc.h,t),r=ni(tc.s,nc.s,t),i=ni(tc.l,nc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ic=new U;U.NAMES=ec;var ac=0,oc=class extends xr{static get type(){return`Material`}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=Er(),this.name=``,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn(`Material: onBuild() has been removed.`)}},sc=class extends oc{static get type(){return`MeshBasicMaterial`}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new So,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cc=new V,lc=new B,uc=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vr,this.updateRanges=[],this.gpuType=rt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix4(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyNormalMatrix(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.transformDirection(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ii(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array),r=ii(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array),r=ii(r,this.array),i=ii(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},dc=class extends uc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fc=class extends uc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pc=class extends uc{constructor(e,t,n){super(new Float32Array(e),t,n)}},mc=0,hc=new H,gc=new fs,_c=new V,vc=new fa,yc=new fa,bc=new V,xc=class e extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=Er(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ci(e)?fc:dc)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new oi().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hc.makeRotationFromQuaternion(e),this.applyMatrix4(hc),this}rotateX(e){return hc.makeRotationX(e),this.applyMatrix4(hc),this}rotateY(e){return hc.makeRotationY(e),this.applyMatrix4(hc),this}rotateZ(e){return hc.makeRotationZ(e),this.applyMatrix4(hc),this}translate(e,t,n){return hc.makeTranslation(e,t,n),this.applyMatrix4(hc),this}scale(e,t,n){return hc.makeScale(e,t,n),this.applyMatrix4(hc),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_c).negate(),this.translate(_c.x,_c.y,_c.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new pc(t,3))}else{for(let n=0,r=t.count;n<r;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vc.setFromBufferAttribute(n),this.morphTargetsRelative?(bc.addVectors(this.boundingBox.min,vc.min),this.boundingBox.expandByPoint(bc),bc.addVectors(this.boundingBox.max,vc.max),this.boundingBox.expandByPoint(bc)):(this.boundingBox.expandByPoint(vc.min),this.boundingBox.expandByPoint(vc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(vc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yc.setFromBufferAttribute(n),this.morphTargetsRelative?(bc.addVectors(vc.min,yc.min),vc.expandByPoint(bc),bc.addVectors(vc.max,yc.max),vc.expandByPoint(bc)):(vc.expandByPoint(yc.min),vc.expandByPoint(yc.max))}vc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bc.fromBufferAttribute(a,t),o&&(_c.fromBufferAttribute(e,t),bc.add(_c)),r=Math.max(r,n.distanceToSquared(bc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new uc(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new B,f=new B,p=new B,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new uc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bc.fromBufferAttribute(e,t),bc.normalize(),e.setXYZ(t,bc.x,bc.y,bc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new uc(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sc=new H,Cc=new fo,wc=new ro,Tc=new V,Ec=new V,el=new V,tl=new V,nl=new V,rl=new V,il=new V,al=new V,W=class extends fs{constructor(e=new xc,t=new sc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rl.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(nl.fromBufferAttribute(s,e),a?rl.addScaledVector(nl,r):rl.addScaledVector(nl.sub(t),r))}t.add(rl)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(i),Cc.copy(e.ray).recast(e.near),wc.containsPoint(Cc.origin)===!1&&(Cc.intersectSphere(wc,Tc)===null||Cc.origin.distanceToSquared(Tc)>(e.far-e.near)**2)||(Sc.copy(i).invert(),Cc.copy(e.ray).applyMatrix4(Sc),(n.boundingBox===null||Cc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ol(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;al.copy(s),al.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(al);return c<n.near||c>n.far?null:{distance:c,point:al.clone(),object:e}}function sl(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ec),e.getVertexPosition(c,el),e.getVertexPosition(l,tl);let u=ol(e,t,n,r,Ec,el,tl,il);if(u){let e=new V;Es.getBarycoord(il,Ec,el,tl,e),i&&(u.uv=Es.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=Es.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=Es.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};Es.getNormal(Ec,el,tl,t.normal),u.face=t,u.barycoord=e}return u}var cl=class e extends xc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new pc(c,3)),this.setAttribute(`normal`,new pc(l,3)),this.setAttribute(`uv`,new pc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ll(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function ul(e){let t={};for(let n=0;n<e.length;n++){let r=ll(e[n]);for(let e in r)t[e]=r[e]}return t}function dl(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gi.workingColorSpace}var pl={clone:ll,merge:ul},ml=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gl=class extends oc{static get type(){return`ShaderMaterial`}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ml,this.fragmentShader=hl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ll(e.uniforms),this.uniformsGroups=dl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_l=class extends fs{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=br}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vl=new V,yl=new B,bl=new B,xl=class extends _l{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vl.x,vl.y).multiplyScalar(-e/vl.z),vl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vl.x,vl.y).multiplyScalar(-e/vl.z)}getViewSize(e,t){return this.getViewBounds(e,yl,bl),t.subVectors(bl,yl)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sl=-90,Cl=1,wl=class extends fs{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xl(Sl,Cl,e,t);r.layers=this.layers,this.add(r);let i=new xl(Sl,Cl,e,t);i.layers=this.layers,this.add(i);let a=new xl(Sl,Cl,e,t);a.layers=this.layers,this.add(a);let o=new xl(Sl,Cl,e,t);o.layers=this.layers,this.add(o);let s=new xl(Sl,Cl,e,t);s.layers=this.layers,this.add(s);let c=new xl(Sl,Cl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tl=class extends ra{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},El=class extends oa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?xe:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cl(5,5,5),i=new gl({name:`CubemapFromEquirect`,uniforms:ll(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=xe),new wl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},eu=new V,tu=new V,nu=new oi,ru=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=eu.subVectors(n,t).cross(tu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nu.getNormalMatrix(e),r=this.coplanarPoint(eu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},iu=new ro,au=new V,ou=class{constructor(e=new ru,t=new ru,n=new ru,r=new ru,i=new ru,a=new ru){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=br){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),iu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),iu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(iu)}intersectsSprite(e){return iu.center.set(0,0,0),iu.radius=.7071067811865476,iu.applyMatrix4(e.matrixWorld),this.intersectsSphere(iu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(au.x=r.normal.x>0?e.max.x:e.min.x,au.y=r.normal.y>0?e.max.y:e.min.y,au.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(au)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function su(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cu(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var lu=class e extends xc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new pc(p,3)),this.setAttribute(`normal`,new pc(m,3)),this.setAttribute(`uv`,new pc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},uu={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new oi},alphaMap:{value:null},alphaMapTransform:{value:new oi},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oi}},envmap:{envMap:{value:null},envMapRotation:{value:new oi},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oi}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oi}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oi},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oi},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oi},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oi}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oi}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oi}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oi},alphaTest:{value:0},uvTransform:{value:new oi}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oi},alphaMap:{value:null},alphaMapTransform:{value:new oi},alphaTest:{value:0}}},du={basic:{uniforms:ul([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:uu.meshbasic_vert,fragmentShader:uu.meshbasic_frag},lambert:{uniforms:ul([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:uu.meshlambert_vert,fragmentShader:uu.meshlambert_frag},phong:{uniforms:ul([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30}}]),vertexShader:uu.meshphong_vert,fragmentShader:uu.meshphong_frag},standard:{uniforms:ul([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:uu.meshphysical_vert,fragmentShader:uu.meshphysical_frag},toon:{uniforms:ul([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:uu.meshtoon_vert,fragmentShader:uu.meshtoon_frag},matcap:{uniforms:ul([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:uu.meshmatcap_vert,fragmentShader:uu.meshmatcap_frag},points:{uniforms:ul([G.points,G.fog]),vertexShader:uu.points_vert,fragmentShader:uu.points_frag},dashed:{uniforms:ul([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:uu.linedashed_vert,fragmentShader:uu.linedashed_frag},depth:{uniforms:ul([G.common,G.displacementmap]),vertexShader:uu.depth_vert,fragmentShader:uu.depth_frag},normal:{uniforms:ul([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:uu.meshnormal_vert,fragmentShader:uu.meshnormal_frag},sprite:{uniforms:ul([G.sprite,G.fog]),vertexShader:uu.sprite_vert,fragmentShader:uu.sprite_frag},background:{uniforms:{uvTransform:{value:new oi},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:uu.background_vert,fragmentShader:uu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oi}},vertexShader:uu.backgroundCube_vert,fragmentShader:uu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:uu.cube_vert,fragmentShader:uu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:uu.equirect_vert,fragmentShader:uu.equirect_frag},distanceRGBA:{uniforms:ul([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:uu.distanceRGBA_vert,fragmentShader:uu.distanceRGBA_frag},shadow:{uniforms:ul([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:uu.shadow_vert,fragmentShader:uu.shadow_frag}};du.physical={uniforms:ul([du.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oi},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oi},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oi},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oi},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oi},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oi},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oi},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oi},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oi},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oi},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oi},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oi}}]),vertexShader:uu.meshphysical_vert,fragmentShader:uu.meshphysical_frag};var fu={r:0,b:0,g:0},pu=new So,mu=new H;function hu(e,t,n,r,i,a,o){let s=new U(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(fu,fl(e)),r.buffers.color.setClear(fu.r,fu.g,fu.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new W(new cl(1,1,1),new gl({name:`BackgroundCubeMaterial`,uniforms:ll(du.backgroundCube.uniforms),vertexShader:du.backgroundCube.vertexShader,fragmentShader:du.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),pu.copy(n.backgroundRotation),pu.x*=-1,pu.y*=-1,pu.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(pu.y*=-1,pu.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mu.makeRotationFromEuler(pu)),u.material.toneMapped=gi.getTransfer(r.colorSpace)!==gr,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new W(new lu(2,2),new gl({name:`BackgroundMaterial`,uniforms:ll(du.background.uniforms),vertexShader:du.background.vertexShader,fragmentShader:du.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=gi.getTransfer(r.colorSpace)!==gr,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}}}function gu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function _u(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function vu(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reverseDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function yu(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ru,s=new oi,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function bu(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new El(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var xu=class extends _l{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Su=4,Cu=[.125,.215,.35,.446,.526,.582],wu=20,Tu=new xu,Eu=new U,ed=null,td=0,nd=0,rd=!1,id=(1+Math.sqrt(5))/2,ad=1/id,od=[new V(-id,ad,0),new V(id,ad,0),new V(-ad,0,id),new V(ad,0,id),new V(0,id,-ad),new V(0,id,ad),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],sd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){ed=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ed,td,nd),this._renderer.xr.enabled=rd,e.scissorTest=!1,ud(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ed=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xe,minFilter:xe,generateMipmaps:!1,type:it,format:dt,colorSpace:mr,depthBuffer:!1},r=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cd(r)),this._blurMaterial=dd(r,e,t)}return r}_compileMaterial(e){let t=new W(this._lodPlanes[0],e);this._renderer.compile(t,Tu)}_sceneToCubeUV(e,t,n,r){let i=new xl(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(Eu),s.toneMapping=0,s.autoClear=!1;let u=new sc({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new W(new cl,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(Eu),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;ud(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new W(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;ud(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Tu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=od[(r-t-1)%od.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new W(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):wu;m>wu&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wu}`);let h=[],g=0;for(let e=0;e<wu;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];ud(t,3*v*(r>_-Su?r-_+Su:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Tu)}};function cd(e){let t=[],n=[],r=[],i=e,a=e-Su+1+Cu.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Su?s=Cu[o-e+Su-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new xc;h.setAttribute(`position`,new uc(f,3)),h.setAttribute(`uv`,new uc(p,2)),h.setAttribute(`faceIndex`,new uc(m,1)),t.push(h),i>Su&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function ld(e,t,n){let r=new oa(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function ud(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function dd(e,t,n){let r=new Float32Array(wu),i=new V(0,1,0);return new gl({name:`SphericalGaussianBlur`,defines:{n:wu,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fd(){return new gl({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pd(){return new gl({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function md(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hd(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new sd(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new sd(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function gd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fi(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function _d(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(ci(n)?fc:dc)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function vd(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function yd(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function bd(e,t,n){let r=new WeakMap,i=new ia;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new sa(h,p,m,u);g.type=rt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function xd(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var Sd=class extends ra{constructor(e,t,n,r,i,a,o,s,c,l=mt){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=nt),n===void 0&&l===1027&&(n=st),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?ve:o,this.minFilter=s===void 0?ve:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cd=new ra,wd=new Sd(1,1),Td=new sa,Ed=new ca,ef=new Tl,tf=[],nf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function sf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=tf[i];if(a===void 0&&(a=new Float32Array(i),tf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function lf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function uf(e,t){let n=nf[t];n===void 0&&(n=new Int32Array(t),nf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function df(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ff(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cf(n,t))return;e.uniform2fv(this.addr,t),lf(n,t)}}function pf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cf(n,t))return;e.uniform3fv(this.addr,t),lf(n,t)}}function mf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cf(n,t))return;e.uniform4fv(this.addr,t),lf(n,t)}}function hf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),lf(n,t)}else{if(cf(n,r))return;of.set(r),e.uniformMatrix2fv(this.addr,!1,of),lf(n,r)}}function gf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),lf(n,t)}else{if(cf(n,r))return;af.set(r),e.uniformMatrix3fv(this.addr,!1,af),lf(n,r)}}function _f(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),lf(n,t)}else{if(cf(n,r))return;rf.set(r),e.uniformMatrix4fv(this.addr,!1,rf),lf(n,r)}}function vf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cf(n,t))return;e.uniform2iv(this.addr,t),lf(n,t)}}function bf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cf(n,t))return;e.uniform3iv(this.addr,t),lf(n,t)}}function xf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cf(n,t))return;e.uniform4iv(this.addr,t),lf(n,t)}}function Sf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cf(n,t))return;e.uniform2uiv(this.addr,t),lf(n,t)}}function wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cf(n,t))return;e.uniform3uiv(this.addr,t),lf(n,t)}}function Tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cf(n,t))return;e.uniform4uiv(this.addr,t),lf(n,t)}}function Ef(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(wd.compareFunction=515,a=wd):a=Cd,n.setTexture2D(t||a,i)}function ep(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ed,i)}function tp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ef,i)}function np(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Td,i)}function rp(e){switch(e){case 5126:return df;case 35664:return ff;case 35665:return pf;case 35666:return mf;case 35674:return hf;case 35675:return gf;case 35676:return _f;case 5124:case 35670:return vf;case 35667:case 35671:return yf;case 35668:case 35672:return bf;case 35669:case 35673:return xf;case 5125:return Sf;case 36294:return Cf;case 36295:return wf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ef;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return tp;case 36289:case 36303:case 36311:case 36292:return np}}function ip(e,t){e.uniform1fv(this.addr,t)}function ap(e,t){let n=sf(t,this.size,2);e.uniform2fv(this.addr,n)}function op(e,t){let n=sf(t,this.size,3);e.uniform3fv(this.addr,n)}function sp(e,t){let n=sf(t,this.size,4);e.uniform4fv(this.addr,n)}function cp(e,t){let n=sf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function lp(e,t){let n=sf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function up(e,t){let n=sf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dp(e,t){e.uniform1iv(this.addr,t)}function fp(e,t){e.uniform2iv(this.addr,t)}function pp(e,t){e.uniform3iv(this.addr,t)}function mp(e,t){e.uniform4iv(this.addr,t)}function hp(e,t){e.uniform1uiv(this.addr,t)}function gp(e,t){e.uniform2uiv(this.addr,t)}function _p(e,t){e.uniform3uiv(this.addr,t)}function vp(e,t){e.uniform4uiv(this.addr,t)}function yp(e,t,n){let r=this.cache,i=t.length,a=uf(n,i);cf(r,a)||(e.uniform1iv(this.addr,a),lf(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Cd,a[e])}function bp(e,t,n){let r=this.cache,i=t.length,a=uf(n,i);cf(r,a)||(e.uniform1iv(this.addr,a),lf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ed,a[e])}function xp(e,t,n){let r=this.cache,i=t.length,a=uf(n,i);cf(r,a)||(e.uniform1iv(this.addr,a),lf(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ef,a[e])}function Sp(e,t,n){let r=this.cache,i=t.length,a=uf(n,i);cf(r,a)||(e.uniform1iv(this.addr,a),lf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Td,a[e])}function Cp(e){switch(e){case 5126:return ip;case 35664:return ap;case 35665:return op;case 35666:return sp;case 35674:return cp;case 35675:return lp;case 35676:return up;case 5124:case 35670:return dp;case 35667:case 35671:return fp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return hp;case 36294:return gp;case 36295:return _p;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return bp;case 35680:case 36300:case 36308:case 36293:return xp;case 36289:case 36303:case 36311:case 36292:return Sp}}var wp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rp(t.type)}},Tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cp(t.type)}},Ep=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},em=/(\w+)(\])?(\[|\.)?/g;function tm(e,t){e.seq.push(t),e.map[t.id]=t}function nm(e,t,n){let r=e.name,i=r.length;for(em.lastIndex=0;;){let a=em.exec(r),o=em.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tm(n,l===void 0?new wp(s,e,t):new Tp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ep(s),tm(n,e)),n=e}}}var rm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nm(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function im(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var am=37297,om=0;function sm(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cm=new oi;function lm(e){gi._getMatrix(cm,gi.workingColorSpace,e);let t=`mat3( ${cm.elements.map(e=>e.toFixed(4))} )`;switch(gi.getTransfer(e)){case hr:return[t,`LinearTransferOETF`];case gr:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function um(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sm(e.getShaderSource(t),r)}return i}function dm(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var fm=new V;function pm(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function mm(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function hm(e){return e!==``}function gm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _m(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ym(e){return e.replace(vm,xm)}var bm=new Map;function xm(e,t){let n=uu[t];if(n===void 0){let e=bm.get(t);if(e!==void 0)n=uu[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return ym(n)}var Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(e){return e.replace(Sm,wm)}function wm(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Tm(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Em(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function eh(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function th(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function nh(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function rh(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=Em(n),d=eh(n),f=th(n),p=nh(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hm).join(`
`),h=pm(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(hm).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(hm).join(`
`)).length>0&&(v+=`
`)):(_=[Tm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hm).join(`
`),v=[Tm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:uu.tonemapping_pars_fragment,n.toneMapping===0?``:dm(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,uu.colorspace_pars_fragment,function(e,t){let n=lm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gi.getLuminanceCoefficients(fm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fm.x.toFixed(4)}, ${fm.y.toFixed(4)}, ${fm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hm).join(`
`)),s=ym(s),s=gm(s,n),s=_m(s,n),c=ym(c),c=gm(c,n),c=_m(c,n),s=Cm(s),c=Cm(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=im(a,a.VERTEX_SHADER,b),C=im(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g).trim(),r=a.getShaderInfoLog(S).trim(),i=a.getShaderInfoLog(C).trim(),o=!0,s=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=um(a,S,`vertex`),r=um(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?(r===``||i===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:i,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new rm(a,g),E=mm(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,am)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=om++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var ih=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=ih++,this.code=e,this.usedTimes=0}};function sh(e,t,n,r,i,a,o){let s=new Co,c=new ah,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=du[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,re=!!a.map,ie=!!a.matcap,ae=!!x,M=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap,N=!!a.normalMap,P=!!a.displacementMap,ce=!!a.emissiveMap,F=!!a.metalnessMap,le=!!a.roughnessMap,ue=a.anisotropy>0,de=a.clearcoat>0,fe=a.dispersion>0,I=a.iridescence>0,pe=a.sheen>0,me=a.transmission>0,he=ue&&!!a.anisotropyMap,L=de&&!!a.clearcoatMap,ge=de&&!!a.clearcoatNormalMap,R=de&&!!a.clearcoatRoughnessMap,z=I&&!!a.iridescenceMap,_e=I&&!!a.iridescenceThicknessMap,ve=pe&&!!a.sheenColorMap,ye=pe&&!!a.sheenRoughnessMap,be=!!a.specularMap,xe=!!a.specularColorMap,Se=!!a.specularIntensityMap,Ce=me&&!!a.transmissionMap,we=me&&!!a.thicknessMap,Te=!!a.gradientMap,Ee=!!a.alphaMap,et=a.alphaTest>0,tt=!!a.alphaHash,nt=!!a.extensions,rt=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:mr,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:M,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:f&&P,emissiveMap:ce,normalMapObjectSpace:N&&a.normalMapType===1,normalMapTangentSpace:N&&a.normalMapType===0,metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:he,clearcoat:de,clearcoatMap:L,clearcoatNormalMap:ge,clearcoatRoughnessMap:R,dispersion:fe,iridescence:I,iridescenceMap:z,iridescenceThicknessMap:_e,sheen:pe,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:me,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:tt,combine:a.combine,mapUv:re&&h(a.map.channel),aoMapUv:M&&h(a.aoMap.channel),lightMapUv:oe&&h(a.lightMap.channel),bumpMapUv:se&&h(a.bumpMap.channel),normalMapUv:N&&h(a.normalMap.channel),displacementMapUv:P&&h(a.displacementMap.channel),emissiveMapUv:ce&&h(a.emissiveMap.channel),metalnessMapUv:F&&h(a.metalnessMap.channel),roughnessMapUv:le&&h(a.roughnessMap.channel),anisotropyMapUv:he&&h(a.anisotropyMap.channel),clearcoatMapUv:L&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ge&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:ye&&h(a.sheenRoughnessMap.channel),specularMapUv:be&&h(a.specularMap.channel),specularColorMapUv:xe&&h(a.specularColorMap.channel),specularIntensityMapUv:Se&&h(a.specularIntensityMap.channel),transmissionMapUv:Ce&&h(a.transmissionMap.channel),thicknessMapUv:we&&h(a.thicknessMap.channel),alphaMapUv:Ee&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(N||ue),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(re||Ee),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&gi.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&a.emissiveMap.isVideoTexture===!0&&gi.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:nt&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=du[t];n=pl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new rh(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function ch(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function lh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dh(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||lh),r.length>1&&r.sort(t||uh),i.length>1&&i.sort(t||uh)}}}function fh(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new dh,e.set(t,[i])):n>=r.length?(i=new dh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ph(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function mh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var hh=0;function gh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _h(e){let t=new ph,n=mh(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(gh);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=hh++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function vh(e){let t=new _h(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function yh(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vh(e),t.set(n,[a])):r>=i.length?(a=new vh(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var bh=class extends oc{static get type(){return`MeshDepthMaterial`}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xh=class extends oc{static get type(){return`MeshDistanceMaterial`}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Sh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ch=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function wh(e,t,n){let r=new ou,i=new B,a=new B,o=new ia,s=new bh({depthPacking:fr}),c=new xh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Sh,fragmentShader:Ch}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new xc;m.setAttribute(`position`,new uc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:ve,magFilter:ve};d.map!==null&&d.map.dispose(),d.map=new oa(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new oa(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Th={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Eh(e,t){let n=new function(){let t=!1,n=new ia,r=null,i=new ia(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Th[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new U(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(ee)[1]),k=A>=1);let te=null,j={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ia().fromArray(ne),ae=new ia().fromArray(re);function M(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=M(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=M(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=M(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=M(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),se(e.CULL_FACE),F(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(N(e.BLEND),f=!1);else if(f===!1&&(se(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(P[n],P[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function le(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function ue(t){t===0?N(e.CULL_FACE):(se(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function de(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:N,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:F,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:de,setScissorTest:function(t){t?se(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+O-1:te);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},te=null,j={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new U(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function eg(e,t,n,r){let i=tg(r);switch(n){case lt:case ft:return e*t;case pt:return e*t*2;case gt:case _t:return e*t/i.components*i.byteLength;case vt:case yt:return e*t*2/i.components*i.byteLength;case ut:return e*t*3/i.components*i.byteLength;case dt:case bt:return e*t*4/i.components*i.byteLength;case xt:case St:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Et:case tn:return Math.max(e,16)*Math.max(t,8)/4;case Tt:case en:return Math.max(e,8)*Math.max(t,8)/2;case nn:case rn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case an:case on:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case cn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ln:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case un:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case hn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case gn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bn:case xn:case Sn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Cn:case wn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Tn:case En:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function tg(e){switch(e){case we:case Te:return{byteLength:1,components:1};case et:case Ee:case it:return{byteLength:2,components:1};case at:case ot:return{byteLength:2,components:4};case nt:case tt:case rt:return{byteLength:4,components:1};case ct:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}function ng(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):li(`canvas`)}function h(e,t,n){let r=1,i=ue(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?hr:gi.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function k(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[R]:e.REPEAT,[z]:e.CLAMP_TO_EDGE,[_e]:e.MIRRORED_REPEAT},ee={[ve]:e.NEAREST,[ye]:e.NEAREST_MIPMAP_NEAREST,[be]:e.NEAREST_MIPMAP_LINEAR,[xe]:e.LINEAR,[Se]:e.LINEAR_MIPMAP_NEAREST,[Ce]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function j(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,A[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=O(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function re(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ne(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=gi.getPrimaries(gi.workingColorSpace),r=o.colorSpace===``?null:gi.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=le(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);j(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===ht,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p.width,p.height,m,v,p.data)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=eg(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=eg(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=ue(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=ue(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ie(t,o,s){if(o.image.length!==6)return;let c=ne(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=gi.getPrimaries(gi.workingColorSpace),r=o.colorSpace===``?null:gi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=le(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v),O;if(j(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ue(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),F(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function M(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=ce(n);F(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=ce(n);r&&F(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):F(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),k(i.depthTexture,0);let o=a.__webglTexture,c=ce(i);if(i.depthTexture.format===1026)F(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)F(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);oe(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),M(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),M(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let N=[],P=[];function ce(e){return Math.min(i.maxSamples,e.samples)}function F(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ue(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ae(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&F(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),M(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ae(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ae(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a);n.bindTexture(e.TEXTURE_2D,o.__webglTexture),j(e.TEXTURE_2D,a),ae(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,0),g(a)&&_(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ae(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ae(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(F(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(N.length=0,P.length=0,N.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(N.push(l),P.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,P)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,N))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=F}function rg(e,t){return{convert:function(n,r=``){let i,a=gi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ig=class extends xl{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ag=class extends fs{constructor(){super(),this.isGroup=!0,this.type=`Group`}},og={type:`move`},sg=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ag,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ag,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ag,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(og)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ag;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`,ug=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new ra,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gl({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new lu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dg=class extends xr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=new ug,h=t.getContextAttributes(),g=null,_=null,v=[],y=[],b=new B,x=null,S=new xl;S.viewport=new ia;let C=new xl;C.viewport=new ia;let w=[S,C],T=new ig,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=v[e];return t===void 0&&(t=new sg,v[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=v[e];return t===void 0&&(t=new sg,v[e]=t),t.getGripSpace()},this.getHand=function(e){let t=v[e];return t===void 0&&(t=new sg,v[e]=t),t.getHandSpace()};function O(e){let t=y.indexOf(e.inputSource);if(t===-1)return;let n=v[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function k(){r.removeEventListener(`select`,O),r.removeEventListener(`selectstart`,O),r.removeEventListener(`selectend`,O),r.removeEventListener(`squeeze`,O),r.removeEventListener(`squeezestart`,O),r.removeEventListener(`squeezeend`,O),r.removeEventListener(`end`,k),r.removeEventListener(`inputsourceschange`,A);for(let e=0;e<v.length;e++){let t=y[e];t!==null&&(y[e]=null,v[e].disconnect(t))}E=null,D=null,m.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,_=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(g=e.getRenderTarget(),r.addEventListener(`select`,O),r.addEventListener(`selectstart`,O),r.addEventListener(`selectend`,O),r.addEventListener(`squeeze`,O),r.addEventListener(`squeezestart`,O),r.addEventListener(`squeezeend`,O),r.addEventListener(`end`,k),r.addEventListener(`inputsourceschange`,A),h.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let n={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new oa(f.framebufferWidth,f.framebufferHeight,{format:dt,type:we,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let n=null,a=null,o=null;h.depth&&(o=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=h.stencil?ht:mt,a=h.stencil?st:nt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new oa(d.textureWidth,d.textureHeight,{format:dt,type:we,depthTexture:new Sd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function A(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=y.indexOf(n);r>=0&&(y[r]=null,v[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=y.indexOf(n);if(r===-1){for(let e=0;e<v.length;e++)if(e>=y.length){y.push(n),r=e;break}else if(y[e]===null){y[e]=n,r=e;break}if(r===-1)break}let i=v[r];i&&i.connect(n)}}let ee=new V,te=new V;function j(e,t,n){ee.setFromMatrixPosition(t.matrixWorld),te.setFromMatrixPosition(n.matrixWorld);let r=ee.distanceTo(te),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;m.texture!==null&&(m.depthNear>0&&(t=m.depthNear),m.depthFar>0&&(n=m.depthFar)),T.near=C.near=S.near=t,T.far=C.far=S.far=n,(E!==T.near||D!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far),S.layers.mask=e.layers.mask|2,C.layers.mask=e.layers.mask|4,T.layers.mask=S.layers.mask|C.layers.mask;let i=e.parent,a=T.cameras;ne(T,i);for(let e=0;e<a.length;e++)ne(a[e],i);a.length===2?j(T,S,C):T.projectionMatrix.copy(S.projectionMatrix),re(e,T,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)};let ie=null,ae=new su;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let n=!1;t.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(_,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(_))}let o=w[r];o===void 0&&(o=new xl,o.layers.enable(r),o.viewport=new ia,w[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(T.matrix.copy(o.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),n===!0&&T.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=u.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&m.init(e,n,r.renderState)}}for(let e=0;e<v.length;e++){let t=y[e],n=v[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},fg=new So,pg=new H;function mg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,fg.copy(o),fg.x*=-1,fg.y*=-1,fg.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(fg.y*=-1,fg.z*=-1),e.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(fg)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function hg(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var gg=class{constructor(e={}){let{canvas:t=ui(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pr,this.toneMapping=0,this.toneMappingExposure=1;let y=this,b=!1,x=0,S=0,C=null,w=-1,T=null,E=new ia,D=new ia,O=null,k=new U(0),A=0,ee=t.width,te=t.height,j=1,ne=null,re=null,ie=new ia(0,0,ee,te),ae=new ia(0,0,ee,te),M=!1,oe=new ou,se=!1,N=!1,P=new H,ce=new H,F=new V,le=new ia,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function fe(){return C===null?j:1}let I=n;function pe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r170`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),I===null){let t=`webgl2`;if((I=pe(t,e))===null)throw pe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let me,he,L,ge,R,z,_e,ve,ye,be,xe,Se,Te,Ee,et,tt,nt,rt,at,ot,st,ct,lt,ut;function dt(){me=new gd(I),me.init(),ct=new rg(I,me),he=new vu(I,me,e,ct),L=new Eh(I,me),he.reverseDepthBuffer&&d&&L.buffers.depth.setReversed(!0),ge=new yd(I),R=new ch,z=new ng(I,me,L,R,he,ct,ge),_e=new bu(y),ve=new hd(y),ye=new cu(I),lt=new gu(I,ye),be=new _d(I,ye,ge,lt),xe=new xd(I,be,ye,ge),at=new bd(I,he,z),tt=new yu(R),Se=new sh(y,_e,ve,me,he,lt,tt),Te=new mg(y,R),Ee=new fh,et=new yh(me),rt=new hu(y,_e,ve,L,xe,f,s),nt=new wh(y,xe,he),ut=new hg(I,ge,he,L),ot=new _u(I,me,ge),st=new vd(I,me,ge),ge.programs=Se.programs,y.capabilities=he,y.extensions=me,y.properties=R,y.renderLists=Ee,y.shadowMap=nt,y.state=L,y.info=ge}dt();let ft=new dg(y,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(e){e!==void 0&&(j=e,this.setSize(ee,te,!1))},this.getSize=function(e){return e.set(ee,te)},this.setSize=function(e,n,r=!0){ft.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ee=e,te=n,t.width=Math.floor(e*j),t.height=Math.floor(n*j),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ee*j,te*j).floor()},this.setDrawingBufferSize=function(e,n,r){ee=e,te=n,j=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(ie)},this.setViewport=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),L.viewport(E.copy(ie).multiplyScalar(j).round())},this.getScissor=function(e){return e.copy(ae)},this.setScissor=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),L.scissor(D.copy(ae).multiplyScalar(j).round())},this.getScissorTest=function(){return M},this.setScissorTest=function(e){L.setScissorTest(M=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=rt.getClearColor(),r=rt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,I.clearBufferuiv(I.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,I.clearBufferiv(I.COLOR,0,m))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),Ee.dispose(),et.dispose(),R.dispose(),_e.dispose(),ve.dispose(),xe.dispose(),lt.dispose(),ut.dispose(),Se.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,yt),ft.removeEventListener(`sessionend`,bt),xt.stop()};function pt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function mt(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=ge.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;dt(),ge.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function ht(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial&&Se.releaseShaderCache(e))})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ue);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=rn(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=be.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=ye.get(c),(g=st).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*fe()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*fe()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ye.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,en(e,t,n),e.side=0,e.needsUpdate=!0,en(e,t,n),e.side=2):en(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=et.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];_t(a,n,e),r.add(a)}else _t(t,n,e),r.add(t)}}),v.pop(),g=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){R.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(){xt.stop()}function bt(){xt.start()}let xt=new su;xt.setAnimationLoop(function(e){vt&&vt(e)}),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){vt=e,ft.setAnimationLoop(e),e===null?xt.stop():xt.start()},ft.addEventListener(`sessionstart`,yt),ft.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=et.get(e,v.length),g.init(t),v.push(g),ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),oe.setFromProjectionMatrix(ce),N=this.localClippingEnabled,se=tt.init(this.clippingPlanes,N),h=Ee.get(e,_.length),h.init(),_.push(h),ft.enabled===!0&&ft.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,y.sortObjects)}St(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(ne,re),(de=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1)&&rt.addToRenderList(h,e),this.info.render.frame++,se===!0&&tt.beginShadows();let n=g.state.shadowsArray;nt.render(n,e,t),se===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)wt(r,i,e,n[t]);de&&rt.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Ct(h,e,r,r.viewport)}}else i.length>0&&wt(r,i,e,t),de&&rt.render(e),Ct(h,e,t);C!==null&&(z.updateMultisampleRenderTarget(C),z.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),lt.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],se===!0&&tt.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||oe.intersectsSprite(e)){r&&le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ce);let t=xe.update(e),i=e.material;i.visible&&h.push(e,t,i,n,le.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||oe.intersectsObject(e))){let t=xe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),le.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),le.copy(e.boundingSphere.center)),le.applyMatrix4(e.matrixWorld).applyMatrix4(ce)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,le.z,o)}}else i.visible&&h.push(e,t,i,n,le.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),se===!0&&tt.setGlobalState(y.clippingPlanes,n),r&&L.viewport(E.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new oa(1,1,{generateMipmaps:!0,type:me.has(`EXT_color_buffer_half_float`)||me.has(`EXT_color_buffer_float`)?it:we,minFilter:Ce,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gi.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z,o.w);let s=y.getRenderTarget();y.setRenderTarget(a),y.getClearColor(k),(A=y.getClearAlpha())<1&&y.setClearColor(0xffffff,.5),y.clear(),de&&rt.render(n);let c=y.toneMapping;y.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),se===!0&&tt.setGlobalState(y.clippingPlanes,r),Tt(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,Et(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}y.setRenderTarget(s),y.setClearColor(k,A),l!==void 0&&(r.viewport=l),y.toneMapping=c}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&Et(o,t,n,s,c,l)}}function Et(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function en(e,t,n){t.isScene!==!0&&(t=ue);let r=R.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ve:_e).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return nn(e,s),u}else s.uniforms=Se.getUniforms(e),e.onBeforeCompile(s,y),u=Se.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=tt.uniform),nn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rn(e,t,n,r,i){t.isScene!==!0&&(t=ue),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:mr,c=(r.isMeshStandardMaterial?ve:_e).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=R.get(r),b=g.state.lights;if(se===!0&&(N===!0||e!==T)){let t=e===T&&r.id===w;tt.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tt.numPlanes||v.numIntersection!==tt.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=en(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(L.useProgram(S.program)&&(O=D=E=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){L.buffers.depth.getReversed()?(P.copy(e.projectionMatrix),mi(P),hi(P),k.setValue(I,`projectionMatrix`,P)):k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,F.setFromMatrixPosition(e.matrixWorld)),he.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,O=D=!0)}if(i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,z),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,z),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&at.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(I,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&an(A,O),a&&r.fog===!0&&Te.refreshFogUniforms(A,a),Te.refreshMaterialUniforms(A,r,j,te,g.state.transmissionRenderTarget[e.id]),rm.upload(I,tn(v),A,z)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rm.upload(I,tn(v),A,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,S),ut.bind(n,S)}}return S}function an(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=n;let r=R.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||me.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=R.get(e);if(s.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(I.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(s.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(ie).multiplyScalar(j).floor(),D.copy(ae).multiplyScalar(j).floor(),O=M;if(L.bindFramebuffer(I.FRAMEBUFFER,i)&&r&&L.drawBuffers(e,i),L.viewport(E),L.scissor(D),L.setScissorTest(O),a){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=R.get(e.texture),i=t||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){L.bindFramebuffer(I.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!he.textureFormatReadable(s)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!he.textureTypeReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ct.convert(s),ct.convert(c),a)}finally{let e=C===null?null:R.get(C).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){let o=e.texture,c=o.format,l=o.type;if(!he.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!he.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,s);let e=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,e),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),0);let o=C===null?null:R.get(C).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,o);let u=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pi(I,u,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,e),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.deleteBuffer(e),I.deleteSync(u),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){e.isTexture!==!0&&(fi(`WebGLRenderer: copyFramebufferToTexture function signature has changed.`),t=arguments[0]||null,e=arguments[1]);let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0){e.isTexture!==!0&&(fi(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],i=arguments[3]||0,n=null);let a,o,s,c,l,u,d,f,p,m=e.isCompressedTexture?e.mipmaps[i]:e.image;n===null?(a=m.width,o=m.height,s=m.depth||1,u=l=c=0):(a=n.max.x-n.min.x,o=n.max.y-n.min.y,s=n.isBox3?n.max.z-n.min.z:1,c=n.min.x,l=n.min.y,u=n.isBox3?n.min.z:0),r===null?p=f=d=0:(d=r.x,f=r.y,p=r.z);let h=ct.convert(t.format),g=ct.convert(t.type),_;t.isData3DTexture?(z.setTexture3D(t,0),_=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),_=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),_=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let v=I.getParameter(I.UNPACK_ROW_LENGTH),y=I.getParameter(I.UNPACK_IMAGE_HEIGHT),b=I.getParameter(I.UNPACK_SKIP_PIXELS),x=I.getParameter(I.UNPACK_SKIP_ROWS),S=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,m.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,m.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,c),I.pixelStorei(I.UNPACK_SKIP_ROWS,l),I.pixelStorei(I.UNPACK_SKIP_IMAGES,u);let C=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isRenderTargetTexture||e.isDepthTexture){let n=R.get(e),r=R.get(t),m=R.get(n.__renderTarget),h=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,m.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,h.__webglFramebuffer);for(let n=0;n<s;n++)C&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,u+n),e.isDepthTexture?(w&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,i,p+n),I.blitFramebuffer(c,l,a,o,d,f,a,o,I.DEPTH_BUFFER_BIT,I.NEAREST)):w?I.copyTexSubImage3D(_,i,d,f,p+n,c,l,a,o):I.copyTexSubImage2D(_,i,d,f,p+n,c,l,a,o);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(_,i,d,f,p,a,o,s,h,m.data):I.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,i,d,f,a,o,h,g,m.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,i,d,f,m.width,m.height,h,m.data):I.texSubImage2D(I.TEXTURE_2D,i,d,f,a,o,h,g,m);I.pixelStorei(I.UNPACK_ROW_LENGTH,v),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,y),I.pixelStorei(I.UNPACK_SKIP_PIXELS,b),I.pixelStorei(I.UNPACK_SKIP_ROWS,x),I.pixelStorei(I.UNPACK_SKIP_IMAGES,S),i===0&&t.generateMipmaps&&I.generateMipmap(_),L.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return e.isTexture!==!0&&(fi(`WebGLRenderer: copyTextureToTexture3D function signature has changed.`),n=arguments[0]||null,r=arguments[1]||null,e=arguments[2],t=arguments[3],i=arguments[4]||0),fi(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,L.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gi._getDrawingBufferColorSpace(e),t.unpackColorSpace=gi._getUnpackColorSpace()}},_g=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vg=class extends fs{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new So,this.environmentIntensity=1,this.environmentRotation=new So,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yg=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=vr,this.updateRanges=[],this.version=0,this.uuid=Er()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Er()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Er()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bg=new V,xg=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bg.fromBufferAttribute(this,t),bg.applyMatrix4(e),this.setXYZ(t,bg.x,bg.y,bg.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bg.fromBufferAttribute(this,t),bg.applyNormalMatrix(e),this.setXYZ(t,bg.x,bg.y,bg.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bg.fromBufferAttribute(this,t),bg.transformDirection(e),this.setXYZ(t,bg.x,bg.y,bg.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ii(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ii(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ii(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ii(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ii(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array),r=ii(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array),r=ii(r,this.array),i=ii(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new uc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sg=new V,Cg=new ia,wg=new ia,Tg=new V,Eg=new H,e_=new V,t_=new ro,n_=new H,r_=new fo,i_=class extends W{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ge,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,e_),this.boundingBox.expandByPoint(e_)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,e_),this.boundingSphere.expandByPoint(e_)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),t_.copy(this.boundingSphere),t_.applyMatrix4(r),e.ray.intersectsSphere(t_)!==!1&&(n_.copy(r).invert(),r_.copy(e.ray).applyMatrix4(n_),this.boundingBox===null||r_.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,r_))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ia,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Cg.fromBufferAttribute(r.attributes.skinIndex,e),wg.fromBufferAttribute(r.attributes.skinWeight,e),Sg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=wg.getComponent(e);if(r!==0){let i=Cg.getComponent(e);Eg.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Tg.copy(Sg).applyMatrix4(Eg),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},a_=class extends fs{constructor(){super(),this.isBone=!0,this.type=`Bone`}},o_=class extends ra{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ve,l=ve,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s_=new H,c_=new H,l_=class e{constructor(e=[],t=[]){this.uuid=Er(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:c_;s_.multiplyMatrices(i,t[r]),s_.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new o_(t,e,e,dt,rt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new a_),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},u_=class extends uc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},d_=new H,f_=new H,p_=[],m_=new fa,h_=new H,g_=new W,__=new ro,v_=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new u_(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,h_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,d_),m_.copy(e.boundingBox).applyMatrix4(d_),this.boundingBox.union(m_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,d_),__.copy(e.boundingSphere).applyMatrix4(d_),this.boundingSphere.union(__)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(g_.geometry=this.geometry,g_.material=this.material,g_.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),__.copy(this.boundingSphere),__.applyMatrix4(n),e.ray.intersectsSphere(__)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,d_),f_.multiplyMatrices(n,d_),g_.matrixWorld=f_,g_.raycast(e,p_);for(let e=0,n=p_.length;e<n;e++){let n=p_[e];n.instanceId=i,n.object=this,t.push(n)}p_.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new u_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new o_(new Float32Array(r*this.count),r,this.count,gt,rt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},y_=class extends oc{static get type(){return`LineBasicMaterial`}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},b_=new V,x_=new V,S_=new H,C_=new fo,w_=new ro,T_=new V,E_=new V,e1=class extends fs{constructor(e=new xc,t=new y_){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)b_.fromBufferAttribute(t,e-1),x_.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=b_.distanceTo(x_);e.setAttribute(`lineDistance`,new pc(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),w_.copy(n.boundingSphere),w_.applyMatrix4(r),w_.radius+=i,e.ray.intersectsSphere(w_)===!1)return;S_.copy(r).invert(),C_.copy(e.ray).applyMatrix4(S_);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=t1(this,e,C_,s,n,r);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=t1(this,e,C_,s,i,a);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=t1(this,e,C_,s,i,i+1);n&&t.push(n)}if(this.isLineLoop){let i=t1(this,e,C_,s,r-1,n);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function t1(e,t,n,r,i,a){let o=e.geometry.attributes.position;if(b_.fromBufferAttribute(o,i),x_.fromBufferAttribute(o,a),n.distanceSqToSegment(b_,x_,T_,E_)>r)return;T_.applyMatrix4(e.matrixWorld);let s=t.ray.origin.distanceTo(T_);if(!(s<t.near||s>t.far))return{distance:s,point:E_.clone().applyMatrix4(e.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:e}}var n1=new V,r1=new V,i1=class extends e1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)n1.fromBufferAttribute(t,e),r1.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+n1.distanceTo(r1);e.setAttribute(`lineDistance`,new pc(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},a1=class extends e1{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},o1=class extends oc{static get type(){return`PointsMaterial`}constructor(e){super(),this.isPointsMaterial=!0,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},s1=new H,c1=new fo,l1=new ro,u1=new V,d1=class extends fs{constructor(e=new xc,t=new o1){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),l1.copy(n.boundingSphere),l1.applyMatrix4(r),l1.radius+=i,e.ray.intersectsSphere(l1)===!1)return;s1.copy(r).invert(),c1.copy(e.ray).applyMatrix4(s1);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);u1.fromBufferAttribute(l,n),f1(u1,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)u1.fromBufferAttribute(l,a),f1(u1,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function f1(e,t,n,r,i,a,o){let s=c1.distanceSqToPoint(e);if(s<n){let n=new V;c1.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var p1=class extends ra{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},m1=class e extends xc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new pc(a,3)),this.setAttribute(`normal`,new pc(o,3)),this.setAttribute(`uv`,new pc(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},h1=class e extends xc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new pc(u,3)),this.setAttribute(`normal`,new pc(d,3)),this.setAttribute(`uv`,new pc(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},g1=class e extends h1{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_1=class e extends xc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new pc(i,3)),this.setAttribute(`normal`,new pc(i.slice(),3)),this.setAttribute(`uv`,new pc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},v1=class e extends _1{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},y1=class e extends _1{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},b1=class e extends _1{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},x1=class e extends xc{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new pc(s,3)),this.setAttribute(`normal`,new pc(c,3)),this.setAttribute(`uv`,new pc(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},S1=class e extends xc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new pc(p,3)),this.setAttribute(`normal`,new pc(m,3)),this.setAttribute(`uv`,new pc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},C1=class extends gl{static get type(){return`RawShaderMaterial`}constructor(e){super(e),this.isRawShaderMaterial=!0}},w1=class extends oc{static get type(){return`MeshStandardMaterial`}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new So,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},T1=class extends w1{static get type(){return`MeshPhysicalMaterial`}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ei(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},E1=class extends oc{static get type(){return`MeshNormalMaterial`}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};function e0(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function t0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function n0(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function r0(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function i0(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push.apply(n,o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var a0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},o0=class extends a0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:or,endingEnd:or}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case sr:i=e,o=2*t-n;break;case cr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case sr:a=e,s=2*n-t;break;case cr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},s0=class extends a0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},c0=class extends a0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},l0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=e0(t,this.TimeBufferType),this.values=e0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:e0(e.times,Array),values:e0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new c0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new s0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new o0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case ir:t=this.InterpolantFactoryMethodLinear;break;case ar:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return ar}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&t0(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ar,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};l0.prototype.TimeBufferType=Float32Array,l0.prototype.ValueBufferType=Float32Array,l0.prototype.DefaultInterpolation=ir;var u0=class extends l0{constructor(e,t,n){super(e,t,n)}};u0.prototype.ValueTypeName=`bool`,u0.prototype.ValueBufferType=Array,u0.prototype.DefaultInterpolation=rr,u0.prototype.InterpolantFactoryMethodLinear=void 0,u0.prototype.InterpolantFactoryMethodSmooth=void 0;var d0=class extends l0{};d0.prototype.ValueTypeName=`color`;var f0=class extends l0{};f0.prototype.ValueTypeName=`number`;var p0=class extends a0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)la.slerpFlat(i,0,a,c-o,a,c,s);return i}},m0=class extends l0{InterpolantFactoryMethodLinear(e){return new p0(this.times,this.values,this.getValueSize(),e)}};m0.prototype.ValueTypeName=`quaternion`,m0.prototype.InterpolantFactoryMethodSmooth=void 0;var h0=class extends l0{constructor(e,t,n){super(e,t,n)}};h0.prototype.ValueTypeName=`string`,h0.prototype.ValueBufferType=Array,h0.prototype.DefaultInterpolation=rr,h0.prototype.InterpolantFactoryMethodLinear=void 0,h0.prototype.InterpolantFactoryMethodSmooth=void 0;var g0=class extends l0{};g0.prototype.ValueTypeName=`vector`;var _0=class{constructor(e=``,t=-1,n=[],r=lr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Er(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(y0(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let e=0,r=n.length;e!==r;++e)t.push(l0.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=n0(o);o=r0(o,1,c),s=r0(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new f0(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(!e)return console.error(`THREE.AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];i0(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(i&&i.length!==0){if(i[0].morphTargets){let e={},t=0;for(;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new f0(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(g0,a+`.position`,i,`pos`,r),n(m0,a+`.quaternion`,i,`rot`,r),n(g0,a+`.scale`,i,`scl`,r)}}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function v0(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return f0;case`vector`:case`vector2`:case`vector3`:case`vector4`:return g0;case`color`:return d0;case`quaternion`:return m0;case`bool`:case`boolean`:return u0;case`string`:return h0}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function y0(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=v0(e.type);if(e.times===void 0){let t=[],n=[];i0(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var b0={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},x0=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},S0=class{constructor(e){this.manager=e===void 0?x0:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};S0.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var C0={},w0=class extends Error{constructor(e,t){super(e),this.response=t}},T0=class extends S0{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=b0.get(e);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(C0[e]!==void 0){C0[e].push({onLoad:t,onProgress:n,onError:r});return}C0[e]=[],C0[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=C0[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new w0(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===void 0)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{b0.add(e,t);let n=C0[e];delete C0[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=C0[e];if(n===void 0)throw this.manager.itemError(e),t;delete C0[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},E0=class extends S0{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=b0.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a;let o=li(`img`);function s(){l(),b0.add(e,this),t&&t(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(e),o.src=e,o}},ev=class extends S0{constructor(e){super(e)}load(e,t,n,r){let i=new ra,a=new E0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},tv=class extends fs{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nv=class extends tv{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fs.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rv=new H,iv=new V,av=new V,ov=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ou,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ia(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;iv.setFromMatrixPosition(e.matrixWorld),t.position.copy(iv),av.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(av),t.updateMatrixWorld(),rv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rv),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sv=class extends ov{constructor(){super(new xl(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Tr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cv=class extends tv{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fs.DEFAULT_UP),this.updateMatrix(),this.target=new fs,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new sv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},lv=new H,uv=new V,dv=new V,fv=class extends ov{constructor(){super(new xl(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new B(4,2),this._viewportCount=6,this._viewports=[new ia(2,1,1,1),new ia(0,1,1,1),new ia(3,1,1,1),new ia(1,1,1,1),new ia(3,0,1,1),new ia(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),uv.setFromMatrixPosition(e.matrixWorld),n.position.copy(uv),dv.copy(n.position),dv.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dv),n.updateMatrixWorld(),r.makeTranslation(-uv.x,-uv.y,-uv.z),lv.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lv)}},pv=class extends tv{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new fv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},mv=class extends ov{constructor(){super(new xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hv=class extends tv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fs.DEFAULT_UP),this.updateMatrix(),this.target=new fs,this.shadow=new mv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gv=class{static decodeText(e){if(console.warn(`THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead.`),typeof TextDecoder<`u`)return new TextDecoder().decode(e);let t=``;for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},_v=class extends S0{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&console.warn(`THREE.ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&console.warn(`THREE.ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=b0.get(e);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{t&&t(n),i.manager.itemEnd(e)}).catch(e=>{r&&r(e)});return}return setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){return b0.add(e,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),b0.remove(e),i.manager.itemError(e),i.manager.itemEnd(e)});b0.add(e,s),i.manager.itemStart(e)}},vv=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=yv();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function yv(){return performance.now()}var bv=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){la.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;la.multiplyQuaternionsFlat(e,a,e,t,e,n),la.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},xv=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sv=`[^\\[\\]\\.:\\/]`,Cv=`((?:WC+[\\/:])*)`.replace(`WC`,Sv),wv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sv),Tv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sv),Ev=RegExp(`^`+Cv+`([^\\[\\]:\\/]+)?`+wv+Tv+`$`),ey=[`material`,`materials`,`bones`,`map`],ty=class{constructor(e,t,n){let r=n||ny.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ny=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xv,``)}static parseTrackName(e){let t=Ev.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ey.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ny.Composite=ty,ny.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ny.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ny.prototype.GetterByBindingType=[ny.prototype._getValue_direct,ny.prototype._getValue_array,ny.prototype._getValue_arrayElement,ny.prototype._getValue_toArray],ny.prototype.SetterByBindingTypeAndVersioning=[[ny.prototype._setValue_direct,ny.prototype._setValue_direct_setNeedsUpdate,ny.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ny.prototype._setValue_array,ny.prototype._setValue_array_setNeedsUpdate,ny.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ny.prototype._setValue_arrayElement,ny.prototype._setValue_arrayElement_setNeedsUpdate,ny.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ny.prototype._setValue_fromArray,ny.prototype._setValue_fromArray_setNeedsUpdate,ny.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:or,endingEnd:or};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=tr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case ur:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case lr:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===nr;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=sr,r.endingEnd=sr):(r.endingStart=e?this.zeroSlopeAtStart?sr:or:cr,r.endingEnd=t?this.zeroSlopeAtEnd?sr:or:cr)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},iy=new Float32Array(1),ay=class extends xr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new bv(ny.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new s0(new Float32Array(2),new Float32Array(2),1,iy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?_0.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?lr:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new ry(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?_0.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`170`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`170`);var oy={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},sy=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},cy=new xu(-1,1,1,-1,0,1),ly=new class extends xc{constructor(){super(),this.setAttribute(`position`,new pc([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new pc([0,2,0,0,2,0],2))}},uy=class{constructor(e){this._mesh=new W(ly,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},dy=class extends sy{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof gl?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pl.clone(e.uniforms),this.material=new gl({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new uy(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},fy=class extends sy{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},py=class extends sy{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},my=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new oa(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:it}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dy(oy),this.copyPass.material.blending=0,this.clock=new vv}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}fy!==void 0&&(r instanceof fy?n=!0:r instanceof py&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},hy=class extends sy{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},gy={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},_y=class e extends sy{constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new oa(i,a,{type:it}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new oa(i,a,{type:it});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new oa(i,a,{type:it});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=gy;this.highPassUniforms=pl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gl({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=oy;this.copyUniforms=pl.clone(l.uniforms),this.blendMaterial=new gl({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new U,this.oldClearAlpha=1,this.basic=new sc,this.fsQuad=new uy(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gl({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new gl({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};_y.BlurDirectionX=new B(1,0),_y.BlurDirectionY=new B(0,1);var vy={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new B},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new H},cameraProjectionMatrixInverse:{value:new H},cameraWorldMatrix:{value:new H},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new V(-1,-1,-1)},sceneBoxMax:{value:new V(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},yy={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},by={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function xy(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Sy(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new V(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new o_(i,t,t);return a.wrapS=R,a.wrapT=R,a.needsUpdate=!0,a}function Sy(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Cy={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:wy(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new B},cameraProjectionMatrixInverse:{value:new H},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function wy(e,t,n){let r=Ty(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Ty(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new V(Math.cos(a),Math.sin(a),o))}return r}var Ey=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this.dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this.dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this.dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,x=b=0,C=S=1,w=0):g>=v?(y=1,x=b=0,S=1,C=0,w=1):(b=y=0,S=x=1,C=0,w=1):_<v?(b=y=0,x=1,S=0,w=C=1):g<v?(y=0,b=1,S=x=0,w=C=1):(y=0,b=1,x=0,C=S=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,te=_-1+3*d,j=v-1+3*d,ne=c&255,re=l&255,ie=u&255,ae=this.perm[ne+this.perm[re+this.perm[ie]]]%12,M=this.perm[ne+y+this.perm[re+b+this.perm[ie+x]]]%12,oe=this.perm[ne+S+this.perm[re+C+this.perm[ie+w]]]%12,se=this.perm[ne+1+this.perm[re+1+this.perm[ie+1]]]%12,N=.6-g*g-_*_-v*v;N<0?r=0:(N*=N,r=N*N*this.dot3(this.grad3[ae],g,_,v));let P=.6-T*T-E*E-D*D;P<0?i=0:(P*=P,i=P*P*this.dot3(this.grad3[M],T,E,D));let ce=.6-O*O-k*k-A*A;ce<0?a=0:(ce*=ce,a=ce*ce*this.dot3(this.grad3[oe],O,k,A));let F=.6-ee*ee-te*te-j*j;return F<0?o=0:(F*=F,o=F*F*this.dot3(this.grad3[se],ee,te,j)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,te=T>D?2:0,j=+(E>D),ne=O+k+A+ee+te+j,re=+(a[ne][0]>=3),ie=+(a[ne][1]>=3),ae=+(a[ne][2]>=3),M=+(a[ne][3]>=3),oe=+(a[ne][0]>=2),se=+(a[ne][1]>=2),N=+(a[ne][2]>=2),P=+(a[ne][3]>=2),ce=+(a[ne][0]>=1),F=+(a[ne][1]>=1),le=+(a[ne][2]>=1),ue=+(a[ne][3]>=1),de=w-re+c,fe=T-ie+c,I=E-ae+c,pe=D-M+c,me=w-oe+2*c,he=T-se+2*c,L=E-N+2*c,ge=D-P+2*c,R=w-ce+3*c,z=T-F+3*c,_e=E-le+3*c,ve=D-ue+3*c,ye=w-1+4*c,be=T-1+4*c,xe=E-1+4*c,Se=D-1+4*c,Ce=h&255,we=g&255,Te=_&255,Ee=v&255,et=o[Ce+o[we+o[Te+o[Ee]]]]%32,tt=o[Ce+re+o[we+ie+o[Te+ae+o[Ee+M]]]]%32,nt=o[Ce+oe+o[we+se+o[Te+N+o[Ee+P]]]]%32,rt=o[Ce+ce+o[we+F+o[Te+le+o[Ee+ue]]]]%32,it=o[Ce+1+o[we+1+o[Te+1+o[Ee+1]]]]%32,at=.6-w*w-T*T-E*E-D*D;at<0?l=0:(at*=at,l=at*at*this.dot4(i[et],w,T,E,D));let ot=.6-de*de-fe*fe-I*I-pe*pe;ot<0?u=0:(ot*=ot,u=ot*ot*this.dot4(i[tt],de,fe,I,pe));let st=.6-me*me-he*he-L*L-ge*ge;st<0?d=0:(st*=st,d=st*st*this.dot4(i[nt],me,he,L,ge));let ct=.6-R*R-z*z-_e*_e-ve*ve;ct<0?f=0:(ct*=ct,f=ct*ct*this.dot4(i[rt],R,z,_e,ve));let lt=.6-ye*ye-be*be-xe*xe-Se*Se;return lt<0?p=0:(lt*=lt,p=lt*lt*this.dot4(i[it],ye,be,xe,Se)),27*(l+u+d+f+p)}},e2=class e extends sy{constructor(e,t,n,r,i,a,o){super(),this.width=n===void 0?512:n,this.height=r===void 0?512:r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=xy(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new oa(this.width,this.height,{type:it}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new gl({defines:Object.assign({},vy.defines),uniforms:pl.clone(vy.uniforms),vertexShader:vy.vertexShader,fragmentShader:vy.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new E1,this.normalMaterial.blending=0,this.pdMaterial=new gl({defines:Object.assign({},Cy.defines),uniforms:pl.clone(Cy.uniforms),vertexShader:Cy.vertexShader,fragmentShader:Cy.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new gl({defines:Object.assign({},yy.defines),uniforms:pl.clone(yy.uniforms),vertexShader:yy.vertexShader,fragmentShader:yy.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new gl({uniforms:pl.clone(oy.uniforms),vertexShader:oy.vertexShader,fragmentShader:oy.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new gl({uniforms:pl.clone(by.uniforms),vertexShader:by.vertexShader,fragmentShader:by.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.fsQuad=new uy(null),this.originalClearColor=new U,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new Sd,this.depthTexture.format=ht,this.depthTexture.type=st,this.normalRenderTarget=new oa(this.width,this.height,{minFilter:ve,magFilter:ve,type:it,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let n=+!!this.normalTexture,r=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=wy(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}renderPass(e,t,n,r,i){e.getClearColor(this.originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}renderOverride(e,t,n,r,i){e.getClearColor(this.originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){t.set(e,e.visible),(e.isPoints||e.isLine)&&(e.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){e.visible=t.get(e)}),t.clear()}generateNoise(e=64){let t=new Ey,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new o_(r,e,e,dt,we);return i.wrapS=R,i.wrapT=R,i.needsUpdate=!0,i}};e2.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var t2={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},n2=class extends sy{constructor(){super();let e=t2;this.uniforms=pl.clone(e.uniforms),this.material=new C1({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new uy(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gi.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},r2=class extends vg{constructor(){super();let e=new cl;e.deleteAttribute(`uv`);let t=new w1({side:1}),n=new w1,r=new pv(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new W(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new W(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new W(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let s=new W(e,n);s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),this.add(s);let c=new W(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let l=new W(e,n);l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),this.add(l);let u=new W(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new W(e,i2(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new W(e,i2(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new W(e,i2(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new W(e,i2(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let h=new W(e,i2(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let g=new W(e,i2(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function i2(e){let t=new sc;return t.color.setScalar(e),t}var a2={offsets:[[34,46,34],[0,46,34]],viewPhone:14,viewDesktop:17,phoneWidth:700,near:.1,far:400,shakeDecay:1.5,shakeScale:1.2,menuOrbit:{speed:.05,radius:48,height:46,z:-20},selectZoom:2.8,selectOrbit:{speed:.25,radius:6,x:30,y:34,z:30,at:[-2.6,1.1,2.6],spot:[0,-6]}},o2={defaultPhone:`low`,defaultDesktop:`high`,pixelRatioTouch:1.5,pixelRatioDesktop:2,shadowLow:1024,shadowHigh:2048,shadowExtent:44,exposure:1,envIntensity:.55,gtao:{radius:1.4,distanceExponent:1,thickness:1.2,scale:1.1,samples:12},bloom:{strength:.35,radius:.5,threshold:.93},grade:{sat:1.12,contrast:1.12,tint:[1.03,1,.96],vigFrom:.42,vigTo:.9,vigDark:.68}},s2={modes:[`off`,`subtle`,`strong`],default:`subtle`,subtle:{amt:2.2,top:.8,bot:.1},strong:{amt:3.4,top:.6,bot:.3},busyEase:2.5,busyCut:.85},c2={boot:`#9fb3bf`,day:{sky:`#9fb6c4`,hs:`#b9cbe0`,hg:`#4a4034`,sc:`#ffe3b8`,si:2.4,hi:.55,lamp:`#3d454e`},dusk:{sky:`#c9805a`,hs:`#7f74a3`,hg:`#30252c`,sc:`#ff9050`,si:2.1,hi:.55,lamp:`#ffcf7a`},night:{sky:`#18202e`,hs:`#5d6f92`,hg:`#16131c`,sc:`#a9bde6`,si:.55,hi:.5},envDusk:.7,envNight:.2,lampOnFrom:.35,lampBoost:1.6,nightFrom:1,nightSpan:.6,fogNear:90,fogFar:150,fogNightCut:30,menuTod:.3,duskFrom:.45,duskSpan:.55},l2={hemi:{sky:`#b9cbe0`,ground:`#4a4034`,intensity:.55},sun:{color:`#ffe3b8`,intensity:2.4,offset:[-40,62,26],radius:3,bias:-6e-4,normalBias:.05},lampPool:4,lampRange:16,lampHigh:34,lampLow:22,lampY:4.7,lampReach2:900,lampEvery:.3,firePool:2,fireRange:12,fireBase:18,fireFlicker:10,torch:{color:`#ffe2a8`,range:26,angle:.6,penumbra:.55,intensity:2.6,ahead:9,y:2.4},headlight:6},u2={radius:3.4,insideRadius:6.5,height:1.1,depthMargin:1.2,soft:.55},d2={on:!0,seed:1979,texSize:256,baseCells:5,octaves:3,gain:.45,strokes:{count:140,len:[18,46],width:[2.5,5],depth:.12},kinds:{ground:{world:!0,scale:.12,bump:.22,roughVar:.3,roughness:.9},scenery:{world:!0,scale:.35,bump:.13,roughVar:.3,roughness:.72},kit:{world:!0,scale:.35,bump:.12,roughVar:.3,roughness:.74},car:{world:!0,scale:.5,bump:.06,roughVar:.2,roughness:.32,metalness:.3},body:{world:!1,scale:1.1,bump:.12,roughVar:.3,roughness:.55}}},f2=t(`gl`),p2=new gg({canvas:f2,antialias:!0}),m2=matchMedia(`(hover:none)`).matches;p2.setPixelRatio(Math.min(devicePixelRatio,m2?o2.pixelRatioTouch:o2.pixelRatioDesktop)),p2.shadowMap.enabled=!0,p2.shadowMap.type=2,p2.toneMapping=4,p2.toneMappingExposure=o2.exposure;var K=new vg;K.background=new U(c2.boot),K.fog=new _g(c2.boot,c2.fogNear,c2.fogFar);var h2=new xu(-10,10,10,-10,a2.near,a2.far),g2=a2.offsets.map(e=>new V(e[0],e[1],e[2])),_2={camMode:0,VIEW:a2.viewDesktop},v2=()=>{_2.camMode=1-_2.camMode};function y2(){let e=innerWidth,t=innerHeight;p2.setSize(e,t,!1);let n=e/t,r,i;_2.VIEW=e<a2.phoneWidth?a2.viewPhone:a2.viewDesktop,n>=1?(i=_2.VIEW,r=_2.VIEW*n):(r=_2.VIEW,i=_2.VIEW/n),h2.left=-r,h2.right=r,h2.top=i,h2.bottom=-i,h2.updateProjectionMatrix()}var b2={QUAL:r(n.gfx)||(innerWidth<a2.phoneWidth?o2.defaultPhone:o2.defaultDesktop),TILT:r(n.tilt)||s2.default},x2=e=>i(n.gfx,e),S2=null,C2=null,w2=null,T2=null,E2={uniforms:{tDiffuse:{value:null},uDir:{value:null},uRes:{value:null},uAmt:{value:0},uTop:{value:.8},uBot:{value:.1}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uDir; uniform vec2 uRes; uniform float uAmt; uniform float uTop; uniform float uBot; varying vec2 vUv; void main(){ float m = max(smoothstep(uTop, 1.0, vUv.y), 1.0 - smoothstep(0.0, uBot, vUv.y)); vec2 st = uDir / uRes * uAmt * m; vec4 c = texture2D(tDiffuse, vUv) * 0.2270270270; c += (texture2D(tDiffuse, vUv + st * 1.3846153846) + texture2D(tDiffuse, vUv - st * 1.3846153846)) * 0.3162162162; c += (texture2D(tDiffuse, vUv + st * 3.2307692308) + texture2D(tDiffuse, vUv - st * 3.2307692308)) * 0.0702702703; gl_FragColor = c; }`};function e4(){w2=new dy(E2),T2=new dy(E2),w2.uniforms.uDir.value=new B(1,0),T2.uniforms.uDir.value=new B(0,1),w2.uniforms.uRes.value=new B(innerWidth,innerHeight),T2.uniforms.uRes.value=new B(innerWidth,innerHeight),S2.addPass(w2),S2.addPass(T2)}var t4=0;function n4(e,t,n){if(!w2)return;let r=b2.TILT!==`off`;if(w2.enabled=T2.enabled=r,!r)return;let i=t?s2.strong:s2[b2.TILT];t4+=((!t&&n?1:0)-t4)*Math.min(1,e*s2.busyEase);let a=i.amt*(1-s2.busyCut*t4),o=new B;p2.getDrawingBufferSize(o);for(let e of[w2,T2])e.uniforms.uAmt.value=a,e.uniforms.uTop.value=i.top,e.uniforms.uBot.value=i.bot,e.uniforms.uRes.value.copy(o)}var r4=()=>w2&&w2.uniforms.uAmt.value,i4=()=>`Tilt-shift: `+b2.TILT.charAt(0).toUpperCase()+b2.TILT.slice(1);function a4(e){b2.TILT=e,i(n.tilt,e);let r=i4();t(`btilt`).textContent=r,t(`ptilt`).textContent=r}var o4=()=>{let e=s2.modes;return e[(e.indexOf(b2.TILT)+1)%e.length]},s4=e=>Number.isInteger(e)?e.toFixed(1):String(e);function c4(){let e=o2.grade;return{uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.299, 0.587, 0.114)); c.rgb = mix(vec3(l), c.rgb, ${s4(e.sat)}); c.rgb = (c.rgb - 0.5) * ${s4(e.contrast)} + 0.5; c.rgb *= vec3(${e.tint.map(s4).join(`, `)}); float d = distance(vUv, vec2(0.5)); c.rgb *= mix(1.0, ${s4(e.vigDark)}, smoothstep(${s4(e.vigFrom)}, ${s4(e.vigTo)}, d)); gl_FragColor = c; }`}}if(b2.QUAL!==`high`)try{(S2=new my(p2)).addPass(new hy(K,h2)),S2.addPass(new n2),e4()}catch{S2=null}else try{(S2=new my(p2)).addPass(new hy(K,h2)),C2=new e2(K,h2,innerWidth,innerHeight);try{C2.updateGtaoMaterial(o2.gtao)}catch{}S2.addPass(C2);let e=o2.bloom;S2.addPass(new _y(new B(innerWidth,innerHeight),e.strength,e.radius,e.threshold)),S2.addPass(new n2),S2.addPass(new dy(c4())),e4()}catch(e){S2=null,console.warn(`post fx off`,e)}var l4=()=>{S2&&(S2.setSize(innerWidth,innerHeight),C2&&C2.setSize(innerWidth,innerHeight))};addEventListener(`resize`,()=>{y2(),l4()}),y2(),l4();try{K.environment=new sd(p2).fromScene(new r2,.04).texture,K.environmentIntensity=o2.envIntensity}catch{}function u4(){S2&&(b2.QUAL===`high`||b2.TILT!==`off`)?S2.render():p2.render(K,h2)}var d4=new nv(l2.hemi.sky,l2.hemi.ground,l2.hemi.intensity);K.add(d4);var f4=new hv(l2.sun.color,l2.sun.intensity);f4.position.set(40,80,25),K.add(f4),K.add(f4.target),f4.castShadow=!0;{let e=r(n.gfx)===`low`||innerWidth<a2.phoneWidth?o2.shadowLow:o2.shadowHigh;f4.shadow.radius=l2.sun.radius,f4.shadow.mapSize.set(e,e);let t=f4.shadow.camera,i=o2.shadowExtent;t.left=-i,t.right=i,t.top=i,t.bottom=-i,t.near=1,t.far=220,f4.shadow.bias=l2.sun.bias,f4.shadow.normalBias=l2.sun.normalBias}var p4=new sc({color:c2.day.lamp}),m4=e=>new U(e),h4={sky:[m4(c2.day.sky),m4(c2.dusk.sky)],hs:[m4(c2.day.hs),m4(c2.dusk.hs)],hg:[m4(c2.day.hg),m4(c2.dusk.hg)],sc:[m4(c2.day.sc),m4(c2.dusk.sc)],si:[c2.day.si,c2.dusk.si],hi:[c2.day.hi,c2.dusk.hi],lamp:[m4(c2.day.lamp),m4(c2.dusk.lamp)]},g4={sky:m4(c2.night.sky),hs:m4(c2.night.hs),hg:m4(c2.night.hg),sc:m4(c2.night.sc),si:c2.night.si,hi:c2.night.hi};function _4(e){let t=K.background,n=K.fog;t.copy(h4.sky[0]).lerp(h4.sky[1],e),n.color.copy(t),d4.color.copy(h4.hs[0]).lerp(h4.hs[1],e),d4.groundColor.copy(h4.hg[0]).lerp(h4.hg[1],e),f4.color.copy(h4.sc[0]).lerp(h4.sc[1],e),f4.intensity=h4.si[0]+(h4.si[1]-h4.si[0])*e,d4.intensity=h4.hi[0]+(h4.hi[1]-h4.hi[0])*e;let r=Math.max(0,(Math.min(1,e)-c2.lampOnFrom)/(1-c2.lampOnFrom));p4.color.copy(h4.lamp[0]).lerp(h4.lamp[1],r).multiplyScalar(1+r*c2.lampBoost);let i=Math.max(0,Math.min(1,(e-c2.nightFrom)/c2.nightSpan));i>0&&(t.lerp(g4.sky,i),n.color.copy(t),d4.color.lerp(g4.hs,i),d4.groundColor.lerp(g4.hg,i),f4.color.lerp(g4.sc,i),f4.intensity+=(g4.si-f4.intensity)*i,d4.intensity+=(g4.hi-d4.intensity)*i),K.environmentIntensity=o2.envIntensity*(1+(c2.envDusk-1)*Math.min(1,e))*(1+(c2.envNight/c2.envDusk-1)*i),n.near=c2.fogNear-c2.fogNightCut*i,n.far=c2.fogFar-c2.fogNightCut*i}function v4(e,t){let n=l2.sun.offset;f4.position.set(e+n[0],n[1],t+n[2]),f4.target.position.set(e,0,t)}var y4={siphon:{cars:3,zones:[1,2,3],sec:8,radius:3.2,burst:14,noise:6,shoulder:3.6,paint:[`#6a6258`,`#5a4a3e`,`#4a5258`,`#7a6a52`]},roadblock:{sec:40,radius:7,wreckAhead:6,waveEvery:9,wave:8,paint:`#4a3a30`},driver:{zones:[2,3],near:7,hpMul:1.5,shirt:`#d8c39a`,name:`the driver`},finale:{sec:180}},b4={siphon:`Fuel`,roadblock:`Tow cable`,driver:`Driver`,finale:`Evacuation`},q={world:null,truck:null,DECO:null,mmBase:null,instGroups:{}},x4=[],S4=[],C4=new Map,w4=[],T4=[],E4=[],e3=[],t3=[],n3=[],r3=[],i3=[],a3=16,o3=(e,t)=>e*10007+t,s3={south:18,northPad:16},c3=s3;function l3(e,t,n,r,i=!0){let a={x0:e-n/2,x1:e+n/2,z0:t-r/2,z1:t+r/2};return i&&(x4.push(a),f3(a,a.x0,a.x1,a.z0,a.z1)),a}function u3(e,t,n){let r={x:e,z:t,r:n,c:1};S4.push(r),f3(r,e-n,e+n,t-n,t+n)}function d3(e,t){for(let n of S4)n.x===e&&n.z===t&&(n.r=0)}function f3(e,t,n,r,i){for(let a=Math.floor(t/a3);a<=Math.floor(n/a3);a++)for(let t=Math.floor(r/a3);t<=Math.floor(i/a3);t++){let n=o3(a,t);(C4.get(n)||C4.set(n,[]).get(n)).push(e)}}function p3(e,t){return C4.get(o3(Math.floor(e/a3),Math.floor(t/a3)))||[]}function m3(e,t,n){if(e.x+t<=n.x0||e.x-t>=n.x1||e.z+t<=n.z0||e.z-t>=n.z1)return;let r=Math.max(n.x0,Math.min(e.x,n.x1)),i=Math.max(n.z0,Math.min(e.z,n.z1)),a=e.x-r,o=e.z-i,s=Math.hypot(a,o);if(s>1e-4)s<t&&(e.x=r+a/s*t,e.z=i+o/s*t);else{let r=e.x-n.x0,i=n.x1-e.x,a=e.z-n.z0,o=n.z1-e.z,s=Math.min(r,i,a,o);s===r?e.x=n.x0-t:s===i?e.x=n.x1+t:e.z=s===a?n.z0-t:n.z1+t}}function h3(e,t){let n=Math.floor(e.x/a3),r=Math.floor(e.z/a3);for(let i=n-1;i<=n+1;i++)for(let n=r-1;n<=r+1;n++){let r=C4.get(o3(i,n));if(r)for(let n of r)if(n.c){let r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i),o=n.r+t;a<o&&a>1e-4&&(e.x=n.x+r/a*o,e.z=n.z+i/a*o)}else m3(e,t,n)}for(let n of w)m3(e,t,n);e.x=Math.max(-A.halfW+t,Math.min(A.halfW-t,e.x)),e.z=Math.max(-A.exitDist-c3.northPad,Math.min(c3.south,e.z))}function g3(e,t){for(let n of p3(e,t))if(n.c){if(Math.hypot(e-n.x,t-n.z)<n.r)return!0}else if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)return!0;return Math.abs(e)>A.halfW||t>c3.south||t<-A.exitDist-c3.northPad}function _3(e,t){for(let n of E4)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)return n;return null}function v3(e,t,n,r,i,a){let o=n||a;if(!o||!o.doors.length)return[r,i];let s=o.doors[0],c=1e9;for(let n of o.doors){let a=Math.hypot(n.x-e,n.oz-t)+Math.hypot(n.x-r,n.oz-i);a<c&&(c=a,s=n)}let l=Math.abs(e-s.x)<1.1&&Math.abs(t-s.wz)<1.5;return n?l?[s.x,s.oz]:[s.x,s.iz]:l?[s.x,s.iz]:[s.x,s.oz]}var y3=e=>Math.min(1,Math.max(0,-e/A.exitDist)),b3=e=>{for(let t=0;t<ne.length;t++)if(e<ne[t])return t;return ne.length-1},x3={xs:[-64,-32,0,32,64],widths:[9,9,12,9,9],crossEvery:34,firstCross:-14,crossWidth:9,dash:6,lampEvery:24,alley:4,lotW:15,lotD:13,outerRoads:[[20,30],[70,85],[120,135]]},S3={width:70,step:4,rise:9,ramp:26,lumps:2.2,hills:7,cutPad:2,cutSlope:7,grass:[`#4f6b37`,`#53703a`,`#4b6634`],grassVar:.05,dirt:`#6e5a40`,rock:`#77736a`,dirtSlope:.5,rockSlope:.72,treeStep:4.2,treeFrom:2.5,denseTo:26,dense:.85,sparse:.45,oakShare:.38,pineC:[`#3f6b3a`,`#355f34`,`#4a7440`,`#3a5f3e`,`#2f5530`],oakC:[`#4f7a3a`,`#5f8a3f`,`#6f8a35`,`#4a6a34`],rocks:90,rockC:[`#7a766c`,`#8a857a`,`#6a665e`],wrecks:5,wreckC:[`#3a3330`,`#4a3a30`,`#5a4a3a`,`#6a2a22`],groundPad:220},C3={marginStep:6,marginKeep:.6,marginIn:[2,11],open:70,stand:4,oakShare:.45,roadPad:2.5,buildingPad:1.2},w3={barnRoadGap:3,barnBeyondHouse:35},T3=`#8b7556`,E3={exitsPerSide:1,laneW:8,lane:`#80786a`,gateIn:1.4,barricadeOut:3,wrecksOut:[7,13],wrecks:3,stripe:[`#d9642a`,`#ece6d8`],stripeLen:.9,treePad:1.6},e6={chance:.5,minW:14,minD:8.5,maxZone:1},t6={farm:{ground:[`#56703c`,`#526d3b`,`#6e6a58`,`#7c7643`,`#757041`],house:[`#d9cfbc`,`#c8b99b`,`#b7c4c9`,`#d8c9a3`,`#c2a88b`,`#e2dccd`,`#a9b39b`],roof:[`#5b4a42`,`#6b3f36`,`#3f4a52`,`#5a5650`,`#7a5a3c`],brick:[`#8e4f3c`,`#9a6a4f`,`#7b6555`,`#a3896b`,`#6f5a4b`],storeChance:.4,enterHouseChance:.35,shopMaxH:8},suburb:{ground:[`#58723d`,`#546f3c`,`#6e6c62`,`#5c763c`,`#68675d`],house:[`#e4dccb`,`#cdd6da`,`#e2d3b4`,`#d6c9b8`,`#c9d1bf`,`#efe7d6`,`#d9c2a8`],roof:[`#4a4e54`,`#5a5650`,`#6b5a4a`,`#3f4a52`],brick:[`#c9b9a0`,`#b8a890`,`#d4c4a8`,`#a89c8a`,`#c2b6a2`],storeChance:.6,enterHouseChance:.4,shopMaxH:5.5}},n6=`#3e4042`,r6=`#a8a294`,i6=`#c9c3b2`,a6=[.9,1.06,.94,1.1],o6=[`#4d6340`,`#4b6140`,`#5a5954`,`#6a6b40`,`#66663c`];function s6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xc,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=c6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=c6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function c6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new uc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function l6(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var u6=Math.random,d6=e=>{u6=e},J=()=>u6(),f6=e=>{let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}},Y=(e,t)=>e+u6()*(t-e),p6=e=>e[Math.floor(u6()*e.length)],m6=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(u6()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},h6=(e,t)=>e*31+t*977,g6=new V;function _6(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;g6.copy(t),g6[r]=0,g6.normalize();let l=.5*o/(o+s),u=1-g6.angleTo(e)/c;return Math.sign(g6[n])===1?u*l:s/(o+s)+l+l*(1-u)}var v6=class extends cl{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new V,s=new V,c=new V(e,t,n).divideScalar(2).subScalar(i),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new V,m=.5/r;for(let r=0,a=0;r<l.length;r+=3,a+=2)switch(o.fromArray(l,r),s.copy(o),s.x-=Math.sign(s.x)*m,s.y-=Math.sign(s.y)*m,s.z-=Math.sign(s.z)*m,s.normalize(),l[r+0]=c.x*Math.sign(o.x)+s.x*i,l[r+1]=c.y*Math.sign(o.y)+s.y*i,l[r+2]=c.z*Math.sign(o.z)+s.z*i,u[r+0]=s.x,u[r+1]=s.y,u[r+2]=s.z,Math.floor(r/f)){case 0:p.set(1,0,0),d[a+0]=_6(p,s,`z`,`y`,i,n),d[a+1]=1-_6(p,s,`y`,`z`,i,t);break;case 1:p.set(-1,0,0),d[a+0]=1-_6(p,s,`z`,`y`,i,n),d[a+1]=1-_6(p,s,`y`,`z`,i,t);break;case 2:p.set(0,1,0),d[a+0]=1-_6(p,s,`x`,`z`,i,e),d[a+1]=_6(p,s,`z`,`x`,i,n);break;case 3:p.set(0,-1,0),d[a+0]=1-_6(p,s,`x`,`z`,i,e),d[a+1]=1-_6(p,s,`z`,`x`,i,n);break;case 4:p.set(0,0,1),d[a+0]=1-_6(p,s,`x`,`y`,i,e),d[a+1]=1-_6(p,s,`y`,`x`,i,t);break;case 5:p.set(0,0,-1),d[a+0]=_6(p,s,`x`,`y`,i,e),d[a+1]=1-_6(p,s,`y`,`x`,i,t)}}},y6=null;function b6(){let e=d2.texSize,t=new Float32Array(e*e),n=d2.seed>>>0,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296,i=1,a=0;for(let n=0,o=d2.baseCells;n<d2.octaves;n++,o*=2,i*=d2.gain){let n=new Float32Array(o*o);for(let e=0;e<n.length;e++)n[e]=r();for(let r=0;r<e;r++)for(let a=0;a<e;a++){let s=a/e*o,c=r/e*o,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=d*d*(3-2*d),m=f*f*(3-2*f),h=(l+1)%o,g=(u+1)%o,_=n[u*o+l],v=n[u*o+h],y=n[g*o+l],b=n[g*o+h];t[r*e+a]+=i*(_+(v-_)*p+(y-_)*m+(_-v-y+b)*p*m)}a+=i}for(let e=0;e<t.length;e++)t[e]/=a;let o=d2.strokes;for(let n=0;n<o.count;n++){let n=r()*e,i=r()*e,a=r()*Math.PI,s=o.len[0]+r()*(o.len[1]-o.len[0]),c=o.width[0]+r()*(o.width[1]-o.width[0]),l=(r()<.5?-1:1)*o.depth*(.5+r()*.5),u=Math.cos(a),d=Math.sin(a),f=Math.ceil(s/2+c);for(let r=-f;r<=f;r++)for(let a=-f;a<=f;a++){let o=a*u+r*d,f=-a*d+r*u,p=Math.abs(o)/(s/2),m=Math.abs(f)/c;if(p>=1||m>=1)continue;let h=(1-p*p)*(1-m*m),g=((Math.floor(n)+a)%e+e)%e,_=((Math.floor(i)+r)%e+e)%e;t[_*e+g]+=l*h}}let s=new Uint8Array(e*e*4);for(let e=0;e<t.length;e++){let n=Math.max(0,Math.min(255,Math.round(t[e]*255)));s[e*4]=s[e*4+1]=s[e*4+2]=n,s[e*4+3]=255}let c=new o_(s,e,e,dt,we);return c.wrapS=c.wrapT=R,c.magFilter=xe,c.minFilter=Ce,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}var x6=e=>e?`vec4 sfP = vec4(position, 1.0);
#ifdef USE_INSTANCING
  sfP = instanceMatrix * sfP;
#endif
  vSurfP = (modelMatrix * sfP).xyz;`:`vSurfP = position;`;function S6(e,t){if(!d2.on)return e;y6??=b6();let n=d2.kinds[t],r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.roughness=n.roughness,`metalness`in n&&(e.metalness=n.metalness);let a={value:y6},o={value:new V(n.scale,n.bump,n.roughVar)};return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),t.uniforms.tSurf=a,t.uniforms.uSurf=o,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurfP;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
`+x6(n.world)),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tSurf; uniform vec3 uSurf; varying vec3 vSurfP;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
  vec3 sfN = abs(cross(dFdx(vSurfP), dFdy(vSurfP)));
  vec2 sfUV = (sfN.y >= sfN.x && sfN.y >= sfN.z) ? vSurfP.xz : (sfN.x >= sfN.z ? vSurfP.zy : vSurfP.xy);
  float sfH = texture2D(tSurf, sfUV * uSurf.x).r;
  roughnessFactor = clamp(roughnessFactor + (sfH - 0.5) * uSurf.z, 0.05, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
  {
    vec3 sgX = dFdx(-vViewPosition), sgY = dFdy(-vViewPosition);
    vec3 r1 = cross(sgY, normal), r2 = cross(normal, sgX);
    float det = dot(sgX, r1) * faceDirection;
    vec2 dH = vec2(dFdx(sfH), dFdy(sfH)) * uSurf.y;
    normal = normalize(abs(det) * normal - sign(det) * (dH.x * r1 + dH.y * r2));
  }`)},e.customProgramCacheKey=()=>i()+`-sf`+(n.world?`w`:`o`),e}var C6={},w6=e=>C6[e]||(C6[e]=S6(new w1({color:e,roughness:.88,metalness:0,flatShading:!0}),`ground`)),X=new cl(1,1,1),T6=new g1(Math.SQRT1_2,1,4,1);T6.rotateY(Math.PI/4),T6.translate(0,.5,0);var E6=new h1(.5,.5,1,3,1);E6.rotateX(Math.PI/2),E6.rotateZ(Math.PI),E6.translate(0,.25,0);function eb(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=Math.random;if(n.fillStyle=`#f2f2f2`,n.fillRect(0,0,256,256),e===`soft`){for(let e=0;e<260;e++){let e=r()*256,t=r()*256,i=6+r()*34,a=Math.floor(205+r()*50);n.fillStyle=`rgba(${a},${a},${a},0.45)`;for(let r of[-256,0,256])for(let a of[-256,0,256])n.beginPath(),n.arc(e+r,t+a,i,0,7),n.fill()}for(let e=0;e<6e3;e++){let e=Math.floor(180+r()*75);n.fillStyle=`rgb(${e},${e},${e})`,n.fillRect(r()*256,r()*256,1.6,1.6)}}else if(e===`siding`){for(let e=0;e<256;e+=16)n.fillStyle=`#b8b8b8`,n.fillRect(0,e+13,256,3),n.fillStyle=`#ffffff`,n.fillRect(0,e,256,2);for(let e=0;e<2500;e++){let e=Math.floor(200+r()*55);n.fillStyle=`rgb(${e},${e},${e})`,n.fillRect(r()*256,r()*256,1.4,1.4)}}else if(e===`brick`){for(let e=0,t=0;e<256;e+=16,t++)for(let i=t%2*16-16;i<256;i+=32){let t=Math.floor(200+r()*55);n.fillStyle=`rgb(${t},${t},${t})`,n.fillRect(i+1,e+1,30,13)}n.globalCompositeOperation=`destination-over`,n.fillStyle=`#8a8a8a`,n.fillRect(0,0,256,256),n.globalCompositeOperation=`source-over`}else if(e===`plaster`)for(let e=0;e<9e3;e++){let e=Math.floor(150+r()*105);n.fillStyle=`rgb(${e},${e},${e})`,n.fillRect(r()*256,r()*256,2,2)}else{for(let e=0;e<11e3;e++){let e=Math.floor(170+r()*85);n.fillStyle=`rgb(${e},${e},${e})`,n.fillRect(r()*256,r()*256,1.3,1.3)}n.strokeStyle=`rgba(70,70,70,0.45)`,n.lineWidth=1;for(let e=0;e<5;e++){n.beginPath();let e=20+r()*216,t=20+r()*216;n.moveTo(e,t);for(let i=0;i<6;i++)e+=r()*24-12,t+=r()*24-12,n.lineTo(e,t);n.stroke()}}let i=new p1(t);return i.wrapS=i.wrapT=R,i.colorSpace=pr,i.anisotropy=4,i}eb(`soft`),eb(`grain`),eb(`siding`),eb(`brick`),eb(`plaster`);var tb=S6(new w1({vertexColors:!0,flatShading:!0,roughness:.85}),`scenery`),nb=S6(new w1({vertexColors:!0,flatShading:!0,roughness:.32,metalness:.35}),`car`);function rb(e,t){let n=e.index?e.toNonIndexed():e.clone(),r=new U(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new uc(a,3)),n}function ib(e,t,n,r,i,a,o,s=.07,c=0,l=0){let u=new v6(e,t,n,1,Math.max(.005,Math.min(s,e/2-.01,t/2-.01,n/2-.01)));return c&&u.rotateX(c),l&&u.rotateZ(l),u.translate(r,i,a),rb(u,o)}function ab(e,t,n,r,i,a,o){let s=new cl(e,t,n);return s.translate(r,i,a),rb(s,o)}var ob=(e,t,n,r,i,a,o=10)=>rb(new h1(e,e,t,o).translate(n,r,i),a),sb={uCut:{value:new V},uCutDepth:{value:0},uCutOn:{value:0}};function cb(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,sb),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying float vCutDepth;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCutDepth = -mvPosition.z;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vCutDepth; uniform vec3 uCut; uniform float uCutDepth; uniform float uCutOn;
float cutB2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float cutB4(vec2 a) { return cutB2(0.5 * a) * 0.25 + cutB2(a); }`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
if (uCutOn > 0.5 && vCutDepth < uCutDepth - ${u2.depthMargin.toFixed(2)}) {
  float cd = length(gl_FragCoord.xy - uCut.xy) / uCut.z;
  if (cd < 1.0 && cutB4(gl_FragCoord.xy) >= smoothstep(${u2.soft.toFixed(2)}, 1.0, cd)) discard;
}`)},e.customProgramCacheKey=()=>n()+`-cut`,e}var lb=new V,ub=new V,db=new B;function fb(e,t,n,r,i,a=!0){if(sb.uCutOn.value=+!!a,!a)return;e.getDrawingBufferSize(db),lb.set(n,u2.height,r);let o=lb.clone().applyMatrix4(t.matrixWorldInverse);sb.uCutDepth.value=-o.z;let s=lb.clone().project(t);ub.setFromMatrixColumn(t.matrixWorld,0).multiplyScalar(i?u2.insideRadius:u2.radius);let c=lb.clone().add(ub).project(t),l=(s.x+1)/2*db.x,u=(s.y+1)/2*db.y,d=(c.x+1)/2*db.x,f=(c.y+1)/2*db.y;sb.uCut.value.set(l,u,Math.hypot(d-l,f-u))}function pb(e={}){let t=new w1({vertexColors:!0,flatShading:!0,roughness:.86,metalness:0}),n={value:e.glow??1},r={value:new U(e.key??`#ffffff`)},i={value:e.keyLum??0};return t.userData={glow:n,key:r,keyLum:i},t.onBeforeCompile=t=>{t.uniforms.uGlow=n,t.uniforms.uKey=r,t.uniforms.uKeyLum=i;let a=!!e.instKey;t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vKeyCol;`).replace(`#include <color_vertex>`,a?`#include <color_vertex>
#if defined( USE_COLOR_ALPHA ) && defined( USE_INSTANCING_COLOR )
  vColor = color; vKeyCol = instanceColor;
#else
  vKeyCol = vec3(1.0);
#endif`:`#include <color_vertex>
  vKeyCol = vec3(1.0);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uGlow; uniform vec3 uKey; uniform float uKeyLum; varying vec3 vKeyCol;`).replace(`#include <color_fragment>`,`#include <color_fragment>
#if defined( USE_COLOR_ALPHA )
  float lpFlag = vColor.a;
  if (uKeyLum > 0.0 && abs(lpFlag - 0.5) < 0.2) diffuseColor.rgb = diffuse * uKey * vKeyCol * (dot(vColor.rgb, vec3(0.2126, 0.7152, 0.0722)) / uKeyLum);
  diffuseColor.a = opacity;   // the alpha channel holds flags, not coverage (faded buildings stay even)
#endif`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
#if defined( USE_COLOR_ALPHA )
  totalEmissiveRadiance += vColor.rgb * (1.0 - step(0.25, vColor.a)) * uGlow;
#endif`),e.patch?.(t)},t.customProgramCacheKey=()=>`lro-lowpoly`+(e.instKey?`-ik`:``)+(e.cacheKey??``),S6(e.cut??e.surface===`kit`?cb(t):t,e.surface??`body`)}var mb=e=>.2126*e.r+.7152*e.g+.0722*e.b,hb={playerScale:1.18,zombieScale:1.15,runSpeed:4,walkSpeed:2,shambleStride:1.6,shambleMax:2.4,lungeRange:1.7,corpseLife:2.4,corpseSink:.6,corpseFade:.8,corpseMax:80,gemGlow:.9,eyeGlow:[.4,2.2]},gb={carLength:4.6,tree:{oakScale:.78,deadScale:.85,deadEvery:6},house:{minModules:3,maxModules:6,overhang:.25,depth:8.6,centerZ:1.15,wallHeight:3.5,minHeight:.85},awningY:3,awningDepth:.72,awningInset:.7,glow:[.25,1.6]},_b={inset:.12,twoStoreyFrom:6,split:1.1,brokenShop:.3,clapFill:[`wall`,`wall_window`,`wall_window_lit`,`wall`,`wall_window_boarded`,`wall_window_broken`],brickFill:[`brick_wall`,`brick_window`,`brick_wall`,`brick_window_boarded`,`brick_window_lit`],barnFill:[`barn_wall`,`barn_wall`,`barn_window`],upperFill:[`brick_window`,`brick_window_lit`,`brick_window_boarded`,`brick_window`],truckLength:5.6,truckPaint:`#9c3a2c`,busPaint:`#e0a820`},Z={ready:!1,pieces:{},car:null,mat:null,instMat:null,awnMat:null,busMat:null,sidingLum:0,glow:{value:.4}};function vb(e){let t=e.getAttribute(`color`);if(!t||t.itemSize<4)return 0;let n=0,r=0,i=new U;for(let e=0;e<t.count;e++)Math.abs(t.getW(e)-.5)<.2&&(i.setRGB(t.getX(e),t.getY(e),t.getZ(e)),n+=mb(i),r++);return r?n/r:0}function yb(e,t){Z.pieces=e,t.computeBoundingBox();let n=t.boundingBox,r=n.max.z-n.min.z;t.translate(-(n.min.x+n.max.x)/2,-n.min.y,-(n.min.z+n.max.z)/2),t.scale(gb.carLength/r,gb.carLength/r,gb.carLength/r),Z.car=t,Z.mat=pb({cacheKey:`-kit`,surface:`kit`}),Z.mat.userData.glow=Z.glow,Z.instMat=pb({instKey:!0,keyLum:vb(t),cacheKey:`-inst`,surface:`kit`}),Z.instMat.userData.glow=Z.glow,Z.awnMat=pb({instKey:!0,keyLum:vb(e.awning),cacheKey:`-inst`,surface:`kit`}),Z.busMat=pb({instKey:!0,keyLum:vb(e.school_bus),cacheKey:`-inst`,surface:`car`}),Z.busMat.userData.glow=Z.glow,Z.sidingLum=vb(e.wall),Z.ready=!0}function bb(e,t,n){if(!Z.ready)return;let r=gb.tree;if(e===`dtr`)return[];if(e===`dcan`){let e={tree_oak:[],tree_oak_b:[],tree_dead:[]};return t.forEach((t,n)=>{let i=t[4]/2.1,a=n%r.deadEvery===r.deadEvery-1?`tree_dead`:n%2?`tree_oak_b`:`tree_oak`,o=i*(a===`tree_dead`?r.deadScale:r.oakScale);e[a].push([t[0],0,t[2],o,o,o,(t[6]||0)+n*1.7])}),Object.entries(e).filter(([,e])=>e.length).map(([e,t])=>({geo:Z.pieces[e],mat:Z.mat,list:t}))}if(e===`cars`)return[{geo:Z.car,mat:Z.instMat,list:t,colors:n}];if(e===`buses`)return[{geo:Z.pieces.school_bus,mat:Z.busMat,list:t,colors:n}];if(e===`rim`||e===`gdoor`)return[];if(e===`ac`)return[{geo:Z.pieces.ac_unit,mat:Z.mat,list:t.map(e=>[e[0],e[1]-e[4]/2,e[2],1,1,1,0])}];if(e===`crate`)return[{geo:Z.pieces.crate,mat:Z.mat,list:t}];if(e===`awn`){let e=[],r=[];return t.forEach((t,i)=>{let a=w4.find(e=>Math.abs(e.x-t[0])<.5&&Math.abs(t[2]-e.z)<e.d/2+2),o=a&&t[2]<a.z?-1:1,s=Math.max(2,t[3]-2*gb.awningInset),c=Math.max(1,Math.round(s/2)),l=s/(2*c);for(let a=0;a<c;a++)e.push([t[0]-o*(s/2-(a+.5)*2*l),gb.awningY,t[2]-o*t[5]/2,l,1,gb.awningDepth,o>0?0:Math.PI]),r.push(n?.[i]??`#b8453a`)}),[{geo:Z.pieces.awning,mat:Z.awnMat,list:e,colors:r}]}if(e===`hay`)return[{geo:Z.pieces.hay_bale,mat:Z.mat,list:t.map(e=>[e[0],0,e[2],1,1,1,Math.PI/2+(e[6]||0)])}]}var xb={};function Sb(e){let t=[],n=(e,n,r,i,a=0,o)=>t.push([e,n,r,i,a,o]),r=Math.PI/2,i=.5,a=3.5,o=5.7,s=Math.floor(e/2),c=e=>e===s?`wall_door`:[`wall_window_broken`,`wall_window_lit`,`wall_window_boarded`,`wall_window`][e%4],l=e=>e%2?`wall_window`:`wall`;for(let t=0;t<e;t++)n(`foundation`,t*2,0,3),n(c(t),t*2,i,3);for(let t=0;t<e;t++)n(`foundation`,2*e-t*2,0,-3,Math.PI),n(l(t),2*e-t*2,i,-3,Math.PI);[`wall`,`wall_window_boarded`,`wall`].forEach((t,a)=>{n(`foundation`,2*e,0,3-a*2,r),n(t,2*e,i,3-a*2,r)}),[`wall_window_broken`,`wall`,`wall`].forEach((e,t)=>{n(`foundation`,0,0,-3+t*2,-r),n(e,0,i,-3+t*2,-r)});for(let[t,r]of[[0,3],[2*e,3],[2*e,-3],[0,-3]])n(`corner_post`,t,i,r);n(`gable`,2*e,a,3,r),n(`gable`,0,a,-3,-r);for(let t=0;t<e;t++)n(`roof`,-.125+2*t,o,0),n(`roof`,2*e+.125-2*t,o,0,Math.PI),n(`roof_ridge`,-.125+2*t,o,0);for(let t=0;t<e;t++)n(`porch_deck`,t*2,0,3),n(`porch_roof`,t*2,3.2,3);for(let t=0;t<=e;t++)t!==s&&t!==s+1&&n(`porch_post`,Math.min(2*e-.15,Math.max(.15,t*2)),i,5.05,0,.88);for(let t=0;t<e;t++)t!==s&&n(`porch_rail`,t*2+.2,i,5.05);return n(`porch_steps`,s*2+.3,0,5.2),n(`chimney`,-.45,0,-1),t}function Cb(e){if(xb[e])return xb[e];let t=new H,n=new la,r=new V(0,1,0);return xb[e]=s6(Sb(e).map(([i,a,o,s,c,l])=>{let u=Z.pieces[i].clone();return u.applyMatrix4(t.compose(new V(a-e,o,s-gb.house.centerZ),n.setFromAxisAngle(r,c),new V(1,l??1,1))),u}))}function wb(e,t,n,r,i,a,o){let s=gb.house,c=Math.max(s.minModules,Math.min(s.maxModules,Math.round(n/2))),l=pb({key:a,keyLum:Z.sidingLum,cacheKey:`-kit`,surface:`kit`});l.userData.glow=Z.glow;let u=new W(Cb(c),l);return u.scale.set(n/(2*c+s.overhang),Math.max(s.minHeight,i/s.wallHeight),r/s.depth),u.position.set(e,0,t),u.rotation.y=o<0?Math.PI:0,u.castShadow=u.receiveShadow=!0,{mesh:u,mat:l}}function Tb(e,t){if(!Z.ready||!Z.pieces[e])return t();let n=new W(Z.pieces[e],Z.mat);return n.castShadow=!0,n.receiveShadow=!0,n}function Eb(e,t,n){let r=e.clone();r.computeBoundingBox();let i=r.boundingBox,a=t/(i.max.z-i.min.z);r.translate(-(i.min.x+i.max.x)/2,-i.min.y,-(i.min.z+i.max.z)/2),r.scale(a,a,a);let o=r.getAttribute(`color`),s=r.getAttribute(`position`),c=0,l=0;for(let e=0;e<o.count;e++)o.getW(e)<.25&&(c+=s.getZ(e),l++);l&&c/l>0&&r.rotateY(Math.PI);let u=pb({key:n,keyLum:vb(e),cacheKey:`-kit`,surface:`car`});u.userData.glow=Z.glow;let d=new W(r,u);return d.castShadow=d.receiveShadow=!0,d}function e8(e,t,n,r,i,a,o){let s=Z.pieces.garage,c=pb({key:a,keyLum:vb(s),cacheKey:`-kit`,surface:`kit`});c.userData.glow=Z.glow;let l=new W(s,c);return l.name=`garage`,l.position.set(e,0,t),l.rotation.y=o<0?Math.PI:0,l.scale.set(n/4.4,i/2.8,r/5),l.castShadow=l.receiveShadow=!0,{mesh:l,mat:c}}var t8=Math.PI/2,n8=3.5,r8=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)},i8=(e,t)=>e[Math.floor(t*e.length)%e.length];function a8(e,t,n,r,i,a,o,s,c,l,u,d){let f=[];if(l){let e=(o-l.w)/2;f.push([0,e,null],[e,l.w,l.piece],[e+l.w,e,null])}else f.push([0,o,null]);let p=0;for(let[o,l,m]of f){if(l<.25)continue;let f=m&&m.endsWith(`3`)?3:2,h=m?1:Math.max(1,Math.round(l/2)),g=l/(f*h);for(let l=0;l<h;l++,p++){let h=m||u(p),_=o+l*f*g;e(h,t+r*_,s,n+i*_,a,g,c);let v=d?.(h);v&&e(v,t+r*_,0,n+i*_,a,g,c)}}}function o8(e){let t=_b,n=[],r=[],i=e.out<0?Math.PI:0,a=new H().makeRotationY(i).premultiply(new H().makeTranslation(e.x,0,e.z)),o=new H,s=new la,c=new V(0,1,0),l=new V,u=new V,d=e=>(t,n,r,i,d,f=1,p=1,m=1)=>{let h=Z.pieces[t];h&&e.push(h.clone().applyMatrix4(o.compose(l.set(n,r,i),s.setFromAxisAngle(c,d),u.set(f,p,m)).premultiply(a)))},f=d(n),p=d(r),{w:m,d:h,h:g,style:_}=e,v=t.inset,y=t=>r8(e.x,e.z,t),b=_!==`clap`&&g>t.twoStoreyFrom,x=b?1:g/n8,S=(g-n8)/n8,C=.5*x,w=x,T=t=>e.doorW?{w:e.doorW,piece:_===`clap`?`wall_doorway`:_===`barn`?`barn_doorway3`:e.doorW>2.5?`brick_doorway3`:`brick_doorway`}:t&&e.front===`shop`?null:t&&e.front===`barn`&&m>=6?{w:4,piece:`barn_bigdoor`}:null,E=e=>i8(_===`clap`?t.clapFill:_===`barn`?t.barnFill:t.brickFill,y(e)),D=n=>r=>r===Math.floor(n/2)&&!e.doorW?`store_door`:y(r+50)<t.brokenShop?`storefront_broken`:`storefront`,O=_===`clap`?e=>e===`wall_doorway`?`door_step`:`foundation`:void 0,k=_===`clap`?C:0,A=_===`clap`?w*3/3:w,ee=Math.max(1,Math.round(m/2)),te=e.front===`shop`||e.front===`store`?D(ee):E,j=T(!0);if(a8(f,-m/2,h/2-v,1,0,0,m,k,A,j&&j.piece===`barn_bigdoor`?j:T(!0),te,O),a8(f,m/2,-h/2+v,-1,0,Math.PI,m,k,A,e.doorW?T(!1):null,e=>E(e+20),O),a8(f,m/2-v,h/2,0,-1,t8,h,k,A,null,e=>E(e+40),O),a8(f,-m/2+v,-h/2,0,1,-t8,h,k,A,null,e=>E(e+60),O),b){let e=e=>i8(t.upperFill,y(e+80));a8(f,-m/2,h/2-v,1,0,0,m,n8,S,null,e),a8(f,m/2,-h/2+v,-1,0,Math.PI,m,n8,S,null,t=>e(t+20)),a8(f,m/2-v,h/2,0,-1,t8,h,n8,S,null,t=>e(t+40)),a8(f,-m/2+v,-h/2,0,1,-t8,h,n8,S,null,t=>e(t+60))}let ne=_===`clap`?`corner_post`:_===`barn`?`barn_corner`:`brick_corner`;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])f(ne,e*(m/2-v),_===`clap`?C:0,t*(h/2-v),0,1,g/n8);if(_===`brick`)p(`roof_flat`,0,g-.05,0,0,m-2*v,1,h-2*v),a8(p,-m/2,h/2-v,1,0,0,m,g,1,null,()=>`cornice`),a8(p,m/2,-h/2+v,-1,0,Math.PI,m,g,1,null,()=>`cornice`),a8(p,m/2-v,h/2,0,-1,t8,h,g,1,null,()=>`cornice`),a8(p,-m/2+v,-h/2,0,1,-t8,h,g,1,null,()=>`cornice`);else if(_===`barn`){let e=m/8,t=Math.max(1,Math.round(h/2)),n=h/(2*t);for(let r=0;r<t;r++)p(`barn_roof`,0,g,h/2-r*2*n,t8,n,e,e);p(`barn_gable`,-m/2,g,h/2-v,0,e,e,1),p(`barn_gable`,m/2,g,-h/2+v,Math.PI,e,e,1)}else{let e=Math.max(1,Math.round(m/2)),t=m/(2*e),n=h/6;for(let r=0;r<e;r++){let e=-m/2+2*r*t;p(`roof`,e-.125*t,g+2.2*n,0,0,t,n,n),p(`roof`,-e+.125*t,g+2.2*n,0,Math.PI,t,n,n),p(`roof_ridge`,e-.125*t,g+2.2*n,0,0,t,n,n)}p(`gable`,m/2-v,g,h/2,t8,n,n,1),p(`gable`,-m/2+v,g,-h/2,-t8,n,n,1)}let re=_===`clap`?`wall`:_===`barn`?`barn_wall`:`brick_wall`,ie=()=>{let t=pb({key:e.color,keyLum:vb(Z.pieces[re]),cacheKey:`-kit`,surface:`kit`});return t.userData.glow=Z.glow,t};for(let[t,n,i,a]of e.extra??[])r.push(Z.pieces[t].clone().applyMatrix4(o.makeTranslation(n,i,a)));let ae=null,M;if(e.doorW){let e=s8(s6(n.map(e=>e.index?e.toNonIndexed():e)),t.split);ae=e.low,M=s6([e.up,...r.map(e=>e.index?e.toNonIndexed():e)])}else M=s6([...n,...r].map(e=>e.index?e.toNonIndexed():e));return{low:ae,up:M,mat:ie}}function s8(e,t){let n=Object.keys(e.attributes),r=e.getAttribute(`position`),i=r.count/3,a=[],o=[];for(let e=0;e<i;e++)((r.getY(e*3)+r.getY(e*3+1)+r.getY(e*3+2))/3<t?a:o).push(e);let s=t=>{let r=new xc;for(let i of n){let n=e.getAttribute(i),a=n.itemSize,o=n.array,s=new o.constructor(t.length*3*a);t.forEach((e,t)=>{for(let n=0;n<3*a;n++)s[t*3*a+n]=o[e*3*a+n]}),r.setAttribute(i,new uc(s,a,n.normalized))}return r};return{low:s(a),up:s(o)}}function c8(e,t,n,r,i,a=.02,o,s=8){let c=new W(X,w6(e));return c.scale.set(r,.04,i),c.position.set(t,a,n),c.receiveShadow=!0,q.world.add(c),c}var l8=[`#b8453a`,`#2f6f8f`,`#3f7d4a`,`#c9a24a`,`#6d4a7a`],u8=()=>p6(l8);function d8(e,t,n,r,i,a,o,s,c=1,l=!1,u=!1,d=!1){let f=Z.ready&&o===`pyr`&&!l&&!u,p=Z.ready&&l,m=Z.ready&&d,h=Z.ready&&o===`pyr`&&u&&!l,g=f||p||m||h,_=g?f8(p?[`awn`,`awnC`]:[]):q.DECO,v=w6(a).clone();if(h){let o=e8(e,t,n,r,i,a,c);q.world.add(o.mesh),v=o.mat}else if(f){let o=wb(e,t,n,r,i,a,c);q.world.add(o.mesh),v=o.mat}else if(g){let o=o8({x:e,z:t,w:n,d:r,h:i,color:a,out:c,style:p?`brick`:`barn`,front:p?`shop`:`barn`});v=o.mat();let s=new W(o.up,v);s.castShadow=s.receiveShadow=!0,q.world.add(s)}else{let a=new W(X,v);a.scale.set(n,i,r),a.position.set(e,i/2,t),a.castShadow=a.receiveShadow=!0,q.world.add(a)}for(let[a,o,s]of[[0,1,n],[0,-1,n],[1,0,r],[-1,0,r]]){let d=a===0&&o===c;l&&d&&(_.win.push([e,1.35,t+o*(r/2+.06),n*.8,1.5,.1]),_.awn.push([e,2.55,t+o*(r/2+.7),n*.86,.18,1.4]),_.awnC.push(p6(l8)));let f=u?0:Math.max(1,Math.floor((s-1)/3)),p=s/Math.max(1,f);for(let c=l&&d?4.2:1.9;c<i-.5;c+=2.6)for(let i=0;i<f;i++){let u=-s/2+p*(i+.5);if(d&&!l&&c<2.5&&Math.abs(u-s*.22)<1.1)continue;let f=a?e+a*(n/2+.06):e+u,m=o?t+o*(r/2+.06):t+u;(J()<.2?_.lit:_.win).push([f,c,m,a?.1:1,.85,a?1:.1])}d&&!l&&i<7&&!u&&_.door.push([e+n*.22,.75,t+o*(r/2+.07),1,1.5,.1])}let y=[v];if(o&&!g){let a=w6(s).clone();y.push(a);let c=new W(o===`prism`?E6:T6,a);c.castShadow=!0,o===`prism`?(c.scale.set(n*1.25,3.2,r*1.04),c.position.set(e,i,t)):(c.scale.set(n*1.08,2.2,r*1.08),c.position.set(e,i,t)),q.world.add(c)}l3(e,t,n,r);let b={x:e,z:t,w:n,d:r,top:i+(o||m?Math.max(2.6,Math.max(n,r)*.37):.8),mats:y,kit:g,shop:p};return w4.push(b),b}var f8=(e=[])=>new Proxy({},{get:(t,n)=>e.includes(n)?q.DECO[n]:t[n]??=[]});function Q(e,t,n,r,i={}){if(!r.length)return;let a=bb(e,r,i.colors);a?a.forEach((t,n)=>p8(e+(n||``),t.geo,t.mat,t.list,{...i,colors:t.colors})):p8(e,t,i.mat||w6(n),r,i)}function p8(e,t,n,r,i){if(!r.length)return;let a=new v_(t,n,r.length),o=new fs,s=new U;r.forEach((e,t)=>{o.position.set(e[0],e[1],e[2]),o.scale.set(e[3],e[4],e[5]),o.rotation.set(0,e[6]||0,0),o.updateMatrix(),a.setMatrixAt(t,o.matrix),i.colors&&a.setColorAt(t,s.set(i.colors[t]))}),a.castShadow=!!i.cast,a.receiveShadow=!!i.recv,q.world.add(a),q.instGroups[e]=a}var m8=[`#b33a2e`,`#2e5fa3`,`#d9d4c7`,`#3a3d42`,`#6b8f4a`,`#c9a24a`,`#7a2f45`,`#8a8f96`,`#e6e1d3`];function h8(e,t,n){let r=Math.abs(Math.cos(n))>.7,i=r?2.2:4.4,a=r?4.4:2.2;g3(e,t)||g3(e+i/2,t+a/2)||g3(e-i/2,t-a/2)||(l3(e,t,i,a),q.DECO.cars.push([e,0,t,1,1,1,n]),q.DECO.carC.push(J()<.15?`#3a3330`:p6(m8)))}function g8(e,t,n,r,i,a=1,o=1,s=1,c){let l=new W(e,w6(t));return l.position.set(n,r,i),l.scale.set(a,o,s),l.castShadow=!0,l.receiveShadow=!0,(c||q.world).add(l),l}function _8(e,t){for(let[n,r]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])Z.ready||g8(X,`#6a6e72`,e+n,4.5,t+r,.35,9,.35),u3(e+n,t+r,.4);if(Z.ready){let n=Tb(`water_tower`,()=>new W);n.name=`water_tower`,n.position.set(e,0,t),q.world.add(n)}else g8(X,`#6a6e72`,e,6,t,3.4,.2,3.4),g8(new h1(2.6,2.6,4,14),`#c9cdd1`,e,11,t),g8(new g1(2.8,1.6,14),`#8a9096`,e,13.8,t),g8(X,`#b8453a`,e,11.3,t+2.55,3.2,1,.12)}function v8(e){let t=Math.min(1,(e.w-1)/15.6,(e.d-.4)/8.4),n=e.cz,r=x3.xs.reduce((t,n)=>Math.abs(n-e.cx)<Math.abs(t-e.cx)?n:t)>=e.cx?1:-1,i=e.cx-r*1.3*t,a=i+r*7.2*t;if(l3(i,n,12*t,8*t),l3(a,n,2.6*t,2.6*t),Z.ready){let e=new W(Z.pieces.church,function(){let e=pb({cacheKey:`-kit`,surface:`kit`});return e.userData.glow=Z.glow,e}());e.name=`church`,e.position.set(i,0,n),e.rotation.y=r*Math.PI/2,e.scale.setScalar(t),e.castShadow=e.receiveShadow=!0,q.world.add(e),w4.push({x:i,z:n,w:12*t,d:8*t,top:8.2,mats:[e.material]});return}let o=g8(X,`#ecebe4`,i,2.3,n,12*t,4.6,8*t);o.material=o.material.clone(),w4.push({x:i,z:n,w:12*t,d:8*t,top:8.2,mats:[o.material]}),g8(X,`#ecebe4`,a,4.5,n,2.6,9,2.6);let s=new W(T6,w6(`#4a4440`));s.scale.set(2.9,5,2.9),s.position.set(a,9,n),s.castShadow=!0,q.world.add(s),g8(X,`#d8c46a`,a,14.6,n,.12,1.4,.12),g8(X,`#d8c46a`,a,14.8,n,.8,.12,.12)}function y8(e,t){u3(e,t,.9);let n=new ag;if(n.position.set(e,11,t+.6),q.world.add(n),r3.push(n),Z.ready){let r=Tb(`windmill_tower`,()=>new W);r.name=`windmill`,r.position.set(e,0,t),q.world.add(r),n.add(Tb(`windmill_wheel`,()=>new W))}else{g8(new h1(.35,.9,11,6),`#9aa0a6`,e,5.5,t);for(let e=0;e<6;e++){let t=new W(X,w6(`#d8d4c8`));t.scale.set(.35,3.4,.08),t.position.set(0,1.7,0);let r=new ag;r.rotation.z=e/6*Math.PI*2,r.add(t),t.castShadow=!0,n.add(r)}g8(X,`#b8453a`,e,11,t-1.2,.1,1.2,1.8)}}function b8(e,t,n){let r=q.DECO;r.dtr.push([e,.9*n,t,.35,1.8*n,.35]),r.dcan.push([e,2.6*n,t,2.3*n,2.1*n,2.3*n,Y(0,3)]),r.dcanC.push(p6([`#4f7a3a`,`#5f8a3f`,`#6f8a35`,`#7a8f3a`])),u3(e,t,.45)}function x8(e,t){let n=Tb(`cache_box`,()=>new W(X,w6(`#a87a44`)));n.scale.set(.8,.6,.6),n.position.set(e,.3,t),n.castShadow=!0,q.world.add(n),e3.push({x:e,z:t,m:n,done:!1})}function S8(e,t,n,r,i){let a=q.DECO,o=e.out,s=e.cz-o*(e.d/2-.3),c=n-o*i/2,l=e.cx-e.w/2+.3,u=e.cx+e.w/2-.3;if(Math.abs(s-c)<2.5)return;let d=J()<.5?`#e9e5da`:`#9a7a52`,f=Y(l+2,u-2),p=1.8,m=(e,t,n,r)=>{let i=(e+n)/2,o=(t+r)/2,s=Math.abs(n-e)||.12,c=Math.abs(r-t)||.12;Math.max(s,c)<.4||(a.fence.push([i,.55,o,s,1.1,c]),a.fenceC.push(d),l3(i,o,Math.max(s,.2),Math.max(c,.2)))};m(l,s,f-p/2,s),m(f+p/2,s,u,s);let h=n-o*i*.25;if(m(l,h,l,s),m(u,h,u,s),J()<.3&&Math.abs(s-c)>5.5){let t=Math.min(e.w*.45,6),n=(s+c)/2;c8(`#d8d2c4`,e.cx,n,t+1,4,.012);let r=new W(X,new w1({color:`#3a98c8`,emissive:`#0c3040`,roughness:.05,metalness:.1}));r.scale.set(t,.04,3),r.position.set(e.cx,.03,n),q.world.add(r),t3.push({x0:e.cx-t/2,x1:e.cx+t/2,z0:n-1.5,z1:n+1.5})}}function C8(e,t,n){let r=new ag,i=(e,t,n,i,a,o,s)=>{let c=new W(X,w6(e));c.scale.set(t,n,i),c.position.set(a,o,s),c.castShadow=!0,r.add(c)},a=new h1(.55,.55,.5,10);a.rotateZ(Math.PI/2);let o=(e,t,n)=>{let i=new W(X,new sc({color:`#555`}));return i.scale.set(n,.2,.06),i.position.set(0,t,-e/2-.03),r.add(i),r.userData.lights=i,r.userData.len=e,r};if(e.startsWith(`veh_`)){let i=n||_b.truckLength;if(Z.ready)return r.add(Eb(Z.pieces[e]||Z.car,i,t||_b.truckPaint)),o(i,i>8?1.3:1.1,1.9);e=i>8?`bus`:`pickup`}n=5.6;let s=1.8,c=-2.85;if(e===`bus`&&Z.ready){r.add(Eb(Z.pieces.school_bus,9,t||_b.busPaint));let e=new W(X,new sc({color:`#555`}));return e.scale.set(2,.22,.06),e.position.set(0,1.3,-4.72),r.add(e),r.userData.lights=e,r.userData.len=9,r}if(e===`bus`)n=9,s=3,c=-4.55,i(`#e8b62a`,2.7,2.3,9,0,1.55,0),i(`#2a3038`,2.76,.7,7.4,0,2.1,.4),i(`#1a1a1a`,2.78,.12,9.02,0,1.15,0),i(`#2a3038`,2.3,.8,.06,0,2.1,-4.52),i(`#1a1a1a`,2.72,.35,.3,0,.6,-4.55),i(`#c0392b`,.1,.6,.6,1.4,1.6,-3.5);else if(Z.ready){r.add(Eb(Z.car,_b.truckLength,t||_b.truckPaint));let e=new W(X,new sc({color:`#555`}));return e.scale.set(1.9,.2,.06),e.position.set(0,1.1,-_b.truckLength/2-.03),r.add(e),r.userData.lights=e,r.userData.len=n,r}else i(`#b0342a`,2.6,1.1,5.6,0,1,0),i(`#b0342a`,2.4,1.1,2.2,0,2,-.6),i(`#9fc6d8`,2.45,.7,.1,0,2.05,-1.72),i(`#3a2f2a`,2.4,.5,2.6,0,1.7,1.4),i(`#d8d2c4`,2.7,.35,.3,0,.75,-2.85);for(let[e,t]of[[-1.3,-s],[1.3,-s],[-1.3,s],[1.3,s]]){let n=new W(a,w6(`#1d1d1d`));n.position.set(e,.55,t),r.add(n)}let l=new W(X,new sc({color:`#555`}));return l.scale.set(2.2,.3,.12),l.position.set(0,1.25,c),r.add(l),r.userData.lights=l,r.userData.len=n,r}function w8(e){let{x:t,z:n,w:r,d:i,h:a,col:o,out:s}=e,c=.3,l=1.1,u=!1,d=[],f=[],p=[],m=(e,t,n,r,i,a,o,s)=>s.push(ab(r?n:c,a-i,r?c:n,e,(i+a)/2,t,o)),h=e.kind===`store`||e.kind===`school`||e.kind===`barn`?3:2,g=[],_,v;for(let[e,s]of[[0,1],[0,-1],[1,0],[-1,0]]){let u=e===0,_=u?r:i,v=t+e*(r/2-c/2),y=n+s*(i/2-c/2);if(u){let e=(_-h)/2;for(let t of[-1,1]){let n=v+t*(h/2+e/2);m(n,y,e,!0,0,l,o,d),m(n,y,e,!0,l,a,o,f),l3(n,y,e,c)}m(v,y,h,!0,2.3,a,o,f);let r=n+s*i/2;g.push({x:t,wz:r,oz:r+s*1.1,iz:r-s*1.3}),p.push(ab(h+.3,.05,.9,t,.03,r+s*.45,`#6a5a4a`))}else m(v,y,_,!1,0,l,o,d),m(v,y,_,!1,l,a,o,f),l3(v,y,c,_);let b=Math.max(1,Math.floor((_-1)/3.2)),x=_/b;for(let a=0;a<b;a++){let o=-_/2+x*(a+.5);if(u&&Math.abs(o)<h/2+.7)continue;let c=e?t+e*(r/2+.02):t+o,l=s?n+s*(i/2+.02):n+o;f.push(ab(e?.08:1,.8,e?1:.08,c,1.75,l,`#2e3742`)),d.push(ab(e?.12:1.1,.08,e?1.1:.12,c,1.1,l,`#e8e2d4`))}}if(e.roof===`pyr`?f.push(rb(T6.clone().scale(r*1.08,2.2,i*1.08).translate(t,a,n),e.roofCol)):e.roof===`prism`?f.push(rb(E6.clone().scale(r*1.25,3.2,i*1.04).translate(t,a,n),e.roofCol)):(f.push(ab(r,.25,i,t,a+.12,n,`#5e5852`),ab(r,.5,.25,t,a+.35,n+i/2,`#5a4a40`),ab(r,.5,.25,t,a+.35,n-i/2,`#5a4a40`),ab(.25,.5,i,t+r/2,a+.35,n,`#5a4a40`),ab(.25,.5,i,t-r/2,a+.35,n,`#5a4a40`)),J()<.6&&(u=!0,f.push(ab(1.3,.8,1.1,t+r*.2,a+.6,n-i*.15,`#9aa0a6`)))),e.sign&&(Z.ready?p:f).push(ab(r*.7,1.1,.22,t,Math.min(a-.7,3.6),n+s*(i/2+.12),e.sign)),p.push(ab(r-.4,.06,i-.4,t,.04,n,e.floor||`#8a6e4e`)),T8(e,p),Z.ready){let c=o8({x:t,z:n,w:r,d:i,h:a,color:o,out:s,style:e.kind===`house`?`clap`:e.kind===`barn`?`barn`:`brick`,front:e.kind===`store`?`store`:`plain`,doorW:h,extra:u?[[`ac_unit`,t+r*.2,a,n-i*.15]]:[]}),l=new W(c.low,c.mat());l.castShadow=l.receiveShadow=!0,q.world.add(l),_=c.mat(),v=new W(c.up,_)}else{let e=new W(s6(d),tb);e.castShadow=e.receiveShadow=!0,q.world.add(e),_=tb.clone(),v=new W(s6(f),_)}let y=new W(s6(p),tb);y.castShadow=y.receiveShadow=!0,q.world.add(y),v.castShadow=v.receiveShadow=!0,q.world.add(v);let b={x0:t-r/2,x1:t+r/2,z0:n-i/2,z1:n+i/2,doors:g,upper:v,kind:e.kind};return E4.push(b),w4.push({x:t,z:n,w:r,d:i,top:a+(e.roof||e.kind===`barn`?Math.max(2.6,i*.37):.8),mats:[_],ent:b}),b}function T8(e,t){let{x:n,z:r,w:i,d:a,kind:o,out:s}=e,c=(e,n,r,i,a,o,s=!0)=>{t.push(ab(e,n,r,i,n/2+.05,a,o)),s&&l3(i,a,e,r)};if(o===`house`)t.push(ab(i*.35,.02,a*.3,n-i*.2,.09,r-a*.05,p6([`#7a3f3a`,`#3f5a7a`,`#6a7a3f`,`#7a5a3f`]))),c(Math.min(2.2,i*.28),.8,.8,n-i*.22,r-a*.28,p6([`#6b4a3a`,`#4a5a6b`,`#7a6a4a`,`#5a4a6a`])),c(1.1,.75,.9,n+i*.24,r+a*.08,`#8a6a44`),i>7&&a>6.5&&c(1.5,.55,2,n+i/2-1.2,r-a/2+1.4,`#dcd6c8`),c(Math.min(2.4,i*.3),.95,.6,n-i*.27,r+a/2-.75,`#b8b0a0`),t.push(ab(.5,1.1,.3,n+i/2-.5,.6,r+a*.2,`#3a3a3a`));else if(o===`store`){let e=Math.floor((i-2.2)/2.4);for(let o=0;o<e;o++){let e=n-i/2+1.6+o*2.4;if(Math.abs(e-n)<1.7)continue;let l=a*.5;c(.8,1.5,l,e,r-s*a*.05,`#7a7470`);for(let n of[.6,1.1,1.6])t.push(ab(.82,.22,l*.92,e,n,r-s*a*.05,p6([`#c0392b`,`#2f6f8f`,`#e0a820`,`#3f7d4a`,`#8e5a9a`,`#d35400`])))}c(2.2,1,.7,n+i*.28,r+s*(a/2-1.6),`#6a5a4a`)}else if(o===`barn`){for(let e=0;e<4;e++)c(1.3,.9,1,n+(e%2?1:-1)*i*.3,r+(e<2?-1:1)*a*.25,`#d4b35e`);for(let e of[-1,1])c(.15,1.2,a*.5,n+e*i*.15,r,`#7a5c3a`)}else if(o===`school`){for(let e of[-1,1]){let t=r+e*a*.18;for(let e of[[n-i/4-.7,i/2-1.4],[n+i/4+.7,i/2-1.4]])c(e[1],2.6,.25,e[0],t,`#d8d0c0`)}for(let e=-3;e<=3;e++)for(let t of[r-a*.36,r+a*.36])e!==0&&c(.9,.7,.6,n+e*i*.12,t+e%2*.6,`#b8945a`,!1);for(let e of[-1,1])c(.4,1.8,2.6,n+e*(i/2-.5),r,`#6a7a8a`)}}var E8={shambler:{hp:18,sp:[2.1,2.8],dmg:14,r:.45,xp:1,s:1,look:{shirt:`#5d6b4a`,skin:`#8fa37a`,pants:`#3e4a5a`}},runner:{hp:12,sp:[5,5.8],dmg:11,r:.42,xp:2,s:.95,look:{shirt:`#a33f3f`,skin:`#b3c0a2`,pants:`#2f3540`}},brute:{hp:240,sp:[2,2.3],dmg:32,r:.95,xp:14,s:1.9,look:{shirt:`#4b3f57`,skin:`#7a8a69`,pants:`#2a2a2a`}},screamer:{hp:30,sp:[3,3.4],dmg:6,r:.42,xp:4,s:.92,look:{shirt:`#7d6a8c`,skin:`#d0c8de`,pants:`#3a3346`}},bloater:{hp:55,sp:[1.6,1.9],dmg:12,r:.7,xp:5,s:1.15,look:{shirt:`#6f7a3e`,skin:`#a3b46c`,pants:`#3e4a2a`}},raider:{hp:85,sp:[2.6,3],dmg:0,r:.45,xp:8,s:1,look:{shirt:`#7a4a32`,skin:`#c9946a`,pants:`#4a4636`}},spitter:{hp:25,sp:[2,2.4],dmg:8,r:.45,xp:4,s:1,look:{shirt:`#4f5a2e`,skin:`#b6d96a`,pants:`#2e3524`}}},ex={spitter:{minStop:1,minThreat:1.2,chance:.05},brute:{minThreat:2.5,chance:.03,finaleBonus:.01},screamer:{minThreat:1.5,chance:.02},bloater:{minThreat:2,chance:.05},runner:{minThreat:1,base:.15,perThreat:.1,max:.5}},tx={retarget:.5,stuckCheck:.5,stuckFrac:.35,stuckMinDist:2,sidestepTime:.9,sidestepMul:.9,separation:4,gridCell:2,hitFlash:.12,slowMul:.4,crewDamage:.6,buildDamage:.8,barContact:.2,flarePull:18,flarePullSlack:10},nx={range:18,warnAt:1.8,screamAt:3.2,cooldown:-7,burstBase:8,burstPerThreat:4,noise:3},rx={radius:3.4,playerDmg:18,crewDmg:20,zombieDmg:30,knockTime:.15,knockSpeed:12,gooRadius:3,gooLife:5},ix={range:11,keep:8.5,backOff:5.5,backSpeed:.8,windup:.6,cooldown:[2.6,3.8],flight:.85,lead:.5,poolR:1.7,poolLife:5,poolDps:16,crewDps:10,hitDmg:10,tint:`#c4f07a`,flash:`#e6ff9a`,arc:3},ax={bruteScrap:3,bloaterScrap:1},ox=[`#ffffff`,`#e8d8c0`,`#c8d6e2`,`#ecc2b2`,`#d2e2c0`,`#bdb5c9`];function sx(e,t,n){return s6([ib(.24,.66,.28,-.16,.36,.04,n,.06,.18),ib(.24,.66,.28,.16,.35,-.06,n,.06,-.14),ib(.28,.14,.38,-.16,.07,.12,`#2a2420`,.04),ib(.28,.14,.38,.16,.07,-.02,`#2a2420`,.04),ib(.62,.26,.36,0,.8,0,n,.06),ib(.68,.62,.4,0,1.2,.08,e,.1,.28),ib(.7,.14,.42,0,.94,.02,e,.04,.1),ib(.18,.12,.18,0,1.55,.2,t,.03),ib(.42,.44,.4,.03,1.76,.27,t,.11,.2,.16),ib(.08,.06,.03,-.07,1.79,.47,`#d8e070`,.01),ib(.08,.06,.03,.12,1.8,.46,`#d8e070`,.01),ib(.2,.06,.03,.04,1.64,.46,`#3a0e0a`,.01),ib(.18,.18,.62,-.42,1.36,.36,e,.05,.12),ib(.18,.18,.62,.42,1.3,.4,e,.05,.22),ib(.15,.15,.22,-.42,1.3,.74,t,.04),ib(.15,.15,.22,.42,1.2,.78,t,.04),ib(.24,.24,.05,.16,1.18,.3,`#5a1a14`,.02,.28)])}var cx={screamer:()=>ab(.3,.16,.06,0,1.62,.29,`#1a0a0a`),bloater:()=>ab(1.05,.95,.85,0,1.05,.12,`#aebd72`)},lx={};for(let e in E8){let t=E8[e],n=sx(t.look.shirt,t.look.skin,t.look.pants),r=cx[e]?s6([n,cx[e]()]):n;lx[e]={...t,geo:r}}for(let e in lx){let t=new v_(lx[e].geo,tb,A.maxZ+60);t.setColorAt(0,new U(1,1,1)),t.count=0,t.frustumCulled=!1,t.castShadow=!0,K.add(t),lx[e].im=t}var ux=ox.map(e=>new U(e)),dx=new U(2.4,2.4,2.4);function fx(e,t){let n=e=>typeof e==`string`?w6(e):e,r=(e,t,r,i,a,o,s,c,l=.06)=>{let u=new W(new v6(r,i,a,1,Math.max(.005,Math.min(l,r/2-.01,i/2-.01,a/2-.01))),n(t));return u.position.set(o,s,c),u.castShadow=!0,u.receiveShadow=!0,e.add(u),u},i=new ag,a=new ag;i.position.set(-.15,.74,0),a.position.set(.15,.74,0),e.add(i,a);for(let e of[i,a])r(e,t.pants,.24,.62,.27,0,-.33,0),r(e,t.boots||`#3a2a1e`,.27,.15,.38,0,-.67,.05,.05);r(e,t.pants,.62,.26,.36,0,.8,0),r(e,`#2a2622`,.64,.08,.38,0,.93,0,.02);let o=r(e,t.shirt,.7,.62,.4,0,1.24,0,.1);r(e,t.skin,.2,.1,.2,0,1.58,0,.03),r(e,t.skin,.44,.46,.42,0,1.84,.02,.12),r(e,t.hair,.47,.16,.46,0,2.06,-.01,.06),r(e,t.hair,.46,.3,.12,0,1.9,-.18,.04),r(e,`#1a1a1a`,.07,.07,.03,-.1,1.86,.235,.01),r(e,`#1a1a1a`,.07,.07,.03,.1,1.86,.235,.01),r(e,t.skin,.08,.1,.06,0,1.78,.25,.02);let s=new ag,c=new ag;s.position.set(-.45,1.5,0),c.position.set(.45,1.5,0),e.add(s,c);for(let e of[s,c])r(e,t.shirt,.2,.34,.22,0,-.14,0,.06),r(e,t.skin,.16,.32,.17,0,-.44,0,.05),r(e,t.skin,.15,.14,.16,0,-.65,0,.04);if(t.pack&&(r(e,`#4a3f33`,.52,.6,.22,0,1.22,-.31,.08),r(e,`#3a3028`,.46,.2,.2,0,.9,-.3,.06)),t.gun&&r(c,`#2b2b2b`,.1,.16,.5,0,-.68,.22,.02),t.bat){let e=r(c,`#9a7448`,.09,.09,1,0,-.68,.46,.03);e.rotation.x=.1}return t.cap&&(r(e,t.cap,.5,.13,.5,0,2.11,.01,.05),r(e,t.cap,.42,.05,.24,0,2.07,.3,.02)),{legL:i,legR:a,armL:s,armR:c,torso:o}}var px=new ag,mx=new w1({color:`#c7782f`,roughness:.9,flatShading:!0}),hx=fx(px,{skin:`#e0b48c`,shirt:mx,pants:`#2f3b52`,hair:`#3a2a1e`,pack:!0,gun:!0,cap:`#3a5a8c`});K.add(px);var gx={};function _x(e,t){let n=new ag;return n.userData=fx(n,{skin:p6([`#e0b48c`,`#b9835a`,`#8a5a3a`,`#f0c9a0`]),shirt:new w1({color:e,roughness:.9,flatShading:!0}),pants:p6([`#3a3a44`,`#4a4236`,`#2f3b52`,`#5a4a3a`]),hair:p6([`#2b1d14`,`#6b4a2a`,`#c9a35a`,`#3a3a3a`,`#8a3a24`]),gun:t!==`melee`,bat:t===`melee`,cap:Math.random()<.4?p6([`#7a3a2e`,`#3a5a3a`,`#2a2a2a`]):null}),gx.make?.(n,e),q.world.add(n),n}function vx(e){let t=new ag;return t.userData=fx(t,{skin:`#c9946a`,shirt:new w1({color:e,roughness:.9,flatShading:!0}),pants:`#4a4636`,hair:`#2e2c2a`,gun:!0,cap:`#a8322a`}),gx.raider?.(t,e),q.world.add(t),t}var yx={"Pickup truck":{model:`pickup`,len:5.6,paint:`#9c3a2c`,perk:`none`,old:!0},"Farm truck":{model:`veh_farm_truck`,len:7,paint:`#4f6e8a`,perk:`none`,old:!0},Minivan:{model:`veh_minivan`,len:5.2,paint:`#7a6a5a`,perk:`none`},"Campus shuttle":{model:`veh_campus_shuttle`,len:7,paint:`#2f5a3e`,perk:`none`},"School bus":{model:`bus`,len:9,paint:`#e0a820`,perk:`crew`,old:!0},"Limo bus":{model:`veh_limo_bus`,len:10,paint:`#26262a`,perk:`crew`},Ambulance:{model:`veh_ambulance`,len:7,paint:`#e8e4da`,perk:`heal`},"Tow truck":{model:`veh_tow_truck`,len:7.2,paint:`#c8b040`,perk:`ability`,old:!0},"Semi truck":{model:`veh_semi_truck`,len:11.5,paint:`#6a2e2a`,perk:`ability`},Snowplow:{model:`veh_snowplow`,len:7.6,paint:`#d87a20`,perk:`ability`},"Logging truck":{model:`veh_logging_truck`,len:10.5,paint:`#3e5a3a`,perk:`ability`,old:!0},Motorhome:{model:`veh_motorhome`,len:9,paint:`#6a8aa0`,perk:`camp`,old:!0},"Police cruiser":{model:`veh_police_cruiser`,len:5.2,paint:`#1f2226`,perk:`caches`},"Park ranger SUV":{model:`veh_ranger_suv`,len:5,paint:`#4a6a4a`,perk:`caches`},"Army truck":{model:`veh_army_truck`,len:7.6,paint:`#565c3c`,perk:`weapon`,tough:!0},Humvee:{model:`veh_humvee`,len:5,paint:`#8a7c58`,perk:`weapon`,tough:!0},"Armored truck":{model:`veh_armored_truck`,len:6.6,paint:`#5a6268`,perk:`weapon`,tough:!0},"Fire engine":{model:`veh_fire_engine`,len:8.6,paint:`#b02a22`,perk:`fireproof`}},bx=e=>yx[e||``]||yx[`Pickup truck`],xx={none:{n:``,d:``},crew:{n:`Room for one more`,d:`+1 crew slot on the next map.`},heal:{n:`Patched up in the back`,d:`You and the crew are fully healed.`},ability:{n:`Tools in the cab`,d:`+1 ability level.`},camp:{n:`Beds in the back`,d:`Camp is always on offer at this stop.`},caches:{n:`Radio on the dash`,d:`Every supply cache on the next map is marked.`},weapon:{n:`Gun rack`,d:`One free weapon level.`},fireproof:{n:`Turnout gear`,d:`Burning ground doesn't hurt you on the next map.`}},Sx={crash:{weight:3,text:`You swerved round a horde and rolled the {v} into the ditch.`},breakdown:{weight:2,text:`Steam from the hood, then the {v}'s engine seized.`},fuel:{weight:1.5,text:`The {v} sputtered on the last hill and coasted to a stop. Bone dry.`},blowout:{weight:1.5,text:`A tyre burst on debris and the {v}'s axle dragged it to a stop.`},roadgone:{weight:2,text:`The road just ends: it's fallen away. No turning back with the horde behind.`},swarmed:{weight:1.5,text:`The dead poured out and buried the {v}. You climbed out the back.`},fire:{weight:2,text:`Flames from under the {v}'s hood. You bailed out before it went up.`}},Cx={blowout:[`Industrial`,`City`],roadgone:[`Canyon highway`,`Mountain forest`],fire:[`Industrial`,`Canyon highway`],swarmed:[`City`]},wx=[`N2`,`W8`],Tx=[`roadgone`,`swarmed`,`fire`],Ex={x:5,z:12,rot:.25,ditchX:11,burnt:`#2c2826`,swarm:{n:8,r:6},smokeRate:7,fireRate:12,steamRate:6,pitColor:`#1c1a18`,fumeRadius:3},e5={pistol:{n:`Pistol`,range:17,dmg:10,dmgPerLv:4,cd:.62,cdPerLv:.06,life:.7,speed:26,pierceAt:5,spread:.12,noise:.5},shotgun:{n:`Shotgun`,range:9.5,pellets:5,dmg:7,dmgPerLv:2.5,cd:1.5,cdPerLv:.12,life:.32,speed:24,pierce:1,arc:.9,noise:1.5},bat:{n:`Baseball bat`,radius:2.6,radiusPerLv:.35,dmg:16,dmgPerLv:7,cd:1.35,cdPerLv:.1,retry:.1,knockTime:.18,knockSpeed:14,noise:.1},molotov:{n:`Molotov`,reach:12,pickFrom:6,radius:2.4,radiusPerLv:.35,life:3,lifePerLv:.5,dps:14,dpsPerLv:6,cd:4.6,cdPerLv:.4,noise:.6}},t5={pistol:e=>`Auto-fires at the nearest zombie. ${e>1?`More damage and rate.`:``}`,shotgun:()=>`Short-range spread blast.`,bat:()=>`Swings all around you, with knockback.`,molotov:()=>`Lobs fire that burns the ground.`},n5={max:400,hitPad:.25},r5={barricade:{n:`Shove`,d:`Knock back everything within 4.5 m, hurt it and stun it for a second.`,cd:9,radius:4.5,dmg:30,stun:1,push:9},flare:{n:`Road flare`,d:`Throw a flare into the thickest crowd near you. It pulls the dead in and burns them for 10 s.`,cd:12,range:10,life:10},spikes:{n:`Spike trap`,d:`Drop a bed of spikes where you stand. Whatever chases you through it is slowed and cut, for 12 s.`,cd:10,life:12},aid:{n:`Patch up`,d:`Heal you and your crew 20% at once, then 3% a second for 5 s.`,cd:18,heal:.2,regen:.03,regenT:5},fence:{n:`Shock pulse`,d:`A ring of electricity hits everything within 5 m and stuns it for 1.5 s.`,cd:11,radius:5,dmg:45,stun:1.5},trap:{n:`Bear traps`,d:`Throw three bear traps around you. Each snaps shut on one of the dead and holds it.`,cd:12,count:3,spread:2.8}},i5={maxLevel:5,cdPerLevel:.9,powerPerLevel:.25,radiusPerLevel:.08,perThreat:.32,weight:1.1,crewCdMul:1.6,crewTrigger:3,crewTriggerRange:5,flareCluster:3,ringLife:.5},a5=e=>!!m.G&&m.G.perk===e;function o5(e){let t=m.G,n=m.P,r=t.perk||`none`;if(r===`none`)return``;if(!t.perkUsed){if(t.perkUsed=!0,r===`heal`){n.hp=n.maxhp;for(let e of g)e.dead||(e.hp=e.max)}if(r===`ability`&&(t.al=Math.min(i5.maxLevel,(t.al||1)+1)),r===`weapon`){let e=Object.keys(t.wl).filter(e=>t.wl[e]>0&&t.wl[e]<pe.maxWeapon).sort((e,n)=>t.wl[e]-t.wl[n]);e.length&&(t.wl[e[0]]++,t.perkWeapon=`${e5[e[0]].n} level ${t.wl[e[0]]}`)}}let i=xx[r];return`${e}: ${i.n}. ${r===`weapon`&&t.perkWeapon?`${t.perkWeapon}.`:i.d}`}var s5={patch:{n:`Patch up`,d:`You and your crew heal 40% now.`,cost:5,kind:`now`,v:.4},hone:{n:`Hone your ability`,d:`+1 ability level, for good.`,cost:[10,20,30],kind:`now`},tune:{n:`Tune the truck`,d:`Next map: the finale is 50% shorter.`,cost:8,kind:`map`,v:.5},shells:{n:`Box of shells`,d:`Next map: +20% damage.`,cost:8,kind:`map`,v:.2},thermos:{n:`Thermos`,d:`Next map: regain 0.8 health a second.`,cost:6,kind:`map`,v:.8},boots:{n:`Work boots`,d:`Next map: +15% move speed.`,cost:6,kind:`map`,v:.15},scanner:{n:`Tip-off`,d:`Next map: every truck part is marked from the start.`,cost:8,kind:`map`,unlock:60},jerry:{n:`Jerry can`,d:`Next map: the vehicle needs one part fewer.`,cost:10,kind:`map`,unlock:80,v:1},flare:{n:`Flare gun`,d:`Next map: the first horde comes a minute later.`,cost:6,kind:`map`,unlock:50,v:60},spare:{n:`Spare tyre`,d:`Rest of the journey: get back up once.`,cost:25,kind:`gold`},radio:{n:`Two-way radio`,d:`Rest of the journey: +1 crew slot.`,cost:20,kind:`gold`,v:1},dice:{n:`Lucky dice`,d:`Rest of the journey: a 4th choice at every level-up.`,cost:22,kind:`gold`,unlock:120,v:1},cab:{n:`Armoured cab`,d:`Rest of the journey: take 10% less damage.`,cost:24,kind:`gold`,unlock:150,v:.1}},c5={hand:5,goldWeight:.35,goldWeightPerLevel:.25,startScrap:10,slotsBase:1},l5={slot:{n:`Bigger truck bed`,d:`+1 card slot at every stop`,max:2,cost:60},reroll:{n:`Second look`,d:`Reroll the cards once at every stop`,max:1,cost:70},gold:{n:`Collector`,d:`Gold cards turn up more often`,max:3,cost:40}},u5=[`tough`,`train`,`cardio`,`skin`,`pack`,`scav`,`lead`,`revive`],d5={tough:{n:`Toughness`,d:`+10 max health`,max:5,cost:30,per:10},train:{n:`Training`,d:`+6% damage`,max:5,cost:40,per:.06},cardio:{n:`Cardio`,d:`+4% move speed`,max:3,cost:35,per:.04},skin:{n:`Thick skin`,d:`Take 5% less damage`,max:5,cost:45,per:.05},pack:{n:`Pack rat`,d:`+15% pickup radius`,max:3,cost:25,per:.15},scav:{n:`Scavenger`,d:`Start with +3 scrap`,max:3,cost:20,per:3},lead:{n:`Leadership`,d:`Companions +10% health and damage`,max:3,cost:50,per:.1},revive:{n:`Second chance`,d:`Get back up once per run`,max:1,cost:220,per:1}},f5=e=>{let t=m.G;return t?s5[e].kind===`gold`?!!(t.gold&&t.gold[e]):!!(t.mapCards&&t.mapCards.includes(e)):!1},p5=e=>f5(e)&&s5[e].v||0,m5=()=>(1-d5.skin.per*D(`skin`))*(1-p5(`cab`));function h5(e,t,n,r){let i=new v_(e,r?new sc({color:t}):w6(t),n);return i.count=0,i.frustumCulled=!1,K.add(i),i}var g5=new m1(.5,10);g5.rotateX(-Math.PI/2);var _5=new v_(g5,new sc({color:`#5c1712`,transparent:!0,opacity:.72,depthWrite:!1}),260);_5.count=0,_5.frustumCulled=!1,K.add(_5);var v5=0,y5=()=>{v5=0,_5.count=0};function b5(e,t,n){let r=new fs;r.position.set(e,.05+v5%7*.001,t),r.rotation.y=Math.random()*6,r.scale.set(n*(1+Math.random()*.6),1,n),r.updateMatrix(),_5.setMatrixAt(v5%260,r.matrix),v5++,_5.count=Math.min(v5,260),_5.instanceMatrix.needsUpdate=!0}var x5=h5(new b1(.28),`#5fd3ff`,700,!0),S5=h5(new cl(.7,.45,.5),`#e8443a`,40,!0),C5=h5(new cl(.3,.3,.3),`#a9b0b8`,400),w5=h5(new cl(.22,.22,.22),`#ffe9a0`,400,!0),T5=new m1(1,18);T5.rotateX(-Math.PI/2);var E5=new sc({color:`#ff7a2a`,transparent:!0,opacity:.55,depthWrite:!1}),e7=new x1(.85,1,32);e7.rotateX(-Math.PI/2);var t7=new x1(.62,.8,24);t7.rotateX(-Math.PI/2);var n7=new fs,r7=700,i7=new v_(new cl(.16,.16,.16),new sc({color:`#ffffff`}),r7);i7.setColorAt(0,new U),i7.count=0,i7.frustumCulled=!1,K.add(i7);var a7=[],o7={},s7=e=>o7[e]||(o7[e]=new U(e));function c7(e,t,n,r,i,a=4,o=3,s=.5,c=1){let l=s7(i);for(let i=0;i<r&&a7.length<r7;i++){let r=Math.random()*6.283,i=a*(.4+Math.random()*.6);a7.push({x:e,y:t,z:n,vx:Math.cos(r)*i,vy:o*(.4+Math.random()),vz:Math.sin(r)*i,life:s*(.6+Math.random()*.7),c:l,s:c*(.6+Math.random()*.7)})}}function l7(e){for(let t=a7.length-1;t>=0;t--){let n=a7[t];n.life-=e,n.life<=0?a7.splice(t,1):(n.vy-=14*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<.06&&(n.y=.06,n.vy=0,n.vx*=.8,n.vz*=.8))}a7.forEach((e,t)=>{let n=e.s*Math.min(1,e.life*4);n7.position.set(e.x,e.y,e.z),n7.rotation.set(e.x,e.z,0),n7.scale.set(n,n,n),n7.updateMatrix(),i7.setMatrixAt(t,n7.matrix),i7.setColorAt(t,e.c)}),i7.count=a7.length,i7.instanceMatrix.needsUpdate=!0,i7.instanceColor&&(i7.instanceColor.needsUpdate=!0)}function u7(e,t,n,r,i,a=.16){let o=new W(e7,new sc({color:r,transparent:!0,opacity:.8,depthWrite:!1}));o.position.set(e,.1,t),K.add(o),S.push({m:o,R:n,t:0,life:a,fx:i?e:null,fz:i?t:null})}var d7=(()=>{let e=[];for(let t=0;t<l2.lampPool;t++){let t=new pv(`#ffc878`,0,l2.lampRange,1.6);t.position.set(0,-50,0),K.add(t),e.push(t)}let t=[];for(let e=0;e<l2.firePool;e++){let e=new pv(`#ff8a3a`,0,l2.fireRange,1.6);e.position.set(0,-50,0),K.add(e),t.push(e)}let n=l2.torch,r=new cv(n.color,0,n.range,n.angle,n.penumbra,0);return K.add(r),K.add(r.target),{LP:e,FL:t,torch:r}})(),f7=0;function p7(e,t,n){let r=m.P,{LP:i,FL:a}=d7,o=q.DECO;if((f7-=t)<=0){f7=l2.lampEvery;let e=q.instGroups.lamp&&o.lamp?o.lamp.map(e=>[e,(e[0]-r.x)**2+(e[2]-r.z)**2]).sort((e,t)=>e[1]-t[1]).slice(0,l2.lampPool):[];i.forEach((t,n)=>{let r=e[n];r&&r[1]<l2.lampReach2?t.position.set(r[0][0],l2.lampY,r[0][2]):t.position.set(0,-50,0)})}for(let t of i)t.intensity=(n?l2.lampHigh:l2.lampLow)*e;let s=x.filter(e=>!e.goo).slice(0,l2.firePool);a.forEach((e,t)=>{let n=s[t];n?(e.position.set(n.x,1.2,n.z),e.intensity=l2.fireBase+Math.random()*l2.fireFlicker):e.intensity=0})}function m7(e){let t=d7.torch,n=m.P,r=l2.torch;t.intensity=r.intensity*e,t.position.set(n.x,r.y,n.z),t.target.position.set(n.x+Math.sin(n.face)*r.ahead,0,n.z+Math.cos(n.face)*r.ahead)}var h7={master:.5,gap:{shot:45,gem:35,hit:40,hurt:200,scrap:40,bat:80}},g7=null,_7=null,v7=null,y7={muted:!1},b7={};function x7(){if(g7)g7.state===`suspended`&&g7.resume();else try{g7=new(window.AudioContext||window.webkitAudioContext),_7=g7.createGain(),_7.gain.value=h7.master,_7.connect(g7.destination),v7=g7.createBuffer(1,g7.sampleRate,g7.sampleRate);let e=v7.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{g7=null}}function S7(e,t,n,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(n,t+.006),e.gain.exponentialRampToValueAtTime(1e-4,t+.006+r)}function C7(e,t,n,r,i,a,o=0){let s=g7.currentTime+o,c=g7.createBufferSource();c.buffer=v7;let l=g7.createBiquadFilter();l.type=e,l.frequency.setValueAtTime(t,s),a&&l.frequency.exponentialRampToValueAtTime(a,s+i),l.Q.value=n;let u=g7.createGain();S7(u,s,r,i),c.connect(l).connect(u).connect(_7),c.start(s,Math.random()*.5),c.stop(s+i+.05)}function w7(e,t,n,r,i,a=0,o){let s=g7.currentTime+a,c=g7.createOscillator();c.type=e,c.frequency.setValueAtTime(t,s),n&&c.frequency.exponentialRampToValueAtTime(n,s+i);let l=g7.createGain();S7(l,s,r,i);let u=c;if(o){let e=g7.createBiquadFilter();e.type=`lowpass`,e.frequency.value=o,c.connect(e),u=e}u.connect(l).connect(_7),c.start(s),c.stop(s+i+.1)}function $(e){if(!g7||y7.muted)return;let t=performance.now();if(!(h7.gap[e]&&t-(b7[e]||0)<h7.gap[e]))switch(b7[e]=t,e){case`shot`:C7(`bandpass`,1500,.8,.2,.07),w7(`square`,170,60,.04,.05);break;case`fshot`:C7(`bandpass`,1200,.8,.1,.07);break;case`shotgun`:C7(`lowpass`,1100,.7,.45,.22),w7(`sine`,90,40,.28,.15);break;case`bat`:C7(`bandpass`,400,1.2,.16,.16,1400);break;case`hit`:w7(`sine`,140,55,.1,.08);break;case`gem`:w7(`sine`,900+Math.random()*300,0,.035,.06);break;case`scrap`:w7(`square`,520,0,.035,.05);break;case`med`:w7(`triangle`,660,0,.12,.12),w7(`triangle`,990,0,.12,.18,.1);break;case`level`:[523,659,784,1046].forEach((e,t)=>w7(`triangle`,e,0,.12,.2,t*.07));break;case`loot`:w7(`triangle`,440,0,.1,.12),w7(`triangle`,660,0,.1,.2,.08);break;case`part`:[392,523,659,784].forEach((e,t)=>w7(`square`,e,0,.06,.25,t*.09));break;case`hurt`:w7(`sawtooth`,220,90,.07,.12,0,900);break;case`groan`:w7(`sawtooth`,75+Math.random()*40,52,.06,.9,0,380);break;case`scream`:w7(`sawtooth`,500,1500,.11,.8,0,2500),w7(`sawtooth`,530,1350,.08,.9,.05,2500);break;case`boom`:C7(`lowpass`,500,.7,.6,.6),w7(`sine`,70,30,.45,.5);break;case`build`:for(let e of[0,.12,.24])w7(`square`,140,90,.08,.06,e);break;case`break`:C7(`bandpass`,800,1,.3,.25);break;case`engine`:for(let e=0;e<9;e++)w7(`sawtooth`,40+e*4,0,.12,.16,e*.17,300);w7(`sawtooth`,70,115,.18,1.3,1.55,500);break;case`join`:w7(`triangle`,587,0,.1,.15),w7(`triangle`,784,0,.1,.25,.12);break;case`down`:w7(`sawtooth`,300,120,.09,.5,0,1200);break;case`beat`:w7(`sine`,62,40,.35,.12),w7(`sine`,56,38,.28,.12,.18)}}var T7={barricade:{n:`Barricade`,cost:4,d:`a wooden wall that blocks the dead`,wall:!0,hpMul:1},flare:{n:`Road flare`,cost:2,d:`a flare that pulls the dead toward it and burns them`,hp:120,life:14},spikes:{n:`Spike trap`,cost:3,d:`a bed of spikes that slows and cuts anything that crosses it`,hp:260},aid:{n:`Aid station`,cost:5,d:`a first aid post that heals you and your crew nearby`,hp:120,life:24},fence:{n:`Shock fence`,cost:5,d:`a live wire fence that blocks and shocks the dead`,wall:!0,hpMul:.75},trap:{n:`Bear trap`,cost:3,d:`a steel trap that snaps shut on one of the dead, holds it and hurts it badly, then re-arms twice`,hp:999}},E7={maxPlaced:8,offset:2.2,wallLong:3.6,wallThin:.8},e9={spikes:{half:1.35,dps:16,slowTime:.15,wear:5},flare:{radius:1.8,dps:10,noise:.6},aid:{radius:3.2,heal:5},trap:{radius:.9,ammo:3,snap:70,snapPerThreat:25,rearm:5,holdDps:12,holdTime:.2},shock:{dps:14}},t9={noise:`<svg class="ic" viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>`,mute:`<svg class="ic" viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>`,radio:`<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/></svg>`},n9=e=>({barricade:`<path d="M3 9h4M2 12h5M3 15h4"/><path d="M9 8.5c0-1 .8-1.5 1.6-1.5H17a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-6.4c-.8 0-1.6-.6-1.6-1.5z"/><path d="M13 7v10M16.5 7v10"/>`,fence:`<circle cx="12" cy="12" r="9"/><path d="M13.5 5.5 9 12.5h4l-2.5 6"/>`})[e]||r9[e],r9={barricade:`<path d="M3 8h18M3 15h18"/><path d="M6 5v15M18 5v15"/><path d="M4 8l5 7M15 8l5 7"/>`,flare:`<path d="M10 21l4-12"/><path d="M14 9c-2-2-1-5 1-6 0 2 3 3 2 6-1 1-2 1-3 0z"/>`,spikes:`<path d="M3 20h18"/><path d="M5 20l2-9 2 9M10 20l2-11 2 11M15 20l2-9 2 9"/>`,aid:`<rect x="4" y="6" width="16" height="13" rx="2"/><path d="M12 9v7M8.5 12.5h7"/><path d="M9 6V4h6v2"/>`,fence:`<path d="M5 4v17M19 4v17"/><path d="M5 9h14M5 15h14"/><path d="M12 6l-2 4h4l-2 4"/>`,trap:`<path d="M3 17h18"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M7 17l1-3 1 3 1-3 1 3 1-3 1 3 1-3 1 3 1-3"/><circle cx="12" cy="17" r="1.5"/>`},i9=[`title`,`select`,`upg`,`how`],a9=[`lvlup`,`pause`,`end`,`road`,`deck`];function o9(e){for(let n of[...i9,...a9])t(n).classList.toggle(`hidden`,n!==e);let n=!m.G||i9.includes(e)||m.state===`pack`;t(`hud`).classList.toggle(`hidden`,n);let r=n||e===`pause`||e===`end`||e===`road`||e===`deck`;for(let e of[`muteb`,`camb`,`pauseb`,`barb`])t(e).classList.toggle(`hidden`,r);i9.includes(e)&&(m.menuScr=e)}function s9(e){let n=document.createElement(`div`);n.textContent=e;let r=t(`toast`);for(r.appendChild(n),setTimeout(()=>n.remove(),2800);r.children.length>3;)r.firstChild.remove()}function c9(){let e=m.G,n=t(`leads`);n.innerHTML=``;let r=e.leads.filter(t=>!e.parts.has(t.part)),i=r[r.length-1];if(!i)return;n.innerHTML=t9.radio;let a=document.createElement(`span`);a.className=`t`;let o=document.createElement(`b`);o.textContent=i.part.charAt(0).toUpperCase()+i.part.slice(1)+`: `,a.append(o,document.createTextNode(i.text.replace(/^Radio: /,``))),n.appendChild(a)}var l9=()=>m.G&&m.G.arch&&m.G.arch.b||`barricade`,u9=()=>T7[l9()];function d9(){let n=l9(),r=T7[n];e?(t(`barb`).innerHTML=`<svg class="ic" viewBox="0 0 24 24">${r9[n]}</svg><em>${r.cost}</em><kbd>B</kbd>`,t(`barb`).setAttribute(`aria-label`,`Build `+r.n.toLowerCase())):(t(`barb`).innerHTML=`<svg class="ic" viewBox="0 0 24 24">${n9(n)}</svg><em>${m.G&&m.G.al||1}</em><kbd>B</kbd>`,t(`barb`).setAttribute(`aria-label`,r5[n].n))}function f9(){y7.muted=!y7.muted,t(`muteb`).innerHTML=(y7.muted?t9.mute:t9.noise)+`<kbd>M</kbd>`}var p9=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,m9={cdmg:{n:`Covering fire`,d:`Companions deal +25% damage.`,max:5},crate:{n:`Drilled crew`,d:`Companions attack 15% faster.`,max:5},chp:{n:`Kevlar for the crew`,d:`Companions get +40 max health and heal fully.`,max:5},cregen:{n:`Field medicine`,d:`Companions regenerate 2 health per second.`,max:5},crev:{n:`Second wind`,d:`Revive twice as fast. Downed companions hold on 10s longer.`,max:3},cslot:{n:`Strength in numbers`,d:`You can bring one more companion.`,max:1}},h9={hp:70,hpPerKevlar:40,firstShot:.5,downTime:20,downPerSecondWind:10,reviveDist:2.4,reviveTime:2.5,reviveHp:.5,regenPerLv:2,followBack:2.2,followBackThird:3.4,followSide:1.8,indoorSide:.9,indoorBack:.9,catchUp:40,speedMul:1.2,approach:3,stopDist:.4,radius:.4,dmgMul:.8,dmgPerCoveringFire:.25,rateMul:.85,retry:.2,melee:{radius:2.4,dmg:13,dmgPerLv:2.2,cd:1.1,knockTime:.15,knockSpeed:12},spread:{range:9,pellets:5,arc:.8,dmg:5,dmgPerLv:1.1,life:.3,speed:24,pierce:1,cd:1.6,noise:.9},gun:{range:14,dmg:8,dmgPerLv:1.5,life:.65,speed:26,cd:.85,noise:.4},spawnSpacing:2.4,spawnZ:8.5},g9={speed:{n:`Running shoes`,d:`+10% move speed.`,per:.1},maxhp:{n:`Body armor`,d:`+20 max health and heal 20.`,per:20},magnet:{n:`Duffel bag`,d:`+40% pickup radius.`,per:.4},dmg:{n:`Hollow points`,d:`+15% damage, all weapons.`,per:.15},cd:{n:`Quick hands`,d:`-8% weapon cooldowns.`,per:.92},medic:{n:`Medic bag`,d:`While you are hurt, first aid kits within 8 m fly to you. The dead drop 30% more of them.`,per:8,drop:.3,max:3,post9:!0},scanner:{n:`Police scanner`,d:`Shows where every truck part is, on this map and every map after it.`,per:1,max:1,post9:!0},canteen:{n:`Canteen`,d:`Regain 0.4 health a second.`,per:.4,post9:!0},manual:{n:`Field manual`,d:`+10% XP from gems.`,per:.1,post9:!0}},_9=()=>1+g9.dmg.per*m.G.pl.dmg+(m.G.arch.dmg||0)+d5.train.per*D(`train`)+p5(`shells`),v9=()=>g9.cd.per**+m.G.pl.cd;function y9(e,t=m.P.x,n=m.P.z){let r=null,i=e*e;for(let e of h){let a=(e.x-t)**2+(e.z-n)**2;a<i&&(i=a,r=e)}return r}function b9(e,t,n,r,i,a=m.P.x,o=m.P.z){y.length<n5.max&&y.push({x:a,z:o,vx:Math.cos(e)*r,vz:Math.sin(e)*r,life:n,dmg:t,pierce:i})}function x9(e,t){e.hp-=t,e.hit=tx.hitFlash,$(`hit`),Math.random()<.45&&c7(e.x,1.1,e.z,2,`#7a1d14`,3,2,.35,.8)}function S9(e){let t=m.G,n=m.P,r=t.wl,i=t.cdT;for(let t in r)r[t]&&(i[t]=(i[t]||0)-e);if(r.pistol&&i.pistol<=0){let e=e5.pistol,a=y9(e.range);if(a){let o=r.pistol,s=1+Math.floor((o-1)/2),c=Math.atan2(a.z-n.z,a.x-n.x);for(let t=0;t<s;t++)b9(c+(t-(s-1)/2)*e.spread,(e.dmg+e.dmgPerLv*(o-1))*_9(),e.life,e.speed,+(o>=e.pierceAt));i.pistol=(e.cd-e.cdPerLv*(o-1))*v9(),t.noise+=e.noise,$(`shot`),c7(n.x+Math.cos(c)*.8,1.15,n.z+Math.sin(c)*.8,2,`#ffd27a`,1.5,.5,.08,1.3)}}if(r.shotgun&&i.shotgun<=0){let e=e5.shotgun,a=y9(e.range);if(a){let o=r.shotgun,s=Math.atan2(a.z-n.z,a.x-n.x),c=e.pellets+o;for(let t=0;t<c;t++)b9(s+(t/(c-1)-.5)*e.arc,(e.dmg+e.dmgPerLv*o)*_9(),e.life,e.speed,e.pierce);i.shotgun=(e.cd-e.cdPerLv*o)*v9(),t.noise+=e.noise,$(`shotgun`),c7(n.x+Math.cos(s)*.8,1.15,n.z+Math.sin(s)*.8,5,`#ffc04a`,3,.8,.1,1.5)}}if(r.bat&&i.bat<=0){let e=e5.bat,a=r.bat,o=e.radius+e.radiusPerLv*a,s=!1;for(let t of h){let r=t.x-n.x,i=t.z-n.z,c=Math.hypot(r,i);c<o+t.r&&(x9(t,(e.dmg+e.dmgPerLv*a)*_9()),t.type!==`brute`&&c>.01&&(t.kb=e.knockTime,t.kx=r/c*e.knockSpeed,t.kz=i/c*e.knockSpeed),s=!0)}s||y9(o+1)?(u7(n.x,n.z,o,`#f4efe4`),i.bat=(e.cd-e.cdPerLv*a)*v9(),t.noise+=e.noise,$(`bat`)):i.bat=e.retry}if(r.molotov&&i.molotov<=0){let e=e5.molotov,a=r.molotov,o=h.filter(t=>(t.x-n.x)**2+(t.z-n.z)**2<e.reach*e.reach);if(o.length){let n=o[Math.floor(Math.random()*Math.min(o.length,e.pickFrom))],r=new W(T5,E5),s=e.radius+e.radiusPerLv*a;r.scale.set(s,1,s),r.position.set(n.x,.06,n.z),K.add(r),x.push({x:n.x,z:n.z,R:s,life:e.life+e.lifePerLv*a,dps:(e.dps+e.dpsPerLv*a)*_9(),m:r}),i.molotov=(e.cd-e.cdPerLv*a)*v9(),t.noise+=e.noise}}}function C9(e,t){let n=m.G,r=m.P,i=rx;$(`boom`),n.shake=Math.max(n.shake,.4),u7(e,t,i.radius,`#b8d870`,!0),c7(e,1,t,26,`#9fbf4a`,7,5,.7,1.3),Math.hypot(r.x-e,r.z-t)<i.radius&&n.inv<=0&&(r.hp-=i.playerDmg*m5(),r.hurtT=.3);for(let n of g)!n.dead&&!n.down&&Math.hypot(n.x-e,n.z-t)<i.radius&&(n.hp-=i.crewDmg);for(let n of h){let r=n.x-e,a=n.z-t,o=Math.hypot(r,a);o<i.radius&&o>.01&&(n.hp-=i.zombieDmg,n.kb=i.knockTime,n.kx=r/o*i.knockSpeed,n.kz=a/o*i.knockSpeed)}let a=new W(T5,new sc({color:`#8fae3a`,transparent:!0,opacity:.6,depthWrite:!1}));a.scale.set(i.gooRadius,1,i.gooRadius),a.position.set(e,.07,t),K.add(a),x.push({x:e,z:t,R:i.gooRadius,life:i.gooLife,dps:0,goo:!0,m:a})}var w9=()=>(h9.hp+h9.hpPerKevlar*m.G.cl.chp)*(1+d5.lead.per*D(`lead`)),T9=()=>A.maxFollowers+m.G.cl.cslot+p5(`radio`)+ +!!a5(`crew`),E9=()=>new W(t7,new sc({color:`#8fe07a`,transparent:!0,opacity:.8,depthWrite:!1}));function eS(e){e.done=!0,e.beam.visible=!1;let t=l[e.arch],n={name:e.name,arch:e.arch,generic:!!e.generic,shirt:e.shirt||null,x:e.x,z:e.z,hp:w9(),max:w9(),down:!1,downT:0,revive:0,dead:!1,g:e.g,face:0,walk:0,cd:h9.firstShot};n.ring=E9(),q.world.add(n.ring),g.push(n),s9(e.generic?`${e.name} joins you.`:`${e.name} the ${t.n} joins you.`),$(`join`),c7(e.x,1,e.z,18,`#6fb8ff`,4,5,.8,1)}function tS(t){let n=p6(Object.keys(l).filter(e=>e!==m.chosen&&!g.some(t=>!t.dead&&t.arch===e))),r=p6(p.filter(e=>!g.some(t=>t.name===e))),i=w9(),a=!e;g.push({name:r,arch:n,generic:a,shirt:a?p6(f.genericShirts):null,x:0,z:h9.spawnZ,hp:i,max:i,down:!1,downT:0,revive:0,dead:!1,g:null,face:0,walk:0,cd:h9.firstShot}),m.G.nextBase=t,s9(a?`${r} climbs in.`:`${r} the ${l[n].n} climbs in.`)}function nS(e){let t=m.G,n=m.P;g.filter(e=>!e.dead).forEach((r,i)=>{if(r.down){r.downT-=e,Math.hypot(n.x-r.x,n.z-r.z)<h9.reviveDist?(r.revive+=e*(1+t.cl.crev),r.revive>=h9.reviveTime&&(r.down=!1,r.hp=r.max*h9.reviveHp,r.revive=0,s9(`${r.name} is back up.`),$(`join`))):r.revive=Math.max(0,r.revive-e),r.downT<=0&&!r.driver&&(r.dead=!0,q.world.remove(r.g),q.world.remove(r.ring),s9(`${r.name} didn't make it.`));return}if(r.hp<=0){r.down=!0,r.downT=h9.downTime+h9.downPerSecondWind*t.cl.crev,r.revive=0,r.hp=0,s9(`${r.name} is down! Stand next to them to revive.`),$(`down`);return}let a=[-1,1,0][i%3],o=i===2?h9.followBackThird:h9.followBack,s=n.face,c=n.x-Math.sin(s)*o+Math.cos(s)*a*h9.followSide,u=n.z-Math.cos(s)*o-Math.sin(s)*a*h9.followSide;n.bin&&(c=n.x+a*h9.indoorSide,u=n.z+h9.indoorBack),r.bin=E4.length?_3(r.x,r.z):null;let d=n.bin||(E4.length?_3(c,u):null);if(r.bin!==d){let e=v3(r.x,r.z,r.bin,c,u,d);c=e[0],u=e[1]}let f=c-r.x,p=u-r.z,m=Math.hypot(f,p);if(Math.hypot(n.x-r.x,n.z-r.z)>h9.catchUp)r.x=n.x,r.z=n.z;else if(m>h9.stopDist){let t=Math.min(m*h9.approach,A.speed*h9.speedMul);r.x+=f/m*t*e,r.z+=p/m*t*e,r.face=Math.atan2(f,p),r.walk+=e*11}else r.walk*=.8;h3(r,h9.radius),t.cl.cregen&&(r.hp=Math.min(r.max,r.hp+h9.regenPerLv*t.cl.cregen*e));let g=l[r.arch],_=n.lvl,v=h9.dmgMul*(1+h9.dmgPerCoveringFire*t.cl.cdmg)*(1+d5.lead.per*D(`lead`)),y=h9.rateMul**+t.cl.crate;if(r.cd-=e,r.cd<=0){if(g.fw===`melee`){let e=h9.melee,t=e.radius,n=!1;for(let i of h){let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o);s<t+i.r&&(x9(i,(e.dmg+e.dmgPerLv*_)*v),i.type!==`brute`&&s>.01&&(i.kb=e.knockTime,i.kx=a/s*e.knockSpeed,i.kz=o/s*e.knockSpeed),n=!0)}n?(u7(r.x,r.z,t,`#d8f0c8`,!0),r.cd=e.cd*y):r.cd=h9.retry}else{let e=y9(g.fw===`spread`?h9.spread.range:h9.gun.range,r.x,r.z);if(e){let n=Math.atan2(e.z-r.z,e.x-r.x);if(r.face=Math.atan2(e.x-r.x,e.z-r.z),g.fw===`spread`){let e=h9.spread;for(let t=0;t<e.pellets;t++)b9(n+(t/(e.pellets-1)-.5)*e.arc,(e.dmg+e.dmgPerLv*_)*v,e.life,e.speed,e.pierce,r.x,r.z);r.cd=e.cd*y,t.noise+=e.noise,$(`shotgun`)}else{let e=h9.gun;b9(n,(e.dmg+e.dmgPerLv*_)*v,e.life,e.speed,0,r.x,r.z),r.cd=e.cd*y,c7(r.x+Math.cos(n)*.8,1.15,r.z+Math.sin(n)*.8,1,`#ffd27a`,1.5,.5,.08,1.2),t.noise+=e.noise,$(`fshot`)}}else r.cd=h9.retry}}})}var rS=[1,1.2,1.4,1.6,1.8,2.1,2.4,2.7,3,3.4],iS=[0,.5,1,1.5,2,2.5,3,3.5,4,4.5],aS=[1,1.1,1.25,1.35,1.5,1.6,1.75,1.9,2,2.2],oS=[0,4,6,8,10],sS={rawlins:{name:`Rawlins, WY`,sub:`Small town to farmland`,theme:`farm`,base:0,tier:1,tod:[0,.6],vehicle:`pickup`,zones:[`Edge of town`,`Small town`,`Main Street`,`Farmland`,`The farm`],goal:`The truck is at the far farm.`},laramie:{name:`Laramie, WY`,sub:`Subdivisions, strip mall, the bus depot`,theme:`suburb`,base:.5,tier:2,tod:[.45,.95],vehicle:`bus`,zones:[`Subdivision gate`,`College Heights`,`Strip mall`,`Campus park`,`Bus depot`],goal:`A school bus is waiting at the depot.`},idaho:{name:`Idaho Falls, ID`,sub:`Potato farms at night`,theme:`farm`,base:1,tier:3,tod:[1.35,1.6],vehicle:`pickup`,zones:[`Highway exit`,`Old town`,`Grain row`,`Potato fields`,`Packing sheds`],goal:`A farm truck sits by the packing sheds.`},boise:{name:`Boise, ID (crossroads)`,sub:`Suburbs under the capitol, at dawn`,theme:`suburb`,base:1.5,tier:4,tod:[.1,.5],vehicle:`bus`,zones:[`Interstate ramp`,`Bench subdivisions`,`Strip mall`,`Capitol park`,`Transit depot`],goal:`A city bus is fuelled up at the depot.`,end:`The bus pulls onto the interstate toward Oregon. Seattle is still 500 miles off.`},denver:{name:`Denver suburbs, CO`,sub:`Cul-de-sacs at dusk`,theme:`suburb`,base:1,tier:3,tod:[.7,1.25],vehicle:`bus`,zones:[`Toll road`,`Aurora estates`,`Outlet mall`,`Reservoir park`,`Bus barn`],goal:`A shuttle bus is parked in the bus barn.`},springs:{name:`Colorado Springs, CO`,sub:`Ranch land below the army base, at night`,theme:`farm`,base:1.5,tier:4,tod:[1.3,1.6],vehicle:`pickup`,zones:[`Base fence`,`Old Colorado City`,`Main drag`,`Ranch land`,`The ranch`],goal:`A ranch truck is in the far barn.`,end:`The truck turns south on I-25. New Mexico, then the border.`}},cS=[`rawlins`,`laramie`],lS={north:[`idaho`,`boise`],south:[`denver`,`springs`]},uS={north:{n:`North, toward Seattle`,d:`Idaho Falls at night, then Boise at dawn. Rosie says the ferries are still running.`},south:{n:`South, toward Mexico`,d:`Denver suburbs at dusk, then Colorado Springs at night. Rosie says the border has opened.`}},dS={pos:{rawlins:[34,62],laramie:[116,62],idaho:[200,26],boise:[286,26],denver:[200,100],springs:[286,100]},segs:[[`rawlins`,`laramie`],[`laramie`,`idaho`],[`idaho`,`boise`],[`laramie`,`denver`],[`denver`,`springs`]]},fS={START:{stop:1,name:`Rawlins, WY`,sub:`Small town to farmland`,kit:`Small town`,layout:`farm`,landmark:`Water tower and grain elevator`,objective:`Parts hunt`,vehicle:`Pickup truck`,zones:[`Edge of town`,`Small town`,`Main Street`,`Farmland`,`The farm`],goal:`The truck is at the far farm.`},N2:{stop:2,name:`Rock Springs, WY`,sub:`Truck stop under a burning refinery`,kit:`Industrial`,layout:`suburb`,landmark:`Burning refinery`,objective:`Siphon`,vehicle:`Tow truck`,zones:[`Interstate exit`,`Company housing`,`Truck stop`,`Refinery park`,`Tow yard`],goal:`A tow truck waits in the yard past the refinery.`},N3:{stop:3,name:`Idaho Falls, ID`,sub:`Potato farms and the river`,kit:`Farmland`,layout:`farm`,landmark:`Potato sheds by the falls`,objective:`Parts hunt`,vehicle:`Farm truck`,zones:[`Highway exit`,`Old town`,`Grain row`,`Potato fields`,`Packing sheds`],goal:`A farm truck sits by the packing sheds.`},N4:{stop:4,name:`Craters of the Moon, ID`,sub:`A black lava highway`,kit:`Desert`,layout:`farm`,landmark:`Black lava field`,objective:`Driver`,vehicle:`Park ranger SUV`,zones:[`Lava flats`,`Arco`,`Visitor strip`,`Cinder fields`,`Ranger station`],goal:`The ranger SUV is parked at the station.`},N5:{stop:5,name:`Boise, ID (crossroads)`,sub:`Suburbs under the capitol`,kit:`Suburb`,layout:`suburb`,landmark:`State capitol dome`,objective:`Parts hunt`,vehicle:`School bus`,zones:[`Interstate ramp`,`Bench subdivisions`,`Strip mall`,`Capitol park`,`Transit depot`],goal:`A school bus is parked at the transit depot.`},N6:{stop:6,name:`Oregon high desert`,sub:`A lonely motel strip in the sage`,kit:`Desert`,layout:`farm`,landmark:`Lonely motel strip`,objective:`Siphon`,vehicle:`Motorhome`,zones:[`Sage flats`,`Burns`,`Motel row`,`Hay fields`,`The ranch`],goal:`A motorhome sits at the ranch past the motels.`},N7:{stop:7,name:`Bend, OR`,sub:`Pine forest in snow`,kit:`Mountain forest`,layout:`farm`,landmark:`Ski lodge in snow`,objective:`Roadblock`,vehicle:`Snowplow`,zones:[`Pine edge`,`Old Mill`,`Wall Street`,`Snowy meadows`,`Lodge yard`],goal:`The snowplow is in the lodge yard.`},N8:{stop:8,name:`Columbia River Gorge`,sub:`Bridges over the river`,kit:`Canyon highway`,layout:`farm`,landmark:`Bridge of the Gods`,objective:`Bridge`,vehicle:`Logging truck`,zones:[`Gorge road`,`Cascade Locks`,`Bridge street`,`Orchards`,`Log landing`],goal:`A logging truck waits at the log landing.`},N9:{stop:9,name:`Portland, OR`,sub:`Steel bridges and food carts`,kit:`City`,layout:`suburb`,landmark:`Steel bridges and food carts`,objective:`Parts hunt`,vehicle:`Ambulance`,zones:[`Freeway ramp`,`Rowhouses`,`Food carts`,`Waterfront park`,`Hospital bay`],goal:`An ambulance is in the hospital bay.`},N10:{stop:10,name:`Port of Seattle, WA`,sub:`Container cranes and the last ferry`,kit:`Border and port`,layout:`suburb`,landmark:`Container cranes and ferry`,objective:`Finale`,vehicle:`Evacuation ferry`,zones:[`Viaduct`,`Waterfront blocks`,`Container yard`,`Pier park`,`Ferry dock`],goal:`The last ferry is at the dock.`,end:`The ferry pulls away from Seattle with Rosie's voice on every speaker.`},W2:{stop:2,name:`Evanston, WY`,sub:`A railyard border town`,kit:`Industrial`,layout:`suburb`,landmark:`Railyard roundhouse`,objective:`Parts hunt`,vehicle:`Pickup truck`,zones:[`State line`,`Rail housing`,`Depot street`,`Roundhouse park`,`Freight yard`],goal:`A truck waits in the freight yard.`},W3:{stop:3,name:`Salt Lake City suburbs, UT`,sub:`Mountains behind the subdivisions`,kit:`Suburb`,layout:`suburb`,landmark:`Mountains behind the subdivisions`,objective:`Driver`,vehicle:`Minivan`,zones:[`Canyon mouth`,`Foothill estates`,`Strip mall`,`Ward park`,`Church lot`],goal:`A minivan is parked in the church lot.`},W4:{stop:4,name:`Southern Utah`,sub:`Red rock canyon highway`,kit:`Canyon highway`,layout:`farm`,landmark:`Red rock tunnel`,objective:`Roadblock`,vehicle:`Tow truck`,zones:[`Tunnel mouth`,`Canyon town`,`Rest stop row`,`Red flats`,`Tow yard`],goal:`A tow truck sits in the yard below the cliffs.`},W5:{stop:5,name:`Las Vegas, NV (crossroads)`,sub:`The casino strip gone dark`,kit:`City`,layout:`suburb`,landmark:`Casino strip`,objective:`Parts hunt`,vehicle:`Limo bus`,zones:[`Off-ramp`,`Old Vegas`,`The Strip`,`Casino park`,`Limo depot`],goal:`A limo bus waits at the depot behind the casinos.`},W6:{stop:6,name:`Mojave, Baker, CA`,sub:`Desert under the giant thermometer`,kit:`Desert`,layout:`farm`,landmark:`Giant thermometer`,objective:`Siphon`,vehicle:`Semi truck`,zones:[`Dry wash`,`Baker`,`Thermometer strip`,`Salt flats`,`Truck lot`],goal:`A semi is parked in the truck lot.`},W7:{stop:7,name:`Barstow, CA`,sub:`Railyard and supply depot`,kit:`Industrial`,layout:`suburb`,landmark:`Railyard and supply depot`,objective:`Parts hunt`,vehicle:`Army truck`,zones:[`Route 66`,`Rail housing`,`Outlet strip`,`Depot park`,`Supply depot`],goal:`An army truck waits at the supply depot.`},W8:{stop:8,name:`Cajon Pass, CA`,sub:`Wildfire on the ridge`,kit:`Canyon highway`,layout:`farm`,landmark:`Wildfire on the ridge`,objective:`Bridge`,vehicle:`Fire engine`,zones:[`Summit`,`Pass town`,`Truck stop row`,`Burned slopes`,`Fire station`],goal:`A fire engine is at the station below the fire.`},W9:{stop:9,name:`Inland Empire, CA`,sub:`Warehouse sprawl`,kit:`Industrial`,layout:`suburb`,landmark:`Warehouse sprawl`,objective:`Driver`,vehicle:`Armored truck`,zones:[`Freeway ramp`,`Tract homes`,`Distribution strip`,`Retention basin`,`Armored car depot`],goal:`An armored truck sits at the depot.`},W10:{stop:10,name:`Port of Long Beach, CA`,sub:`Container gantries and the ship`,kit:`Border and port`,layout:`suburb`,landmark:`Container gantries and ship`,objective:`Finale`,vehicle:`Navy ship`,zones:[`Harbor freeway`,`Dock housing`,`Container stacks`,`Harbor park`,`Navy berth`],goal:`The navy ship is at the berth.`,end:`The navy ship slips out past the breakwater, and Long Beach burns behind you.`},S2:{stop:2,name:`Laramie, WY`,sub:`Subdivisions, strip mall, the bus depot`,kit:`Small town`,layout:`suburb`,landmark:`College stadium`,objective:`Parts hunt`,vehicle:`Campus shuttle`,zones:[`Subdivision gate`,`College Heights`,`Strip mall`,`Campus park`,`Bus depot`],goal:`A campus shuttle is parked at the bus depot.`},S3:{stop:3,name:`Denver suburbs, CO`,sub:`Cul-de-sacs below the mountains`,kit:`Suburb`,layout:`suburb`,landmark:`Mountains on the horizon`,objective:`Siphon`,vehicle:`Minivan`,zones:[`Toll road`,`Aurora estates`,`Outlet mall`,`Reservoir park`,`Bus barn`],goal:`A minivan is parked at the bus barn.`},S4:{stop:4,name:`Colorado Springs, CO`,sub:`Ranch land below the army base`,kit:`Military`,layout:`farm`,landmark:`Army base gate`,objective:`Driver`,vehicle:`Humvee`,zones:[`Base fence`,`Old Colorado City`,`Main drag`,`Ranch land`,`The ranch`],goal:`A Humvee sits at the ranch past the base.`},S5:{stop:5,name:`Albuquerque, NM (crossroads)`,sub:`Old Town and the balloon field`,kit:`Desert`,layout:`farm`,landmark:`Old Town and balloon field`,objective:`Parts hunt`,vehicle:`Pickup truck`,zones:[`Interstate ramp`,`Old Town`,`Central Avenue`,`Balloon field`,`Ranch`],goal:`A pickup is at the ranch past the balloon field.`},S6:{stop:6,name:`Rio Grande dam town, NM`,sub:`A town under the dam`,kit:`Small town`,layout:`farm`,landmark:`The dam`,objective:`Bridge`,vehicle:`Tow truck`,zones:[`River road`,`Dam town`,`Main Street`,`Chile fields`,`Tow yard`],goal:`A tow truck sits in the yard below the dam.`},S7:{stop:7,name:`White Sands, NM`,sub:`White dunes and the missile range`,kit:`Military`,layout:`farm`,landmark:`White dunes and missile range`,objective:`Roadblock`,vehicle:`Army truck`,zones:[`Range gate`,`Base housing`,`Range road`,`Dune field`,`Motor pool`],goal:`An army truck waits in the motor pool.`},S8:{stop:8,name:`Las Cruces, NM`,sub:`Pecan orchards`,kit:`Farmland`,layout:`farm`,landmark:`Pecan orchards`,objective:`Parts hunt`,vehicle:`Farm truck`,zones:[`Valley road`,`Mesilla`,`Plaza`,`Pecan orchards`,`Orchard sheds`],goal:`A farm truck is at the orchard sheds.`},S9:{stop:9,name:`El Paso, TX`,sub:`The mountain star over the city`,kit:`City`,layout:`suburb`,landmark:`Mountain star over the city`,objective:`Siphon`,vehicle:`Police cruiser`,zones:[`Loop 375`,`Barrio blocks`,`Downtown strip`,`Star park`,`Police lot`],goal:`A police cruiser is in the lot downtown.`},S10:{stop:10,name:`Border bridge to Juárez`,sub:`The Bridge of the Americas`,kit:`Border and port`,layout:`suburb`,landmark:`Bridge of the Americas`,objective:`Finale`,vehicle:`On foot across the bridge`,zones:[`Border highway`,`Chamizal blocks`,`Toll plaza`,`Chamizal park`,`The bridge`],goal:`The bridge is at the far end. Walk out.`,end:`You cross the Bridge of the Americas on foot, and nobody follows.`},"C-RENO":{stop:6,name:`Reno, NV (connector)`,sub:`Casino town in the hills`,kit:`City`,layout:`suburb`,landmark:`Casino arch`,objective:`Parts hunt`,vehicle:`Motorhome`,zones:[`Interstate ramp`,`Hillside homes`,`Virginia Street`,`Riverside park`,`RV lot`],goal:`A motorhome sits in the RV lot under the arch.`},"C-FLAG":{stop:6,name:`Flagstaff, AZ (connector)`,sub:`Route 66 in the pines`,kit:`Mountain forest`,layout:`farm`,landmark:`Route 66 motels in the pines`,objective:`Roadblock`,vehicle:`Semi truck`,zones:[`Pine edge`,`Old town`,`Route 66`,`Meadows`,`Truck stop`],goal:`A semi is parked at the truck stop.`}},pS={north:{n:`North, toward Seattle`,to:`Seattle`,d:`Rock Springs, the Idaho farms and Boise. Rosie says the ferries are still running.`,stops:[`START`,`N2`,`N3`,`N4`,`N5`,`N6`,`N7`,`N8`,`N9`,`N10`]},west:{n:`West, toward Los Angeles`,to:`Los Angeles`,d:`Evanston, Salt Lake and the canyons to Las Vegas. Rosie says the navy is loading ships.`,stops:[`START`,`W2`,`W3`,`W4`,`W5`,`W6`,`W7`,`W8`,`W9`,`W10`]},south:{n:`South, toward Mexico`,to:`Mexico`,d:`Laramie, Denver and the army base, then Albuquerque. Rosie says the border has opened.`,stops:[`START`,`S2`,`S3`,`S4`,`S5`,`S6`,`S7`,`S8`,`S9`,`S10`]}},mS=[`north`,`west`,`south`],hS=[{from:`north`,via:`C-RENO`,to:`west`,d:`Down through Reno and the casinos in the hills, onto the road to Los Angeles at Barstow.`},{from:`south`,via:`C-FLAG`,to:`west`,d:`West on Route 66 through Flagstaff, onto the road to Los Angeles at Barstow.`},{from:`west`,via:`C-RENO`,to:`north`,d:`North through Reno, onto the road to Seattle at Bend.`},{from:`west`,via:`C-FLAG`,to:`south`,d:`East through Flagstaff and the pines, onto the road to Mexico at White Sands.`}];function gS(e,t){let n=pS[e].stops.slice();if(t){n[5]=t.via;for(let e=6;e<n.length;e++)n[e]=pS[t.to].stops[e]}return n}var _S={dawn:{n:`Dawn`,k:[.75,.2]},morning:{n:`Morning`,k:[.2,0]},day:{n:`Day`,k:[0,.3]},overcast:{n:`Overcast afternoon`,k:[.3,.6]},golden:{n:`Golden hour`,k:[.5,.9]},dusk:{n:`Dusk`,k:[.8,1.25]},night:{n:`Night`,k:[1.35,1.6]}},vS=[`dawn`,`morning`,`day`,`overcast`,`golden`,`dusk`,`night`],yS=[`morning`,`day`,`golden`,`dusk`,`night`,`dawn`,`day`,`overcast`,`dusk`,`night`],bS={earlier:.25,later:.25},xS={w:340,h:286,pos:{START:[278,111],N2:[249,112],N3:[210,86],N4:[182,88],N5:[144,83],N6:[104,86],N7:[68,80],N8:[72,52],N9:[44,58],N10:[50,22],W2:[224,120],W3:[206,132],W4:[190,176],W5:[160,196],W6:[148,214],W7:[126,216],W8:[116,232],W9:[96,240],W10:[74,250],S2:[304,122],S3:[310,142],S4:[318,164],S5:[286,208],S6:[274,230],S7:[304,240],S8:[282,252],S9:[304,262],S10:[296,278],"C-RENO":[90,146],"C-FLAG":[214,208]},ends:{north:`Seattle`,west:`Los Angeles`,south:`Mexico`}},SS=e?[...cS,...lS.north].map(e=>sS[e]):[],CS=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};function wS(e,t){let n=yS[t-1];if(t===1||t===yS.length)return n;let r=CS(e,t),i=vS.indexOf(n),a=r<bS.earlier?i-1:r>1-bS.later?i+1:i;return vS[Math.max(0,Math.min(vS.length-1,a))]}function TS(e,t){let n=fS[e],r=wS(t,n.stop);return{id:e,name:n.name,sub:n.sub,theme:n.layout,base:iS[n.stop-1],tier:n.stop,tod:_S[r].k,slot:r,vehicle:n.layout===`suburb`?`bus`:`pickup`,vehicleName:n.vehicle,objective:n.objective,zones:n.zones,goal:n.goal,end:n.end}}function ES(e){SS.length=0;for(let t of e)SS.push(TS(t,m.curSeed));m.G&&(m.G.path=e.slice())}function eC(t){e?(lS[t].forEach((e,t)=>{SS[cS.length+t]=sS[e]}),m.G&&(m.G.route=t)):(ES(gS(t)),m.G&&(m.G.route=t,m.G.sw=null))}var tC=()=>m.stressTier||SS[m.LV].tier||1,nC=e=>SS[m.LV].zones[e],rC=()=>Math.max(0,Math.min(1,1-m.G.finT/(m.G.finLen||A.finaleSec))),iC=()=>{let e=SS[m.LV].tod||[0,1],t=e[0]+(e[1]-e[0])*Math.min(1,m.G.lt/he.mapSeconds);return m.G.finale&&e[1]<=1?Math.max(t,se.nightMinTod):t},aC=()=>m.G&&iC()>M.nightThreshold;e||ES(gS(`north`));function oC(){let e=m.G,t=e.maxProg,n=b3(t),r=j[n],i=ne[n],a=n+Math.min(.999,(t-r)/(i-r)),o=e.lt/60/A.timeFloorMin,s=Math.max(a,o)+SS[m.LV].base+(e.extraBase||0)+(m.stressTier?(m.stressTier-1)*ae.stressPerTier:0);e.finale&&(s+=ae.finaleBase+ae.finaleRamp*rC());let c=Math.min(4,Math.floor(s)),l=Math.min(1,s-c);return{th:s,dens:ie[c]+(ie[c+1]-ie[c])*l}}function sC(e,t,n){let r=lx[e],i=m.P;if(!(h.length>=A.maxZ*Math.min(M.capMaxMul,aS[tC()-1]*M.spawnOneCapMul)+M.spawnOneCapPad))for(let a=0;a<M.tries;a++){let a=n===void 0?Math.random()*Math.PI*2:n+(Math.random()-.5)*M.hordeArc,o=i.x+Math.cos(a)*t,s=i.z+Math.sin(a)*t;if(g3(o,s))continue;let c=r.hp*(1+ae.hpPerThreat*m.G.threat)*rS[tC()-1];h.push({type:e,x:o,z:s,hp:c,max:c,tint:e===`spitter`?ix.tint:ux[Math.floor(Math.random()*ux.length)],sp:Y(r.sp[0],r.sp[1]),r:r.r,hit:0,bob:Math.random()*6,sx:0,sz:0,side:0,sideT:0,lx:o,lz:s,chk:0,kb:0,kx:0,kz:0});return}}function cC(){let t=m.G.threat,n=Math.random,r=ex;return t>=r.brute.minThreat&&n()<r.brute.chance+(m.G.finale?r.brute.finaleBonus:0)?`brute`:t>=r.screamer.minThreat&&n()<r.screamer.chance?`screamer`:t>=r.bloater.minThreat&&n()<r.bloater.chance?`bloater`:!e&&m.LV>=r.spitter.minStop&&t>=r.spitter.minThreat&&n()<r.spitter.chance?`spitter`:t>=r.runner.minThreat&&n()<Math.min(r.runner.max,r.runner.base+r.runner.perThreat*t)?`runner`:`shambler`}function lC(){return Math.max(h2.right,h2.top*M.radiusTopMul)+M.radiusPad}function uC(e){for(let t=0;t<e&&h.length<A.maxZ;t++)sC(cC(),lC()+Math.random()*M.burstJitter)}var dC=e=>({Siphon:`siphon`,Roadblock:`roadblock`,Driver:`driver`,Finale:`finale`})[e||``]||`parts`,fC=(e,t)=>{let n=Math.sin(e*9.731+t*41.17)*43758.5453;return n-Math.floor(n)},pC=(e,t)=>-A.exitDist*((e?ne[e-1]:0)+((ne[e]??1)-(e?ne[e-1]:0))*t),mC=e=>new W(new h1(1.2,1.2,16,10,1,!0),new sc({color:e,transparent:!0,opacity:.3,depthWrite:!1,blending:2}));function hC(e,t){let n=m.G,r=n.obj={key:e,done:!1};if(e!==`parts`){let t=T4.filter(e=>e.part);if(t.forEach((t,n)=>{t.part=e===`roadblock`&&n===0?`cable`:null}),e===`roadblock`&&!t.length){let e=T4.find(e=>!e.camp)||T4[0];e&&(e.part=`cable`)}n.leads.length=0}let i=q.truck,a=i.userData.x,o=i.userData.z;if(e===`siphon`){let e=y4.siphon;r.sites=[],e.zones.slice(0,e.cars).forEach((n,i)=>{let a=(fC(t,i*3+1)<.5?-1:1)*e.shoulder,o=pC(n,.3+fC(t,i*3+2)*.4);for(let e=0;e<12&&(g3(a,o-3)||g3(a,o+3)||g3(a,o));e++)o-=3;let s=C8(`pickup`,e.paint[Math.floor(fC(t,i*3+3)*e.paint.length)]);s.position.set(a,0,o),s.rotation.y=(fC(t,i*7+5)-.5)*.3,q.world.add(s),l3(a,o,2.9,s.userData.len);let c=mC(`#ff9a3c`);c.position.set(a,8,o),q.world.add(c),r.sites.push({x:a,z:o,fill:0,done:!1,loud:!1,beam:c,zone:n})}),n.leads.push({part:`gas`,exact:!1,text:`Radio: the tank's dry. There's gas in ${r.sites.length} cars on the highway, from ${nC(r.sites[0].zone)} north.`})}else if(e===`roadblock`){let e=y4.roadblock,s=i.userData.len,c=C8(`bus`,e.paint);c.position.set(a,0,o-s/2-e.wreckAhead),c.rotation.y=Math.PI/2+(fC(t,1)-.5)*.3,q.world.add(c),r.wreck=c,r.wreckRect=l3(a,o-s/2-e.wreckAhead,9.4,3);let l=T4.find(e=>e.part===`cable`);n.leads.push({part:`cable`,poi:l,exact:!1,text:`Radio: a wreck is blocking the road out. There's a tow cable in ${l?nC(l.zone):`town`}.`})}else if(e===`driver`){let e=y4.driver,i=T4.filter(t=>!t.camp&&e.zones.includes(t.zone)),a=i.length?i[Math.floor(fC(t,2)*i.length)]:{x:(fC(t,3)-.5)*30,z:pC(e.zones[0],.5),zone:e.zones[0]},o=_x(e.shirt,`gun`);o.position.set(a.x,0,a.z),q.world.add(o);let s=mC(`#6fb8ff`);s.position.set(a.x,8,a.z),q.world.add(s),r.drv={x:a.x,z:a.z,zone:a.zone,g:o,beam:s,joined:!1,f:null},n.leads.push({part:`driver`,exact:!1,text:`Radio: nobody here can drive the ${m.G.vehicleName||`vehicle`}. The driver is holed up in ${nC(a.zone)}.`})}else e===`finale`&&n.leads.push({part:`evac`,exact:!1,text:`Radio: this is the last stop. Get to the evacuation point and hold it.`});gC(),c9()}function gC(){let e=m.G.obj,n=t(`parts`),r=t(`obj`),i=!!e&&e.key!==`parts`;if(n.classList.toggle(`hidden`,i),r.classList.toggle(`hidden`,!i),document.querySelector(`#tl .need`).classList.toggle(`hidden`,i),!i)return;let a=``;a=e.key===`siphon`?`${e.sites.filter(e=>e.done).length}/${e.sites.length}`:e.key===`roadblock`?e.done?`road clear`:m.G.parts.has(`cable`)?`got it`:`find it`:e.key===`driver`?e.drv.joined?e.drv.f.down?`down!`:`with you`:`find them`:e.done?`board!`:m.G.finale?`hold`:`reach it`,r.textContent=`${b4[e.key]}: ${a}`,r.dataset.k=e.key}function _C(e){let t=m.G,n=m.P,r=t.obj;if(r){if(r.key===`siphon`){let i=y4.siphon;for(let a of r.sites)if(!a.done){if(Math.hypot(n.x-a.x,n.z-a.z)<i.radius){if(a.loud||(a.loud=!0,uC(i.burst),t.noise+=i.noise,$(`engine`),s9(`The pump rattles. Everything nearby heard it.`)),a.fill+=e,t.siphonAt=a,a.fill>=i.sec){a.done=!0,a.beam.visible=!1,$(`part`),c7(a.x,1,a.z,24,`#ffd36b`,5,5,.8,1);let e=r.sites.filter(e=>e.done).length;s9(e<r.sites.length?`Fuel siphoned: ${e} of ${r.sites.length}.`:`The cans are full. Get to the vehicle.`),e>=r.sites.length&&(t.parts.add(`gas`),c9()),gC()}}else t.siphonAt===a&&(t.siphonAt=null)}}else if(r.key===`driver`){let e=r.drv;!e.joined&&Math.hypot(n.x-e.x,n.z-e.z)<le.joinDist&&vC(e),e.joined&&e.f.down!==e.wasDown&&(e.wasDown=e.f.down,gC())}else if(r.key===`roadblock`&&t.finale&&!t.ready){let t=y4.roadblock;r.waveT=(r.waveT??t.waveEvery)-e,r.waveT<=0&&(r.waveT=t.waveEvery,uC(t.wave))}}}function vC(e){e.joined=!0,e.beam.visible=!1;let t=w9()*y4.driver.hpMul,n={name:`The driver`,arch:`drifter`,generic:!0,driver:!0,shirt:y4.driver.shirt,x:e.x,z:e.z,hp:t,max:t,down:!1,downT:0,revive:0,dead:!1,g:e.g,face:0,walk:0,cd:h9.firstShot};n.ring=E9(),q.world.add(n.ring),g.push(n),e.f=n,m.G.parts.add(`driver`),c9(),gC(),s9(`The driver: "You got wheels? I can drive anything. Get me there."`),$(`join`),c7(e.x,1,e.z,18,`#6fb8ff`,4,5,.8,1)}function yC(){let e=m.G,t=e.obj,n=(e.vehicleName||`truck`).toLowerCase();if(!t||t.key===`parts`)return e.parts.size>=e.mapNeed?{ok:!0,msg:`Press E to start the ${n}`}:{ok:!1,msg:`The ${n} needs ${e.mapNeed} of 3 parts (have ${e.parts.size})`};if(t.key===`siphon`){let e=t.sites.filter(e=>e.done).length;return e>=t.sites.length?{ok:!0,msg:`Press E to fill up and start the ${n}`}:{ok:!1,msg:`The tank is dry: siphon fuel from ${t.sites.length-e} more car${t.sites.length-e>1?`s`:``}`}}if(t.key===`roadblock`)return e.parts.has(`cable`)?{ok:!0,msg:`Press E to winch the wreck out of the way`}:{ok:!1,msg:`A wreck blocks the road. Find the tow cable.`};if(t.key===`driver`){let e=t.drv;return e.joined?e.f.down?{ok:!1,msg:`The driver is down. Revive them.`}:Math.hypot(e.f.x-q.truck.userData.x,e.f.z-q.truck.userData.z)<y4.driver.near?{ok:!0,msg:`Press E: the driver starts the ${n}`}:{ok:!1,msg:`Wait for the driver to catch up.`}:{ok:!1,msg:`Nobody here can drive the ${n}. Find the driver.`}}return{ok:!0,msg:`Press E to signal the evacuation and hold the line`}}function bC(e){let t=m.G.obj;return t&&t.key===`roadblock`?{sec:y4.roadblock.sec,msg:`The winch groans. Stay with it.`,label:`Winching`,near:!0}:t&&t.key===`finale`?{sec:y4.finale.sec,msg:`The signal is up. Hold until they reach you.`,label:`Hold the line`,near:!1}:t&&t.key===`siphon`?{sec:e,msg:`The engine coughs on the siphoned gas. Every zombie in the county heard that.`,label:`Hold out`,near:!1}:{sec:e,msg:`The engine turns over. Every zombie in the county heard that.`,label:`Hold out`,near:!1}}function xC(){let e=m.G.obj;if(e){if(e.done=!0,e.key===`roadblock`){e.wreck.position.x+=10,e.wreck.rotation.y+=.4;let t=e.wreckRect;t.x0=t.x1=t.z0=t.z1=1e6}gC()}}function SC(e,t,n){let r=m.G.obj;if(r){if(e.fillStyle=`#ff9a3c`,r.key===`siphon`)for(let i of r.sites)i.done||(e.beginPath(),e.arc(t(i.x),n(i.z),3,0,7),e.fill());r.key===`driver`&&!r.drv.joined&&(e.fillStyle=`#6fb8ff`,e.beginPath(),e.arc(t(r.drv.x),n(r.drv.z),3.2,0,7),e.fill())}}var CC={minStop:1,count:[3,5],partChance:.5,hp:85,hpPerThreat:.35,speed:[2.6,3],r:.45,scrap:2,notice:16,range:15,leash:6,keep:6,aim:.6,cd:[1.5,2.4],playerBias:.75,bullet:{speed:16,dmg:9,dmgPerThreat:.15,zombieDmg:30,life:1.3,hitR:.55,crewDmg:7,clear:2.5},loud:2.5,draw:26,drawMul:.55,near:4,vests:[`#7a4a32`,`#6a5a3a`,`#6a3a34`,`#4a5a4a`,`#7a6a4a`],camp:{minProg:.3,maxProg:.78,edgePad:12,clear:7,ring:8,spacing:20,tries:300,postR:3.4,beam:`#ff6a4a`},stashScrap:[6,10],corpseLife:6},wC=[],TC=[],EC=new cl(.09,.09,.9),ew=new sc({color:`#fff2a0`}),tw=new lu(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),nw=()=>new sc({color:`#ff3a2a`,transparent:!0,opacity:.6,depthWrite:!1});function rw(){for(let e of i3){let t=CC.count[0]+Math.floor(Math.random()*(CC.count[1]-CC.count[0]+1));for(let n=0;n<t&&n<e.posts.length;n++){let t=e.posts[n],r=CC.hp*(1+CC.hpPerThreat*m.G.threat);h.push({type:`raider`,raider:!0,camp:e,px:t.x,pz:t.z,x:t.x,z:t.z,hp:r,max:r,r:CC.r,sp:Y(CC.speed[0],CC.speed[1]),tint:null,hit:0,bob:0,sx:0,sz:0,side:0,sideT:0,lx:t.x,lz:t.z,chk:0,kb:0,kx:0,kz:0,cd:Y(.4,1.2),aimT:0,loudT:0,face:Math.PI,walk:0,bin:null,g:vx(p6(CC.vests))})}}}function iw(e,t){let n=m.P,r=e.camp;e.hit>0&&(e.hit-=t),e.loudT-=t;let i=Math.hypot(n.x-e.x,n.z-e.z)||1;!r.alert&&(i<CC.notice||e.hp<e.max)&&function(e){e.alert||(e.alert=!0,s9(e.poi.part?`Raiders! They have the ${e.poi.part}.`:`Raiders! Watch for their aim lines.`))}(r);let a=0,o=0,s=e.px-e.x,c=e.pz-e.z,l=Math.hypot(s,c)||1;if(e.kb>0?(e.kb-=t,a=e.kx,o=e.kz):e.holdT>0?e.holdT-=t:e.aimT<=0&&(r.alert&&i<CC.keep&&l<CC.leash?(a=(e.x-n.x)/i*e.sp,o=(e.z-n.z)/i*e.sp):l>.6&&(a=s/l*e.sp,o=c/l*e.sp)),e.slowT>0&&(e.slowT-=t,a*=.4,o*=.4),e.x+=a*t,e.z+=o*t,h3(e,e.r),Math.abs(a)+Math.abs(o)>.2&&e.aimT<=0?(e.face=Math.atan2(a,o),e.walk+=t*10):e.walk*=.8,!r.alert||e.holdT>0){e.line&&(e.line.visible=!1);return}if(e.aimT>0){e.aimT-=t,e.line.visible=!0,e.line.material.opacity=.35+.35*Math.abs(Math.sin(e.aimT*18)),e.aimT<=0&&aw(e);return}if(e.cd-=t,e.cd>0)return;let u=null,d=1/0;i<CC.notice&&n.hp>0&&(d=i*CC.playerBias,u=n);for(let t of g)if(!t.dead&&!t.down){let n=Math.hypot(t.x-e.x,t.z-e.z);n<CC.notice&&n<d&&(d=n,u=t)}for(let t of h)if(!t.raider){let n=Math.hypot(t.x-e.x,t.z-e.z);n<CC.range&&n<d&&(d=n,u=t)}if(!u){e.cd=.3;return}let f=u===n?.25:0,p=u.x+(u.vx||0)*f-e.x,_=u.z+(u.vz||0)*f-e.z,v=Math.atan2(p,_);e.aim=v,e.face=v,e.aimT=CC.aim,e.line||(e.line=new W(tw,nw()),K.add(e.line));let y=CC.bullet.speed*CC.bullet.life;e.line.position.set(e.x,.08,e.z),e.line.rotation.y=v+Math.PI,e.line.scale.set(.14,1,y),e.line.visible=!0}function aw(e){let t=CC.bullet,n=e.aim,r=Math.sin(n),i=Math.cos(n),a=new W(EC,ew);a.rotation.y=n,a.position.set(e.x+r*.6,1.2,e.z+i*.6),K.add(a),wC.push({x:e.x+r*.6,z:e.z+i*.6,vx:r*t.speed,vz:i*t.speed,life:t.life,m:a,go:0}),e.line.visible=!1,e.cd=Y(CC.cd[0],CC.cd[1]),e.loudT=CC.loud,c7(e.x+r*.8,1.2,e.z+i*.8,2,`#ffd27a`,2,.6,.1,1.2),$(`shot`)}function ow(e){let t=m.P,n=m.G,r=CC.bullet,i=0;for(let a=wC.length-1;a>=0;a--){let o=wC[a];o.life-=e,o.x+=o.vx*e,o.z+=o.vz*e,o.go+=r.speed*e,o.m.position.set(o.x,1.2,o.z);let s=o.life<=0||o.go>r.clear&&g3(o.x,o.z);if(!s&&n.inv<=0&&Math.hypot(t.x-o.x,t.z-o.z)<r.hitR&&(i+=r.dmg*(1+r.dmgPerThreat*n.threat),t.hurtT=.3,s=!0),!s){for(let e of g)if(!e.dead&&!e.down&&Math.hypot(e.x-o.x,e.z-o.z)<r.hitR){e.hp-=r.crewDmg,s=!0;break}}if(!s){for(let e of h)if(!e.raider&&(e.x-o.x)**2+(e.z-o.z)**2<(e.r+.2)**2){e.hp-=r.zombieDmg,e.hit=.1,s=!0;break}}s&&(c7(o.x,1.1,o.z,3,`#ffe08a`,3,1,.2,.8),K.remove(o.m),wC.splice(a,1))}for(let t=TC.length-1;t>=0;t--){let n=TC[t];n.t+=e,n.t>CC.corpseLife&&(q.world?.remove(n.g),TC.splice(t,1))}return i}function sw(e){e.dead=!0,e.line&&=(K.remove(e.line),null),e.g.userData.dead=!0,TC.push({g:e.g,t:0});let t=e.camp;!t.cleared&&!h.some(n=>n!==e&&n.raider&&n.camp===t&&n.hp>0)&&(t.cleared=!0,t.poi.locked=!1,t.poi.beam.material.color.set(`#ffd36b`),s9(t.poi.part?`Camp cleared. The ${t.poi.part} is in their stash.`:`Camp cleared. Their stash is yours.`),$(`loot`))}function cw(e,t){let n=null;for(let r of h){if(!r.raider)continue;let i=Math.hypot(r.x-e.x,r.z-e.z),a=i<CC.near?i*.5:r.loudT>0&&i<CC.draw?i*CC.drawMul:1/0;a<t&&(t=a,n=r)}return n}function lw(){for(let e of h){if(!e.raider)continue;let t=e.g,n=t.userData;t.position.set(e.x,0,e.z),t.rotation.set(0,e.face,0),n.rig||(n.legL.rotation.x=Math.sin(e.walk)*.6,n.legR.rotation.x=-Math.sin(e.walk)*.6,n.armR.rotation.x=e.aimT>0?-1.4:-.6)}for(let e of TC)e.g.userData.rig||(e.g.rotation.x=-Math.PI/2,e.g.position.y=.3)}function uw(){for(let e of wC)K.remove(e.m);wC.length=0;for(let e of h)e.raider&&e.line&&(K.remove(e.line),e.line=null);TC.length=0}function dw(e){let t=m.P;for(t.xp+=e;t.xp>=te(t.lvl);)t.xp-=te(t.lvl),t.lvl++,m.G.queue++}function fw(){let t=m.G,n=[];for(let e in t.wl)t.wl[e]<pe.maxWeapon&&n.push({k:e,w:1,title:t.wl[e]?`${e5[e].n} level ${t.wl[e]+1}`:`New: ${e5[e].n}`,desc:t5[e](t.wl[e]+1),weight:t.wl[e]?pe.weightWeapon:pe.weightNewWeapon});for(let r in t.pl)t.pl[r]<(g9[r].max??pe.maxPassive)&&!(e&&g9[r].post9)&&n.push({k:r,w:0,title:`${g9[r].n}${t.pl[r]?` level `+(t.pl[r]+1):``}`,desc:g9[r].d,weight:pe.weightPassive});if(!e&&(t.al||1)<i5.maxLevel){let e=r5[t.arch.b||`barricade`];n.push({k:`ability`,w:0,a:1,title:`${e.n} level ${(t.al||1)+1}`,desc:`Your ability: ${Math.round((1-i5.cdPerLevel)*100)}% shorter cooldown, ${Math.round(i5.powerPerLevel*100)}% stronger.`,weight:i5.weight})}if(g.some(e=>!e.dead))for(let e in t.cl)t.cl[e]<m9[e].max&&n.push({k:e,w:0,c:1,title:`Crew: ${m9[e].n}${t.cl[e]?` level `+(t.cl[e]+1):``}`,desc:m9[e].d,weight:pe.weightCrew});return n}function pw(e){let t=m.G,n=m.P;if(e.a)t.al=(t.al||1)+1,d9();else if(e.c){if(t.cl[e.k]++,e.k===`chp`)for(let e of g)e.dead||(e.max+=h9.hpPerKevlar,e.hp=e.max)}else e.w?t.wl[e.k]++:(t.pl[e.k]++,e.k===`maxhp`&&(n.maxhp+=g9.maxhp.per,n.hp=Math.min(n.maxhp,n.hp+g9.maxhp.per)),e.k===`scanner`&&mw())}function mw(){let e=m.G,t=0;for(let n of T4)n.part&&!n.looted&&!e.parts.has(n.part)&&!e.leads.some(e=>e.exact&&e.poi===n)&&(e.leads.push({part:n.part,poi:n,exact:!0,text:`Scanner: the ${n.part} is at the ${n.name}.`}),t++);t&&c9()}function hw(e){let t=fw().filter(e||(()=>!0));if(!t.length)return null;let n=t.reduce((e,t)=>e+t.weight,0)*Math.random();for(let e of t)if((n-=e.weight)<=0)return e;return t[0]}function gw(){let e=m.G,n=m.P,r=fw(),i=[],a=r.slice();for(;i.length<pe.choices+p5(`dice`)&&a.length;){let e=a.reduce((e,t)=>e+t.weight,0)*Math.random(),t=0;for(;t<a.length&&!((e-=a[t].weight)<=0);t++);i.push(a.splice(Math.min(t,a.length-1),1)[0])}if(!i.length){n.hp=n.maxhp;return}let o=t(`choices`);o.innerHTML=``,i.forEach((t,n)=>{let r=document.createElement(`button`),i=document.createElement(`b`);i.textContent=`${n+1}. ${t.title}`;let a=document.createElement(`span`);a.textContent=t.desc,t.c&&r.classList.add(`crew`),r.append(i,a),r.onclick=()=>{pw(t),e.queue--,e.queue>0?gw():(m.state=`play`,o9(null))},o.appendChild(r)}),m.state=`lvlup`,o9(`lvlup`),$(`level`),c7(n.x,1,n.z,24,`#5fd3ff`,5,5,.8,1)}function _w(e){let t=m.G,n=m.P;e.looted=!0,e.beam.visible=!1,e.crate.visible=!1;let r=[];if(e.part===`cable`)t.parts.add(`cable`),r.push(`Found the TOW CABLE. Get it to the vehicle`),$(`part`),c7(e.x,1,e.z,30,`#ffd36b`,5,6,.9,1.2),c9(),gC();else if(e.part)t.parts.add(e.part),document.querySelector(`#parts span[data-p="${e.part}"]`)?.classList.add(`got`),r.push(`Found the ${e.part.toUpperCase()} (${t.parts.size} of ${t.mapNeed} needed)`),$(`part`),c7(e.x,1,e.z,30,`#ffd36b`,5,6,.9,1.2),c9();else{$(`loot`);let e=T4.filter(e=>e.part&&!e.looted&&!t.leads.some(t=>t.exact&&t.poi===e));if(e.length&&Math.random()<F.leadChance){let n=p6(e);t.leads.push({part:n.part,poi:n,exact:!0,text:`a note says it's at the ${n.name}.`}),r.push(`a lead on the ${n.part}`),c9()}}let i=e.zone>=F.ruralZone,a=F.scrapMin+Math.floor(Math.random()*F.scrapRand)+(i?F.ruralScrap:0)+(e.camp?CC.stashScrap[0]+Math.floor(Math.random()*(CC.stashScrap[1]-CC.stashScrap[0]+1)):0);t.scrap+=a,r.push(`+${a} scrap`);let o=i?2:1;if(e.loot===`heal`)n.maxhp+=F.healMaxHp,n.hp=n.maxhp,r.push(`patched up, +${F.healMaxHp} max health`);else if(e.loot===`weapon`)for(let e=0;e<o+1;e++){let e=hw(e=>e.w);e&&(pw(e),r.push(e.title))}else for(let e=0;e<o;e++){let e=Math.random();if(e<F.upgradeChance){let e=hw();e&&(pw(e),r.push(e.title))}else e<F.firstAidChance?(n.hp=Math.min(n.maxhp,n.hp+F.firstAid),r.push(`first aid, +${F.firstAid} health`)):(dw(Math.ceil(te(n.lvl)*F.xpFrac)),r.push(`supplies, bonus XP`))}s9(`${e.name}: ${r.join(` · `)}`)}function vw(e){let t=m.G,n=m.P,r=ce,i=Math.random();if(i<r.scrapChance){let e=r.scrapMin+Math.floor(Math.random()*r.scrapRand);t.scrap+=e,s9(`Supply box: +${e} scrap`)}else i<r.medChance?(v.push({x:e.x,z:e.z+r.medOffset,life:P.medLife}),s9(`Supply box: a first aid kit`)):(dw(Math.ceil(te(n.lvl)*r.xpFrac)),s9(`Supply box: bonus XP`));$(`loot`),c7(e.x,.8,e.z,10,`#c08a3e`,3,3,.6,1)}var yw=[],bw=[],xw=new y1(.28,0),Sw=new sc({color:`#b6ff4a`}),Cw=new x1(.82,1,32);Cw.rotateX(-Math.PI/2);var ww=new m1(1,24);ww.rotateX(-Math.PI/2);var Tw=()=>new sc({color:`#ff3a2a`,transparent:!0,opacity:.85,depthWrite:!1});function Ew(e,t,n){return e.spT===void 0&&(e.spT=Y(ix.cooldown[0],ix.cooldown[1])*.5,e.wind=0),e.wind>0?(e.wind-=n,e.mark&&(e.mark.material.opacity=.5+.4*Math.sin(m.G.t*20)),e.wind<=0&&(yw.push({x0:e.x,z0:e.z,x1:e.tx,z1:e.tz,t:0,m:eT(new W(xw,Sw),e.x,1.4,e.z),mark:e.mark}),e.mark=null,e.spT=Y(ix.cooldown[0],ix.cooldown[1]),$(`hit`)),0):t>ix.range?1:(e.spT-=n,e.spT<=0&&!(e.holdT>0)?([e.tx,e.tz]=function(){let e=m.P,t=e.vx||0,n=e.vz||0;return[e.x+t*ix.lead,e.z+n*ix.lead]}(),e.wind=ix.windup,e.mark=eT(new W(Cw,Tw()),e.tx,.09,e.tz),e.mark.scale.setScalar(ix.poolR),bw.push(e),0):t<ix.backOff?-ix.backSpeed:t<ix.keep?0:1)}function eT(e,t,n,r){return e.position.set(t,n,r),K.add(e),e}function tT(e){let t=m.P,n=m.G;for(let r=yw.length-1;r>=0;r--){let i=yw[r];i.t+=e;let a=Math.min(1,i.t/ix.flight);if(i.m.position.set(i.x0+(i.x1-i.x0)*a,1.4*(1-a)+.2+Math.sin(a*Math.PI)*ix.arc,i.z0+(i.z1-i.z0)*a),Math.random()<e*30&&c7(i.m.position.x,i.m.position.y,i.m.position.z,1,`#b6ff4a`,.4,.5,.3,.8),a<1)continue;K.remove(i.m),K.remove(i.mark),yw.splice(r,1),c7(i.x1,.3,i.z1,16,`#9fd83a`,4,3,.5,1),$(`break`),Math.hypot(t.x-i.x1,t.z-i.z1)<ix.poolR&&n.inv<=0&&(t.hp-=ix.hitDmg*(1+A.dmgPerThreat*n.threat),t.hurtT=.3);let o=eT(new W(ww,new sc({color:`#8fd23a`,transparent:!0,opacity:.55,depthWrite:!1})),i.x1,.07,i.z1);o.scale.setScalar(ix.poolR);let s=new W(Cw,Tw());s.position.y=.01,o.add(s),x.push({x:i.x1,z:i.z1,R:ix.poolR,life:ix.poolLife,dps:0,goo:!0,acid:!0,m:o})}for(let e=bw.length-1;e>=0;e--){let t=bw[e];t.mark?(t.hp<=0||!h.includes(t))&&(K.remove(t.mark),t.mark=null,bw.splice(e,1)):bw.splice(e,1)}let r=0;for(let i of x)if(i.acid){Math.random()<e*4&&c7(i.x+(Math.random()-.5)*i.R,.15,i.z+(Math.random()-.5)*i.R,1,`#c4ff6a`,.2,1.5,.5,.7),!a5(`fireproof`)&&(t.x-i.x)**2+(t.z-i.z)**2<i.R*i.R&&(r+=ix.poolDps*(1+A.dmgPerThreat*n.threat));for(let t of g)!t.dead&&!t.down&&(t.x-i.x)**2+(t.z-i.z)**2<i.R*i.R&&(t.hp-=ix.crewDps*e)}return r}function nT(){for(let e of yw)K.remove(e.m),K.remove(e.mark);yw.length=0;for(let e of bw)e.mark&&=(K.remove(e.mark),null);bw.length=0}var rT=`t.kills.escapes.zonesTotal.unlocked.wl.pl.cl.need.scrap.revived.al.honed.tune.extraBase.nextBase.route.sw.path.queue.gold.nextCards.mapCards.hand.bought.rerolled.perk.perkUsed.perkWeapon`.split(`.`);function iT(t,r,a){if(e||!m.G)return;let o=m.G,s=m.P,c={v:1,seed:m.curSeed,chosen:m.chosen,LV:r,phase:t,cards:a,at:Date.now(),P:{lvl:s.lvl,xp:s.xp,hp:s.hp,maxhp:s.maxhp},G:Object.fromEntries(rT.map(e=>[e,o[e]])),F:g.filter(e=>!e.dead&&!e.down).map(e=>({name:e.name,arch:e.arch,generic:!!e.generic,shirt:e.shirt||null,hp:e.hp,max:e.max}))};i(n.journey,JSON.stringify(c))}function aT(){try{let e=JSON.parse(r(n.journey)||`null`);if(e&&e.v===1&&typeof e.seed==`number`&&Array.isArray(e.G?.path)&&e.G.path.length&&typeof e.LV==`number`)return e}catch{}return null}function oT(){a(n.journey)}var sT=s6([ob(.16,.6,0,.3,0,`#c0392b`),rb(new S1(.17,8,6).translate(0,.62,0),`#c0392b`),ob(.07,.36,0,.42,0,`#a8a8a8`)]),cT=s6([ob(.32,.95,0,.48,0,`#3f5a3a`,12),ob(.35,.08,0,.99,0,`#2e4029`,12)]),lT=s6([ab(.1,1,.1,0,.5,0,`#5a4a3a`),ib(.28,.3,.5,0,1.12,0,`#3a3e44`,.08)]),uT=s6([ib(2,1.2,1.2,0,.7,0,`#2f5a3a`,.05),ib(2.06,.1,1.26,0,1.33,0,`#22412a`,.03)]),dT=s6([ob(.14,8,0,4,0,`#6a5440`,8),ab(2.2,.14,.14,0,7.6,0,`#5a4636`),ob(.1,.25,-.9,7.8,0,`#c8d0d8`,6),ob(.1,.25,.9,7.8,0,`#c8d0d8`,6),ob(.1,.25,0,7.8,0,`#c8d0d8`,6)]),fT=s6([rb(new y1(.5,0),`#ffffff`),rb(new y1(.38,0).translate(.32,-.1,.16),`#e2ecd8`),rb(new y1(.36,0).translate(-.3,.02,-.18),`#f2f8ea`),rb(new y1(.3,0).translate(.04,.32,-.06),`#ffffff`)]),pT=(()=>{let e=new v1(.5,0),t=new Float32Array(e.getAttribute(`position`).count*3).fill(1);return e.setAttribute(`color`,new uc(t,3)),e.computeVertexNormals(),e})(),mT=s6([rb(new g1(.5,.62,7).translate(0,-.18,0),`#ffffff`),rb(new g1(.36,.5,7).translate(0,.22,0),`#eef4ea`)]),hT,gT;function _T(){if(!hT){let e=[];for(let[t,n]of[[-.95,1.35],[.95,1.35],[-.95,-1.35],[.95,-1.35]])e.push(rb(new h1(.38,.38,.28,12).rotateZ(Math.PI/2).translate(t,.38,n),`#141414`),rb(new h1(.2,.2,.3,8).rotateZ(Math.PI/2).translate(t*1.02,.38,n),`#8a9096`));hT=s6([ib(2,.66,4.3,0,.7,0,`#ffffff`,.22),ib(1.72,.6,2.2,0,1.3,-.15,`#ffffff`,.2),ib(1.78,.38,2.02,0,1.33,-.15,`#1e242a`,.14),ib(2.04,.18,.2,0,.48,2.14,`#5a5e62`,.05),ib(2.04,.18,.2,0,.48,-2.14,`#5a5e62`,.05),ab(.4,.15,.05,-.62,.8,-2.17,`#f4eed8`),ab(.4,.15,.05,.62,.8,-2.17,`#f4eed8`),ab(.36,.14,.05,-.65,.82,2.17,`#b02020`),ab(.36,.14,.05,.65,.82,2.17,`#b02020`),...e])}return hT}function vT(){return gT||=s6([ab(2.6,2.2,9,0,1.5,0,`#ffffff`),ab(2.66,.7,7.4,0,2.05,.4,`#2a3038`),ab(2.68,.12,9.02,0,1.12,0,`#1a1a1a`),ab(2.7,.8,1,0,.4,3,`#1a1a1a`),ab(2.7,.8,1,0,.4,-3,`#1a1a1a`),ab(2.3,.8,.06,0,2.05,-4.52,`#2a3038`)])}var yT=[{n:`Pharmacy`,z:[1,2],loot:`heal`,c:`#e8e4da`,s:`#3c9a5f`},{n:`Sporting goods`,z:[2],loot:`weapon`,c:`#c9c2b0`,s:`#2f6f8f`},{n:`Auto parts`,z:[2],loot:`crate`,part:1,c:`#b8b0a0`,s:`#c0392b`},{n:`Gas station`,z:[1,2],loot:`crate`,part:1,c:`#d9d4c7`,s:`#2c6fbb`},{n:`Police substation`,z:[1,2],loot:`crate`,part:1,c:`#a8a89c`,s:`#2b3a55`},{n:`Daycare`,z:[1],loot:`crate`,c:`#e8d4b0`,s:`#e67e22`},{n:`Pizza place`,z:[2],loot:`crate`,c:`#d7c8b0`,s:`#c0392b`},{n:`Ridge Elementary`,z:[3],loot:`crate`,part:1,c:`#b98a6a`,s:`#2f6f8f`,kind:`school`,size:[24,16]},{n:`Rec center`,z:[3],loot:`weapon`,part:1,c:`#c9b9a0`,s:`#27ae60`},{n:`Maintenance shed`,z:[3],loot:`crate`,part:1,c:`#8a8f86`,s:`#d4a020`}],bT=[{n:`Pharmacy`,z:[1,2],loot:`heal`,c:`#e8e4da`,s:`#3c9a5f`},{n:`Gun store`,z:[1,2],loot:`weapon`,c:`#6b5a48`,s:`#c0392b`},{n:`Hardware store`,z:[1,2],loot:`crate`,part:1,c:`#c9a65e`,s:`#d35400`},{n:`Gas station`,z:[1,3],loot:`crate`,part:1,c:`#d9d4c7`,s:`#2c6fbb`},{n:`Sheriff's office`,z:[2],loot:`crate`,part:1,c:`#a89f8c`,s:`#2b3a55`},{n:`Diner`,z:[1],loot:`crate`,c:`#d7c8b0`,s:`#e74c3c`},{n:`Grocery`,z:[2],loot:`crate`,c:`#b9b2a2`,s:`#27ae60`},{n:`Feed and seed co-op`,z:[3],loot:`crate`,part:1,c:`#a8875a`,s:`#8e5a2b`},{n:`Tractor shed`,z:[3],loot:`crate`,part:1,c:`#7e7a6e`,s:`#2f8f46`},{n:`Red barn`,z:[3],loot:`weapon`,part:1,c:`#9c3b2f`,s:`#f0e6d2`}];function xT(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var ST=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function CT(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=ST(r,i,n),u=ST(r+1,i,n),d=ST(r,i+1,n),f=ST(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function wT(e,t,n,r,i,a=[]){let o=S3,s=xT(e*7919+17),c={pines:[],pineC:[],trunks:[],oaks:[],oakTrunks:[],oakC:[],rocks:[],rockC:[]},l=(e,i)=>Math.max(Math.abs(e)-t,i-n,r-i,0),u=(s,c)=>{let u=l(s,c);if(u<=0)return 0;let d=o.rise*Math.min(1,u/o.ramp)**1.4+o.lumps*(CT(s/9,c/9,e)-.5)*Math.min(1,u/4)+o.hills*CT(s/31,c/31,e+3)*Math.min(1,u/o.ramp);Math.abs(s)<t&&(d*=ai.smoothstep(Math.abs(s),i+o.cutPad,i+o.cutPad+o.cutSlope));for(let e of a)Math.sign(s)===e.sd&&Math.abs(s)>=t-1&&c<n&&c>r&&(d*=ai.smoothstep(Math.abs(c-e.z),e.hw+o.cutPad,e.hw+o.cutPad+o.cutSlope));return d},d=(e,n,r)=>Math.abs(e)<i+o.cutPad+r&&Math.abs(e)<t||a.some(i=>Math.sign(e)===i.sd&&Math.abs(e)>=t-1&&Math.abs(n-i.z)<i.hw+o.cutPad+r),f=-t-o.width,p=t+o.width,m=r-o.width,h=n+o.width,g=o.step,_=Math.ceil((p-f)/g),v=Math.ceil((h-m)/g),y=[],b=[],x=o.grass.map(e=>new U(e)),S=new U(o.dirt),C=new U(o.rock),w=new U,T=(e,t)=>{let n=f+e*g,r=m+t*g;return[n,u(n,r),r]};for(let t=0;t<v;t++)for(let n=0;n<_;n++){if(l(f+(n+.5)*g,m+(t+.5)*g)<-g)continue;let r=T(n,t),i=T(n+1,t),a=T(n,t+1),s=T(n+1,t+1),c=(n+t)%2?[[r,a,i],[i,a,s]]:[[r,a,s],[r,s,i]];for(let r of c){let i=r[1][0]-r[0][0],a=r[1][1]-r[0][1],s=r[1][2]-r[0][2],c=r[2][0]-r[0][0],l=r[2][1]-r[0][1],u=r[2][2]-r[0][2],d=a*u-s*l,f=s*c-i*u,p=i*l-a*c,m=1-Math.abs(f)/(Math.hypot(d,f,p)||1),h=(r[0][1]+r[1][1]+r[2][1])/3,g=x[Math.min(x.length-1,Math.floor(CT(n/6,t/6,e+5)*x.length))];w.copy(g).lerp(S,ai.clamp((m-o.dirtSlope)*3,0,1)).lerp(C,ai.clamp((m-o.rockSlope)*3,0,.8)),w.multiplyScalar(1-o.grassVar+2*o.grassVar*ST(n*3+1,t,9)-Math.min(.12,h*.008));for(let e of r)y.push(...e),b.push(w.r,w.g,w.b)}}let E=new xc;E.setAttribute(`position`,new pc(y,3)),E.setAttribute(`color`,new pc(b,3)),E.computeVertexNormals();let D=new W(E,cb(S6(new w1({vertexColors:!0,flatShading:!0,roughness:.92}),`ground`)));D.receiveShadow=!0,D.position.y=-.02,q.world.add(D);for(let t=m;t<h;t+=o.treeStep)for(let n=f;n<p;n+=o.treeStep){let r=n+(s()-.5)*o.treeStep,i=t+(s()-.5)*o.treeStep,a=l(r,i);if(a<o.treeFrom||d(r,i,2)){s(),s();continue}let f=a<o.denseTo?o.dense:o.sparse;if(s()>f){s();continue}let p=.9+s()*.9,m=u(r,i);CT(r/14,i/14,e+7)<o.oakShare?(c.oakTrunks.push([r,m+.9*p,i,.35,1.8*p,.35]),c.oaks.push([r,m+2.6*p,i,2.3*p,2.1*p,2.3*p,s()*3]),c.oakC.push(o.oakC[Math.floor(ST(r,i,2)*o.oakC.length)])):(c.trunks.push([r,m+.6,i,.5,1.2,.5]),c.pines.push([r,m+2.2*p,i,2.4*p,3.4*p,2.4*p]),c.pineC.push(o.pineC[Math.floor(ST(r,i,3)*o.pineC.length)]))}for(let e=0;e<o.rocks;e++){let e=Math.floor(s()*4),i=s(),a=o.treeFrom*.5+s()*3,[l,f]=e===0?[-t-a,r+i*(n-r)]:e===1?[t+a,r+i*(n-r)]:e===2?[-t+i*2*t,n+a]:[-t+i*2*t,r-a];if(d(l,f,3))continue;let p=.8+s()*1.6;c.rocks.push([l,u(l,f)+.3*p,f,p*1.3,p,p*1.1,s()*3]),c.rockC.push(o.rockC[Math.floor(s()*o.rockC.length)])}return c}var TT=(e,t,n,r,i)=>{let a=Tb(e,i);return a.position.set(t,a.geometry===X?a.scale.y/2:0,n),a.rotation.y=r,a.name=`camp-`+e,q.world.add(a),a},ET=(e,t,n,r)=>()=>{let i=new W(X,w6(e));return i.scale.set(t,n,r),i};function eE(e){let t=CC.camp,n=t=>{let n=Math.sin(e.seed*7.731+t*91.37)*43758.5453;return n-Math.floor(n)},r=q.truck?.userData,i=(n,i)=>{if(!e.sub&&b3(y3(i))===2||Math.abs(n)>e.W2-t.edgePad)return!1;for(let r=0;r<8;r++){let a=n+Math.cos(r*Math.PI/4)*t.clear,o=i+Math.sin(r*Math.PI/4)*t.clear;if(e.onRoad(a,o,1)||g3(a,o))return!1;let s=n+(a-n)/2,c=i+(o-i)/2;if(e.onRoad(s,c,1)||g3(s,c))return!1}if(e.onRoad(n,i,1)||g3(n,i))return!1;let a=t.clear+.5;if(S4.some(e=>e.r>0&&Math.hypot(e.x-n,e.z-i)<a+e.r)||x4.some(e=>Math.hypot(Math.max(e.x0,Math.min(n,e.x1))-n,Math.max(e.z0,Math.min(i,e.z1))-i)<a))return!1;for(let r of e.fields)for(let e of r)if(Math.abs(e[0]-n)<e[3]/2+t.clear&&Math.abs(e[2]-i)<t.clear+1)return!1;let o=e=>Math.hypot(e.x-n,e.z-i)>t.spacing;return T4.every(o)&&n3.every(o)&&(!r||o(r))};for(let r=0;r<t.tries;r++){let a=(n(r*2)*2-1)*(e.W2-t.edgePad),o=-e.L*(t.minProg+n(r*2+1)*(t.maxProg-t.minProg));if(i(a,o))return tE(a,o,e,n)}return null}function tE(e,t,n,r){let i=CC.camp;n.ground.forEach((r,a)=>{let o=n.groundCols[a];for(let n=r.length-1;n>=0;n--)Math.hypot(r[n][0]-e,r[n][2]-t)<i.clear+1&&(r.splice(n,1),o?.splice(n,1))});let a=new W(new m1(i.clear,14).rotateX(-Math.PI/2),w6(`#8a7458`));a.position.set(e,.012,t),a.receiveShadow=!0,q.world.add(a);for(let[n,r,a]of[[0,1,0],[-1,.45,-.9],[1,.45,.9]]){let o=e+n*i.ring*.62,s=t+r*i.ring*.62;TT(`sandbags`,o,s,a,ET(`#b4a27a`,5.6,.95,1));for(let e=-3;e<=3;e++){let t=e/3*2.7,n=-(1-Math.cos(t/3.2))*3.2;u3(o+Math.cos(a)*t+Math.sin(a)*n,s-Math.sin(a)*t+Math.cos(a)*n,.55)}}TT(`fire_barrel`,e+.6,t+.4,0,ET(`#5a5450`,.65,.9,.65)),u3(e+.6,t+.4,.45);let o=e-.5,s=t-i.ring*.45;TT(`tarp`,o,s,0,ET(`#4f6a7a`,3.4,2.3,.2)),u3(o-1.6,s-1.1,.2),u3(o+1.6,s-1.1,.2);let c=s+2.2,l=TT(`stash`,o,c,0,ET(`#5a6040`,1.1,.7,.65));l3(o,c,1.3,1),TT(`tire_pile`,e+i.ring*.55,t-i.ring*.35,r(301)*6,ET(`#262422`,1.4,.9,1)),u3(e+i.ring*.55,t-i.ring*.35,.9);let u=new W(new h1(.9,.9,14,10,1,!0),new sc({color:i.beam,transparent:!0,opacity:.22,depthWrite:!1,blending:2}));u.position.set(o,7,c),q.world.add(u);let d=[[0,.62*i.ring-1.4],[-i.ring*.62+1.2,.2],[i.ring*.62-1.2,.2],[-1.4,-.4],[1.6,-1.6]].map(([n,r])=>({x:e+n,z:t+r})),f={name:`Raider camp`,loot:`weapon`,part:null,x:o,z:c,zone:b3(y3(t)),beam:u,crate:l,looted:!1,seen:!1,camp:!0,locked:!0},p={x:e,z:t,posts:d,poi:f,alert:!1,cleared:!1,roll:r(77)};return T4.push(f),i3.push(p),p}var nE=(e,t)=>{let n=Math.sin(e*5.917+t*63.31)*43758.5453;return n-Math.floor(n)};function rE(e,t,n,r){let i=bx(e),a=fS[n],o=t?fS[t]:void 0,s=Object.keys(Sx).filter(e=>{if(e===`breakdown`)return!!i.old;if(e===`fuel`)return!o||o.objective!==`Siphon`;if(e===`swarmed`)return r||Cx.swarmed.includes(a.kit);if(e===`fire`)return wx.includes(n)||Cx.fire.includes(a.kit);let t=Cx[e];return!t||t.includes(a.kit)});return i.tough&&(s=s.filter(e=>Tx.includes(e))),s.length?s:[`swarmed`]}function iE(e,t,n,r,i,a){let o=rE(t,n,r,i);o.length>1&&a&&(o=o.filter(e=>e!==a));let s=o.reduce((e,t)=>e+Sx[t].weight,0),c=nE(e,1)*s;for(let e of o)if((c-=Sx[e].weight)<=0)return e;return o[o.length-1]}function aE(e){let t,n;for(let r=1;r<=e;r++){let e=SS[r-1],i=SS[r];if(!e||!i||!i.id)return;let a=e.vehicleName||``;if(!yx[a]){n=void 0;continue}let o=(i.tod||[0,1])[0]>M.nightThreshold;t=iE(h6(m.curSeed,r),a,e.id,i.id,o,t),n={name:a,loss:t}}return n}var oE=(e,t)=>Sx[e].text.replace(`{v}`,t.toLowerCase());function sE(e){let t=bx(e.name),n=Ex,r=C8(t.model,e.loss===`fire`?n.burnt:t.paint,t.len),i=n.x,a=n.z,o=0,s=0,c=0;if(e.loss===`crash`)i=n.ditchX,s=Math.PI/2-.15,c=1.1;else if(e.loss===`blowout`)s=.07,o=-.04,c=-.12;else if(e.loss===`roadgone`){o=.32,c=-.9;let e=new W(new m1(t.len*.55,10),new sc({color:n.pitColor}));e.rotation.x=-Math.PI/2,e.position.set(i,.03,a-t.len*.25),q.world.add(e)}r.position.set(i,c,a),r.rotation.set(o,n.rot,s,`YXZ`),q.world.add(r),l3(i,a,e.loss===`crash`?2.6:3,t.len),q.wreck={x:i,z:a,len:t.len,loss:e.loss,t:0}}function cE(e){let t=q.wreck;if(!t)return;let n=Ex;t.t+=e;let r=t=>Math.random()<e*t,i={x:t.x+Math.sin(n.rot)*-t.len*.35,z:t.z-Math.cos(n.rot)*t.len*.35};if(t.loss===`fire`?(r(n.fireRate)&&c7(i.x+(Math.random()-.5)*1.4,1.2,i.z+(Math.random()-.5)*1.4,3,Math.random()<.5?`#ff7a2a`:`#ffcf5a`,.8,3.5,.7,2.2),r(n.smokeRate)&&c7(i.x,2.4,i.z,2,`#2a2624`,.6,2.6,1.8,3.2)):t.loss===`breakdown`?r(n.steamRate)&&c7(i.x,1.8,i.z,2,`#e4e0d8`,.6,2.4,1.4,2.4):(t.loss===`crash`||t.loss===`roadgone`)&&t.t<30&&r(n.smokeRate*.4)&&c7(t.x,1.5,t.z,1,`#4a4642`,.4,1.6,1.4,1.4),t.loss===`swarmed`&&!t.swarmed&&m.state===`play`){t.swarmed=!0;let e=m.P,r=Math.atan2(t.z-e.z,t.x-e.x);for(let e=0;e<n.swarm.n;e++)sC(`shambler`,n.swarm.r+Math.random()*3,r)}}var lE=e=>!!e&&!!yx[e],uE=84,dE=196,fE=t(`mm`).getContext(`2d`),pE=uE/(A.halfW*2+4),mE=e=>(e+A.halfW+2)*pE,hE=e=>(e+A.exitDist+20)*(dE/(A.exitDist+40));function gE(){let e=q.mmBase=document.createElement(`canvas`);e.width=uE,e.height=dE;let t=e.getContext(`2d`),n=[20,...j.slice(1).map(e=>-e*A.exitDist),-A.exitDist-20];for(let e=0;e<5;e++)t.fillStyle=o6[e],t.fillRect(0,hE(n[e]),uE,hE(n[e+1])-hE(n[e]));t.fillStyle=`rgba(0,0,0,.35)`;for(let e of x4)t.fillRect(mE(e.x0),hE(e.z0),(e.x1-e.x0)*pE,(e.z1-e.z0)*(dE/(A.exitDist+40)));t.fillStyle=`#2d2e30`,t.fillRect(mE(-6),0,12*pE,dE)}function _E(){let e=m.G,t=m.P,n=q.truck;fE.clearRect(0,0,uE,dE),fE.drawImage(q.mmBase,0,0),fE.strokeStyle=`#f2b33d`,fE.lineWidth=1,fE.beginPath();let r=hE(-e.maxProg*A.exitDist);fE.moveTo(0,r),fE.lineTo(uE,r),fE.stroke();for(let e of T4)e.seen&&(fE.fillStyle=e.looted?`#777`:e.locked?`#ff5a3c`:`#ffd36b`,fE.fillRect(mE(e.x)-2,hE(e.z)-2,4,4));for(let t of T4)!t.looted&&e.leads.some(e=>e.exact&&e.poi===t)&&(fE.strokeStyle=`#ff9a3c`,fE.lineWidth=1.5,fE.strokeRect(mE(t.x)-4,hE(t.z)-4,8,8));for(let e of n3)e.seen&&!e.done&&(fE.fillStyle=`#6fb8ff`,fE.fillRect(mE(e.x)-2.5,hE(e.z)-2.5,5,5));fE.strokeStyle=`#c08a3e`,fE.lineWidth=1.5;for(let e of e3)e.marked&&!e.done&&fE.strokeRect(mE(e.x)-2.5,hE(e.z)-2.5,5,5);SC(fE,mE,hE),fE.fillStyle=`#8fe07a`;for(let e of g)e.dead||fE.fillRect(mE(e.x)-1.5,hE(e.z)-1.5,3,3);fE.fillStyle=`#ff5a3c`,fE.fillRect(mE(n.userData.x)-3,hE(n.userData.z)-3,6,6),fE.fillStyle=`#fff`,fE.beginPath(),fE.arc(mE(t.x),hE(t.z),2.6,0,7),fE.fill(),fE.strokeStyle=`#fff`,fE.lineWidth=1.5,fE.beginPath(),fE.moveTo(mE(t.x),hE(t.z)),fE.lineTo(mE(t.x)+Math.sin(t.face)*6,hE(t.z)+Math.cos(t.face)*6),fE.stroke()}var vE=()=>({hyd:[],can:[],mbox:[],dump:[],ppole:[],wires:[],litter:[],litterC:[],win:[],lit:[],door:[],awn:[],awnC:[],bush:[],bushC:[],cars:[],carC:[],crate:[],chim:[],porch:[],proof:[],proofC:[],ppost:[],ac:[],rim:[],cross:[],stain:[],dtr:[],dcan:[],dcanC:[],corn:[],pole:[],arm:[],lamp:[],post:[],rail:[],hay:[],patch:[],patchC:[],tuft:[],tuftC:[],fence:[],fenceC:[],gdoor:[],line:[],buses:[],busC:[],play:[],playC:[]});function yE(t,n,r){d6(f6(t));let i=n.theme===`suburb`,a=t6[n.theme];q.world&&K.remove(q.world),q.world=new ag,K.add(q.world);for(let e of[x4,S4,w4,T4,E4,e3,t3])e.length=0;C4.clear();let o=q.DECO=vE(),s=A.exitDist,c=A.halfW,l=a.ground,u=[20,...j.slice(1).map(e=>-e*s),-s-20];for(let e=0;e<5;e++){let t=e?u[e]:S3.groundPad,n=e<4?u[e+1]:-s-S3.groundPad;c8(l[e],0,(t+n)/2,c*2+S3.groundPad*2,t-n,-.03,`soft`,14)}let f=x3.xs,p=x3.widths,h=-j[3]*s,g=[];for(let e=x3.firstCross;e>=h;e-=x3.crossEvery)g.push(e);let _=n6,v=[],y=(e,n,r)=>{let i=E3,a=e*(c+i.barricadeOut),s=r=>{let i=Math.sin(t*2.17+n*.731+e*9.1+r*4.33)*43758.5453;return i-Math.floor(i)};for(let e of[-r+.6,r-.6])o.fence.push([a,.6,n+e,.12,1.2,.12]),o.fenceC.push(`#5a5650`);for(let e of[.95,.6])for(let t=-r+.3,s=0;t<r-.3;t+=i.stripeLen,s++){let c=Math.min(i.stripeLen,r-.3-t);o.fence.push([a,e,n+t+c/2,.06,.22,c]),o.fenceC.push(i.stripe[(s+(e>.8?0:1))%2])}for(let t=0;t<i.wrecks;t++)o.cars.push([e*(c+i.wrecksOut[0]+s(t)*(i.wrecksOut[1]-i.wrecksOut[0])),0,n+(t-(i.wrecks-1)/2)*(r*.75)+(s(t+5)-.5),1,1,1,s(t+9)*Math.PI*2]),o.carC.push(S3.wreckC[Math.floor(s(t+13)*S3.wreckC.length)])},b=(t,n,r)=>{let i=t*(c-E3.gateIn),a=r/2+.4;for(let e of[-a,a,-a-3,a+3])o.post.push([i,.6,n+e,.2,1.2,.2]);for(let e of[.35,.7,1]){o.rail.push([i,e,n,.07,.1,a*2]);for(let t of[-1,1])o.rail.push([i,e,n+t*(a+1.5),.07,.08,3])}e||l3(i,n,.3,a*2+6)},x=g[0]-x3.crossWidth/2+.5,S=g[g.length-1]+x3.crossWidth/2-.5,C=E3,w=f[f.length-1]+p[p.length-1]/2,T=e=>{let n=Math.sin(t*9.137+e*51.73)*43758.5453;return n-Math.floor(n)},E=new Set;for(let e of[-1,1]){let t=g.map((e,t)=>t).filter(e=>e>0&&e<g.length-1);for(let n=0;n<C.exitsPerSide&&t.length;n++)E.add(e*100+t.splice(Math.floor(T(e+3+n)*t.length),1)[0])}let D=(e,t)=>E.has(e*100+t);q.exits=[...E].map(e=>{let t=e>0?1:-1;return[t,g[e-t*100]]});let O=[],k=[];f.forEach((e,t)=>{e===0?c8(_,0,-s/2,p[t],s+S3.width*2+40,.01,`grain`,7):c8(_,e,(x+S)/2-2,p[t],x-S+4,.02,`grain`,7)});for(let e=14;e>-s;e-=x3.dash)v.push([0,.05,e,.25,.04,2.4]);g.forEach((e,t)=>{c8(_,0,e,w*2,x3.crossWidth,.02,`grain`,7);for(let n of[-1,1])if(D(n,t)){let t=c+S3.width+10;c8(_,n*(w+t)/2,e,t-w,x3.crossWidth,.02,`grain`,7),O.push({sd:n,z:e,hw:x3.crossWidth/2}),y(n,e,x3.crossWidth/2)}else c8(C.lane,n*(w+c)/2,e,c-w,C.laneW,.015,`soft`,6),b(n,e,C.laneW)});let ee=r6,te=g[0]+6,ne=g[g.length-1]-6;f.forEach((e,t)=>{for(let n of[-1,1])c8(ee,e+n*(p[t]/2+1),(te+ne)/2,2,te-ne,.005,`grain`,4)}),g.forEach(e=>{for(let t of[-1,1])c8(ee,0,e+t*5.5,w*2+4,2,.005,`grain`,4)}),f.forEach((e,t)=>{for(let n=-16,r=0;n>g[g.length-1];n-=x3.lampEvery,r++){let i=r%2?1:-1,a=e+i*(p[t]/2+1.4);o.pole.push([a,2.6,n,.18,5.2,.18]),o.arm.push([a-i*.7,5.15,n,1.4,.12,.14]),o.lamp.push([a-i*1.35,5.02,n,.6,.14,.32])}}),f.forEach((e,t)=>g.forEach((n,r)=>{for(let i of[-1,1]){let a=e===0||(i>0?r>0:r<g.length-1),s=t>0&&t<f.length-1||Math.sign(e)!==i||D(i,r);if(a)for(let r=0;r<Math.floor(p[t]/1.2);r++)o.cross.push([e-p[t]/2+.6+r*1.2,.045,n+i*6.3,.6,.02,2]);if(s)for(let r=0;r<7;r++)o.cross.push([e+i*(p[t]/2+1.8),.05,n-3.6+r*1.2,2,.02,.6])}})),f.forEach((e,t)=>g.forEach(n=>{if(J()<.55){let r=e+(J()<.5?-1:1)*(p[t]/2+1.1),i=n+(J()<.5?-1:1)*5.6;o.hyd.push([r,0,i,1,1,1]),u3(r,i,.25)}})),g.forEach(e=>{let t=e-6.3,n=[];for(let e=-86;e<=86;e+=18)f.some(t=>Math.abs(t-e)<7)||(n.push(e),o.ppole.push([e,0,t,1,1,1]),u3(e,t,.2));for(let e=0;e<n.length-1;e++){let r=n[e],i=n[e+1];if(!(i-r>20))for(let e of[-.9,0,.9]){let n=[];for(let a=0;a<=4;a++){let o=a/4;n.push([r+e+(i-r)*o,7.9-Math.sin(o*Math.PI)*.6,t])}for(let e=0;e<4;e++)o.wires.push(...n[e],...n[e+1])}}});for(let e=0;e<420;e++){let e=J()<.5,t=Math.floor(J()*f.length),n=e?f[t]+Y(-p[t]/2-2,p[t]/2+2):Y(-86,86),r=e?Y(-14,g[g.length-1]):g[Math.floor(J()*g.length)]+Y(-6,6);o.litter.push([n,.06,r,Y(.6,1.3),1,Y(.6,1.3),Y(0,3)]),o.litterC.push(p6([`#e8e4d8`,`#d8c8a8`,`#c8d0d8`,`#b8a888`,`#8a8478`]))}for(let e=0;e<140;e++){let e=J()<.5,t=Math.floor(J()*f.length),n=e?f[t]+Y(-3,3):Y(-85,85),r=e?Y(-14,g[g.length-1]):g[Math.floor(J()*g.length)]+Y(-3,3),i=Y(.6,2.2);o.stain.push([n,.047,r,i,1,i*Y(.5,1)])}f.forEach((e,t)=>{for(let n=-28;n>g[g.length-1];n-=24)for(let r of[-1,1])g.some(e=>Math.abs(e-n)<7)||J()<.35||b8(e+r*(p[t]/2+2.3),n,Y(.85,1.25))});for(let e=0;e<170;e++){let e=Y(-c,c),t=Y(10,g[g.length-1]);o.patch.push([e,-.005,t,Y(2,6),1,Y(2,6)]);{let e=p6(a6),n=Math.max(0,u.findIndex((e,n)=>t<=e&&t>u[n+1]));o.patchC.push(`#`+new U(l[n]).multiplyScalar(e).getHexString())}}let re=[],ie=[-c+2,...f,c-2];for(let e=0;e<ie.length-1;e++){let t=ie[e]+(e===0?0:p[e-1]/2+1.5),n=ie[e+1]-(e===ie.length-2?0:p[e]/2+1.5);for(let e=0;e<g.length-1;e++){let r=g[e]-6,i=g[e+1]+6,a=x3.alley,o=n-t,s=r-i,c=Math.max(1,Math.round((o+a)/(x3.lotW+a))),l=Math.max(1,Math.round((s+a)/(x3.lotD+a))),u=(o-(c-1)*a)/c,d=(s-(l-1)*a)/l;for(let e=0;e<c;e++)for(let n=0;n<l;n++){let i=t+u/2+e*(u+a),o=r-d/2-n*(d+a),s=l===1||n<l/2?1:-1;re.push({cx:i,cz:o,w:u,d,out:s,zone:b3(y3(o)),down:Math.abs(i)<50&&b3(y3(o))===2})}}}let ae=[],M=h-10,oe=x3.outerRoads.map(([e,t])=>M-Y(e,t)),se=p[f.indexOf(0)]/2,N=c-2-se;oe.forEach(e=>{if(i){c8(_,0,e,(c+S3.width+10)*2,7,.02,`grain`,7);for(let t of[-1,1])O.push({sd:t,z:e,hw:3.5}),y(t,e,3.5)}else for(let t of[-1,1])c8(T3,t*(se+N/2),e,N,7,.02,`soft`,7),b(t,e,7)}),q.tracks=oe;let P=[],ce=(e,t,n,r)=>!P.some(i=>Math.abs(i.x-e)<(i.w+n)/2+3&&Math.abs(i.z-t)<(i.d+r)/2+3)&&Math.abs(e)-n/2>8&&!oe.some(e=>Math.abs(e-t)<r/2+5);if(i)for(let e=0;e<60;e++){let e=Y(-c+22,c-22),t=Y(M-16,-s*.8);if(ce(e,t,26,18)){P.push({x:e,z:t,w:26,d:18}),ae.push({cx:e,cz:t,w:26,d:18,out:1,zone:3,big:!0});break}}for(let e=0;e<50&&ae.length<13;e++){let e=Y(-c+14,c-14),t=Y(M-6,-s*.85+8),n=Y(10,14),r=Y(12,16);ce(e,t,n,r)&&(P.push({x:e,z:t,w:n,d:r}),ae.push({cx:e,cz:t,w:n,d:r,out:1,zone:3}))}let F=new Set,le=[];for(let e of i?yT:bT){let t=p6(e.z),n=t===3?ae.filter(t=>!F.has(t)&&!!t.big==(e.kind===`school`)):re.filter(e=>!F.has(e)&&e.zone===t&&e.w>8.5&&e.d>8.5);if(!n.length)continue;let r=p6(n);F.add(r),le.push({def:e,lot:r})}n3.length=0,r3.length=0;for(let e of[1,2,3].slice(0,A.rescues)){let t=e===3?ae.filter(e=>!F.has(e)&&!e.big):re.filter(t=>!F.has(t)&&t.zone===e);if(!t.length)continue;let n=p6(t);F.add(n);let r=n.cx,i=n.cz;for(let e=0;e<6;e++){let t=e/6*Math.PI*2+.3;o.crate.push([r+Math.cos(t)*2.6,.45,i+Math.sin(t)*2.6,.9,.9,.9,t])}let a=new W(new h1(1.1,1.1,16,10,1,!0),new sc({color:`#6fb8ff`,transparent:!0,opacity:.3,depthWrite:!1,blending:2}));a.position.set(r,8,i),q.world.add(a),n3.push({x:r,z:i,zone:e,beam:a,done:!1,seen:!1})}let ue=m6(le.filter(e=>e.def.part));d.forEach((e,t)=>{ue[t]&&(ue[t].part=e)});let de=a.house,fe=a.roof,I=a.brick,pe=!1;for(let e of re)if(!F.has(e)){if(!pe&&e.down&&Math.abs(e.cx)>15)pe=!0,_8(e.cx,e.cz);else if(e.zone===0&&J()<.5)e.empty=!0;else if(e.down){if(J()<.12){e.empty=!0;continue}let t=Y(4.5,a.shopMaxH),n=e.w-1.5,r=e.d-1.5,i=p6(I);if(J()<.5){let t=e.cx+Y(-n/3,n/3),i=e.cz-e.out*(r/2+1);o.dump.push([t,0,i,1,1,1]),l3(t,i,2,1.2)}if(J()<.6){let t=e.cx+Y(-n/3,n/3),i=e.cz+e.out*(r/2+1.6);o.can.push([t,0,i,1,1,1]),u3(t,i,.35)}J()<a.storeChance?(w8({x:e.cx,z:e.cz,w:n,d:r,h:t,col:i,out:e.out,kind:`store`,floor:`#a8a296`}),o.awn.push([e.cx,2.55,e.cz+e.out*(r/2+.7),n*.86,.18,1.4]),o.awnC.push(u8()),J()<.5&&x8(e.cx+n*.25,e.cz-e.out*r*.2)):(d8(e.cx,e.cz,n,r,t,i,null,null,e.out,!0),o.rim.push([e.cx,t+.25,e.cz+r/2,n,.5,.25],[e.cx,t+.25,e.cz-r/2,n,.5,.25],[e.cx+n/2,t+.25,e.cz,.25,.5,r],[e.cx-n/2,t+.25,e.cz,.25,.5,r]),J()<.7&&o.ac.push([e.cx+Y(-n/4,n/4),t+.4,e.cz+Y(-r/4,r/4),1.3,.8,1.1]))}else{if(J()<.2){J()<.7?b8(e.cx+Y(-3,3),e.cz+Y(-3,3),Y(.9,1.4)):e.empty=!0;continue}let t=Math.min(e.w-2,i?Y(9,12):Y(7,11)),n=Math.min(e.d-2,Y(i?8:7,10)),r=e.cx+Y(-1,1),s=e.cz-e.out*Y(0,1.5),c=Y(2.9,3.6),l=p6(fe),u=p6(de),d=!1;J()<a.enterHouseChance?(w8({x:r,z:s,w:t,d:n,h:c,col:u,roof:`pyr`,roofCol:l,out:e.out,kind:`house`,floor:p6([`#8a6e4e`,`#9a7a56`,`#7a6a5a`])}),J()<.55&&x8(r-t*.25,s+n*.12)):d=d8(r,s,t,n,c,u,`pyr`,l,e.out).kit,J()<.5&&!d&&o.chim.push([r+t*.25,c+1.4,s-e.out*n*.15,.7,2,.7]);let f=r+t*.22;if(i&&e.w-t>5.4){let n=r+(J()<.5?-1:1)*(t/2+2.3),i=s+e.out*.4;d8(n,i,4.4,5,2.8,u,`pyr`,l,e.out,!1,!0),o.gdoor.push([n,1.05,i+e.out*2.53,3.4,2,.08]),f=n}else if(J()<.45&&!d){let i=r+t*.22,a=s+e.out*(n/2+.95);o.porch.push([i,.12,a,3.2,.24,1.9]),o.proof.push([i,2.55,a,3.5,.14,2.1]),o.proofC.push(l);for(let t of[-1,1])o.ppost.push([i+t*1.45,1.3,a+e.out*.8,.16,2.4,.16])}let p=s+e.out*n/2+(f===r+t*.22?0:e.out*.6),m=e.cz+e.out*(e.d/2+1.5);{let t=m-e.out*.6;o.mbox.push([f+1.8,0,t,1,1,1,e.out>0?0:Math.PI]),J()<.45&&(o.can.push([f-1.9,0,t,.85,.85,.85]),u3(f-1.9,t,.3))}Math.abs(m-p)>.5&&c8(`#aca89e`,f,(p+m)/2,f===r+t*.22?2.4:3.6,Math.abs(m-p),0);for(let i of[-1,1]){let a=Y(.7,1.2);o.bush.push([r+i*(t/2-.7),.45*a,s+e.out*(n/2+.8),a,a*.8,a]),o.bushC.push(p6([`#4f7a3a`,`#5d8a44`,`#3f6a35`]))}i&&S8(e,r,s,t,n)}}f.forEach((e,t)=>{for(let n=-22;n>g[g.length-1];n-=Y(9,16)){if(g.some(e=>Math.abs(e-n)<8)||J()>.45)continue;let r=J()<.5?-1:1;h8(e+r*(p[t]/2-1.5),n,J()<.2?Y(-.5,.5):r>0?0:Math.PI)}}),g.forEach(e=>{for(let t=-84;t<84;t+=Y(10,16)){if(f.some(e=>Math.abs(e-t)<8)||J()>.35)continue;let n=J()<.5?-1:1;h8(t,e+n*2.6,Math.PI/2+(J()<.2?Y(-.5,.5):0))}});for(let e=M;e>-A.exitDist+30;e-=Y(18,30))J()<.55&&h8(Y(-3,3),e,Y(-.8,.8)+(J()<.5?0:Math.PI));let me=[],he=[];if(i){for(let e of ae)if(!F.has(e)){if(J()<.55){let t=e.cx,n=e.cz;for(let[e,r]of[[-3,-2.5],[3,-2.5],[-3,2.5],[3,2.5]])Z.ready||g8(X,`#6a5a4a`,t+e,1.4,n+r,.3,2.8,.3),u3(t+e,n+r,.3);if(Z.ready){let e=Tb(`shelter`,()=>new W);e.name=`shelter`,e.position.set(t,0,n),q.world.add(e)}else{let e=new W(E6,w6(`#7a3a2e`));e.scale.set(8.4,2.4,6.4),e.position.set(t,2.8,n),e.castShadow=!0,q.world.add(e),c8(`#b8b2a4`,t,n,7,6,.01);for(let e of[-1,1])o.play.push([t+e*1.4,.4,n,1,.8,2.6]),o.playC.push(`#8a6a44`)}}else w8({x:e.cx,z:e.cz,w:7,d:5,h:2.9,col:`#b8a890`,out:1,kind:`house`,floor:`#a8a296`})}let e=(e,t,n)=>{for(let r=0;r<30;r++){let r=Y(-c+14,c-14),i=Y(M-8,-s*.82);if(ce(r,i,e,t)){P.push({x:r,z:i,w:e,d:t}),n(r,i);return}}};for(let t=0;t<2;t++)e(24,24,(e,t)=>{let n=new W(new m1(10,24,0,Math.PI/2),w6(`#b48a5a`));n.rotation.x=-Math.PI/2,n.rotation.z=Math.PI*.75,n.position.set(e,.012,t+7),n.receiveShadow=!0,q.world.add(n);let r=new W(new m1(4.6,4),w6(`#7fa55e`));r.rotation.x=-Math.PI/2,r.position.set(e,.02,t),q.world.add(r);for(let[n,r]of[[0,6.5],[4.6,2],[0,-2.6],[-4.6,2]])o.line.push([e+n,.06,t+r-2,.6,.12,.6]);o.fence.push([e,1.5,t+8.6,8,3,.12]),o.fenceC.push(`#9aa0a6`),l3(e,t+8.6,8,.2)});for(let t=0;t<2;t++)e(34,22,(e,t)=>{c8(`#92bb6a`,e,t,32,20,.008);for(let[n,r,i,a]of[[0,-10,32,.15],[0,10,32,.15],[-16,0,.15,20],[16,0,.15,20],[0,0,.15,20]])o.line.push([e+n,.03,t+r,i,.02,a]);for(let n of[-1,1]){o.fence.push([e+n*16.4,1,t,.12,2,5]),o.fenceC.push(`#e8e4da`);for(let r of[-2.5,2.5])u3(e+n*16.4,t+r,.15)}});for(let t=0;t<2;t++)e(12,12,(e,t)=>{if(c8(`#8a6a4a`,e,t,11,11,.012),Z.ready){let n=Tb(`playset`,()=>new W);n.name=`playset`,n.position.set(e,0,t),q.world.add(n)}else o.play.push([e-2,1.2,t-2,2,.2,2],[e-2,.6,t-2,2,1.2,.2],[e-.2,.7,t-2,2.6,.15,1]),o.playC.push(`#d84a3a`,`#3a6ad8`,`#e8c43a`);for(let n of[-2,2])Z.ready||(o.play.push([e+n,1.3,t+2.5,.15,2.6,.15]),o.playC.push(`#4a7ad8`)),u3(e+n,t+2.5,.2);Z.ready||(o.play.push([e,2.6,t+2.5,4.2,.15,.15]),o.playC.push(`#4a7ad8`)),l3(e-2,t-2,2,2)});for(let e=0;e<70;e++){let e=Y(-c+6,c-6),t=Y(M,-s*.82);if(Math.abs(e)<9)continue;let n=1+Math.floor(J()*4);for(let r=0;r<n;r++){let n=e+Y(-5,5),r=t+Y(-5,5);!g3(n,r)&&!oe.some(e=>Math.abs(e-r)<5)&&ce(n,r,1,1)&&b8(n,r,Y(.9,1.4))}}for(let e=0;e<10;e++){let e=Y(-c+10,c-10),t=Y(M,-s*.82),n=Y(12,30),r=J()<.5?n:2,i=J()<.5?2:n;c8(`#c4beb0`,e,t,r,i,.006),k.push({x:e,z:t,w:r,d:i})}}else{for(let e of ae)if(!F.has(e)&&(J()<.5?d8(e.cx,e.cz,e.w*.8,e.d*.8,Y(5,6.5),`#9c3b2f`,`prism`,`#4a4a4a`,1,!1,!1,!0):J()<.6?w8({x:e.cx,z:e.cz,w:e.w*.65,d:e.d*.6,h:3.2,col:p6(de),roof:`pyr`,roofCol:p6(fe),out:1,kind:`house`}):d8(e.cx,e.cz,e.w*.6,e.d*.6,3.2,p6(de),`pyr`,p6(fe)),J()<.6)){let t=e.cx+e.w*.7,n=e.cz;g8(new h1(1.8,1.8,9,10),`#b8bcc0`,t,4.5,n),u3(t,n,1.8)}for(let t=0;t<26;t++){let t=Y(-c+12,c-12),n=Y(M-4,-s+30),r=Y(16,34),i=Y(14,28);if(Math.abs(t)-r/2<7)continue;let a=!e&&oe.some(e=>Math.abs(e-n)<i/2+4.5),l=a?{corn:[],rail:[],post:[],hay:[]}:o,u=a?[]:me,d=p6([`#b5a45a`,`#7f9a4b`,`#a98c55`,`#93a85c`]);a||c8(d,t,n,r,i,.005,`soft`,8);let f=J()<.45;for(let e=-i/2+1.5;e<i/2;e+=3)(f?l.corn:u).push(f?[t,.75,n+e,r-1,1.5,.7]:[t,.08,n+e,r-1,.16,.6]);if(J()<.55){for(let e of[.45,.85])l.rail.push([t,e,n-i/2,r,.08,.08],[t,e,n+i/2,r,.08,.08],[t-r/2,e,n,.08,.08,i],[t+r/2,e,n,.08,.08,i]);for(let e=-r/2;e<=r/2;e+=3)l.post.push([t+e,.55,n-i/2,.16,1.1,.16],[t+e,.55,n+i/2,.16,1.1,.16]);for(let e=-i/2;e<=i/2;e+=3)l.post.push([t-r/2,.55,n+e,.16,1.1,.16],[t+r/2,.55,n+e,.16,1.1,.16])}for(let e=0;e<3;e++)J()<.6&&l.hay.push([t+Y(-r/3,r/3),.7,n+Y(-i/3,i/3),1,1,1,Y(0,3)])}for(let e=0,t=0;e<30&&t<2;e++){let e=Y(-c+12,c-12),n=Y(M-10,-s*.85);ce(e,n,4,4)&&(P.push({x:e,z:n,w:4,d:4}),y8(e,n),t++)}for(let e=0;e<70;e++){let e=Y(-c+6,c-6),t=Y(M,-s+4);if(Math.abs(e)<9)continue;let n=2+Math.floor(J()*5);for(let r=0;r<n;r++){let n=e+Y(-5,5),r=t+Y(-5,5);!g3(n,r)&&!oe.some(e=>Math.abs(e-r)<5)&&he.push([n,r])}}}for(let e=0;e<18;e++)he.push([Y(-c+4,c-4),Y(4,16)]);for(let e=16;e>-s-16;e-=5)he.push([-c-2+Y(-1,1),e]),he.push([c+2+Y(-1,1),e]);for(let e=-c;e<c;e+=5)he.push([e,-s-16+Y(-1,1)]);let L=[],ge=[];for(let[e,t]of he){let n=Y(.8,1.3);L.push([e,2.2*n,t,2.4*n,3.4*n,2.4*n]),ge.push([e,.6,t,.5,1.2,.5]),Math.abs(e)<A.halfW&&u3(e,t,.8*n)}for(let e=0;e<2200;e++){let e=Y(-c,c),t=Y(14,-s+4);if(b3(y3(t))===2||Math.abs(e)<7||g3(e,t)||t>h&&(f.some((t,n)=>Math.abs(t-e)<p[n]/2+2.2)||g.some(e=>Math.abs(e-t)<6.6))||oe.some(e=>Math.abs(e-t)<4))continue;let n=Y(.5,1.1);o.tuft.push([e,.25*n,t,n,n,n,Y(0,3)]),o.tuftC.push(p6([`#5f8a3f`,`#6f9a45`,`#7a9a3a`,`#8aa04a`,`#56803a`]))}let R=new h1(.9,.9,14,10,1,!0);for(let e of le){let{def:t,lot:n}=e,r=n.zone===3,i=t.kind||(t.n===`Red barn`?`barn`:`store`),a=t.size?t.size[0]:Math.min(n.w-2,r?n.w*.85:12),o=t.size?t.size[1]:Math.min(n.d-2,r?n.d*.85:10),s=i===`school`?5:r?5.5:4.4;w8({x:n.cx,z:n.cz,w:a,d:o,h:s,col:t.c,roof:t.n===`Red barn`?`prism`:null,roofCol:`#4a4a4a`,out:n.out,kind:i,sign:t.s,floor:i===`barn`?`#7a6a4a`:i===`school`?`#b8b0a0`:`#a8a296`});let c=n.cx,l=n.cz,u=new W(R,new sc({color:`#ffd36b`,transparent:!0,opacity:.28,depthWrite:!1,blending:2}));u.position.set(c,7,l),q.world.add(u);let d=Tb(`crate`,()=>new W(X,w6(`#c08a3e`)));d.position.set(c,.5,l),d.castShadow=!0,q.world.add(d),T4.push({name:t.n,loot:t.loot,part:e.part,x:c,z:l,zone:n.zone,beam:u,crate:d,looted:!1,seen:!1})}let z=Y(-40,40)||12,_e=-s+6;if(i){c8(_,z*.5,_e-2,Math.abs(z)+70,30,.015,`grain`,7),k.push({x:z*.5,z:_e-2,w:Math.abs(z)+70,d:30});for(let e=-2;e<=2;e++){let t=z+e*5+(e>=0?6:-6);if(Math.abs(t)>c-4||J()<.25)continue;let n=_e-6;o.buses.push([t,0,n,1,1,1,0]),o.busC.push(p6([`#e8b62a`,`#e0a820`,`#d8b030`])),l3(t,n,2.8,9.2)}w8({x:z+(z>0?-24:24),z:_e-2,w:14,d:10,h:5,col:`#a8a89c`,out:1,kind:`store`,floor:`#8a8a84`})}else{{let e=Math.sign(z)||1,t=e*se,n=z+e*4;c8(T3,(t+n)/2,_e+2,Math.abs(n-t),6,.02,`soft`,6),k.push({x:(t+n)/2,z:_e+2,w:Math.abs(n-t),d:6})}w8({x:z+(z>0?16:-16),z:_e-4,w:12,d:9,h:3.4,col:`#e4dccb`,roof:`pyr`,roofCol:`#5b4a42`,out:1,kind:`house`});let t=z+(z>0?-18:18);!e&&Math.abs(t)-6<se+w3.barnRoadGap&&(t=z+(z>0?1:-1)*w3.barnBeyondHouse),d8(t,_e-6,12,16,6,`#9c3b2f`,`prism`,`#4a4a4a`,1,!1,!1,!0)}let ve=!e&&lE(n.vehicleName)?bx(n.vehicleName):null,ye=q.truck=ve?C8(ve.model,ve.paint,ve.len):C8(n.vehicle);ye.position.set(z,0,_e),q.world.add(ye);let be=ye.userData.len;l3(z,_e,2.9,be+.2);let xe=new cv(`#fff1c8`,0,34,.5,.5,0);xe.position.set(z,1.4,_e-be/2-.1),xe.target.position.set(z,0,_e-24),q.world.add(xe),q.world.add(xe.target),ye.userData.head=xe,ye.userData.x=z,ye.userData.z=_e;let Se=new W(new h1(1.4,1.4,30,12,1,!0),new sc({color:`#ff6a4a`,transparent:!0,opacity:.22,depthWrite:!1}));if(Se.position.set(z,15,_e),q.world.add(Se),q.wreck=null,r&&typeof r==`object`)sE(r);else if(r){let e=C8(r);e.position.set(5,0,12),e.rotation.y=.25,q.world.add(e),l3(5,12,3,e.userData.len)}let Ce=wT(t,c,s3.south,-s-s3.northPad,p[f.indexOf(0)]/2,O);{let e=0;for(let n of[s3.south+4,-s-s3.northPad-4])for(let r=0;r<S3.wrecks;r++,e++){let i=n=>{let r=Math.sin(t*3.1+e*17.3+n*5.7)*43758.5453;return r-Math.floor(r)};o.cars.push([(r-(S3.wrecks-1)/2)*2.6+(i(1)-.5)*1.2,0,n+(i(2)-.5)*5,1,1,1,i(3)*Math.PI*2]),o.carC.push(S3.wreckC[Math.floor(i(4)*S3.wreckC.length)])}}if(!e){let e=C3,n=(e,n)=>{let r=Math.sin(t*1.37+n*12.9898+e*78.233)*43758.5453;return r-Math.floor(r)},r=(t,n)=>!g3(t,n)&&!g3(t+1.2,n)&&!g3(t-1.2,n)&&!g3(t,n+1.2)&&!g3(t,n-1.2)&&Math.abs(t)>p[f.indexOf(0)]/2+e.roadPad&&!oe.some(t=>Math.abs(t-n)<3.5+e.roadPad)&&(n<h-4||!f.some((n,r)=>Math.abs(n-t)<p[r]/2+1+e.roadPad)&&!g.some(t=>Math.abs(t-n)<4.5+e.roadPad))&&!P.some(e=>Math.abs(e.x-t)<e.w/2+1.5&&Math.abs(e.z-n)<e.d/2+1.5)&&n<s3.south-3,a=(t,r,i)=>{let a=.85+n(i,3)*.5;n(i,4)<e.oakShare?(Ce.oakTrunks.push([t,.9*a,r,.35,1.8*a,.35]),Ce.oaks.push([t,2.6*a,r,2.3*a,2.1*a,2.3*a,n(i,5)*3]),Ce.oakC.push(S3.oakC[Math.floor(n(i,6)*S3.oakC.length)])):(Ce.trunks.push([t,.6,r,.5,1.2,.5]),Ce.pines.push([t,2.2*a,r,2.4*a,3.4*a,2.4*a]),Ce.pineC.push(S3.pineC[Math.floor(n(i,6)*S3.pineC.length)])),u3(t,r,.8*a)},o=0;for(let t=s3.south-4;t>-s-s3.northPad+2;t-=e.marginStep)for(let i of[-1,1]){if(o++,n(o,1)>e.marginKeep)continue;let s=i*(c-e.marginIn[0]-n(o,2)*(e.marginIn[1]-e.marginIn[0])),l=t+(n(o,7)-.5)*e.marginStep;r(s,l)&&a(s,l,o)}for(let t=0;t<e.open;t++){o++;let t=(n(o,1)*2-1)*(c-4),l=s3.south-4-n(o,2)*(s+s3.northPad);if(b3(y3(l))!==2||i)for(let i=0,s=1+Math.floor(n(o,8)*e.stand);i<s;i++){let e=t+(n(o*7+i,9)-.5)*7,s=l+(n(o*7+i,10)-.5)*7;r(e,s)&&a(e,s,o*7+i)}}}let we=c+S3.width+10,Te=(e,t,n=E3.treePad)=>Math.abs(e)<se+n||t<x+n&&t>S-n&&f.some((t,r)=>t!==0&&Math.abs(t-e)<p[r]/2+n)||g.some((r,i)=>Math.abs(r-t)<x3.crossWidth/2+n&&Math.abs(e)<(D(Math.sign(e),i)?we:c-E3.gateIn))||oe.some(r=>Math.abs(r-t)<3.5+n&&Math.abs(e)<(i?we:c-E3.gateIn))||k.some(r=>Math.abs(r.x-e)<r.w/2+n&&Math.abs(r.z-t)<r.d/2+n);if(!e){let e=(e,t)=>w4.some(n=>Math.abs(n.x-e)<n.w/2+C3.buildingPad&&Math.abs(n.z-t)<n.d/2+C3.buildingPad),t=(t,n)=>{for(let r=n.length-1;r>=0;r--)if(Te(n[r][0],n[r][2])||e(n[r][0],n[r][2])){d3(n[r][0],n[r][2]);for(let e of t)e.splice(r,1)}};t([L,ge],L),t([o.dtr,o.dcan,o.dcanC],o.dtr),t([Ce.trunks,Ce.pines,Ce.pineC],Ce.trunks),t([Ce.oakTrunks,Ce.oaks,Ce.oakC],Ce.oakTrunks),q.trees=[L,o.dtr,Ce.trunks,Ce.oakTrunks].flatMap(e=>e.map(e=>[e[0],e[2]]))}if(i3.length=0,!e&&m.LV>=CC.minStop){let e=eE({seed:t,L:s,W2:c,sub:i,onRoad:Te,fields:[me,o.corn],ground:[o.tuft,o.patch,o.litter,o.stain],groundCols:[o.tuftC,o.patchC,o.litterC,null]});if(e&&e.roll<CC.partChance){let t=T4.filter(e=>e.part);if(t.length){let n=t[Math.floor(e.roll/CC.partChance*t.length)];e.poi.part=n.part,n.part=null,n.takenBy=e.poi}}}Q(`canopy`,mT,``,L,{mat:tb,colors:L.map(()=>p6([`#3f6b3a`,`#355f34`,`#4a7440`,`#3a5f3e`])),cast:!0}),Q(`trunk`,X,`#5a4330`,ge,{cast:!0}),Q(`rows`,X,`#6c7a3a`,me,{recv:!0}),Q(`dash`,X,`#e8d98a`,v);let Ee=new m1(.5,9);Ee.rotateX(-Math.PI/2),Q(`patch`,Ee,`#ffffff`,o.patch,{colors:o.patchC,recv:!0}),Q(`tuft`,new g1(.22,.55,4),`#ffffff`,o.tuft,{colors:o.tuftC}),Q(`pole`,X,`#4a4d52`,o.pole,{cast:!0}),Q(`arm`,X,`#4a4d52`,o.arm),Q(`lamp`,X,``,o.lamp,{mat:p4}),Q(`post`,X,`#7a6247`,o.post,{cast:!0}),Q(`rail`,X,`#8a7052`,o.rail);let et=new h1(.7,.7,1.3,10);et.rotateZ(Math.PI/2),Q(`hay`,et,`#d4b35e`,o.hay,{cast:!0}),Q(`crate`,X,`#9a7448`,o.crate,{cast:!0}),Q(`chim`,X,`#7a4a3a`,o.chim,{cast:!0}),Q(`porch`,X,`#a89c88`,o.porch,{recv:!0}),Q(`proof`,X,`#ffffff`,o.proof,{colors:o.proofC,cast:!0}),Q(`ppost`,X,`#e8e2d4`,o.ppost,{cast:!0}),Q(`ac`,X,`#9aa0a6`,o.ac,{cast:!0}),Q(`rim`,X,`#5a4a40`,o.rim,{cast:!0}),Q(`cross`,X,i6,o.cross);let tt=new m1(.5,8);tt.rotateX(-Math.PI/2),Q(`stain`,tt,`#2c2d30`,o.stain),Q(`dtr`,X,`#5a4330`,o.dtr,{cast:!0}),Q(`dcan`,fT,``,o.dcan,{mat:tb,colors:o.dcanC,cast:!0,recv:!0}),Q(`corn`,X,`#7c9a3c`,o.corn,{cast:!0,recv:!0}),Q(`fence`,X,`#ffffff`,o.fence,{colors:o.fenceC,cast:!0}),Q(`gdoor`,X,`#d8d4c8`,o.gdoor),Q(`line`,X,i6,o.line),Q(`play`,X,`#ffffff`,o.play,{colors:o.playC,cast:!0}),Q(`win`,X,`#2e3742`,o.win),Q(`lit`,X,``,o.lit,{mat:p4}),Q(`door`,X,`#5a3b28`,o.door),Q(`awn`,X,`#ffffff`,o.awn,{colors:o.awnC,cast:!0}),Q(`bush`,new y1(.7,0),`#ffffff`,o.bush,{colors:o.bushC,cast:!0}),Q(`cars`,_T(),``,o.cars,{mat:nb,colors:o.carC,cast:!0}),Q(`hyd`,sT,``,o.hyd,{mat:tb,cast:!0}),Q(`can`,cT,``,o.can,{mat:tb,cast:!0}),Q(`mbox`,lT,``,o.mbox,{mat:tb,cast:!0}),Q(`dump`,uT,``,o.dump,{mat:tb,cast:!0}),Q(`ppole`,dT,``,o.ppole,{mat:tb,cast:!0});let nt=new lu(.35,.25);if(nt.rotateX(-Math.PI/2),Q(`litter`,nt,`#ffffff`,o.litter,{colors:o.litterC}),o.wires.length){let e=new xc;e.setAttribute(`position`,new pc(o.wires,3)),q.world.add(new i1(e,new y_({color:`#1e1e20`})))}if(Q(`buses`,vT(),``,o.buses,{mat:nb,colors:o.busC,cast:!0}),!i&&!e){let e=e=>{let r=Math.sin(t*12.9898+n.name.length*78.233+e*37.719)*43758.5453;return r-Math.floor(r)},r=re.filter(e=>e.empty&&!e.down&&e.zone<=e6.maxZone&&e.w>=e6.minW&&e.d>=e6.minD);r.length&&e(1)<e6.chance&&v8(r[Math.floor(e(2)*r.length)])}Q(`epine`,mT,``,Ce.pines,{mat:tb,colors:Ce.pineC}),Q(`etrunk`,X,`#5a4330`,Ce.trunks),Q(`eoakT`,X,`#5a4330`,Ce.oakTrunks),Q(`eoak`,fT,``,Ce.oaks,{mat:tb,colors:Ce.oakC}),Q(`erock`,pT,``,Ce.rocks,{mat:tb,colors:Ce.rockC,cast:!0}),gE(),d6(Math.random)}var bE=()=>function(e,t){i(n.roster,JSON.stringify(e)),i(n.pick,t)}(m.roster,m.chosen);function xE(e){let n=t(`roster`);n.innerHTML=``;for(let e in l){let t=l[e],r=m.roster.includes(e),i=document.createElement(`button`);i.type=`button`;let a=document.createElement(`i`);a.style.background=t.c;let o=document.createElement(`div`),s=document.createElement(`b`);s.textContent=t.n;let c=document.createElement(`span`);c.textContent=r?`Ready`:`Locked`,o.append(s,c),i.append(a,o),r||i.classList.add(`lock`),e===m.chosen&&i.classList.add(`on`),i.onclick=()=>{r&&(m.chosen=e,bE()),xE(e)},n.appendChild(i)}SE(e||m.chosen)}function SE(n){let r=l[n],i=m.roster.includes(n),a=t(`sdetail`);a.innerHTML=``;let o=document.createElement(`h3`);o.textContent=r.n;let s=document.createElement(`p`);s.textContent=i?r.d+(e?` Builds: `+T7[r.b].n+`.`:` Ability: ${r5[r.b].n}. ${r5[r.b].d}`):`Locked. Find this survivor during a run and get them out alive.`,a.append(o,s);let c=Object.keys(r.w).filter(e=>r.w[e]>0).map(e=>e5[e].n+(r.w[e]>1?` (level `+r.w[e]+`)`:``)).join(`, `);for(let[e,t]of[[`Starting weapon`,c||`Pistol`],[`Health`,A.hp+(r.hp||0)+d5.tough.per*D(`tough`)],[`Truck parts needed`,r.need||2],[`Status`,i?n===m.chosen?`Selected`:`Unlocked`:`Locked`]]){let n=document.createElement(`div`);n.className=`kv`;let r=document.createElement(`span`);r.textContent=String(e);let i=document.createElement(`b`);i.textContent=String(t),n.append(r,i),a.appendChild(n)}mx.color.set(l[i?n:m.chosen].c),t(`go`).disabled=!m.roster.includes(m.chosen)}function CE(){return e?Object.keys(d5).map(e=>({k:e,...d5[e]})):[...Object.keys(l5).map(e=>({k:e,...l5[e]})),...Object.keys(s5).filter(e=>s5[e].unlock).map(e=>({k:`card_`+e,n:`Card: ${s5[e].n}`,d:s5[e].d.replace(/^(Next map|Rest of the journey): /,``)+(s5[e].kind===`gold`?` (gold)`:``),max:1,cost:s5[e].unlock}))]}function wE(){let e=m.meta;t(`caps`).textContent=e.caps;let n=t(`caps1`);n&&(n.textContent=e.caps);let r=t(`shop`);r.innerHTML=``;for(let t of CE()){let n=t.k,i=D(n),a=t.cost*(i+1),o=document.createElement(`button`);o.type=`button`,o.dataset.k=n;let s=document.createElement(`b`);s.textContent=t.n;let l=document.createElement(`span`);l.textContent=t.d;let u=document.createElement(`i`);u.textContent=(t.max>1?`■`.repeat(i)+`□`.repeat(t.max-i)+`  `:``)+(i>=t.max?t.max>1?`Maxed`:`Unlocked`:`${a} tabs`),o.append(s,l,u),o.disabled=i>=t.max||e.caps<a,o.onclick=()=>{e.caps<a||i>=t.max||(e.caps-=a,e.lv[n]=i+1,c(e),wE())},r.appendChild(o)}}var TE=[{k:`gas`,n:`Gas station`,d:`Pick through the shelves: +8 scrap.`,scrap:8},{k:`camp`,n:`Camp by the road`,d:`Rest up. You and your crew heal 40%.`,heal:.4},{k:`hitch`,n:`Hitchhiker`,d:`A stranger joins your crew, but the stop brings company: the next map starts at +0.5 threat.`,threat:.5},{k:`wreck`,n:`Wreck on the shoulder`,d:`Loot the crash: a free level-up when you arrive, but you take 15% damage.`,hurt:.15},{k:`diner`,n:`Boarded-up diner`,d:`A quiet meal: heal 20% and +4 scrap.`,heal:.2,scrap:4}],EE={patch:`<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M12 10.5v6M9 13.5h6"/>`,hone:`<path d="M12 18V5M6.5 10.5 12 5l5.5 5.5"/><path d="M4 21h16"/>`,tune:`<path d="M15 3.5a5 5 0 0 0-4.6 6.9L3.8 17 7 20.2l6.6-6.6A5 5 0 0 0 20.5 9l-3.2 3.2-3-1-1-3z"/>`,shells:`<path d="M4 20V10l2-5 2 5v10zM10 20V10l2-5 2 5v10zM16 20V10l2-5 2 5v10z"/><path d="M4 16h4M10 16h4M16 16h4"/>`,thermos:`<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M9 7V3h6v4M7 12h10"/>`,boots:`<path d="M6 3h7v10l5 2.2a2.5 2.5 0 0 1 1.5 2.3V20H6z"/><path d="M6 17h13.5M9 6h4M9 9h4"/>`,scanner:`<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13"/>`,jerry:`<path d="M6 6h9l3 3v12H6z"/><path d="M9 3h4v3M9.5 11.5l5 5M14.5 11.5l-5 5"/>`,flare:`<circle cx="12" cy="12" r="2.6"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>`,spare:`<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5V9M12 15v5.5M3.5 12H9M15 12h5.5"/>`,radio:`<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V2M10 11h4M10 14h4M10 17h4"/>`,dice:`<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="8.5" cy="15.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/>`,cab:`<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>`,lock:`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>`,map:`<path d="M12 3 4 12l8 9 8-9z"/>`,now:`<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>`,gold:`<path d="M12 3l2.6 5.8 6.4.6-4.8 4.3 1.4 6.3L12 16.8 6.4 20l1.4-6.3L3 9.4l6.4-.6z"/>`},eD=(e,t=`ic`)=>`<svg class="${t}" viewBox="0 0 24 24">${EE[e]||EE.map}</svg>`,tD=()=>c5.slotsBase+D(`slot`),nD=e=>!s5[e].unlock||D(`card_`+e)>0,rD=e=>{let t=s5[e].cost;return Array.isArray(t)?t[Math.min(m.G.honed||0,t.length-1)]:t};function iD(e){let t=m.G,n=m.P;return s5[e].kind===`gold`&&t.gold[e]?!1:e===`hone`?(t.al||1)<i5.maxLevel:e===`patch`?n.hp<n.maxhp||g.some(e=>!e.dead&&e.hp<e.max):e!==`jerry`||t.need>1}function aD(){let e=Object.keys(s5).filter(e=>nD(e)&&!(s5[e].kind===`gold`&&m.G.gold[e])),t=[],n=e=>s5[e].kind===`gold`?c5.goldWeight+c5.goldWeightPerLevel*D(`gold`):1;for(;t.length<c5.hand&&e.length;){let r=e.reduce((e,t)=>e+n(t),0)*Math.random(),i=0;for(;i<e.length-1&&!((r-=n(e[i]))<=0);i++);t.push(e.splice(i,1)[0])}return t}function oD(){let e=m.G;e.hand=aD(),e.bought=[],e.rerolled=!1}function sD(e){let t=m.G;t.bought=t.bought.filter(t=>t!==e),t.scrap+=rD(e)}function cD(){let e=m.G,t=m.P;for(let n of e.bought){let r=s5[n];if(n===`patch`){t.hp=Math.min(t.maxhp,t.hp+t.maxhp*r.v);for(let e of g)e.dead||(e.hp=Math.min(e.max,e.hp+e.max*r.v))}else n===`hone`?(e.al=(e.al||1)+1,e.honed=(e.honed||0)+1,d9()):r.kind===`gold`?e.gold[n]=1:e.nextCards.push(n)}e.bought=[]}var lD={map:`Next map`,now:`Right now`,gold:`Whole journey`},uD=e=>{let t=e.replace(/^(Next map|Rest of the journey): /,``);return t.charAt(0).toUpperCase()+t.slice(1)};function dD(e,t,n=!1){let r=s5[e];t.className=`pc ${r.kind}${n?` mini`:``}`,t.dataset.k=e,t.innerHTML=`<span class="pc-cost">${rD(e)}<small>scrap</small></span><span class="pc-suit">${eD(r.kind)}</span><span class="pc-art">${eD(e)}</span><b>${r.n}</b>${n?``:`<span class="pc-d">${uD(r.d)}</span>`}<i class="pc-kind">${lD[r.kind]}</i>`}var fD=()=>c5.slotsBase+l5.slot.max,pD=``;function mD(){let e=m.G,n=tD(),r=e.bought.length,i=n-r,a=t(`wbtns`),o=e.hand.join();a.classList.toggle(`dealt`,o===pD),pD=o,t(`wscrap`).textContent=String(e.scrap),t(`wslots`).textContent=i>0?`${i} of ${n} free`:`slots full`,a.innerHTML=``,e.hand.forEach((t,n)=>{let r=e.bought.includes(t),o=document.createElement(`button`);dD(t,o),o.style.setProperty(`--i`,String(n)),o.classList.toggle(`in`,r),o.classList.toggle(`poor`,!r&&e.scrap<rD(t)),o.disabled=!r&&(i<=0||e.scrap<rD(t)||!iD(t)),o.onclick=()=>{o.disabled||(r?sD(t):function(e){let t=m.G;t.scrap-=rD(e),t.bought.push(e)}(t),mD())},a.appendChild(o)});let s=t(`wslotrow`);s.innerHTML=``;for(let t=0;t<fD();t++){let i=document.createElement(t<r?`button`:`div`);if(t<r){let n=e.bought[t];dD(n,i,!0),i.title=`Put it back`,i.onclick=()=>{sD(n),mD()}}else t<n?(i.className=`slot`,i.innerHTML=`<span>Empty slot</span>`):(i.className=`slot locked`,i.innerHTML=`${eD(`lock`)}<span>Locked</span><small>${l5.slot.n}<br>in the tabs shop</small>`);s.appendChild(i)}let c=Object.keys(e.gold||{}).filter(t=>e.gold[t]);t(`wgold`).textContent=c.length?`Gold cards in the truck: ${c.map(e=>s5[e].n).join(`, `)}`:``;let l=t(`wreroll`);l.classList.toggle(`hidden`,!D(`reroll`)),l.disabled=e.rerolled||e.bought.length>0,l.onclick=()=>{e.rerolled||e.bought.length||(e.rerolled=!0,e.hand=aD(),mD())}}var hD={gas:{go:e=>{m.G.scrap+=e.scrap}},camp:{go:e=>{let t=m.P;t.hp=Math.min(t.maxhp,t.hp+t.maxhp*e.heal);for(let t of g)t.dead||(t.hp=Math.min(t.max,t.hp+t.max*e.heal))}},hitch:{ok:()=>g.filter(e=>!e.dead&&!e.driver).length<T9(),go:e=>tS(e.threat)},wreck:{go:e=>{let t=m.P;dw(te(t.lvl)-t.xp),t.hp=Math.max(1,t.hp-t.maxhp*e.hurt)}},diner:{go:e=>{let t=m.P;t.hp=Math.min(t.maxhp,t.hp+t.maxhp*e.heal),m.G.scrap+=e.scrap}}},gD=null,_D=null;function vD(){let t=m.G,n=m.LV;if(e)return n===1&&!t.route?{title:`Crossroads: choose your road`,intro:`Rosie's signal is fading. Two roads lead out of Laramie.`,opts:Object.keys(lS).map(e=>({key:e,n:uS[e].n,d:uS[e].d,go:()=>eC(e)}))}:null;if(n+1===1&&!t.route)return{title:`Choose your road`,intro:`Three roads lead out of Rawlins. Whichever you take, it's ten stops to the end.`,opts:mS.map(e=>({key:e,n:pS[e].n,d:pS[e].d,go:()=>eC(e)}))};if(n+1===5&&t.route&&t.sw===null){let e=t.route,r=pS[e],i=[{key:`stay`,n:`Stay on the road to ${r.to}`,d:`Next: ${fS[r.stops[5]].name}.`,go:()=>{ES(gS(e)),t.sw=!1,t.route=e}}];for(let n of hS.filter(t=>t.from===e))i.push({key:n.via,n:`Switch: ${fS[n.via].name.replace(` (connector)`,``)}, toward ${pS[n.to].to}`,d:n.d,go:()=>{ES(gS(e,n)),t.sw=n,t.route=n.to}});return{title:`Crossroads: stay or switch`,intro:`${SS[n].name.split(` (`)[0]} is the crossroads. Stay on your road, or cut across to another.`,opts:i}}return null}function yD(){let e=m.G,t=m.LV,n=dS.pos,r=[...cS,...e.route?lS[e.route]:[]],i=t+1,a=new Set(SS.slice(0,t+1).map(e=>Object.keys(sS).find(t=>sS[t]===e))),o=(e,t,r)=>`<line x1="${n[e][0]}" y1="${n[e][1]}" x2="${n[t][0]}" y2="${n[t][1]}" stroke="${r?`#f2b33d`:`#5a5248`}" stroke-width="${r?3:2}" ${r?``:`stroke-dasharray="4 4"`}/>`,s=`<svg viewBox="0 0 330 128" xmlns="http://www.w3.org/2000/svg" font-family="Oswald,sans-serif" font-size="10">`;for(let[e,t]of dS.segs)s+=o(e,t,r.includes(e)&&r.includes(t));for(let t in n){let[r,o]=n[t],c=sS[t],l=a.has(t),u=SS[i]===c&&(i<2||e.route);s+=`<circle cx="${r}" cy="${o}" r="${u?8:6}" fill="${l?`#f2b33d`:`#26231f`}" stroke="${u?`#7fd8e8`:l?`#f2b33d`:`#7a7064`}" stroke-width="2"/>`,s+=`<text x="${r}" y="${o+(o<62?-13:20)}" text-anchor="middle" fill="${l||u?`#f4efe4`:`#9a9084`}">${c.name.split(`,`)[0].replace(` suburbs`,``)}</text>`}return(s+=`<text x="322" y="30" text-anchor="end" fill="#9a9084" font-size="9">Seattle</text><text x="322" y="104" text-anchor="end" fill="#9a9084" font-size="9">Mexico</text>`)+`</svg>`}function bD(t=null){if(e)return yD();let n=m.G,r=m.LV,i=xS.pos,a=n.path||SS.map(e=>e.id),o=e=>fS[e].name.split(/[,(]/)[0].replace(` suburbs`,``).replace(`Port of `,``).trim(),s=new Set;for(let e of mS){let t=pS[e].stops;for(let e=1;e<t.length;e++)s.add(t[e-1]+`>`+t[e])}for(let e of hS)s.add(pS[e.from].stops[4]+`>`+e.via),s.add(e.via+`>`+pS[e.to].stops[6]);let c=t||a,l=new Set,u=new Set;for(let e=1;e<c.length;e++)(e<=r?l:u).add(c[e-1]+`>`+c[e]);let d=!!n.route||!!t,f=`<svg viewBox="0 0 ${xS.w} ${xS.h}" xmlns="http://www.w3.org/2000/svg" font-family="Oswald,sans-serif" font-size="9">`;f+=`<text x="6" y="150" fill="#5f6f7a" font-size="9" letter-spacing="2" transform="rotate(-90 10 150)">PACIFIC</text>`,f+=`<line x1="100" y1="${xS.h-8}" x2="${xS.w}" y2="${xS.h-8}" stroke="#5a5248" stroke-dasharray="2 3"/><text x="${xS.w-4}" y="${xS.h-1}" text-anchor="end" fill="#7a7064" font-size="8" letter-spacing="1">MEXICO</text>`;for(let e of s){let[t,n]=e.split(`>`),r=l.has(e),a=u.has(e)&&d;f+=`<line x1="${i[t][0]}" y1="${i[t][1]}" x2="${i[n][0]}" y2="${i[n][1]}" stroke="${r?`#f2b33d`:a?`#7fd8e8`:`#4a443c`}" stroke-width="${r?3:a?2:1.5}" ${r?``:`stroke-dasharray="3 3"`}/>`}let p=new Set(c),h=a[r],g=d?c[r+1]:null;for(let e in i){let[t,n]=i[e],a=c.indexOf(e),s=p.has(e)&&a<=r,l=e===h,u=e===g,m=fS[e].stop===5,_=l||u?6:m||fS[e].stop===10?4.5:3;f+=`<circle cx="${t}" cy="${n}" r="${_}" fill="${s?`#f2b33d`:`#26231f`}" stroke="${u?`#7fd8e8`:s?`#f2b33d`:p.has(e)&&d?`#a89c8c`:`#5a5248`}" stroke-width="${u||l?2.5:1.5}"${m?` stroke-dasharray="2 1.5"`:``}/>`,(l||u||fS[e].stop===10||m&&d&&p.has(e)||e===`START`)&&(f+=e===`START`?`<text x="${t}" y="${n-9}" text-anchor="middle" fill="${l||u?`#f4efe4`:`#9a9084`}" font-size="${l?10:8.5}">${o(e)}</text>`:`<text x="${t+(t>250?-9:9)}" y="${n+3}" text-anchor="${t>250?`end`:`start`}" fill="${l||u?`#f4efe4`:`#9a9084`}" font-size="${l||u?10:8.5}">${o(e)}</text>`)}return f+`</svg>`}function xD(){let e=m.G;m.state=`pack`,_D=gD=null,e.choiceOpen=!1,oD(),t(`roadt`).textContent=`Setting out`,t(`roads`).textContent=`First stop: ${SS[0].name}. ${SS[0].sub}. The road west starts here.`,t(`atlas`).innerHTML=bD(),t(`rperk`).classList.add(`hidden`),t(`rroutes`).classList.add(`hidden`),t(`revbox`).classList.add(`hidden`),t(`roadgo`).textContent=`Road cards`,t(`roadgo`).disabled=!1,o9(`road`)}function SD(n){let r=m.LV,i=m.G;m.state=`road`,_D=gD=null,t(`revbox`).classList.remove(`hidden`),t(`roadgo`).textContent=e?`Drive on`:`Road cards`,!e&&!(n&&i.hand)&&oD();let a=vD();t(`roadt`).textContent=`Road stop after ${SS[r].name.split(` (`)[0]}`,t(`roads`).textContent=a?a.intro:`Next: ${SS[r+1].name}. ${SS[r+1].sub}.`,t(`atlas`).innerHTML=bD();let o=e?``:o5(m.G.vehicleName);t(`rperk`).textContent=o,t(`rperk`).classList.toggle(`hidden`,!o),o&&d9();let s=n?n.map(e=>TE.find(t=>t.k===e)).filter(Boolean):CD(m6(TE.filter(e=>!hD[e.k].ok||hD[e.k].ok()))).slice(0,3),c=t(`revents`);c.innerHTML=``;for(let e of s){let t=document.createElement(`button`);t.innerHTML=`<b>${e.n}</b><span>${e.d}</span>`,t.onclick=()=>{gD=e,[...c.children].forEach(e=>e.classList.toggle(`on`,e===t)),wD()},c.appendChild(t)}t(`rroutes`).classList.toggle(`hidden`,!a);let l=t(`rroute`);if(l.innerHTML=``,a){t(`rrt`).textContent=a.title;for(let e of a.opts){let n=document.createElement(`button`);n.dataset.k=e.key,n.innerHTML=`<b>${e.n}</b><span>${e.d}</span>`,n.onclick=()=>{_D=e,e.go(),[...l.children].forEach(e=>e.classList.toggle(`on`,e===n)),t(`roads`).textContent=`Next: ${SS[r+1].name}. ${SS[r+1].sub}.`,t(`atlas`).innerHTML=bD(),wD()},l.appendChild(n)}}i.choiceOpen=!!a,wD(),o9(`road`),iT(`road`,r,s.map(e=>e.k))}var CD=e=>a5(`camp`)?[...e.filter(e=>e.k===`camp`),...e.filter(e=>e.k!==`camp`)]:e;function wD(){t(`roadgo`).disabled=!(gD&&(!m.G.choiceOpen||_D))}function TD(){t(`roadgo`).disabled||(m.state===`pack`?(t(`deckt`).textContent=`Pack the truck`,t(`decks`).textContent=`First stop: ${SS[0].name}. Whatever scrap you don't spend comes with you.`,t(`deckgo`).textContent=`Head out`,mD(),o9(`deck`)):(hD[gD.k].go(gD),m.G.choiceOpen=!1,e?(iT(`map`,m.LV+1),o9(null),lO()):(m.state=`deck`,t(`deckt`).textContent=`Road cards`,t(`decks`).textContent=`Next: ${SS[m.LV+1].name}. Pick cards for the road ahead.`,t(`deckgo`).textContent=`Drive on`,mD(),o9(`deck`))))}function ED(){cD(),m.state===`pack`?(o9(null),iT(`map`,0),oO(0),m.state=`play`,o9(null)):(iT(`map`,m.LV+1),o9(null),lO())}var eO=e=>Object.fromEntries(Object.keys(e).map(e=>[e,0]));function tO(){if(e&&m.b9Seed)return m.b9Seed;let t=m.nextSeed??1+Math.floor(Math.random()*L.max);return m.nextSeed=null,t}var nO=new URLSearchParams(location.search).has(`dev`);function rO(n){m.curSeed=n,nO&&console.log(`[dev] journey seed`,n);let r=l[m.chosen]||l.drifter,i=A.hp+(r.hp||0)+d5.tough.per*D(`tough`);m.P={x:0,z:6,hp:i,maxhp:i,lvl:1,xp:0,face:Math.PI,walk:0,hurtT:0,bin:null},m.G={t:0,lt:0,kills:0,maxProg:0,maxZone:0,zonesTotal:0,escapes:0,unlocked:[],spawnAcc:0,parts:new Set,finale:!1,finT:0,ready:!1,queue:0,threat:0,cdT:{},wl:Object.assign({...eO(e5),pistol:1},r.w),arch:r,need:r.need||2,noise:0,scrap:d5.scav.per*D(`scav`)+(e?0:c5.startScrap),gold:{},nextCards:[],mapCards:[],hand:[],bought:[],leads:[],groanT:2,beatT:0,fullT:0,pl:e?Object.fromEntries(Object.keys(g9).filter(e=>!g9[e].post9).map(e=>[e,0])):eO(g9),cl:eO(m9),mmT:0,fadeT:0,near:[],shake:0,hordeT:oe.firstAt,hordeA:null,hordeShow:0,revived:!1,inv:0,al:1,acd:0,regenT:0,regenAmt:0,tune:1};let a=m.G;eC(`north`),a.route=null,a.sw=null,a.extraBase=0,a.nextBase=0,T(g),d9(),hx.torso.material.color.set(r.c),t(`needN`).textContent=a.need,px.visible=!0}function iO(t){oT(),rO(t),e?(oO(0),m.state=`play`,o9(null)):xD()}function aO(){let n=aT();if(!n||e)return!1;m.roster.includes(n.chosen)&&(m.chosen=n.chosen),rO(n.seed);let r=m.G,i=m.P;Object.assign(i,n.P),Object.assign(r,n.G),r.arch=l[n.chosen]||l.drifter,ES(n.G.path),r.route=n.G.route,r.sw=n.G.sw;for(let e of n.F)g.push({...e,x:0,z:h9.spawnZ,down:!1,downT:0,revive:0,dead:!1,g:null,face:0,walk:0,cd:h9.firstShot});return d9(),t(`needN`).textContent=r.need,n.phase===`road`?(oO(n.LV,!0),SD(n.cards)):(m.LV=n.LV-1,o9(null),lO()),!0}function oO(n,r=!1){let i=m.G,a=m.P;m.LV=n;for(let e of x)K.remove(e.m);for(let e of S)K.remove(e.m);let o=e?void 0:aE(n);yE(h6(m.curSeed,n),SS[n],e?n>0?SS[n-1].vehicle:void 0:o),Object.assign(i,{lt:0,maxProg:0,maxZone:0,parts:new Set,finale:!1,finT:0,ready:!1,leads:[],hordeT:oe.firstAt,hordeA:null,hordeShow:0,spawnAcc:0,noise:0}),i.extraBase=i.nextBase||0,i.nextBase=0,a.x=0,a.z=6,a.bin=null,a.face=Math.PI,nT(),uw();for(let e of[h,_,v,y,x,S,b,w,a7])T(e);y5();for(let e of C)e.dead=!0;T(C),E(g,e=>!e.dead&&!e.down),g.forEach((e,t)=>{e.g=_x(e.shirt||l[e.arch].c,l[e.arch].fw),e.x=(t-.5)*h9.spawnSpacing,e.z=h9.spawnZ,e.bin=null,e.ring=E9(),q.world.add(e.ring)}),rw();let s=new Set([m.chosen,...g.map(e=>e.arch)]),c=Object.keys(l).filter(e=>!s.has(e)),u=[...m6(c.filter(e=>!m.roster.includes(e))),...m6(c.filter(e=>m.roster.includes(e)))],d=m6(p.filter(e=>!g.some(t=>t.name===e)));if(e)n3.forEach((e,t)=>{u.length?(e.arch=u[t%u.length],e.name=d[t],e.done=!1,e.seen=!1,e.beam.visible=!0,e.g=_x(l[e.arch].c,l[e.arch].fw),e.g.position.set(e.x,0,e.z)):(e.done=!0,e.beam.visible=!1)});else{let e=g.filter(e=>!e.dead&&!e.generic&&!m.roster.includes(e.arch)).length,t=Math.max(0,f.maxPerJourney-i.unlocked.length-e),n=m6(c.filter(e=>!m.roster.includes(e))).slice(0,Math.min(f.lockedPerMap,t)),r=m6(n3.map((e,t)=>t)).slice(0,n.length);n3.forEach((e,t)=>{let i=r.indexOf(t);e.generic=i<0,e.arch=i<0?p6(Object.keys(l)):n[i],e.shirt=e.generic?p6(f.genericShirts):null,e.name=d[t],e.done=!1,e.seen=!1,e.beam.visible=!0,e.g=_x(e.shirt||l[e.arch].c,l[e.arch].fw),e.g.position.set(e.x,0,e.z)})}let D=T4.filter(e=>e.part);if(D.length){let e=p6(D);i.leads.push({part:e.part,poi:e,exact:!1,text:e.camp?`Radio: raiders took the ${e.part}. Their camp is in ${nC(e.zone)}.`:`Radio: someone left the ${e.part} out in ${nC(e.zone)}.`})}i.vehicleName=SS[n].vehicleName||`truck`,hC(e?`parts`:dC(SS[n].objective),h6(m.curSeed,n));let O=e?[]:function(){let e=m.G;return e.mapCards=e.nextCards||[],e.nextCards=[],e.mapCards.map(e=>s5[e].n)}();i.mapNeed=Math.max(1,i.need-p5(`jerry`)),t(`needN`).textContent=i.mapNeed,(i.pl.scanner||f5(`scanner`))&&mw(),e||function(){if(a5(`caches`))for(let e of e3)e.marked=!0}(),i.hordeT+=p5(`flare`),c9(),document.querySelectorAll(`#parts span`).forEach(e=>e.classList.remove(`got`)),t(`finale`).classList.add(`hidden`),t(`lvname`).textContent=`${SS[n].name} · stop ${n+1}/${SS.length}`,r||(s9((o?oE(o.loss,o.name)+` `:``)+`Head north. ${SS[n].goal}`+(O.length?` Cards: ${O.join(`, `)}.`:``)),aC()&&setTimeout(()=>s9(`Night: more of them, and they move faster. Stay in the light.`),3500))}function sO(){let n=m.G;(function(){for(let e=g.length-1;e>=0;e--)g[e].driver&&(g[e].ring&&q.world.remove(g[e].ring),g.splice(e,1))})(),function(e){let t=m.G;t.perk=e&&yx[e]?bx(e).perk:`none`,t.perkUsed=!1}(n.vehicleName),n.escapes++,n.zonesTotal+=n.maxZone+1;let r=g.filter(e=>!e.dead&&!e.down).filter(e=>!m.roster.includes(e.arch)&&!e.generic).slice(0,e?99:Math.max(0,f.maxPerJourney-n.unlocked.length));for(let e of r)m.roster.push(e.arch),n.unlocked.push(l[e.arch].n),s9(`${e.name} the ${l[e.arch].n} is now playable.`);if(bE(),m.LV>=SS.length-1)return fO(!0);m.state=`drive`,n.driveT=0,n.loaded=!1,px.visible=!1,t(`finale`).classList.add(`hidden`),t(`prompt`).classList.add(`hidden`),t(`barb`).classList.add(`hidden`);for(let e of g)e.dead||(e.g.visible=!1,e.ring.visible=!1);$(`engine`)}function cO(e){let n=m.G,r=m.P,i=q.truck;n.driveT+=e;let a=Math.min(de.maxSpeed,de.startSpeed+n.driveT*de.accel);i.position.z-=a*e,r.x=i.position.x,r.z=i.position.z+4,i.userData.head&&(i.userData.head.position.z=i.position.z-i.userData.len/2,i.userData.head.target.position.z=i.position.z-24),n.driveT>de.fadeAt&&(t(`fade`).style.opacity=`1`),n.driveT>de.loadAt&&!n.loaded&&(n.loaded=!0,r.hp=Math.min(r.maxhp,r.hp+r.maxhp*de.heal),SD())}function lO(){oO(m.LV+1),px.visible=!0,t(`lvt`).textContent=SS[m.LV].name,t(`lvs`).textContent=`Level ${m.LV+1}: ${SS[m.LV].sub}`;let e=t(`lvcard`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`),t(`fade`).style.opacity=`0`,m.state=`play`}var uO=e=>{let t=m.P,n=q.truck;return Math.hypot(t.x-n.userData.x,t.z-n.userData.z)<(e||(n.userData.len>ue.longOver?ue.nearLong:ue.nearShort))};function dO(){let e=m.G;if(m.state!==`play`||!uO())return;if(e.ready)return sO();if(e.finale)return;let n=yC();if(!n.ok){s9(n.msg+`.`);return}let r=bC(A.finaleSec);e.hold=r,e.finale=!0,e.finT=e.finLen=r.sec*(e.tune||1)*(f5(`tune`)?s5.tune.v:1),e.tune=1,s9(r.msg),uC(se.burst),e.shake=se.shake,$(`engine`),t(`finale`).classList.remove(`hidden`)}function fO(n,r=!1){let i=m.G,a=m.P;m.state=`end`,oT(),t(`endt`).textContent=n?`You got out.`:r?`Journey abandoned.`:`You died.`,t(`ends`).textContent=n?(SS[m.LV].end||`You made it out.`)+(e?` That is the end of this test journey.`:``):`${r?`Last seen`:`Killed`} in ${nC(b3(y3(a.z)))}, ${SS[m.LV].name}.`;let o=n?g.filter(e=>!e.dead&&!e.down):[],s=i.zonesTotal+(n?0:i.maxZone+1),l=n?o.length:g.filter(e=>!e.dead).length,u=e?Math.floor(i.kills/I.killsPer)+a.lvl*I.perLevel+s*I.perZone+i.escapes*I.perEscape+(n?I.winBonus:0):((m.LV+1)*fe.perStop+Math.floor(i.kills/fe.killsPer)+l*fe.perCompanion)*(n?fe.winMul:1)+Math.floor(i.scrap/fe.scrapPerTab),d=e?0:Math.floor(i.scrap/fe.scrapPerTab);m.meta.caps+=u,c(m.meta),wE(),t(`unl`).textContent=(e?`+${u} caps for upgrades.`:`+${u} tabs for upgrades`+(d?` (${d} from unspent scrap).`:`.`))+(i.unlocked.length?` New survivors unlocked: ${i.unlocked.join(`, `)}.`:``);let f=[[`Time`,p9(i.t)],[`Reached`,`${SS[m.LV].name} (stop ${m.LV+1})`],[`Route`,i.route?e?uS[i.route].n:pS[i.route].n+(i.sw?` (switched at the crossroads)`:``):`not chosen yet`],[`Level`,a.lvl],[`Kills`,i.kills],[`Escapes`,i.escapes],[`Survivors with you`,n?o.length:g.filter(e=>!e.dead).length],[`Playing as`,i.arch.n],[`Caps earned`,`+`+u],[`Seed`,m.curSeed]],p=t(`endstats`);p.innerHTML=``;for(let[e,t]of f){let n=document.createElement(`div`),r=document.createElement(`span`);r.textContent=String(e);let i=document.createElement(`b`);i.textContent=String(t),n.append(r,i),p.appendChild(n)}o9(`end`)}var pO=e=>`${e.G.route?pS[e.G.route].n:`Rawlins, WY`}, ${e.phase===`road`?`road stop after`:`stop `+(e.LV+1)+`,`} ${fS[e.G.path[e.LV]].name.split(` (`)[0]}`;function mO(){let e=aT();t(`bcont`).classList.toggle(`hidden`,!e),e&&(t(`contd`).textContent=pO(e))}function hO(e){if(m.menuScr=e,m.state=`menu`,m.G){nT(),uw(),m.G=null;for(let e of[h,_,v,y,b,a7,g])T(e);for(let e in lx)lx[e].im.count=0;x5.count=0,w5.count=0,S5.count=0,C5.count=0,i7.count=0,_5.count=0;for(let e of x)K.remove(e.m);for(let e of S)K.remove(e.m);T(x),T(S),m.LV=0,yE(m.menuSeed,SS[0])}m.P=m.P||{x:0,z:6},m.P.x=0,m.P.z=6,m.P.face=0,px.visible=e===`select`,xE(),wE(),t(`caps1`).textContent=m.meta.caps,mO(),o9(e)}function gO(){if(m.state!==`play`)return;let e=m.G,t=m.P,n=l9(),r=T7[n];if(e.scrap<r.cost){s9(`A ${r.n.toLowerCase()} costs ${r.cost} scrap. You have ${e.scrap}.`);return}if(w.length+C.length>=E7.maxPlaced){s9(`Eight builds is the limit. Older ones have to fall first.`);return}let i=Math.sin(t.face),a=Math.cos(t.face),o=t.x+i*E7.offset,s=t.z+a*E7.offset,c=Math.abs(a)>Math.abs(i),l=c?E7.wallLong:E7.wallThin,u=c?E7.wallThin:E7.wallLong;(r.wall?g3(o,s)||g3(o+l/2-.1,s+u/2-.1)||g3(o-l/2+.1,s-u/2+.1):g3(o,s))?s9(`No room for a ${r.n.toLowerCase()} here.`):(_O(n,o,s,{across:c}),e.scrap-=r.cost,$(`build`))}function _O(e,t,n,r={}){let i=T7[e],a=r.across??!0,o=a?E7.wallLong:E7.wallThin,s=a?E7.wallThin:E7.wallLong,c=!!i.wall,l=new ag,u=(e,t,n,r,i,a,o,s=X,c)=>{let u=new W(s,c||w6(e));return u.scale.set(t,n,r),u.position.set(i,a,o),u.castShadow=!0,l.add(u),u};if(e===`barricade`){for(let e=0;e<3;e++){let t=u([`#8a6a44`,`#7a5c3a`,`#96744c`][e],a?o:.3,.32,a?.3:s,a?0:(e-1)*.22,.3+e*.42,a?(e-1)*.22:0);t.rotation.y=(e-1)*.04}for(let e of[-1,1])u(`#5e4630`,.22,1.5,.22,a?e*(o/2-.3):0,.75,a?0:e*(s/2-.3))}else if(e===`fence`){for(let e of[-1,0,1])u(`#6b6f74`,.16,1.6,.16,a?e*(o/2-.2):0,.8,a?0:e*(s/2-.2));let e=new w1({color:`#9fd8ff`,emissive:`#3aa0ff`,emissiveIntensity:1.2});for(let t of[.45,.85,1.25])u(``,a?o-.2:.05,.05,a?.05:s-.2,0,t,0,X,e);u(`#d8b020`,.5,.4,.4,a?-o/2+.2:.4,.2,a?.4:-s/2+.2)}else if(e===`flare`){let e=new w1({color:`#ff5a3a`,emissive:`#ff3a1a`,emissiveIntensity:2.4}),t=u(`#b22a1e`,.12,.7,.12,0,.12,0);t.rotation.z=1.3,u(``,.16,.16,.16,.36,.2,0,X,e)}else if(e===`spikes`){u(`#5e4630`,2.6,.1,2.6,0,.05,0);let e=new g1(.09,.5,4);for(let t=0;t<4;t++)for(let n=0;n<4;n++)u(`#a8acb0`,1,1,1,-.95+t*.63,.32,-.95+n*.63,e)}else if(e===`aid`){u(`#e8e4da`,.9,.6,.7,0,.3,0),u(`#c8302a`,.5,.03,.14,0,.61,0),u(`#c8302a`,.14,.03,.5,0,.61,0);let e=new W(new x1(e9.aid.radius-.2,e9.aid.radius,40),new sc({color:`#7fe08a`,transparent:!0,opacity:.45,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.06,l.add(e)}else if(e===`trap`){u(`#3a3a3c`,.5,.08,.5,0,.04,0);let e=new g1(.06,.22,4);for(let t of[-1,1]){let n=new ag;n.position.set(0,.06,0),l.add(n);let r=new W(X,w6(`#8a8e92`));r.scale.set(1.1,.06,.08),r.position.z=t*.5,n.add(r);for(let r=0;r<6;r++){let i=new W(e,w6(`#b8bcc0`));i.position.set(-.45+r*.18,0,t*.42),i.rotation.x=t*-Math.PI/2,n.add(i)}(l.userData.jaws=l.userData.jaws||[]).push([n,t])}}if(l.position.set(t,0,n),q.world.add(l),c)w.push({k:e,x0:t-o/2,x1:t+o/2,z0:n-s/2,z1:n+s/2,x:t,z:n,hp:A.barHp*i.hpMul,m:l,shock:e===`fence`});else{let a=i.hp;C.push({k:e,x:t,z:n,hp:a,max:a,m:l,life:r.life??(i.life||0),ammo:e===`trap`?e9.trap.ammo:0,held:null,cd:0,fx:0,bin:_3(t,n),dead:!1,down:!1})}}function vO(){let e=C.shift();e&&(e.dead=!0,q.world.remove(e.m))}function yO(e){let t=m.G,n=m.P;for(let r=C.length-1;r>=0;r--){let i=C[r];i.cd-=e,i.fx-=e;for(let t of h){let n=Math.hypot(t.x-i.x,t.z-i.z);if(i.k===`spikes`){let n=e9.spikes;Math.abs(t.x-i.x)<n.half&&Math.abs(t.z-i.z)<n.half&&(t.hp-=n.dps*(i.pw||1)*e,t.slowT=n.slowTime,i.hp-=n.wear*e,Math.random()<e*3&&c7(t.x,.4,t.z,1,`#7a1d14`,2,1.5,.3,.7))}else i.k===`flare`?n<e9.flare.radius&&(t.hp-=e9.flare.dps*(i.pw||1)*e,Math.random()<e*4&&(t.hit=.08)):i.k!==`trap`&&n<t.r+.7&&(i.hp-=lx[t.type].dmg*tx.buildDamage*e)}if(i.k===`flare`&&(i.fx<=0&&(i.fx=.07,c7(i.x+.36,.3,i.z,2,Math.random()<.5?`#ff6a3a`:`#ffd27a`,1.2,3,.45,1)),t.noise+=e*e9.flare.noise),i.k===`aid`){let r=e9.aid;i.m.children[3].material.opacity=.3+.2*Math.sin(t.t*4),Math.hypot(n.x-i.x,n.z-i.z)<r.radius&&n.hp<n.maxhp&&(n.hp=Math.min(n.maxhp,n.hp+r.heal*(t.arch.med||1)*e),i.fx<=0&&(i.fx=.4,c7(n.x,1.6,n.z,2,`#7fe08a`,1,2,.5,.9)));for(let t of g)!t.dead&&!t.down&&Math.hypot(t.x-i.x,t.z-i.z)<r.radius&&(t.hp=Math.min(t.max,t.hp+r.heal*e))}if(i.k===`trap`){let n=e9.trap;if(i.held&&(i.held.hp<=0||!h.includes(i.held))&&(i.held=null),i.held&&(i.held.x=i.x,i.held.z=i.z,i.held.holdT=n.holdTime,i.held.hp-=n.holdDps*e),!i.held&&i.cd<=0&&i.ammo>0){for(let e of h)if(Math.hypot(e.x-i.x,e.z-i.z)<n.radius){i.held=e,i.ammo--,i.cd=n.rearm,e.hp-=n.snap+n.snapPerThreat*t.threat,e.hit=.15,t.shake=Math.max(t.shake,.15),$(`break`),c7(i.x,.5,i.z,8,`#7a1d14`,3,2,.4,1);break}}i.held&&i.cd<=0&&(i.held=null);let r=i.held||i.cd>0||i.ammo<=0;for(let[t,n]of i.m.userData.jaws)t.rotation.x+=((r?n*1.25:0)-t.rotation.x)*Math.min(1,e*18);i.ammo<=0&&!i.held&&i.cd<=0&&(i.hp=0)}i.life&&(i.life-=e,i.life<=0&&(i.hp=0)),i.hp<=0&&(i.dead=!0,c7(i.x,.6,i.z,10,i.k===`aid`?`#e8e4da`:`#8a6a44`,4,3,.6,1.2),q.world.remove(i.m),C.splice(r,1),i.k!==`flare`&&i.k!==`aid`&&i.k!==`trap`&&$(`break`))}}var bO=e=>e&&e.b||`barricade`,xO=()=>m.G&&m.G.al||1,SO=(e,t)=>r5[e].cd*i5.cdPerLevel**(t-1),CO=e=>1+i5.powerPerLevel*(e-1),wO=e=>1+i5.radiusPerLevel*(e-1);function TO(e,t,n,r,i){(function(){for(;C.length&&w.length+C.length>=E7.maxPlaced;)vO()})(),_O(e,t,n,{life:r}),C[C.length-1].pw=i}function EO(e,t,n,r,i,a=0){let o=r5[e],s=m.G,c=m.P,l=CO(r),u=wO(r),d=(1+i5.perThreat*s.threat)*l*(i?1:_9());if(e===`barricade`||e===`fence`){let r=o.radius*u,i=e===`fence`?`#7fd8ff`:`#f2e2b8`;for(let e of h){let i=e.x-t,a=e.z-n,s=Math.hypot(i,a);s>r+e.r||(x9(e,o.dmg*d),e.holdT=Math.max(e.holdT||0,o.stun),o.push&&s>.01&&e.type!==`brute`&&(e.kb=.2,e.kx=i/s*o.push,e.kz=a/s*o.push))}u7(t,n,r,i,!0,i5.ringLife),u7(t,n,r*.6,i,!0,i5.ringLife*.7),c7(t,.6,n,26,i,7,2,.4,1),$(e===`fence`?`build`:`break`),s.shake=Math.max(s.shake,.2)}else if(e===`flare`){let e=h.filter(e=>Math.hypot(e.x-t,e.z-n)<o.range*u),r=t+Math.sin(a)*o.range*.5,i=n+Math.cos(a)*o.range*.5,s=-1;for(let t of e){let n=0;for(let r of e)Math.hypot(r.x-t.x,r.z-t.z)<i5.flareCluster&&n++;n>s&&(s=n,r=t.x,i=t.z)}g3(r,i)&&(r=t,i=n),TO(`flare`,r,i,o.life*l,d),c7(r,.5,i,14,`#ff6a3a`,4,3,.5,1),$(`build`)}else if(e===`spikes`)TO(`spikes`,t,n,o.life*l,d),$(`build`);else if(e===`aid`){let e=o.heal*l;c.hp=Math.min(c.maxhp,c.hp+c.maxhp*e);for(let t of g)!t.dead&&!t.down&&(t.hp=Math.min(t.max,t.hp+t.max*e));s.regenT=o.regenT,s.regenAmt=o.regen*l,u7(t,n,3,`#7fe08a`,!0,i5.ringLife),c7(t,1.4,n,18,`#7fe08a`,3,4,.7,1),$(`med`)}else if(e===`trap`){let e=o.count+Math.floor((r-1)/2);for(let r=0;r<e;r++){let i=a+r/e*Math.PI*2,s=t+Math.sin(i)*o.spread,c=n+Math.cos(i)*o.spread;g3(s,c)||TO(`trap`,s,c,void 0,d)}$(`build`)}}function ek(){if(m.state!==`play`)return!1;let e=m.G,t=m.P;if(e.acd>0)return!1;let n=bO(e.arch),r=xO();return EO(n,t.x,t.z,r,!1,t.face),e.acd=SO(n,r),!0}function tk(e){let t=m.G,n=m.P;if(t.acd>0&&(t.acd-=e),t.regenT>0){t.regenT-=e,n.hp=Math.min(n.maxhp,n.hp+n.maxhp*t.regenAmt*e);for(let n of g)!n.dead&&!n.down&&(n.hp=Math.min(n.max,n.hp+n.max*t.regenAmt*e))}for(let t of g){if(t.dead||t.down||(t.acd=(t.acd??i5.crewCdMul*3)-e,t.acd>0))continue;let r=bO(l[t.arch]),i=0;for(let e of h)Math.hypot(e.x-t.x,e.z-t.z)<i5.crewTriggerRange&&i++;(r===`aid`?n.hp<n.maxhp*.6||g.some(e=>!e.dead&&!e.down&&e.hp<e.max*.6):i>=i5.crewTrigger)?(EO(r,t.x,t.z,1,!0,t.face||0),t.acd=SO(r,1)*i5.crewCdMul):t.acd=.5}}var nk=class extends S0{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ck(e)}),this.register(function(e){return new lk(e)}),this.register(function(e){return new vk(e)}),this.register(function(e){return new yk(e)}),this.register(function(e){return new bk(e)}),this.register(function(e){return new dk(e)}),this.register(function(e){return new fk(e)}),this.register(function(e){return new pk(e)}),this.register(function(e){return new mk(e)}),this.register(function(e){return new sk(e)}),this.register(function(e){return new hk(e)}),this.register(function(e){return new uk(e)}),this.register(function(e){return new _k(e)}),this.register(function(e){return new gk(e)}),this.register(function(e){return new ak(e)}),this.register(function(e){return new xk(e)}),this.register(function(e){return new Sk(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=gv.extractUrlBase(e);a=gv.resolveURL(t,this.path)}else a=gv.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new T0(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ck){try{a[ik.KHR_BINARY_GLTF]=new Ek(e)}catch(e){r&&r(e);return}i=JSON.parse(a[ik.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new TA(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case ik.KHR_MATERIALS_UNLIT:a[t]=new ok;break;case ik.KHR_DRACO_MESH_COMPRESSION:a[t]=new eA(i,this.dracoLoader);break;case ik.KHR_TEXTURE_TRANSFORM:a[t]=new tA;break;case ik.KHR_MESH_QUANTIZATION:a[t]=new nA;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function rk(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var ik={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ak=class{constructor(e){this.parser=e,this.name=ik.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new U(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],mr);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new hv(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new pv(s),o.distance=c;break;case`spot`:o=new cv(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),o.decay=2,_A(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ok=class{constructor(){this.name=ik.KHR_MATERIALS_UNLIT}getMaterialType(){return sc}extendParams(e,t,n){let r=[];e.color=new U(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],mr),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,pr))}return Promise.all(r)}},sk=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ck=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(i)}},lk=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion===void 0?0:r.dispersion,Promise.resolve()}},uk=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},dk=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new U(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],mr)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,pr)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},fk=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},pk=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new U().setRGB(o[0],o[1],o[2],mr),Promise.all(i)}},mk=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},hk=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new U().setRGB(o[0],o[1],o[2],mr),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,pr)),Promise.all(i)}},gk=class{constructor(e){this.parser=e,this.name=ik.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},_k=class{constructor(e){this.parser=e,this.name=ik.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:T1}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},vk=class{constructor(e){this.parser=e,this.name=ik.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},yk=class{constructor(e){this.parser=e,this.name=ik.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: WebP required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||=new Promise(function(e){let t=new Image;t.src=`data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA`,t.onload=t.onerror=function(){e(t.height===1)}}),this.isSupported}},bk=class{constructor(e){this.parser=e,this.name=ik.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: AVIF required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||=new Promise(function(e){let t=new Image;t.src=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=`,t.onload=t.onerror=function(){e(t.height===1)}}),this.isSupported}},xk=class{constructor(e){this.name=ik.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Sk=class{constructor(e){this.name=ik.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==oA.TRIANGLES&&e.mode!==oA.TRIANGLE_STRIP&&e.mode!==oA.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new H,n=new V,a=new la,s=new V(1,1,1),c=new v_(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new u_(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);fs.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ck=`glTF`,wk=12,Tk={JSON:0x4e4f534a,BIN:5130562},Ek=class{constructor(e){this.name=ik.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wk),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ck)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-wk,i=new DataView(e,wk),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Tk.JSON){let r=new Uint8Array(e,wk+a,t);this.content=n.decode(r)}else if(r===Tk.BIN){let n=wk+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},eA=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=ik.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=dA[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=dA[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=sA[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,mr,n)})})}},tA=class{constructor(){this.name=ik.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},nA=class{constructor(){this.name=ik.KHR_MESH_QUANTIZATION}},rA=class extends a0{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},iA=new la,aA=class extends rA{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return iA.fromArray(i).normalize().toArray(i),i}},oA={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sA={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cA={9728:ve,9729:xe,9984:ye,9985:Se,9986:be,9987:Ce},lA={33071:z,33648:_e,10497:R},uA={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dA={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},fA={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},pA={CUBICSPLINE:void 0,LINEAR:ir,STEP:rr},mA={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function hA(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new w1({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function gA(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function _A(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function vA(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function yA(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function bA(e){let t,n=e.extensions&&e.extensions[ik.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+xA(n.attributes):e.indices+`:`+xA(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+xA(e.targets[n]);return t}function xA(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function SA(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function CA(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var wA=new H,TA=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rk,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new ev(this.options.manager):new _v(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new T0(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return gA(i,a,r),_A(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ik.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(gv.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=uA[r.type],t=sA[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new uc(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=uA[r.type],o=sA[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new yg(f,u/s),t.cache.add(n,c)),p=new xg(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new uc(f,a,d);if(r.sparse!==void 0){let t=uA.SCALAR,n=sA[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new uc(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=cA[n.magFilter]||1006,t.minFilter=cA[n.minFilter]||1008,t.wrapS=lA[n.wrapS]||1e3,t.wrapT=lA[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ra(e);t.needsUpdate=!0,n(t)}),t.load(gv.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),_A(e,a),e.userData.mimeType=a.mimeType||CA(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[ik.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[ik.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[ik.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new o1,oc.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new y_,oc.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return w1}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[ik.KHR_MATERIALS_UNLIT]){let e=r[ik.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new U(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],mr),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,pr)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||mA.OPAQUE;if(l===mA.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===mA.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==sc&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==sc&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==sc){let e=i.emissiveFactor;o.emissive=new U().setRGB(e[0],e[1],e[2],mr)}return i.emissiveTexture!==void 0&&a!==sc&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,pr)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),_A(n,i),t.associations.set(n,{materials:e}),i.extensions&&gA(r,n,i),n})}createUniqueName(e){let t=ny.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[ik.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ej(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=bA(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[ik.KHR_DRACO_MESH_COMPRESSION]?i(o):ej(new xc,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?hA(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===oA.TRIANGLES||u.mode===oA.TRIANGLE_STRIP||u.mode===oA.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new i_(l,f):new W(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===oA.TRIANGLE_STRIP?d.geometry=l6(d.geometry,1):u.mode===oA.TRIANGLE_FAN&&(d.geometry=l6(d.geometry,2));else if(u.mode===oA.LINES)d=new i1(l,f);else if(u.mode===oA.LINE_STRIP)d=new e1(l,f);else if(u.mode===oA.LINE_LOOP)d=new a1(l,f);else if(u.mode===oA.POINTS)d=new d1(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&yA(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),_A(d,i),u.extensions&&gA(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&gA(r,c[0],i),c[0];let l=new ag;i.extensions&&gA(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new xl(ai.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new xu(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_A(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new H;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new l_(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],r=e[1],a=e[2],o=e[3],s=e[4],c=[];for(let e=0,i=t.length;e<i;e++){let i=t[e],l=r[e],u=a[e],d=o[e],f=s[e];if(i===void 0)continue;i.updateMatrix&&i.updateMatrix();let p=n._createAnimationTracks(i,l,u,d,f);if(p)for(let e=0;e<p.length;e++)c.push(p[e])}return new _0(i,void 0,c)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,wA)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new a_:t.length>1?new ag:t.length===1?t[0]:new fs)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),_A(o,i),i.extensions&&gA(n,o,i),i.matrix!==void 0){let e=new H;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);return r.associations.has(o)||r.associations.set(o,{}),r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ag;n.name&&(i.name=r.createUniqueName(n.name)),_A(i,n),n.extensions&&gA(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof oc||e instanceof ra)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;switch(fA[i.path]===fA.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o),fA[i.path]){case fA.weights:c=f0;break;case fA.rotation:c=m0;break;case fA.position:case fA.scale:c=g0;break;default:c=n.itemSize===1?f0:g0}let l=r.interpolation===void 0?ir:pA[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+fA[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=SA(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof m0?aA:rA)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function EA(e,t,n){let r=t.attributes,i=new fa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=SA(sA[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=SA(sA[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ro;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function ej(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=dA[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return gi.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gi.workingColorSpace}" not supported.`),_A(e,t),EA(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:vA(e,t.targets,n)})}function tj(e){let t=new Map,n=new Map,r=e.clone();return nj(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function nj(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)nj(e.children[r],t.children[r],n)}function rj(e,t,n,r){let i=new o_(new Uint16Array(e,t,n*r*4),n,r,dt,it);return i.minFilter=i.magFilter=ve,i.generateMipmaps=!1,i.needsUpdate=!0,i}var ij=`
attribute float _vat;
attribute vec3 aFrame;
uniform sampler2D vatPos;
vec3 vatFetch(sampler2D t) {
  ivec2 a = ivec2(int(_vat + 0.5), int(aFrame.x)), b = ivec2(int(_vat + 0.5), int(aFrame.y));
  return mix(texelFetch(t, a, 0).xyz, texelFetch(t, b, 0).xyz, aFrame.z);
}`,aj=e=>t=>{t.uniforms.vatPos={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>`+ij).replace(`#include <begin_vertex>`,`vec3 transformed = vatFetch(vatPos);`)},oj=class{info;meshes=[];frames=[];materials=[];constructor(e,t,n,r){this.info=e,e.variants.forEach((e,i)=>{let a=rj(n,e.posOffset,e.vertices,e.frames),o=t[i];if(!o.getAttribute(`_vat`))throw Error(`crowd variant ${e.name} has no _vat attribute`);let s=new u_(new Float32Array(r*3),3);s.setUsage(yr),o.setAttribute(`aFrame`,s);let c=pb({patch:aj(a),cacheKey:`-vat`}),l=new bh({depthPacking:fr});l.onBeforeCompile=aj(a),l.customProgramCacheKey=()=>`lro-vat-depth`;let u=new v_(o,c,r);u.customDepthMaterial=l,u.instanceMatrix.setUsage(yr),u.instanceColor=new u_(new Float32Array(r*3).fill(1),3),u.instanceColor.setUsage(yr),u.frustumCulled=!1,u.count=0,u.name=e.name,this.meshes.push(u),this.frames.push(s),this.materials.push(c)})}frameOf(e,t,n){let r=t*e.fps;r=e.loop?(r%e.frames+e.frames)%e.frames:Math.min(r,e.frames-1);let i=Math.floor(r),a=e.loop?(i+1)%e.frames:Math.min(i+1,e.frames-1);return n[0]=e.start+i,n[1]=e.start+a,n[2]=r-i,n}},sj=class{root;mat;mixer;actions={};current=null;last={x:NaN,z:NaN};constructor(e,t,n){this.root=e,this.mat=n,this.mixer=new ay(e);for(let e of t)this.actions[e.name]=this.mixer.clipAction(e);for(let e of[`death`,`hit`,`downed`])this.actions[e]&&(this.actions[e].setLoop(er,1),this.actions[e].clampWhenFinished=!0);this.play(`idle`,0)}play(e,t=.2){let n=this.actions[e]??this.actions.idle;return!n||n===this.current?n:(n.reset().play(),this.current&&this.current.crossFadeTo(n,t,!1),this.current=n)}move(e,t,n,r){let i=n>0&&Number.isFinite(this.last.x)?Math.hypot(e-this.last.x,t-this.last.z)/n:0;if(this.last.x=e,this.last.z=t,r&&i>.3&&i<30){let e=i>(hb.walkSpeed+hb.runSpeed)/2;this.play(e?`run`:`walk`).timeScale=Math.min(1.6,i/(e?hb.runSpeed:hb.walkSpeed))}else this.play(`idle`)}},cj={ready:!1},lj=null,uj=null,dj=null,fj=[],pj=0,mj=null,hj=[],gj=new WeakMap,_j=0,vj=new Set,yj=new Set,bj=[];function xj(e){return Sj(dj,fj,e)}function Sj(e,t,n){let r=tj(e),i=pb({key:n,keyLum:pj});return r.traverse(e=>{let t=e;t.isMesh&&(t.material=i,t.castShadow=!0,t.receiveShadow=!0,t.frustumCulled=!1)}),r.scale.setScalar(hb.playerScale),new sj(r,t,i)}var Cj=null,wj=performance.now(),Tj=0;function Ej(){let e=performance.now();if(Tj=Math.min(.05,(e-wj)/1e3),wj=e,!cj.ready||!uj)return;let t=m.P,n=uj;n.mat.userData.key.value.copy(mx.color),m.state===`end`&&t&&t.hp<=0?n.play(`death`,.15):t&&n.move(t.x,t.z,Tj,m.state===`play`||m.state===`drive`),n.mixer.update(Tj)}function eM(e){if(cj.ready){{let t=e;Z.glow.value=gb.glow[0]+(gb.glow[1]-gb.glow[0])*t}for(let e of g){let t=e.g?.userData.rig;t&&!e.dead&&(e.down?(e.g.position.y=0,e.g.rotation.x=0,t.play(`downed`,.15)):t.move(e.x,e.z,Tj,m.state===`play`),t.mixer.update(Tj))}for(let e of n3){let t=e.g?.userData.rig;t&&!e.done&&(t.play(`idle`),t.mixer.update(Tj))}for(let e of h){if(!e.raider)continue;let t=e.g?.userData.rig;t&&(e.aimT>0||e.holdT>0?t.play(`idle`):t.move(e.x,e.z,Tj,m.state===`play`),t.mixer.update(Tj))}for(let e of TC){let t=e.g.userData.rig;t&&(t.play(`death`,.1),t.mixer.update(Tj))}}}var tM=new H,nM=new la,rM=new V,iM=new V,aM=new V(0,1,0),oM=[0,0,0];function sM(e,t){if(!cj.ready||!lj)return!1;let n=m.P,r=lj.info.clips,i=lj.meshes.length,a=Array(i).fill(0),o=lj.meshes[0].instanceMatrix.count,s=(e,t,n,i,s,c,l,u,d)=>{let f=a[e];f>=o||(a[e]++,tM.compose(rM.set(t,n,i),nM.setFromAxisAngle(aM,s),iM.setScalar(c)),lj.meshes[e].setMatrixAt(f,tM),lj.meshes[e].setColorAt(f,d),lj.frameOf(r[l],u,oM),lj.frames[e].setXYZ(f,oM[0],oM[1],oM[2]))};yj.clear();for(let t of h){if(t.raider)continue;yj.add(t);let r=gj.get(t);r||(r={v:_j++%i,t:_j*.37%3,clip:`shamble`},gj.set(t,r));let a=lx[t.type],o=Math.hypot(n.x-t.x,n.z-t.z)<hb.lungeRange*a.s?`lunge`:`shamble`;o!==r.clip&&(r.clip=o,r.t=0),r.t+=e*(o===`shamble`?Math.min(hb.shambleMax,Math.max(.6,t.sp/hb.shambleStride)):1);let c=a.s*hb.zombieScale*(t.hit>0?1.1:1);s(r.v,t.x,0,t.z,Math.atan2(n.x-t.x,n.z-t.z),c,o,r.t,t.hit>0?dx:t.wind>0?lM:uM(t.tint))}for(let e of vj)if(!yj.has(e)&&e.hp<=0&&bj.length<hb.corpseMax){let t=gj.get(e);bj.push({x:e.x,z:e.z,ry:Math.atan2(n.x-e.x,n.z-e.z),s:lx[e.type].s*hb.zombieScale,v:t?t.v:0,t:0,tint:uM(e.tint)})}[vj,yj]=[yj,vj],(m.state===`drive`||m.state===`menu`)&&(bj.length=0);let c=hb;for(let t=bj.length-1;t>=0;t--){let n=bj[t];if(n.t+=e,n.t>c.corpseLife+c.corpseFade){bj.splice(t,1);continue}let r=n.t>c.corpseLife?(n.t-c.corpseLife)/c.corpseFade*c.corpseSink:0;s(n.v,n.x,-r,n.z,n.ry,n.s,`death`,n.t,n.tint)}lj.meshes.forEach((e,t)=>{e.count=a[t],e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),lj.frames[t].needsUpdate=!0});let l=c.eyeGlow[0]+(c.eyeGlow[1]-c.eyeGlow[0])*t;for(let e of lj.materials)e.userData.glow.value=l;return!0}var cM=new Map,lM=new U(ix.flash).multiplyScalar(1.6);function uM(e){if(e instanceof U)return e;let t=cM.get(e);return t||cM.set(e,t=new U(e)),t}var dM=()=>{let e=m.G;return!!(e&&(e.finale||e.hordeA!==null||e.hordeShow>0||e.boss))};function fM(){let e=performance.now()/1e3*a2.menuOrbit.speed;if(m.menuScr===`select`){let e=a2.selectOrbit;h2.zoom!==a2.selectZoom&&(h2.zoom=a2.selectZoom,h2.updateProjectionMatrix());let t=performance.now()/1e3*e.speed,n=e.spot[0],r=e.spot[1];h2.position.set(n+e.x+Math.cos(t)*e.radius,e.y,r+e.z+Math.sin(t)*e.radius),h2.lookAt(n+e.at[0],e.at[1],r+e.at[2]),px.position.set(n,0,r),px.rotation.y=.4,hx.armR.rotation.x=-.3,hx.legL.rotation.x=0,hx.legR.rotation.x=0}else{let t=a2.menuOrbit;h2.zoom!==1&&(h2.zoom=1,h2.updateProjectionMatrix()),h2.position.set(Math.cos(e)*t.radius,t.height,t.z+Math.sin(e)*t.radius),h2.lookAt(0,0,t.z)}Ej(),_4(c2.menuTod),v4(0,a2.menuOrbit.z),n4(.016,!0,!1),u4()}function pM(e){if(!m.G)return fM();let n=m.G,r=m.P,i=q.truck;h2.zoom!==1&&(h2.zoom=1,h2.updateProjectionMatrix());let a=g2[_2.camMode];_4(iC()),v4(r.x,r.z),n4(e,m.state===`road`||m.state===`deck`,dM()),n.shake=Math.max(0,n.shake-e*a2.shakeDecay);let o=n.shake*n.shake*a2.shakeScale,s=(Math.random()-.5)*o,c=(Math.random()-.5)*o;h2.position.set(r.x+a.x+s,a.y,r.z+a.z+c),h2.lookAt(r.x+s,0,r.z+c);let u=Math.max(0,Math.min(1,(iC()-c2.duskFrom)/c2.duskSpan));if(Ej(),!sM(e,u)){let e={};for(let t in lx)e[t]=0;for(let t of h){if(t.raider)continue;let n=lx[t.type],i=e[t.type]++,a=n.s*(1+(t.hit>0?.25:0));n7.position.set(t.x,Math.abs(Math.sin(t.bob))*.12,t.z),n7.rotation.set(Math.sin(t.bob)*.08,Math.atan2(r.x-t.x,r.z-t.z),0),n7.scale.set(a,a,a),n7.updateMatrix(),n.im.setMatrixAt(i,n7.matrix),n.im.setColorAt(i,t.hit>0?dx:t.tint)}for(let t in lx){let n=lx[t].im;n.count=e[t],n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}}let d=performance.now()/1e3;_.forEach((e,t)=>{n7.position.set(e.x,.5+Math.sin(d*4+t)*.1,e.z),n7.rotation.set(0,d*2,0);let n=e.v>4?1.8:e.v>1?1.3:1;n7.scale.set(n,n,n),n7.updateMatrix(),x5.setMatrixAt(t,n7.matrix)}),x5.count=_.length,x5.instanceMatrix.needsUpdate=!0,b.forEach((e,t)=>{n7.position.set(e.x,.3,e.z),n7.rotation.set(d+t,d*1.3,0),n7.scale.set(1,1,1),n7.updateMatrix(),C5.setMatrixAt(t,n7.matrix)}),C5.count=b.length,C5.instanceMatrix.needsUpdate=!0,l7(e);for(let e of E4)e.upper.visible=r.bin!==e;{let e=n.hordeA===null?n.hordeShow>0?n.hordeLast:null:n.hordeA,i=t(`harrow`);if(e==null||m.state!==`play`)i.classList.add(`hidden`);else{i.classList.remove(`hidden`);let t=new V(r.x+Math.cos(e)*14,0,r.z+Math.sin(e)*14).project(h2),n=t.x,a=-t.y,o=Math.hypot(n,a)||1;n/=o,a/=o;let s=Math.min(innerWidth,innerHeight)*.38;i.style.left=innerWidth/2+n*s+`px`,i.style.top=innerHeight/2+a*s+`px`,i.style.transform=`translate(-50%,-50%) rotate(${Math.atan2(n,-a)}rad)`}}for(let t of r3)t.rotation.z+=e*1.2;p7(u,e,b2.QUAL===`high`),m7(u),i.userData.head&&(i.userData.head.intensity=n.ready?l2.headlight:0);for(let e of g){if(e.dead||!e.ring)continue;e.ring.position.set(e.x,.07,e.z),e.ring.material.color.set(e.down?`#ff5a4a`:`#8fe07a`);let t=e.down?1.3+Math.sin(d*8)*.15:1;e.ring.scale.set(t,1,t),e.ring.material.opacity=e.down?.5+e.revive/h9.reviveTime*.5:.7}for(let e of g){if(e.dead||!e.g)continue;let t=e.g.userData;e.g.position.set(e.x,e.down?.3:0,e.z),e.g.rotation.set(e.down?-Math.PI/2:0,e.face,0),t.legL.rotation.x=Math.sin(e.walk)*.6,t.legR.rotation.x=-Math.sin(e.walk)*.6,t.armL.rotation.x=-Math.sin(e.walk)*.5,t.armR.rotation.x=e.down?0:l[e.arch].fw===`melee`?-.6+Math.sin(d*3)*.2:-1.25,t.armR.rotation.z=0}lw(),eM(u);for(let e of n3)!e.done&&e.g&&(e.g.rotation.y=Math.atan2(r.x-e.x,r.z-e.z),e.g.userData.armR.rotation.z=2.6+Math.sin(d*6)*.35,e.beam.material.opacity=.22+Math.sin(d*3)*.08);v.forEach((e,t)=>{n7.position.set(e.x,.4+Math.sin(d*3+t)*.08,e.z),n7.rotation.set(0,d*1.5,0);let n=e.life<8&&Math.floor(d*6)%2?.01:1;n7.scale.set(n,n,n),n7.updateMatrix(),S5.setMatrixAt(t,n7.matrix)}),S5.count=v.length,S5.instanceMatrix.needsUpdate=!0,y.forEach((e,t)=>{n7.position.set(e.x,1.1,e.z),n7.rotation.set(0,Math.atan2(e.vx,e.vz),0),n7.scale.set(.6,.6,3.5),n7.updateMatrix(),w5.setMatrixAt(t,n7.matrix)}),w5.count=y.length,w5.instanceMatrix.needsUpdate=!0;for(let e of T4)e.looted||(e.camp||(e.crate.rotation.y=d),e.beam.material.opacity=.2+Math.sin(d*3)*.08);let f=E4.some(e=>r.x>e.x0&&r.x<e.x1&&r.z>e.z0&&r.z<e.z1);fb(p2,h2,r.x,r.z,f),u4(),mM(e)}function mM(n){let r=m.G,i=m.P;t(`hpt`).textContent=String(Math.ceil(i.hp)),t(`hpb`).firstChild.style.width=i.hp/i.maxhp*100+`%`,t(`lvl`).textContent=i.lvl,t(`xpb`).firstChild.style.width=i.xp/te(i.lvl)*100+`%`,t(`kills`).textContent=r.kills,t(`time`).textContent=p9(r.t);let a=b3(y3(i.z));t(`zone`).textContent=nC(a),t(`thv`).textContent=r.threat.toFixed(1),t(`prog`).firstChild.style.width=r.maxProg*100+`%`;let o=t(`prog`).querySelector(`b`);o||(o=document.createElement(`b`),t(`prog`).appendChild(o)),o.style.left=`calc(${y3(i.z)*100}% - 1px)`;let s=Math.min(4,r.maxZone+1),c=re.lvl[s]+m.LV*re.perStop;t(`warn`).textContent=s>r.maxZone&&i.lvl<c&&r.maxZone<4?`${nC(s)} ahead: level ${c}+`:``;let u=uO(),d=t(`prompt`),f=u&&!r.finale?yC():null;if(f?(d.textContent=e?f.ok?`Press E to start the truck`:`Truck needs ${r.mapNeed} of 3 parts (have ${r.parts.size})`:f.msg,d.classList.remove(`hidden`)):!u&&r.siphonAt&&!r.siphonAt.done?(d.textContent=`Siphoning fuel: ${Math.floor(r.siphonAt.fill/y4.siphon.sec*100)}%`,d.classList.remove(`hidden`)):u&&r.ready?(d.textContent=`Get in!`,d.classList.remove(`hidden`)):d.classList.add(`hidden`),t(`act`).classList.toggle(`hidden`,!(f&&f.ok)),t(`scrap`).textContent=r.scrap,e)t(`barb`).classList.toggle(`poor`,r.scrap<u9().cost);else{let e=Math.max(0,r.acd||0),n=SO(bO(r.arch),xO());t(`barb`).classList.toggle(`poor`,e>0),t(`barb`).style.setProperty(`--cd`,String(e/n))}if(t(`noiseb`).firstChild.style.width=Math.min(100,r.noise*9)+`%`,r.mmT-=n,r.mmT<=0){r.mmT=.2,_E();let e=t(`fol`);e.innerHTML=``;for(let t of g){if(t.dead)continue;let n=document.createElement(`div`);n.className=`fp`+(t.down?` down`:``);let r=document.createElement(`u`);r.style.background=t.shirt||l[t.arch].c;let i=document.createElement(`span`);i.textContent=t.down?`${t.name} down ${Math.ceil(t.downT)}s`:t.name;let a=document.createElement(`span`);a.className=`bar`;let o=document.createElement(`i`);o.style.width=(t.down?t.revive/h9.reviveTime:t.hp/t.max)*100+`%`,a.appendChild(o),n.append(r,i,a),e.appendChild(n)}}}var hM={},gM=null,_M=()=>gM,vM=50;function yM(e,n,r){addEventListener(`keydown`,e=>{hM[e.code]=!0,n(e)}),addEventListener(`keyup`,e=>{hM[e.code]=!1}),e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`)return;gM={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};let n=t(`joy`);n.style.left=e.clientX+`px`,n.style.top=e.clientY+`px`,n.classList.remove(`hidden`),r()}),addEventListener(`pointermove`,e=>{if(!gM||e.pointerId!==gM.id)return;let n=e.clientX-gM.x,r=e.clientY-gM.y,i=Math.hypot(n,r),a=vM;i>a&&(n=n/i*a,r=r/i*a),gM.dx=n/a,gM.dy=r/a,t(`knob`).style.transform=`translate(${n}px,${r}px)`});let i=e=>{gM&&e.pointerId===gM.id&&(gM=null,t(`joy`).classList.add(`hidden`),t(`knob`).style.transform=``)};addEventListener(`pointerup`,i),addEventListener(`pointercancel`,i)}var bM=new V,xM=new V;function SM(n){let r=m.G,i=m.P,a=q.truck;r.t+=n,r.lt+=n;let o=0,s=0;(hM.KeyW||hM.ArrowUp)&&(s+=1),(hM.KeyS||hM.ArrowDown)&&--s,(hM.KeyA||hM.ArrowLeft)&&--o,(hM.KeyD||hM.ArrowRight)&&(o+=1);let c=_M();c&&(o+=c.dx,s-=c.dy);let l=Math.hypot(o,s);l>1&&(o/=l,s/=l);let u=g2[_2.camMode];bM.set(-u.x,0,-u.z).normalize(),xM.set(-bM.z,0,bM.x);let d=x.some(e=>e.goo&&!e.acid&&(e.x-i.x)**2+(e.z-i.z)**2<e.R*e.R),f=t3.some(e=>i.x>e.x0&&i.x<e.x1&&i.z>e.z0&&i.z<e.z1),p=A.speed*(1+g9.speed.per*r.pl.speed)*(1+d5.cardio.per*D(`cardio`)+p5(`boots`))*(d?N.gooSlow:f?N.waterSlow:1),T=(bM.x*s+xM.x*o)*p,E=(bM.z*s+xM.z*o)*p;i.x+=T*n,i.z+=E*n,i.vx=T,i.vz=E,h3(i,N.radius),Math.abs(T)+Math.abs(E)>.1?(i.face=Math.atan2(T,E),i.walk+=n*11):i.walk*=.8,i.bin=E4.length?_3(i.x,i.z):null,px.position.set(i.x,0,i.z),px.rotation.y=i.face,hx.legL.rotation.x=Math.sin(i.walk)*.6,hx.legR.rotation.x=-Math.sin(i.walk)*.6,hx.armL.rotation.x=-Math.sin(i.walk)*.5,hx.armR.rotation.x=-1.25;let O=y3(i.z);O>r.maxProg&&(r.maxProg=O);let k=b3(r.maxProg);k>r.maxZone&&(r.maxZone=k,s9(`Entering ${nC(k)}. The horde thickens.`),uC(M.zoneBurstBase+k*M.zoneBurstPerZone));let ee=oC();r.threat=ee.th;let te=r.finale?rC():0,j=aS[tC()-1]*(aC()?M.nightDensity:1),ne=Math.min(A.maxZ*Math.min(M.capMaxMul,j),(A.capBase+A.capPerDensity*ee.dens)*j+(r.finale?M.finaleCapBase+M.finaleCapRamp*te:0));if(r.noise*=Math.exp(-M.noiseDecay*n),r.spawnAcc+=n*A.spawnPerSec*ee.dens*j*(r.finale?M.finaleRateBase+M.finaleRateRamp*te:1)*(1+Math.min(M.noiseRateMax,r.noise*M.noiseRate)),!r.finale&&r.lt>oe.minMapTime&&(r.hordeT-=n,r.hordeT<=oe.warnAt&&r.hordeA===null&&(r.hordeA=Math.random()*Math.PI*2,s9(`A horde is coming!`),$(`scream`)),r.hordeT<=0)){let e=Math.floor((oe.base+r.threat*oe.perThreat)*j);for(let t=0;t<e;t++)sC(cC(),lC()+Math.random()*M.hordeJitter,r.hordeA);r.hordeLast=r.hordeA,r.hordeA=null,r.hordeShow=oe.showFor,r.hordeT=Math.max(oe.nextFloor,Y(oe.nextMin,oe.nextMax)-r.threat*oe.nextPerThreat)}for(r.hordeShow>0&&(r.hordeShow-=n),r.groanT-=n,r.groanT<=0&&(r.groanT=me.groanMin+Math.random()*me.groanRand,h.length>me.groanMinZombies&&$(`groan`));r.spawnAcc>=1;)r.spawnAcc--,h.length<ne&&sC(cC(),lC()+Math.random()*M.ringJitter);let re=tx.gridCell,ie=m.zgrid=new Map;for(let e=0;e<h.length;e++){let t=h[e],n=o3(Math.floor(t.x/re),Math.floor(t.z/re));(ie.get(n)||ie.set(n,[]).get(n)).push(t)}let ae=0,se=g.filter(e=>!e.dead&&!e.down);for(let e=h.length-1;e>=0;e--){let t=h[e],a=lx[t.type];if(t.raider){iw(t,n);continue}let o=Math.hypot(i.x-t.x,i.z-t.z)||1;if(o>A.despawn&&!r.finale){h.splice(e,1);continue}if(t.rt=(t.rt||0)-n,t.rt<=0){t.rt=tx.retarget,t.tg=null;let e=o;for(let n of se){let r=Math.hypot(n.x-t.x,n.z-t.z);r<e&&(e=r,t.tg=n)}for(let n of C)if(n.k===`flare`){let r=Math.hypot(n.x-t.x,n.z-t.z);r<tx.flarePull&&r<e+tx.flarePullSlack&&(e=r,t.tg=n)}if(i3.length){let n=cw(t,e);n&&(t.tg=n)}}t.tg&&(t.tg.dead||t.tg.down)&&(t.tg=null);let s=t.tg?t.tg.x:i.x,c=t.tg?t.tg.z:i.z,l=s,u=c;if(E4.length){let e=_3(t.x,t.z),n=t.tg?t.tg.bin:i.bin;if(e!==n){let r=v3(t.x,t.z,e,s,c,n);l=r[0],u=r[1]}}let d=l-t.x,f=u-t.z,p=Math.hypot(d,f)||1,m=Math.hypot(s-t.x,c-t.z)||1;d/=p,f/=p;let g=d*t.sp,_=f*t.sp;if(t.slowT>0&&(t.slowT-=n,g*=tx.slowMul,_*=tx.slowMul),t.holdT>0&&(t.holdT-=n,g=0,_=0),t.type===`spitter`){let e=Ew(t,m,n);g*=e,_*=e}t.sideT>0&&(t.sideT-=n,g+=-f*t.side*t.sp*tx.sidestepMul,_+=d*t.side*t.sp*tx.sidestepMul),t.kb>0&&(t.kb-=n,g=t.kx,_=t.kz);let v=Math.floor(t.x/re),y=Math.floor(t.z/re);for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=ie.get(o3(v+e,y+n));if(r)for(let e of r){if(e===t)continue;let n=t.x-e.x,r=t.z-e.z,i=n*n+r*r,a=t.r+e.r;if(i<a*a&&i>1e-6){let e=Math.sqrt(i),t=(a-e)*tx.separation;g+=n/e*t,_+=r/e*t}}}t.x+=g*n,t.z+=_*n,h3(t,t.r),t.chk+=n,t.chk>tx.stuckCheck&&(Math.hypot(t.x-t.lx,t.z-t.lz)<t.sp*.5*tx.stuckFrac&&m>tx.stuckMinDist&&t.sideT<=0&&(t.side=Math.random()<.5?-1:1,t.sideT=tx.sidestepTime),t.lx=t.x,t.lz=t.z,t.chk=0),t.bob+=n*t.sp*2.2,t.hit>0&&(t.hit-=n);for(let e of w){let r=Math.max(e.x0,Math.min(t.x,e.x1)),i=Math.max(e.z0,Math.min(t.z,e.z1));Math.hypot(t.x-r,t.z-i)<t.r+tx.barContact&&(e.hp-=a.dmg*tx.buildDamage*n,e.shock&&(t.hp-=e9.shock.dps*n,Math.random()<n*5&&(t.hit=.08,c7(r,.9,i,2,`#9fd8ff`,3,2,.25,.8))))}t.type===`screamer`&&o<nx.range&&(t.scr=(t.scr||0)+n,t.scr>nx.warnAt&&(t.hit=.05),t.scr>nx.screamAt&&(t.scr=nx.cooldown,$(`scream`),s9(`A Screamer called the horde!`),uC(nx.burstBase+Math.floor(r.threat*nx.burstPerThreat)),r.noise+=nx.noise));let b=a.dmg*(1+A.dmgPerThreat*r.threat);o<t.r+N.contactPad&&(ae+=b),t.tg&&m<t.r+N.contactPad&&(t.tg.hp-=b*tx.crewDamage*n)}for(let e=w.length-1;e>=0;e--)w[e].hp<=0&&(c7(w[e].x,.8,w[e].z,14,`#8a6a44`,5,4,.7,1.4),q.world.remove(w[e].m),w.splice(e,1),$(`break`));if(yO(n),e||tk(n),nS(n),!e){ae+=tT(n);let e=ow(n);e&&r.inv<=0&&(i.hp-=e*m5(),$(`hurt`),r.shake=Math.min(N.shakeMax,r.shake+.3))}if(ae&&r.inv<=0&&(i.hp-=ae*n*m5(),i.hurtT=N.hurtFlash,r.shake=Math.min(N.shakeMax,r.shake+n*N.shakeRate),$(`hurt`)),i.hp<i.maxhp*N.lowHp&&(r.beatT-=n,r.beatT<=0&&(r.beatT=N.beatEvery,$(`beat`))),i.hurtT-=n,t(`hurt`).style.boxShadow=`inset 0 0 120px 40px rgba(200,30,20,${i.hurtT>0?.45:0})`,r.inv>0&&(r.inv-=n),i.hp<=0){let e=N.revive;if((D(`revive`)||f5(`spare`))&&!r.revived){r.revived=!0,i.hp=i.maxhp*e.hp,r.inv=e.invuln;for(let t of h){let n=t.x-i.x,r=t.z-i.z,a=Math.hypot(n,r);a<e.pushRadius&&a>.01&&(t.kb=e.pushTime,t.kx=n/a*e.pushSpeed,t.kz=r/a*e.pushSpeed)}s9(`Second chance! Get back up.`),c7(i.x,1,i.z,30,`#ffd36b`,6,6,.9,1.2),$(`level`)}else{i.hp=0,fO(!1);return}}for(let e of e3)!e.done&&Math.hypot(e.x-i.x,e.z-i.z)<ce.radius&&(e.done=!0,q.world.remove(e.m),vw(e));S9(n);for(let e=y.length-1;e>=0;e--){let t=y[e];t.x+=t.vx*n,t.z+=t.vz*n,t.life-=n;let r=t.life<=0||g3(t.x,t.z);if(!r){let e=[];for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=ie.get(o3(Math.floor(t.x/re)+n,Math.floor(t.z/re)+r));i&&e.push(...i)}for(let n of e)if(!(t.hitSet&&t.hitSet.has(n))&&(n.x-t.x)**2+(n.z-t.z)**2<(n.r+n5.hitPad)**2){if(x9(n,t.dmg),t.pierce>0)t.pierce--,(t.hitSet||=new Set).add(n);else{r=!0;break}}}r&&y.splice(e,1)}for(let e=x.length-1;e>=0;e--){let t=x[e];if(t.life-=n,t.goo?t.m.material.opacity=Math.min(.6,t.life*.3):(t.m.material.opacity=.4+Math.random()*.25,Math.random()<.6&&c7(t.x+(Math.random()-.5)*t.R*1.4,.2,t.z+(Math.random()-.5)*t.R*1.4,1,Math.random()<.5?`#ffb347`:`#ff6a2a`,.4,4,.45,1.1)),t.dps)for(let e of h)(e.x-t.x)**2+(e.z-t.z)**2<t.R*t.R&&(e.hp-=t.dps*n,e.hit=.06);t.life<=0&&(K.remove(t.m),x.splice(e,1))}for(let e=S.length-1;e>=0;e--){let t=S[e];t.t+=n;let r=t.t/(t.life||.16),a=t.R*(.6+r*.48);t.m.scale.set(a,1,a),t.m.position.set(t.fx??i.x,.1,t.fz??i.z),t.m.material.opacity=Math.max(0,.8-r*.8),r>1&&(K.remove(t.m),S.splice(e,1))}for(let e=h.length-1;e>=0;e--){let t=h[e];if(t.hp<=0){r.kills++,b5(t.x,t.z,t.type===`brute`?2.6:1.1),c7(t.x,1,t.z,t.type===`brute`?16:6,`#6e1a12`,4,3,.6,1.1);let n=lx[t.type].xp;_.length<P.gemCap?_.push({x:t.x,z:t.z,v:n,pull:!1}):dw(n),v.length<P.medCap&&Math.random()<(t.type===`brute`?A.medChanceBrute:A.medChance)*(1+(g9.medic.drop||0)*(r.pl.medic||0))&&v.push({x:t.x+.6,z:t.z,life:P.medLife});let i=t.raider?CC.scrap:t.type===`brute`?ax.bruteScrap:t.type===`bloater`?ax.bloaterScrap:+(Math.random()<A.scrapChance);for(let e=0;e<i&&b.length<P.scrapCap;e++)b.push({x:t.x+(Math.random()-.5),z:t.z+(Math.random()-.5),pull:!1});t.type===`bloater`&&C9(t.x,t.z),t.raider&&sw(t),h.splice(e,1)}}(r.pl.canteen||f5(`thermos`))&&i.hp>0&&(i.hp=Math.min(i.maxhp,i.hp+(g9.canteen.per*r.pl.canteen+p5(`thermos`))*n));let ue=g9.medic.per*(r.pl.medic||0);for(let e=v.length-1;e>=0;e--){let t=v[e];t.life-=n;let a=Math.hypot(i.x-t.x,i.z-t.z);if(ue&&i.hp<i.maxhp&&a<ue&&a>.01){let e=Math.max(P.pullMin,P.pullMax-a*P.pullFalloff)*n;t.x+=(i.x-t.x)/a*e,t.z+=(i.z-t.z)/a*e,t.life=Math.max(t.life,1)}if(a<P.medDist&&i.hp<i.maxhp){i.hp=Math.min(i.maxhp,i.hp+i.maxhp*A.medHeal*(r.arch.med||1));for(let e of g)!e.dead&&!e.down&&(e.hp=Math.min(e.max,e.hp+e.max*P.medCrewHeal));s9(`First aid kit`),$(`med`),v.splice(e,1)}else t.life<=0&&v.splice(e,1)}let de=A.magnet*(1+g9.magnet.per*r.pl.magnet)*(1+d5.pack.per*D(`pack`));for(let e=_.length-1;e>=0;e--){let t=_[e],a=i.x-t.x,o=i.z-t.z,s=Math.hypot(a,o);if(s<de&&(t.pull=!0),t.pull){let e=Math.max(P.pullMin,P.pullMax-s*P.pullFalloff)*n;t.x+=a/s*e,t.z+=o/s*e}s<P.pickupDist&&(dw(t.v*(1+g9.manual.per*(r.pl.manual||0))),_.splice(e,1),$(`gem`))}for(let e=b.length-1;e>=0;e--){let t=b[e],a=i.x-t.x,o=i.z-t.z,s=Math.hypot(a,o);if(s<de&&(t.pull=!0),t.pull){let e=Math.max(P.pullMin,P.pullMax-s*P.pullFalloff)*n;t.x+=a/s*e,t.z+=o/s*e}s<P.pickupDist&&(r.scrap++,b.splice(e,1),$(`scrap`))}for(let e of n3){if(e.done)continue;let t=Math.hypot(e.x-i.x,e.z-i.z);t<le.seen&&(e.seen=!0),t<le.joinDist&&(g.filter(e=>!e.dead&&!e.driver).length<T9()?eS(e):r.t-r.fullT>le.fullToastEvery&&(r.fullT=r.t,s9(`${e.name} wants to come, but you can only keep ${T9()} people alive.`)))}for(let e of T4)!e.seen&&Math.hypot(e.x-i.x,e.z-i.z)<F.seen&&(e.seen=!0),!e.looted&&Math.hypot(e.x-i.x,e.z-i.z)<F.radius&&(e.locked?e.warned||(e.warned=!0,s9(`Their stash is locked down. Clear out the raiders first.`)):_w(e));if(_C(n),cE(n),r.finale&&!r.ready){let e=r.hold||{label:`Hold out`,near:!1},i=e.near&&!uO(y4.roadblock.radius);if(i||(r.finT-=n),t(`finale`).textContent=i?`Back to the winch! ${Math.ceil(r.finT)}`:`${e.label}: ${Math.ceil(r.finT)}`,r.finT<=0){r.ready=!0,xC(),a.userData.lights.material.color.set(`#fff6c2`);let e=r.obj,n=r.vehicleName||`truck`,i=e&&e.key===`roadblock`?`The road is clear. Get in the ${n.toLowerCase()}!`:e&&e.key===`finale`?`The ${n.toLowerCase()} is here. Get aboard!`:`The ${n.toLowerCase()} is running. Get in!`;t(`finale`).textContent=i,s9(i)}}if(r.ready&&uO())return sO();r.queue>0&&m.state===`play`&&gw()}var CM=()=>{a4(o4()),m.G&&s9(i4())},wM=()=>{m.state===`play`&&(m.state=`pause`,o9(`pause`))};function TM(e){m.fpsOn=e,t(`fps`).classList.toggle(`hidden`,!m.stressTier&&!m.fpsOn)}var EM=new URLSearchParams(location.search).has(`dev`);function eN(){let e=t(`barb`);e.classList.remove(`nope`),e.offsetWidth,e.classList.add(`nope`)}e?m.b9Seed=parseInt(location.hash.slice(1),10)||0:location.hash&&history.replaceState(null,``,location.pathname+location.search),m.menuSeed=tO(),t(`buildlbl`).textContent=k(),function(){yM(f2,n=>{if(m.state===`lvlup`&&/Digit[123]/.test(n.code)){let e=t(`choices`).children[n.code.slice(5)-1];e&&e.click()}n.code===`KeyC`&&v2(),n.code===`KeyT`&&CM(),n.code===`KeyF`&&TM(!m.fpsOn),n.code===`KeyE`&&dO(),n.code===`KeyB`&&(e?gO():!ek()&&m.state===`play`&&eN()),n.code===`KeyM`&&f9(),(n.code===`KeyP`||n.code===`Escape`)&&(m.state===`play`?wM():m.state===`pause`&&(m.state=`play`,o9(null)))},()=>{m.state===`play`&&(t(`camb`).classList.remove(`hidden`),t(`barb`).classList.remove(`hidden`))}),t(`act`).onclick=dO,t(`camb`).onclick=v2,t(`muteb`).onclick=f9,t(`barb`).onpointerdown=t=>{t.preventDefault(),e?gO():!ek()&&m.state===`play`&&eN()};let r=()=>{t(`jconfirm`).classList.add(`hidden`),x7(),px.visible=!0,iO(tO())};t(`go`).onclick=()=>{if(!m.roster.includes(m.chosen))return;let e=aT();if(!e)return r();t(`jcd`).textContent=`Your journey ends: ${pO(e)}.`,t(`jconfirm`).classList.remove(`hidden`)},t(`jyes`).onclick=r,t(`jno`).onclick=()=>t(`jconfirm`).classList.add(`hidden`),t(`bcont`).onclick=()=>{x7(),px.visible=!0,aO()||(mO(),hO(`title`))},t(`tomenu`).onclick=()=>hO(`title`),t(`pmenu`).onclick=()=>hO(`title`),t(`bplay`).onclick=()=>{x7(),hO(`select`)},t(`bupg`).onclick=()=>hO(`upg`),t(`bhow`).onclick=()=>hO(`how`),t(`sback`).onclick=t(`uback`).onclick=t(`hback`).onclick=()=>hO(`title`),t(`pauseb`).onclick=wM,t(`breset`).onclick=()=>t(`confirm`).classList.remove(`hidden`),t(`cno`).onclick=()=>t(`confirm`).classList.add(`hidden`),t(`cyes`).onclick=()=>{(function(){for(let e of[n.roster,n.pick,n.meta,n.meta2,n.journey])a(e)})(),m.meta={caps:0,lv:{}},m.roster=[u],m.chosen=u,mx.color.set(l[u].c),xE(),wE(),t(`caps1`).textContent=`0`,t(`confirm`).classList.add(`hidden`),t(`breset`).textContent=`Save erased`,setTimeout(()=>{t(`breset`).textContent=`Reset save`},2500)},t(`bgfx`).textContent=`Graphics: `+(b2.QUAL===`high`?`High`:`Low`),t(`bgfx`).onclick=()=>{x2(b2.QUAL===`high`?`low`:`high`),location.reload()},t(`resume`).onclick=()=>{m.state=`play`,o9(null),m.G.stressBurst&&(m.G.stressBurst=!1,uC(Math.round(60*aS[m.stressTier-1])))},t(`btilt`).onclick=CM,t(`ptilt`).onclick=CM,a4(b2.TILT),t(`pstress`).onclick=()=>{m.stressTier=oS[(oS.indexOf(m.stressTier)+1)%oS.length],t(`pstress`).textContent=m.stressTier?`Stress test: stop ${m.stressTier} (×${rS[m.stressTier-1]} health, ×${aS[m.stressTier-1]} density)`:`Stress test: off`,TM(m.fpsOn),m.stressTier&&m.G&&(m.G.stressBurst=!0)},t(`quit`).onclick=()=>{m.state===`pause`&&fO(!1,!0)},t(`pskip`).onclick=()=>{m.state===`pause`&&(o9(null),m.state=`play`,m.G.queue=0,sO())},EM&&t(`pskip`).classList.remove(`hidden`),t(`again`).onclick=()=>{x7(),iO(tO())},t(`again2`).onclick=()=>hO(`select`),t(`roadgo`).onclick=TD,t(`deckgo`).onclick=ED}();var tN=0,nN=0,rN=0,iN=performance.now();function aN(e){let n=(e-iN)/1e3,r=Math.min(.05,n);iN=e,tN+=n,nN++,rN=Math.max(rN,n),tN>=1&&(t(`fps`).classList.contains(`hidden`)||(t(`fps`).textContent=`${Math.round(nN/tN)} fps · worst ${Math.round(rN*1e3)} ms · ${h.length} zombies · stop ${m.G?tC():`-`}`),rN=nN=tN=0),m.state===`play`?SM(r):m.state===`drive`&&cO(r),pM(m.state===`play`||m.state===`drive`?r:0),requestAnimationFrame(aN)}var oN=function(){if(e||o===`v2`)return 0;let t=m.meta.lv,n=0;for(let e of u5){let r=Math.min(t[e]||0,d5[e].max);for(let t=0;t<r;t++)n+=d5[e].cost*(t+1);delete t[e]}return m.meta.caps+=n,c(m.meta),n}();if(oN&&(t(`refund`).textContent=`Permanent stat upgrades are gone; road cards replace them. ${oN} tabs refunded.`),xE(),wE(),t(`caps1`).textContent=m.meta.caps,px.visible=!1,mO(),location.hostname.endsWith(`github.io`)){let e=document.createElement(`link`);e.rel=`manifest`,e.href=`manifest.webmanifest`,document.head.appendChild(e);let t=document.createElement(`link`);t.rel=`apple-touch-icon`,t.href=`icon-192.png`,document.head.appendChild(t),`serviceWorker`in navigator&&navigator.serviceWorker.getRegistrations().then(e=>e.forEach(e=>e.unregister())).catch(()=>{})}window.LRO={get state(){return m.state},proceed:()=>sO(),get LEVELS(){return SS},todK:()=>iC(),tier:()=>tC(),get TILT(){return b2.TILT},tiltAmt:()=>r4(),CFG:{...A,xpNeed:te},get ents(){return E4},treesInBuildings:()=>(q.trees||[]).filter(([e,t])=>w4.some(n=>Math.abs(n.x-e)<n.w/2&&Math.abs(n.z-t)<n.d/2)).length,get LV(){return m.LV},meta:()=>m.meta,get F(){return g},get rescues(){return n3},get bars(){return w},get builds(){return C},setArch:e=>{m.G.arch=l[e],d9()},place:()=>gO(),get G(){return m.G},get P(){return m.P},get Z(){return h},get pois(){return T4},get truck(){return q.truck},get roster(){return m.roster},get chosen(){return m.chosen},get stressTier(){return m.stressTier},buildLabel:k,get artReady(){return cj.ready},get buildings(){return w4},get exits(){return q.exits},get tracks(){return q.tracks},takePassive:e=>pw({k:e,w:0}),get meds(){return v},get fires(){return x},spawn:(e,t)=>sC(e,t),get camps(){return i3},cardOn:e=>f5(e),crewSlots:()=>T9(),renderCards:()=>mD(),setSeed:e=>{m.nextSeed=e},get seed(){return m.curSeed},get path(){return m.G&&m.G.path},slotFor:(e,t)=>wS(e,t),get obj(){return m.G&&m.G.obj},vehicleStatus:()=>yC(),tryTruck:()=>dO(),playMap:e=>{SS[m.LV]=TS(e,m.curSeed),oO(m.LV)},get wreck(){return q.wreck},get caches(){return e3},setVehicle:e=>{m.G.vehicleName=e},wreckTest:(e,t)=>sE({name:e,loss:t}),get vehReady(){return!!Z.pieces.veh_tow_truck},find:e=>{let t=q.world.getObjectByName(e);return t?[t.position.x,t.position.z]:null}},t(`loading`).textContent=`Loading…`,(Cj??=async function(){try{let e=new nk,[t,n,r,i,a,o,s,c,l,u,d]=await Promise.all([e.loadAsync(`assets/drifter.glb`),e.loadAsync(`assets/zombie_walker.glb`),e.loadAsync(`assets/raider.glb`),e.loadAsync(`assets/camp_kit.glb`),e.loadAsync(`assets/farm_kit.glb`),e.loadAsync(`assets/town_kit.glb`),e.loadAsync(`assets/landmarks.glb`),e.loadAsync(`assets/yard_kit.glb`),e.loadAsync(`assets/pickup.glb`),fetch(`assets/zombie_walker_vat.json`).then(e=>e.json()),fetch(`assets/zombie_walker_vat.bin`).then(e=>e.arrayBuffer())]);dj=t.scene,fj=t.animations,t.scene.traverse(e=>{let t=e;t.isMesh&&!pj&&(pj=vb(t.geometry))}),uj=xj(`#`+mx.color.getHexString());for(let e of px.children)e.visible=!1;px.add(uj.root),gx.make=(e,t)=>{let n=xj(t);for(let t of e.children)t.visible=!1;e.add(n.root),e.userData.rig=n},mj=r.scene,hj=r.animations,gx.raider=(e,t)=>{let n=Sj(mj,hj,t);for(let t of e.children)t.visible=!1;e.add(n.root),e.userData.rig=n};let f=u.variants.map(e=>{let t=null;if(n.scene.traverse(n=>{!t&&n.isMesh&&(n.name===e.name||n.parent?.name===e.name)&&(t=n.geometry)}),!t)throw Error(`no mesh `+e.name);return t});lj=new oj(u,f,d,Math.ceil((A.maxZ*1.6+hb.corpseMax)/f.length));for(let e of lj.meshes)e.castShadow=!0,K.add(e);for(let e in lx)lx[e].im.visible=!1;let p={};for(let e of[a,o,s,c,i])e.scene.traverse(e=>{e.isMesh&&(p[e.name]=e.geometry)});let m=null;l.scene.traverse(e=>{!m&&e.isMesh&&(m=e.geometry.clone())}),yb(p,m),x5.geometry=p.gem,x5.material=pb({glow:hb.gemGlow,cacheKey:`-gem`,surface:`kit`,cut:!1}),S5.geometry=p.medkit,S5.material=Z.mat,S5.castShadow=!0,C5.geometry=p.scrap,C5.material=Z.mat,C5.castShadow=!0,cj.ready=!0,e.loadAsync(`assets/vehicles.glb`).then(e=>e.scene.traverse(e=>{e.isMesh&&(Z.pieces[e.name]=e.geometry)})).catch(e=>console.info(`Vehicles not loaded; using the pickup.`,e))}catch(e){console.info(`Low-poly art not loaded; using the blockout.`,e)}}()).then(()=>{t(`loading`).textContent=``,yE(m.menuSeed,SS[0]),m.P={x:0,z:6},h2.position.set(34,46,40),h2.lookAt(0,0,6),p2.render(K,h2),requestAnimationFrame(aN)});