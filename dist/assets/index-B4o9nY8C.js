var vh=Object.defineProperty;var _h=(s,t,e)=>t in s?vh(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var L=(s,t,e)=>_h(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const xh={res:"426x240",crt:!0,steer:1},Mh={penalties:!0,collisions:!0},So={throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",handbrake:"ShiftLeft",ers:"Space"},wa={teamName:"Pixel Racing",driverName:"YOU",number:"07",primary:"#e63b2e",secondary:"#101018",accent:"#ffd447",pattern:"stripes"},yh={width:18,kerb:"redwhite",laps:3,theme:"daylight",tyre:"medium"},Aa={rookie:"ROOKIE",pro:"PRO",ace:"ACE"},Ra={daylight:"DAYLIGHT GP",sunset:"SUNSET DESERT",night:"NIGHT STREET",wet:"WET RAIN"},Sh={redwhite:"RED / WHITE",bluewhite:"BLUE / WHITE",yellowblack:"YELLOW / BLACK"},Eh={stripes:"CLASSIC STRIPES",swoop:"SIDEPOD SWOOP",twotone:"TWO-TONE SPLIT",block:"RETRO BLOCK"};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eo="169",bh=0,qo=1,Th=2,Cc=1,wh=2,Un=3,ei=0,Je=1,Pe=2,ti=0,Vi=1,Yo=2,$o=3,Ko=4,Ah=5,pi=100,Rh=101,Ch=102,Ph=103,Lh=104,Ih=200,Dh=201,Nh=202,Uh=203,Ca=204,Pa=205,Oh=206,Fh=207,kh=208,Bh=209,zh=210,Gh=211,Hh=212,Vh=213,Wh=214,La=0,Ia=1,Da=2,Yi=3,Na=4,Ua=5,Oa=6,Fa=7,bo=0,Xh=1,qh=2,Fn=0,Yh=1,$h=2,Kh=3,Zh=4,jh=5,Jh=6,Qh=7,Pc=300,$i=301,Ki=302,ka=303,Ba=304,br=306,Es=1e3,En=1001,za=1002,be=1003,td=1004,Ds=1005,gn=1006,Nr=1007,gi=1008,kn=1009,Lc=1010,Ic=1011,bs=1012,To=1013,Mi=1014,bn=1015,ws=1016,wo=1017,Ao=1018,Zi=1020,Dc=35902,Nc=1021,Uc=1022,_n=1023,Oc=1024,Fc=1025,Wi=1026,ji=1027,Ro=1028,Co=1029,kc=1030,Po=1031,Lo=1033,lr=33776,cr=33777,hr=33778,dr=33779,Ga=35840,Ha=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,$a=37808,Ka=37809,Za=37810,ja=37811,Ja=37812,Qa=37813,to=37814,eo=37815,no=37816,io=37817,so=37818,ro=37819,ao=37820,oo=37821,ur=36492,lo=36494,co=36495,Bc=36283,ho=36284,uo=36285,fo=36286,ed=3200,nd=3201,zc=0,id=1,Qn="",hn="srgb",Bn="srgb-linear",Io="display-p3",Tr="display-p3-linear",_r="linear",xe="srgb",xr="rec709",Mr="p3",Ei=7680,Zo=519,sd=512,rd=513,ad=514,Gc=515,od=516,ld=517,cd=518,hd=519,jo=35044,Jo="300 es",On=2e3,yr=2001;class Qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qo=1234567;const ys=Math.PI/180,Ts=180/Math.PI;function ts(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ze(s,t,e){return Math.max(t,Math.min(e,s))}function Do(s,t){return(s%t+t)%t}function dd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ud(s,t,e){return s!==t?(e-s)/(t-s):0}function Ss(s,t,e){return(1-e)*s+e*t}function fd(s,t,e,n){return Ss(s,t,1-Math.exp(-e*n))}function pd(s,t=1){return t-Math.abs(Do(s,t*2)-t)}function md(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function gd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function vd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function _d(s,t){return s+Math.random()*(t-s)}function xd(s){return s*(.5-Math.random())}function Md(s){s!==void 0&&(Qo=s);let t=Qo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yd(s){return s*ys}function Sd(s){return s*Ts}function Ed(s){return(s&s-1)===0&&s!==0}function bd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Td(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wd(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),g=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*g,o*c);break;case"YXY":s.set(l*g,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*g,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Re={DEG2RAD:ys,RAD2DEG:Ts,generateUUID:ts,clamp:ze,euclideanModulo:Do,mapLinear:dd,inverseLerp:ud,lerp:Ss,damp:fd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:vd,randFloat:_d,randFloatSpread:xd,seededRandom:Md,degToRad:yd,radToDeg:Sd,isPowerOfTwo:Ed,ceilPowerOfTwo:bd,floorPowerOfTwo:Td,setQuaternionFromProperEuler:wd,normalize:Ke,denormalize:zi};class ne{constructor(t=0,e=0){ne.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,r,a,o,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],g=n[5],m=n[8],v=i[0],u=i[3],p=i[6],M=i[1],x=i[4],b=i[7],P=i[2],T=i[5],w=i[8];return r[0]=a*v+o*M+l*P,r[3]=a*u+o*x+l*T,r[6]=a*p+o*b+l*w,r[1]=c*v+h*M+d*P,r[4]=c*u+h*x+d*T,r[7]=c*p+h*b+d*w,r[2]=f*v+g*M+m*P,r[5]=f*u+g*x+m*T,r[8]=f*p+g*b+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,g=c*r-a*l,m=e*d+n*f+i*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=g*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ur.makeScale(t,e)),this}rotate(t){return this.premultiply(Ur.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ur.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ur=new Jt;function Hc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ad(){const s=Sr("canvas");return s.style.display="block",s}const tl={};function fr(s){s in tl||(tl[s]=!0,console.warn(s))}function Rd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const el=new Jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nl=new Jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ds={[Bn]:{transfer:_r,primaries:xr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[hn]:{transfer:xe,primaries:xr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Tr]:{transfer:_r,primaries:Mr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(nl),fromReference:s=>s.applyMatrix3(el)},[Io]:{transfer:xe,primaries:Mr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(nl),fromReference:s=>s.applyMatrix3(el).convertLinearToSRGB()}},Ld=new Set([Bn,Tr]),ce={enabled:!0,_workingColorSpace:Bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ld.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=ds[t].toReference,i=ds[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return ds[s].primaries},getTransfer:function(s){return s===Qn?_r:ds[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(ds[t].luminanceCoefficients)}};function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Or(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bi;class Id{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Sr("canvas")),bi.width=t.width,bi.height=t.height;const n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Dd=0;class Vc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Fr(i[a].image)):r.push(Fr(i[a]))}else r=Fr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Fr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Id.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nd=0;class We extends Qi{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=En,i=En,r=gn,a=gi,o=_n,l=kn,c=We.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ts(),this.name="",this.source=new Vc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Pc;We.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,i=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],g=l[5],m=l[9],v=l[2],u=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-u)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+u)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,b=(g+1)/2,P=(p+1)/2,T=(h+f)/4,w=(d+v)/4,C=(m+u)/4;return x>b&&x>P?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=w/n):b>P?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=C/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=w/r,i=C/r),this.set(n,i,r,e),this}let M=Math.sqrt((u-m)*(u-m)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(u-m)/M,this.y=(d-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ud extends Qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Vc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Ud{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wc extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=be,this.minFilter=be,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Od extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=be,this.minFilter=be,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class As{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=r[a+0],g=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=g,t[e+2]=m,t[e+3]=v;return}if(d!==v||l!==f||c!==g||h!==m){let u=1-o;const p=l*f+c*g+h*m+d*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const P=Math.sqrt(x),T=Math.atan2(P,p*M);u=Math.sin(u*T)/P,o=Math.sin(o*T)/P}const b=o*M;if(l=l*u+f*b,c=c*u+g*b,h=h*u+m*b,d=d*u+v*b,u===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],g=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*g-c*f,t[e+1]=l*m+h*f+c*d-o*g,t[e+2]=c*m+h*g+o*f-l*d,t[e+3]=h*m-o*d-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),g=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*g*m,this._y=c*g*d-f*h*m,this._z=c*h*m+f*g*d,this._w=c*h*d-f*g*m;break;case"YXZ":this._x=f*h*d+c*g*m,this._y=c*g*d-f*h*m,this._z=c*h*m-f*g*d,this._w=c*h*d+f*g*m;break;case"ZXY":this._x=f*h*d-c*g*m,this._y=c*g*d+f*h*m,this._z=c*h*m+f*g*d,this._w=c*h*d-f*g*m;break;case"ZYX":this._x=f*h*d-c*g*m,this._y=c*g*d+f*h*m,this._z=c*h*m-f*g*d,this._w=c*h*d+f*g*m;break;case"YZX":this._x=f*h*d+c*g*m,this._y=c*g*d+f*h*m,this._z=c*h*m-f*g*d,this._w=c*h*d-f*g*m;break;case"XZY":this._x=f*h*d-c*g*m,this._y=c*g*d-f*h*m,this._z=c*h*m+f*g*d,this._w=c*h*d+f*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-i)*g}else if(n>o&&n>d){const g=2*Math.sqrt(1+n-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(i+a)/g,this._z=(r+c)/g}else if(o>d){const g=2*Math.sqrt(1+o-n-d);this._w=(r-c)/g,this._x=(i+a)/g,this._y=.25*g,this._z=(l+h)/g}else{const g=2*Math.sqrt(1+d-n-o);this._w=(a-i)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-e;return this._w=g*a+e*this._w,this._x=g*n+e*this._x,this._y=g*i+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(il.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kr.copy(this).projectOnVector(t),this.sub(kr)}reflect(t){return this.sub(kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kr=new I,il=new As;class yi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Us.subVectors(this.max,us),Ti.subVectors(t.a,us),wi.subVectors(t.b,us),Ai.subVectors(t.c,us),Yn.subVectors(wi,Ti),$n.subVectors(Ai,wi),ri.subVectors(Ti,Ai);let e=[0,-Yn.z,Yn.y,0,-$n.z,$n.y,0,-ri.z,ri.y,Yn.z,0,-Yn.x,$n.z,0,-$n.x,ri.z,0,-ri.x,-Yn.y,Yn.x,0,-$n.y,$n.x,0,-ri.y,ri.x,0];return!Br(e,Ti,wi,Ai,Us)||(e=[1,0,0,0,1,0,0,0,1],!Br(e,Ti,wi,Ai,Us))?!1:(Os.crossVectors(Yn,$n),e=[Os.x,Os.y,Os.z],Br(e,Ti,wi,Ai,Us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Cn=[new I,new I,new I,new I,new I,new I,new I,new I],fn=new I,Ns=new yi,Ti=new I,wi=new I,Ai=new I,Yn=new I,$n=new I,ri=new I,us=new I,Us=new I,Os=new I,ai=new I;function Br(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ai.fromArray(s,r);const o=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Fd=new yi,fs=new I,zr=new I;class es{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(zr)),this.expandByPoint(fs.copy(t.center).sub(zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new I,Gr=new I,Fs=new I,Kn=new I,Hr=new I,ks=new I,Vr=new I;class Xc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Gr.copy(t).add(e).multiplyScalar(.5),Fs.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Gr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Fs),o=Kn.dot(this.direction),l=-Kn.dot(Fs),c=Kn.lengthSq(),h=Math.abs(1-a*a);let d,f,g,m;if(h>0)if(d=a*l-o,f=a*o-l,m=r*h,d>=0)if(f>=-m)if(f<=m){const v=1/h;d*=v,f*=v,g=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Gr).addScaledVector(Fs,f),g}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,i,r){Hr.subVectors(e,t),ks.subVectors(n,t),Vr.crossVectors(Hr,ks);let a=this.direction.dot(Vr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(ks.crossVectors(Kn,ks));if(l<0)return null;const c=o*this.direction.dot(Hr.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(Vr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,r,a,o,l,c,h,d,f,g,m,v,u){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,f,g,m,v,u)}set(t,e,n,i,r,a,o,l,c,h,d,f,g,m,v,u){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=g,p[7]=m,p[11]=v,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),a=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,g=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=g+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+g*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,g=l*d,m=c*h,v=c*d;e[0]=f+v*o,e[4]=m*o-g,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=g*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,g=l*d,m=c*h,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=m+g*o,e[1]=g+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,g=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=m*c-g,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=g*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,g=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=m*d+g,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*d+m,e[10]=f-v*d}else if(t.order==="XZY"){const f=a*l,g=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=a*h,e[9]=g*d-m,e[2]=m*d-g,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Bd)}lookAt(t,e,n){const i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Zn.crossVectors(n,rn),Zn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Zn.crossVectors(n,rn)),Zn.normalize(),Bs.crossVectors(rn,Zn),i[0]=Zn.x,i[4]=Bs.x,i[8]=rn.x,i[1]=Zn.y,i[5]=Bs.y,i[9]=rn.y,i[2]=Zn.z,i[6]=Bs.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],g=n[13],m=n[2],v=n[6],u=n[10],p=n[14],M=n[3],x=n[7],b=n[11],P=n[15],T=i[0],w=i[4],C=i[8],q=i[12],_=i[1],E=i[5],z=i[9],D=i[13],H=i[2],Y=i[6],B=i[10],j=i[14],X=i[3],ut=i[7],et=i[11],lt=i[15];return r[0]=a*T+o*_+l*H+c*X,r[4]=a*w+o*E+l*Y+c*ut,r[8]=a*C+o*z+l*B+c*et,r[12]=a*q+o*D+l*j+c*lt,r[1]=h*T+d*_+f*H+g*X,r[5]=h*w+d*E+f*Y+g*ut,r[9]=h*C+d*z+f*B+g*et,r[13]=h*q+d*D+f*j+g*lt,r[2]=m*T+v*_+u*H+p*X,r[6]=m*w+v*E+u*Y+p*ut,r[10]=m*C+v*z+u*B+p*et,r[14]=m*q+v*D+u*j+p*lt,r[3]=M*T+x*_+b*H+P*X,r[7]=M*w+x*E+b*Y+P*ut,r[11]=M*C+x*z+b*B+P*et,r[15]=M*q+x*D+b*j+P*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],g=t[14],m=t[3],v=t[7],u=t[11],p=t[15];return m*(+r*l*d-i*c*d-r*o*f+n*c*f+i*o*g-n*l*g)+v*(+e*l*g-e*c*f+r*a*f-i*a*g+i*c*h-r*l*h)+u*(+e*c*d-e*o*g-r*a*d+n*a*g+r*o*h-n*c*h)+p*(-i*o*h-e*l*d+e*o*f+i*a*d-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],g=t[11],m=t[12],v=t[13],u=t[14],p=t[15],M=d*u*c-v*f*c+v*l*g-o*u*g-d*l*p+o*f*p,x=m*f*c-h*u*c-m*l*g+a*u*g+h*l*p-a*f*p,b=h*v*c-m*d*c+m*o*g-a*v*g-h*o*p+a*d*p,P=m*d*l-h*v*l-m*o*f+a*v*f+h*o*u-a*d*u,T=e*M+n*x+i*b+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=M*w,t[1]=(v*f*r-d*u*r-v*i*g+n*u*g+d*i*p-n*f*p)*w,t[2]=(o*u*r-v*l*r+v*i*c-n*u*c-o*i*p+n*l*p)*w,t[3]=(d*l*r-o*f*r-d*i*c+n*f*c+o*i*g-n*l*g)*w,t[4]=x*w,t[5]=(h*u*r-m*f*r+m*i*g-e*u*g-h*i*p+e*f*p)*w,t[6]=(m*l*r-a*u*r-m*i*c+e*u*c+a*i*p-e*l*p)*w,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*g+e*l*g)*w,t[8]=b*w,t[9]=(m*d*r-h*v*r-m*n*g+e*v*g+h*n*p-e*d*p)*w,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*w,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*g-e*o*g)*w,t[12]=P*w,t[13]=(h*v*i-m*d*i+m*n*f-e*v*f-h*n*u+e*d*u)*w,t[14]=(m*o*i-a*v*i-m*n*l+e*v*l+a*n*u-e*o*u)*w,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*f+e*o*f)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,g=r*h,m=r*d,v=a*h,u=a*d,p=o*d,M=l*c,x=l*h,b=l*d,P=n.x,T=n.y,w=n.z;return i[0]=(1-(v+p))*P,i[1]=(g+b)*P,i[2]=(m-x)*P,i[3]=0,i[4]=(g-b)*T,i[5]=(1-(f+p))*T,i[6]=(u+M)*T,i[7]=0,i[8]=(m+x)*w,i[9]=(u-M)*w,i[10]=(1-(f+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ri.set(i[0],i[1],i[2]).length();const a=Ri.set(i[4],i[5],i[6]).length(),o=Ri.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],pn.copy(this);const c=1/r,h=1/a,d=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,e.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=On){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,m;if(o===On)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===yr)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=On){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),f=(e+t)*c,g=(n+i)*h;let m,v;if(o===On)m=(a+r)*d,v=-2*d;else if(o===yr)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ri=new I,pn=new fe,kd=new I(0,0,0),Bd=new I(1,1,1),Zn=new I,Bs=new I,rn=new I,sl=new fe,rl=new As;class wn{constructor(t=0,e=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],g=i[10];switch(e){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rl.setFromEuler(this),this.setFromQuaternion(rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zd=0;const al=new I,Ci=new As,Ln=new fe,zs=new I,ps=new I,Gd=new I,Hd=new As,ol=new I(1,0,0),ll=new I(0,1,0),cl=new I(0,0,1),hl={type:"added"},Vd={type:"removed"},Pi={type:"childadded",child:null},Wr={type:"childremoved",child:null};class Te extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new I,e=new wn,n=new As,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new Jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(ol,t)}rotateY(t){return this.rotateOnAxis(ll,t)}rotateZ(t){return this.rotateOnAxis(cl,t)}translateOnAxis(t,e){return al.copy(t).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ol,t)}translateY(t){return this.translateOnAxis(ll,t)}translateZ(t){return this.translateOnAxis(cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zs.copy(t):zs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ps,zs,this.up):Ln.lookAt(zs,ps,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),g=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new I(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new I,In=new I,Xr=new I,Dn=new I,Li=new I,Ii=new I,dl=new I,qr=new I,Yr=new I,$r=new I,Kr=new ue,Zr=new ue,jr=new ue;class vn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){mn.subVectors(i,e),In.subVectors(n,e),Xr.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(In),l=mn.dot(Xr),c=In.dot(In),h=In.dot(Xr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,g=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-g-m,m,g)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Kr.setScalar(0),Zr.setScalar(0),jr.setScalar(0),Kr.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,n),jr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Kr,r.x),a.addScaledVector(Zr,r.y),a.addScaledVector(jr,r.z),a}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),In.subVectors(t,e),mn.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),mn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Li.subVectors(i,n),Ii.subVectors(r,n),qr.subVectors(t,n);const l=Li.dot(qr),c=Ii.dot(qr);if(l<=0&&c<=0)return e.copy(n);Yr.subVectors(t,i);const h=Li.dot(Yr),d=Ii.dot(Yr);if(h>=0&&d<=h)return e.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Li,a);$r.subVectors(t,r);const g=Li.dot($r),m=Ii.dot($r);if(m>=0&&g<=m)return e.copy(r);const v=g*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ii,o);const u=h*m-g*d;if(u<=0&&d-h>=0&&g-m>=0)return dl.subVectors(r,i),o=(d-h)/(d-h+(g-m)),e.copy(i).addScaledVector(dl,o);const p=1/(u+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Li,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Jr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Do(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jr(a,r,t+1/3),this.g=Jr(a,r,t),this.b=Jr(a,r,t-1/3)}return ce.toWorkingColorSpace(this,i),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const n=Yc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ce.fromWorkingColorSpace(Ve.copy(this),t),Math.round(ze(Ve.r*255,0,255))*65536+Math.round(ze(Ve.g*255,0,255))*256+Math.round(ze(Ve.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,r=Ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=hn){ce.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Gs);const n=Ss(jn.h,Gs.h,e),i=Ss(jn.s,Gs.s,e),r=Ss(jn.l,Gs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new $t;$t.NAMES=Yc;let Wd=0;class ns extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Vi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Pa,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new I,Hs=new ne;class dn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hs.fromBufferAttribute(this,e),Hs.applyMatrix3(t),this.setXY(e,Hs.x,Hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jo&&(t.usage=this.usage),t}}class $c extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kc extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class we extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xd=0;const ln=new fe,Qr=new Te,Di=new I,an=new yi,ms=new yi,Ne=new I;class nn extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hc(t)?Kc:$c)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Qr.lookAt(t),Qr.updateMatrix(),this.applyMatrix4(Qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new we(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(an.min,ms.min),an.expandByPoint(Ne),Ne.addVectors(an.max,ms.max),an.expandByPoint(Ne)):(an.expandByPoint(ms.min),an.expandByPoint(ms.max))}an.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(t,c),Ne.add(Di)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new I,l[C]=new I;const c=new I,h=new I,d=new I,f=new ne,g=new ne,m=new ne,v=new I,u=new I;function p(C,q,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,q),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,q),m.fromBufferAttribute(r,_),h.sub(c),d.sub(c),g.sub(f),m.sub(f);const E=1/(g.x*m.y-m.x*g.y);isFinite(E)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(E),u.copy(d).multiplyScalar(g.x).addScaledVector(h,-m.x).multiplyScalar(E),o[C].add(v),o[q].add(v),o[_].add(v),l[C].add(u),l[q].add(u),l[_].add(u))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,q=M.length;C<q;++C){const _=M[C],E=_.start,z=_.count;for(let D=E,H=E+z;D<H;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const x=new I,b=new I,P=new I,T=new I;function w(C){P.fromBufferAttribute(i,C),T.copy(P);const q=o[C];x.copy(q),x.sub(P.multiplyScalar(P.dot(q))).normalize(),b.crossVectors(T,q);const E=b.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,E)}for(let C=0,q=M.length;C<q;++C){const _=M[C],E=_.start,z=_.count;for(let D=E,H=E+z;D<H;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let f=0,g=t.count;f<g;f+=3){const m=t.getX(f+0),v=t.getX(f+1),u=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,u),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let g=0,m=0;for(let v=0,u=l.length;v<u;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[g++]}return new dn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],g=t(f,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const g=c[d];h.push(g.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,g=d.length;f<g;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ul=new fe,oi=new Xc,Vs=new es,fl=new I,Ws=new I,Xs=new I,qs=new I,ta=new I,Ys=new I,pl=new I,$s=new I;class dt extends Te{constructor(t=new nn,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ys.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(ta.fromBufferAttribute(d,t),a?Ys.addScaledVector(ta,h):Ys.addScaledVector(ta.sub(e),h))}e.add(Ys)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(Vs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Vs,fl)===null||oi.origin.distanceToSquared(fl)>(t.far-t.near)**2))&&(ul.copy(r).invert(),oi.copy(t.ray).applyMatrix4(ul),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const u=f[m],p=a[u.materialIndex],M=Math.max(u.start,g.start),x=Math.min(o.count,Math.min(u.start+u.count,g.start+g.count));for(let b=M,P=x;b<P;b+=3){const T=o.getX(b),w=o.getX(b+1),C=o.getX(b+2);i=Ks(this,p,t,n,c,h,d,T,w,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=u.materialIndex,e.push(i))}}else{const m=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let u=m,p=v;u<p;u+=3){const M=o.getX(u),x=o.getX(u+1),b=o.getX(u+2);i=Ks(this,a,t,n,c,h,d,M,x,b),i&&(i.faceIndex=Math.floor(u/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const u=f[m],p=a[u.materialIndex],M=Math.max(u.start,g.start),x=Math.min(l.count,Math.min(u.start+u.count,g.start+g.count));for(let b=M,P=x;b<P;b+=3){const T=b,w=b+1,C=b+2;i=Ks(this,p,t,n,c,h,d,T,w,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=u.materialIndex,e.push(i))}}else{const m=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let u=m,p=v;u<p;u+=3){const M=u,x=u+1,b=u+2;i=Ks(this,a,t,n,c,h,d,M,x,b),i&&(i.faceIndex=Math.floor(u/3),e.push(i))}}}}function qd(s,t,e,n,i,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ei,o),l===null)return null;$s.copy(o),$s.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo($s);return c<e.near||c>e.far?null:{distance:c,point:$s.clone(),object:s}}function Ks(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ws),s.getVertexPosition(l,Xs),s.getVertexPosition(c,qs);const h=qd(s,t,e,n,Ws,Xs,qs,pl);if(h){const d=new I;vn.getBarycoord(pl,Ws,Xs,qs,d),i&&(h.uv=vn.getInterpolatedAttribute(i,o,l,c,d,new ne)),r&&(h.uv1=vn.getInterpolatedAttribute(r,o,l,c,d,new ne)),a&&(h.normal=vn.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};vn.getNormal(Ws,Xs,qs,f.normal),h.face=f,h.barycoord=d}return h}class Bt extends nn{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,g=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function m(v,u,p,M,x,b,P,T,w,C,q){const _=b/w,E=P/C,z=b/2,D=P/2,H=T/2,Y=w+1,B=C+1;let j=0,X=0;const ut=new I;for(let et=0;et<B;et++){const lt=et*E-D;for(let mt=0;mt<Y;mt++){const Kt=mt*_-z;ut[v]=Kt*M,ut[u]=lt*x,ut[p]=H,c.push(ut.x,ut.y,ut.z),ut[v]=0,ut[u]=0,ut[p]=T>0?1:-1,h.push(ut.x,ut.y,ut.z),d.push(mt/w),d.push(1-et/C),j+=1}}for(let et=0;et<C;et++)for(let lt=0;lt<w;lt++){const mt=f+lt+Y*et,Kt=f+lt+Y*(et+1),Z=f+(lt+1)+Y*(et+1),st=f+(lt+1)+Y*et;l.push(mt,Kt,st),l.push(Kt,Z,st),X+=6}o.addGroup(g,X,q),g+=X,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const n=Ji(s[e]);for(const i in n)t[i]=n[i]}return t}function Yd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Zc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const $d={clone:Ji,merge:je};var Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jc extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new I,ml=new ne,gl=new ne;class en extends jc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,ml,gl),e.subVectors(gl,ml)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ys*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ni=-90,Ui=1;class jd extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new en(Ni,Ui,t,e);i.layers=this.layers,this.add(i);const r=new en(Ni,Ui,t,e);r.layers=this.layers,this.add(r);const a=new en(Ni,Ui,t,e);a.layers=this.layers,this.add(a);const o=new en(Ni,Ui,t,e);o.layers=this.layers,this.add(o);const l=new en(Ni,Ui,t,e);l.layers=this.layers,this.add(l);const c=new en(Ni,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Jc extends We{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jd extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:ti});r.uniforms.tEquirect.value=e;const a=new dt(i,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=gn),new jd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const ea=new I,Qd=new I,tu=new Jt;class di{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ea.subVectors(n,e).cross(Qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ea),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tu.getNormalMatrix(t),i=this.coplanarPoint(ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new es,Zs=new I;class No{constructor(t=new di,e=new di,n=new di,i=new di,r=new di,a=new di){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],f=i[7],g=i[8],m=i[9],v=i[10],u=i[11],p=i[12],M=i[13],x=i[14],b=i[15];if(n[0].setComponents(l-r,f-c,u-g,b-p).normalize(),n[1].setComponents(l+r,f+c,u+g,b+p).normalize(),n[2].setComponents(l+a,f+h,u+m,b+M).normalize(),n[3].setComponents(l-a,f-h,u-m,b-M).normalize(),n[4].setComponents(l-o,f-d,u-v,b-x).normalize(),e===On)n[5].setComponents(l+o,f+d,u+v,b+x).normalize();else if(e===yr)n[5].setComponents(o,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Zs.x=i.normal.x>0?t.max.x:t.min.x,Zs.y=i.normal.y>0?t.max.y:t.min.y,Zs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function eu(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=s.SHORT;else if(c instanceof Uint32Array)g=s.UNSIGNED_INT;else if(c instanceof Int32Array)g=s.INT;else if(c instanceof Int8Array)g=s.BYTE;else if(c instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((g,m)=>g.start-m.start);let f=0;for(let g=1;g<d.length;g++){const m=d[f],v=d[g];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let g=0,m=d.length;g<m;g++){const v=d[g];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class Le extends nn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,f=e/l,g=[],m=[],v=[],u=[];for(let p=0;p<h;p++){const M=p*f-a;for(let x=0;x<c;x++){const b=x*d-r;m.push(b,-M,0),v.push(0,0,1),u.push(x/o),u.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const x=M+c*p,b=M+c*(p+1),P=M+1+c*(p+1),T=M+1+c*p;g.push(x,b,T),g.push(b,P,T)}this.setIndex(g),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.width,t.height,t.widthSegments,t.heightSegments)}}var nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iu=`#ifdef USE_ALPHAHASH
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
#endif`,su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lu=`#ifdef USE_AOMAP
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
#endif`,cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hu=`#ifdef USE_BATCHING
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
#endif`,du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mu=`#ifdef USE_IRIDESCENCE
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
#endif`,gu=`#ifdef USE_BUMPMAP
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tu=`#define PI 3.141592653589793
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
} // validated`,wu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Au=`vec3 transformedNormal = objectNormal;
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
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Du=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vu=`#ifdef USE_GRADIENTMAP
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
}`,Wu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yu=`uniform bool receiveShadow;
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
#endif`,$u=`#ifdef USE_ENVMAP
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
#endif`,Ku=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qu=`PhysicalMaterial material;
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
#endif`,tf=`struct PhysicalMaterial {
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
}`,ef=`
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uf=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gf=`float getShadowMask() {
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
}`,Hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,_p=`#define LAMBERT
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
}`,xp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,yp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,bp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,wp=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Up=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:nu,alphahash_pars_fragment:iu,alphamap_fragment:su,alphamap_pars_fragment:ru,alphatest_fragment:au,alphatest_pars_fragment:ou,aomap_fragment:lu,aomap_pars_fragment:cu,batching_pars_vertex:hu,batching_vertex:du,begin_vertex:uu,beginnormal_vertex:fu,bsdfs:pu,iridescence_fragment:mu,bumpmap_pars_fragment:gu,clipping_planes_fragment:vu,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:xu,clipping_planes_vertex:Mu,color_fragment:yu,color_pars_fragment:Su,color_pars_vertex:Eu,color_vertex:bu,common:Tu,cube_uv_reflection_fragment:wu,defaultnormal_vertex:Au,displacementmap_pars_vertex:Ru,displacementmap_vertex:Cu,emissivemap_fragment:Pu,emissivemap_pars_fragment:Lu,colorspace_fragment:Iu,colorspace_pars_fragment:Du,envmap_fragment:Nu,envmap_common_pars_fragment:Uu,envmap_pars_fragment:Ou,envmap_pars_vertex:Fu,envmap_physical_pars_fragment:$u,envmap_vertex:ku,fog_vertex:Bu,fog_pars_vertex:zu,fog_fragment:Gu,fog_pars_fragment:Hu,gradientmap_pars_fragment:Vu,lightmap_pars_fragment:Wu,lights_lambert_fragment:Xu,lights_lambert_pars_fragment:qu,lights_pars_begin:Yu,lights_toon_fragment:Ku,lights_toon_pars_fragment:Zu,lights_phong_fragment:ju,lights_phong_pars_fragment:Ju,lights_physical_fragment:Qu,lights_physical_pars_fragment:tf,lights_fragment_begin:ef,lights_fragment_maps:nf,lights_fragment_end:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:hf,map_particle_fragment:df,map_particle_pars_fragment:uf,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:vf,morphtarget_pars_vertex:_f,morphtarget_vertex:xf,normal_fragment_begin:Mf,normal_fragment_maps:yf,normal_pars_fragment:Sf,normal_pars_vertex:Ef,normal_vertex:bf,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:wf,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Cf,opaque_fragment:Pf,packing:Lf,premultiplied_alpha_fragment:If,project_vertex:Df,dithering_fragment:Nf,dithering_pars_fragment:Uf,roughnessmap_fragment:Of,roughnessmap_pars_fragment:Ff,shadowmap_pars_fragment:kf,shadowmap_pars_vertex:Bf,shadowmap_vertex:zf,shadowmask_pars_fragment:Gf,skinbase_vertex:Hf,skinning_pars_vertex:Vf,skinning_vertex:Wf,skinnormal_vertex:Xf,specularmap_fragment:qf,specularmap_pars_fragment:Yf,tonemapping_fragment:$f,tonemapping_pars_fragment:Kf,transmission_fragment:Zf,transmission_pars_fragment:jf,uv_pars_fragment:Jf,uv_pars_vertex:Qf,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:hp,distanceRGBA_frag:dp,equirect_vert:up,equirect_frag:fp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:vp,meshlambert_vert:_p,meshlambert_frag:xp,meshmatcap_vert:Mp,meshmatcap_frag:yp,meshnormal_vert:Sp,meshnormal_frag:Ep,meshphong_vert:bp,meshphong_frag:Tp,meshphysical_vert:wp,meshphysical_frag:Ap,meshtoon_vert:Rp,meshtoon_frag:Cp,points_vert:Pp,points_frag:Lp,shadow_vert:Ip,shadow_frag:Dp,sprite_vert:Np,sprite_frag:Up},gt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Sn={basic:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new $t(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new $t(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:je([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:je([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:je([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:je([gt.common,gt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:je([gt.lights,gt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Sn.physical={uniforms:je([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const js={r:0,b:0,g:0},ci=new wn,Op=new fe;function Fp(s,t,e,n,i,r,a){const o=new $t(0);let l=r===!0?0:1,c,h,d=null,f=0,g=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const b=m(M);b===null?p(o,l):b&&b.isColor&&(p(b,1),x=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function u(M,x){const b=m(x);b&&(b.isCubeTexture||b.mapping===br)?(h===void 0&&(h=new dt(new Bt(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Ji(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ci.copy(x.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(ci)),h.material.toneMapped=ce.getTransfer(b.colorSpace)!==xe,(d!==b||f!==b.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,d=b,f=b.version,g=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new dt(new Le(2,2),new ii({name:"BackgroundMaterial",uniforms:Ji(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ce.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||g!==s.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,g=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(js,Zc(s)),n.buffers.color.setClear(js.r,js.g,js.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:u}}function kp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(_,E,z,D,H){let Y=!1;const B=d(D,z,E);r!==B&&(r=B,c(r.object)),Y=g(_,D,z,H),Y&&m(_,D,z,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(_,E,z,D),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function d(_,E,z){const D=z.wireframe===!0;let H=n[_.id];H===void 0&&(H={},n[_.id]=H);let Y=H[E.id];Y===void 0&&(Y={},H[E.id]=Y);let B=Y[D];return B===void 0&&(B=f(l()),Y[D]=B),B}function f(_){const E=[],z=[],D=[];for(let H=0;H<e;H++)E[H]=0,z[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:z,attributeDivisors:D,object:_,attributes:{},index:null}}function g(_,E,z,D){const H=r.attributes,Y=E.attributes;let B=0;const j=z.getAttributes();for(const X in j)if(j[X].location>=0){const et=H[X];let lt=Y[X];if(lt===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function m(_,E,z,D){const H={},Y=E.attributes;let B=0;const j=z.getAttributes();for(const X in j)if(j[X].location>=0){let et=Y[X];et===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));const lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),H[X]=lt,B++}r.attributes=H,r.attributesNum=B,r.index=D}function v(){const _=r.newAttributes;for(let E=0,z=_.length;E<z;E++)_[E]=0}function u(_){p(_,0)}function p(_,E){const z=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;z[_]=1,D[_]===0&&(s.enableVertexAttribArray(_),D[_]=1),H[_]!==E&&(s.vertexAttribDivisor(_,E),H[_]=E)}function M(){const _=r.newAttributes,E=r.enabledAttributes;for(let z=0,D=E.length;z<D;z++)E[z]!==_[z]&&(s.disableVertexAttribArray(z),E[z]=0)}function x(_,E,z,D,H,Y,B){B===!0?s.vertexAttribIPointer(_,E,z,H,Y):s.vertexAttribPointer(_,E,z,D,H,Y)}function b(_,E,z,D){v();const H=D.attributes,Y=z.getAttributes(),B=E.defaultAttributeValues;for(const j in Y){const X=Y[j];if(X.location>=0){let ut=H[j];if(ut===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),ut!==void 0){const et=ut.normalized,lt=ut.itemSize,mt=t.get(ut);if(mt===void 0)continue;const Kt=mt.buffer,Z=mt.type,st=mt.bytesPerElement,wt=Z===s.INT||Z===s.UNSIGNED_INT||ut.gpuType===To;if(ut.isInterleavedBufferAttribute){const St=ut.data,at=St.stride,ct=ut.offset;if(St.isInstancedInterleavedBuffer){for(let Et=0;Et<X.locationSize;Et++)p(X.location+Et,St.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Et=0;Et<X.locationSize;Et++)u(X.location+Et);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let Et=0;Et<X.locationSize;Et++)x(X.location+Et,lt/X.locationSize,Z,et,at*st,(ct+lt/X.locationSize*Et)*st,wt)}else{if(ut.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)p(X.location+St,ut.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let St=0;St<X.locationSize;St++)u(X.location+St);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let St=0;St<X.locationSize;St++)x(X.location+St,lt/X.locationSize,Z,et,lt*st,lt/X.locationSize*St*st,wt)}}else if(B!==void 0){const et=B[j];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(X.location,et);break;case 3:s.vertexAttrib3fv(X.location,et);break;case 4:s.vertexAttrib4fv(X.location,et);break;default:s.vertexAttrib1fv(X.location,et)}}}}M()}function P(){C();for(const _ in n){const E=n[_];for(const z in E){const D=E[z];for(const H in D)h(D[H].object),delete D[H];delete E[z]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const E=n[_.id];for(const z in E){const D=E[z];for(const H in D)h(D[H].object),delete D[H];delete E[z]}delete n[_.id]}function w(_){for(const E in n){const z=n[E];if(z[_.id]===void 0)continue;const D=z[_.id];for(const H in D)h(D[H].object),delete D[H];delete z[_.id]}}function C(){q(),a=!0,r!==i&&(r=i,c(r.object))}function q(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:q,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:u,disableUnusedAttributes:M}}function Bp(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let g=0;for(let m=0;m<d;m++)g+=h[m];e.update(g,n,1)}function l(c,h,d,f){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v];for(let v=0;v<f.length;v++)e.update(m,n,f[v])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==_n&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const C=w===ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==kn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==bn&&!C)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}const g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),u=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:P,maxSamples:T}}function Gp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new di,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const g=d.length!==0||f||n!==0||i;return i=f,n=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,g){const m=d.clippingPlanes,v=d.clipIntersection,u=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!u)r?h(null):c();else{const M=r?0:n,x=M*4;let b=p.clippingState||null;l.value=b,b=h(m,f,x,g);for(let P=0;P!==x;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,g,m){const v=d!==null?d.length:0;let u=null;if(v!==0){if(u=l.value,m!==!0||u===null){const p=g+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(u===null||u.length<p)&&(u=new Float32Array(p));for(let x=0,b=g;x!==v;++x,b+=4)a.copy(d[x]).applyMatrix4(M,o),a.normal.toArray(u,b),u[b+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}function Hp(s){let t=new WeakMap;function e(a,o){return o===ka?a.mapping=$i:o===Ba&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ka||o===Ba)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Jd(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Uo extends jc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Gi=4,vl=[.125,.215,.35,.446,.526,.582],mi=20,na=new Uo,_l=new $t;let ia=null,sa=0,ra=0,aa=!1;const ui=(1+Math.sqrt(5))/2,Oi=1/ui,xl=[new I(-ui,Oi,0),new I(ui,Oi,0),new I(-Oi,0,ui),new I(Oi,0,ui),new I(0,ui,-Oi),new I(0,ui,Oi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ia=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ia,sa,ra),this._renderer.xr.enabled=aa,t.scissorTest=!1,Js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ia=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:ws,format:_n,colorSpace:Bn,depthBuffer:!1},i=yl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(r)),this._blurMaterial=Wp(r,t,e)}return i}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,na)}_sceneToCubeUV(t,e,n,i){const o=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(_l),h.toneMapping=Fn,h.autoClear=!1;const g=new Ue({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new dt(new Bt,g);let v=!1;const u=t.background;u?u.isColor&&(g.color.copy(u),t.background=null,v=!0):(g.color.copy(_l),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;Js(i,M*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=u}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===$i||t.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Js(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,na)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xl[(i-r-1)%xl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new dt(this._lodPlanes[i],c),f=c.uniforms,g=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*mi-1),v=r/m,u=isFinite(r)?1+Math.floor(h*v):mi;u>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${mi}`);const p=[];let M=0;for(let w=0;w<mi;++w){const C=w/v,q=Math.exp(-C*C/2);p.push(q),w===0?M+=q:w<u&&(M+=2*q)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;f.envMap.value=t.texture,f.samples.value=u,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const b=this._sizeLods[i],P=3*b*(i>x-Gi?i-x+Gi:0),T=4*(this._cubeSize-b);Js(e,P,T,3*b,2*b),l.setRenderTarget(e),l.render(d,na)}}function Vp(s){const t=[],e=[],n=[];let i=s;const r=s-Gi+1+vl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Gi?l=vl[a-s+Gi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,m=6,v=3,u=2,p=1,M=new Float32Array(v*m*g),x=new Float32Array(u*m*g),b=new Float32Array(p*m*g);for(let T=0;T<g;T++){const w=T%3*2/3-1,C=T>2?0:-1,q=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(q,v*m*T),x.set(f,u*m*T);const _=[T,T,T,T,T,T];b.set(_,p*m*T)}const P=new nn;P.setAttribute("position",new dn(M,v)),P.setAttribute("uv",new dn(x,u)),P.setAttribute("faceIndex",new dn(b,p)),t.push(P),i>Gi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yl(s,t,e){const n=new ni(s,t,e);return n.texture.mapping=br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Wp(s,t,e){const n=new Float32Array(mi),i=new I(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Sl(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function El(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Oo(){return`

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
	`}function Xp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ka||l===Ba,h=l===$i||l===Ki;if(c||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ml(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const g=o.image;return c&&g&&g.height>0||h&&g&&i(g)?(e===null&&(e=new Ml(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function qp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Yp(s,t,e,n){const i={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const v=f.morphAttributes[m];for(let u=0,p=v.length;u<p;u++)t.remove(v[u])}f.removeEventListener("dispose",a),delete i[f.id];const g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER);const g=d.morphAttributes;for(const m in g){const v=g[m];for(let u=0,p=v.length;u<p;u++)t.update(v[u],s.ARRAY_BUFFER)}}function c(d){const f=[],g=d.index,m=d.attributes.position;let v=0;if(g!==null){const M=g.array;v=g.version;for(let x=0,b=M.length;x<b;x+=3){const P=M[x+0],T=M[x+1],w=M[x+2];f.push(P,T,T,w,w,P)}}else if(m!==void 0){const M=m.array;v=m.version;for(let x=0,b=M.length/3-1;x<b;x+=3){const P=x+0,T=x+1,w=x+2;f.push(P,T,T,w,w,P)}}else return;const u=new(Hc(f)?Kc:$c)(f,1);u.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,u)}function h(d){const f=r.get(d);if(f){const g=d.index;g!==null&&f.version<g.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function $p(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,g){s.drawElements(n,g,r,f*a),e.update(g,n,1)}function c(f,g,m){m!==0&&(s.drawElementsInstanced(n,g,r,f*a,m),e.update(g,n,m))}function h(f,g,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,m);let u=0;for(let p=0;p<m;p++)u+=g[p];e.update(u,n,1)}function d(f,g,m,v){if(m===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<f.length;p++)c(f[p]/a,g[p],v[p]);else{u.multiDrawElementsInstancedWEBGL(n,g,0,r,f,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=g[M];for(let M=0;M<v.length;M++)e.update(p,n,v[M])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Kp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Zp(s,t,e){const n=new WeakMap,i=new ue;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let _=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var g=_;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,u=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),v===!0&&(b=2),u===!0&&(b=3);let P=o.attributes.position.count*b,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const w=new Float32Array(P*T*4*d),C=new Wc(w,P,T,d);C.type=bn,C.needsUpdate=!0;const q=b*4;for(let E=0;E<d;E++){const z=p[E],D=M[E],H=x[E],Y=P*T*4*E;for(let B=0;B<z.count;B++){const j=B*q;m===!0&&(i.fromBufferAttribute(z,B),w[Y+j+0]=i.x,w[Y+j+1]=i.y,w[Y+j+2]=i.z,w[Y+j+3]=0),v===!0&&(i.fromBufferAttribute(D,B),w[Y+j+4]=i.x,w[Y+j+5]=i.y,w[Y+j+6]=i.z,w[Y+j+7]=0),u===!0&&(i.fromBufferAttribute(H,B),w[Y+j+8]=i.x,w[Y+j+9]=i.y,w[Y+j+10]=i.z,w[Y+j+11]=H.itemSize===4?i.w:1)}}f={count:d,texture:C,size:new ne(P,T)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let u=0;u<c.length;u++)m+=c[u];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function jp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class th extends We{constructor(t,e,n,i,r,a,o,l,c,h=Wi){if(h!==Wi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=Mi),n===void 0&&h===ji&&(n=Zi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:be,this.minFilter=l!==void 0?l:be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eh=new We,bl=new th(1,1),nh=new Wc,ih=new Od,sh=new Jc,Tl=[],wl=[],Al=new Float32Array(16),Rl=new Float32Array(9),Cl=new Float32Array(4);function is(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Tl[i];if(r===void 0&&(r=new Float32Array(i),Tl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wr(s,t){let e=wl[t];e===void 0&&(e=new Int32Array(t),wl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function nm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Cl.set(n),s.uniformMatrix2fv(this.addr,!1,Cl),De(e,n)}}function im(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Rl.set(n),s.uniformMatrix3fv(this.addr,!1,Rl),De(e,n)}}function sm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Al.set(n),s.uniformMatrix4fv(this.addr,!1,Al),De(e,n)}}function rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function cm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bl.compareFunction=Gc,r=bl):r=eh,e.setTexture2D(t||r,i)}function pm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ih,i)}function mm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||sh,i)}function gm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||nh,i)}function vm(s){switch(s){case 5126:return Jp;case 35664:return Qp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return dm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function _m(s,t){s.uniform1fv(this.addr,t)}function xm(s,t){const e=is(t,this.size,2);s.uniform2fv(this.addr,e)}function Mm(s,t){const e=is(t,this.size,3);s.uniform3fv(this.addr,e)}function ym(s,t){const e=is(t,this.size,4);s.uniform4fv(this.addr,e)}function Sm(s,t){const e=is(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Em(s,t){const e=is(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function bm(s,t){const e=is(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tm(s,t){s.uniform1iv(this.addr,t)}function wm(s,t){s.uniform2iv(this.addr,t)}function Am(s,t){s.uniform3iv(this.addr,t)}function Rm(s,t){s.uniform4iv(this.addr,t)}function Cm(s,t){s.uniform1uiv(this.addr,t)}function Pm(s,t){s.uniform2uiv(this.addr,t)}function Lm(s,t){s.uniform3uiv(this.addr,t)}function Im(s,t){s.uniform4uiv(this.addr,t)}function Dm(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||eh,r[a])}function Nm(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ih,r[a])}function Um(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||sh,r[a])}function Om(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||nh,r[a])}function Fm(s){switch(s){case 5126:return _m;case 35664:return xm;case 35665:return Mm;case 35666:return ym;case 35674:return Sm;case 35675:return Em;case 35676:return bm;case 5124:case 35670:return Tm;case 35667:case 35671:return wm;case 35668:case 35672:return Am;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Pm;case 36295:return Lm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Om}}class km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}}class Bm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fm(e.type)}}class zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function Pl(s,t){s.seq.push(t),s.map[t.id]=t}function Gm(s,t,e){const n=s.name,i=n.length;for(oa.lastIndex=0;;){const r=oa.exec(n),a=oa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Pl(e,c===void 0?new km(o,s,t):new Bm(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new zm(o),Pl(e,d)),e=d}}}class pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Gm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Ll(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Hm=37297;let Vm=0;function Wm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Xm(s){const t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(s);let n;switch(t===e?n="":t===Mr&&e===xr?n="LinearDisplayP3ToLinearSRGB":t===xr&&e===Mr&&(n="LinearSRGBToLinearDisplayP3"),s){case Bn:case Tr:return[n,"LinearTransferOETF"];case hn:case Io:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Il(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Wm(s.getShaderSource(t),a)}else return i}function qm(s,t){const e=Xm(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ym(s,t){let e;switch(t){case Yh:e="Linear";break;case $h:e="Reinhard";break;case Kh:e="Cineon";break;case Zh:e="ACESFilmic";break;case Jh:e="AgX";break;case Qh:e="Neutral";break;case jh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qs=new I;function $m(){ce.getLuminanceCoefficients(Qs);const s=Qs.x.toFixed(4),t=Qs.y.toFixed(4),e=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Zm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ms(s){return s!==""}function Dl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(s){return s.replace(Jm,tg)}const Qm=new Map;function tg(s,t){let e=jt[t];if(e===void 0){const n=Qm.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return po(e)}const eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(s){return s.replace(eg,ng)}function ng(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ol(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function ig(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function sg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $i:case Ki:t="ENVMAP_TYPE_CUBE";break;case br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ki:t="ENVMAP_MODE_REFRACTION";break}return t}function ag(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bo:t="ENVMAP_BLENDING_MULTIPLY";break;case Xh:t="ENVMAP_BLENDING_MIX";break;case qh:t="ENVMAP_BLENDING_ADD";break}return t}function og(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function lg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=ig(e),c=sg(e),h=rg(e),d=ag(e),f=og(e),g=Km(e),m=Zm(r),v=i.createProgram();let u,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ms).join(`
`),u.length>0&&(u+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ms).join(`
`),p.length>0&&(p+=`
`)):(u=[Ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),p=[Ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),$m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),a=po(a),a=Dl(a,e),a=Nl(a,e),o=po(o),o=Dl(o,e),o=Nl(o,e),a=Ul(a),o=Ul(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,u=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",e.glslVersion===Jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+u+a,b=M+p+o,P=Ll(i,i.VERTEX_SHADER,x),T=Ll(i,i.FRAGMENT_SHADER,b);i.attachShader(v,P),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(E){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),D=i.getShaderInfoLog(P).trim(),H=i.getShaderInfoLog(T).trim();let Y=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,T);else{const j=Il(i,P,"vertex"),X=Il(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+j+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||H==="")&&(B=!1);B&&(E.diagnostics={runnable:Y,programLog:z,vertexShader:{log:D,prefix:u},fragmentShader:{log:H,prefix:p}})}i.deleteShader(P),i.deleteShader(T),C=new pr(i,v),q=jm(i,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let q;this.getAttributes=function(){return q===void 0&&w(this),q};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,Hm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let cg=0;class hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dg(t),e.set(t,n)),n}}class dg{constructor(t){this.id=cg++,this.code=t,this.usedTimes=0}}function ug(s,t,e,n,i,r,a){const o=new qc,l=new hg,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,g=i.vertexTextures;let m=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,E,z,D,H){const Y=D.fog,B=H.geometry,j=_.isMeshStandardMaterial?D.environment:null,X=(_.isMeshStandardMaterial?e:t).get(_.envMap||j),ut=X&&X.mapping===br?X.image.height:null,et=v[_.type];_.precision!==null&&(m=i.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));const lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,mt=lt!==void 0?lt.length:0;let Kt=0;B.morphAttributes.position!==void 0&&(Kt=1),B.morphAttributes.normal!==void 0&&(Kt=2),B.morphAttributes.color!==void 0&&(Kt=3);let Z,st,wt,St;if(et){const Me=Sn[et];Z=Me.vertexShader,st=Me.fragmentShader}else Z=_.vertexShader,st=_.fragmentShader,l.update(_),wt=l.getVertexShaderID(_),St=l.getFragmentShaderID(_);const at=s.getRenderTarget(),ct=H.isInstancedMesh===!0,Et=H.isBatchedMesh===!0,At=!!_.map,Pt=!!_.matcap,R=!!X,pe=!!_.aoMap,Xt=!!_.lightMap,Ht=!!_.bumpMap,Nt=!!_.normalMap,ae=!!_.displacementMap,Gt=!!_.emissiveMap,A=!!_.metalnessMap,y=!!_.roughnessMap,G=_.anisotropy>0,J=_.clearcoat>0,it=_.dispersion>0,Q=_.iridescence>0,Dt=_.sheen>0,vt=_.transmission>0,Rt=G&&!!_.anisotropyMap,ie=J&&!!_.clearcoatMap,rt=J&&!!_.clearcoatNormalMap,Mt=J&&!!_.clearcoatRoughnessMap,Vt=Q&&!!_.iridescenceMap,Wt=Q&&!!_.iridescenceThicknessMap,ft=Dt&&!!_.sheenColorMap,te=Dt&&!!_.sheenRoughnessMap,qt=!!_.specularMap,he=!!_.specularColorMap,N=!!_.specularIntensityMap,Tt=vt&&!!_.transmissionMap,$=vt&&!!_.thicknessMap,tt=!!_.gradientMap,_t=!!_.alphaMap,yt=_.alphaTest>0,Yt=!!_.alphaHash,Ee=!!_.extensions;let Ge=Fn;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ge=s.toneMapping);const Qt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:st,defines:_.defines,customVertexShaderID:wt,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:Et,batchingColor:Et&&H._colorsTexture!==null,instancing:ct,instancingColor:ct&&H.instanceColor!==null,instancingMorph:ct&&H.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Bn,alphaToCoverage:!!_.alphaToCoverage,map:At,matcap:Pt,envMap:R,envMapMode:R&&X.mapping,envMapCubeUVHeight:ut,aoMap:pe,lightMap:Xt,bumpMap:Ht,normalMap:Nt,displacementMap:g&&ae,emissiveMap:Gt,normalMapObjectSpace:Nt&&_.normalMapType===id,normalMapTangentSpace:Nt&&_.normalMapType===zc,metalnessMap:A,roughnessMap:y,anisotropy:G,anisotropyMap:Rt,clearcoat:J,clearcoatMap:ie,clearcoatNormalMap:rt,clearcoatRoughnessMap:Mt,dispersion:it,iridescence:Q,iridescenceMap:Vt,iridescenceThicknessMap:Wt,sheen:Dt,sheenColorMap:ft,sheenRoughnessMap:te,specularMap:qt,specularColorMap:he,specularIntensityMap:N,transmission:vt,transmissionMap:Tt,thicknessMap:$,gradientMap:tt,opaque:_.transparent===!1&&_.blending===Vi&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:yt,alphaHash:Yt,combine:_.combine,mapUv:At&&u(_.map.channel),aoMapUv:pe&&u(_.aoMap.channel),lightMapUv:Xt&&u(_.lightMap.channel),bumpMapUv:Ht&&u(_.bumpMap.channel),normalMapUv:Nt&&u(_.normalMap.channel),displacementMapUv:ae&&u(_.displacementMap.channel),emissiveMapUv:Gt&&u(_.emissiveMap.channel),metalnessMapUv:A&&u(_.metalnessMap.channel),roughnessMapUv:y&&u(_.roughnessMap.channel),anisotropyMapUv:Rt&&u(_.anisotropyMap.channel),clearcoatMapUv:ie&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:rt&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&u(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&u(_.sheenRoughnessMap.channel),specularMapUv:qt&&u(_.specularMap.channel),specularColorMapUv:he&&u(_.specularColorMap.channel),specularIntensityMapUv:N&&u(_.specularIntensityMap.channel),transmissionMapUv:Tt&&u(_.transmissionMap.channel),thicknessMapUv:$&&u(_.thicknessMap.channel),alphaMapUv:_t&&u(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Nt||G),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!B.attributes.uv&&(At||_t),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:f,skinning:H.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Kt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ge,decodeVideoTexture:At&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pe,flipSided:_.side===Je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ee&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&_.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function M(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const z in _.defines)E.push(z),E.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(x(E,_),b(E,_),E.push(s.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function x(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function b(_,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),_.push(o.mask)}function P(_){const E=v[_.type];let z;if(E){const D=Sn[E];z=$d.clone(D.uniforms)}else z=_.uniforms;return z}function T(_,E){let z;for(let D=0,H=h.length;D<H;D++){const Y=h[D];if(Y.cacheKey===E){z=Y,++z.usedTimes;break}}return z===void 0&&(z=new lg(s,E,_,r),h.push(z)),z}function w(_){if(--_.usedTimes===0){const E=h.indexOf(_);h[E]=h[h.length-1],h.pop(),_.destroy()}}function C(_){l.remove(_)}function q(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:P,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:q}}function fg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function pg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Fl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function kl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,f,g,m,v,u){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:g,groupOrder:m,renderOrder:d.renderOrder,z:v,group:u},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=g,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=u),t++,p}function o(d,f,g,m,v,u){const p=a(d,f,g,m,v,u);g.transmission>0?n.push(p):g.transparent===!0?i.push(p):e.push(p)}function l(d,f,g,m,v,u){const p=a(d,f,g,m,v,u);g.transmission>0?n.unshift(p):g.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||pg),n.length>1&&n.sort(f||Fl),i.length>1&&i.sort(f||Fl)}function h(){for(let d=t,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function mg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new kl,s.set(n,[a])):i>=r.length?(a=new kl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function gg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function vg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let _g=0;function xg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Mg(s){const t=new gg,e=vg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new fe,a=new fe;function o(c){let h=0,d=0,f=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let g=0,m=0,v=0,u=0,p=0,M=0,x=0,b=0,P=0,T=0,w=0;c.sort(xg);for(let q=0,_=c.length;q<_;q++){const E=c[q],z=E.color,D=E.intensity,H=E.distance,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=z.r*D,d+=z.g*D,f+=z.b*D;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],D);w++}else if(E.isDirectionalLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const j=E.shadow,X=e.get(E);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=E.shadow.matrix,M++}n.directional[g]=B,g++}else if(E.isSpotLight){const B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(z).multiplyScalar(D),B.distance=H,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[v]=B;const j=E.shadow;if(E.map&&(n.spotLightMap[P]=E.map,P++,j.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,E.castShadow){const X=e.get(E);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=Y,b++}v++}else if(E.isRectAreaLight){const B=t.get(E);B.color.copy(z).multiplyScalar(D),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[u]=B,u++}else if(E.isPointLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const j=E.shadow,X=e.get(E);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=E.shadow.matrix,x++}n.point[m]=B,m++}else if(E.isHemisphereLight){const B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(D),B.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[p]=B,p++}}u>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==g||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==u||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==b||C.numSpotMaps!==P||C.numLightProbes!==w)&&(n.directional.length=g,n.spot.length=v,n.rectArea.length=u,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,C.directionalLength=g,C.pointLength=m,C.spotLength=v,C.rectAreaLength=u,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=b,C.numSpotMaps=P,C.numLightProbes=w,n.version=_g++)}function l(c,h){let d=0,f=0,g=0,m=0,v=0;const u=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(u),d++}else if(x.isSpotLight){const b=n.spot[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(u),g++}else if(x.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(u),a.identity(),r.copy(x.matrixWorld),r.premultiply(u),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(u),f++}else if(x.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(u),v++}}}return{setup:o,setupView:l,state:n}}function Bl(s){const t=new Mg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function yg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Bl(s),t.set(i,[o])):r>=a.length?(o=new Bl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Sg extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Eg extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function wg(s,t,e){let n=new No;const i=new ne,r=new ne,a=new ue,o=new Sg({depthPacking:nd}),l=new Eg,c={},h=e.maxTextureSize,d={[ei]:Je,[Je]:ei,[Pe]:Pe},f=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:bg,fragmentShader:Tg}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const m=new nn;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(m,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let p=this.type;this.render=function(T,w,C){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||T.length===0)return;const q=s.getRenderTarget(),_=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ti),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const D=p!==Un&&this.type===Un,H=p===Un&&this.type!==Un;for(let Y=0,B=T.length;Y<B;Y++){const j=T[Y],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ut=X.getFrameExtents();if(i.multiply(ut),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ut.x),i.x=r.x*ut.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ut.y),i.y=r.y*ut.y,X.mapSize.y=r.y)),X.map===null||D===!0||H===!0){const lt=this.type!==Un?{minFilter:be,magFilter:be}:{};X.map!==null&&X.map.dispose(),X.map=new ni(i.x,i.y,lt),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const et=X.getViewportCount();for(let lt=0;lt<et;lt++){const mt=X.getViewport(lt);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),z.viewport(a),X.updateMatrices(j,lt),n=X.getFrustum(),b(w,C,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Un&&M(X,C),X.needsUpdate=!1}p=this.type,u.needsUpdate=!1,s.setRenderTarget(q,_,E)};function M(T,w){const C=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ni(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(w,null,C,f,v,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(w,null,C,g,v,null)}function x(T,w,C,q){let _=null;const E=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)_=E;else if(_=C.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const z=_.uuid,D=w.uuid;let H=c[z];H===void 0&&(H={},c[z]=H);let Y=H[D];Y===void 0&&(Y=_.clone(),H[D]=Y,w.addEventListener("dispose",P)),_=Y}if(_.visible=w.visible,_.wireframe=w.wireframe,q===Un?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:d[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=s.properties.get(_);z.light=C}return _}function b(T,w,C,q,_){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Un)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const D=t.update(T),H=T.material;if(Array.isArray(H)){const Y=D.groups;for(let B=0,j=Y.length;B<j;B++){const X=Y[B],ut=H[X.materialIndex];if(ut&&ut.visible){const et=x(T,ut,q,_);T.onBeforeShadow(s,T,w,C,D,et,X),s.renderBufferDirect(C,null,D,et,T,X),T.onAfterShadow(s,T,w,C,D,et,X)}}}else if(H.visible){const Y=x(T,H,q,_);T.onBeforeShadow(s,T,w,C,D,Y,null),s.renderBufferDirect(C,null,D,Y,T,null),T.onAfterShadow(s,T,w,C,D,Y,null)}}const z=T.children;for(let D=0,H=z.length;D<H;D++)b(z[D],w,C,q,_)}function P(T){T.target.removeEventListener("dispose",P);for(const C in c){const q=c[C],_=T.target.uuid;_ in q&&(q[_].dispose(),delete q[_])}}}const Ag={[La]:Ia,[Da]:Oa,[Na]:Fa,[Yi]:Ua,[Ia]:La,[Oa]:Da,[Fa]:Na,[Ua]:Yi};function Rg(s){function t(){let N=!1;const Tt=new ue;let $=null;const tt=new ue(0,0,0,0);return{setMask:function(_t){$!==_t&&!N&&(s.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){N=_t},setClear:function(_t,yt,Yt,Ee,Ge){Ge===!0&&(_t*=Ee,yt*=Ee,Yt*=Ee),Tt.set(_t,yt,Yt,Ee),tt.equals(Tt)===!1&&(s.clearColor(_t,yt,Yt,Ee),tt.copy(Tt))},reset:function(){N=!1,$=null,tt.set(-1,0,0,0)}}}function e(){let N=!1,Tt=!1,$=null,tt=null,_t=null;return{setReversed:function(yt){Tt=yt},setTest:function(yt){yt?wt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(yt){$!==yt&&!N&&(s.depthMask(yt),$=yt)},setFunc:function(yt){if(Tt&&(yt=Ag[yt]),tt!==yt){switch(yt){case La:s.depthFunc(s.NEVER);break;case Ia:s.depthFunc(s.ALWAYS);break;case Da:s.depthFunc(s.LESS);break;case Yi:s.depthFunc(s.LEQUAL);break;case Na:s.depthFunc(s.EQUAL);break;case Ua:s.depthFunc(s.GEQUAL);break;case Oa:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=yt}},setLocked:function(yt){N=yt},setClear:function(yt){_t!==yt&&(s.clearDepth(yt),_t=yt)},reset:function(){N=!1,$=null,tt=null,_t=null}}}function n(){let N=!1,Tt=null,$=null,tt=null,_t=null,yt=null,Yt=null,Ee=null,Ge=null;return{setTest:function(Qt){N||(Qt?wt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Qt){Tt!==Qt&&!N&&(s.stencilMask(Qt),Tt=Qt)},setFunc:function(Qt,Me,un){($!==Qt||tt!==Me||_t!==un)&&(s.stencilFunc(Qt,Me,un),$=Qt,tt=Me,_t=un)},setOp:function(Qt,Me,un){(yt!==Qt||Yt!==Me||Ee!==un)&&(s.stencilOp(Qt,Me,un),yt=Qt,Yt=Me,Ee=un)},setLocked:function(Qt){N=Qt},setClear:function(Qt){Ge!==Qt&&(s.clearStencil(Qt),Ge=Qt)},reset:function(){N=!1,Tt=null,$=null,tt=null,_t=null,yt=null,Yt=null,Ee=null,Ge=null}}}const i=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},d=new WeakMap,f=[],g=null,m=!1,v=null,u=null,p=null,M=null,x=null,b=null,P=null,T=new $t(0,0,0),w=0,C=!1,q=null,_=null,E=null,z=null,D=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,B=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=B>=1):j.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=B>=2);let X=null,ut={};const et=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),mt=new ue().fromArray(et),Kt=new ue().fromArray(lt);function Z(N,Tt,$,tt){const _t=new Uint8Array(4),yt=s.createTexture();s.bindTexture(N,yt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<$;Yt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Tt,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(Tt+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return yt}const st={};st[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),wt(s.DEPTH_TEST),r.setFunc(Yi),Xt(!1),Ht(qo),wt(s.CULL_FACE),R(ti);function wt(N){c[N]!==!0&&(s.enable(N),c[N]=!0)}function St(N){c[N]!==!1&&(s.disable(N),c[N]=!1)}function at(N,Tt){return h[N]!==Tt?(s.bindFramebuffer(N,Tt),h[N]=Tt,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Tt),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Tt),!0):!1}function ct(N,Tt){let $=f,tt=!1;if(N){$=d.get(Tt),$===void 0&&($=[],d.set(Tt,$));const _t=N.textures;if($.length!==_t.length||$[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Yt=_t.length;yt<Yt;yt++)$[yt]=s.COLOR_ATTACHMENT0+yt;$.length=_t.length,tt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,tt=!0);tt&&s.drawBuffers($)}function Et(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const At={[pi]:s.FUNC_ADD,[Rh]:s.FUNC_SUBTRACT,[Ch]:s.FUNC_REVERSE_SUBTRACT};At[Ph]=s.MIN,At[Lh]=s.MAX;const Pt={[Ih]:s.ZERO,[Dh]:s.ONE,[Nh]:s.SRC_COLOR,[Ca]:s.SRC_ALPHA,[zh]:s.SRC_ALPHA_SATURATE,[kh]:s.DST_COLOR,[Oh]:s.DST_ALPHA,[Uh]:s.ONE_MINUS_SRC_COLOR,[Pa]:s.ONE_MINUS_SRC_ALPHA,[Bh]:s.ONE_MINUS_DST_COLOR,[Fh]:s.ONE_MINUS_DST_ALPHA,[Gh]:s.CONSTANT_COLOR,[Hh]:s.ONE_MINUS_CONSTANT_COLOR,[Vh]:s.CONSTANT_ALPHA,[Wh]:s.ONE_MINUS_CONSTANT_ALPHA};function R(N,Tt,$,tt,_t,yt,Yt,Ee,Ge,Qt){if(N===ti){m===!0&&(St(s.BLEND),m=!1);return}if(m===!1&&(wt(s.BLEND),m=!0),N!==Ah){if(N!==v||Qt!==C){if((u!==pi||x!==pi)&&(s.blendEquation(s.FUNC_ADD),u=pi,x=pi),Qt)switch(N){case Vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yo:s.blendFunc(s.ONE,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ko:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ko:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}p=null,M=null,b=null,P=null,T.set(0,0,0),w=0,v=N,C=Qt}return}_t=_t||Tt,yt=yt||$,Yt=Yt||tt,(Tt!==u||_t!==x)&&(s.blendEquationSeparate(At[Tt],At[_t]),u=Tt,x=_t),($!==p||tt!==M||yt!==b||Yt!==P)&&(s.blendFuncSeparate(Pt[$],Pt[tt],Pt[yt],Pt[Yt]),p=$,M=tt,b=yt,P=Yt),(Ee.equals(T)===!1||Ge!==w)&&(s.blendColor(Ee.r,Ee.g,Ee.b,Ge),T.copy(Ee),w=Ge),v=N,C=!1}function pe(N,Tt){N.side===Pe?St(s.CULL_FACE):wt(s.CULL_FACE);let $=N.side===Je;Tt&&($=!$),Xt($),N.blending===Vi&&N.transparent===!1?R(ti):R(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),i.setMask(N.colorWrite);const tt=N.stencilWrite;a.setTest(tt),tt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?wt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(N){q!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),q=N)}function Ht(N){N!==bh?(wt(s.CULL_FACE),N!==_&&(N===qo?s.cullFace(s.BACK):N===Th?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),_=N}function Nt(N){N!==E&&(Y&&s.lineWidth(N),E=N)}function ae(N,Tt,$){N?(wt(s.POLYGON_OFFSET_FILL),(z!==Tt||D!==$)&&(s.polygonOffset(Tt,$),z=Tt,D=$)):St(s.POLYGON_OFFSET_FILL)}function Gt(N){N?wt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function A(N){N===void 0&&(N=s.TEXTURE0+H-1),X!==N&&(s.activeTexture(N),X=N)}function y(N,Tt,$){$===void 0&&(X===null?$=s.TEXTURE0+H-1:$=X);let tt=ut[$];tt===void 0&&(tt={type:void 0,texture:void 0},ut[$]=tt),(tt.type!==N||tt.texture!==Tt)&&(X!==$&&(s.activeTexture($),X=$),s.bindTexture(N,Tt||st[N]),tt.type=N,tt.texture=Tt)}function G(){const N=ut[X];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(N){mt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),mt.copy(N))}function ft(N){Kt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Kt.copy(N))}function te(N,Tt){let $=l.get(Tt);$===void 0&&($=new WeakMap,l.set(Tt,$));let tt=$.get(N);tt===void 0&&(tt=s.getUniformBlockIndex(Tt,N.name),$.set(N,tt))}function qt(N,Tt){const tt=l.get(Tt).get(N);o.get(Tt)!==tt&&(s.uniformBlockBinding(Tt,tt,N.__bindingPointIndex),o.set(Tt,tt))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},X=null,ut={},h={},d=new WeakMap,f=[],g=null,m=!1,v=null,u=null,p=null,M=null,x=null,b=null,P=null,T=new $t(0,0,0),w=0,C=!1,q=null,_=null,E=null,z=null,D=null,mt.set(0,0,s.canvas.width,s.canvas.height),Kt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:wt,disable:St,bindFramebuffer:at,drawBuffers:ct,useProgram:Et,setBlending:R,setMaterial:pe,setFlipSided:Xt,setCullFace:Ht,setLineWidth:Nt,setPolygonOffset:ae,setScissorTest:Gt,activeTexture:A,bindTexture:y,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:Mt,texImage3D:Vt,updateUBOMapping:te,uniformBlockBinding:qt,texStorage2D:ie,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:Dt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Rt,scissor:Wt,viewport:ft,reset:he}}function zl(s,t,e,n){const i=Cg(n);switch(e){case Nc:return s*t;case Oc:return s*t;case Fc:return s*t*2;case Ro:return s*t/i.components*i.byteLength;case Co:return s*t/i.components*i.byteLength;case kc:return s*t*2/i.components*i.byteLength;case Po:return s*t*2/i.components*i.byteLength;case Uc:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case Lo:return s*t*4/i.components*i.byteLength;case lr:case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case hr:case dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Wa:return Math.max(s,16)*Math.max(t,8)/4;case Ga:case Va:return Math.max(s,8)*Math.max(t,8)/2;case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case eo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case no:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case io:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ao:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case oo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ur:case lo:case co:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bc:case ho:return Math.ceil(s/4)*Math.ceil(t/4)*8;case uo:case fo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cg(s){switch(s){case kn:case Lc:return{byteLength:1,components:1};case bs:case Ic:case ws:return{byteLength:2,components:1};case wo:case Ao:return{byteLength:2,components:4};case Mi:case To:case bn:return{byteLength:4,components:1};case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Pg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):Sr("canvas")}function v(A,y,G){let J=1;const it=Gt(A);if((it.width>G||it.height>G)&&(J=G/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Q=Math.floor(J*it.width),Dt=Math.floor(J*it.height);d===void 0&&(d=m(Q,Dt));const vt=y?m(Q,Dt):d;return vt.width=Q,vt.height=Dt,vt.getContext("2d").drawImage(A,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Dt+")."),vt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function u(A){return A.generateMipmaps&&A.minFilter!==be&&A.minFilter!==gn}function p(A){s.generateMipmap(A)}function M(A,y,G,J,it=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=y;if(y===s.RED&&(G===s.FLOAT&&(Q=s.R32F),G===s.HALF_FLOAT&&(Q=s.R16F),G===s.UNSIGNED_BYTE&&(Q=s.R8)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.R8UI),G===s.UNSIGNED_SHORT&&(Q=s.R16UI),G===s.UNSIGNED_INT&&(Q=s.R32UI),G===s.BYTE&&(Q=s.R8I),G===s.SHORT&&(Q=s.R16I),G===s.INT&&(Q=s.R32I)),y===s.RG&&(G===s.FLOAT&&(Q=s.RG32F),G===s.HALF_FLOAT&&(Q=s.RG16F),G===s.UNSIGNED_BYTE&&(Q=s.RG8)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RG8UI),G===s.UNSIGNED_SHORT&&(Q=s.RG16UI),G===s.UNSIGNED_INT&&(Q=s.RG32UI),G===s.BYTE&&(Q=s.RG8I),G===s.SHORT&&(Q=s.RG16I),G===s.INT&&(Q=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),G===s.UNSIGNED_INT&&(Q=s.RGB32UI),G===s.BYTE&&(Q=s.RGB8I),G===s.SHORT&&(Q=s.RGB16I),G===s.INT&&(Q=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),G===s.UNSIGNED_INT&&(Q=s.RGBA32UI),G===s.BYTE&&(Q=s.RGBA8I),G===s.SHORT&&(Q=s.RGBA16I),G===s.INT&&(Q=s.RGBA32I)),y===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),y===s.RGBA){const Dt=it?_r:ce.getTransfer(J);G===s.FLOAT&&(Q=s.RGBA32F),G===s.HALF_FLOAT&&(Q=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Q=Dt===xe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(A,y){let G;return A?y===null||y===Mi||y===Zi?G=s.DEPTH24_STENCIL8:y===bn?G=s.DEPTH32F_STENCIL8:y===bs&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mi||y===Zi?G=s.DEPTH_COMPONENT24:y===bn?G=s.DEPTH_COMPONENT32F:y===bs&&(G=s.DEPTH_COMPONENT16),G}function b(A,y){return u(A)===!0||A.isFramebufferTexture&&A.minFilter!==be&&A.minFilter!==gn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function P(A){const y=A.target;y.removeEventListener("dispose",P),w(y),y.isVideoTexture&&h.delete(y)}function T(A){const y=A.target;y.removeEventListener("dispose",T),q(y)}function w(A){const y=n.get(A);if(y.__webglInit===void 0)return;const G=A.source,J=f.get(G);if(J){const it=J[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&C(A),Object.keys(J).length===0&&f.delete(G)}n.remove(A)}function C(A){const y=n.get(A);s.deleteTexture(y.__webglTexture);const G=A.source,J=f.get(G);delete J[y.__cacheKey],a.memory.textures--}function q(A){const y=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let it=0;it<y.__webglFramebuffer[J].length;it++)s.deleteFramebuffer(y.__webglFramebuffer[J][it]);else s.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)s.deleteFramebuffer(y.__webglFramebuffer[J]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=A.textures;for(let J=0,it=G.length;J<it;J++){const Q=n.get(G[J]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(A)}let _=0;function E(){_=0}function z(){const A=_;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),_+=1,A}function D(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function H(A,y){const G=n.get(A);if(A.isVideoTexture&&Nt(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(G,A,y);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function Y(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Kt(G,A,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function B(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Kt(G,A,y);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function j(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Z(G,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}const X={[Es]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[za]:s.MIRRORED_REPEAT},ut={[be]:s.NEAREST,[td]:s.NEAREST_MIPMAP_NEAREST,[Ds]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Nr]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},et={[sd]:s.NEVER,[hd]:s.ALWAYS,[rd]:s.LESS,[Gc]:s.LEQUAL,[ad]:s.EQUAL,[cd]:s.GEQUAL,[od]:s.GREATER,[ld]:s.NOTEQUAL};function lt(A,y){if(y.type===bn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===gn||y.magFilter===Nr||y.magFilter===Ds||y.magFilter===gi||y.minFilter===gn||y.minFilter===Nr||y.minFilter===Ds||y.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,X[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,X[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,X[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ut[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ut[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===be||y.minFilter!==Ds&&y.minFilter!==gi||y.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function mt(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",P));const J=y.source;let it=f.get(J);it===void 0&&(it={},f.set(J,it));const Q=D(y);if(Q!==A.__cacheKey){it[Q]===void 0&&(it[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[Q].usedTimes++;const Dt=it[A.__cacheKey];Dt!==void 0&&(it[A.__cacheKey].usedTimes--,Dt.usedTimes===0&&C(y)),A.__cacheKey=Q,A.__webglTexture=it[Q].texture}return G}function Kt(A,y,G){let J=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=s.TEXTURE_3D);const it=mt(A,y),Q=y.source;e.bindTexture(J,A.__webglTexture,s.TEXTURE0+G);const Dt=n.get(Q);if(Q.version!==Dt.__version||it===!0){e.activeTexture(s.TEXTURE0+G);const vt=ce.getPrimaries(ce.workingColorSpace),Rt=y.colorSpace===Qn?null:ce.getPrimaries(y.colorSpace),ie=y.colorSpace===Qn||vt===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let rt=v(y.image,!1,i.maxTextureSize);rt=ae(y,rt);const Mt=r.convert(y.format,y.colorSpace),Vt=r.convert(y.type);let Wt=M(y.internalFormat,Mt,Vt,y.colorSpace,y.isVideoTexture);lt(J,y);let ft;const te=y.mipmaps,qt=y.isVideoTexture!==!0,he=Dt.__version===void 0||it===!0,N=Q.dataReady,Tt=b(y,rt);if(y.isDepthTexture)Wt=x(y.format===ji,y.type),he&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Wt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Wt,rt.width,rt.height,0,Mt,Vt,null));else if(y.isDataTexture)if(te.length>0){qt&&he&&e.texStorage2D(s.TEXTURE_2D,Tt,Wt,te[0].width,te[0].height);for(let $=0,tt=te.length;$<tt;$++)ft=te[$],qt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,ft.width,ft.height,Mt,Vt,ft.data):e.texImage2D(s.TEXTURE_2D,$,Wt,ft.width,ft.height,0,Mt,Vt,ft.data);y.generateMipmaps=!1}else qt?(he&&e.texStorage2D(s.TEXTURE_2D,Tt,Wt,rt.width,rt.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,Mt,Vt,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Wt,rt.width,rt.height,0,Mt,Vt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){qt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Wt,te[0].width,te[0].height,rt.depth);for(let $=0,tt=te.length;$<tt;$++)if(ft=te[$],y.format!==_n)if(Mt!==null)if(qt){if(N)if(y.layerUpdates.size>0){const _t=zl(ft.width,ft.height,y.format,y.type);for(const yt of y.layerUpdates){const Yt=ft.data.subarray(yt*_t/ft.data.BYTES_PER_ELEMENT,(yt+1)*_t/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,yt,ft.width,ft.height,1,Mt,Yt,0,0)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,ft.width,ft.height,rt.depth,Mt,ft.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Wt,ft.width,ft.height,rt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,ft.width,ft.height,rt.depth,Mt,Vt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Wt,ft.width,ft.height,rt.depth,0,Mt,Vt,ft.data)}else{qt&&he&&e.texStorage2D(s.TEXTURE_2D,Tt,Wt,te[0].width,te[0].height);for(let $=0,tt=te.length;$<tt;$++)ft=te[$],y.format!==_n?Mt!==null?qt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,ft.width,ft.height,Mt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,ft.width,ft.height,Mt,Vt,ft.data):e.texImage2D(s.TEXTURE_2D,$,Wt,ft.width,ft.height,0,Mt,Vt,ft.data)}else if(y.isDataArrayTexture)if(qt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Wt,rt.width,rt.height,rt.depth),N)if(y.layerUpdates.size>0){const $=zl(rt.width,rt.height,y.format,y.type);for(const tt of y.layerUpdates){const _t=rt.data.subarray(tt*$/rt.data.BYTES_PER_ELEMENT,(tt+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,Mt,Vt,_t)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Vt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Wt,rt.width,rt.height,rt.depth,0,Mt,Vt,rt.data);else if(y.isData3DTexture)qt?(he&&e.texStorage3D(s.TEXTURE_3D,Tt,Wt,rt.width,rt.height,rt.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Vt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Wt,rt.width,rt.height,rt.depth,0,Mt,Vt,rt.data);else if(y.isFramebufferTexture){if(he)if(qt)e.texStorage2D(s.TEXTURE_2D,Tt,Wt,rt.width,rt.height);else{let $=rt.width,tt=rt.height;for(let _t=0;_t<Tt;_t++)e.texImage2D(s.TEXTURE_2D,_t,Wt,$,tt,0,Mt,Vt,null),$>>=1,tt>>=1}}else if(te.length>0){if(qt&&he){const $=Gt(te[0]);e.texStorage2D(s.TEXTURE_2D,Tt,Wt,$.width,$.height)}for(let $=0,tt=te.length;$<tt;$++)ft=te[$],qt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Mt,Vt,ft):e.texImage2D(s.TEXTURE_2D,$,Wt,Mt,Vt,ft);y.generateMipmaps=!1}else if(qt){if(he){const $=Gt(rt);e.texStorage2D(s.TEXTURE_2D,Tt,Wt,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Vt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Wt,Mt,Vt,rt);u(y)&&p(J),Dt.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Z(A,y,G){if(y.image.length!==6)return;const J=mt(A,y),it=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);const Q=n.get(it);if(it.version!==Q.__version||J===!0){e.activeTexture(s.TEXTURE0+G);const Dt=ce.getPrimaries(ce.workingColorSpace),vt=y.colorSpace===Qn?null:ce.getPrimaries(y.colorSpace),Rt=y.colorSpace===Qn||Dt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const ie=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,Mt=[];for(let tt=0;tt<6;tt++)!ie&&!rt?Mt[tt]=v(y.image[tt],!0,i.maxCubemapSize):Mt[tt]=rt?y.image[tt].image:y.image[tt],Mt[tt]=ae(y,Mt[tt]);const Vt=Mt[0],Wt=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),te=M(y.internalFormat,Wt,ft,y.colorSpace),qt=y.isVideoTexture!==!0,he=Q.__version===void 0||J===!0,N=it.dataReady;let Tt=b(y,Vt);lt(s.TEXTURE_CUBE_MAP,y);let $;if(ie){qt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,te,Vt.width,Vt.height);for(let tt=0;tt<6;tt++){$=Mt[tt].mipmaps;for(let _t=0;_t<$.length;_t++){const yt=$[_t];y.format!==_n?Wt!==null?qt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,yt.width,yt.height,Wt,yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,te,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,yt.width,yt.height,Wt,ft,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,te,yt.width,yt.height,0,Wt,ft,yt.data)}}}else{if($=y.mipmaps,qt&&he){$.length>0&&Tt++;const tt=Gt(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){qt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Mt[tt].width,Mt[tt].height,Wt,ft,Mt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Mt[tt].width,Mt[tt].height,0,Wt,ft,Mt[tt].data);for(let _t=0;_t<$.length;_t++){const Yt=$[_t].image[tt].image;qt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Yt.width,Yt.height,Wt,ft,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,te,Yt.width,Yt.height,0,Wt,ft,Yt.data)}}else{qt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Wt,ft,Mt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Wt,ft,Mt[tt]);for(let _t=0;_t<$.length;_t++){const yt=$[_t];qt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Wt,ft,yt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,te,Wt,ft,yt.image[tt])}}}u(y)&&p(s.TEXTURE_CUBE_MAP),Q.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function st(A,y,G,J,it,Q){const Dt=r.convert(G.format,G.colorSpace),vt=r.convert(G.type),Rt=M(G.internalFormat,Dt,vt,G.colorSpace);if(!n.get(y).__hasExternalTextures){const rt=Math.max(1,y.width>>Q),Mt=Math.max(1,y.height>>Q);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Rt,rt,Mt,y.depth,0,Dt,vt,null):e.texImage2D(it,Q,Rt,rt,Mt,0,Dt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Ht(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,it,n.get(G).__webglTexture,0,Xt(y)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,it,n.get(G).__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(A,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){const J=y.depthTexture,it=J&&J.isDepthTexture?J.type:null,Q=x(y.stencilBuffer,it),Dt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=Xt(y);Ht(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,Q,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,Q,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Q,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,A)}else{const J=y.textures;for(let it=0;it<J.length;it++){const Q=J[it],Dt=r.convert(Q.format,Q.colorSpace),vt=r.convert(Q.type),Rt=M(Q.internalFormat,Dt,vt,Q.colorSpace),ie=Xt(y);G&&Ht(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Rt,y.width,y.height):Ht(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,Rt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Rt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);const J=n.get(y.depthTexture).__webglTexture,it=Xt(y);if(y.depthTexture.format===Wi)Ht(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(y.depthTexture.format===ji)Ht(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function at(A){const y=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){const it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=J}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");St(y.__webglFramebuffer,A)}else if(G){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=s.createRenderbuffer(),wt(y.__webglDepthbuffer[J],A,!1);else{const it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),wt(y.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(A,y,G){const J=n.get(A);y!==void 0&&st(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&at(A)}function Et(A){const y=A.texture,G=n.get(A),J=n.get(y);A.addEventListener("dispose",T);const it=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=y.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let Rt=0;Rt<y.mipmaps.length;Rt++)G.__webglFramebuffer[vt][Rt]=s.createFramebuffer()}else G.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<y.mipmaps.length;vt++)G.__webglFramebuffer[vt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let vt=0,Rt=it.length;vt<Rt;vt++){const ie=n.get(it[vt]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&Ht(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let vt=0;vt<it.length;vt++){const Rt=it[vt];G.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[vt]);const ie=r.convert(Rt.format,Rt.colorSpace),rt=r.convert(Rt.type),Mt=M(Rt.internalFormat,ie,rt,Rt.colorSpace,A.isXRRenderTarget===!0),Vt=Xt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,Mt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,G.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),wt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),lt(s.TEXTURE_CUBE_MAP,y);for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)st(G.__webglFramebuffer[vt][Rt],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt);else st(G.__webglFramebuffer[vt],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);u(y)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let vt=0,Rt=it.length;vt<Rt;vt++){const ie=it[vt],rt=n.get(ie);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),lt(s.TEXTURE_2D,ie),st(G.__webglFramebuffer,A,ie,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),u(ie)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(vt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,J.__webglTexture),lt(vt,y),y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)st(G.__webglFramebuffer[Rt],A,y,s.COLOR_ATTACHMENT0,vt,Rt);else st(G.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,vt,0);u(y)&&p(vt),e.unbindTexture()}A.depthBuffer&&at(A)}function At(A){const y=A.textures;for(let G=0,J=y.length;G<J;G++){const it=y[G];if(u(it)){const Q=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Dt=n.get(it).__webglTexture;e.bindTexture(Q,Dt),p(Q),e.unbindTexture()}}}const Pt=[],R=[];function pe(A){if(A.samples>0){if(Ht(A)===!1){const y=A.textures,G=A.width,J=A.height;let it=s.COLOR_BUFFER_BIT;const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(A),vt=y.length>1;if(vt)for(let Rt=0;Rt<y.length;Rt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<y.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);const ie=n.get(y[Rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,G,J,0,0,G,J,it,s.NEAREST),l===!0&&(Pt.length=0,R.length=0,Pt.push(s.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Pt.push(Q),R.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Rt=0;Rt<y.length;Rt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);const ie=n.get(y[Rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,ie,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Xt(A){return Math.min(i.maxSamples,A.samples)}function Ht(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Nt(A){const y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function ae(A,y){const G=A.colorSpace,J=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Bn&&G!==Qn&&(ce.getTransfer(G)===xe?(J!==_n||it!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=E,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=B,this.setTextureCube=j,this.rebindTextures=ct,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Ht}function Lg(s,t){function e(n,i=Qn){let r;const a=ce.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===wo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return s.BYTE;if(n===Ic)return s.SHORT;if(n===bs)return s.UNSIGNED_SHORT;if(n===To)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===ws)return s.HALF_FLOAT;if(n===Nc)return s.ALPHA;if(n===Uc)return s.RGB;if(n===_n)return s.RGBA;if(n===Oc)return s.LUMINANCE;if(n===Fc)return s.LUMINANCE_ALPHA;if(n===Wi)return s.DEPTH_COMPONENT;if(n===ji)return s.DEPTH_STENCIL;if(n===Ro)return s.RED;if(n===Co)return s.RED_INTEGER;if(n===kc)return s.RG;if(n===Po)return s.RG_INTEGER;if(n===Lo)return s.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===dr)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Ha||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Ka||n===Za||n===ja||n===Ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===no)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===io)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ur||n===lo||n===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ur)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===ho||n===uo||n===fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ur)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Ig extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dg={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const u=e.getJointPose(v,n),p=this._getHandJoint(c,v);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),g=.02,m=.005;c.inputState.pinching&&f>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`;class Og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ii({vertexShader:Ng,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fg extends Qi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,g=null,m=null;const v=new Og,u=e.getContextAttributes();let p=null,M=null;const x=[],b=[],P=new ne;let T=null;const w=new en;w.layers.enable(1),w.viewport=new ue;const C=new en;C.layers.enable(2),C.viewport=new ue;const q=[w,C],_=new Ig;_.layers.enable(1),_.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=x[Z];return st===void 0&&(st=new la,x[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=x[Z];return st===void 0&&(st=new la,x[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=x[Z];return st===void 0&&(st=new la,x[Z]=st),st.getHandSpace()};function D(Z){const st=b.indexOf(Z.inputSource);if(st===-1)return;const wt=x[st];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||a),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<x.length;Z++){const st=b[Z];st!==null&&(b[Z]=null,x[Z].disconnect(st))}E=null,z=null,v.reset(),t.setRenderTarget(p),g=null,f=null,d=null,i=null,M=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Y),u.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const st={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new ni(g.framebufferWidth,g.framebufferHeight,{format:_n,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil})}else{let st=null,wt=null,St=null;u.depth&&(St=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=u.stencil?ji:Wi,wt=u.stencil?Zi:Mi);const at={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(at),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ni(f.textureWidth,f.textureHeight,{format:_n,type:kn,depthTexture:new th(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(Z){for(let st=0;st<Z.removed.length;st++){const wt=Z.removed[st],St=b.indexOf(wt);St>=0&&(b[St]=null,x[St].disconnect(wt))}for(let st=0;st<Z.added.length;st++){const wt=Z.added[st];let St=b.indexOf(wt);if(St===-1){for(let ct=0;ct<x.length;ct++)if(ct>=b.length){b.push(wt),St=ct;break}else if(b[ct]===null){b[ct]=wt,St=ct;break}if(St===-1)break}const at=x[St];at&&at.connect(wt)}}const B=new I,j=new I;function X(Z,st,wt){B.setFromMatrixPosition(st.matrixWorld),j.setFromMatrixPosition(wt.matrixWorld);const St=B.distanceTo(j),at=st.projectionMatrix.elements,ct=wt.projectionMatrix.elements,Et=at[14]/(at[10]-1),At=at[14]/(at[10]+1),Pt=(at[9]+1)/at[5],R=(at[9]-1)/at[5],pe=(at[8]-1)/at[0],Xt=(ct[8]+1)/ct[0],Ht=Et*pe,Nt=Et*Xt,ae=St/(-pe+Xt),Gt=ae*-pe;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Gt),Z.translateZ(ae),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),at[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const A=Et+ae,y=At+ae,G=Ht-Gt,J=Nt+(St-Gt),it=Pt*At/y*A,Q=R*At/y*A;Z.projectionMatrix.makePerspective(G,J,it,Q,A,y),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ut(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let st=Z.near,wt=Z.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(wt=v.depthFar)),_.near=C.near=w.near=st,_.far=C.far=w.far=wt,(E!==_.near||z!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,z=_.far);const St=Z.parent,at=_.cameras;ut(_,St);for(let ct=0;ct<at.length;ct++)ut(at[ct],St);at.length===2?X(_,w,C):_.projectionMatrix.copy(w.projectionMatrix),et(Z,_,St)};function et(Z,st,wt){wt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ts*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let lt=null;function mt(Z,st){if(h=st.getViewerPose(c||a),m=st,h!==null){const wt=h.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let St=!1;wt.length!==_.cameras.length&&(_.cameras.length=0,St=!0);for(let ct=0;ct<wt.length;ct++){const Et=wt[ct];let At=null;if(g!==null)At=g.getViewport(Et);else{const R=d.getViewSubImage(f,Et);At=R.viewport,ct===0&&(t.setRenderTargetTextures(M,R.colorTexture,f.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(M))}let Pt=q[ct];Pt===void 0&&(Pt=new en,Pt.layers.enable(ct),Pt.viewport=new ue,q[ct]=Pt),Pt.matrix.fromArray(Et.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Et.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(At.x,At.y,At.width,At.height),ct===0&&(_.matrix.copy(Pt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),St===!0&&_.cameras.push(Pt)}const at=i.enabledFeatures;if(at&&at.includes("depth-sensing")){const ct=d.getDepthInformation(wt[0]);ct&&ct.isValid&&ct.texture&&v.init(t,ct,i.renderState)}}for(let wt=0;wt<x.length;wt++){const St=b[wt],at=x[wt];St!==null&&at!==void 0&&at.update(St,st,c||a)}lt&&lt(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const Kt=new Qc;Kt.setAnimationLoop(mt),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}}const hi=new wn,kg=new fe;function Bg(s,t){function e(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function n(u,p){p.color.getRGB(u.fogColor.value,Zc(s)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function i(u,p,M,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(u,p):p.isMeshToonMaterial?(r(u,p),d(u,p)):p.isMeshPhongMaterial?(r(u,p),h(u,p)):p.isMeshStandardMaterial?(r(u,p),f(u,p),p.isMeshPhysicalMaterial&&g(u,p,b)):p.isMeshMatcapMaterial?(r(u,p),m(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),v(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(a(u,p),p.isLineDashedMaterial&&o(u,p)):p.isPointsMaterial?l(u,p,M,x):p.isSpriteMaterial?c(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,e(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===Je&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,e(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===Je&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,e(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,e(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,b=M.envMapRotation;x&&(u.envMap.value=x,hi.copy(b),hi.x*=-1,hi.y*=-1,hi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),u.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(hi)),u.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,u.aoMapTransform))}function a(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform))}function o(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,M,x){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*M,u.scale.value=x*.5,p.map&&(u.map.value=p.map,e(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function c(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function h(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function d(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function f(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function g(u,p,M){u.ior.value=p.ior,p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,u.specularIntensityMapTransform))}function m(u,p){p.matcap&&(u.matcap.value=p.matcap)}function v(u,p){const M=t.get(p).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zg(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const b=x.program;n.uniformBlockBinding(M,b)}function c(M,x){let b=i[M.id];b===void 0&&(m(M),b=h(M),i[M.id]=b,M.addEventListener("dispose",u));const P=x.program;n.updateUBOMapping(M,P);const T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){const x=d();M.__bindingPointIndex=x;const b=s.createBuffer(),P=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=i[M.id],b=M.uniforms,P=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,w=b.length;T<w;T++){const C=Array.isArray(b[T])?b[T]:[b[T]];for(let q=0,_=C.length;q<_;q++){const E=C[q];if(g(E,T,q,P)===!0){const z=E.__offset,D=Array.isArray(E.value)?E.value:[E.value];let H=0;for(let Y=0;Y<D.length;Y++){const B=D[Y],j=v(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,z+H,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(M,x,b,P){const T=M.value,w=x+"_"+b;if(P[w]===void 0)return typeof T=="number"||typeof T=="boolean"?P[w]=T:P[w]=T.clone(),!0;{const C=P[w];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return P[w]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(M){const x=M.uniforms;let b=0;const P=16;for(let w=0,C=x.length;w<C;w++){const q=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,E=q.length;_<E;_++){const z=q[_],D=Array.isArray(z.value)?z.value:[z.value];for(let H=0,Y=D.length;H<Y;H++){const B=D[H],j=v(B),X=b%P,ut=X%j.boundary,et=X+ut;b+=ut,et!==0&&P-et<j.storage&&(b+=P-et),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=j.storage}}}const T=b%P;return T>0&&(b+=P-T),M.__size=b,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function u(M){const x=M.target;x.removeEventListener("dispose",u);const b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Gg{constructor(t={}){const{canvas:e=Ad(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),m=new Int32Array(4);let v=null,u=null;const p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=Fn,this.toneMappingExposure=1;const x=this;let b=!1,P=0,T=0,w=null,C=-1,q=null;const _=new ue,E=new ue;let z=null;const D=new $t(0);let H=0,Y=e.width,B=e.height,j=1,X=null,ut=null;const et=new ue(0,0,Y,B),lt=new ue(0,0,Y,B);let mt=!1;const Kt=new No;let Z=!1,st=!1;const wt=new fe,St=new fe,at=new I,ct=new ue,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Pt(){return w===null?j:1}let R=n;function pe(S,U){return e.getContext(S,U)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Eo}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",yt,!1),R===null){const U="webgl2";if(R=pe(U,S),R===null)throw pe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Xt,Ht,Nt,ae,Gt,A,y,G,J,it,Q,Dt,vt,Rt,ie,rt,Mt,Vt,Wt,ft,te,qt,he,N;function Tt(){Xt=new qp(R),Xt.init(),qt=new Lg(R,Xt),Ht=new zp(R,Xt,t,qt),Nt=new Rg(R),Ht.reverseDepthBuffer&&Nt.buffers.depth.setReversed(!0),ae=new Kp(R),Gt=new fg,A=new Pg(R,Xt,Nt,Gt,Ht,qt,ae),y=new Hp(x),G=new Xp(x),J=new eu(R),he=new kp(R,J),it=new Yp(R,J,ae,he),Q=new jp(R,it,J,ae),Wt=new Zp(R,Ht,A),rt=new Gp(Gt),Dt=new ug(x,y,G,Xt,Ht,he,rt),vt=new Bg(x,Gt),Rt=new mg,ie=new yg(Xt),Vt=new Fp(x,y,G,Nt,Q,f,l),Mt=new wg(x,Q,Ht),N=new zg(R,ae,Ht,Nt),ft=new Bp(R,Xt,ae),te=new $p(R,Xt,ae),ae.programs=Dt.programs,x.capabilities=Ht,x.extensions=Xt,x.properties=Gt,x.renderLists=Rt,x.shadowMap=Mt,x.state=Nt,x.info=ae}Tt();const $=new Fg(x,R);this.xr=$,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const S=Xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S!==void 0&&(j=S,this.setSize(Y,B,!1))},this.getSize=function(S){return S.set(Y,B)},this.setSize=function(S,U,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=S,B=U,e.width=Math.floor(S*j),e.height=Math.floor(U*j),V===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Y*j,B*j).floor()},this.setDrawingBufferSize=function(S,U,V){Y=S,B=U,j=V,e.width=Math.floor(S*V),e.height=Math.floor(U*V),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(_)},this.getViewport=function(S){return S.copy(et)},this.setViewport=function(S,U,V,W){S.isVector4?et.set(S.x,S.y,S.z,S.w):et.set(S,U,V,W),Nt.viewport(_.copy(et).multiplyScalar(j).round())},this.getScissor=function(S){return S.copy(lt)},this.setScissor=function(S,U,V,W){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,U,V,W),Nt.scissor(E.copy(lt).multiplyScalar(j).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(S){Nt.setScissorTest(mt=S)},this.setOpaqueSort=function(S){X=S},this.setTransparentSort=function(S){ut=S},this.getClearColor=function(S){return S.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(S=!0,U=!0,V=!0){let W=0;if(S){let O=!1;if(w!==null){const ot=w.texture.format;O=ot===Lo||ot===Po||ot===Co}if(O){const ot=w.texture.type,xt=ot===kn||ot===Mi||ot===bs||ot===Zi||ot===wo||ot===Ao,Ct=Vt.getClearColor(),pt=Vt.getClearAlpha(),kt=Ct.r,zt=Ct.g,Ut=Ct.b;xt?(g[0]=kt,g[1]=zt,g[2]=Ut,g[3]=pt,R.clearBufferuiv(R.COLOR,0,g)):(m[0]=kt,m[1]=zt,m[2]=Ut,m[3]=pt,R.clearBufferiv(R.COLOR,0,m))}else W|=R.COLOR_BUFFER_BIT}U&&(W|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),V&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Rt.dispose(),ie.dispose(),Gt.dispose(),y.dispose(),G.dispose(),Q.dispose(),he.dispose(),N.dispose(),Dt.dispose(),$.dispose(),$.removeEventListener("sessionstart",rs),$.removeEventListener("sessionend",Rs),An.stop()};function tt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const S=ae.autoReset,U=Mt.enabled,V=Mt.autoUpdate,W=Mt.needsUpdate,O=Mt.type;Tt(),ae.autoReset=S,Mt.enabled=U,Mt.autoUpdate=V,Mt.needsUpdate=W,Mt.type=O}function yt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Yt(S){const U=S.target;U.removeEventListener("dispose",Yt),Ee(U)}function Ee(S){Ge(S),Gt.remove(S)}function Ge(S){const U=Gt.get(S).programs;U!==void 0&&(U.forEach(function(V){Dt.releaseProgram(V)}),S.isShaderMaterial&&Dt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,V,W,O,ot){U===null&&(U=Et);const xt=O.isMesh&&O.matrixWorld.determinant()<0,Ct=Ls(S,U,V,W,O);Nt.setMaterial(W,xt);let pt=V.index,kt=1;if(W.wireframe===!0){if(pt=it.getWireframeAttribute(V),pt===void 0)return;kt=2}const zt=V.drawRange,Ut=V.attributes.position;let oe=zt.start*kt,de=(zt.start+zt.count)*kt;ot!==null&&(oe=Math.max(oe,ot.start*kt),de=Math.min(de,(ot.start+ot.count)*kt)),pt!==null?(oe=Math.max(oe,0),de=Math.min(de,pt.count)):Ut!=null&&(oe=Math.max(oe,0),de=Math.min(de,Ut.count));const ge=de-oe;if(ge<0||ge===1/0)return;he.setup(O,W,Ct,V,pt);let ke,re=ft;if(pt!==null&&(ke=J.get(pt),re=te,re.setIndex(ke)),O.isMesh)W.wireframe===!0?(Nt.setLineWidth(W.wireframeLinewidth*Pt()),re.setMode(R.LINES)):re.setMode(R.TRIANGLES);else if(O.isLine){let Ot=W.linewidth;Ot===void 0&&(Ot=1),Nt.setLineWidth(Ot*Pt()),O.isLineSegments?re.setMode(R.LINES):O.isLineLoop?re.setMode(R.LINE_LOOP):re.setMode(R.LINE_STRIP)}else O.isPoints?re.setMode(R.POINTS):O.isSprite&&re.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ot=O._multiDrawStarts,Ce=O._multiDrawCounts,se=O._multiDrawCount,Ye=pt?J.get(pt).bytesPerElement:1,Wn=Gt.get(W).currentProgram.getUniforms();for(let $e=0;$e<se;$e++)Wn.setValue(R,"_gl_DrawID",$e),re.render(Ot[$e]/Ye,Ce[$e])}else if(O.isInstancedMesh)re.renderInstances(oe,ge,O.count);else if(V.isInstancedBufferGeometry){const Ot=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ce=Math.min(V.instanceCount,Ot);re.renderInstances(oe,ge,Ce)}else re.render(oe,ge)};function Qt(S,U,V){S.transparent===!0&&S.side===Pe&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,Si(S,U,V),S.side=ei,S.needsUpdate=!0,Si(S,U,V),S.side=Pe):Si(S,U,V)}this.compile=function(S,U,V=null){V===null&&(V=S),u=ie.get(V),u.init(U),M.push(u),V.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),S!==V&&S.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();const W=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ot=O.material;if(ot)if(Array.isArray(ot))for(let xt=0;xt<ot.length;xt++){const Ct=ot[xt];Qt(Ct,V,O),W.add(Ct)}else Qt(ot,V,O),W.add(ot)}),M.pop(),u=null,W},this.compileAsync=function(S,U,V=null){const W=this.compile(S,U,V);return new Promise(O=>{function ot(){if(W.forEach(function(xt){Gt.get(xt).currentProgram.isReady()&&W.delete(xt)}),W.size===0){O(S);return}setTimeout(ot,10)}Xt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Me=null;function un(S){Me&&Me(S)}function rs(){An.stop()}function Rs(){An.start()}const An=new Qc;An.setAnimationLoop(un),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(S){Me=S,$.setAnimationLoop(S),S===null?An.stop():An.start()},$.addEventListener("sessionstart",rs),$.addEventListener("sessionend",Rs),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(U),U=$.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,w),u=ie.get(S,M.length),u.init(U),M.push(u),St.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Kt.setFromProjectionMatrix(St),st=this.localClippingEnabled,Z=rt.init(this.clippingPlanes,st),v=Rt.get(S,p.length),v.init(),p.push(v),$.enabled===!0&&$.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&as(ot,U,-1/0,x.sortObjects)}as(S,U,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(X,ut),At=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,At&&Vt.addToRenderList(v,S),this.info.render.frame++,Z===!0&&rt.beginShadows();const V=u.state.shadowsArray;Mt.render(V,S,U),Z===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=v.opaque,O=v.transmissive;if(u.setupLights(),U.isArrayCamera){const ot=U.cameras;if(O.length>0)for(let xt=0,Ct=ot.length;xt<Ct;xt++){const pt=ot[xt];Ps(W,O,S,pt)}At&&Vt.render(S);for(let xt=0,Ct=ot.length;xt<Ct;xt++){const pt=ot[xt];Cs(v,S,pt,pt.viewport)}}else O.length>0&&Ps(W,O,S,U),At&&Vt.render(S),Cs(v,S,U);w!==null&&(A.updateMultisampleRenderTarget(w),A.updateRenderTargetMipmap(w)),S.isScene===!0&&S.onAfterRender(x,S,U),he.resetDefaultState(),C=-1,q=null,M.pop(),M.length>0?(u=M[M.length-1],Z===!0&&rt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function as(S,U,V,W){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Kt.intersectsSprite(S)){W&&ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(St);const xt=Q.update(S),Ct=S.material;Ct.visible&&v.push(S,xt,Ct,V,ct.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Kt.intersectsObject(S))){const xt=Q.update(S),Ct=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ct.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),ct.copy(xt.boundingSphere.center)),ct.applyMatrix4(S.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){const pt=xt.groups;for(let kt=0,zt=pt.length;kt<zt;kt++){const Ut=pt[kt],oe=Ct[Ut.materialIndex];oe&&oe.visible&&v.push(S,xt,oe,V,ct.z,Ut)}}else Ct.visible&&v.push(S,xt,Ct,V,ct.z,null)}}const ot=S.children;for(let xt=0,Ct=ot.length;xt<Ct;xt++)as(ot[xt],U,V,W)}function Cs(S,U,V,W){const O=S.opaque,ot=S.transmissive,xt=S.transparent;u.setupLightsView(V),Z===!0&&rt.setGlobalState(x.clippingPlanes,V),W&&Nt.viewport(_.copy(W)),O.length>0&&Hn(O,U,V),ot.length>0&&Hn(ot,U,V),xt.length>0&&Hn(xt,U,V),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Ps(S,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new ni(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?ws:kn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ot=u.state.transmissionRenderTarget[W.id],xt=W.viewport||_;ot.setSize(xt.z,xt.w);const Ct=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(D),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),At&&Vt.render(V);const pt=x.toneMapping;x.toneMapping=Fn;const kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),Z===!0&&rt.setGlobalState(x.clippingPlanes,W),Hn(S,V,W),A.updateMultisampleRenderTarget(ot),A.updateRenderTargetMipmap(ot),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ut=0,oe=U.length;Ut<oe;Ut++){const de=U[Ut],ge=de.object,ke=de.geometry,re=de.material,Ot=de.group;if(re.side===Pe&&ge.layers.test(W.layers)){const Ce=re.side;re.side=Je,re.needsUpdate=!0,Vn(ge,V,W,ke,re,Ot),re.side=Ce,re.needsUpdate=!0,zt=!0}}zt===!0&&(A.updateMultisampleRenderTarget(ot),A.updateRenderTargetMipmap(ot))}x.setRenderTarget(Ct),x.setClearColor(D,H),kt!==void 0&&(W.viewport=kt),x.toneMapping=pt}function Hn(S,U,V){const W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ot=S.length;O<ot;O++){const xt=S[O],Ct=xt.object,pt=xt.geometry,kt=W===null?xt.material:W,zt=xt.group;Ct.layers.test(V.layers)&&Vn(Ct,U,V,pt,kt,zt)}}function Vn(S,U,V,W,O,ot){S.onBeforeRender(x,U,V,W,O,ot),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(x,U,V,W,S,ot),O.transparent===!0&&O.side===Pe&&O.forceSinglePass===!1?(O.side=Je,O.needsUpdate=!0,x.renderBufferDirect(V,U,W,O,S,ot),O.side=ei,O.needsUpdate=!0,x.renderBufferDirect(V,U,W,O,S,ot),O.side=Pe):x.renderBufferDirect(V,U,W,O,S,ot),S.onAfterRender(x,U,V,W,O,ot)}function Si(S,U,V){U.isScene!==!0&&(U=Et);const W=Gt.get(S),O=u.state.lights,ot=u.state.shadowsArray,xt=O.state.version,Ct=Dt.getParameters(S,O.state,ot,U,V),pt=Dt.getProgramCacheKey(Ct);let kt=W.programs;W.environment=S.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(S.isMeshStandardMaterial?G:y).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,kt===void 0&&(S.addEventListener("dispose",Yt),kt=new Map,W.programs=kt);let zt=kt.get(pt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===xt)return ls(S,Ct),zt}else Ct.uniforms=Dt.getUniforms(S),S.onBeforeCompile(Ct,x),zt=Dt.acquireProgram(Ct,pt),kt.set(pt,zt),W.uniforms=Ct.uniforms;const Ut=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ut.clippingPlanes=rt.uniform),ls(S,Ct),W.needsLights=Is(S),W.lightsStateVersion=xt,W.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function os(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=pr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function ls(S,U){const V=Gt.get(S);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Ls(S,U,V,W,O){U.isScene!==!0&&(U=Et),A.resetTextureUnits();const ot=U.fog,xt=W.isMeshStandardMaterial?U.environment:null,Ct=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Bn,pt=(W.isMeshStandardMaterial?G:y).get(W.envMap||xt),kt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!V.morphAttributes.position,oe=!!V.morphAttributes.normal,de=!!V.morphAttributes.color;let ge=Fn;W.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ge=x.toneMapping);const ke=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,re=ke!==void 0?ke.length:0,Ot=Gt.get(W),Ce=u.state.lights;if(Z===!0&&(st===!0||S!==q)){const tn=S===q&&W.id===C;rt.setState(W,S,tn)}let se=!1;W.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ce.state.version||Ot.outputColorSpace!==Ct||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==pt||W.fog===!0&&Ot.fog!==ot||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==rt.numPlanes||Ot.numIntersection!==rt.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==zt||Ot.morphTargets!==Ut||Ot.morphNormals!==oe||Ot.morphColors!==de||Ot.toneMapping!==ge||Ot.morphTargetsCount!==re)&&(se=!0):(se=!0,Ot.__version=W.version);let Ye=Ot.currentProgram;se===!0&&(Ye=Si(W,U,O));let Wn=!1,$e=!1,si=!1;const _e=Ye.getUniforms(),sn=Ot.uniforms;if(Nt.useProgram(Ye.program)&&(Wn=!0,$e=!0,si=!0),W.id!==C&&(C=W.id,$e=!0),Wn||q!==S){Ht.reverseDepthBuffer?(wt.copy(S.projectionMatrix),Cd(wt),Pd(wt),_e.setValue(R,"projectionMatrix",wt)):_e.setValue(R,"projectionMatrix",S.projectionMatrix),_e.setValue(R,"viewMatrix",S.matrixWorldInverse);const tn=_e.map.cameraPosition;tn!==void 0&&tn.setValue(R,at.setFromMatrixPosition(S.matrixWorld)),Ht.logarithmicDepthBuffer&&_e.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),q!==S&&(q=S,$e=!0,si=!0)}if(O.isSkinnedMesh){_e.setOptional(R,O,"bindMatrix"),_e.setOptional(R,O,"bindMatrixInverse");const tn=O.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),_e.setValue(R,"boneTexture",tn.boneTexture,A))}O.isBatchedMesh&&(_e.setOptional(R,O,"batchingTexture"),_e.setValue(R,"batchingTexture",O._matricesTexture,A),_e.setOptional(R,O,"batchingIdTexture"),_e.setValue(R,"batchingIdTexture",O._indirectTexture,A),_e.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&_e.setValue(R,"batchingColorTexture",O._colorsTexture,A));const Xn=V.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&Wt.update(O,V,Ye),($e||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,_e.setValue(R,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(sn.envMap.value=pt,sn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(sn.envMapIntensity.value=U.environmentIntensity),$e&&(_e.setValue(R,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&cs(sn,si),ot&&W.fog===!0&&vt.refreshFogUniforms(sn,ot),vt.refreshMaterialUniforms(sn,W,j,B,u.state.transmissionRenderTarget[S.id]),pr.upload(R,os(Ot),sn,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(pr.upload(R,os(Ot),sn,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(R,"center",O.center),_e.setValue(R,"modelViewMatrix",O.modelViewMatrix),_e.setValue(R,"normalMatrix",O.normalMatrix),_e.setValue(R,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const tn=W.uniformsGroups;for(let hs=0,F=tn.length;hs<F;hs++){const K=tn[hs];N.update(K,Ye),N.bind(K,Ye)}}return Ye}function cs(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Is(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(S,U,V){Gt.get(S.texture).__webglTexture=U,Gt.get(S.depthTexture).__webglTexture=V;const W=Gt.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){const V=Gt.get(S);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,V=0){w=S,P=U,T=V;let W=!0,O=null,ot=!1,xt=!1;if(S){const pt=Gt.get(S);if(pt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(R.FRAMEBUFFER,null),W=!1;else if(pt.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(pt.__hasExternalTextures)A.rebindTextures(S,Gt.get(S.texture).__webglTexture,Gt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ut=S.depthTexture;if(pt.__boundDepthTexture!==Ut){if(Ut!==null&&Gt.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const kt=S.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(xt=!0);const zt=Gt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?O=zt[U][V]:O=zt[U],ot=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?O=Gt.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[V]:O=zt,_.copy(S.viewport),E.copy(S.scissor),z=S.scissorTest}else _.copy(et).multiplyScalar(j).floor(),E.copy(lt).multiplyScalar(j).floor(),z=mt;if(Nt.bindFramebuffer(R.FRAMEBUFFER,O)&&W&&Nt.drawBuffers(S,O),Nt.viewport(_),Nt.scissor(E),Nt.setScissorTest(z),ot){const pt=Gt.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,V)}else if(xt){const pt=Gt.get(S.texture),kt=U||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,pt.__webglTexture,V||0,kt)}C=-1},this.readRenderTargetPixels=function(S,U,V,W,O,ot,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){Nt.bindFramebuffer(R.FRAMEBUFFER,Ct);try{const pt=S.texture,kt=pt.format,zt=pt.type;if(!Ht.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-W&&V>=0&&V<=S.height-O&&R.readPixels(U,V,W,O,qt.convert(kt),qt.convert(zt),ot)}finally{const pt=w!==null?Gt.get(w).__webglFramebuffer:null;Nt.bindFramebuffer(R.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(S,U,V,W,O,ot,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){const pt=S.texture,kt=pt.format,zt=pt.type;if(!Ht.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-W&&V>=0&&V<=S.height-O){Nt.bindFramebuffer(R.FRAMEBUFFER,Ct);const Ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.bufferData(R.PIXEL_PACK_BUFFER,ot.byteLength,R.STREAM_READ),R.readPixels(U,V,W,O,qt.convert(kt),qt.convert(zt),0);const oe=w!==null?Gt.get(w).__webglFramebuffer:null;Nt.bindFramebuffer(R.FRAMEBUFFER,oe);const de=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Rd(R,de,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ot),R.deleteBuffer(Ut),R.deleteSync(de),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,V=0){S.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);const W=Math.pow(2,-V),O=Math.floor(S.image.width*W),ot=Math.floor(S.image.height*W),xt=U!==null?U.x:0,Ct=U!==null?U.y:0;A.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,xt,Ct,O,ot),Nt.unbindTexture()},this.copyTextureToTexture=function(S,U,V=null,W=null,O=0){S.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],U=arguments[2],O=arguments[3]||0,V=null);let ot,xt,Ct,pt,kt,zt;V!==null?(ot=V.max.x-V.min.x,xt=V.max.y-V.min.y,Ct=V.min.x,pt=V.min.y):(ot=S.image.width,xt=S.image.height,Ct=0,pt=0),W!==null?(kt=W.x,zt=W.y):(kt=0,zt=0);const Ut=qt.convert(U.format),oe=qt.convert(U.type);A.setTexture2D(U,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);const de=R.getParameter(R.UNPACK_ROW_LENGTH),ge=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ke=R.getParameter(R.UNPACK_SKIP_PIXELS),re=R.getParameter(R.UNPACK_SKIP_ROWS),Ot=R.getParameter(R.UNPACK_SKIP_IMAGES),Ce=S.isCompressedTexture?S.mipmaps[O]:S.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,Ce.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ce.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ct),R.pixelStorei(R.UNPACK_SKIP_ROWS,pt),S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,O,kt,zt,ot,xt,Ut,oe,Ce.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,O,kt,zt,Ce.width,Ce.height,Ut,Ce.data):R.texSubImage2D(R.TEXTURE_2D,O,kt,zt,ot,xt,Ut,oe,Ce),R.pixelStorei(R.UNPACK_ROW_LENGTH,de),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ge),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ot),O===0&&U.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),Nt.unbindTexture()},this.copyTextureToTexture3D=function(S,U,V=null,W=null,O=0){S.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,S=arguments[2],U=arguments[3],O=arguments[4]||0);let ot,xt,Ct,pt,kt,zt,Ut,oe,de;const ge=S.isCompressedTexture?S.mipmaps[O]:S.image;V!==null?(ot=V.max.x-V.min.x,xt=V.max.y-V.min.y,Ct=V.max.z-V.min.z,pt=V.min.x,kt=V.min.y,zt=V.min.z):(ot=ge.width,xt=ge.height,Ct=ge.depth,pt=0,kt=0,zt=0),W!==null?(Ut=W.x,oe=W.y,de=W.z):(Ut=0,oe=0,de=0);const ke=qt.convert(U.format),re=qt.convert(U.type);let Ot;if(U.isData3DTexture)A.setTexture3D(U,0),Ot=R.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)A.setTexture2DArray(U,0),Ot=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);const Ce=R.getParameter(R.UNPACK_ROW_LENGTH),se=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ye=R.getParameter(R.UNPACK_SKIP_PIXELS),Wn=R.getParameter(R.UNPACK_SKIP_ROWS),$e=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ge.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ge.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pt),R.pixelStorei(R.UNPACK_SKIP_ROWS,kt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,zt),S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Ot,O,Ut,oe,de,ot,xt,Ct,ke,re,ge.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Ot,O,Ut,oe,de,ot,xt,Ct,ke,ge.data):R.texSubImage3D(Ot,O,Ut,oe,de,ot,xt,Ct,ke,re,ge),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ce),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,se),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ye),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$e),O===0&&U.generateMipmaps&&R.generateMipmap(Ot),Nt.unbindTexture()},this.initRenderTarget=function(S){Gt.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Nt.unbindTexture()},this.resetState=function(){P=0,T=0,w=null,Nt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Io?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Tr?"display-p3":"srgb"}}class Fo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new Fo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ko extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hg extends We{constructor(t=null,e=1,n=1,i,r,a,o,l,c=be,h=be,d,f){super(null,a,o,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gl extends dn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fi=new fe,Hl=new fe,tr=[],Vl=new yi,Vg=new fe,gs=new dt,vs=new es;class xn extends dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),Vl.copy(t.boundingBox).applyMatrix4(Fi),this.boundingBox.union(Vl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),vs.copy(t.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fi),Hl.multiplyMatrices(n,Fi),gs.matrixWorld=Hl,gs.raycast(t,tr);for(let a=0,o=tr.length;a<o;a++){const l=tr[a];l.instanceId=r,l.object=this,e.push(l)}tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hg(new Float32Array(i*this.count),i,this.count,Ro,bn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class rh extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wl=new fe,mo=new Xc,er=new es,nr=new I;class Wg extends Te{constructor(t=new nn,e=new rh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(i),er.radius+=r,t.ray.intersectsSphere(er)===!1)return;Wl.copy(i).invert(),mo.copy(t.ray).applyMatrix4(Wl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let m=f,v=g;m<v;m++){const u=c.getX(m);nr.fromBufferAttribute(d,u),Xl(nr,u,l,i,t,e,this)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let m=f,v=g;m<v;m++)nr.fromBufferAttribute(d,m),Xl(nr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xl(s,t,e,n,i,r,a){const o=mo.distanceSqToPoint(s);if(o<e){const l=new I;mo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Bo extends We{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xg{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,g=(a-h)/f;return(i+g)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ne:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],r=[],a=[],o=new I,l=new fe;for(let g=0;g<=t;g++){const m=g/t;i[g]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(i[g-1],i[g]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ze(i[g-1].dot(i[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,m))}a[g].crossVectors(i[g],r[g])}if(e===!0){let g=Math.acos(ze(r[0].dot(r[t]),-1,1));g/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],g*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function zo(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,g*=h,i(a,o,f,g)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const ir=new I,ca=new zo,ha=new zo,da=new zo;class qg extends Xg{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ir.subVectors(i[0],i[1]).add(i[0]),c=ir);const d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ir.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ir),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),g),v=Math.pow(d.distanceToSquared(f),g),u=Math.pow(f.distanceToSquared(h),g);v<1e-4&&(v=1),m<1e-4&&(m=v),u<1e-4&&(u=v),ca.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,v,u),ha.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,v,u),da.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,v,u)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ha.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),da.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(ca.calc(l),ha.calc(l),da.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Tn extends nn{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],g=[];let m=0;const v=[],u=n/2;let p=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(g,2));function M(){const b=new I,P=new I;let T=0;const w=(e-t)/n;for(let C=0;C<=r;C++){const q=[],_=C/r,E=_*(e-t)+t;for(let z=0;z<=i;z++){const D=z/i,H=D*l+o,Y=Math.sin(H),B=Math.cos(H);P.x=E*Y,P.y=-_*n+u,P.z=E*B,d.push(P.x,P.y,P.z),b.set(Y,w,B).normalize(),f.push(b.x,b.y,b.z),g.push(D,1-_),q.push(m++)}v.push(q)}for(let C=0;C<i;C++)for(let q=0;q<r;q++){const _=v[q][C],E=v[q+1][C],z=v[q+1][C+1],D=v[q][C+1];t>0&&(h.push(_,E,D),T+=3),e>0&&(h.push(E,z,D),T+=3)}c.addGroup(p,T,0),p+=T}function x(b){const P=m,T=new ne,w=new I;let C=0;const q=b===!0?t:e,_=b===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,u*_,0),f.push(0,_,0),g.push(.5,.5),m++;const E=m;for(let z=0;z<=i;z++){const H=z/i*l+o,Y=Math.cos(H),B=Math.sin(H);w.x=q*B,w.y=u*_,w.z=q*Y,d.push(w.x,w.y,w.z),f.push(0,_,0),T.x=Y*.5+.5,T.y=B*.5*_+.5,g.push(T.x,T.y),m++}for(let z=0;z<i;z++){const D=P+z,H=E+z;b===!0?h.push(H,H+1,D):h.push(H+1,H,D),C+=3}c.addGroup(p,C,b===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vi extends Tn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new vi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ar extends nn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new I,b=new I,P=new I;for(let T=0;T<e.length;T+=3)g(e[T+0],x),g(e[T+1],b),g(e[T+2],P),l(x,b,P,M)}function l(M,x,b,P){const T=P+1,w=[];for(let C=0;C<=T;C++){w[C]=[];const q=M.clone().lerp(b,C/T),_=x.clone().lerp(b,C/T),E=T-C;for(let z=0;z<=E;z++)z===0&&C===T?w[C][z]=q:w[C][z]=q.clone().lerp(_,z/E)}for(let C=0;C<T;C++)for(let q=0;q<2*(T-C)-1;q++){const _=Math.floor(q/2);q%2===0?(f(w[C][_+1]),f(w[C+1][_]),f(w[C][_])):(f(w[C][_+1]),f(w[C+1][_+1]),f(w[C+1][_]))}}function c(M){const x=new I;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(M),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){const M=new I;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const b=u(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;a.push(b,1-P)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){const x=a[M+0],b=a[M+2],P=a[M+4],T=Math.max(x,b,P),w=Math.min(x,b,P);T>.9&&w<.1&&(x<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),P<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function g(M,x){const b=M*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function m(){const M=new I,x=new I,b=new I,P=new I,T=new ne,w=new ne,C=new ne;for(let q=0,_=0;q<r.length;q+=9,_+=6){M.set(r[q+0],r[q+1],r[q+2]),x.set(r[q+3],r[q+4],r[q+5]),b.set(r[q+6],r[q+7],r[q+8]),T.set(a[_+0],a[_+1]),w.set(a[_+2],a[_+3]),C.set(a[_+4],a[_+5]),P.copy(M).add(x).add(b).divideScalar(3);const E=u(P);v(T,_+0,M,E),v(w,_+2,x,E),v(C,_+4,b,E)}}function v(M,x,b,P){P<0&&M.x===1&&(a[x]=M.x-1),b.x===0&&b.z===0&&(a[x]=P/2/Math.PI+.5)}function u(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.vertices,t.indices,t.radius,t.details)}}class Go extends Ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Go(t.radius,t.detail)}}class Er extends Ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Er(t.radius,t.detail)}}class xi extends nn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new I,f=new I,g=[],m=[],v=[],u=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){const T=P/e;d.x=-t*Math.cos(i+T*r)*Math.sin(a+x*o),d.y=t*Math.cos(a+x*o),d.z=t*Math.sin(i+T*r)*Math.sin(a+x*o),m.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),u.push(T+b,1-x),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=h[p][M+1],b=h[p][M],P=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&g.push(x,b,T),(p!==n-1||l<Math.PI)&&g.push(b,P,T)}this.setIndex(g),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rr extends nn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new I,d=new I,f=new I;for(let g=0;g<=n;g++)for(let m=0;m<=i;m++){const v=m/i*r,u=g/n*Math.PI*2;d.x=(t+e*Math.cos(u))*Math.cos(v),d.y=(t+e*Math.cos(u))*Math.sin(v),d.z=e*Math.sin(u),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(g/n)}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){const v=(i+1)*g+m-1,u=(i+1)*(g-1)+m-1,p=(i+1)*(g-1)+m,M=(i+1)*g+m;a.push(v,u,M),a.push(u,p,M)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ft extends ns{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $t(16777215),this.specular=new $t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cr extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ah extends Cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new fe,ql=new I,Yl=new I;class oh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const $l=new fe,_s=new I,fa=new I;class Yg extends oh{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),fa.copy(n.position),fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fa),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),$l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l)}}class $g extends Cr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Kg extends oh{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mr extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Kg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lh extends Cr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eo);const Kl={"320x180":[320,180],"426x240":[426,240],"640x360":[640,360]},pa=["320x180","426x240","640x360"];class Zg{constructor(t,e="426x240"){L(this,"renderer");L(this,"canvas");L(this,"target");L(this,"quadScene");L(this,"quadCamera");L(this,"quadMat");L(this,"quad");L(this,"width");L(this,"height");L(this,"resName","426x240");this.canvas=t,this.renderer=new Gg({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=hn,this.renderer.toneMapping=Fn,this.renderer.shadowMap.enabled=!1,this.renderer.autoClear=!1;const[n,i]=Kl[e];this.width=n,this.height=i,this.resName=e,this.target=this.makeTarget(n,i),this.quadScene=new ko,this.quadCamera=new Uo(-1,1,1,-1,0,1),this.quadMat=new Ue({map:this.target.texture,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new dt(new Le(2,2),this.quadMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.renderer.setSize(n,i,!1),this.canvas.width=n,this.canvas.height=i,this.resize()}makeTarget(t,e){const n=new ni(t,e,{minFilter:be,magFilter:be,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,samples:0});return n.texture.colorSpace=Bn,n}setResolution(t){if(t===this.resName)return;const[e,n]=Kl[t];this.resName=t,this.width=e,this.height=n,this.target.dispose(),this.target=this.makeTarget(e,n),this.quadMat.map=this.target.texture,this.quadMat.needsUpdate=!0,this.renderer.setSize(e,n,!1),this.canvas.width=e,this.canvas.height=n,this.resize()}get resolutionName(){return this.resName}cycleResolution(){const t=pa.indexOf(this.resName),e=pa[(t+1)%pa.length];return this.setResolution(e),e}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.width/this.height;let i=t,r=e;t/e>n?i=e*n:r=t/n,this.canvas.style.width=`${Math.round(i)}px`,this.canvas.style.height=`${Math.round(r)}px`}render(t,e){this.renderer.setRenderTarget(this.target),this.renderer.clear(),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.quadScene,this.quadCamera)}}const ch="apexf1.sound",jg=8;function Jg(){try{return localStorage.getItem(ch)==="off"}catch{return!1}}class Qg{constructor(){L(this,"ctx",null);L(this,"master",null);L(this,"oscA",null);L(this,"oscB",null);L(this,"oscSub",null);L(this,"engineFilter",null);L(this,"engineGain",null);L(this,"windGain",null);L(this,"tyreGain",null);L(this,"rumbleGain",null);L(this,"boostOsc",null);L(this,"boostGain",null);L(this,"noiseBuffer",null);L(this,"muted",Jg());L(this,"paused",!1);L(this,"active",!1);if(typeof window>"u")return;const t=()=>{var e;this.ensure(),(e=this.ctx)==null||e.resume()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t)}get isMuted(){return this.muted}ensure(){if(this.ctx||typeof window>"u")return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,n.connect(e.destination);const i=e.createGain();i.gain.value=this.muted?0:.5,i.connect(n),this.master=i;const r=Math.floor(e.sampleRate),a=e.createBuffer(1,r,e.sampleRate),o=a.getChannelData(0);for(let g=0;g<r;g++)o[g]=Math.random()*2-1;this.noiseBuffer=a;const l=()=>{const g=e.createBufferSource();return g.buffer=a,g.loop=!0,g.start(),g},c=e.createGain();c.gain.value=0,c.connect(i);const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=600,h.Q.value=1.2,h.connect(c);const d=e.createGain();d.gain.value=.34,d.connect(h),this.engineFilter=h,this.engineGain=c,this.oscA=e.createOscillator(),this.oscA.type="sawtooth",this.oscB=e.createOscillator(),this.oscB.type="sawtooth",this.oscB.detune.value=14,this.oscSub=e.createOscillator(),this.oscSub.type="square";for(const g of[this.oscA,this.oscB,this.oscSub])g.frequency.value=60,g.connect(d),g.start();const f=(g,m,v)=>{const u=l(),p=e.createBiquadFilter();p.type=g,p.frequency.value=m,p.Q.value=v;const M=e.createGain();return M.gain.value=0,u.connect(p),p.connect(M),M.connect(i),M};this.windGain=f("lowpass",700,.7),this.tyreGain=f("bandpass",1400,5.5),this.rumbleGain=f("lowpass",260,.9),this.boostGain=e.createGain(),this.boostGain.gain.value=0,this.boostGain.connect(i),this.boostOsc=e.createOscillator(),this.boostOsc.type="triangle",this.boostOsc.frequency.value=520,this.boostOsc.connect(this.boostGain),this.boostOsc.start()}now(){return this.ctx?this.ctx.currentTime:0}glide(t,e,n=.04){t&&t.setTargetAtTime(e,this.now(),n)}setActive(t){var e,n,i,r,a,o;this.active=t,t?this.master&&this.glide(this.master.gain,this.muted?0:.5,.15):(this.glide(((e=this.engineGain)==null?void 0:e.gain)??null,0,.12),this.glide(((n=this.windGain)==null?void 0:n.gain)??null,0,.12),this.glide(((i=this.tyreGain)==null?void 0:i.gain)??null,0,.1),this.glide(((r=this.rumbleGain)==null?void 0:r.gain)??null,0,.1),this.glide(((a=this.boostGain)==null?void 0:a.gain)??null,0,.1),this.glide(((o=this.master)==null?void 0:o.gain)??null,0,.12))}setPaused(t){this.paused=t,this.master&&this.glide(this.master.gain,t||this.muted?0:.5,.1)}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(ch,this.muted?"off":"on")}catch{}return this.master&&this.glide(this.master.gain,this.muted||this.paused||!this.active?0:.5,.05),this.muted}update(t){var o,l,c,h,d,f,g,m,v,u;if(!this.ctx||!this.active||this.paused)return;const e=t.maxSpeed/jg,n=Math.min(1,Math.max(0,(t.speed-(t.gear-1)*e)/e)),i=44+t.gear*6+n*58;this.glide(((o=this.oscA)==null?void 0:o.frequency)??null,i,.03),this.glide(((l=this.oscB)==null?void 0:l.frequency)??null,i*1.004,.03),this.glide(((c=this.oscSub)==null?void 0:c.frequency)??null,i*.5,.03),this.glide(((h=this.engineFilter)==null?void 0:h.frequency)??null,380+n*900+t.throttle*620,.05);const r=.045+t.throttle*.15+n*.045;this.glide(((d=this.engineGain)==null?void 0:d.gain)??null,r,.05);const a=Math.min(1,t.speed/Math.max(1,t.maxSpeed));this.glide(((f=this.windGain)==null?void 0:f.gain)??null,.012+a*a*.075,.08),this.glide(((g=this.tyreGain)==null?void 0:g.gain)??null,Math.min(.12,t.slip*.11),.05),this.glide(((m=this.rumbleGain)==null?void 0:m.gain)??null,t.offTrack?.09+a*.05:0,.06),this.glide(((v=this.boostGain)==null?void 0:v.gain)??null,t.boost?.035:0,.06),t.boost&&this.glide(((u=this.boostOsc)==null?void 0:u.frequency)??null,620+a*500,.2)}shift(t){var n;this.noiseBurst(t?2100:1500,6,.09,.1);const e=((n=this.engineGain)==null?void 0:n.gain)??null;if(e){const i=this.now();e.cancelScheduledValues(i),e.setValueAtTime(Math.max(.01,e.value*.4),i),e.setTargetAtTime(.16,i+.02,.06)}}impact(t){const e=Math.min(1,Math.max(.15,t));this.noiseBurst(220,.8,.22+.18*e,.12+.4*e),this.tone(70,55,.22,"sine",.12+.35*e)}countdown(t){this.tone(t?880:520,t?660:520,t?.4:.1,"square",.12)}limiter(t){this.tone(t?700:480,t?700:480,.09,"square",.06)}pitStop(){this.noiseBurst(1800,3,.12,.14),this.tone(320,220,.18,"square",.07)}pitDone(){this.tone(660,990,.16,"square",.09)}tone(t,e,n,i,r){const a=this.ctx;if(!a||!this.master||this.muted||!this.active)return;const o=this.now(),l=a.createOscillator();l.type=i,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n);const c=a.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(r,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.master),l.start(o),l.stop(o+n+.02)}noiseBurst(t,e,n,i){const r=this.ctx;if(!r||!this.master||!this.noiseBuffer||this.muted||!this.active)return;const a=this.now(),o=r.createBufferSource();o.buffer=this.noiseBuffer;const l=r.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=e;const c=r.createGain();c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l),l.connect(c),c.connect(this.master),o.start(a),o.stop(a+n+.02)}}let ma=null;function Ze(){return ma||(ma=new Qg),ma}const t0=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"]);class e0{constructor(){L(this,"down",new Set);L(this,"pressed",new Set);L(this,"binds",{...So});L(this,"onKeyDown",t=>{this.isTextTarget(t)||(this.isGameKey(t.code)&&t.preventDefault(),this.down.has(t.code)||this.pressed.add(t.code),this.down.add(t.code))});L(this,"onKeyUp",t=>{this.isTextTarget(t)||this.down.delete(t.code)});L(this,"onBlur",()=>{this.down.clear()})}isTextTarget(t){const e=t.target;return e?e.isContentEditable?!0:e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT":!1}isGameKey(t){return t0.has(t)?!0:Object.values(this.binds).includes(t)}setKeybinds(t){this.binds={...t}}attach(){window.addEventListener("keydown",this.onKeyDown,!0),window.addEventListener("keyup",this.onKeyUp,!0),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur)}isDown(...t){return t.some(e=>this.down.has(e))}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}endFrame(){this.pressed.clear()}clear(){this.down.clear(),this.pressed.clear()}held(t,...e){return this.isDown(this.binds[t],...e)}get throttle(){return this.held("throttle","ArrowUp")?1:0}get brake(){return this.held("brake","ArrowDown")?1:0}get steer(){let t=0;return this.held("left","ArrowLeft")&&(t+=1),this.held("right","ArrowRight")&&(t-=1),t}get handbrake(){return this.held("handbrake")}get ers(){return this.held("ers")}}const n0=["throttle","brake","left","right","handbrake","ers"],i0={throttle:"THROTTLE",brake:"BRAKE / REVERSE",left:"STEER LEFT",right:"STEER RIGHT",handbrake:"HANDBRAKE",ers:"ERS BOOST"},Zl={Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",ArrowUp:"UP",ArrowDown:"DOWN",ArrowLeft:"LEFT",ArrowRight:"RIGHT",Enter:"ENTER",Tab:"TAB",Backspace:"BKSP",CapsLock:"CAPS",Comma:"COMMA",Period:"PERIOD",Slash:"SLASH",Semicolon:"SEMI",Quote:"QUOTE",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Backslash:"\\"};function fi(s){return s?Zl[s]?Zl[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?`NUM ${s.slice(6)}`:s.toUpperCase():"—"}function s0(s,t=.004){const e=[];for(const n of s){const i=e[e.length-1];(!i||Math.hypot(n.x-i.x,n.z-i.z)>=t)&&e.push(n)}return e}function jl(s,t=2){let e=s.slice();for(let n=0;n<t;n++){const i=[],r=e.length;for(let a=0;a<r;a++){const o=e[(a-1+r)%r],l=e[a],c=e[(a+1)%r];i.push({x:o.x*.25+l.x*.5+c.x*.25,z:o.z*.25+l.z*.5+c.z*.25})}e=i}return e}function Jl(s,t=20,e=14){let n=s.slice();const i=n.length;for(let r=0;r<e;r++){const a=n.slice();let o=!1;for(let l=0;l<i;l++){const c=n[(l-1+i)%i],h=n[l],d=n[(l+1)%i],f=Math.hypot(h.x-c.x,h.z-c.z),g=Math.hypot(d.x-h.x,d.z-h.z),m=Math.hypot(c.x-d.x,c.z-d.z),v=Math.abs((h.x-c.x)*(d.z-c.z)-(h.z-c.z)*(d.x-c.x));if(f<1e-6||g<1e-6||m<1e-6)continue;const u=f*g*m/(2*Math.max(1e-6,v));if(u>=t)continue;const p=Math.min(.5,.16+.4*(1-u/t));a[l]={x:h.x+(c.x+d.x)*.5*p-h.x*p,z:h.z+(c.z+d.z)*.5*p-h.z*p},o=!0}if(n=a,!o)break}return n}function r0(s,t){const e=s[0],n=s[s.length-1],i=Math.hypot(e.x-n.x,e.z-n.z);if(s.length<3||i<1e-4)return{points:s.slice(),gap:i};let r=0;for(let c=1;c<s.length;c++)r+=Math.hypot(s[c].x-s[c-1].x,s[c].z-s[c-1].z);r/=Math.max(1,s.length-1);const a=Math.max(.008,Math.min(.04,r)),o=Math.max(2,Math.min(160,Math.ceil(i/a))),l=s.slice();for(let c=1;c<o;c++){const h=c/o;l.push({x:n.x+(e.x-n.x)*h,z:n.z+(e.z-n.z)*h})}return{points:l,gap:i}}function Ho(s,t=!0){let e=0;const n=s.length,i=t?n:n-1;for(let r=0;r<i;r++){const a=s[r],o=s[(r+1)%n];e+=Math.hypot(o.x-a.x,o.z-a.z)}return e}function a0(s,t=380){let e=1/0,n=-1/0,i=1/0,r=-1/0;for(const h of s)e=Math.min(e,h.x),n=Math.max(n,h.x),i=Math.min(i,h.z),r=Math.max(r,h.z);const a=(e+n)/2,o=(i+r)/2,l=Math.max(n-e,r-i,1e-6),c=t/2/(l/2);return s.map(h=>({x:(h.x-a)*c,z:(h.z-o)*c}))}function Ql(s,t){const e=s.length;if(e<3)return s.slice();const n=Ho(s,!0),i=Math.max(48,Math.round(n/t)),r=n/i,a=[];let o=0,l=0,c=0,h=s[0],d=s[1%e],f=Math.hypot(d.x-h.x,d.z-h.z);const g=e;for(;a.length<i;){for(;l+f<o;)l+=f,c=(c+1)%g,h=s[c],d=s[(c+1)%g],f=Math.hypot(d.x-h.x,d.z-h.z),f<1e-9&&(f=1e-9);const m=(o-l)/f;a.push({x:h.x+(d.x-h.x)*m,z:h.z+(d.z-h.z)*m}),o+=r}return a}function o0(s){const t=s.length;if(t<12)return{ok:!1,reason:"Draw a longer loop before building."};let e=0;for(let n=0;n<t;n++){const i=s[n],r=s[(n+1)%t];e+=i.x*r.z-r.x*i.z}return Math.abs(e/2)<4e3?{ok:!1,reason:"The loop is too thin. Draw a wider circuit."}:{ok:!0}}function tc(s,t,e){let n=s0(s,.006);if(n.length<8)return{error:"Draw a loop first, then build it."};n=r0(n).points,n=jl(n,2),n=a0(n,400),n=Ql(n,7),n=Jl(n,20,16),n=Ql(n,6),n=Jl(n,18,10),n=jl(n,1);let r=Ho(n,!0);if(e&&e>0){const o=Math.max(.25,e/Math.max(1,r));Math.abs(o-1)>.01&&(n=n.map(l=>({x:l.x*o,z:l.z*o})),r*=o)}if(r<500)return{error:"That loop is tiny. Draw a bigger circuit."};const a=o0(n);return a.ok?{def:{id:`custom-${Date.now().toString(36)}`,name:t.trim().slice(0,28)||"My Circuit",points:n,elevation:.55,builtin:!1}}:{error:a.reason}}function go(s){return s<45?0:s<90?3:s<160?4.5:s<260?6:7.5}const l0=new I(0,1,0),ec=6.4;class vo{constructor(t,e,n=0,i=2,r=[]){L(this,"curve");L(this,"samples",[]);L(this,"count");L(this,"length");L(this,"halfWidth");L(this,"spacing");L(this,"bridges",[]);L(this,"corners");L(this,"drsZones");L(this,"bankSlopes");const a=t.length,o=[];for(let m=0;m<a;m++){const v=t[m],u=n*Math.sin(m/a*Math.PI*2*i);o.push(new I(v.x,u,v.z))}this.curve=new qg(o,!0,"catmullrom",.5);const l=this.curve.getLength();this.length=l,this.halfWidth=e;const c=Math.max(240,Math.min(1600,Math.round(l/2.6)));this.count=c,this.spacing=l/c;const d=this.curve.getSpacedPoints(c).slice(0,c),f=new Float32Array(c);for(let m=0;m<c;m++)f[m]=n*Math.sin(m/c*Math.PI*2*i);const g=Math.max(10,Math.min(70,Math.round(80/this.spacing)));for(const m of this.findCrossings(d,g)){const v={...m,ramp:g,height:ec};this.bridges.push(v);for(let u=-g;u<=g;u++){const p=Math.min(1,Math.abs(u)/g),M=.5+.5*Math.cos(Math.PI*p);f[this.wrap(v.index+u)]+=ec*M}}for(let m=0;m<c;m++){const v=d[m].clone();v.y=f[m];const u=d[(m-1+c)%c],p=d[(m+1)%c],M=new I().subVectors(p,u);M.y*=.35,M.normalize();const x=new I().crossVectors(M,l0).normalize();this.samples.push({pos:v,tangent:M,right:x,curvature:0,dist:m*this.spacing})}for(let m=0;m<c;m++){const v=this.samples[(m-3+c)%c].tangent,u=this.samples[(m+3)%c].tangent,p=v.x*u.z-v.z*u.x,M=Math.max(-1,Math.min(1,v.dot(u))),x=Math.atan2(p,M);this.samples[m].curvature=x/(this.spacing*6)}this.corners=h0(this.samples,this.spacing),this.bankSlopes=new Float32Array(c);for(let m=0;m<this.corners.length;m++){const v=this.corners[m],u=Math.max(0,Math.min(12,r[m]??go(v.radius)));if(u<.25)continue;const p=v.dir>0?-1:1,M=Math.tan(u*Math.PI/180)*p,x=(v.end-v.start+c)%c,b=Math.max(2,Math.min(Math.round(30/this.spacing),Math.floor(Math.max(6,x)/2)));for(let P=-b;P<=x+b;P++){const T=Math.max(0,Math.min(1,(P+b)/b,(x+b-P)/b)),w=T*T*(3-2*T),C=this.wrap(v.start+P),q=M*w;Math.abs(q)>Math.abs(this.bankSlopes[C])&&(this.bankSlopes[C]=q)}}this.drsZones=d0(this.samples,this.corners,this.spacing)}findCrossings(t,e){const n=t.length,i=[],r=Math.max(30,Math.ceil(170/this.spacing)),a=Math.min(6.5,Math.max(2.6,this.halfWidth*.85)),o=a*a,l=(h,d)=>{const f=Math.abs(h-d);return Math.min(f,n-f)},c=(h,d)=>i.every(f=>{const g=t[f.index],m=t[f.lower];return Math.hypot(g.x-h,g.z-d)>70&&Math.hypot(m.x-h,m.z-d)>70});for(let h=0;h<n;h++)for(let d=h+r;d<n;d++){if(n-(d-h)<r)continue;const f=t[d].x-t[h].x,g=t[d].z-t[h].z;if(f*f+g*g>o)continue;const m=(h+3)%n,v=(h-3+n)%n,u=(d+3)%n,p=(d-3+n)%n,M=t[m].x-t[v].x,x=t[m].z-t[v].z,b=t[u].x-t[p].x,P=t[u].z-t[p].z,T=Math.hypot(M,x),w=Math.hypot(b,P);if(!(T<1e-6||w<1e-6)&&!(Math.abs(M*P-x*b)/(T*w)<.48)&&!i.some(C=>l(C.index,d)<e*2||l(C.lower,h)<e*2)&&c(t[d].x,t[d].z)&&(i.push({index:d,lower:h}),i.length>=4))return i}return i}wrap(t){return(t%this.count+this.count)%this.count}bankHeight(t,e){return this.bankSlopes[this.wrap(t)]*Re.clamp(e,-this.halfWidth,this.halfWidth)}bankAngleAt(t){return Math.atan(this.bankSlopes[this.wrap(t)])}sample(t){return this.samples[this.wrap(t)]}offsetPoint(t,e,n=0){const i=this.sample(t);return new I(i.pos.x+i.right.x*e,i.pos.y+n,i.pos.z+i.right.z*e)}yawAt(t){const e=this.sample(t).tangent;return Math.atan2(e.x,e.z)}nearest(t,e=-1){let n=-1,i=1/0;const r=l=>{const c=this.samples[this.wrap(l)].pos,h=t.x-c.x,d=t.z-c.z,f=h*h+d*d;f<i&&(i=f,n=this.wrap(l))};if(e>=0){for(let l=-30;l<=30;l++)r(e+l);i>3600&&(n=-1,i=1/0)}if(n<0)for(let l=0;l<this.count;l++)r(l);const a=this.samples[n],o=(t.x-a.pos.x)*a.right.x+(t.z-a.pos.z)*a.right.z;return{index:n,lateral:o,distSq:i}}distTo(t,e){let n=e-t;return n>this.count/2&&(n-=this.count),n<-this.count/2&&(n+=this.count),n*this.spacing}pointAtDist(t){const n=(t%this.length+this.length)%this.length/this.spacing,i=Math.floor(n)%this.count,r=(i+1)%this.count,a=n-Math.floor(n);return new I().lerpVectors(this.samples[i].pos,this.samples[r].pos,a)}bounds(){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(const r of this.samples)t=Math.min(t,r.pos.x),e=Math.max(e,r.pos.x),n=Math.min(n,r.pos.z),i=Math.max(i,r.pos.z);return{minX:t,maxX:e,minZ:n,maxZ:i}}}function hh(s){const t=s.count,e=Math.max(10,Math.round(26/s.spacing)),n=new Float32Array(t);for(let i=0;i<t;i++){const r=s.samples[i].pos;let a=1/0;for(let o=0;o<t;o++){const l=Math.abs(i-o);if(Math.min(l,t-l)<e)continue;const c=s.samples[o].pos,h=Math.hypot(r.x-c.x,r.z-c.z);h<a&&(a=h)}n[i]=a}return n}function c0(s){const t=s.length,e=new Float32Array(t),n=3;for(let i=0;i<t;i++){let r=0;for(let a=-n;a<=n;a++)r+=s[(i+a+t)%t].curvature;e[i]=r/(n*2+1)}return e}function ga(s,t){const e=t.length;let n=s[0],i=-1;for(let r=s[0];r<=s[1];r++){const a=Math.abs(t[(r%e+e)%e]);a>i&&(i=a,n=r)}return(n%e+e)%e}function h0(s,t){const e=s.length,n=c0(s),i=.0032,r=Math.max(6,Math.round(26/t)),a=[];let o=-1;for(let h=0;h<e;h++){const d=Math.abs(n[h])>=i;d&&o<0?o=h:!d&&o>=0&&(a.push([o,h-1]),o=-1)}if(o>=0&&a.push([o,e-1]),a.length>1&&a[0][0]===0&&a[a.length-1][1]===e-1){const h=a.shift(),d=a[a.length-1];a[a.length-1]=[d[0],h[1]+e]}const l=[];for(const h of a){const d=l[l.length-1];if(d){const f=ga(d,n),g=ga(h,n);if(Math.sign(n[f])===Math.sign(n[g])&&h[0]-d[1]<=r){d[1]=h[1];continue}}l.push([...h])}const c=[];for(const[h,d]of l){const f=ga([h,d],n),g=Math.abs(n[f]);if(g<i)continue;let m=h,v=d;for(let u=0;u<e&&Math.abs(n[((m-1)%e+e)%e])>g*.3;u++)m--;for(let u=0;u<e&&Math.abs(n[(v+1)%e])>g*.3;u++)v++;if(c.push({apex:f,start:(m%e+e)%e,end:(v%e+e)%e,dir:Math.sign(n[f])||1,radius:1/g}),c.length>=24)break}return c}function d0(s,t,e){const n=s.length;if(!t.length)return[];const i=[];for(let a=0;a<t.length;a++){const o=t[a].end,l=t[(a+1)%t.length],c=(l.start-o+n)%n;if(c*e<170)continue;let d=0;for(let g=0;g<c;g++)d+=Math.abs(s[(o+g)%n].curvature);if(d/c>.0026)continue;const f=Math.round(14/e);c<=f*2+4||i.push({start:(o+f)%n,end:(l.start-f+n)%n,from:a+1,to:(a+1)%t.length+1})}const r=a=>(a.end-a.start+n)%n;return i.sort((a,o)=>r(o)-r(a)).slice(0,3).sort((a,o)=>a.start-o.start)}function u0(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}const Oe={soft:{id:"soft",label:"SOFT",short:"S",color:"#ff3b3b",grip:1.12,wearRate:2.7,wetMul:.84,note:"QUICKEST · WEARS FASTEST"},medium:{id:"medium",label:"MEDIUM",short:"M",color:"#ffd447",grip:1,wearRate:1.2,wetMul:.86,note:"BALANCED PACE AND LIFE"},hard:{id:"hard",label:"HARD",short:"H",color:"#e8e8ee",grip:.935,wearRate:.6,wetMul:.86,note:"SLOWER · LASTS LONGEST"},inter:{id:"inter",label:"INTERMEDIATE",short:"I",color:"#39d353",grip:.93,wearRate:1.5,wetMul:1.02,note:"DAMP · THE RAIN COMPOUND"},wet:{id:"wet",label:"FULL WET",short:"W",color:"#3b7bff",grip:.86,wearRate:1.8,wetMul:1.14,note:"HEAVY RAIN · SLOW WHEN DRY"}},gr=["soft","medium","hard","inter","wet"];function f0(s,t){return t?s.wetMul:1}function p0(s,t){const e=Math.min(1,Math.max(0,t));return s.grip*(1-.3*e*e)}function m0(s,t){const e=Math.min(1,Math.max(0,t));return 1-.04*s.wearRate*e}function _i(s){if(s==null||!isFinite(s)||s<=0)return"--:--.---";const t=Math.floor(s*1e3),e=t%1e3,n=Math.floor(t/1e3)%60;return`${Math.floor(t/6e4)}:${String(n).padStart(2,"0")}.${String(e).padStart(3,"0")}`}function va(s,t,e=96){const n=[];for(let i=0;i<e;i++){const r=i/e*Math.PI*2;let a=1;for(const[o,l,c]of t)a+=o*Math.sin(l*r+c);n.push({x:Math.cos(r)*a*s,z:Math.sin(r)*a*s})}return n}const qi=[{id:"builtin-harbor",name:"Harbor Point",builtin:!0,elevation:.7,points:va(182,[[.16,2,.4],[.07,3,1.1],[.03,5,.2]])},{id:"builtin-dune",name:"Dune Ridge",builtin:!0,elevation:1.4,points:va(196,[[.24,3,.5],[.08,5,2],[.025,8,.7]])},{id:"builtin-neon",name:"Neon Street",builtin:!0,elevation:.35,points:va(176,[[.13,2,1],[.12,4,.3],[.045,7,1.7]])}];function Nn(s,t,e,n,i,r,a){return{teamName:s,driverName:t,number:e,primary:n,secondary:i,accent:r,pattern:a}}const dh=[{name:"V. ROSSI",number:"16",team:"Scuderia Rosso",livery:Nn("Scuderia Rosso","V. ROSSI","16","#e0362c","#1a1012","#ffd447","stripes")},{name:"K. TANAKA",number:"23",team:"Scuderia Rosso",livery:Nn("Scuderia Rosso","K. TANAKA","23","#f0f0f5","#c22a22","#1a1a22","twotone")},{name:"L. MOREAU",number:"4",team:"Azure GP",livery:Nn("Azure GP","L. MOREAU","4","#2158e0","#0a1226","#7be0ff","swoop")},{name:"M. SILVA",number:"31",team:"Azure GP",livery:Nn("Azure GP","M. SILVA","31","#0f1a3c","#2f7dff","#ffffff","block")},{name:"J. OKAFOR",number:"11",team:"Verdant Racing",livery:Nn("Verdant Racing","J. OKAFOR","11","#1fa564","#0a2418","#d9ff7a","swoop")},{name:"A. PETROV",number:"77",team:"Verdant Racing",livery:Nn("Verdant Racing","A. PETROV","77","#b7e86b","#175c3a","#12200f","twotone")},{name:"S. NIELSEN",number:"3",team:"Solaris Motorsport",livery:Nn("Solaris Motorsport","S. NIELSEN","3","#ffc02e","#26200f","#ff5c33","stripes")},{name:"D. HADDAD",number:"44",team:"Solaris Motorsport",livery:Nn("Solaris Motorsport","D. HADDAD","44","#f2762c","#20222c","#ffe9b0","block")},{name:"T. BRANDT",number:"5",team:"Nightfall Racing",livery:Nn("Nightfall Racing","T. BRANDT","5","#7a4ddb","#14101f","#ff5ce1","twotone")}],uh=[25,18,15,12,10,8,6,4,2,1],_o="apexf1.championship.v1";function xo(s,t){return`${s}|${t}`}function g0(s){return uh[s-1]??0}function _a(s,t){const e=[...qi,...s.slice(0,4)];let n=0;for(;e.length<5;)e.push(qi[n%qi.length]),n++;const i=[...dh.map(a=>({key:xo(a.name,a.team),name:a.name,team:a.team,number:a.number,points:0,isPlayer:!1})),{key:xo(t.driverName,t.teamName),name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0}],r={};for(const a of i)r[a.team]=0;return{season:e.slice(0,8),round:0,drivers:i,constructors:r,complete:!1}}function v0(s,t){const e={...s,drivers:s.drivers.map(n=>({...n})),constructors:{...s.constructors}};for(const n of t){const i=xo(n.name,n.team),r=e.drivers.find(o=>o.key===i);if(!r)continue;const a=g0(n.position);r.points+=a,e.constructors[r.team]=(e.constructors[r.team]??0)+a}return e.round=Math.min(e.season.length,e.round+1),e.complete=e.round>=e.season.length,e}function nc(s){return[...s.drivers].sort((t,e)=>e.points-t.points||t.name.localeCompare(e.name))}function _0(s){return Object.entries(s.constructors).map(([t,e])=>({team:t,points:e})).sort((t,e)=>e.points-t.points||t.team.localeCompare(e.team))}function x0(){try{const s=localStorage.getItem(_o);if(!s)return null;const t=JSON.parse(s);return!t.season||!Array.isArray(t.drivers)?null:t}catch{return null}}function xa(s){try{s?localStorage.setItem(_o,JSON.stringify(s)):localStorage.removeItem(_o)}catch{}}function ye(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function sr(s){return s==="time"?"TIME TRIAL":s==="championship"?"CHAMPIONSHIP":"QUICK RACE"}const M0={redwhite:"repeating-linear-gradient(90deg,#e02020 0 8px,#f4f4f4 8px 16px)",bluewhite:"repeating-linear-gradient(90deg,#1b52e0 0 8px,#f4f4f4 8px 16px)",yellowblack:"repeating-linear-gradient(90deg,#e8c11a 0 8px,#1a1a1a 8px 16px)"};class Hi{constructor(t){L(this,"root");L(this,"toastEl");L(this,"toastTimer");this.root=t,this.toastEl=document.createElement("div"),this.toastEl.className="ui-toast hidden"}clear(){this.root.innerHTML="",this.root.appendChild(this.toastEl),this.root.classList.remove("ui-active")}mount(t){this.root.innerHTML=t,this.root.appendChild(this.toastEl),this.root.classList.add("ui-active")}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),1800)}home(t){this.mount(`
      <div class="ui-screen">
        <div class="home-panel">
          <div class="brand">
            <div class="brand-kicker">3D PIXEL FORMULA ONE</div>
            <h1>APEX<span>PIXELS</span></h1>
            <div class="brand-sub">LOW-POLY · LOW-RES · HIGH SPEED</div>
          </div>
          <div class="menu home-menu">
            <button class="btn primary feature" data-act="race"><span>QUICK RACE</span><small>DROP STRAIGHT ONTO THE GRID</small></button>
            <button class="btn" data-act="circuits"><span>CIRCUITS</span><small>PRESETS + YOUR TRACKS</small></button>
            <button class="btn" data-act="time"><span>TIME TRIAL</span><small>CHASE THE GHOST</small></button>
            <button class="btn" data-act="champ"><span>CHAMPIONSHIP</span><small>5 ROUNDS · POINTS</small></button>
            <button class="btn" data-act="garage"><span>GARAGE</span><small>LIVERY &amp; TEAM</small></button>
            <button class="btn" data-act="draw"><span>DRAW A TRACK</span><small>TRACE · RACE IN 3D</small></button>
            <button class="btn feature" data-act="settings"><span>SETTINGS</span><small>STEERING · GRAPHICS · CRT · RESOLUTION</small></button>
          </div>
          <div class="home-foot">
            <span class="chip static">${ye(t.livery.teamName)} · #${ye(t.livery.number)}</span>
            <span class="chip static">${t.savedCount} CUSTOM CIRCUIT${t.savedCount===1?"":"S"}</span>
            <span class="chip static version">BUILD 0.9</span>
          </div>
        </div>
        <div class="corner-legend">WASD / ARROWS DRIVE · S REVERSE · SHIFT HANDBRAKE · SPACE ERS · C CAMERA · R RESET · ESC PAUSE · REMAP IN RACE SETUP</div>
      </div>
    `);const e={race:t.onRace,circuits:t.onCircuits,time:t.onTime,champ:t.onChamp,garage:t.onGarage,draw:t.onDraw,settings:t.onSettings};this.root.querySelectorAll("[data-act]").forEach(n=>{const i=n.dataset.act;i&&e[i]&&n.addEventListener("click",e[i])})}tracks(t){const e=(i,r)=>`
        <div class="track-card" data-pick="${ye(i.id)}">
          <canvas class="thumb" width="300" height="150" data-thumb="${ye(i.id)}"></canvas>
          <div class="card-meta">
            <div class="card-name">${ye(i.name)}</div>
            <div class="card-sub">${i.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}</div>
          </div>
          ${r?`<button class="del" data-del="${ye(r.id)}" title="Delete">×</button>`:""}
        </div>
      `;this.mount(`
      <div class="ui-screen">
        <div class="panel-wide">
          <div class="screen-head">
            <h2>SELECT CIRCUIT</h2>
            <span class="mode-tag">${sr(t.mode)}</span>
          </div>
          <div class="track-grid">
            ${t.presets.map(i=>e(i)).join("")}
            ${t.customs.map(i=>e({id:i.id,name:i.name,points:i.points,builtin:!1},i)).join("")}
          </div>
          <div class="screen-actions">
            <button class="btn small" data-act="back">BACK</button>
            <button class="btn small primary" data-act="draw">DRAW NEW</button>
            <button class="btn small" data-act="export">EXPORT JSON</button>
            <label class="btn small filebtn">IMPORT JSON<input type="file" accept=".json,application/json" data-act="import" /></label>
          </div>
        </div>
      </div>
    `);const n=[...t.presets,...t.customs.map(i=>({id:i.id,name:i.name,points:i.points,elevation:.55,builtin:!1}))];for(const i of Array.from(this.root.querySelectorAll("[data-thumb]"))){const r=i.dataset.thumb,a=n.find(o=>o.id===r);a&&this.renderThumb(i,a)}this.root.querySelectorAll("[data-pick]").forEach(i=>{i.addEventListener("click",r=>{if(r.target.closest("[data-del]"))return;const a=n.find(o=>o.id===i.dataset.pick);a&&t.onPick(a)})}),this.root.querySelectorAll("[data-del]").forEach(i=>{i.addEventListener("click",r=>{r.stopPropagation();const a=i.dataset.del;a&&t.onDelete(a)})}),this.root.querySelectorAll("[data-act]").forEach(i=>{const r=i.dataset.act;if(r==="back"&&i.addEventListener("click",t.onBack),r==="draw"&&i.addEventListener("click",t.onDraw),r==="export"&&i.addEventListener("click",t.onExport),r==="import"){const a=i;a.addEventListener("change",()=>{var l;const o=(l=a.files)==null?void 0:l[0];o&&t.onImport(o)})}})}renderThumb(t,e){const n=t.getContext("2d");if(!n)return;const i=t.width,r=t.height;n.clearRect(0,0,i,r),n.fillStyle="#0a1220",n.fillRect(0,0,i,r),n.strokeStyle="rgba(53,231,255,0.07)",n.lineWidth=1;for(let u=0;u<i;u+=24)n.beginPath(),n.moveTo(u,0),n.lineTo(u,r),n.stroke();for(let u=0;u<r;u+=24)n.beginPath(),n.moveTo(0,u),n.lineTo(i,u),n.stroke();let a=1/0,o=-1/0,l=1/0,c=-1/0;for(const u of e.points)a=Math.min(a,u.x),o=Math.max(o,u.x),l=Math.min(l,u.z),c=Math.max(c,u.z);const h=18,d=Math.min((i-h*2)/(o-a||1),(r-h*2)/(c-l||1)),f=i/2-(a+o)/2*d,g=r/2-(l+c)/2*d,m=()=>{n.beginPath(),e.points.forEach((u,p)=>{const M=u.x*d+f,x=u.z*d+g;p===0?n.moveTo(M,x):n.lineTo(M,x)}),n.closePath()};m(),n.lineJoin="round",n.strokeStyle="rgba(0,0,0,0.7)",n.lineWidth=10,n.stroke(),m(),n.strokeStyle="#35e7ff",n.lineWidth=5,n.stroke(),m(),n.strokeStyle="#0a1220",n.lineWidth=2,n.stroke();const v=e.points[0];n.fillStyle="#ff3d81",n.fillRect(v.x*d+f-3,v.z*d+g-3,6,6)}briefing(t){var c,h;let e=t.tyre;const n=t.weather==="wet";this.mount(`
      <div class="ui-screen briefing-screen">
        <div class="panel-wide briefing-panel">
          <div class="briefing-head">
            <div>
              <span class="mode-tag">${sr(t.mode)}</span>
              <h2>${ye(t.track.name)}</h2>
              <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"} · ${Aa[t.difficulty]}</div>
            </div>
            <button class="btn primary brief-go" data-act="go">LIGHTS OUT</button>
          </div>
          <div class="briefing-body">
            <canvas class="briefing-map" width="420" height="250" id="brief-map"></canvas>
            <div class="briefing-facts">
              <div class="fact"><span>LENGTH</span><b>${(t.trackLength/1e3).toFixed(2)} KM</b></div>
              <div class="fact"><span>LAPS</span><b>${t.laps}</b></div>
              <div class="fact"><span>WEATHER</span><b>${Ra[t.weather]}</b></div>
              <div class="fact"><span>TRACK</span><b>${n?"WET":"DRY"}</b></div>
            </div>
          </div>
          <div class="field-label">AVAILABLE TYRES · PICK YOUR STARTING SET</div>
          <div class="brief-tyres">
            ${gr.map(d=>`<button class="brief-tyre${e===d?" active":""}" data-brief-tyre="${d}" style="--tyre:${Oe[d].color}"><b>${Oe[d].short}</b><span>${Oe[d].label}</span><em>${Oe[d].note}</em></button>`).join("")}
          </div>
          <div class="briefing-foot">
            <span class="card-sub">ENTER / LIGHTS OUT TO START · 1-5 CHANGES PIT TYRES DURING THE RACE</span>
            <button class="btn small" data-act="quit">BACK TO MENU</button>
          </div>
        </div>
      </div>
    `);const i=this.root.querySelector("#brief-map");i&&this.renderThumb(i,t.track);const r=d=>{e=d,this.root.querySelectorAll("[data-brief-tyre]").forEach(f=>{f.classList.toggle("active",f.dataset.briefTyre===d)}),t.onTyre(d)},a=d=>{if(d.code==="Enter"){d.preventDefault(),l();return}const f=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(d.code);f>=0&&r(gr[f])},o=()=>window.removeEventListener("keydown",a),l=()=>{o(),t.onStart()};window.addEventListener("keydown",a),this.root.querySelectorAll("[data-brief-tyre]").forEach(d=>{d.addEventListener("click",()=>r(d.dataset.briefTyre))}),(c=this.root.querySelector('[data-act="go"]'))==null||c.addEventListener("click",l),(h=this.root.querySelector('[data-act="quit"]'))==null||h.addEventListener("click",()=>{o(),t.onQuit()})}setup(t){const e={...t.settings};let n=t.difficulty;const i=["daylight","sunset","night","wet"],r=["redwhite","bluewhite","yellowblack"];this.mount(`
      <div class="ui-screen">
        <div class="panel-wide setup-panel">
          <div class="screen-head">
            <h2>RACE SETUP</h2>
            <span class="mode-tag">${sr(t.mode)}</span>
          </div>
          <div class="setup-grid">
            <div class="setup-col">
              <div class="track-summary">
                <canvas class="thumb small-thumb" width="240" height="120" id="setup-thumb"></canvas>
                <div>
                  <div class="card-name">${ye(t.track.name)}</div>
                  <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}</div>
                  <div class="card-sub">BEST LAP ${_i(t.bestLap==null?null:t.bestLap/1e3)}</div>
                  <div class="card-sub teamline">${ye(t.livery.teamName)} · ${ye(t.livery.driverName)} · #${ye(t.livery.number)}</div>
                </div>
              </div>

              <div class="field-label">ENVIRONMENT / WEATHER</div>
              <div class="theme-grid">
                ${i.map(c=>`<button class="theme-card theme-${c}${c===e.theme?" active":""}" data-theme="${c}"><span>${Ra[c]}</span></button>`).join("")}
              </div>

              <div class="field-label">KERB STYLE</div>
              <div class="seg">
                ${r.map(c=>`<button class="segbtn${c===e.kerb?" active":""}" data-kerb="${c}"><i style="background:${M0[c]}"></i>${Sh[c]}</button>`).join("")}
              </div>
            </div>

            <div class="setup-col">
              <label class="field">
                <span class="field-label">TRACK WIDTH <b id="val-width">${e.width} M</b></span>
                <input class="range" type="range" min="14" max="24" step="1" value="${e.width}" data-range="width" />
              </label>
              <label class="field">
                <span class="field-label">RACE DISTANCE <b id="val-laps">${e.laps} LAPS</b></span>
                <input class="range" type="range" min="1" max="10" step="1" value="${e.laps}" data-range="laps" />
              </label>

              <div class="field-label">START TYRES</div>
              <div class="seg">
                ${gr.map(c=>`<button class="segbtn${e.tyre===c?" active":""}" data-tyre="${c}"><i class="tyredot" style="background:${Oe[c].color}"></i>${Oe[c].label}</button>`).join("")}
              </div>
              <div class="card-sub" id="tyre-note">${Oe[e.tyre].note} · 1-5 IN RACE PICKS THE NEXT SET</div>

              <div class="field-label">DIFFICULTY</div>
              <div class="diff-row">
                ${["rookie","pro","ace"].map(c=>`<button class="diffbtn${c===n?" active":""}" data-diff="${c}">${Aa[c]}</button>`).join("")}
              </div>
              <div class="diff-note" id="diff-note">${this.diffNote(n)}</div>

              <div class="setup-actions">
                <button class="btn primary big-start" data-act="start">START RACE</button>
                <button class="btn small" data-act="garage">GARAGE / LIVERY</button>
                <button class="btn small" data-act="controls">CONTROLS</button>
                <button class="btn small" data-act="back">BACK</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `);const a=this.root.querySelector("#setup-thumb");a&&this.renderThumb(a,t.track);const o=()=>t.onChange({...e},n);this.root.querySelectorAll("[data-theme]").forEach(c=>{c.addEventListener("click",()=>{e.theme=c.dataset.theme,this.root.querySelectorAll("[data-theme]").forEach(h=>h.classList.toggle("active",h===c)),o()})}),this.root.querySelectorAll("[data-kerb]").forEach(c=>{c.addEventListener("click",()=>{e.kerb=c.dataset.kerb,this.root.querySelectorAll("[data-kerb]").forEach(h=>h.classList.toggle("active",h===c)),o()})}),this.root.querySelectorAll("[data-range]").forEach(c=>{c.addEventListener("input",()=>{if(c.dataset.range==="width"){e.width=Number(c.value);const h=this.root.querySelector("#val-width");h&&(h.textContent=`${e.width} M`)}else{e.laps=Number(c.value);const h=this.root.querySelector("#val-laps");h&&(h.textContent=`${e.laps} LAPS`)}o()})}),this.root.querySelectorAll("[data-tyre]").forEach(c=>{c.addEventListener("click",()=>{e.tyre=c.dataset.tyre,this.root.querySelectorAll("[data-tyre]").forEach(d=>d.classList.toggle("active",d===c));const h=this.root.querySelector("#tyre-note");h&&(h.textContent=`${Oe[e.tyre].note} · 1·2·3 IN RACE PICKS THE NEXT SET`),o()})}),this.root.querySelectorAll("[data-diff]").forEach(c=>{c.addEventListener("click",()=>{n=c.dataset.diff,this.root.querySelectorAll("[data-diff]").forEach(d=>d.classList.toggle("active",d===c));const h=this.root.querySelector("#diff-note");h&&(h.textContent=this.diffNote(n)),o()})});const l={start:t.onStart,garage:t.onGarage,controls:t.onControls,back:t.onBack};this.root.querySelectorAll("[data-act]").forEach(c=>{const h=c.dataset.act;h&&l[h]&&c.addEventListener("click",l[h])})}diffNote(t){return t==="rookie"?"AI eases off. Corner brake + grip assist enabled for you.":t==="ace"?"Maximum AI pace, sharper braking, no assist.":"Balanced AI pace with no driving assists."}garage(t){const e=t.livery;this.mount(`
      <div class="ui-screen garage-screen">
        <div class="garage-panel">
          <div class="screen-head">
            <h2>GARAGE</h2>
            <span class="mode-tag">CONSTRUCTOR</span>
          </div>
          <div class="garage-fields">
            <label class="field"><span class="field-label">TEAM NAME</span>
              <input class="textin" id="g-team" maxlength="22" value="${ye(e.teamName)}" /></label>
            <label class="field"><span class="field-label">DRIVER NAME</span>
              <input class="textin" id="g-driver" maxlength="16" value="${ye(e.driverName)}" /></label>
            <label class="field"><span class="field-label">CAR NUMBER</span>
              <input class="textin" id="g-number" maxlength="2" value="${ye(e.number)}" /></label>
            <div class="field">
              <span class="field-label">LIVERY COLOURS</span>
              <div class="color-row">
                <label class="color-pick">PRIMARY<input type="color" id="g-primary" value="${e.primary}" /></label>
                <label class="color-pick">SECONDARY<input type="color" id="g-secondary" value="${e.secondary}" /></label>
                <label class="color-pick">ACCENT<input type="color" id="g-accent" value="${e.accent}" /></label>
              </div>
            </div>
            <div class="field">
              <span class="field-label">LIVERY PATTERN</span>
              <div class="pattern-grid">
                ${["stripes","swoop","twotone","block"].map(d=>`<button class="patternbtn${d===e.pattern?" active":""}" data-pattern="${d}">${Eh[d]}</button>`).join("")}
              </div>
            </div>
          </div>
          <div class="garage-actions">
            <button class="btn primary" data-act="back">SAVE &amp; BACK</button>
          </div>
        </div>
        <div class="corner-legend">DRAG THE TURNTABLE? NO — IT SPINS ON ITS OWN. PICK COLOURS AND WATCH IT UPDATE.</div>
      </div>
    `);const n=this.root.querySelector("#g-team"),i=this.root.querySelector("#g-driver"),r=this.root.querySelector("#g-number"),a=this.root.querySelector("#g-primary"),o=this.root.querySelector("#g-secondary"),l=this.root.querySelector("#g-accent");let c=e.pattern;const h=()=>{const d=r.value.replace(/[^0-9]/g,"").slice(0,2)||"7";r.value=d,t.onChange({teamName:n.value.trim()||"Pixel Racing",driverName:(i.value.trim()||"YOU").toUpperCase(),number:d,primary:a.value,secondary:o.value,accent:l.value,pattern:c})};[n,i,r,a,o,l].forEach(d=>{d.addEventListener("input",h)}),this.root.querySelectorAll("[data-pattern]").forEach(d=>{d.addEventListener("click",()=>{c=d.dataset.pattern,this.root.querySelectorAll("[data-pattern]").forEach(f=>f.classList.toggle("active",f===d)),h()})}),this.root.querySelectorAll('[data-act="back"]').forEach(d=>{d.addEventListener("click",t.onBack)})}draw(t){var wt,St;this.mount(`
      <div class="ui-screen">
        <div class="panel-wide draw-panel">
          <div class="screen-head">
            <h2>DRAW A CIRCUIT</h2>
            <span class="mode-tag">FREEHAND</span>
          </div>
          <div class="draw-wrap">
            <canvas id="draw-canvas" class="draw-canvas" width="800" height="460"></canvas>
            <div class="draw-hint" id="draw-hint">CLICK AND DRAG A LOOP · THE END JOINS THE PINK START MARKER · OVERLAPS BUILD AS BRIDGES</div>
            <div class="draw-error hidden" id="draw-error"></div>
          </div>
          <label class="field draw-length">
            <span class="field-label">TRACK LENGTH <b id="draw-len-val">3.00 KM</b></span>
            <input class="range" type="range" min="1" max="6" step="0.05" value="3" id="draw-len" />
            <span class="card-sub" id="draw-len-note">1–6 KM · DEFAULT 3 KM · DRAG TO STRETCH OR SHRINK IT</span>
          </label>
          <div class="draw-layout hidden" id="draw-layout">
            <div class="layout-head">
              <span class="field-label">CORNERS & DRS · LAID OUT AUTOMATICALLY</span>
              <b id="layout-len">0.00 KM</b>
            </div>
            <div class="corner-bank hidden" id="corner-bank-panel">
              <span class="field-label" id="corner-name">PICK A CORNER</span>
              <input class="range" type="range" min="0" max="12" step="1" value="0" id="corner-bank" />
              <b id="corner-bank-val">0°</b>
            </div>
            <div class="drs-list" id="drs-list"></div>
          </div>
          <div class="draw-bar">
            <label class="field inline"><span class="field-label">CIRCUIT NAME</span>
              <input class="textin" id="draw-name" maxlength="26" value="MY CIRCUIT" /></label>
            <button class="btn small" data-act="clear">CLEAR</button>
            <button class="btn small" data-act="cancel">BACK</button>
            <button class="btn small primary" data-act="build">BUILD 3D CIRCUIT</button>
            <button class="btn small primary hidden" data-act="save">SAVE CIRCUIT</button>
          </div>
        </div>
      </div>
    `);const e=this.root.querySelector("#draw-canvas"),n=e.getContext("2d"),i=this.root.querySelector("#draw-hint"),r=this.root.querySelector("#draw-error");let a=[],o=!1,l=3e3,c=null,h=[],d=[],f=[],g=-1,m=null,v=!1;const u=at=>{if(!a.length||!d.length){f=[];return}const ct=Math.min(...a.map(Ht=>Ht.x)),Et=Math.max(...a.map(Ht=>Ht.x)),At=Math.min(...a.map(Ht=>Ht.z)),Pt=Math.max(...a.map(Ht=>Ht.z)),R=at.bounds(),pe=Math.max(1e-6,R.maxX-R.minX),Xt=Math.max(1e-6,R.maxZ-R.minZ);f=d.map(Ht=>{const Nt=at.samples[Ht.apex].pos;return{x:ct+(Nt.x-R.minX)/pe*(Et-ct),z:At+(Nt.z-R.minZ)/Xt*(Pt-At)}})},p=this.root.querySelector("#draw-layout"),M=this.root.querySelector("#corner-bank-panel"),x=this.root.querySelector("#corner-name"),b=this.root.querySelector("#corner-bank"),P=this.root.querySelector("#corner-bank-val"),T=this.root.querySelector("#drs-list"),w=this.root.querySelector("#layout-len"),C=this.root.querySelector('[data-act="build"]'),q=this.root.querySelector('[data-act="save"]'),_=this.root.querySelector("#draw-len"),E=this.root.querySelector("#draw-len-val"),z=this.root.querySelector("#draw-len-note"),D=at=>({x:Math.max(-.98,Math.min(.98,at.x)),z:Math.max(-.98,Math.min(.98,at.z))}),H=(at,ct)=>{l=Math.max(1e3,Math.min(6e3,at)),_.value=(l/1e3).toFixed(2),E.textContent=`${(l/1e3).toFixed(2)} KM`,z.textContent=ct},Y=()=>{c=null,h=[],d=[],f=[],m=null,g=-1,M.classList.add("hidden"),p.classList.add("hidden"),q.classList.add("hidden"),C.classList.remove("hidden")},B=()=>{const at=e.width,ct=e.height;n.fillStyle="#080d16",n.fillRect(0,0,at,ct),n.strokeStyle="rgba(53,231,255,0.08)",n.lineWidth=1;for(let Et=0;Et<=at;Et+=40)n.beginPath(),n.moveTo(Et,0),n.lineTo(Et,ct),n.stroke();for(let Et=0;Et<=ct;Et+=40)n.beginPath(),n.moveTo(0,Et),n.lineTo(at,Et),n.stroke();if(n.strokeStyle="rgba(255,61,129,0.18)",n.setLineDash([4,6]),n.strokeRect(10,10,at-20,ct-20),n.setLineDash([]),a.length>1){n.lineJoin="round",n.lineCap="round";const Et=R=>({x:(R.x+1)/2*at,y:(R.z+1)/2*ct});n.beginPath(),a.forEach((R,pe)=>{const Xt=Et(R);pe===0?n.moveTo(Xt.x,Xt.y):n.lineTo(Xt.x,Xt.y)}),n.strokeStyle="rgba(53,231,255,0.35)",n.lineWidth=9,n.stroke(),n.strokeStyle="#35e7ff",n.lineWidth=4,n.stroke();const At=Et(a[0]),Pt=Et(a[a.length-1]);o||(n.setLineDash([6,6]),n.strokeStyle="rgba(255,61,129,0.9)",n.lineWidth=3,n.beginPath(),n.moveTo(Pt.x,Pt.y),n.lineTo(At.x,At.y),n.stroke(),n.setLineDash([])),n.fillStyle="#ff3d81",n.fillRect(At.x-4,At.y-4,8,8)}!o&&f.length&&f.forEach((Et,At)=>{const Pt=(Et.x+1)/2*at,R=(Et.z+1)/2*ct;n.beginPath(),n.arc(Pt,R,14,0,Math.PI*2),n.fillStyle=At===g?"#ff3d81":"#101a2c",n.fill(),n.lineWidth=2,n.strokeStyle="#ffffff",n.stroke(),n.fillStyle="#ffffff",n.font="bold 13px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(String(At+1),Pt,R+.5)})};let j=[],X=0;const ut=at=>{const ct=at.count;if(T.innerHTML="",!at.drsZones.length){T.innerHTML='<div class="drs-item"><span>NO DRS · LENGTHEN A STRAIGHT</span></div>';return}for(const[Et,At]of at.drsZones.entries()){const Pt=(At.end-At.start+ct)%ct,R=Math.round(Pt*at.spacing/10)*10;T.insertAdjacentHTML("beforeend",`<div class="drs-item"><b>DRS ${Et+1}</b> <span>T${At.from} → T${At.to}</span> <em>${R} M</em></div>`)}},et=at=>{m=at,w.textContent=`${Hi.fmtKm(at.length)} · ${d.length} CORNERS`,ut(at),d[g]?(M.classList.remove("hidden"),x.textContent=`T${g+1}  R ${Math.round(d[g].radius)}M  ${Hi.bankDeg(h[g]??0)}° BANK`,b.value=String(h[g]??0),P.textContent=`${Hi.bankDeg(h[g]??0)}°`):(M.classList.add("hidden"),x.textContent=d.length?"TAP A NUMBERED CORNER ON THE MAP":"NO CORNERS DETECTED",b.value="",P.textContent="—"),B()},lt=at=>{p.classList.remove("hidden"),et(at)},mt=(at=!1)=>{const ct=performance.now();if(!at&&ct-X<120)return;X=ct;const Et=tc(a,"PREVIEW",0);if(!Et.def)return;const At=Ho(Et.def.points,!0),Pt=Math.round(At/50)*50;if(at){const R=new vo(Et.def.points,7,.55);d=R.corners,u(R),h.length!==d.length&&(h=d.map(pe=>go(pe.radius))),et(R)}_.min="1",_.max="6",H(Pt,"NATURAL LENGTH OF YOUR LOOP · DRAG TO STRETCH OR SHRINK IT")},Kt=at=>{const ct=e.getBoundingClientRect(),Et=(at.clientX-ct.left)/ct.width*2-1,At=(at.clientY-ct.top)/ct.height*2-1,Pt=D({x:Et,z:At}),R=a[a.length-1];R&&Math.hypot(R.x-Pt.x,R.z-Pt.z)<.005||(a.push(Pt),B(),o&&mt())};e.addEventListener("pointerdown",at=>{if(!o&&m&&f.length){const ct=e.getBoundingClientRect(),Et=(at.clientX-ct.left)/ct.width*e.width,At=(at.clientY-ct.top)/ct.height*e.height;let Pt=-1,R=20*20;if(f.forEach((pe,Xt)=>{const Ht=(pe.x+1)/2*e.width-Et,Nt=(pe.z+1)/2*e.height-At,ae=Ht*Ht+Nt*Nt;ae<=R&&(R=ae,Pt=Xt)}),Pt>=0){v=!0,g=Pt,et(m),at.preventDefault();return}}o=!0,a=[],Y(),r.classList.add("hidden");try{e.setPointerCapture(at.pointerId)}catch{}Kt(at)}),e.addEventListener("pointermove",at=>{o&&Kt(at)});const Z=()=>{if(v){v=!1;return}o=!1,a.length&&(B(),mt(!0),p.classList.remove("hidden"),i.textContent="TAP A NUMBERED CORNER ON THE TRACK MAP TO ADJUST ITS BANKING")};e.addEventListener("pointerup",Z),e.addEventListener("pointercancel",Z),(wt=this.root.querySelector('[data-act="clear"]'))==null||wt.addEventListener("click",()=>{a=[],r.classList.add("hidden"),Y(),p.classList.add("hidden"),B()}),(St=this.root.querySelector('[data-act="cancel"]'))==null||St.addEventListener("click",t.onCancel);const st=()=>{var Pt;const at=((Pt=this.root.querySelector("#draw-name"))==null?void 0:Pt.value)??"My Circuit",ct=tc(a,at,l);if(ct.error||!ct.def)return r.textContent=ct.error??"Could not build that loop.",r.classList.remove("hidden"),!1;r.classList.add("hidden");const Et=ct.def;j=h;const At=new vo(Et.points,7,Et.elevation);return d=At.corners,u(At),h=d.map((R,pe)=>j[pe]??go(R.radius)),Et.banking=h.slice(),c=Et,g>=d.length&&(g=-1),lt(At),!0};C.addEventListener("click",()=>{st()&&(C.classList.add("hidden"),q.classList.remove("hidden"))}),q.addEventListener("click",()=>{var ct;if(!c)return;const at=((ct=this.root.querySelector("#draw-name"))==null?void 0:ct.value)??"";c.name=at.trim().slice(0,28)||c.name,t.onSave(c)}),_.addEventListener("input",()=>{l=Math.max(1e3,Math.min(6e3,Number(_.value)*1e3)),E.textContent=`${(l/1e3).toFixed(2)} KM`}),b.addEventListener("input",()=>{d[g]&&(h[g]=Number(b.value),P.textContent=`${Hi.bankDeg(h[g])}°`,c&&(c.banking=h.slice()))}),B()}results(t){var r,a,o;const e=t.result,n=e.standings.find(l=>l.isPlayer),i=e.standings.map(l=>`
        <tr class="${l.isPlayer?"me":""}">
          <td class="pos">P${l.position}${l.penalty>0&&l.positionBeforePenalty!==void 0&&l.positionBeforePenalty!==l.position?`<small class="pos-change">WAS P${l.positionBeforePenalty}</small>`:""}</td>
          <td><span class="dot" style="background:${this.teamColor(e,l)}"></span>${ye(l.name)}</td>
          <td class="team">${ye(l.team)}</td>
          <td>${l.laps}</td>
          <td class="total">${l.totalTime?_i(l.totalTime):"DNF"}${l.penalty>0?`<em class="pen">+${l.penalty}S</em>`:""}</td>
          <td>${l.bestLap?_i(l.bestLap):"—"}</td>
          ${t.championship?`<td class="pts">+${uh[l.position-1]??0}</td>`:""}
        </tr>`).join("");this.mount(`
      <div class="ui-screen">
        <div class="panel-wide results-panel">
          <div class="screen-head">
            <h2>RACE RESULT</h2>
            <span class="mode-tag">${sr(e.mode)} · ${e.laps} LAPS</span>
          </div>
          <div class="result-hero">
            <div class="hero-pos">P${(n==null?void 0:n.position)??1}</div>
            <div class="hero-meta">
              <div class="hero-title">${ye(e.trackName).toUpperCase()}</div>
              <div class="hero-sub">${ye((n==null?void 0:n.team)??"")} · FASTEST LAP ${e.fastestLap?`${ye(e.fastestLap.name)} ${_i(e.fastestLap.time)}`:"—"}</div>
              ${n&&n.penalty>0?`<div class="hero-sub pen">TRACK LIMIT PENALTY +${n.penalty}S · ${n.positionBeforePenalty!==void 0&&n.positionBeforePenalty!==n.position?`POSITION REVISED P${n.positionBeforePenalty} → P${n.position}`:`FINAL POSITION P${n.position}`}</div>`:""}
              ${t.roundInfo?`<div class="hero-sub">ROUND ${t.roundInfo.round+1} / ${t.roundInfo.total}</div>`:""}
            </div>
          </div>
          <div class="table-wrap">
            <table class="standings">
              <thead>
                <tr><th>POS</th><th>DRIVER</th><th>TEAM</th><th>LAPS</th><th>TOTAL</th><th>BEST</th>${t.championship?"<th>PTS</th>":""}</tr>
              </thead>
              <tbody>${i}</tbody>
            </table>
          </div>
          ${t.championship&&t.drivers?`<div class="champ-mini"><span>DRIVERS' STANDINGS</span>${t.drivers.slice(0,5).map((l,c)=>`<b>${c+1}. ${ye(l.name)} ${l.points}</b>`).join("")}</div>`:""}
          <div class="screen-actions">
            <button class="btn small" data-act="menu">MENU</button>
            <button class="btn small" data-act="restart">RESTART</button>
            <button class="btn primary" data-act="continue">${t.championship?"STANDINGS / NEXT ROUND":"CONTINUE"}</button>
          </div>
        </div>
      </div>
    `),(r=this.root.querySelector('[data-act="menu"]'))==null||r.addEventListener("click",t.onMenu),(a=this.root.querySelector('[data-act="restart"]'))==null||a.addEventListener("click",t.onRestart),(o=this.root.querySelector('[data-act="continue"]'))==null||o.addEventListener("click",t.onContinue)}teamColor(t,e){if(e.isPlayer)return"#ff3d81";const n=t.standings.findIndex(r=>r.name===e.name),i=["#ff5a3c","#f0f0f5","#2158e0","#2f7dff","#1fa564","#b7e86b","#ffc02e","#f2762c","#7a4ddb","#35e7ff"];return i[n%i.length]}championship(t){var i,r,a;const e=t.drivers.map((o,l)=>`<tr class="${o.isPlayer?"me":""}"><td class="pos">${l+1}</td><td>${ye(o.name)}</td><td class="team">${ye(o.team)}</td><td class="pts">${o.points}</td></tr>`).join(""),n=t.constructors.map((o,l)=>`<tr><td class="pos">${l+1}</td><td>${ye(o.team)}</td><td class="pts">${o.points}</td></tr>`).join("");this.mount(`
      <div class="ui-screen">
        <div class="panel-wide champ-panel">
          <div class="screen-head">
            <h2>CHAMPIONSHIP</h2>
            <span class="mode-tag">${t.complete?"SEASON COMPLETE":`ROUND ${t.state.round+1} / ${t.state.season.length}`}</span>
          </div>
          <div class="champ-next">
            <div>
              <div class="field-label">${t.complete?"FINAL CLASSIFICATION":"NEXT ROUND"}</div>
              <div class="hero-title">${t.nextTrack?ye(t.nextTrack.name).toUpperCase():"SEASON OVER"}</div>
              <div class="card-sub">${t.state.season.length} ROUNDS · POINTS 25-18-15-12-10-8-6-4-2-1</div>
            </div>
            <div class="champ-actions">
              <button class="btn primary" data-act="start" ${t.complete?"disabled":""}>${t.complete?"SEASON COMPLETE":"START ROUND"}</button>
              <button class="btn small" data-act="reset">NEW SEASON</button>
              <button class="btn small" data-act="back">MENU</button>
            </div>
          </div>
          <div class="champ-tables">
            <div class="table-wrap">
              <div class="table-title">DRIVERS</div>
              <table class="standings"><thead><tr><th>POS</th><th>DRIVER</th><th>TEAM</th><th>PTS</th></tr></thead><tbody>${e}</tbody></table>
            </div>
            <div class="table-wrap">
              <div class="table-title">CONSTRUCTORS</div>
              <table class="standings"><thead><tr><th>POS</th><th>TEAM</th><th>PTS</th></tr></thead><tbody>${n}</tbody></table>
            </div>
          </div>
        </div>
      </div>
    `),(i=this.root.querySelector('[data-act="start"]'))==null||i.addEventListener("click",t.onStart),(r=this.root.querySelector('[data-act="reset"]'))==null||r.addEventListener("click",t.onReset),(a=this.root.querySelector('[data-act="back"]'))==null||a.addEventListener("click",t.onBack)}settings(t){var o;const e={...t.graphics},n=["320x180","426x240","640x360"],i=Math.round(e.steer*100);this.mount(`
      <div class="ui-screen">
        <div class="panel-narrow settings-panel">
          <div class="screen-head">
            <h2>SETTINGS</h2>
            <span class="mode-tag">GAMEPLAY &amp; DISPLAY</span>
          </div>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">DRIVING</span><span class="set-value" id="val-steer">${i}%</span></div>
            <span class="field-label">STEERING SENSITIVITY</span>
            <input class="range" type="range" min="30" max="200" step="5" value="${i}" data-steer />
            <div class="set-scale"><span>SOFT</span><span>BALANCED</span><span>SHARP</span></div>
            <div class="card-sub">HIGHER TURNS THE WHEELS FASTER · APPLIES IN RACE INSTANTLY</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">PICTURE</span></div>
            <span class="field-label">RENDER RESOLUTION</span>
            <div class="seg settings-res">
              ${n.map(l=>`<button class="segbtn${e.res===l?" active":""}" data-res="${l}">${l.replace("x"," × ")}</button>`).join("")}
            </div>
            <div class="card-sub">LOWER IS CHUNKIER · HIGHER IS SHARPER</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">FILTER</span></div>
            <button class="optbtn${e.crt?" active":""}" data-crt>
              <b>CRT SCANLINES</b><span>${e.crt?"ON":"OFF"}</span>
            </button>
            <div class="card-sub">RETRO SCANLINES ACROSS THE WHOLE SCREEN</div>
          </section>

          <div class="screen-actions">
            <button class="btn small primary" data-act="back">BACK</button>
          </div>
        </div>
      </div>
    `);const r=this.root.querySelector("[data-steer]"),a=this.root.querySelector("#val-steer");r==null||r.addEventListener("input",()=>{const l=Number(r.value)/100;e.steer=l,a&&(a.textContent=`${Math.round(l*100)}%`),t.onSteer(l),t.onChange({...e})}),this.root.querySelectorAll("[data-res]").forEach(l=>{l.addEventListener("click",()=>{e.res=l.dataset.res,this.root.querySelectorAll("[data-res]").forEach(c=>{c.classList.toggle("active",c===l)}),t.onChange({...e})})}),this.bindOpt("crt",(l,c)=>{e.crt=c,t.onChange({...e})}),(o=this.root.querySelector('[data-act="back"]'))==null||o.addEventListener("click",t.onBack)}bindOpt(t,e){this.root.querySelectorAll(`[data-${t}]`).forEach(n=>{n.addEventListener("click",()=>{const i=!n.classList.contains("active");n.classList.toggle("active",i);const r=n.querySelector("span");r&&(r.textContent=i?"ON":"OFF"),e(n.dataset[t]??"",i)})})}pause(t){var r,a,o,l;const e=Math.round(t.steer*100);this.mount(`
      <div class="ui-screen">
        <div class="panel-narrow pause-panel">
          <div class="screen-head">
            <h2>PAUSED</h2>
            <span class="mode-tag">RACE CONTROL</span>
          </div>
          <section class="set-section">
            <div class="set-head"><span class="set-kicker">STEERING</span><span class="set-value" id="val-steer">${e}%</span></div>
            <input class="range" type="range" min="30" max="200" step="5" value="${e}" data-steer />
            <div class="set-scale"><span>SOFT</span><span>BALANCED</span><span>SHARP</span></div>
          </section>
          <div class="field-label">RACE OPTIONS</div>
          <div class="pause-opts">
            <button class="optbtn${t.penalties?" active":""}" data-opt="penalties">
              <b>TRACK LIMIT PENALTIES</b><span>${t.penalties?"ON":"OFF"}</span>
            </button>
            <button class="optbtn${t.collisions?" active":""}" data-opt="collisions">
              <b>CAR COLLISIONS</b><span>${t.collisions?"ON":"OFF"}</span>
            </button>
          </div>
          <div class="field-label">RACE</div>
          <div class="menu pause-menu">
            <button class="btn primary" data-act="resume"><span>RESUME</span><small>BACK TO THE COCKPIT</small></button>
            <button class="btn" data-act="controls"><span>CONTROLS</span><small>KEYBINDS</small></button>
            <button class="btn" data-act="restart"><span>RESTART RACE</span><small>NEW GRID</small></button>
            <button class="btn" data-act="quit"><span>QUIT TO MENU</span><small>LEAVE THE SESSION</small></button>
          </div>
        </div>
      </div>
    `);const n=this.root.querySelector("[data-steer]"),i=this.root.querySelector("#val-steer");n==null||n.addEventListener("input",()=>{const c=Number(n.value)/100;i&&(i.textContent=`${Math.round(c*100)}%`),t.onSteer(c)}),this.bindOpt("opt",(c,h)=>{c==="penalties"?t.onPenalties(h):c==="collisions"&&t.onCollisions(h)}),(r=this.root.querySelector('[data-act="resume"]'))==null||r.addEventListener("click",t.onResume),(a=this.root.querySelector('[data-act="controls"]'))==null||a.addEventListener("click",t.onControls),(o=this.root.querySelector('[data-act="restart"]'))==null||o.addEventListener("click",t.onRestart),(l=this.root.querySelector('[data-act="quit"]'))==null||l.addEventListener("click",t.onQuit)}controls(t){const e={...t.keybinds};let n=null;const i=()=>{var a,o;this.mount(`
        <div class="ui-screen">
          <div class="panel-narrow controls-panel">
            <div class="screen-head">
              <h2>CONTROLS</h2>
              <span class="mode-tag">KEYBOARD</span>
            </div>
            <div class="ctrl-grid">
              ${n0.map(l=>`
                <div class="ctrl-row">
                  <span class="ctrl-name">${i0[l]}</span>
                  <button class="keybtn${n===l?" listening":""}" data-bind="${l}">
                    ${n===l?"PRESS A KEY":fi(e[l])}
                  </button>
                </div>`).join("")}
            </div>
            <div class="ctrl-note">CLICK A KEY TO REBIND · ARROW KEYS ALWAYS STEER · ESC CLOSES A REBIND</div>
            <div class="screen-actions">
              <button class="btn small" data-act="reset">RESET DEFAULTS</button>
              <button class="btn primary" data-act="back">DONE</button>
            </div>
          </div>
        </div>
      `),this.root.querySelectorAll("[data-bind]").forEach(l=>{l.addEventListener("click",()=>{n=l.dataset.bind,i()})}),(a=this.root.querySelector('[data-act="reset"]'))==null||a.addEventListener("click",()=>{Object.assign(e,So),n=null,t.onChange({...e}),i()}),(o=this.root.querySelector('[data-act="back"]'))==null||o.addEventListener("click",()=>{window.removeEventListener("keydown",r,!0),t.onBack()})},r=a=>{n&&(a.preventDefault(),a.stopPropagation(),a.code!=="Escape"&&(e[n]=a.code,t.onChange({...e})),n=null,i())};window.addEventListener("keydown",r,!0),i()}static fmtKm(t){return`${t/1e3}`.padStart(4,"0").slice(0,4)+" KM"}static meterTag(t){return`${Math.round(t)} M`}static bankDeg(t){return t.toFixed(t%1?1:0)}static zoneTag(t,e){return`<span>T${t} → T${e}</span>`}}class y0{constructor(t){L(this,"ctx");L(this,"base");L(this,"scale",1);L(this,"ox",0);L(this,"oy",0);this.canvas=t;const e=t.getContext("2d");if(!e)throw new Error("minimap 2d context unavailable");this.ctx=e,this.base=document.createElement("canvas"),this.base.width=t.width,this.base.height=t.height}setPath(t){const e=this.canvas.width,n=this.canvas.height,i=t.bounds(),r=14,a=Math.max(1,i.maxX-i.minX),o=Math.max(1,i.maxZ-i.minZ);this.scale=Math.min((e-r*2)/a,(n-r*2)/o),this.ox=e/2-(i.minX+i.maxX)/2*this.scale,this.oy=n/2-(i.minZ+i.maxZ)/2*this.scale,this.base.width=e,this.base.height=n;const l=this.base.getContext("2d");l.clearRect(0,0,e,n),l.lineJoin="round",l.lineCap="round";const c=(g,m)=>{l.beginPath();for(let v=0;v<=t.count;v+=2){const u=t.sample(v),p=u.pos.x*this.scale+this.ox,M=u.pos.z*this.scale+this.oy;v===0?l.moveTo(p,M):l.lineTo(p,M)}l.closePath(),l.strokeStyle=m,l.lineWidth=g,l.stroke()};c(8,"rgba(0,0,0,0.55)"),c(5.5,"#33415a"),c(2.4,"#88a2c2");const h=t.sample(0),d=h.pos.x*this.scale+this.ox,f=h.pos.z*this.scale+this.oy;l.strokeStyle="#ffffff",l.lineWidth=2.5,l.beginPath(),l.moveTo(d-h.right.x*7,f-h.right.z*7),l.lineTo(d+h.right.x*7,f+h.right.z*7),l.stroke(),l.fillStyle="rgba(255,255,255,0.5)",l.fillRect(d-2,f-2,4,4)}draw(t){const e=this.canvas.width,n=this.canvas.height;this.ctx.clearRect(0,0,e,n),this.ctx.drawImage(this.base,0,0);for(const i of t){const r=i.x*this.scale+this.ox,a=i.z*this.scale+this.oy;i.isPlayer?(this.ctx.save(),this.ctx.translate(r,a),this.ctx.rotate(Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))),this.ctx.fillStyle="#ffffff",this.ctx.beginPath(),this.ctx.moveTo(0,-6),this.ctx.lineTo(4.5,5),this.ctx.lineTo(-4.5,5),this.ctx.closePath(),this.ctx.fill(),this.ctx.fillStyle="#ff3d81",this.ctx.beginPath(),this.ctx.moveTo(0,-3.5),this.ctx.lineTo(2.8,3),this.ctx.lineTo(-2.8,3),this.ctx.closePath(),this.ctx.fill(),this.ctx.restore()):(this.ctx.fillStyle=i.color,this.ctx.beginPath(),this.ctx.arc(r,a,2.6,0,Math.PI*2),this.ctx.fill(),this.ctx.strokeStyle="rgba(0,0,0,0.6)",this.ctx.lineWidth=1,this.ctx.stroke())}}}function S0(s){return s.replace(/[&<>"']/g,t=>t==="&"?"&amp;":t==="<"?"&lt;":t===">"?"&gt;":t==='"'?"&quot;":"&#39;")}const E0=5;function b0(s){if(s<60)return s.toFixed(1);const t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(1).padStart(4,"0")}`}class T0{constructor(t){L(this,"root");L(this,"els",{});L(this,"minimap");L(this,"lights",[]);L(this,"lightsHost",null);L(this,"tyreChips",new Map);L(this,"lastTiming",null);L(this,"lastCount","");L(this,"toastTimer",0);L(this,"extraBase","");this.root=t,this.root.classList.add("hud-root"),this.root.innerHTML=`
      <div class="hud-top">
        <div class="panel hud-pos">
          <span class="lbl">POS</span>
          <span class="posbig" id="h-pos">P1</span>
          <span class="sub" id="h-total">/ 10</span>
        </div>
        <div class="panel hud-lap">
          <span class="lbl">LAP</span>
          <span class="lapbig" id="h-lap">1/3</span>
        </div>
        <div class="panel hud-times">
          <div class="trow"><span>LAP</span><b id="h-time">0:00.000</b></div>
          <div class="trow"><span>BEST</span><b id="h-best">--:--.---</b></div>
          <div class="trow sectors" id="h-sectors"><span>S1 --</span><span>S2 --</span><span>S3 --</span></div>
        </div>
        <div class="panel hud-track">
          <span class="lbl" id="h-mode">QUICK RACE</span>
          <span class="trackname" id="h-track">CIRCUIT</span>
          <span class="sub" id="h-extra"></span>
        </div>
      </div>
      <div class="hud-mid">
        <div class="warning hidden" id="h-warning">WRONG WAY</div>
        <div class="warning limits hidden" id="h-limits">TRACK LIMITS</div>
        <div class="flag-banner hidden" id="h-flag"></div>
        <div class="countdown hidden" id="h-countdown"></div>
        <div class="startlights" id="h-lights"></div>
        <div class="pitbanner hidden" id="h-pit"></div>
        <div class="pitbox hidden" id="h-pitbox">
          <div class="pitbox-head">
            <span class="lbl">GARAGE</span>
            <b id="h-pit-box">BOX 1</b>
            <span class="pitbox-dist" id="h-pit-dist">-- M</span>
          </div>
          <div class="pitbox-tyres" id="h-pit-tyres"></div>
          <div class="pitbox-hint" id="h-pit-hint">AUTO STOP · 1/2/3 TYRES</div>
        </div>
      </div>
      <div class="hud-bottom">
        <div class="panel speedo gearbox">
          <span class="lbl">GEAR</span>
          <span class="gearbig" id="h-gear">1</span>
        </div>
        <div class="panel speedo">
          <span class="speedbig" id="h-speed">0</span>
          <span class="unit">KM/H</span>
        </div>
        <div class="panel hud-ers">
          <span class="lbl">ERS</span>
          <div class="ersbar"><i id="h-ers"></i></div>
          <span class="sub" id="h-boost">BOOST</span>
        </div>
        <div class="panel hud-tyre">
          <span class="lbl">TYRE</span>
          <span class="tyrebig" id="h-tyre">M</span>
          <div class="tyrebar"><i id="h-tyrewear"></i></div>
          <span class="sub" id="h-tyrenext">NEXT M</span>
        </div>
        <div class="panel minimap-panel">
          <canvas id="h-minimap" width="190" height="126"></canvas>
        </div>
      </div>
      <div class="tower hidden" id="h-tower">
        <div class="tower-head"><span>TIMING</span><span class="tower-live">LIVE · 2 S</span></div>
        <div class="tower-rows" id="h-tower-rows"></div>
      </div>
      <div class="hud-air" id="h-air">
        <span class="air-lbl" id="h-air-label">CLEAN AIR</span>
        <div class="airbar">
          <i class="air-dirty" id="h-air-dirty"></i>
          <span class="air-zero"></span>
          <i class="air-tow" id="h-air-tow"></i>
        </div>
      </div>
      <div class="hud-help" id="h-help"></div>
      <div class="toast hidden" id="h-toast"></div>
    `;const e=["h-pos","h-total","h-lap","h-time","h-best","h-sectors","h-mode","h-track","h-extra","h-warning","h-limits","h-flag","h-countdown","h-gear","h-speed","h-ers","h-boost","h-tyre","h-tyrewear","h-tyrenext","h-pit","h-toast","h-help","h-pitbox","h-pit-box","h-pit-dist","h-pit-tyres","h-pit-hint","h-tower","h-tower-rows","h-air","h-air-label","h-air-tow","h-air-dirty"];for(const a of e){const o=this.root.querySelector(`#${a}`);o&&(this.els[a]=o)}const n=this.root.querySelector("#h-minimap");if(!n)throw new Error("minimap canvas missing");this.minimap=new y0(n);const i=this.root.querySelector("#h-pit-tyres");i&&gr.forEach((a,o)=>{const l=document.createElement("div");l.className="pchip",l.style.setProperty("--tyre",Oe[a].color),l.innerHTML=`<b>${o+1}</b><span>${Oe[a].short}</span><em>${Oe[a].label}</em>`,i.appendChild(l),this.tyreChips.set(a,l)});const r=this.root.querySelector("#h-lights");if(this.lightsHost=r,r)for(let a=0;a<E0;a++){const o=document.createElement("span");o.className="startlight",r.appendChild(o),this.lights.push(o)}this.root.classList.add("hidden")}setControls(t){const e=this.els["h-help"];e&&(e.textContent=`${fi(t.throttle)} / ${fi(t.brake)} DRIVE · ${fi(t.left)} / ${fi(t.right)} STEER · ${fi(t.handbrake)} HANDBRAKE · ${fi(t.ers)} ERS · 1-5 PIT TYRES · T TIMING · C CAMERA · M SOUND · R RESET · ESC PAUSE`)}setTrack(t,e,n,i){this.minimap.setPath(t),this.els["h-track"]&&(this.els["h-track"].textContent=e.toUpperCase()),this.els["h-mode"]&&(this.els["h-mode"].textContent=n),this.extraBase=i,this.els["h-extra"]&&(this.els["h-extra"].textContent=i)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}toast(t){const e=this.els["h-toast"];e&&(e.textContent=t,e.classList.remove("hidden"),this.toastTimer=2)}tickToast(t){var e;this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&((e=this.els["h-toast"])==null||e.classList.add("hidden")))}update(t){var u;const e=(p,M)=>{const x=this.els[p];x&&x.textContent!==M&&(x.textContent=M)};e("h-pos",`P${t.position}`),e("h-total",`/ ${t.total}`),e("h-lap",`${Math.min(t.totalLaps,Math.max(1,t.lap))}/${t.totalLaps}`),e("h-time",_i(t.lapTime)),e("h-best",_i(t.bestLap)),e("h-speed",String(Math.round(t.speed))),e("h-gear",t.speed<1?"N":String(t.gear));const n=this.els["h-ers"];n&&(n.style.width=`${Math.round(t.ers*100)}%`,n.classList.toggle("active",t.boostActive),n.classList.toggle("low",t.ers<.2));const i=this.els["h-tyre"];i&&(i.textContent!==t.tyre.short&&(i.textContent=t.tyre.short),i.style.color=t.tyre.color);const r=this.els["h-tyrewear"];r&&(r.style.width=`${Math.round((1-t.tyreWear)*100)}%`,r.style.background=t.tyre.color,r.classList.toggle("worn",t.tyreWear>.72)),e("h-tyrenext",`NEXT ${t.nextTyre.short}${t.stops?` · ${t.stops} STOP${t.stops>1?"S":""}`:""}`);const a=this.els["h-pit"];a&&(a.classList.toggle("hidden",!t.pitMessage),a.textContent!==t.pitMessage&&(a.textContent=t.pitMessage));const o=this.els["h-pitbox"];if(o&&(o.classList.toggle("hidden",!t.pit.inLane),t.pit.inLane)){e("h-pit-box",`BOX ${t.pit.box}`),e("h-pit-dist",t.pit.serving?"CREW":t.pit.atBox?"STOP":`${Math.round(t.pit.toBox)} M`);for(const[p,M]of this.tyreChips)M.classList.toggle("sel",p===t.nextTyre.id);e("h-pit-hint",t.pit.serving?"1-5 CHANGES TYRES":"AUTO STOP · 1-5 TYRES")}const l=this.els["h-sectors"];if(l){const p=l.querySelectorAll("span");for(let M=0;M<3;M++){const x=t.sectors[M];p[M].textContent=`S${M+1} ${x==null?"--":x.toFixed(1)}`}}const c=this.els["h-tower"];if(c&&(c.classList.toggle("hidden",!t.showTiming),t.timing!==this.lastTiming)){this.lastTiming=t.timing;const p=this.els["h-tower-rows"];p&&(p.innerHTML=t.timing.map(M=>{const x=Oe[M.tyre],b=M.position===1?"LEADER":M.lapped?`+${M.lapped}L`:M.gap!=null?`+${b0(M.gap)}`:"—",P=M.penalty>0?`<em class="tower-pen">+${M.penalty}</em>`:"";return`<div class="tower-row${M.isPlayer?" me":""}"><span class="tower-pos">P${M.position}</span><span class="tower-name">${S0(M.name)}${P}</span><span class="tower-gap">${b}</span><span class="tower-tyre" style="color:${x.color}">${x.short}</span></div>`}).join(""))}const h=this.els["h-warning"];h&&h.classList.toggle("hidden",!t.wrongWay);const d=this.els["h-limits"];d&&d.classList.toggle("hidden",!t.limitsWarning);const f=this.els["h-flag"];if(f){const p=t.flag==="red",M=t.flag==="yellow"||t.flag==="double-yellow",x=t.flag==="vsc",b=t.scPhase==="ending",P=p||M||x||b||t.blueFlag;f.classList.toggle("hidden",!P),f.classList.toggle("yellow",!p&&M),f.classList.toggle("red",p),f.classList.toggle("blue",!p&&!M&&t.blueFlag),f.classList.toggle("sc",!p&&(t.scActive||x||b)&&!t.blueFlag);const T=p?t.phase==="suspended"?"RED FLAG · RACE SUSPENDED":"RED FLAG":b?"SAFETY CAR IN · NO OVERTAKING UNTIL THE LINE":t.scActive?t.scPhase==="in-lap"?"SAFETY CAR · IN THIS LAP":"SAFETY CAR · NO OVERTAKING":x?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":t.blueFlag&&!M?"BLUE FLAG · LET LEADER THROUGH":t.flag==="double-yellow"?`DOUBLE YELLOW · SECTOR ${t.flagSector}`:t.flag==="yellow"?`YELLOW · SECTOR ${t.flagSector}`:"";f.textContent!==T&&(f.textContent=T)}const g=this.els["h-air"];if(g){const p=Math.max(0,Math.min(1,t.tow)),M=Math.max(0,Math.min(1,t.dirtyAir)),x=this.els["h-air-tow"],b=this.els["h-air-dirty"];x&&(x.style.width=`${Math.round(p*50)}%`),b&&(b.style.width=`${Math.round(M*50)}%`),g.classList.toggle("active",Math.max(p,M)>.06),g.classList.toggle("tow",p>M+.06),g.classList.toggle("dirty",M>p+.06);const P=this.els["h-air-label"];if(P){const T=M>p+.06?`DIRTY AIR ${Math.round(M*100)}%`:p>M+.06?`SLIPSTREAM ${Math.round(p*100)}%`:p>.06?"IN THE WAKE":"CLEAN AIR";P.textContent!==T&&(P.textContent=T)}}const m=this.els["h-countdown"];if(m){const p=t.phase==="countdown";if(m.classList.toggle("hidden",!p),p){const M=t.countdown>0?String(Math.ceil(t.countdown)):"GO";M!==this.lastCount&&(m.textContent=M,this.lastCount=M,m.classList.remove("pop"),m.offsetWidth,m.classList.add("pop"))}else this.lastCount=""}(u=this.lightsHost)==null||u.classList.toggle("hidden",t.phase!=="countdown"),this.lights.forEach((p,M)=>{p.classList.toggle("on",t.phase==="countdown"&&M<t.lightsOn)});const v=this.els["h-extra"];v&&(v.textContent=t.offTrack?"OFF TRACK":t.penalty>0?`PENALTY +${t.penalty}S`:t.message||this.extraBase),this.minimap.draw(t.cars)}}function Xe(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Qe(s){const t=s.getContext("2d");if(!t)throw new Error("2D canvas unavailable");return t.imageSmoothingEnabled=!1,t}function ss(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function qe(s,t=!0){const e=new Bo(s);return e.magFilter=be,e.minFilter=be,e.generateMipmaps=!1,e.colorSpace=hn,t&&(e.wrapS=Es,e.wrapT=Es),e.needsUpdate=!0,e}function w0(s){const t=Xe(64),e=Qe(t),n=ss(s?991:17);e.fillStyle=s?"#23262f":"#3d3d47",e.fillRect(0,0,64,64);for(let i=0;i<2200;i++){const r=Math.floor(n()*64),a=Math.floor(n()*64);n()<.5?e.fillStyle=s?"rgba(10,12,18,0.55)":"rgba(20,20,26,0.5)":e.fillStyle=s?"rgba(90,110,140,0.22)":"rgba(150,150,164,0.28)",e.fillRect(r,a,1,1)}for(let i=0;i<14;i++){const r=Math.floor(n()*64),a=Math.floor(n()*64),o=2+Math.floor(n()*4),l=2+Math.floor(n()*4);e.fillStyle=s?"rgba(70,86,112,0.20)":"rgba(120,120,132,0.18)",e.fillRect(r,a,o,l)}if(s)for(let i=0;i<10;i++){const r=Math.floor(n()*64);e.fillStyle="rgba(140,180,220,0.18)",e.fillRect(0,r,64,1)}return e.fillStyle=s?"rgba(6,8,12,0.6)":"rgba(22,22,28,0.5)",e.fillRect(0,31,64,1),e.fillRect(31,0,1,64),qe(t)}function ic(s){const t=Xe(32),e=Qe(t),n=ss(s?733:29);e.fillStyle=s?"#b08a50":"#35682f",e.fillRect(0,0,32,32);for(let i=0;i<620;i++){const r=Math.floor(n()*32),a=Math.floor(n()*32);if(s){const o=n();e.fillStyle=o<.4?"#c09a5c":o<.75?"#9c7843":"#cba869"}else{const o=n();e.fillStyle=o<.35?"#3f7b37":o<.7?"#2b5727":"#4b8d40"}e.fillRect(r,a,1,1)}for(let i=0;i<6;i++)e.fillStyle=s?"rgba(215,190,140,0.35)":"rgba(120,170,90,0.25)",e.fillRect(Math.floor(n()*30),Math.floor(n()*30),2,1);return qe(t)}const A0={redwhite:["#e02020","#f4f4f4","#3c1010"],bluewhite:["#1b52e0","#f4f4f4","#101d3c"],yellowblack:["#e8c11a","#1a1a1a","#3c3210"]};function R0(s){const t=Xe(32,32),e=Qe(t),[n,i,r]=A0[s];e.fillStyle=n,e.fillRect(0,0,32,16),e.fillStyle=i,e.fillRect(0,16,32,16),e.fillStyle=r,e.fillRect(0,15,32,1),e.fillRect(0,31,32,1);const a=ss(51);for(let o=0;o<120;o++)e.fillStyle=a()<.5?"rgba(0,0,0,0.14)":"rgba(255,255,255,0.14)",e.fillRect(Math.floor(a()*32),Math.floor(a()*32),1,1);return qe(t)}function C0(){const s=Xe(32,32),t=Qe(s);for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.fillStyle=(e+n)%2===0?"#f2f2f2":"#15151b",t.fillRect(e*4,n*4,4,4);return qe(s)}function P0(){const s=Xe(64,24),t=Qe(s),e=ss(404);t.fillStyle="#1a1f2a",t.fillRect(0,0,64,24),t.fillStyle="#2a3242";for(let i=0;i<64;i+=8)t.fillRect(i,0,1,24);const n=["#ff5f6d","#ffd166","#5ee0c0","#6ea8ff","#ffffff","#ff9f43","#c084fc"];for(let i=0;i<260;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.globalAlpha=.65+e()*.35,t.fillRect(Math.floor(e()*64),Math.floor(e()*22),1+Math.floor(e()*2),2);return t.globalAlpha=1,qe(s)}const sc=["PIXEL","TURBO","APEX","NITRO","OCTANE","GRID","VOLT","DRIFT"];function rc(s=1){const t=Xe(64,32),e=Qe(t),n=ss(s*977+13),i=["#ff3355","#1e6bff","#ffd23f","#22d3a5","#f97316","#f5f5fa"],r=i[Math.floor(n()*i.length)];e.fillStyle=r,e.fillRect(0,0,64,32),e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,28,64,4);const a=r==="#ffd23f"||r==="#f5f5fa"?"#101018":"#ffffff";return e.fillStyle=a,e.font="bold 14px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(sc[Math.floor(n()*sc.length)],32,15),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(3,3,6,2),qe(t)}function L0(){const s=Xe(64,28),t=Qe(s);return t.fillStyle="#0b1220",t.fillRect(0,0,64,28),t.fillStyle="#22d47a",t.fillRect(0,0,64,4),t.fillRect(0,24,64,4),t.font="bold 16px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("DRS",32,14),qe(s)}function I0(){const s=Xe(32,32),t=Qe(s);t.fillStyle="#e6ecf5",t.fillRect(0,0,32,32),t.fillStyle="#2159c9";for(let e=-32;e<64;e+=16)t.beginPath(),t.moveTo(e,32),t.lineTo(e+8,32),t.lineTo(e+24,0),t.lineTo(e+16,0),t.closePath(),t.fill();return t.fillStyle="#c33",t.fillRect(0,0,32,3),t.fillRect(0,29,32,3),qe(s)}function ac(){const s=Xe(32),t=Qe(s),e=ss(88);t.fillStyle="#9a9aa6",t.fillRect(0,0,32,32);for(let n=0;n<500;n++)t.fillStyle=e()<.5?"rgba(70,70,80,0.25)":"rgba(210,210,220,0.25)",t.fillRect(Math.floor(e()*32),Math.floor(e()*32),1,1);return t.fillStyle="rgba(60,60,70,0.5)",t.fillRect(0,15,32,1),t.fillRect(15,0,1,32),qe(s)}function D0(){const s=Xe(64,64),t=Qe(s);t.clearRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(0,0,64,64),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=4,t.strokeRect(5,5,54,54),t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(28,8,8,8);const e=qe(s,!1);return e.wrapS=e.wrapT=En,e}function oc(s){const t=Xe(64),e=Qe(t);e.fillStyle=s.primary,e.fillRect(0,0,64,64);const n=s.secondary,i=s.accent;if(s.pattern==="stripes")e.fillStyle=n,e.fillRect(0,0,14,64),e.fillRect(50,0,14,64),e.fillStyle=i,e.fillRect(16,0,4,64),e.fillRect(44,0,4,64),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(30,0,2,64);else if(s.pattern==="swoop")e.fillStyle=n,e.beginPath(),e.moveTo(0,36),e.quadraticCurveTo(26,6,64,22),e.lineTo(64,64),e.lineTo(0,64),e.closePath(),e.fill(),e.strokeStyle=i,e.lineWidth=3,e.beginPath(),e.moveTo(0,32),e.quadraticCurveTo(26,3,64,18),e.stroke(),e.fillStyle=i,e.fillRect(0,46,64,3);else if(s.pattern==="twotone")e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.lineTo(64,0),e.lineTo(64,30),e.lineTo(0,52),e.closePath(),e.fill(),e.fillStyle=i,e.beginPath(),e.moveTo(0,52),e.lineTo(64,30),e.lineTo(64,36),e.lineTo(0,58),e.closePath(),e.fill();else{e.fillStyle=n;for(let a=8;a<64;a+=16)for(let o=4;o<64;o+=16)e.fillRect(o,a,10,8);e.fillStyle=i,e.fillRect(4,0,56,4),e.fillRect(30,4,4,58)}e.fillStyle="rgba(0,0,0,0.35)";for(let a=12;a<60;a+=10)e.fillRect(4,a,2,4);return e.fillStyle="rgba(255,255,255,0.18)",e.fillRect(0,3,64,1),e.fillRect(0,60,64,1),qe(t)}function lc(s,t="#ffffff"){const e=Xe(32),n=Qe(e);return n.clearRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(2,6,28,20),n.fillStyle=t,n.font="bold 19px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(s.slice(0,2),16,17),qe(e,!1)}function N0(s,t){const e=Xe(32,64),n=Qe(e);n.clearRect(0,0,32,64),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,32,64),n.strokeStyle="rgba(245,245,250,0.95)",n.lineWidth=3,n.strokeRect(3,3,26,58),n.fillStyle=s,n.fillRect(6,6,20,12),n.fillStyle="#0a0d14",n.font="bold 11px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(t,16,12.5),n.fillStyle="rgba(10,12,18,0.22)",n.fillRect(9,40,4,18),n.fillRect(19,40,4,18);const i=qe(e,!1);return i.wrapS=i.wrapT=En,i}function U0(){const s=Xe(128,40),t=Qe(s);t.fillStyle="#0b1220",t.fillRect(0,0,128,40),t.fillStyle="#e63b2e",t.fillRect(0,0,128,4),t.fillRect(0,36,128,4),t.fillStyle="#ffd447",t.font="bold 15px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("YOUR BOX",64,15),t.beginPath(),t.moveTo(56,25),t.lineTo(72,25),t.lineTo(64,33),t.closePath(),t.fill();const e=qe(s,!1);return e.wrapS=e.wrapT=En,e}function O0(){const s=Xe(4,16),t=Qe(s);return t.clearRect(0,0,4,16),t.fillStyle="rgba(200,225,255,0.85)",t.fillRect(1,0,2,16),qe(s,!1)}const Ma=.35,cc=.41;function vr(s){const t=new Se,e=new Se;t.add(e);let n=oc(s);const i=new Ft({map:n,flatShading:!0,shininess:60,specular:5592422}),r=new Ft({color:s.secondary,flatShading:!0}),a=new Ft({color:s.accent,flatShading:!0,emissive:new $t(s.accent).multiplyScalar(.18)}),o=new Ft({color:1315866,flatShading:!0}),l=new Ft({color:2302764,flatShading:!0,shininess:40}),c=new Ft({color:1315864,flatShading:!0,shininess:8}),h=new Ft({color:s.accent,flatShading:!0,emissive:new $t(s.accent).multiplyScalar(.25)}),d=new Ft({color:15790325,flatShading:!0}),f=new Ft({color:1778736,flatShading:!0,shininess:100}),g=[i,r,a,o,l,c,h,d,f],m=[],v=(D,H,Y,B)=>{m.push(D);const j=new dt(D,H);return j.position.set(...Y),B&&j.rotation.set(...B),e.add(j),j};v(new Bt(1.55,.1,4.4),l,[0,.3,-.1]),v(new Bt(.95,.42,2.4),i,[0,.57,.2]),v(new Bt(.5,.28,1.55),i,[0,.55,1.85]),v(new vi(.24,.62,4),r,[0,.52,2.72],[Math.PI/2,Math.PI/4,0]),v(new Bt(2,.06,.52),l,[0,.24,2.3]),v(new Bt(1.78,.05,.28),a,[0,.33,2.52]),v(new Bt(.06,.32,.66),a,[.97,.28,2.4]),v(new Bt(.06,.32,.66),a,[-.97,.28,2.4]),v(new Bt(.46,.4,1.6),i,[.63,.55,-.1]),v(new Bt(.46,.4,1.6),i,[-.63,.55,-.1]),v(new Bt(.4,.28,.16),o,[.63,.6,.72]),v(new Bt(.4,.28,.16),o,[-.63,.6,.72]),v(new Bt(.56,.5,1.6),i,[0,.74,-.95]),v(new Bt(.4,.3,.44),o,[0,1.02,-.36]),v(new Bt(.06,.34,1.05),a,[0,1.06,-1.35]);const u=new Rr(.38,.05,4,10,Math.PI*1.4);v(u,l,[0,1.02,.12],[-Math.PI/2,0,.5]),v(new Bt(.07,.34,.07),l,[0,.86,.58]),v(new Bt(.6,.18,.55),o,[0,.82,.28]),v(new xi(.235,8,5),d,[0,.94,.3]),v(new Bt(.28,.08,.14),f,[0,.96,.49]),v(new Bt(1.42,.06,.44),r,[0,1.18,-2]),v(new Bt(1.3,.05,.26),a,[0,1.3,-1.98]),v(new Bt(.05,.52,.56),i,[.72,1.05,-2]),v(new Bt(.05,.52,.56),i,[-.72,1.05,-2]),v(new Bt(1.05,.05,.24),l,[0,.66,-2.06]),v(new Bt(1.15,.18,.4),o,[0,.32,-2.24]),v(new Bt(.12,.06,.06),a,[.34,.94,.62]),v(new Bt(.12,.06,.06),a,[-.34,.94,.62]);let p=lc(s.number);const M=new Ue({map:p,transparent:!0,depthWrite:!1});g.push(M);const x=new Le(.34,.34);m.push(x);for(const D of[1,-1]){const H=new dt(x,M);H.position.set(D*.285,.82,-.9),H.rotation.y=D*Math.PI*.5,e.add(H)}const b=[],P=[],T=(D,H,Y,B,j)=>{const X=new Se;X.position.set(D,Y,H),t.add(X);const ut=new Se;X.add(ut);const et=new Tn(Y,Y,B,10);m.push(et);const lt=new dt(et,c);lt.rotation.z=Math.PI/2,ut.add(lt);const mt=new Tn(Y*.56,Y*.56,B+.02,8);m.push(mt);const Kt=new dt(mt,h);Kt.rotation.z=Math.PI/2,ut.add(Kt),j&&b.push(X),P.push(ut)};T(.88,1.55,Ma,.32,!0),T(-.88,1.55,Ma,.32,!0),T(.9,-1.6,cc,.44,!1),T(-.9,-1.6,cc,.44,!1);for(const D of[1,-1])v(new Bt(.4,.04,.04),l,[D*.66,.42,1.55],[0,0,D*.2]),v(new Bt(.4,.04,.04),l,[D*.66,.42,-1.6],[0,0,D*.2]);const w=(()=>{const D=document.createElement("canvas");D.width=D.height=32;const H=D.getContext("2d"),Y=H.createRadialGradient(16,16,2,16,16,16);Y.addColorStop(0,"rgba(0,0,0,0.55)"),Y.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=Y,H.fillRect(0,0,32,32);const B=new Bo(D);return B.magFilter=be,B.minFilter=be,B.generateMipmaps=!1,B})(),C=new Ue({map:w,transparent:!0,depthWrite:!1}),q=new Le(3.2,6.2);m.push(q);const _=new dt(q,C);return _.rotation.x=-Math.PI/2,_.position.y=.03,t.add(_),{group:t,frontSteer:b,wheelSpins:P,setLivery:D=>{n.dispose(),n=oc(D),i.map=n,i.needsUpdate=!0,r.color.set(D.secondary),a.color.set(D.accent),a.emissive.set(D.accent).multiplyScalar(.18),h.color.set(D.accent),h.emissive.set(D.accent).multiplyScalar(.25),p.dispose(),p=lc(D.number),M.map=p,M.needsUpdate=!0},setGhost:D=>{for(const H of g)H.transparent=D,H.opacity=D?.35:1,H.depthWrite=!D,H.needsUpdate=!0;_.visible=!D},wheelRadius:Ma,dispose(){var D,H;for(const Y of m)Y.dispose();for(const Y of g)Y.dispose();(D=i.map)==null||D.dispose(),(H=M.map)==null||H.dispose(),M.dispose(),C.dispose(),w.dispose()}}}class F0{constructor(t){L(this,"scene",new ko);L(this,"camera");L(this,"car");L(this,"turntable",new Se);L(this,"time",0);this.scene.background=new $t(461588),this.camera=new en(48,16/9,.1,120),this.camera.position.set(4.6,2.9,7.6),this.camera.lookAt(0,.85,0);const e=new ah(8300799,658968,1.1);this.scene.add(e),this.scene.add(new lh(3359846,.9));const n=new mr(16770760,2.2);n.position.set(6,9,5),this.scene.add(n);const i=new mr(3532799,1.6);i.position.set(-7,4,-6),this.scene.add(i);const r=new mr(16727425,1.2);r.position.set(3,2,-8),this.scene.add(r);const a=Xe(64),o=a.getContext("2d");o.fillStyle="#0b1220",o.fillRect(0,0,64,64),o.strokeStyle="rgba(53,231,255,0.35)",o.lineWidth=1,o.strokeRect(.5,.5,63,63),o.strokeStyle="rgba(53,231,255,0.1)";for(let p=16;p<64;p+=16)o.beginPath(),o.moveTo(p,0),o.lineTo(p,64),o.stroke(),o.beginPath(),o.moveTo(0,p),o.lineTo(64,p),o.stroke();const l=qe(a);l.repeat.set(24,24);const c=new dt(new Le(60,60),new Ft({map:l,color:8366280}));c.rotation.x=-Math.PI/2,c.position.y=-.02,this.scene.add(c);const h=new dt(new Tn(4.6,5,.36,24),new Ft({color:1252396,flatShading:!0,shininess:60}));h.position.y=.05,this.scene.add(h);const d=new dt(new Rr(4.7,.07,4,28),new Ue({color:3532799}));d.rotation.x=-Math.PI/2,d.position.y=.25,this.scene.add(d),[3532799,16727425,10354524].forEach((p,M)=>{const x=new dt(new Bt(.16,9,.16),new Ue({color:p}));x.position.set(-9+M*9,4.2,-10),this.scene.add(x)}),this.car=vr(t),this.car.group.scale.setScalar(1.75),this.car.group.position.y=.15,this.turntable.add(this.car.group),this.scene.add(this.turntable),this.turntable.rotation.y=-.6;const g=document.createElement("canvas");g.width=256,g.height=64;const m=g.getContext("2d");m.fillStyle="#070b14",m.fillRect(0,0,256,64),m.fillStyle="#35e7ff",m.font="bold 30px monospace",m.textAlign="center",m.textBaseline="middle",m.fillText("APEX PIXELS F1",128,34);const v=new Bo(g);v.magFilter=be,v.minFilter=be,v.generateMipmaps=!1;const u=new dt(new Le(11,2.75),new Ue({map:v}));u.position.set(0,3.3,-11),this.scene.add(u)}setLivery(t){this.car.setLivery(t)}update(t){this.time+=t,this.turntable.rotation.y+=t*.4,this.turntable.position.y=Math.sin(this.time*.8)*.015}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const Fe={tracks:"apexf1.tracks.v1",livery:"apexf1.livery.v1",bests:"apexf1.bests.v1",ghosts:"apexf1.ghosts.v1",settings:"apexf1.settings.v1",difficulty:"apexf1.difficulty.v1",keys:"apexf1.keys.v1",graphics:"apexf1.graphics.v1",rules:"apexf1.rules.v1"};function zn(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function Gn(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}function k0(){const s=zn(Fe.tracks,[]);return Array.isArray(s)?s.filter(t=>t&&Array.isArray(t.points)):[]}function ya(s){Gn(Fe.tracks,s)}function B0(){const s=zn(Fe.livery,wa);return{...wa,...s}}function z0(s){Gn(Fe.livery,s)}function G0(){return{...yh,...zn(Fe.settings,{})}}function hc(s){Gn(Fe.settings,s)}function H0(){return zn(Fe.difficulty,"pro")}function V0(s){Gn(Fe.difficulty,s)}function W0(){return{...So,...zn(Fe.keys,{})}}function X0(s){Gn(Fe.keys,s)}function q0(){return{...xh,...zn(Fe.graphics,{})}}function rr(s){Gn(Fe.graphics,s)}function Y0(){return{...Mh,...zn(Fe.rules,{})}}function dc(s){Gn(Fe.rules,s)}function fh(){return zn(Fe.bests,{})}function uc(s){const e=fh()[s];return typeof e=="number"?e:null}function $0(s,t){const e=fh(),n=e[s];return n&&n<=t?!1:(e[s]=t,Gn(Fe.bests,e),!0)}function ph(){return zn(Fe.ghosts,{})}function K0(s,t){const e=ph();e[s]=t,Gn(Fe.ghosts,e)}function Z0(s){const e=ph()[s];return Array.isArray(e)&&e.length?e:null}const j0={daylight:{id:"daylight",name:"Daylight GP",sky:7976680,fog:10472426,fogDensity:.0016,hemiSky:12575999,hemiGround:4872762,hemiIntensity:1.05,sunColor:16774102,sunIntensity:2.1,sunPos:[180,260,120],ambient:8425640,ambientIntensity:.5,ground:"grass",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:0,sunDisc:16774084},sunset:{id:"sunset",name:"Sunset Desert",sky:15764043,fog:14252626,fogDensity:.0021,hemiSky:16757370,hemiGround:6964006,hemiIntensity:.9,sunColor:16761466,sunIntensity:2.3,sunPos:[-260,110,-160],ambient:11037258,ambientIntensity:.55,ground:"sand",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:.05,sunDisc:16767392},night:{id:"night",name:"Night Street",sky:593182,fog:857128,fogDensity:.0032,hemiSky:3361402,hemiGround:658968,hemiIntensity:.7,sunColor:10467583,sunIntensity:.7,sunPos:[-120,220,90],ambient:2767462,ambientIntensity:.6,ground:"grass",wet:!1,grip:1,lights:!0,rain:!1,kerbGlow:.55,sunDisc:14674175},wet:{id:"wet",name:"Wet Rain",sky:5925500,fog:6583434,fogDensity:.0042,hemiSky:11058383,hemiGround:3358794,hemiIntensity:1,sunColor:14082798,sunIntensity:.85,sunPos:[60,180,40],ambient:8031908,ambientIntensity:.7,ground:"grass",wet:!0,grip:.78,lights:!1,rain:!0,kerbGlow:.08,sunDisc:13622246}};function J0(){const t=new Float32Array(4200),e=new Float32Array(1400);for(let o=0;o<1400;o++)t[o*3]=(Math.random()-.5)*90,t[o*3+1]=Math.random()*45,t[o*3+2]=(Math.random()-.5)*90,e[o]=26+Math.random()*22;const n=new nn;n.setAttribute("position",new dn(t,3));const i=new rh({map:O0(),color:13624575,size:.55,sizeAttenuation:!0,transparent:!0,opacity:.6,depthWrite:!1,alphaTest:.02}),r=new Wg(n,i);r.frustumCulled=!1;const a=new I;return{object:r,update(o,l){a.copy(l.position);for(let c=0;c<1400;c++)t[c*3+1]-=e[c]*o,t[c*3]+=o*5,t[c*3+1]<-2&&(t[c*3+1]=42+Math.random()*12,t[c*3]=(Math.random()-.5)*90,t[c*3+2]=(Math.random()-.5)*90);n.attributes.position.needsUpdate=!0,r.position.set(a.x,a.y-12,a.z)},dispose(){var o;n.dispose(),(o=i.map)==null||o.dispose(),i.dispose()}}}function Q0(s){const t=new xi(1200,16,10),e=[],n=new $t(s.sky),i=new $t(s.fog),r=t.attributes.position,a=new $t;for(let c=0;c<r.count;c++){const h=r.getY(c)/1200,d=Re.clamp(h*.5+.55,0,1);a.copy(i).lerp(n,d),e.push(a.r,a.g,a.b)}t.setAttribute("color",new we(e,3));const o=new Ue({vertexColors:!0,side:Je,fog:!1,depthWrite:!1}),l=new dt(t,o);return l.frustumCulled=!1,l.renderOrder=-10,l}function Mo(s,t=10){const e=[];for(let n=0;n<t;n++){const i=Math.floor(n/2),r=n%2,a=11+i*11,o=r===0?-3.2:3.2,l=((s.length-a)%s.length+s.length)%s.length,c=s.wrap(Math.round(l/s.spacing)),h=s.sample(c);e.push({pos:new I(h.pos.x+h.right.x*o,h.pos.y,h.pos.z+h.right.z*o),yaw:Math.atan2(h.tangent.x,h.tangent.z),index:c})}return e}const ki=60/3.6,tv=2.1,Pr=34,Vo=14,fc=Pr-2,ev=Pr+4,Sa=1.15,pc=.55,nv=5,mc=10,iv=4;function yn(s,t,e){return(t-s.entry+e)%e<s.span}function sv(s,t,e){const n=(t-s.entry+e)%e;return n>=Pr&&n<=s.span-Vo}function yo(s,t,e){return(s.boxIndex+nv*t)%e}function ar(s,t,e){const n=(s-e+t)%t;return n>t/2?n-t:n}const me=-.9;function Mn(s,t){const e=[],n=[],i=[];let r=0;for(let l=0;l<s.length;l++){const c=s[l];l>0&&(r+=c.pos.distanceTo(s[l-1].pos));const h=t.sampleIndexAt?t.sampleIndexAt(l):l,d=typeof t.aOff=="function"?t.aOff(h):t.aOff,f=typeof t.bOff=="function"?t.bOff(h):t.bOff,g=c.pos.x+c.right.x*d,m=c.pos.z+c.right.z*d,v=c.pos.x+c.right.x*f,u=c.pos.z+c.right.z*f,p=t.lift?t.lift(h,d):0,M=t.lift?t.lift(h,f):0;e.push(g,t.aY(c.pos,l)+p,m),e.push(v,t.bY(c.pos,l)+M,u),t.along==="v"?(n.push(t.acrossMin,r*t.alongScale),n.push(t.acrossMax,r*t.alongScale)):(n.push(r*t.alongScale,t.acrossMin),n.push(r*t.alongScale,t.acrossMax))}const a=t.closed?s.length:s.length-1;for(let l=0;l<a;l++){const c=(l+1)%s.length,h=l*2,d=l*2+1,f=c*2,g=c*2+1;i.push(h,d,f,d,g,f)}const o=new nn;return o.setAttribute("position",new we(e,3)),o.setAttribute("uv",new we(n,2)),o.setIndex(i),o.computeVertexNormals(),o}function Ea(s,t,e){const n=[];for(let i=t;i<e;i++)n.push(s.sample(i));return n}function gc(s){const t=s.count,e=s.samples.map(r=>Math.abs(r.curvature)>.0072),n=[];let i=-1;for(let r=0;r<t;r++)e[r]&&i<0&&(i=r),!e[r]&&i>=0&&(n.push([i,r-1]),i=-1);if(i>=0&&n.push([i,t-1]),e[0]&&e[t-1]&&n.length>1){const r=n.shift(),a=n[n.length-1];a[1]=r[1]+t}return n.map(([r,a])=>[r-5,a+5]).filter(([r,a])=>a-r>6)}function rv(s,t,e){const n=new Se,i=e.step,r=e.roof,a=e.crowd;for(let h=0;h<t;h++){const d=new dt(new Bt(s,.95,1.7),i);d.position.set(0,.48+h*.95,-h*1.7),n.add(d);const f=new dt(new Le(s*.96,.85),a);f.position.set(0,.5+h*.95,-h*1.7+.86),n.add(f)}const o=t*.95,l=new dt(new Bt(s+1,.18,t*1.7+1.5),r);l.position.set(0,o+2.4,-(t*1.7)/2+.4),n.add(l);const c=new Bt(.22,2.5,.22);for(const h of[-s/2+.6,s/2-.6]){const d=new dt(c,r);d.position.set(h,o+1.2,.4),n.add(d)}return n}function av(s,t){const e=new Se,n=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316"],i=new Ft({color:14212582,flatShading:!0}),r=new Ft({color:2831170,flatShading:!0}),a=new Ft({color:1711914,flatShading:!0}),o=new dt(new Bt(s,4,t),i);o.position.y=2,e.add(o);const l=new dt(new Le(s*.36,3.2),a);l.position.set(0,1.7,t/2+.02),e.add(l);const c=new dt(new Bt(s,.5,.2),new Ft({color:n[Math.floor(Math.random()*n.length)],flatShading:!0}));c.position.set(0,4.1,t/2),e.add(c);const h=new dt(new Bt(s+.8,.3,t+.8),r);return h.position.y=4.3,e.add(h),e}function Bi(s,t,e,n,i,r){const a=s.count,o=Math.max(1,Math.floor(a/180)),l=n*n;for(let c=0;c<a;c+=o){if(Math.min(Math.abs(c-i),a-Math.abs(c-i))<r)continue;const d=s.samples[c].pos,f=d.x-t,g=d.z-e;if(f*f+g*g<l)return!1}return!0}function xs(s,t,e){let n=1/0;for(let i=0;i<s.count;i+=4){const r=s.samples[i].pos,a=r.x-t,o=r.z-e,l=a*a+o*o;l<n&&(n=l)}return Math.sqrt(n)}function ov(s){const t=new Se,e=new dt(new Bt(2.4,2.1,2.4),new Ft({color:14278376,flatShading:!0}));e.position.y=1.05,t.add(e);const n=new dt(new Bt(3.1,.3,3.1),new Ft({color:2831170,flatShading:!0}));n.position.y=2.24,t.add(n);const i=new dt(new Tn(.07,.09,5.2,4),new Ft({color:12174032,flatShading:!0}));i.position.set(1.6,2.6,.5),t.add(i);const r=new dt(new Le(2.1,1.1),new Ue({color:s,side:Pe}));return r.position.set(2.7,4.6,.5),r.rotation.y=Math.PI/2,t.add(r),t}function lv(s,t,e){const n=new Se,i=new vo(s.points,t.width/2,s.elevation,2,s.banking),r=i.halfWidth,a=i.count,o=hh(i),l=(F,K,k=1)=>Math.max(r+2,Math.min(K,o[i.wrap(F)]-r-k)),c=i.bounds(),h=Math.max(300,Math.abs(c.minX),Math.abs(c.maxX),Math.abs(c.minZ),Math.abs(c.maxZ)),d=Math.max(1250,h*2.6),f=(F,K)=>i.bankHeight(F,K),g=[],m=F=>(g.push(F),F),v=m(ic(e.ground==="sand"));v.repeat.set(180,180);const u=m(new Ft({map:v,color:e.id==="night"?5922928:16777215,flatShading:!1,shininess:e.wet?20:2})),p=new dt(new Le(Math.max(2400,d*1.8),Math.max(2400,d*1.8)),u);p.rotation.x=-Math.PI/2,p.position.y=me-.03,n.add(p);const M=m(w0(e.wet)),x=m(new Ft({map:M,flatShading:!0,side:Pe,shininess:e.wet?110:14,specular:e.wet?10470632:2763312})),b=new dt(Mn(i.samples,{aOff:-r,bOff:r,aY:F=>F.y,bY:F=>F.y,along:"v",alongScale:1/6,acrossMin:0,acrossMax:t.width/6,closed:!0,lift:f}),x);n.add(b);const P=m(new Ft({color:15921906,flatShading:!0})),T=[];for(const F of[-1,1]){const K=Mn(i.samples,{aOff:F*(r-.55),bOff:F*(r-.2),aY:k=>k.y+.02,bY:k=>k.y+.02,along:"v",alongScale:.25,acrossMin:0,acrossMax:1,closed:!0,lift:f});T.push(K),n.add(new dt(K,P))}g.push(...T);const w=m(ic(e.ground==="sand")),C=m(new Ft({map:w,color:e.ground==="sand"?16777215:14279887,flatShading:!0,side:Pe}));for(const F of[-1,1]){const K=Mn(i.samples,{aOff:F*r,bOff:F*(r+13),aY:k=>k.y-.02,bY:k=>k.y>me+1.2?k.y-.45:me,along:"v",alongScale:.125,acrossMin:0,acrossMax:2,closed:!0,lift:f});g.push(K),n.add(new dt(K,C))}const q=m(R0(t.kerb)),_=m(new Ft({map:q,flatShading:!0,side:Pe,emissive:new $t(0).setScalar(e.kerbGlow),shininess:e.wet?90:30})),E=m(ac()),z=m(new Ft({map:E,color:13154197,flatShading:!0,side:Pe}));for(const[F,K]of gc(i)){const k=[];for(let nt=F;nt<=K;nt++)k.push(i.sample(nt));if(!(k.length<3))for(const nt of[-1,1]){const bt=new dt(Mn(k,{aOff:nt*(r-.05),bOff:ht=>nt*l(ht,r+1.65,.6),aY:ht=>ht.y+.05,bY:ht=>ht.y+.03,along:"v",alongScale:.5,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:ht=>i.wrap(F+ht),lift:f}),_);n.add(bt);const Lt=new dt(Mn(k,{aOff:nt*(r+1.65),bOff:ht=>nt*l(ht,r+8.5,.8),aY:ht=>ht.y-.03,bY:ht=>ht.y>me+1.2?ht.y-.32:me+.02,along:"v",alongScale:1/7,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:ht=>i.wrap(F+ht),lift:f}),z);n.add(Lt)}}const D=a-78,H=24,Y=a-D+H;let B=1/0;for(let F=D;F<=D+Y;F++)B=Math.min(B,o[i.wrap(F)]);const j=Math.max(r+11,Math.min(r+22,B-3)),X=r+2.2,ut=j-X,et=X+Math.min(3.6,ut*.24),lt=Math.max(et+3.6,j-3),mt={entry:D,span:Y,boxIndex:(D+ev)%a,inner:X,outer:j,fastLane:et,serviceLane:lt},Kt=Ea(i,D,D+mt.span+1),Z=m(I0()),st=m(new Ft({map:Z,flatShading:!0,side:Pe})),wt=F=>l(F,yn(mt,F,a)?mt.outer+2.4:r+9.2,.8),St=(F,K)=>({aOff:k=>F*wt(k),bOff:k=>F*wt(k),aY:k=>Math.max(me+.05,k.y-1.45),bY:k=>k.y+1.15,along:"u",alongScale:1/9,acrossMin:0,acrossMax:1,closed:!0,sampleIndexAt:K,lift:f});n.add(new dt(Mn(i.samples,St(-1)),st)),n.add(new dt(Mn(Ea(i,H,D+1),St(1,F=>i.wrap(H+F))),st));const at=new Bt(8,2.2,.25);for(let F=0;F<20;F++){const K=Math.floor(F/20*a)+20,k=i.sample(K),nt=F%2===0?1:-1,bt=m(new Ft({map:rc(F+3),flatShading:!0})),Lt=new dt(at,bt);Lt.position.set(k.pos.x+k.right.x*nt*(r+10.6),k.pos.y+1.6,k.pos.z+k.right.z*nt*(r+10.6)),Lt.rotation.y=Math.atan2(-k.right.x*nt,-k.right.z*nt),n.add(Lt)}const ct=m(new Ue({color:2872442})),Et=m(new Ft({map:m(L0()),flatShading:!0}));for(const F of i.drsZones){const K=(F.end-F.start+a)%a;if(K<6)continue;const k=[];for(let ht=0;ht<=K;ht++)k.push(i.sample(F.start+ht));for(const ht of[-1,1])n.add(new dt(Mn(k,{aOff:ht*(r-.72),bOff:ht*(r-.28),aY:It=>It.y+.035,bY:It=>It.y+.035,along:"u",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:It=>i.wrap(F.start+It),lift:f}),ct));const nt=i.sample(F.start+Math.min(K,Math.round(8/i.spacing))),bt=i.sample(F.start).curvature>0?-1:1,Lt=new dt(new Bt(4.2,1.5,.22),Et);Lt.position.set(nt.pos.x+nt.right.x*bt*(r+11.5),nt.pos.y+2.4,nt.pos.z+nt.right.z*bt*(r+11.5)),Lt.rotation.y=Math.atan2(-nt.right.x*bt,-nt.right.z*bt),n.add(Lt)}const At=i.sample(0),Pt=new Se;Pt.position.set(At.pos.x,At.pos.y+.035,At.pos.z),Pt.rotation.y=Math.atan2(At.tangent.x,At.tangent.z);const R=m(C0());R.repeat.set(t.width/4,1);const pe=new dt(new Le(t.width,3.2),m(new Ft({map:R,flatShading:!0})));pe.rotation.x=-Math.PI/2,Pt.add(pe),n.add(Pt);const Xt=m(D0()),Ht=m(new Ue({map:Xt,transparent:!0,depthWrite:!1}));for(const F of Mo(i,10)){const K=new Se;K.position.set(F.pos.x,F.pos.y+.04,F.pos.z),K.rotation.y=F.yaw;const k=new dt(new Le(3.2,6),Ht);k.rotation.x=-Math.PI/2,K.add(k),n.add(K)}const Nt=new Se;Nt.position.set(At.pos.x,At.pos.y,At.pos.z),Nt.rotation.y=Math.atan2(At.tangent.x,At.tangent.z);const ae=m(new Ft({color:2896964,flatShading:!0})),Gt=t.width+6;for(const F of[-Gt/2,Gt/2]){const K=new dt(new Bt(.55,7.6,.55),ae);K.position.set(F,3.8,0),Nt.add(K)}const A=new dt(new Bt(Gt+.6,.75,.75),ae);A.position.set(0,7.6,0),Nt.add(A);const y=new xi(.3,6,4),G=[];for(let F=0;F<5;F++){const K=m(new Ue({color:3804434})),k=new dt(y,K);k.position.set((F-2)*.95,6.95,.45),Nt.add(k),G.push({mat:K})}n.add(Nt);const J=m(ac()),it=m(new Ft({map:J,flatShading:!0,side:Pe})),Q=new dt(Mn(Kt,{aOff:mt.inner+.2,bOff:mt.outer+.4,aY:F=>F.y+.015,bY:F=>F.y+.015,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1.3,closed:!1}),it);J.repeat.set(2,1),n.add(Q);const Dt=m(new Ue({color:16054010}));for(const F of[mt.inner+.55,mt.fastLane+(mt.serviceLane-mt.fastLane)*.5,mt.outer-1.15])n.add(new dt(Mn(Kt,{aOff:F,bOff:F+.3,aY:K=>K.y+.03,bY:K=>K.y+.03,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1}),Dt));for(let F=4;F<Kt.length-4;F+=6){const K=Kt[F],k=new dt(new Le(.28,3.2),Dt);k.position.set(K.pos.x+K.right.x*(mt.inner+mt.outer)*.5,K.pos.y+.03,K.pos.z+K.right.z*(mt.inner+mt.outer)*.5),k.rotation.x=-Math.PI/2,k.rotation.z=-Math.atan2(K.tangent.x,K.tangent.z),n.add(k)}const vt=m(new Ft({color:14169131,flatShading:!0})),Rt=(F,K,k)=>{const nt=new Se,bt=Math.max(1,F.length-1),Lt=new xn(m(new Bt(pc,Sa,1)),k,bt),ht=new xn(m(new Bt(pc+.16,.14,1)),vt,bt),It=new Te;for(let Zt=0;Zt<bt;Zt++){const ee=F[Zt],ve=F[Zt+1],le=ee.pos.x+ee.right.x*K,Be=ee.pos.z+ee.right.z*K,Rn=ve.pos.x+ve.right.x*K,on=ve.pos.z+ve.right.z*K,qn=(ee.pos.y+ve.pos.y)*.5;It.position.set((le+Rn)/2,qn+Sa/2,(Be+on)/2),It.rotation.set(0,Math.atan2(Rn-le,on-Be),0),It.scale.set(1,1,Math.hypot(Rn-le,on-Be)+.08),It.updateMatrix(),Lt.setMatrixAt(Zt,It.matrix),It.position.y=qn+Sa+.07,It.updateMatrix(),ht.setMatrixAt(Zt,It.matrix)}return nt.add(Lt,ht),nt},ie=m(new Ft({color:15002098,flatShading:!0}));n.add(Rt(Ea(i,D+Pr,D+mt.span-Vo+1),mt.inner,ie));const rt=mt.outer+8.5;for(let F=0;F<mc;F++){const K=yo(mt,F,a),k=i.sample(K),nt=av(11.5,8);nt.position.set(k.pos.x+k.right.x*rt,me,k.pos.z+k.right.z*rt),nt.rotation.y=Math.atan2(-k.right.x,-k.right.z),n.add(nt)}const Mt=new Se;{const F=i.sample(mt.boxIndex),K=new dt(new Le(9,2.8),m(new Ue({map:m(U0()),transparent:!0,side:Pe,depthWrite:!1})));K.position.y=7.6,Mt.add(K);for(const k of[-4.2,4.2]){const nt=new dt(new Bt(.18,3,.18),ae);nt.position.set(k,6,0),Mt.add(nt)}Mt.position.set(F.pos.x+F.right.x*rt,me,F.pos.z+F.right.z*rt),Mt.rotation.y=Math.atan2(-F.right.x,-F.right.z),Mt.visible=!1,n.add(Mt)}const Vt={step:m(new Ft({color:10134450,flatShading:!0})),roof:m(new Ft({color:3818324,flatShading:!0})),crowd:m(new Ft({map:m(P0()),flatShading:!0,side:Pe}))};[.02,.07,.12,.17,.225,.28,.335,.39,.445,.5,.555,.61,.665,.72,.775,.83,.885,.94,.975].forEach((F,K)=>{const k=Math.floor(F*a),nt=i.sample(k),bt=K===0,Lt=bt?76:40+K%3*7,ht=bt?6:4,It=r+(bt?23:27),Zt=K%2===0?[-1,1]:[1,-1];for(const ee of Zt){const ve=nt.pos.x+nt.right.x*ee*It,le=nt.pos.z+nt.right.z*ee*It;let Be=!0;const Rn=Math.max(7,Math.ceil(Lt/5)),on=ht*1.7+1.5,qn=Math.max(3,Math.ceil(on/3));for(let Ir=0;Ir<=Rn&&Be;Ir++){const Wo=(Ir/Rn-.5)*Lt;for(let Dr=0;Dr<=qn;Dr++){const Xo=-1.2+Dr/qn*(on+1.2),mh=ve+nt.tangent.x*Wo-nt.right.x*ee*Xo,gh=le+nt.tangent.z*Wo-nt.right.z*ee*Xo;if(xs(i,mh,gh)<r+9){Be=!1;break}}}if(!Be||!Bi(i,ve,le,21,k,30))continue;const Lr=rv(Lt,ht,Vt);Lr.position.set(ve,me,le),Lr.rotation.y=Math.atan2(-nt.right.x*ee,-nt.right.z*ee),n.add(Lr);break}});const ft=m(new Bt(1,1,1)),te=m(new Ft({color:11055293,flatShading:!0})),qt=m(new Ft({color:9081503,flatShading:!0}));for(const F of i.bridges){const K=Math.max(5,Math.round(17/i.spacing)),k=Math.round(F.ramp*.62);for(let nt=-k;nt<=k;nt+=K){const bt=i.wrap(F.index+nt),Lt=i.sample(bt),ht=Lt.pos,It=ht.y-me;if(It<2.6||o[bt]-r<5)continue;const Zt=l(bt,r+9.5,1.4);for(const ve of[-1,1]){const le=new dt(ft,te);le.scale.set(1.6,It,1.6),le.position.set(ht.x+Lt.right.x*ve*Zt,me+It/2,ht.z+Lt.right.z*ve*Zt),le.rotation.y=Math.atan2(Lt.tangent.x,Lt.tangent.z),n.add(le)}const ee=new dt(ft,qt);ee.scale.set(r*2+21,.75,1.5),ee.position.set(ht.x,ht.y-.62,ht.z),ee.rotation.y=Math.atan2(Lt.tangent.x,Lt.tangent.z),n.add(ee)}}const he=[16766023,16727425,3532799,11992893];for(let F=0;F<12;F++){const K=Math.floor((F+.5)/12*a),k=i.sample(K),nt=r+12.4;for(const bt of F%2===0?[1,-1]:[-1,1]){const Lt=k.pos.x+k.right.x*bt*nt,ht=k.pos.z+k.right.z*bt*nt;if(!Bi(i,Lt,ht,12,K,16))continue;const It=ov(he[F%he.length]);It.position.set(Lt,me,ht),It.rotation.y=Math.atan2(-k.right.x*bt,-k.right.z*bt),n.add(It);break}}const N=m(new Bt(.14,1.1,.14)),Tt=m(new Bt(.09,.13,1)),$=m(new Ft({color:10003636,flatShading:!0})),tt=Math.max(3,Math.round(7/i.spacing)),_t=[],yt=[],Yt=new Te;for(let F=0;F<a;F+=tt){if(yn(mt,F,a)||o[F]-r<22)continue;const K=i.sample(F),k=i.sample(F+tt);for(const nt of[-1,1]){const bt=l(F,r+13.5,2.2)*nt,Lt=l(F+tt,r+13.5,2.2)*nt,ht=K.pos.x+K.right.x*bt,It=K.pos.z+K.right.z*bt,Zt=k.pos.x+k.right.x*Lt,ee=k.pos.z+k.right.z*Lt,ve=Math.hypot(Zt-ht,ee-It);if(!(ve<2)){Yt.position.set(ht,me+.55,It),Yt.rotation.set(0,Math.atan2(K.tangent.x,K.tangent.z),0),Yt.scale.setScalar(1),Yt.updateMatrix(),_t.push(Yt.matrix.clone());for(const le of[.42,.84])Yt.position.set((ht+Zt)/2,me+le,(It+ee)/2),Yt.rotation.set(0,Math.atan2(Zt-ht,ee-It),0),Yt.scale.set(1,1,ve+.12),Yt.updateMatrix(),yt.push(Yt.matrix.clone())}}}if(_t.length){const F=new xn(N,$,_t.length);_t.forEach((k,nt)=>F.setMatrixAt(nt,k)),n.add(F);const K=new xn(Tt,$,yt.length);yt.forEach((k,nt)=>K.setMatrixAt(nt,k)),n.add(K)}const Ee=m(new Tn(.62,.62,.42,8)),Ge=m(new Ft({color:1776418,flatShading:!0})),Qt=[],Me=new Te,un=[...gc(i)].sort((F,K)=>K[1]-K[0]-(F[1]-F[0])).slice(0,12);for(const[F,K]of un){const k=Math.round((F+K)/2),nt=i.sample(k).curvature>0?-1:1;for(let bt=0;bt<6;bt++){const Lt=i.wrap(F+Math.round((bt+.5)/5*(K-F))),ht=i.sample(Lt);if(o[Lt]-r<3)continue;const It=l(Lt,r+10.4,1.4);for(let Zt=0;Zt<3;Zt++)Me.position.set(ht.pos.x+ht.right.x*nt*It,me+.21+Zt*.42,ht.pos.z+ht.right.z*nt*It),Me.rotation.set(0,0,0),Me.scale.setScalar(1),Me.updateMatrix(),Qt.push(Me.matrix.clone())}}const rs=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316","#35e7ff"],Rs=m(new Le(4.6,7)),An=m(new Bt(.46,.95,.34)),as=m(new xi(.22,6,4)),Cs=m(new Bt(.9,.55,.55)),Ps=m(new Ft({color:14262379,flatShading:!0}));for(let F=0;F<mc;F++){const K=yo(mt,F,a),k=i.sample(K),nt=rs[F%rs.length],bt=Math.atan2(k.tangent.x,k.tangent.z),Lt=m(N0(nt,`P${F+1}`)),ht=new Se;ht.position.set(k.pos.x+k.right.x*mt.serviceLane,k.pos.y+.04,k.pos.z+k.right.z*mt.serviceLane),ht.rotation.y=bt;const It=new dt(Rs,m(new Ue({map:Lt,transparent:!0,depthWrite:!1})));It.rotation.x=-Math.PI/2,ht.add(It),n.add(ht);const Zt=m(new Ft({color:nt,flatShading:!0})),ee=m(new Ft({color:2765378,flatShading:!0}));for(let le=0;le<3;le++){const Be=(le-1)*1.9,Rn=mt.outer-2.6,on=new dt(An,Zt);on.position.set(k.pos.x+k.right.x*Rn+k.tangent.x*Be,k.pos.y+.48,k.pos.z+k.right.z*Rn+k.tangent.z*Be),on.rotation.y=bt;const qn=new dt(as,Ps);qn.position.set(on.position.x,k.pos.y+1.16,on.position.z),n.add(on,qn)}const ve=new dt(Cs,ee);ve.position.set(k.pos.x+k.right.x*(mt.outer-3.2)-k.tangent.x*3.2,k.pos.y+.28,k.pos.z+k.right.z*(mt.outer-3.2)-k.tangent.z*3.2),ve.rotation.y=bt,n.add(ve);for(let le=0;le<3;le++)Me.position.set(k.pos.x+k.right.x*(mt.outer-3.2)+k.tangent.x*3.2,k.pos.y+.2+le*.42,k.pos.z+k.right.z*(mt.outer-3.2)+k.tangent.z*3.2),Me.rotation.set(0,0,0),Me.updateMatrix(),Qt.push(Me.matrix.clone())}if(Qt.length){const F=new xn(Ee,Ge,Qt.length);Qt.forEach((K,k)=>F.setMatrixAt(k,K)),n.add(F)}const Hn=m(new Ft({color:5989751,flatShading:!0})),Vn=m(new Ft({color:2831170,flatShading:!0})),Si=m(new Ue({color:1778736}));for(let F=0;F<7;F++){const K=Math.floor((F+.5)/7*a),k=i.sample(K),nt=F%2===0?1:-1,bt=r+15.5,Lt=k.pos.x+k.right.x*nt*bt,ht=k.pos.z+k.right.z*nt*bt;if(!Bi(i,Lt,ht,8,K,10))continue;const It=new Se;for(const ve of[-1,1])for(const le of[-1,1]){const Be=new dt(ft,Hn);Be.scale.set(.34,9,.34),Be.position.set(ve*1.05,4.5,le*1.05),It.add(Be)}const Zt=new dt(ft,Vn);Zt.scale.set(3.4,2.1,3.4),Zt.position.y=10,It.add(Zt);const ee=new dt(ft,Si);ee.scale.set(.8,.8,.8),ee.position.set(0,10,2.05),It.add(ee),It.position.set(Lt,me,ht),It.rotation.y=Math.atan2(-k.right.x*nt,-k.right.z*nt),n.add(It)}for(let F=0;F<5;F++){const K=Math.floor((.18+F*.15)*a),k=i.sample(K),nt=new Se;nt.position.set(k.pos.x,k.pos.y,k.pos.z),nt.rotation.y=Math.atan2(k.tangent.x,k.tangent.z);for(const It of[-(r+1.4),r+1.4]){const Zt=new dt(ft,Vn);Zt.scale.set(.5,7.2,.5),Zt.position.set(It,3.6,0),nt.add(Zt)}const bt=new dt(ft,Vn);bt.scale.set(r*2+3.2,.62,.62),bt.position.y=7.2,nt.add(bt);const Lt=m(new Ft({map:rc(F+1),flatShading:!0})),ht=new dt(new Le(r*2+1.6,1.9),Lt);ht.position.set(0,6.15,.42),nt.add(ht),n.add(nt)}const os=m(new Ft({color:15001839,flatShading:!0})),ls=m(new Ft({color:4882344,flatShading:!0,shininess:80}));for(let F=0;F<4;F++){const K=D+8+F*10,k=i.sample(K),nt=k.pos.x+k.right.x*(mt.outer+22),bt=k.pos.z+k.right.z*(mt.outer+22);if(!Bi(i,nt,bt,13,K,30))continue;const Lt=new Se,ht=new dt(ft,os);ht.scale.set(16,4.6,7),ht.position.y=2.3;const It=new dt(ft,ls);It.scale.set(16.2,1.5,7.2),It.position.y=3.3;const Zt=new dt(ft,Vn);Zt.scale.set(17,.5,8),Zt.position.y=5.05;const ee=new dt(ft,Hn);ee.scale.set(17,.35,.3),ee.position.set(0,5.6,4),Lt.add(ht,It,Zt,ee),Lt.position.set(nt,me,bt),Lt.rotation.y=Math.atan2(-k.right.x,-k.right.z),n.add(Lt)}for(let F=0;F<6;F++){const K=D+6+F*11,k=i.sample(K),nt=k.pos.x+k.right.x*(mt.outer+16),bt=k.pos.z+k.right.z*(mt.outer+16);if(!Bi(i,nt,bt,10,K,20))continue;const Lt=new Se,ht=new dt(ft,os);ht.scale.set(7.5,2.6,2.6),ht.position.y=1.7;const It=new dt(ft,ls);It.scale.set(2.2,2.1,2.5),It.position.set(4.4,1.3,0),Lt.add(ht,It),Lt.position.set(nt,me,bt),Lt.rotation.y=Math.atan2(-k.right.x,-k.right.z),n.add(Lt)}const Ls=[15088430,1993727,2282405,16765503].map(F=>m(new Ft({color:F,flatShading:!0,side:Pe})));let cs=0,Is=0;for(;cs<10&&Is<500;){Is++;const F=Math.floor(Math.random()*a),K=i.sample(F),k=Math.random()<.5?1:-1,nt=r+24+Math.random()*24,bt=K.pos.x+K.right.x*k*nt,Lt=K.pos.z+K.right.z*k*nt;if(!Bi(i,bt,Lt,13,F,20)||xs(i,bt,Lt)<r+15)continue;const ht=new Se,It=new dt(new vi(4.4,2.6,4),Ls[cs%Ls.length]);It.position.y=2.9,It.rotation.y=Math.PI/4,ht.add(It);for(const ee of[-1,1])for(const ve of[-1,1]){const le=new dt(ft,Hn);le.scale.set(.16,2.4,.16),le.position.set(ee*2.6,1.2,ve*2.6),ht.add(le)}const Zt=new dt(ft,Vn);Zt.scale.set(3.4,.9,1.6),Zt.position.set(0,.45,0),ht.add(Zt),ht.position.set(bt,me,Lt),ht.rotation.y=Math.random()*Math.PI,n.add(ht),cs++}const S=m(new Tn(.34,.48,3,5)),U=m(new vi(2.3,5.4,6)),V=m(new Ft({color:5256479,flatShading:!0})),W=m(new Ft({color:e.id==="night"?1849898:e.ground==="sand"?5077562:3107636,flatShading:!0})),O=Math.max(1,Math.min(2.4,(d/1250)**2)),ot=Math.round(340*O),xt=new xn(S,V,ot),Ct=new xn(U,W,ot),pt=new Te;let kt=0,zt=0;for(;kt<ot&&zt<7e3;){zt++;const F=(Math.random()-.5)*d,K=(Math.random()-.5)*d;if(xs(i,F,K)<26)continue;const k=.7+Math.random()*1.3;pt.position.set(F,me+1.5*k,K),pt.scale.setScalar(k),pt.rotation.y=Math.random()*Math.PI,pt.updateMatrix(),xt.setMatrixAt(kt,pt.matrix),pt.position.y=me+5.2*k,pt.updateMatrix(),Ct.setMatrixAt(kt,pt.matrix),kt++}xt.count=kt,Ct.count=kt,n.add(xt,Ct);const Ut=m(new Er(2.6,0)),oe=m(new Ft({color:e.id==="night"?2048048:e.ground==="sand"?6589502:3963452,flatShading:!0})),de=Math.round(170*O),ge=new xn(Ut,oe,de);let ke=0,re=0;for(;ke<de&&re<8e3;){re++;const F=(Math.random()-.5)*d,K=(Math.random()-.5)*d;if(xs(i,F,K)<22)continue;const k=.7+Math.random()*1.2;pt.position.set(F,me+3.1*k,K),pt.scale.set(k*1.12,k*.92,k*1.12),pt.rotation.y=Math.random()*Math.PI,pt.updateMatrix(),ge.setMatrixAt(ke++,pt.matrix)}ge.count=ke,n.add(ge);const Ot=m(new Er(1,0)),Ce=m(new Ft({color:e.id==="night"?1585695:e.ground==="sand"?6060602:2908721,flatShading:!0})),se=Math.round(250*O),Ye=new xn(Ot,Ce,se),Wn=m(new Go(1,0)),$e=m(new Ft({color:e.id==="night"?2765378:e.ground==="sand"?10123861:7304056,flatShading:!0})),si=Math.round(110*O),_e=new xn(Wn,$e,si);let sn=0,Xn=0;for(zt=0;(sn<se||Xn<si)&&zt<16e3;){zt++;const F=(Math.random()-.5)*d*.75,K=(Math.random()-.5)*d*.75;if(xs(i,F,K)<20)continue;const k=.6+Math.random()*1.5,nt=Xn<si&&Math.random()<.25;pt.position.set(F,me+(nt?.4:.5)*k,K),pt.scale.setScalar(nt?k*1.5:k),pt.rotation.set(0,Math.random()*Math.PI,0),pt.updateMatrix(),nt?_e.setMatrixAt(Xn++,pt.matrix):sn<se&&Ye.setMatrixAt(sn++,pt.matrix)}Ye.count=sn,_e.count=Xn,n.add(Ye,_e);const tn=m(new Ft({color:e.ground==="sand"?10254924:e.id==="night"?1320477:4158272,flatShading:!0}));for(let F=0;F<9;F++){const K=F/9*Math.PI*2+.4,k=Math.max(520,h+220)+F%3*80,nt=32+F*17%42,bt=new dt(new vi(110+F*23%60,nt,6),tn);bt.position.set(Math.cos(K)*k,me+nt/2-6,Math.sin(K)*k),bt.rotation.y=K,n.add(bt)}const hs=m(new Ft({color:e.ground==="sand"?9068348:e.id==="night"?1055276:4874059,flatShading:!0,fog:!0}));for(let F=0;F<12;F++){const K=F/12*Math.PI*2+Math.random()*.3,k=Math.max(720,h+420)+Math.random()*260,nt=110+Math.random()*180,bt=new dt(new vi(90+Math.random()*80,nt,5),hs);bt.position.set(Math.cos(K)*k,me+nt/2-20,Math.sin(K)*k),bt.rotation.y=Math.random()*Math.PI,n.add(bt)}if(e.lights){const F=m(new Ft({color:2765378,flatShading:!0})),K=m(new Ue({color:16770728})),k=m(new Tn(.16,.22,8.5,5)),nt=m(new xi(.42,6,4));for(let bt=0;bt<32;bt++){const Lt=Math.floor(bt/32*a),ht=i.sample(Lt),It=bt%2===0?1:-1,Zt=r+11.5,ee=ht.pos.x+ht.right.x*It*Zt,ve=ht.pos.z+ht.right.z*It*Zt,le=new dt(k,F);le.position.set(ee,me+4.25,ve),n.add(le);const Be=new dt(nt,K);Be.position.set(ee,me+8.5,ve),n.add(Be)}for(let bt=0;bt<5;bt++){const Lt=i.sample(Math.floor(bt/5*a)),ht=new $g(16768168,55,90,2);ht.position.set(Lt.pos.x,Lt.pos.y+7,Lt.pos.z),n.add(ht)}}return{group:n,path:i,startLights:G,pitLane:mt,pitMarker:Mt,dispose(){n.traverse(F=>{const K=F;K.geometry&&K.geometry.dispose();const k=K.material;Array.isArray(k)?k.forEach(nt=>nt.dispose()):k==null||k.dispose()});for(const F of g)F.dispose()}}}const cn=780,cv=3.55,or=9.81,vc=28;class hv{constructor(t=88,e=27){L(this,"pos",new I);L(this,"vel",new I);L(this,"yaw",0);L(this,"speed",0);L(this,"steerSmooth",0);L(this,"boost",1);L(this,"gear",1);L(this,"wheelDistance",0);L(this,"wallImpact",0);L(this,"boostActive",!1);L(this,"draft",0);L(this,"dirtyAir",0);L(this,"maxSpeed");L(this,"power");L(this,"yawRate",0);L(this,"slipAngle",0);L(this,"damage",0);L(this,"vLong",0);L(this,"vLat",0);L(this,"lastAx",0);this.maxSpeed=t,this.power=e}reset(t,e){this.pos.copy(t),this.yaw=e,this.vel.set(0,0,0),this.speed=0,this.vLong=0,this.vLat=0,this.yawRate=0,this.slipAngle=0,this.lastAx=0,this.steerSmooth=0,this.gear=1,this.wallImpact=0,this.draft=0,this.dirtyAir=0}syncBodyVelocity(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw),n=Math.cos(this.yaw),i=-Math.sin(this.yaw);this.vLong=this.vel.x*t+this.vel.z*e,this.vLat=this.vel.x*n+this.vel.z*i,this.speed=Math.hypot(this.vel.x,this.vel.z)}applyImpulse(t,e,n=0,i=0){this.vel.x+=t,this.vel.z+=e,this.yawRate+=(i*t*cn-n*e*cn)/1180,this.yawRate=Re.clamp(this.yawRate,-3,3),this.syncBodyVelocity()}addDamage(t){this.damage=Re.clamp(this.damage+t,0,1)}limitSpeed(t){const e=Math.hypot(this.vel.x,this.vel.z);if(e<=t||e<1e-4)return;const n=Math.max(0,t)/e;this.vel.x*=n,this.vel.z*=n,this.syncBodyVelocity()}halt(){this.vel.set(0,0,0),this.yawRate=0,this.syncBodyVelocity()}step(t,e,n){this.syncBodyVelocity();const i={wall:!1,kerb:e.onKerb,offTrack:!e.onTrack,boostActive:!1,slide:0};this.steerSmooth+=(t.steer-this.steerSmooth)*Math.min(1,n*14);const r=this.speed,a=!e.onTrack,o=t.ers&&this.boost>.02&&t.throttle>.1;if(i.boostActive=o,this.boostActive=o,o)this.boost=Math.max(0,this.boost-.34*n);else{const B=t.brake>0&&r>6?.13:t.throttle<.2?.06:.012;this.boost=Math.min(1,this.boost+B*n)}const l=Math.max(.3,e.grip*(1-.16*this.damage)*(a?.85:1)),c=.65/(1+r*.02),h=this.steerSmooth*c,d=this.topSpeed,f=Math.max(0,1-Math.pow(Math.min(1,Math.abs(this.vLong)/Math.max(8,d)),2));let g=t.throttle*cn*this.power*f*(o?1.5:1);const m=l*cn*or*1;g=Math.min(g,m);let v=0;t.brake>0&&(v=Math.min(t.brake*cn*vc,l*cn*or*.9)),t.throttle<.05&&t.brake>.5&&r<2&&(g=0,v=-t.brake*cn*6);const u=Math.abs(this.vLong)<.15?0:Math.sign(this.vLong),p=.4*this.vLong*Math.abs(this.vLong)+2*this.vLong,M=t.throttle<.1&&t.brake<.1?u*cn*1.2:u*cn*.3,x=a?u*cn*(e.onGravel?1.6:1):0;let P=(g-Math.sign(this.vLong||1)*Math.abs(v)-p-M-x)/cn;t.brake>0&&r>.5&&(P=Math.min(P,-Math.min(vc,l*or*.9)*t.brake)),t.brake>0&&r<.5&&t.throttle<.05&&(P=v/cn),t.handbrake&&r>3&&(this.vLong*=.995,P-=.5);const T=this.vLong/cv*Math.tan(h),w=Math.abs(this.vLong*T),C=l*or*5*(1-.1*this.damage);let q=T;w>C&&Math.abs(this.vLong)>.5&&(q=Math.sign(T)*(C/Math.abs(this.vLong))),this.yawRate+=(q-this.yawRate)*Math.min(1,n*8),this.yawRate-=this.yawRate*.5*n,this.yawRate=Re.clamp(this.yawRate,-2.6,2.6),this.vLong+=P*n,this.vLong=Re.clamp(this.vLong,-12,d),this.vLat*=Math.max(0,1-1.8*n),this.vLat=Re.clamp(this.vLat,-6,6),this.yaw+=this.yawRate*n,this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.6);const _=Math.sin(this.yaw),E=Math.cos(this.yaw),z=Math.cos(this.yaw),D=-Math.sin(this.yaw);this.vel.set(_*this.vLong+z*this.vLat,0,E*this.vLong+D*this.vLat),this.speed=Math.hypot(this.vel.x,this.vel.z),this.pos.x+=this.vel.x*n,this.pos.z+=this.vel.z*n,this.wheelDistance+=this.speed*n,this.wallImpact=Math.max(0,this.wallImpact-n*3);const H=this.maxSpeed/8;this.gear=this.speed<.8?1:Math.min(8,Math.floor(this.speed/H)+1);const Y=Math.min(1,Math.abs(this.yawRate)/2.6+Math.abs(this.vLat)/6);return i.slide=Y,i}get topSpeed(){return this.maxSpeed*(this.boostActive?1.13:1)*(1+.055*this.draft)*(1-.02*this.dirtyAir)*(1-.12*this.damage)}get forward(){return _c.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),_c}}const _c=new I;function dv(s,t,e=null){const n=t==="wet"?.8:1,i=hh(s);return{barrierOffsetAt(r){const a=s.halfWidth;return Math.max(a+2,Math.min(a+9.2,i[s.wrap(r)]-a-1))},resolve(r,a){const o=s.nearest(r,a),l=s.halfWidth,c=s.sample(o.index).right;if(!!e&&yn(e,o.index,s.count)&&o.lateral>e.inner&&o.lateral<=e.outer+1.2)return{index:o.index,lateral:o.lateral,bankAngle:s.bankAngleAt(o.index),rightX:c.x,rightZ:c.z,onTrack:!0,onKerb:!1,onGravel:!1,onPitLane:!0,grip:n*.98};const d=Math.abs(o.lateral),f=d<=l,g=d>l&&d<=l+1.7,m=d>l+1.7&&d<=l+7;let v=n;return f||(v*=g?.92:.64),{index:o.index,lateral:o.lateral,bankAngle:s.bankAngleAt(o.index),rightX:c.x,rightZ:c.z,onTrack:f,onKerb:g,onGravel:m,onPitLane:!1,grip:v}}}}class uv{constructor(t){L(this,"camera");L(this,"mode",0);L(this,"smoothed",new I);L(this,"look",new I);L(this,"fov",70);L(this,"init",!1);this.camera=new en(70,t,.3,1600),this.camera.position.set(0,6,-12)}cycle(){return this.mode=(this.mode+1)%3,this.mode}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}snap(t,e){this.init=!1,this.update(.016,t,e,0,0,null)}update(t,e,n,i,r,a){const o=Math.sin(n),l=Math.cos(n);let c=r;a!=null&&a.kerb&&(c=Math.max(c,.22)),a!=null&&a.offTrack&&(c=Math.max(c,.4));let h=0,d=0,f=0,g=0,m=0,v=0,u=70,p=7;if(this.mode===0){const x=8.6+i*.026,b=3.3+i*.008;h=e.x-o*x,d=e.y+b,f=e.z-l*x,g=e.x+o*(6+i*.06),m=e.y+1.1,v=e.z+l*(6+i*.06),u=68+Math.min(12,i*.2),p=6.5}else if(this.mode===1)h=e.x+o*.35+Math.cos(n)*0,d=e.y+1.16,f=e.z+l*.35,g=e.x+o*30,m=e.y+1.35,v=e.z+l*30,u=78,p=22;else{const x=16+i*.05;h=e.x-o*x,d=e.y+8.2,f=e.z-l*x,g=e.x+o*4,m=e.y+.7,v=e.z+l*4,u=64+Math.min(8,i*.1),p=4.2}if(!this.init)this.smoothed.set(h,d,f),this.look.set(g,m,v),this.init=!0;else{const x=1-Math.exp(-t*p);this.smoothed.x+=(h-this.smoothed.x)*x,this.smoothed.y+=(d-this.smoothed.y)*x,this.smoothed.z+=(f-this.smoothed.z)*x;const b=this.mode===1?1:1-Math.exp(-t*9);this.look.x+=(g-this.look.x)*b,this.look.y+=(m-this.look.y)*b,this.look.z+=(v-this.look.z)*b}const M=c*.28;this.camera.position.set(this.smoothed.x+(Math.random()-.5)*M,Math.max(e.y+.55,this.smoothed.y+(Math.random()-.5)*M),this.smoothed.z+(Math.random()-.5)*M),this.camera.lookAt(this.look),this.mode===1&&(this.camera.rotation.z+=(Math.random()-.5)*c*.03),this.fov+=(u-this.fov)*Math.min(1,t*3),Math.abs(this.camera.fov-this.fov)>.05&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}}const fv={rookie:.55,pro:1,ace:1.3};function pv(s){return s==="rookie"?92:s==="pro"?99:105}function mv(s){return s==="rookie"?.35:s==="pro"?.68:.96}class gv{constructor(t,e=0,n=0){L(this,"offset");L(this,"phase",Math.random()*Math.PI*2);L(this,"formPhase",Math.random()*Math.PI*2);L(this,"formRate",.05+Math.random()*.08);L(this,"clock",0);L(this,"skill");L(this,"pace");L(this,"seed");L(this,"reliability");L(this,"mistakeRisk",0);L(this,"mistake",null);this.skill=t,this.seed=e,this.reliability=.985+Math.random()*.013,this.offset=n,this.pace=.945+e%7*.011+Math.random()*.02}update(t,e,n){var X,ut;const{path:i,phys:r}=t,a=i.halfWidth,o=r.speed,l=t.index;this.phase+=n*(1.3+this.skill),this.clock+=n;const c=t.launch===!0,h=i.sample(l+Math.round(14/i.spacing)).curvature;let d=c?Re.clamp(t.lateral,-a+2.2,a-2.2):Re.clamp(h*320,-a+2.6,a-2.6);Math.abs(t.lateral)>a*.85&&(d=0);const f=fv[e],g=[];for(const et of t.cars){const lt=(et.progress-t.progress)*i.length;lt>-9&&lt<34&&g.push({gap:lt,lat:et.lateral,speed:et.speed})}let m=null;for(const et of g)et.gap<.4||(!m||et.gap<m.gap)&&(m=et);if(!c&&!t.noOvertake&&m&&Math.abs(m.lat-t.lateral)<3&&o>m.speed+4){const et=Math.abs(m.lat)>.6?m.lat>0?-1:1:this.seed%2===0?-1:1;for(const lt of[et,-et]){const mt=Re.clamp(m.lat+lt*(4.4+(1-f)*2),-a+2.2,a-2.2);if(Math.abs(mt-m.lat)<3.4)continue;if(!g.some(Z=>Math.abs(Z.lat-mt)<2.8&&Z.gap>-6&&Z.gap<15)){d=mt;break}}}for(const et of g){if(c)break;if(Math.abs(et.gap)>5.5||Math.abs(et.lat-d)>2.4)continue;const lt=Math.abs(et.lat-d)>.4?et.lat>d?-1:1:this.seed%2===0?-1:1;d=Re.clamp(et.lat+lt*3.6,-a+2.2,a-2.2)}const v=t.pit??null;(v==null?void 0:v.offset)!==void 0&&(d=v.offset),this.offset+=(d-this.offset)*Math.min(1,n*(v?3.4:2.4));let u=0;const p=Math.max(12,Math.round(14+o*o/90));for(let et=1;et<=p;et++){const lt=i.sample(l+Math.round(et*8/i.spacing));u=Math.max(u,Math.abs(lt.curvature))}m&&m.gap>-1&&m.gap<12,Math.max(0,1-(t.grip??1));const M=0;if(this.mistake)this.mistake.timer-=n,this.mistake.timer<=0&&(this.mistake=null);else if(this.mistakeRisk+=M*n,this.mistakeRisk>=1){this.mistakeRisk=0;const et=Math.random(),lt=et<.26&&o>12?"spin":et<.62?"wide":"lift";this.mistake={kind:lt,timer:lt==="lift"?1.1:2.2},lt==="spin"&&(r.yawRate+=(Math.random()<.5?-1:1)*(.15+.2*(1-this.skill)))}if(((X=this.mistake)==null?void 0:X.kind)==="wide"){const et=this.offset>=0?1:-1;d=Re.clamp(d+et*3.4,-a+1.2,a-1.2)}const x=1.6*.85*(t.grip??1)*(1-.12*r.dirtyAir),b=2.1/780,P=u-x*b;let T=u>1e-5&&P>1e-5?Math.sqrt(x*9.81/P):1e4;T=Math.min(T,r.maxSpeed*(.9+.12*this.skill)),T*=.9;const w=1+.024*Math.sin(this.formPhase+this.clock*this.formRate);T*=this.pace*w;const C=t.playerProgress-t.progress;if(T*=1+Re.clamp(C*1.6,-.04,.05),T*=1+.045*r.draft,this.mistake&&(T*=.9),v&&(T=Math.min(T,v.targetSpeed)),t.speedLimit!==void 0&&(T=Math.min(T,t.speedLimit)),T=Math.max(15,T),m&&!v&&!c&&Math.abs(m.lat-this.offset)<2.7){const lt=18+o*.35+(1-this.skill)*6;if(m.gap<lt){const mt=1-m.gap/lt;T=Math.min(T,Math.max(4,m.speed*(1-.08-mt*.22)))}}const q=(v==null?void 0:v.offset)!==void 0?6+o*.16:9+o*.42,_=i.offsetPoint(i.wrap(l+Math.round(q/i.spacing)),this.offset),E=Math.atan2(_.x-r.pos.x,_.z-r.pos.z),z=u0(E-r.yaw),H=Re.clamp(z*2-r.yawRate*.6+0,-1,1);let Y=o<T?1:0;((ut=this.mistake)==null?void 0:ut.kind)==="lift"&&(Y*=.25);const B=o>T*1.02?Re.clamp((o-T)/9,0,1):0,j=!v&&o<T-4&&o>28&&r.boost>.45;return{throttle:Y,brake:B,steer:H,ers:j,handbrake:!1}}}const xc=1.8,vv=6,Mc=9,_v=45,xv=60,yc=32,Mv=3,yv=20,Sv=40,Ev=12,bv=3.5,Tv=6,Sc=190,wv=45,Ec=7,Av=.62,Rv=.55,Cv=.3,Pv=.72,Lv=.5,Iv=.17,bc=.16,ba=40,Dv=2;class Nv{constructor(){L(this,"flag","none");L(this,"zones",[]);L(this,"scPhase","none");L(this,"scTimer",0);L(this,"suspended",!1);L(this,"redPhase","none");L(this,"redTimer",0);L(this,"vscPhase","none");L(this,"vscTimer",0);L(this,"incidents",[]);L(this,"spacing",5);L(this,"blue",new Set);L(this,"hazard",new Map);L(this,"scCount",0);L(this,"redCount",0);L(this,"deployCooldown",0);L(this,"redCooldown",0);L(this,"clearTime",0);L(this,"pending",[]);L(this,"sinceUpdate",0)}setBlue(t,e){e?this.blue.add(t):this.blue.delete(t)}isBlue(t){return this.blue.has(t)}notifyCollision(t,e){if(t<9||this.suspended||this.redPhase!=="none")return;const n=this.incidents.find(r=>Math.abs(r.index-e)*this.spacing<60),i=t>15;n?(n.life=Ec,n.double=n.double||i):this.incidents.push({index:e,life:Ec,double:i})}forget(t){this.hazard.delete(t),this.blue.delete(t)}takeEvents(){const t=this.pending;return this.pending=[],t}update(t,e,n){this.sinceUpdate+=t,this.spacing=n.spacing,this.deployCooldown=Math.max(0,this.deployCooldown-t),this.redCooldown=Math.max(0,this.redCooldown-t);for(const u of this.incidents)u.life-=t;if(this.incidents=this.incidents.filter(u=>u.life>0),this.redPhase==="slowing"&&(this.redTimer+=t),!n.racing||this.suspended||this.sinceUpdate<.12)return;const i=this.sinceUpdate;this.sinceUpdate=0;const r=new Set;let a=0,o=0,l=0,c=null;for(const u of e){if(r.add(u.id),u.retired||u.finished){this.hazard.delete(u.id);continue}if(u.inPit){const b=this.hazard.get(u.id);b&&(b.time=Math.max(0,b.time-i*2));continue}const M=n.raceTime>6&&(u.speed<1.2||u.offTrack&&u.speed<3.5||u.damage>.9&&u.speed<8);let x=this.hazard.get(u.id);M?(x||(x={time:0,sector:Tc(u.index,n.count),index:u.index,onTrack:u.onTrack&&!u.offTrack},this.hazard.set(u.id,x)),x.index=u.index,x.time+=i,x.time>xc&&(a++,x.onTrack&&o++,x.time>l&&(l=x.time,c=u))):x&&(x.time=Math.max(0,x.time-i*1.8),x.time<=0&&this.hazard.delete(u.id))}for(const u of[...this.hazard.keys()])r.has(u)||this.hazard.delete(u);const h=Math.ceil(Sc/n.spacing),d=Math.ceil(wv/n.spacing),f=[];for(const u of this.hazard.values()){if(u.time<=xc)continue;const p=u.time>vv||u.onTrack?"double-yellow":"yellow";f.push({sector:u.sector,level:p,index:u.index,behind:h,ahead:d})}for(const u of this.incidents)f.push({sector:Tc(u.index,n.count),level:u.double?"double-yellow":"yellow",index:u.index,behind:h,ahead:d});this.zones=f,a>0?this.clearTime=0:this.clearTime+=i,this.redPhase!=="none"?this.flag="red":this.scPhase!=="none"&&this.scPhase!=="ending"?this.flag="yellow":this.vscPhase!=="none"?this.flag="vsc":f.some(u=>u.level==="double-yellow")?this.flag="double-yellow":f.length?this.flag="yellow":this.scPhase==="none"&&(this.flag="green");const g=this.redPhase!=="none",m=this.scPhase!=="none",v=this.scCount<Mv&&n.lapsLeft>2;if(!m&&!g&&v&&this.deployCooldown<=0){const u=c!==null&&c.onTrack&&l>Mc,p=o>=2||a>=3;(u||p)&&(this.scPhase="deploying",this.scTimer=0,this.scCount++,this.deployCooldown=xv,this.vscPhase="none",this.pending.push({kind:"sc-deploy",reason:u?"STRANDED CAR":"MULTIPLE INCIDENTS"}))}if(!this.scLiveNow()&&!g)if(this.vscPhase==="none"){const u=c!==null&&l>Ev,p=c!==null&&c.onTrack&&l>Mc&&!v;(u||p)&&(this.vscPhase="active",this.vscTimer=0,this.pending.push({kind:"vsc",on:!0}))}else this.vscPhase==="active"?(this.vscTimer+=i,a===0&&this.clearTime>4&&this.vscTimer>6&&(this.vscPhase="ending",this.vscTimer=0)):(this.vscTimer+=i,a>0?this.vscPhase="active":this.vscTimer>bv&&(this.vscPhase="none",this.flag="green",this.pending.push({kind:"vsc",on:!1})));if(this.scPhase==="deploying"||this.scPhase==="leading"){this.scTimer+=i;const u=n.queueFormed||this.scTimer>Sv;this.scTimer>yv&&a===0&&this.clearTime>5&&u&&(this.scPhase="in-lap",this.pending.push({kind:"sc-in"}))}else(this.scPhase==="in-lap"||this.scPhase==="ending")&&(this.scTimer+=i);if(!this.suspended&&this.redPhase==="none"&&this.redCount<Dv&&this.redCooldown<=0&&n.lapsLeft>0&&n.raceTime>20){const u=c!==null&&c.onTrack&&l>_v,p=o>=4&&l>10;(u||p)&&(this.redCount++,this.redCooldown=yc,this.redPhase="slowing",this.redTimer=0,this.flag="red",this.scPhase="none",this.vscPhase="none",this.pending.push({kind:"red-flag",reason:"CIRCUIT BLOCKED"}))}}scLiveNow(){return this.scPhase!=="none"}get redSlowDone(){return this.redPhase==="slowing"&&this.redTimer>=Tv}onRedStopped(){this.redPhase="stopped",this.suspended=!0,this.zones=[],this.incidents=[],this.hazard.clear(),this.flag="red"}onRestarted(){this.suspended=!1,this.redPhase="none",this.redTimer=0,this.hazard.clear(),this.zones=[],this.incidents=[],this.flag="green",this.clearTime=0,this.redCooldown=yc}finish(){this.flag="chequered",this.zones=[],this.scPhase="none",this.vscPhase="none",this.redPhase="none",this.suspended=!1}markLeading(){this.scPhase==="deploying"&&(this.scPhase="leading")}scPulledIn(){this.scPhase==="in-lap"&&(this.scPhase="ending",this.scTimer=0)}scEnded(){this.scPhase!=="none"&&(this.scPhase="none",this.scTimer=0,this.deployCooldown=Math.max(this.deployCooldown,18),this.flag="green",this.pending.push("green"),this.pending.push("sc-ended"))}speedFactorAt(t,e){if(this.suspended)return 0;if(this.redPhase==="slowing")return Math.max(Cv,1-Iv*this.redTimer);if(this.scPhase==="ending")return 1;if(this.scPhase!=="none")return Math.max(Av,1-bc*this.scTimer);if(this.vscPhase!=="none")return Math.max(Rv,1-bc*(this.vscPhase==="active"?this.vscTimer:9));const n=this.zoneAt(t,e);if(!n)return 1;const i=n.level==="double-yellow"?Lv:Pv;let r=(t-n.index+e)%e;r>e/2&&(r-=e);const a=-r*this.spacing;if(a<=ba)return i;const o=Math.min(1,(a-ba)/(Sc-ba));return i+(1-i)*o}zoneAt(t,e){let n=null;for(const i of this.zones){let r=(t-i.index+e)%e;r>e/2&&(r-=e),!(r<-i.behind||r>i.ahead)&&(!n||i.level==="double-yellow")&&(n=i)}return n}overtakingAllowed(t,e){return this.suspended||this.redPhase!=="none"||this.scPhase!=="none"||this.vscPhase!=="none"?!1:!this.zoneAt(t,e)}get neutralised(){return this.scPhase!=="none"||this.vscPhase!=="none"||this.redPhase!=="none"}get busy(){return this.neutralised||this.suspended||this.zones.length>0}}function Tc(s,t){return Math.max(1,Math.min(3,Math.floor(s/Math.max(1,t)*3)+1))}const Uv=95,Ta=.95,wc=24,Ac=18,Rc=8;class Ov{constructor(t){L(this,"scene",new ko);L(this,"cameraRig");L(this,"path");L(this,"circuit");L(this,"theme");L(this,"trackName");L(this,"mode");L(this,"difficulty");L(this,"totalLaps");L(this,"cars",[]);L(this,"player");L(this,"phase","countdown");L(this,"countdown",4.2);L(this,"lightsOn",0);L(this,"time",0);L(this,"finishTimer",0);L(this,"resultSent",!1);L(this,"acc",0);L(this,"resolver");L(this,"rain",null);L(this,"sky");L(this,"ghostVisual",null);L(this,"ghostTimeMs");L(this,"storedGhostFrames",null);L(this,"onFinish");L(this,"camPos",new I);L(this,"playerInPit",!1);L(this,"playerAtBox",!1);L(this,"lastGear",1);L(this,"wasInPit",!1);L(this,"briefing",!0);L(this,"showTiming",!0);L(this,"timing",[]);L(this,"timingClock",0);L(this,"historyClock",0);L(this,"penaltiesEnabled",!0);L(this,"collisionsEnabled",!0);L(this,"steerSensitivity",1);L(this,"control",new Nv);L(this,"scVisual",null);L(this,"scIndex",0);L(this,"scIndexF",0);L(this,"scSpeed",0);L(this,"scActive",!1);L(this,"scLaneTimer",0);L(this,"message","");L(this,"messageTimer",0);L(this,"suspendedFor",0);L(this,"resuming",!1);L(this,"endingPrev",-1);L(this,"restartLeader",null);L(this,"queueHeld",new Map);this.trackName=t.trackDef.name,this.mode=t.mode,this.difficulty=t.difficulty,this.totalLaps=Math.max(1,Math.min(10,t.settings.laps)),this.theme=j0[t.settings.theme],this.onFinish=t.onFinish,this.penaltiesEnabled=t.penalties??!0,this.collisionsEnabled=t.collisions??!0,Ze().setActive(!0),this.ghostTimeMs=t.ghostTimeMs;const e=this.theme.wet,n=t.settings.tyre??"medium",i=e&&n!=="inter"&&n!=="wet"?"inter":n,r=this.theme;this.scene.background=new $t(r.sky),this.scene.fog=new Fo(r.fog,r.fogDensity),this.sky=Q0(r),this.scene.add(this.sky),this.scene.add(new ah(r.hemiSky,r.hemiGround,r.hemiIntensity)),this.scene.add(new lh(r.ambient,r.ambientIntensity));const a=new mr(r.sunColor,r.sunIntensity);a.position.set(...r.sunPos),this.scene.add(a),this.circuit=lv(t.trackDef,t.settings,r),this.path=this.circuit.path,this.scene.add(this.circuit.group),this.resolver=dv(this.path,t.settings.theme,this.circuit.pitLane),r.rain&&(this.rain=J0(),this.scene.add(this.rain.object));const o=Mo(this.path,10),l=o[t.mode==="time"?0:9];this.player=this.makeCar({isPlayer:!0,name:t.livery.driverName.toUpperCase()||"YOU",team:t.livery.teamName,number:t.livery.number,livery:t.livery,maxSpeed:Uv,power:38,skill:1,slot:l,tyre:i,pitLap:1/0,pitBox:this.circuit.pitLane.boxIndex,pitSlot:0}),this.cars.push(this.player),t.mode!=="time"&&dh.forEach((c,h)=>{const d=mv(t.difficulty),f=Math.min(1.05,d*(.93+h*13%9*.018));this.cars.push(this.makeCar({isPlayer:!1,name:c.name,team:c.team,number:c.number,livery:c.livery,maxSpeed:pv(t.difficulty)*(.975+h*7%10*.0045),power:30,skill:f,slot:o[h],tyre:this.theme.wet?"inter":h%3===0?"soft":h%3===1?"medium":"hard",pitLap:this.totalLaps>=3&&h%3===0?Math.max(1,Math.min(this.totalLaps-2,Math.ceil(this.totalLaps*(.42+h*5%4*.06)))):1/0,pitBox:yo(this.circuit.pitLane,h+1,this.path.count),pitSlot:h+1}))}),t.ghostFrames&&t.ghostFrames.length>1&&(this.storedGhostFrames=t.ghostFrames,this.ghostVisual=vr(t.livery),this.ghostVisual.setGhost(!0),this.ghostVisual.group.visible=!1,this.scene.add(this.ghostVisual.group)),this.scVisual=vr({...wa,number:"SC",primary:"#e8ebf1",secondary:"#161a22",accent:"#ff8a00",pattern:"twotone"}),this.scVisual.group.visible=!1,this.scene.add(this.scVisual.group),this.cameraRig=new uv(16/9),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.updatePositions(),this.refreshTiming(),this.applyStartLights(),this.refreshCamPos(),this.cameraRig.snap(this.camPos,this.player.phys.yaw)}camPosOf(t){return new I(t.phys.pos.x,t.visY,t.phys.pos.z)}refreshCamPos(){this.camPos.set(this.player.phys.pos.x,this.player.visY,this.player.phys.pos.z)}makeCar(t){const e=vr(t.livery);e.group.position.set(t.slot.pos.x,t.slot.pos.y,t.slot.pos.z),e.group.rotation.y=t.slot.yaw,this.scene.add(e.group);const n=new hv(t.maxSpeed,t.power);n.reset(t.slot.pos,t.slot.yaw);const i=this.path.nearest(t.slot.pos,t.slot.index).lateral;return{id:this.cars.length,isPlayer:t.isPlayer,name:t.name,team:t.team,number:t.number,color:t.livery.primary,visual:e,phys:n,ai:t.isPlayer?null:new gv(t.skill,this.cars.length,i),hint:t.slot.index,index:t.slot.index,lateral:0,crossings:0,lapStart:0,lastLap:null,bestLap:null,sectors:[null,null,null],finished:!1,finishTime:0,position:this.cars.length+1,progress:-1+t.slot.index/this.path.count,history:[{t:0,progress:-1+t.slot.index/this.path.count}],offTrack:!1,wrongWay:0,shake:0,stuck:0,startDelay:0,visX:t.slot.pos.x,visY:t.slot.pos.y,visZ:t.slot.pos.z,lapTrace:[],traceClock:0,tyre:t.tyre,nextTyre:this.theme.wet?"inter":t.tyre==="medium"?"soft":"medium",pitBox:t.pitBox,pitSlot:t.pitSlot,tyreWear:0,stops:0,pitService:0,pitArmed:!0,pitExit:!1,pitLap:t.pitLap,penalty:0,offTimer:0,limitsCooldown:0,incident:0,recoveries:0,retired:!1,damage:0,restartPending:!1,offProgress:null,yellowTime:0,yellowPenalised:!1,giveBack:null,lastPlace:0}}applyStartLights(){this.circuit.startLights.forEach((t,e)=>{t.mat.color.setHex(e<this.lightsOn?16720944:3804434)})}update(t,e){if(this.briefing){this.refreshCamPos(),this.cameraRig.update(Math.min(t,.05),this.camPos,this.player.phys.yaw,0,0,null);return}e.consume("KeyC")&&this.cameraRig.cycle(),this.phase==="racing"&&e.consume("KeyR")&&this.resetPlayer(),e.consume("KeyT")&&(this.showTiming=!this.showTiming),(this.phase==="racing"||this.phase==="suspended")&&(e.consume("Digit1")?this.player.nextTyre="soft":e.consume("Digit2")?this.player.nextTyre="medium":e.consume("Digit3")?this.player.nextTyre="hard":e.consume("Digit4")?this.player.nextTyre="inter":e.consume("Digit5")&&(this.player.nextTyre="wet"));const n=Math.min(t,.05);this.acc+=n;const i=1/120;let r=0;for(;this.acc>=i&&r<8;)this.step(i,e),this.acc-=i,r++;this.refreshCamPos(),this.cameraRig.update(n,this.camPos,this.player.phys.yaw,this.player.phys.speed,this.player.shake,null),this.player.shake=Math.max(0,this.player.shake-n*1.6),this.updateGhost(),this.updatePitMarker(),this.updateAudio(e),this.rain&&this.rain.update(n,this.cameraRig.camera)}updatePitMarker(){const t=this.circuit.pitMarker,e=this.phase==="racing"&&this.playerInPit&&!this.player.pitExit&&this.player.pitService<=0;t.visible=e,e&&t.scale.setScalar(1+.05*Math.sin(this.time*6))}updateAudio(t){const e=Ze(),n=this.player;n.phys.gear!==this.lastGear&&(e.shift(n.phys.gear>this.lastGear),this.lastGear=n.phys.gear);const i=Math.min(1,n.phys.speed/n.phys.maxSpeed),r=t.handbrake&&n.phys.speed>4?.65:0;e.update({speed:n.phys.speed,maxSpeed:n.phys.maxSpeed,gear:n.phys.gear,throttle:this.phase==="racing"?t.throttle:0,brake:t.brake,boost:n.phys.boostActive,slip:Math.min(1,Math.abs(n.phys.steerSmooth)*i*1.7+r),offTrack:n.offTrack}),this.playerInPit!==this.wasInPit&&(e.limiter(this.playerInPit),this.wasInPit=this.playerInPit)}step(t,e){if(this.phase==="countdown"){this.countdown=Math.max(0,this.countdown-t);const n=4.2-this.countdown,i=this.lightsOn;if(this.lightsOn=Math.min(5,Math.floor(n/.7)),this.applyStartLights(),this.lightsOn>i&&Ze().countdown(!1),this.countdown<=0){const r=this.resuming;this.resuming=!1,this.phase="racing",this.lightsOn=0,this.applyStartLights(),Ze().countdown(!0);for(const a of this.cars)a.startDelay=0,a.stuck=0,a.lapStart=r?this.time:0;r?(this.control.onRestarted(),this.message="GREEN FLAG · RACE RESUMED",this.messageTimer=4):this.time=0}return}if(this.phase==="finished"&&(this.finishTimer+=t,!this.resultSent&&(this.player.retired||this.finishTimer>12||this.cars.every(n=>n.finished)))){this.resultSent=!0,this.onFinish(this.buildResult());return}if(!this.resultSent){if(this.phase==="suspended"){this.tickSuspension(t);return}if(this.time+=t,this.messageTimer=Math.max(0,this.messageTimer-t),this.messageTimer<=0&&(this.message=""),this.updateSafetyCar(t),this.updateProgresses(),this.historyClock+=t,this.historyClock>=.4){this.historyClock=0;for(const n of this.cars)n.history.push({t:this.time,progress:n.progress}),n.history.length>900&&n.history.shift()}for(const n of this.cars){if(n.startDelay>0){n.startDelay=Math.max(0,n.startDelay-t);continue}if(n.finished)continue;const i=this.resolver.resolve(n.phys.pos,n.hint);n.hint=i.index,n.lateral=i.lateral;const r=this.airFor(n);n.phys.draft=r.tow,n.phys.dirtyAir=r.dirty,!this.theme.wet&&!this.control.neutralised&&this.inDrsZone(i.index)&&this.cars.some(l=>{if(l===n||l.finished)return!1;const c=this.path.distTo(n.index,l.index);return c>0&&c<Math.max(8,n.phys.speed*1.1)})&&(n.phys.draft=Math.max(n.phys.draft,1));const a=this.controlCapFor(n,i.index);if(n.pitService>0)this.tickPitService(n,t);else{let o;n.isPlayer?(o={throttle:e.throttle,brake:e.brake,steer:Math.max(-1,Math.min(1,e.steer*this.steerSensitivity)),ers:e.ers,handbrake:e.handbrake},this.difficulty==="rookie"&&this.applyRookieAssist(n,i.index,o),this.playerPitAssist(n,i,o)):o=n.ai.update({path:this.path,phys:n.phys,index:n.index,lateral:i.lateral,progress:n.progress,playerProgress:this.player.progress,grip:this.tyreGripOf(n)*(this.theme.wet?.8:1),pit:this.aiPitTarget(n,i),speedLimit:a,noOvertake:!this.control.overtakingAllowed(i.index,this.path.count),launch:this.time<2.2,cars:this.cars.filter(v=>v.id!==n.id).map(v=>({progress:v.progress,lateral:v.lateral,speed:v.phys.speed}))},this.difficulty,t),this.time<1.2&&(o.throttle*=Math.min(1,.42+this.time*.55));const l=this.control.busy&&n.phys.speed>a,c=n.isPlayer&&this.penaltiesEnabled&&!this.control.neutralised;l&&!c&&(o.throttle=0,o.brake=Math.max(o.brake,Math.min(1,(n.phys.speed-a)/7+.2))),n.isPlayer&&this.policeYellow(n,l&&c,t),this.control.isBlue(n.id)&&n.phys.speed>14&&(o.throttle=Math.min(o.throttle,.7));const h=this.control.scPhase;(this.scActive&&h!=="in-lap"||h==="ending"&&n!==this.restartLeader)&&this.holdBehindSafetyCar(n,o);const d=n.isPlayer&&this.difficulty==="rookie"?1.06:1,f=this.tyreGripOf(n),g=n.phys.step(o,{...i,grip:Math.min(1.12,i.grip*d*f)},t),m=n.phys.topSpeed*m0(Oe[n.tyre],n.tyreWear);n.phys.speed>m&&n.phys.limitSpeed(m),this.applyPitLimit(n,i),this.wearTyres(n,t),this.tryPitStop(n,i),n.isPlayer&&(this.playerInPit=i.onPitLane,this.playerAtBox=i.onPitLane&&this.atPitBox(n,i.index),n.pitExit&&!yn(this.circuit.pitLane,i.index,this.path.count)&&(n.pitExit=!1)),this.handleWalls(n,t),this.trackCar(n,i.index,g),n.offTrack=g.offTrack,n.isPlayer&&this.applyTrackLimits(n,t),n.shake=Math.max(n.shake,g.wall?1:0,g.offTrack?.5:g.kerb?.28:0),n.phys.damage>=1&&this.retire(n),n.isPlayer||(this.tickReliability(n,t),n.phys.speed<1.2&&!n.finished&&!i.onPitLane&&this.time>4?n.stuck+=t*(this.queueHeld.get(n.id)??1):n.stuck=0,n.stuck>4&&(n.recoveries++,n.stuck=0,n.recoveries>=3||n.phys.damage>.85?this.retire(n):this.recoverCar(n)))}}this.resolveCarCollisions(),this.updateControl(t);for(const n of this.cars){if(n.finished)continue;const i=this.path.sample(n.index);n.phys.vel.x*i.tangent.x+n.phys.vel.z*i.tangent.z<-2&&n.phys.speed>3?n.wrongWay+=t:n.wrongWay=Math.max(0,n.wrongWay-t*3),n.visX=n.phys.pos.x,n.visZ=n.phys.pos.z;const a=this.path.nearest(n.phys.pos,n.index),l=this.path.sample(a.index).pos.y+this.path.bankHeight(a.index,a.lateral);n.visY+=(l-n.visY)*Math.min(1,t*20),n.visual.group.position.set(n.visX,n.visY,n.visZ),n.visual.group.rotation.order="YXZ",n.visual.group.rotation.set(0,n.phys.yaw,-this.path.bankAngleAt(a.index));const c=n.phys.wheelDistance/.37;for(const h of n.visual.wheelSpins)h.rotation.x=c;for(const h of n.visual.frontSteer)h.rotation.y=n.phys.steerSmooth*.42}this.timingClock+=t,this.timingClock>=2&&(this.timingClock=0,this.refreshTiming()),this.recordGhostTrace(t)}}inDrsZone(t){const e=this.path.count;for(const n of this.path.drsZones){const i=(n.end-n.start+e)%e;if((t-n.start+e)%e<=i)return!0}return!1}airFor(t){if(t.phys.speed<Ac)return{tow:0,dirty:0};let e=0,n=0;for(const i of this.cars){if(i===t||i.finished||i.phys.speed<Ac)continue;const r=this.path.distTo(t.index,i.index);if(r<1||r>wc)continue;const a=Math.abs(i.lateral-t.lateral);if(!(a>5)){if(r>=2.5){const o=(1-(r-2.5)/(wc-2.5))*Math.max(.25,1-a/5);e=Math.max(e,o)}if(r<9&&a<3.4){const o=(1-r/9)*(1-a/3.4)*1.15;n=Math.max(n,o)}}}return{tow:Math.min(1,e),dirty:Math.min(1,n)}}wearTyres(t,e){const n=Oe[t.tyre],i=Math.min(1,t.phys.speed/t.phys.maxSpeed),r=Math.abs(t.phys.steerSmooth)*i,a=.0035*n.wearRate*(.6+r*2.2+i*.5);t.tyreWear=Math.min(1,t.tyreWear+a*e)}aiWantsPit(t){if(t.isPlayer||t.stops>0)return!1;const e=Math.max(0,t.crossings-1);return e>=this.totalLaps-1?!1:e>=t.pitLap||t.tyreWear>.82}aiPitTarget(t,e){if(t.isPlayer)return null;const n=this.circuit.pitLane,i=this.path.count,r=n.fastLane,a=n.serviceLane;if(!yn(n,e.index,i)){t.pitExit=!1;const f=(n.entry-e.index+i)%i;return this.aiWantsPit(t)&&f<=fc?{targetSpeed:ki}:null}const l={offset:(n.entry+n.span-e.index+i)%i<Vo?0:r,targetSpeed:ki};if(t.pitExit)return l;if(!this.aiWantsPit(t))return null;if(!e.onPitLane)return(e.index-n.entry+i)%i>=fc?null:l;const c=ar(e.index,i,t.pitBox);if(c>this.bayHalf)return l;const h=Math.max(0,-c*this.path.spacing-1.5),d=Math.sqrt(2*6*h)+1;return{offset:a,targetSpeed:Math.min(ki,d)}}applyPitLimit(t,e){e.onPitLane&&t.phys.speed>ki&&t.phys.limitSpeed(ki)}get bayHalf(){return Math.max(3,Math.round(iv/this.path.spacing))}atPitBox(t,e){return Math.abs(ar(e,this.path.count,t.pitBox))<=this.bayHalf}playerPitAssist(t,e,n){if(t.pitService>0||t.pitExit||!e.onPitLane)return;const i=-ar(e.index,this.path.count,t.pitBox)*this.path.spacing;if(i<=0)return;const r=t.phys.speed;i<=r*r/(2*8)+1.5&&(n.throttle=0,n.ers=!1,n.brake=Math.max(n.brake,.9)),i<4&&r<2.5&&(t.phys.vel.set(0,0,0),t.phys.speed=0)}tryPitStop(t,e){if(!(!e.onPitLane||t.pitService>0)){if(!this.atPitBox(t,e.index)){t.pitArmed=!0;return}!t.pitArmed||t.phys.speed>1.2||(t.pitArmed=!1,t.pitService=tv,t.isPlayer&&Ze().pitStop())}}tickPitService(t,e){t.phys.vel.set(0,0,0),t.phys.speed=0,t.pitService=Math.max(0,t.pitService-e),t.pitService<=0&&(t.tyre=t.nextTyre,t.tyreWear=0,t.stops++,t.pitExit=!0,t.isPlayer?Ze().pitDone():t.nextTyre=this.aiNextTyre(t))}aiNextTyre(t){if(this.theme.wet)return"inter";const e=this.totalLaps-Math.max(0,t.crossings-1);return e>=4?"hard":e>=2?"medium":"soft"}tyreGripOf(t){const e=Oe[t.tyre];return p0(e,t.tyreWear)*f0(e,this.theme.wet)}applyRookieAssist(t,e,n){let i=0;for(let r=1;r<=10;r++){const a=this.path.sample(e+Math.round(r*12/this.path.spacing));i=Math.max(i,Math.abs(a.curvature))}if(i>.004){const r=Math.sqrt(22/i);t.phys.speed>r*1.08&&(n.brake=Math.max(n.brake,.22),n.throttle=0)}t.offTrack&&(n.throttle=Math.min(n.throttle,.75))}handleWalls(t,e){const n=this.path.nearest(t.phys.pos,t.hint),i=this.resolver.barrierOffsetAt(n.index)-Ta,r=Math.abs(n.lateral),a=this.path.sample(n.index),o=Math.sign(n.lateral)||1,l=r-i;if(l>0){t.phys.pos.x-=a.right.x*o*l,t.phys.pos.z-=a.right.z*o*l;const c=t.phys.vel.x*a.right.x+t.phys.vel.z*a.right.z;if(c*o>0){t.phys.vel.x-=a.right.x*c*1.25,t.phys.vel.z-=a.right.z*c*1.25;const h=Math.max(.45,1-(.3+Math.abs(c)*1.2)*e);t.phys.vel.multiplyScalar(h);const d=Math.abs(c);if(d>6){t.phys.addDamage(Math.max(0,d-6)/240);const f=a.right.x+a.right.z>=0?1:-1;t.phys.yawRate=Re.clamp(t.phys.yawRate+f*Math.min(.5,d*.02),-2.4,2.4)}t.shake=Math.min(1,t.shake+(t.isPlayer?Math.min(1,.35+Math.abs(c)*.14):.35)),t.isPlayer&&Ze().impact(.35+Math.abs(c)*.14),d>9&&this.control.notifyCollision(d,n.index)}}this.handlePitWall(t,n,e)}handlePitWall(t,e,n){const i=this.circuit.pitLane;if(!sv(i,e.index,this.path.count))return;const r=e.lateral-i.inner;if(Math.abs(r)>=Ta)return;const a=this.path.sample(e.index),o=r>=0?1:-1,l=i.inner+o*Ta-e.lateral;t.phys.pos.x+=a.right.x*l,t.phys.pos.z+=a.right.z*l;const c=t.phys.vel.x*a.right.x+t.phys.vel.z*a.right.z;if(c*o<0){t.phys.vel.x-=a.right.x*c*1.15,t.phys.vel.z-=a.right.z*c*1.15;const h=Math.max(.5,1-(.25+Math.abs(c)*1.1)*n);t.phys.vel.multiplyScalar(h),t.shake=Math.min(1,t.shake+(t.isPlayer?.35:.25)),t.isPlayer&&Ze().impact(.3+Math.abs(c)*.12)}}carCircles(t){const e=Math.sin(t.phys.yaw)*1.35,n=Math.cos(t.phys.yaw)*1.35;return[{x:t.phys.pos.x+e,z:t.phys.pos.z+n},{x:t.phys.pos.x-e,z:t.phys.pos.z-n}]}applyTrackLimits(t,e){if(!this.penaltiesEnabled||this.phase!=="racing"){t.offTimer=0,t.offProgress=null;return}if(t.limitsCooldown=Math.max(0,t.limitsCooldown-e),t.offTrack&&t.phys.speed>6){t.offTimer+=e,t.offProgress||(t.offProgress={progress:t.progress,place:t.position});return}if(t.offProgress&&t.offTimer>1.2){const n=t.offProgress.place-t.position,i=t.progress-t.offProgress.progress;n>0&&i>4e-4&&t.limitsCooldown<=0&&(t.penalty+=5,t.limitsCooldown=3,this.message=`${t.name} · 5s PENALTY · GAINED ADVANTAGE`,this.messageTimer=4)}t.offTimer=0,t.offProgress=null}gapAhead(t,e){const n=this.path.count;let i=(e-t+n)%n;return i>n/2&&(i-=n),i*this.path.spacing}leader(){let t=this.player;for(const e of this.cars)e.finished||e.progress>t.progress&&(t=e);return t}updateControl(t){for(const e of this.cars){if(e.finished){this.control.setBlue(e.id,!1);continue}let n=!1;for(const i of this.cars){if(i===e||i.finished||i.progress-e.progress<.9)continue;const r=this.gapAhead(e.index,i.index);if(r>-320&&r<-2){n=!0;break}}this.control.setBlue(e.id,n)}this.control.update(t,this.cars.map(e=>({id:e.id,index:e.index,speed:e.phys.speed,progress:e.progress,offTrack:e.offTrack,onTrack:!e.offTrack,inPit:e.isPlayer?this.playerInPit:yn(this.circuit.pitLane,e.index,this.path.count),retired:e.retired,finished:e.finished,damage:e.phys.damage})),{count:this.path.count,lapsLeft:this.totalLaps-Math.max(0,this.player.crossings-1),racing:this.phase==="racing",raceTime:this.time,spacing:this.path.spacing,queueFormed:this.queueFormed()});for(const e of this.control.takeEvents())e==="green"||e==="sc-ended"||(e.kind==="red-flag"?(this.message="RED FLAG · SLOW DOWN · RETURN TO PIT LANE",this.messageTimer=6,Ze().impact(.4)):e.kind==="vsc"&&(this.message=e.on?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":"VSC ENDED · GREEN",this.messageTimer=4));this.control.redSlowDone&&this.suspendRace(),!this.control.neutralised&&this.queueHeld.size&&this.queueHeld.clear(),this.policeOvertake(t)}controlCapFor(t,e){const n=t.phys.maxSpeed;return this.control.scPhase==="ending"&&t===this.restartLeader?(this.path.count-e)*this.path.spacing>260?n*.5:n:this.control.speedFactorAt(e,this.path.count)*n}queueFormed(){if(!this.scActive)return!1;const t=this.leader(),e=this.cars.filter(a=>!a.retired&&!a.finished&&a.progress>t.progress-.9&&!yn(this.circuit.pitLane,a.index,this.path.count)).sort((a,o)=>o.progress-a.progress);let n=this.scIndex,i=95,r=0;for(const a of e){if(a.offTrack||a.phys.speed<2)continue;const o=this.gapAhead(a.index,n);if(o>i||o<-12){r++;continue}n=a.index,i=70}return r<=1}policeYellow(t,e,n){if(!e||this.phase!=="racing"){t.yellowTime=0,this.control.zoneAt(t.index,this.path.count)||(t.yellowPenalised=!1);return}t.yellowTime+=n,t.yellowTime>.4&&this.messageTimer<1&&(this.message="YELLOW FLAG · LIFT",this.messageTimer=1.2),t.yellowTime>1.6&&!t.yellowPenalised&&(t.yellowPenalised=!0,t.penalty+=5,this.message=`${t.name} · 5s PENALTY · IGNORED YELLOW FLAG`,this.messageTimer=4)}policeOvertake(t){const e=this.player;if(!this.penaltiesEnabled||this.phase!=="racing"||e.finished){e.giveBack=null,e.lastPlace=e.position;return}if(e.giveBack)e.giveBack.timer-=t,e.position>=e.giveBack.place?(e.giveBack=null,this.message="POSITION RETURNED",this.messageTimer=2.5):e.giveBack.timer<=0&&(e.giveBack=null,e.penalty+=5,this.message=`${e.name} · 5s PENALTY · OVERTAKING UNDER FLAG`,this.messageTimer=4);else if(e.lastPlace>0&&e.position<e.lastPlace&&!this.control.overtakingAllowed(e.index,this.path.count)){const n=this.cars.find(r=>r.position===e.position+1);!n||n.retired||n.finished||n.phys.speed<6||yn(this.circuit.pitLane,n.index,this.path.count)||this.playerInPit||(e.giveBack={place:e.lastPlace,timer:8},this.message="NO OVERTAKING · GIVE THE POSITION BACK",this.messageTimer=5)}e.lastPlace=e.position}updateSafetyCar(t){const e=this.control;if(!this.scActive&&e.scPhase==="deploying"){const l=this.leader();this.scIndexF=l.index+Math.round(55/this.path.spacing),this.scIndex=this.path.wrap(Math.round(this.scIndexF)),this.scSpeed=Math.max(10,l.phys.speed*.45),this.scActive=!0,this.scLaneTimer=0,this.scVisual&&(this.scVisual.group.visible=!0),this.message="SAFETY CAR DEPLOYED · NO OVERTAKING",this.messageTimer=5}if(e.scPhase==="ending"){const l=this.leader();this.restartLeader=l;const c=this.path.count,h=this.endingPrev>=0&&this.endingPrev-l.index>c/2;this.endingPrev=l.index,(h||e.scTimer>45)&&(this.endSafetyCar(),this.message="GREEN FLAG · RACING",this.messageTimer=3);return}if(!this.scActive)return;let n=0;for(let l=1;l<=12;l++){const c=this.path.sample(this.scIndex+Math.round(l*8/this.path.spacing));n=Math.max(n,Math.abs(c.curvature))}const i=n>.002?Math.sqrt(15/n):99,r=e.scPhase==="in-lap"?Re.clamp(i,14,42):Re.clamp(i,12,28);this.scSpeed=Math.max(0,this.scSpeed+Math.max(-7*t,Math.min(3*t,r-this.scSpeed))),this.scIndexF+=this.scSpeed*t/this.path.spacing;const a=this.path.count;this.scIndexF=(this.scIndexF%a+a)%a,this.scIndex=this.path.wrap(Math.round(this.scIndexF));const o=this.path.sample(this.scIndex);if(this.scVisual){const l=this.scVisual.group;l.position.set(o.pos.x,o.pos.y+.02,o.pos.z),l.rotation.order="YXZ",l.rotation.set(0,Math.atan2(o.tangent.x,o.tangent.z),-this.path.bankAngleAt(this.scIndex));for(const c of this.scVisual.wheelSpins)c.rotation.x+=this.scSpeed*t/.37}if(e.scPhase==="deploying"&&e.scTimer>2.5&&e.markLeading(),e.scPhase==="in-lap"){this.scLaneTimer+=t;const l=this.gapAhead(this.scIndex,this.circuit.pitLane.entry);(this.scLaneTimer>.5&&l<=0&&l>-90||this.scLaneTimer>70)&&(this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.endingPrev=-1,e.scPulledIn(),this.message="SAFETY CAR IN · GREEN AT THE LINE",this.messageTimer=5)}}endSafetyCar(){this.scActive=!1,this.scIndexF=0,this.endingPrev=-1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scEnded()}holdBehindSafetyCar(t,e){const n=this.control.scPhase==="ending";if(t.offTrack){this.queueHeld.delete(t.id);return}let i=1/0,r=99;if(this.scActive){const l=this.gapAhead(t.index,this.scIndex);l>-8&&l<160&&(i=l)}for(const l of this.cars){if(l===t||l.finished||l.retired||l.offTrack||Math.abs(l.lateral-t.lateral)>5.5)continue;const c=this.gapAhead(t.index,l.index);c>1.5&&c<i&&(i=c,r=l.phys.speed)}if(!Number.isFinite(i))return;const a=t.phys.speed;i<22&&a<4?this.queueHeld.set(t.id,r>1.5?0:.35):this.queueHeld.delete(t.id);const o=n?7+a*.28:10+a*.5;if(i<o){const l=1-Math.max(0,i)/o;i<o*.55&&a>3?(e.throttle=0,e.brake=Math.max(e.brake,Math.min(1,.1+l*.95))):e.throttle=Math.min(e.throttle,.5)}i<3&&a>this.scSpeed+2&&!n&&t.phys.limitSpeed(Math.max(this.scSpeed,a-.07))}suspendRace(){if(this.phase==="racing"){this.phase="suspended",this.suspendedFor=0,this.resuming=!1,this.scActive=!1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scPhase="none",this.control.onRedStopped();for(const t of this.cars)if(!t.finished){if(!t.isPlayer&&t.phys.damage>.7){this.retire(t);continue}t.phys.halt(),t.phys.steerSmooth=0,t.stuck=0,t.incident=0,t.pitService=0,t.giveBack=null,t.phys.damage*=.25}this.playerInPit=!1,this.playerAtBox=!1,this.message="RED FLAG · RACE SUSPENDED · PICK YOUR TYRES (1-5)",this.messageTimer=8,Ze().impact(.6)}}tickSuspension(t){this.suspendedFor+=t;for(const e of this.cars)e.finished||e.phys.halt();this.suspendedFor>Rc&&!this.resuming&&this.gridRestart()}gridRestart(){const t=this.cars.filter(n=>!n.retired&&!n.finished).sort((n,i)=>i.progress-n.progress),e=Mo(this.path,10);t.forEach((n,i)=>{const r=e[Math.min(i,e.length-1)];n.phys.reset(r.pos,r.yaw),n.hint=r.index,n.index=r.index,n.lateral=0,n.crossings=Math.max(1,n.crossings),n.restartPending=!0,n.lapStart=this.time,n.sectors=[null,null,null],n.lapTrace=[],n.history=[{t:this.time,progress:n.progress}],n.pitService=0,n.pitExit=!1,n.pitArmed=!0,n.stuck=0,n.incident=0,n.offTimer=0,n.offProgress=null,n.giveBack=null,n.lastPlace=0,n.yellowTime=0,n.yellowPenalised=!1,n.tyre=n.isPlayer?n.nextTyre:this.aiNextTyre(n),n.tyreWear=0,n.isPlayer||(n.nextTyre=this.aiNextTyre(n),n.pitLap=1/0),n.visual.group.position.copy(r.pos),n.visual.group.rotation.set(0,r.yaw,0)}),this.playerInPit=!1,this.playerAtBox=!1,this.updatePositions(),this.refreshTiming(),this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.phase="countdown",this.resuming=!0,this.suspendedFor=0,this.countdown=4.2,this.lightsOn=0,this.applyStartLights(),this.message="RESTART · GRID FORMATION",this.messageTimer=4}tickReliability(t,e){if(this.phase!=="racing"||t.retired||!t.ai)return;const n=(1-t.ai.reliability)*.02*(1+t.phys.damage*6)*e;Math.random()<n&&(t.phys.addDamage(1),this.message=`${t.name} · MECHANICAL FAILURE`,this.messageTimer=4,this.control.forget(t.id))}retire(t){if(t.retired)return;t.retired=!0,t.finished=!0,t.finishTime=Number.POSITIVE_INFINITY,t.phys.vel.set(0,0,0),t.phys.speed=0,t.phys.yawRate=0;const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=e.lateral>=0?1:-1,r=this.path.halfWidth+3.4;t.phys.pos.set(n.pos.x+n.right.x*i*r,n.pos.y,n.pos.z+n.right.z*i*r),t.visual.group.position.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.control.forget(t.id),this.message=t.isPlayer?"RETIRED · DNF":`${t.name} · RETIRED`,this.messageTimer=4,t.isPlayer&&(this.phase="finished",this.finishTimer=0,this.resultSent=!1,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1))}setPenalties(t){this.penaltiesEnabled=t,t||(this.player.offTimer=0)}setCollisions(t){this.collisionsEnabled=t}setSteerSensitivity(t){this.steerSensitivity=Math.max(.3,Math.min(2,t))}resolveCarCollisions(){if(!this.collisionsEnabled)return;const e=1.24*2;for(let n=0;n<this.cars.length;n++){const i=this.cars[n];if(i.finished)continue;const r=yn(this.circuit.pitLane,i.index,this.path.count),a=this.carCircles(i);for(let o=n+1;o<this.cars.length;o++){const l=this.cars[o];if(l.finished)continue;const c=yn(this.circuit.pitLane,l.index,this.path.count);if(r||c)continue;const h=6.6,d=l.phys.pos.x-i.phys.pos.x,f=l.phys.pos.z-i.phys.pos.z;if(d*d+f*f>h*h)continue;const g=this.carCircles(l);let m=0,v=0,u=0,p=0,M=0;for(const Y of a)for(const B of g){const j=B.x-Y.x,X=B.z-Y.z,ut=j*j+X*X;if(ut<1e-6)continue;const et=Math.sqrt(ut),lt=e-et;lt>m&&(m=lt,v=j/et,u=X/et,p=(Y.x+B.x)*.5,M=(Y.z+B.z)*.5)}if(m<=0)continue;const x=m*.5;i.phys.pos.x-=v*x,i.phys.pos.z-=u*x,l.phys.pos.x+=v*x,l.phys.pos.z+=u*x;const b=l.phys.vel.x-i.phys.vel.x,P=l.phys.vel.z-i.phys.vel.z,T=b*v+P*u;if(T>=0)continue;const w=-T,C=(1+.1)*w/2,q=.18,_=(p-i.phys.pos.x)*q,E=(M-i.phys.pos.z)*q,z=(p-l.phys.pos.x)*q,D=(M-l.phys.pos.z)*q;i.phys.applyImpulse(-v*C,-u*C,_,E),l.phys.applyImpulse(v*C,u*C,z,D);const H=Math.max(0,w-6)**2/4e3;i.phys.addDamage(H),l.phys.addDamage(H),w>6&&(i.shake=Math.min(1,w/22),l.shake=Math.min(1,w/22),(i.isPlayer||l.isPlayer)&&(this.player.shake=Math.min(1,.3+w/18),Ze().impact(Math.min(1,.2+w/20))),this.control.notifyCollision(w,i.index))}}}trackCar(t,e,n){const i=this.path.count,r=t.index,a=e,o=(0-r+i)%i,l=(a-r+i)%i,c=l>i/2?l-i:l;if(t.progress+=c*this.path.spacing/this.path.length,l>0&&l<i/2&&o>0&&o<=l){if(t.restartPending)t.restartPending=!1,t.lapStart=this.time;else{if(t.crossings++,t.crossings>1){const d=this.time-t.lapStart;t.lastLap=d,(!t.bestLap||d<t.bestLap)&&(t.bestLap=d),t.isPlayer&&this.onPlayerLap(d,t)}t.lapStart=this.time,t.crossings>this.totalLaps&&(t.finished=!0,t.finishTime=this.time+t.penalty,t.isPlayer&&(this.phase="finished",this.finishTimer=0,t.visual.group.visible=!0,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.message="CHEQUERED FLAG",this.messageTimer=6))}t.sectors=[null,null,null],t.lapTrace=[],t.traceClock=0}for(let d=0;d<2;d++){const g=(Math.floor((d+1)*i/3)-r+i)%i,m=(a-r+i)%i;m>0&&m<i/2&&g>0&&g<=m&&(t.sectors[d]=this.time-t.lapStart)}t.index=a,this.updatePositions()}onPlayerLap(t,e){if(this.mode==="time"){const n=this.ghostTimeMs;(!n||t*1e3<n)&&e.lapTrace.length>8&&(K0(this.trackName,e.lapTrace),this.ghostTimeMs=t*1e3,this.storedGhostFrames=e.lapTrace)}e.sectors[2]=t}recordGhostTrace(t){if(this.mode!=="time"||this.phase!=="racing")return;const e=this.player;if(e.finished||(e.traceClock+=t,e.traceClock<.04))return;e.traceClock=0;const n=this.path.sample(e.index);e.lapTrace.push({t:this.time-e.lapStart,x:e.phys.pos.x,y:n.pos.y,z:e.phys.pos.z,yaw:e.phys.yaw}),e.lapTrace.length>4e3&&e.lapTrace.shift()}updateGhost(){if(!this.ghostVisual)return;const t=this.storedGhostFrames;if(!t||t.length<2||this.phase!=="racing"){this.ghostVisual.group.visible=!1;return}const e=this.time-this.player.lapStart;if(e>t[t.length-1].t+.1){this.ghostVisual.group.visible=!1;return}let n=0,i=t.length-1;for(;n<i-1;){const c=n+i>>1;t[c].t<=e?n=c:i=c}const r=t[n],a=t[i],o=Math.max(0,Math.min(1,(e-r.t)/Math.max(.001,a.t-r.t)));let l=a.yaw-r.yaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.ghostVisual.group.position.set(r.x+(a.x-r.x)*o,r.y+(a.y-r.y)*o,r.z+(a.z-r.z)*o),this.ghostVisual.group.rotation.y=r.yaw+l*o,this.ghostVisual.group.visible=!0}updateProgresses(){this.updatePositions()}updatePositions(){[...this.cars].sort((e,n)=>e.retired&&n.retired?n.progress-e.progress:e.retired?1:n.retired?-1:e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress).forEach((e,n)=>{e.position=n+1})}resetPlayer(){const t=this.player,e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=Re.clamp(e.lateral,-this.path.halfWidth*.6,this.path.halfWidth*.6),r=new I(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i);t.phys.reset(r,Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index,t.shake=0,this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}recoverCar(t){const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=Re.clamp(e.lateral,-this.path.halfWidth*.5,this.path.halfWidth*.5);t.phys.reset(new I(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i),Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index}hudFlagState(){var r;const t=this.control,e=this.player;if(t.flag!=="yellow"&&t.flag!=="double-yellow")return{flag:t.flag,sector:1};if(t.neutralised)return{flag:t.flag,sector:((r=t.zones[0])==null?void 0:r.sector)??1};const n=Math.round(300/this.path.spacing),i=t.zoneAt(e.index,this.path.count)??t.zoneAt(e.index+n,this.path.count);return i?{flag:i.level,sector:i.sector}:{flag:"green",sector:1}}getHudState(){const t=this.player,e=this.hudFlagState(),n=t.bestLap??(this.ghostTimeMs?this.ghostTimeMs/1e3:null);return{position:t.position,total:this.cars.length,lap:Math.min(this.totalLaps,Math.max(1,t.crossings)),totalLaps:this.totalLaps,lapTime:this.phase==="countdown"?0:this.time-t.lapStart,bestLap:n,lastLap:t.lastLap,speed:t.phys.speed*3.6,gear:t.phys.gear,ers:t.phys.boost,boostActive:t.phys.boostActive,countdown:this.countdown,lightsOn:this.lightsOn,phase:this.phase,offTrack:t.offTrack,penalty:t.penalty,flag:e.flag,flagSector:e.sector,redCountdown:this.phase==="suspended"?Math.max(0,Rc-this.suspendedFor):0,scActive:this.scActive,scPhase:this.control.scPhase,blueFlag:this.control.isBlue(this.player.id),raceMessage:this.message,limitsWarning:this.phase==="racing"&&t.offTrack&&t.offTimer>.9,tow:t.phys.draft,dirtyAir:t.phys.dirtyAir,wrongWay:t.wrongWay>.55,sectors:t.sectors,tyre:Oe[t.tyre],nextTyre:Oe[t.nextTyre],timing:this.timing,showTiming:this.showTiming,tyreWear:t.tyreWear,stops:t.stops,pitMessage:t.pitService>0?`FITTING ${Oe[t.nextTyre].label} · ${t.pitService.toFixed(1)}`:this.playerAtBox?"STOP IN BOX":this.playerInPit?`PIT LANE · LIMITER ${Math.round(ki*3.6)}`:"",pit:{inLane:this.playerInPit,atBox:this.playerAtBox,serving:t.pitService>0,box:t.pitSlot+1,toBox:this.playerInPit?Math.max(0,-ar(t.index,this.path.count,t.pitBox)*this.path.spacing):0},cars:this.cars.map(i=>({x:i.visX,z:i.visZ,yaw:i.phys.yaw,color:i.color,isPlayer:i.isPlayer})),message:this.phase==="finished"?this.player.retired?"RETIRED · DNF":"CHEQUERED FLAG · FIELD FINISHING":this.message||(this.mode==="time"?n?`GHOST ${_i(n)}`:"NO GHOST YET":"")}}buildResult(){const t=this.cars.map(a=>({car:a,totalTime:a.retired?Number.POSITIVE_INFINITY:a.finished?a.finishTime:this.projectFinish(a)+a.penalty})).sort((a,o)=>a.car.retired!==o.car.retired?a.car.retired?1:-1:a.totalTime!==o.totalTime?a.totalTime-o.totalTime:o.car.progress-a.car.progress),e=new Map([...t].sort((a,o)=>{if(a.car.retired!==o.car.retired)return a.car.retired?1:-1;const l=a.totalTime-a.car.penalty,c=o.totalTime-o.car.penalty;return l!==c?l-c:o.car.progress-a.car.progress}).map(({car:a},o)=>[a,o+1])),n=t.map(({car:a,totalTime:o},l)=>({name:a.name,team:a.team,number:a.number,isPlayer:a.isPlayer,position:l+1,positionBeforePenalty:e.get(a)??l+1,laps:Math.max(0,a.crossings-1),bestLap:a.bestLap,totalTime:a.retired?null:o,finished:a.finished&&!a.retired,penalty:a.penalty,retired:a.retired}));let i=null;for(const a of this.cars)a.bestLap&&(!i||a.bestLap<i.time)&&(i={name:a.name,time:a.bestLap});const r=this.player;return r.bestLap&&$0(this.trackName,r.bestLap*1e3),{trackId:this.trackName.toLowerCase().replace(/\s+/g,"-"),trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:n,bestLap:r.bestLap,fastestLap:i,playerFinished:r.finished&&!r.retired}}setPaused(t){Ze().setPaused(t)}setBriefing(t){this.briefing=t,this.acc=0,Ze().setPaused(t)}setStartTyre(t){this.phase==="countdown"&&(this.player.tyre=t,this.player.tyreWear=0)}projectFinish(t){const e=Math.max(0,this.totalLaps-t.progress)*this.path.length,n=t.lastLap?this.path.length/t.lastLap:Math.max(20,t.phys.speed);return this.time+e/Math.max(15,n)}gapTo(t,e){const n=(t.progress-e.progress)*this.path.length;if(n<=.5)return 0;const i=t.history;for(let a=i.length-1;a>0;a--){const o=i[a-1],l=i[a];if(o.progress<=e.progress&&e.progress<=l.progress){const c=(e.progress-o.progress)/Math.max(1e-9,l.progress-o.progress);return Math.max(0,this.time-(o.t+(l.t-o.t)*c))}}const r=t.lastLap?this.path.length/t.lastLap:Math.max(15,t.phys.speed);return n/Math.max(15,r)}refreshTiming(){const t=[...this.cars].sort((e,n)=>e.position-n.position);this.timing=t.map((e,n)=>{const i=n>0?t[n-1]:null;let r=null,a=0;if(i){const o=(i.progress-e.progress)*this.path.length;a=Math.max(0,Math.floor(o/this.path.length)),a||(r=this.gapTo(i,e))}return{position:e.position,name:e.name,number:e.number,isPlayer:e.isPlayer,gap:r,lapped:a,lastLap:e.lastLap,bestLap:e.bestLap,tyre:e.tyre,stops:e.stops,penalty:e.penalty}})}dispose(){var t,e;Ze().setActive(!1),this.circuit.dispose();for(const n of this.cars)n.visual.dispose();(t=this.ghostVisual)==null||t.dispose(),(e=this.rain)==null||e.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose(),this.scene.clear()}setAspect(t){this.cameraRig.setAspect(t)}}function Fv(s){return s==="time"?"TIME TRIAL":s==="championship"?"CHAMPIONSHIP":"QUICK RACE"}class kv{constructor(){L(this,"renderer");L(this,"input",new e0);L(this,"ui");L(this,"hud");L(this,"garage");L(this,"race",null);L(this,"livery");L(this,"settings");L(this,"graphics");L(this,"raceRules");L(this,"difficulty");L(this,"keybinds");L(this,"controlsOpen",!1);L(this,"savedTracks");L(this,"selectedTrack",qi[0]);L(this,"setupTrack",qi[0]);L(this,"setupMode","quick");L(this,"champ",null);L(this,"paused",!1);L(this,"resultsOpen",!1);L(this,"briefingOpen",!1);L(this,"last",performance.now());L(this,"tick",t=>{const e=Math.min(.06,Math.max(1e-4,(t-this.last)/1e3));if(this.last=t,this.input.consume("KeyP")&&this.cycleResolution(),this.input.consume("KeyM")){const n=Ze().toggleMute()?"SOUND OFF":"SOUND ON";this.race?this.hud.toast(n):this.ui.toast(n)}this.input.consume("Escape")&&!this.controlsOpen&&this.togglePause(),this.race?(this.paused||this.race.update(e,this.input),this.hud.update(this.race.getHudState()),this.hud.tickToast(e),this.renderer.render(this.race.scene,this.race.cameraRig.camera)):(this.garage.update(e),this.renderer.render(this.garage.scene,this.garage.camera)),this.input.endFrame(),requestAnimationFrame(this.tick)});const t=document.querySelector("#game"),e=document.querySelector("#ui"),n=document.querySelector("#hud");if(!t||!e||!n)throw new Error("Missing DOM roots");this.graphics=q0(),this.renderer=new Zg(t,this.graphics.res),this.applyCrt(),this.ui=new Hi(e),this.hud=new T0(n),this.input.attach(),this.livery=B0(),this.settings=G0(),this.raceRules=Y0(),this.difficulty=H0(),this.keybinds=W0(),this.input.setKeybinds(this.keybinds),this.hud.setControls(this.keybinds),this.savedTracks=k0(),this.champ=x0(),this.garage=new F0(this.livery),this.updateAspect(),window.addEventListener("resize",()=>{this.renderer.resize(),this.updateAspect()}),this.showHome(),requestAnimationFrame(this.tick)}updateAspect(){var e;const t=this.renderer.width/this.renderer.height;this.garage.setAspect(t),(e=this.race)==null||e.setAspect(t)}applyCrt(){var t;(t=document.querySelector("#scanlines"))==null||t.classList.toggle("hidden",!this.graphics.crt)}showSettings(){this.disposeRace(),this.ui.settings({graphics:this.graphics,onChange:t=>{var n;const e=t.res!==this.graphics.res;this.graphics=t,rr(t),e&&(this.renderer.setResolution(t.res),this.updateAspect()),this.applyCrt(),(n=this.race)==null||n.setSteerSensitivity(t.steer)},onSteer:t=>{var e;this.graphics={...this.graphics,steer:t},rr(this.graphics),(e=this.race)==null||e.setSteerSensitivity(t)},onBack:()=>this.showHome()})}cycleResolution(){const t=this.renderer.cycleResolution();this.graphics={...this.graphics,res:t},rr(this.graphics),this.updateAspect();const e=`RENDER ${t} PX`;this.race?this.hud.toast(e):this.ui.toast(e)}disposeRace(){this.race&&(this.race.dispose(),this.race=null),this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.controlsOpen=!1,this.briefingOpen=!1}customDefs(){return this.savedTracks.map(t=>({id:t.id,name:t.name,points:t.points,elevation:.55,builtin:!1,banking:t.banking}))}showHome(){this.disposeRace(),this.ui.clear(),this.garage.setLivery(this.livery),this.ui.home({livery:this.livery,savedCount:this.savedTracks.length,onRace:()=>this.startRace(this.selectedTrack,"quick"),onCircuits:()=>this.showTracks("quick"),onTime:()=>this.showTracks("time"),onChamp:()=>this.openChampionship(),onGarage:()=>this.showGarage("home"),onDraw:()=>this.showDraw(),onSettings:()=>this.showSettings()})}showTracks(t){this.disposeRace(),this.ui.tracks({mode:t,presets:qi,customs:this.savedTracks,onPick:e=>{this.selectedTrack=e,this.showSetup(e,t)},onBack:()=>this.showHome(),onDelete:e=>{const n=this.savedTracks.find(i=>i.id===e);n&&window.confirm(`Delete "${n.name}"?`)&&(this.savedTracks=this.savedTracks.filter(i=>i.id!==e),ya(this.savedTracks),this.showTracks(t))},onDraw:()=>this.showDraw(),onExport:()=>this.exportTracks(),onImport:e=>this.importTracks(e,t)})}showSetup(t,e){this.disposeRace(),this.setupTrack=t,this.setupMode=e,this.ui.setup({track:t,mode:e,settings:this.settings,difficulty:this.difficulty,livery:this.livery,bestLap:uc(t.name),onChange:(n,i)=>{this.settings=n,this.difficulty=i,hc(n),V0(i)},onStart:()=>this.startRace(t,e),onBack:()=>{e==="championship"&&this.champ?this.showChampionship():this.showTracks(e)},onGarage:()=>this.showGarage("setup"),onControls:()=>this.showControls("setup")})}startRace(t,e){var r;this.ui.clear(),(r=this.race)==null||r.dispose(),this.race=null,this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.setupTrack=t,this.setupMode=e,this.selectedTrack=t;const n=e==="time"?Z0(t.name):null;this.race=new Ov({trackDef:t,settings:this.settings,livery:this.livery,mode:e,difficulty:this.difficulty,ghostFrames:n,ghostTimeMs:uc(t.name),penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,onFinish:a=>this.onRaceFinish(a)}),this.race.setAspect(this.renderer.width/this.renderer.height),this.race.setSteerSensitivity(this.graphics.steer),this.race.setPaused(!1),this.hud.setTrack(this.race.path,t.name,Fv(e),`${Aa[this.difficulty]} · ${Ra[this.settings.theme]}`),this.hud.setControls(this.keybinds),this.hud.hide();const i=this.race;this.briefingOpen=!0,i.setBriefing(!0),this.ui.briefing({track:t,trackLength:i.path.length,mode:e,weather:this.settings.theme,laps:this.settings.laps,difficulty:this.difficulty,tyre:i.player.tyre,onTyre:a=>{this.settings={...this.settings,tyre:a},hc(this.settings),i.setStartTyre(a)},onStart:()=>{this.briefingOpen=!1,i.setBriefing(!1),this.ui.clear(),this.hud.show()},onQuit:()=>{this.briefingOpen=!1,this.showHome()}})}onRaceFinish(t){var n;this.paused=!0,(n=this.race)==null||n.setPaused(!0),this.resultsOpen=!0,t.mode==="championship"&&(this.champ||(this.champ=_a(this.customDefs(),this.livery)),this.champ=v0(this.champ,t.standings.map(i=>({name:i.name,team:i.team,position:i.position,isPlayer:i.isPlayer}))),xa(this.champ));const e=this.champ;this.ui.results({result:t,championship:t.mode==="championship",roundInfo:t.mode==="championship"&&e?{round:Math.max(0,e.round-1),total:e.season.length}:void 0,drivers:t.mode==="championship"&&e?nc(e):void 0,onRestart:()=>this.startRace(this.setupTrack,this.setupMode),onMenu:()=>this.showHome(),onContinue:()=>{t.mode==="championship"?this.showChampionship():this.showHome()}})}togglePause(){!this.race||this.resultsOpen||this.briefingOpen||(this.paused=!this.paused,this.controlsOpen=!1,this.race.setPaused(this.paused),this.paused?this.showPause():this.ui.clear())}showPause(){this.race&&this.ui.pause({penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,steer:this.graphics.steer,onSteer:t=>{var e;this.graphics={...this.graphics,steer:t},rr(this.graphics),(e=this.race)==null||e.setSteerSensitivity(t)},onPenalties:t=>{var e;this.raceRules={...this.raceRules,penalties:t},dc(this.raceRules),(e=this.race)==null||e.setPenalties(t)},onCollisions:t=>{var e;this.raceRules={...this.raceRules,collisions:t},dc(this.raceRules),(e=this.race)==null||e.setCollisions(t)},onResume:()=>this.togglePause(),onControls:()=>this.showControls("pause"),onRestart:()=>this.startRace(this.setupTrack,this.setupMode),onQuit:()=>this.showHome()})}showControls(t){this.controlsOpen=!0,this.ui.controls({keybinds:this.keybinds,onChange:e=>{this.keybinds=e,this.input.setKeybinds(e),this.hud.setControls(e),X0(e)},onBack:()=>{this.controlsOpen=!1,t==="setup"?this.showSetup(this.setupTrack,this.setupMode):this.paused?this.showPause():this.showHome()}})}showGarage(t){this.ui.garage({livery:this.livery,onChange:e=>{this.livery=e,z0(e),this.garage.setLivery(e)},onBack:()=>{t==="setup"?this.showSetup(this.setupTrack,this.setupMode):this.showHome()}})}showDraw(){this.disposeRace(),this.ui.draw({onSave:t=>{const e={id:t.id,name:t.name,points:t.points,width:this.settings.width,kerb:this.settings.kerb,updated:Date.now(),banking:t.banking};this.savedTracks=[...this.savedTracks.filter(n=>n.id!==e.id),e],ya(this.savedTracks),this.ui.toast(`Saved "${e.name}"`),this.showSetup(t,"quick")},onCancel:()=>this.showTracks("quick")})}exportTracks(){const t=JSON.stringify(this.savedTracks,null,2),e=new Blob([t],{type:"application/json"}),n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download="apex-pixels-circuits.json",i.click(),URL.revokeObjectURL(n),this.ui.toast("Exported circuits JSON")}importTracks(t,e){const n=new FileReader;n.onload=()=>{try{const i=JSON.parse(String(n.result)),r=Array.isArray(i)?i:i.tracks;if(!Array.isArray(r))throw new Error("invalid");const a=[];for(const o of r){const l=Array.isArray(o.points)?o.points:null;if(!l)continue;const c=l.filter(h=>!!h&&typeof h.x=="number"&&typeof h.z=="number").map(h=>({x:h.x,z:h.z}));c.length<12||a.push({id:`import-${Date.now().toString(36)}-${a.length}`,name:String(o.name??"Imported Circuit").slice(0,28),points:c,width:Number(o.width)||this.settings.width,kerb:o.kerb||this.settings.kerb,updated:Date.now(),banking:Array.isArray(o.banking)?o.banking.map(h=>Number(h)||0):void 0})}if(!a.length){this.ui.toast("No valid circuits found");return}this.savedTracks=[...a,...this.savedTracks],ya(this.savedTracks),this.ui.toast(`Imported ${a.length} circuit(s)`),this.showTracks(e)}catch{this.ui.toast("Invalid JSON file")}},n.readAsText(t)}openChampionship(){this.champ||(this.champ=_a(this.customDefs(),this.livery),xa(this.champ)),this.showChampionship()}showChampionship(){this.disposeRace();const t=this.champ;if(!t){this.showHome();return}this.garage.setLivery(this.livery);const e=t.complete?null:t.season[t.round]??null;this.ui.championship({state:t,drivers:nc(t),constructors:_0(t),nextTrack:e,complete:t.complete,onStart:()=>{e&&this.showSetup(e,"championship")},onReset:()=>{window.confirm("Start a brand new season? Current standings will be erased.")&&(this.champ=_a(this.customDefs(),this.livery),xa(this.champ),this.showChampionship())},onBack:()=>this.showHome()})}}new kv;
