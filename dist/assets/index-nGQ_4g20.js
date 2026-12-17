var nd=Object.defineProperty;var id=(s,t,e)=>t in s?nd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var L=(s,t,e)=>id(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const $s={res:"426x240",crt:!0,steer:1},er={penalties:!0,collisions:!0},fi={master:.8,engine:.8,environment:.7,effects:.8,muted:!1},Rs={enabled:!0,deadzone:.14,sensitivity:1},$o={throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",handbrake:"ShiftLeft",ers:"Space"},Qn={teamName:"Pixel Racing",driverName:"YOU",number:"07",primary:"#e63b2e",secondary:"#101018",accent:"#ffd447",pattern:"stripes"},Hn={width:18,kerb:"redwhite",laps:3,theme:"daylight",tyre:"medium",grid:10},Yr={rookie:"ROOKIE",pro:"PRO",ace:"ACE"},Kr={daylight:"DAYLIGHT GP",sunset:"SUNSET DESERT",night:"NIGHT STREET",wet:"WET RAIN"},yl={redwhite:"RED / WHITE",bluewhite:"BLUE / WHITE",yellowblack:"YELLOW / BLACK"},sd={stripes:"CLASSIC STRIPES",swoop:"SIDEPOD SWOOP",twotone:"TWO-TONE SPLIT",block:"RETRO BLOCK"};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xo="169",ad=0,Ml=1,rd=2,oh=1,od=2,Gn=3,ci=0,Je=1,Ie=2,li=0,Ji=1,Sl=2,El=3,bl=4,ld=5,Si=100,cd=101,hd=102,dd=103,ud=104,fd=200,pd=201,md=202,gd=203,Zr=204,jr=205,vd=206,xd=207,_d=208,yd=209,Md=210,Sd=211,Ed=212,bd=213,Td=214,Jr=0,Qr=1,to=2,es=3,eo=4,no=5,io=6,so=7,Yo=0,Ad=1,wd=2,Wn=0,Rd=1,Cd=2,Ld=3,Pd=4,Id=5,Dd=6,Nd=7,lh=300,ns=301,is=302,ao=303,ro=304,$a=306,Os=1e3,Cn=1001,oo=1002,we=1003,Ud=1004,Xs=1005,Mn=1006,nr=1007,bi=1008,$n=1009,ch=1010,hh=1011,Fs=1012,Ko=1013,Ci=1014,Ln=1015,Bs=1016,Zo=1017,jo=1018,ss=1020,dh=35902,uh=1021,fh=1022,En=1023,ph=1024,mh=1025,Qi=1026,as=1027,Jo=1028,Qo=1029,gh=1030,tl=1031,el=1033,Ta=33776,Aa=33777,wa=33778,Ra=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37808,vo=37809,xo=37810,_o=37811,yo=37812,Mo=37813,So=37814,Eo=37815,bo=37816,To=37817,Ao=37818,wo=37819,Ro=37820,Co=37821,Ca=36492,Lo=36494,Po=36495,vh=36283,Io=36284,Do=36285,No=36286,Od=3200,Fd=3201,xh=0,kd=1,ri="",dn="srgb",Xn="srgb-linear",nl="display-p3",Xa="display-p3-linear",Fa="linear",ye="srgb",ka="rec709",Ba="p3",Di=7680,Tl=519,Bd=512,zd=513,Gd=514,_h=515,Hd=516,Vd=517,Wd=518,qd=519,Al=35044,wl="300 es",Vn=2e3,za=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rl=1234567;const Ls=Math.PI/180,ks=180/Math.PI;function ls(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ze(s,t,e){return Math.max(t,Math.min(e,s))}function il(s,t){return(s%t+t)%t}function $d(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Xd(s,t,e){return s!==t?(e-s)/(t-s):0}function Ps(s,t,e){return(1-e)*s+e*t}function Yd(s,t,e,n){return Ps(s,t,1-Math.exp(-e*n))}function Kd(s,t=1){return t-Math.abs(il(s,t*2)-t)}function Zd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function jd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Jd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Qd(s,t){return s+Math.random()*(t-s)}function tu(s){return s*(.5-Math.random())}function eu(s){s!==void 0&&(Rl=s);let t=Rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nu(s){return s*Ls}function iu(s){return s*ks}function su(s){return(s&s-1)===0&&s!==0}function au(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ru(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ou(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),h=r((t+n)/2),d=a((t-n)/2),u=r((t-n)/2),g=a((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*g,o*c);break;case"YXY":s.set(l*g,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*g,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ki(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ee={DEG2RAD:Ls,RAD2DEG:ks,generateUUID:ls,clamp:ze,euclideanModulo:il,mapLinear:$d,inverseLerp:Xd,lerp:Ps,damp:Yd,pingpong:Kd,smoothstep:Zd,smootherstep:jd,randInt:Jd,randFloat:Qd,randFloatSpread:tu,seededRandom:eu,degToRad:nu,radToDeg:iu,isPowerOfTwo:su,ceilPowerOfTwo:au,floorPowerOfTwo:ru,setQuaternionFromProperEuler:ou,normalize:Ze,denormalize:Ki};class ne{constructor(t=0,e=0){ne.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,a,r,o,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],g=n[5],p=n[8],v=i[0],f=i[3],m=i[6],y=i[1],_=i[4],b=i[7],R=i[2],A=i[5],T=i[8];return a[0]=r*v+o*y+l*R,a[3]=r*f+o*_+l*A,a[6]=r*m+o*b+l*T,a[1]=c*v+h*y+d*R,a[4]=c*f+h*_+d*A,a[7]=c*m+h*b+d*T,a[2]=u*v+g*y+p*R,a[5]=u*f+g*_+p*A,a[8]=u*m+g*b+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*a,g=c*a-r*l,p=e*d+n*u+i*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*a-o*e)*v,t[6]=g*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ir.makeScale(t,e)),this}rotate(t){return this.premultiply(ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ir=new Jt;function yh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ga(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lu(){const s=Ga("canvas");return s.style.display="block",s}const Cl={};function La(s){s in Cl||(Cl[s]=!0,console.warn(s))}function cu(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function hu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function du(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ll=new Jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Pl=new Jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_s={[Xn]:{transfer:Fa,primaries:ka,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[dn]:{transfer:ye,primaries:ka,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Xa]:{transfer:Fa,primaries:Ba,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Pl),fromReference:s=>s.applyMatrix3(Ll)},[nl]:{transfer:ye,primaries:Ba,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Pl),fromReference:s=>s.applyMatrix3(Ll).convertLinearToSRGB()}},uu=new Set([Xn,Xa]),he={enabled:!0,_workingColorSpace:Xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!uu.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=_s[t].toReference,i=_s[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return _s[s].primaries},getTransfer:function(s){return s===ri?Fa:_s[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(_s[t].luminanceCoefficients)}};function ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ni;class fu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=Ga("canvas")),Ni.width=t.width,Ni.height=t.height;const n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ga("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=ts(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pu=0;class Mh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(ar(i[r].image)):a.push(ar(i[r]))}else a=ar(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function ar(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mu=0;class qe extends os{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=Cn,i=Cn,a=Mn,r=bi,o=En,l=$n,c=qe.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=ls(),this.name="",this.source=new Mh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=lh;qe.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],g=l[5],p=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+f)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,b=(g+1)/2,R=(m+1)/2,A=(h+u)/4,T=(d+v)/4,P=(p+f)/4;return _>b&&_>R?_<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(_),i=A/n,a=T/n):b>R?b<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),n=A/i,a=P/i):R<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(R),n=T/a,i=P/a),this.set(n,i,a,e),this}let y=Math.sqrt((f-p)*(f-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(f-p)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gu extends os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new qe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Mh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends gu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Sh extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=we,this.minFilter=we,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vu extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=we,this.minFilter=we,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=a[r+0],g=a[r+1],p=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=g,t[e+2]=p,t[e+3]=v;return}if(d!==v||l!==u||c!==g||h!==p){let f=1-o;const m=l*u+c*g+h*p+d*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const R=Math.sqrt(_),A=Math.atan2(R,m*y);f=Math.sin(f*A)/R,o=Math.sin(o*A)/R}const b=o*y;if(l=l*f+u*b,c=c*f+g*b,h=h*f+p*b,d=d*f+v*b,f===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=a[r],u=a[r+1],g=a[r+2],p=a[r+3];return t[e]=o*p+h*d+l*g-c*u,t[e+1]=l*p+h*u+c*d-o*g,t[e+2]=c*p+h*g+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(a/2),u=l(n/2),g=l(i/2),p=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*g*p,this._y=c*g*d-u*h*p,this._z=c*h*p+u*g*d,this._w=c*h*d-u*g*p;break;case"YXZ":this._x=u*h*d+c*g*p,this._y=c*g*d-u*h*p,this._z=c*h*p-u*g*d,this._w=c*h*d+u*g*p;break;case"ZXY":this._x=u*h*d-c*g*p,this._y=c*g*d+u*h*p,this._z=c*h*p+u*g*d,this._w=c*h*d-u*g*p;break;case"ZYX":this._x=u*h*d-c*g*p,this._y=c*g*d+u*h*p,this._z=c*h*p-u*g*d,this._w=c*h*d+u*g*p;break;case"YZX":this._x=u*h*d+c*g*p,this._y=c*g*d+u*h*p,this._z=c*h*p-u*g*d,this._w=c*h*d-u*g*p;break;case"XZY":this._x=u*h*d-c*g*p,this._y=c*g*d-u*h*p,this._z=c*h*p+u*g*d,this._w=c*h*d+u*g*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(a-c)*g,this._z=(r-i)*g}else if(n>o&&n>d){const g=2*Math.sqrt(1+n-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(i+r)/g,this._z=(a+c)/g}else if(o>d){const g=2*Math.sqrt(1+o-n-d);this._w=(a-c)/g,this._x=(i+r)/g,this._y=.25*g,this._z=(l+h)/g}else{const g=2*Math.sqrt(1+d-n-o);this._w=(r-i)/g,this._x=(a+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-e;return this._w=g*r+e*this._w,this._x=g*n+e*this._x,this._y=g*i+e*this._y,this._z=g*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Il.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),d=2*(a*n-r*e);return this.x=e+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=i+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rr.copy(this).projectOnVector(t),this.sub(rr)}reflect(t){return this.sub(rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rr=new D,Il=new zs;class Pi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,vn):vn.fromBufferAttribute(a,r),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),Ks.subVectors(this.max,ys),Ui.subVectors(t.a,ys),Oi.subVectors(t.b,ys),Fi.subVectors(t.c,ys),ti.subVectors(Oi,Ui),ei.subVectors(Fi,Oi),pi.subVectors(Ui,Fi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-pi.z,pi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,pi.z,0,-pi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-pi.y,pi.x,0];return!or(e,Ui,Oi,Fi,Ks)||(e=[1,0,0,0,1,0,0,0,1],!or(e,Ui,Oi,Fi,Ks))?!1:(Zs.crossVectors(ti,ei),e=[Zs.x,Zs.y,Zs.z],or(e,Ui,Oi,Fi,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new D,new D,new D,new D,new D,new D,new D,new D],vn=new D,Ys=new Pi,Ui=new D,Oi=new D,Fi=new D,ti=new D,ei=new D,pi=new D,ys=new D,Ks=new D,Zs=new D,mi=new D;function or(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){mi.fromArray(s,a);const o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const xu=new Pi,Ms=new D,lr=new D;class cs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xu.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(lr)),this.expandByPoint(Ms.copy(t.center).sub(lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new D,cr=new D,js=new D,ni=new D,hr=new D,Js=new D,dr=new D;class Eh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){cr.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(cr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(js),o=ni.dot(this.direction),l=-ni.dot(js),c=ni.lengthSq(),h=Math.abs(1-r*r);let d,u,g,p;if(h>0)if(d=r*l-o,u=r*o-l,p=a*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,g=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),g=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),g=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),g=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-a,-l),a),g=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),g=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),g=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(cr).addScaledVector(js,u),g}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,a){hr.subVectors(e,t),Js.subVectors(n,t),dr.crossVectors(hr,Js);let r=this.direction.dot(dr),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ni.subVectors(this.origin,t);const l=o*this.direction.dot(Js.crossVectors(ni,Js));if(l<0)return null;const c=o*this.direction.dot(hr.cross(ni));if(c<0||l+c>r)return null;const h=-o*ni.dot(dr);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,a,r,o,l,c,h,d,u,g,p,v,f){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,d,u,g,p,v,f)}set(t,e,n,i,a,r,o,l,c,h,d,u,g,p,v,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=g,m[7]=p,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ki.setFromMatrixColumn(t,0).length(),a=1/ki.setFromMatrixColumn(t,1).length(),r=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,g=r*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=g+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+g*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,g=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-g,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=g*o-p,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,g=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-r*d,e[8]=p+g*o,e[1]=g+p*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,g=r*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-g,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=g*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,g=r*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+g,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*d+p,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,g=r*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=g*d-p,e[2]=p*d-g,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_u,t,yu)}lookAt(t,e,n){const i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ii.crossVectors(n,an),ii.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ii.crossVectors(n,an)),ii.normalize(),Qs.crossVectors(an,ii),i[0]=ii.x,i[4]=Qs.x,i[8]=an.x,i[1]=ii.y,i[5]=Qs.y,i[9]=an.y,i[2]=ii.z,i[6]=Qs.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],g=n[13],p=n[2],v=n[6],f=n[10],m=n[14],y=n[3],_=n[7],b=n[11],R=n[15],A=i[0],T=i[4],P=i[8],z=i[12],x=i[1],S=i[5],U=i[9],I=i[13],H=i[2],X=i[6],G=i[10],Z=i[14],$=i[3],mt=i[7],ut=i[11],St=i[15];return a[0]=r*A+o*x+l*H+c*$,a[4]=r*T+o*S+l*X+c*mt,a[8]=r*P+o*U+l*G+c*ut,a[12]=r*z+o*I+l*Z+c*St,a[1]=h*A+d*x+u*H+g*$,a[5]=h*T+d*S+u*X+g*mt,a[9]=h*P+d*U+u*G+g*ut,a[13]=h*z+d*I+u*Z+g*St,a[2]=p*A+v*x+f*H+m*$,a[6]=p*T+v*S+f*X+m*mt,a[10]=p*P+v*U+f*G+m*ut,a[14]=p*z+v*I+f*Z+m*St,a[3]=y*A+_*x+b*H+R*$,a[7]=y*T+_*S+b*X+R*mt,a[11]=y*P+_*U+b*G+R*ut,a[15]=y*z+_*I+b*Z+R*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],g=t[14],p=t[3],v=t[7],f=t[11],m=t[15];return p*(+a*l*d-i*c*d-a*o*u+n*c*u+i*o*g-n*l*g)+v*(+e*l*g-e*c*u+a*r*u-i*r*g+i*c*h-a*l*h)+f*(+e*c*d-e*o*g-a*r*d+n*r*g+a*o*h-n*c*h)+m*(-i*o*h-e*l*d+e*o*u+i*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],g=t[11],p=t[12],v=t[13],f=t[14],m=t[15],y=d*f*c-v*u*c+v*l*g-o*f*g-d*l*m+o*u*m,_=p*u*c-h*f*c-p*l*g+r*f*g+h*l*m-r*u*m,b=h*v*c-p*d*c+p*o*g-r*v*g-h*o*m+r*d*m,R=p*d*l-h*v*l-p*o*u+r*v*u+h*o*f-r*d*f,A=e*y+n*_+i*b+a*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(v*u*a-d*f*a-v*i*g+n*f*g+d*i*m-n*u*m)*T,t[2]=(o*f*a-v*l*a+v*i*c-n*f*c-o*i*m+n*l*m)*T,t[3]=(d*l*a-o*u*a-d*i*c+n*u*c+o*i*g-n*l*g)*T,t[4]=_*T,t[5]=(h*f*a-p*u*a+p*i*g-e*f*g-h*i*m+e*u*m)*T,t[6]=(p*l*a-r*f*a-p*i*c+e*f*c+r*i*m-e*l*m)*T,t[7]=(r*u*a-h*l*a+h*i*c-e*u*c-r*i*g+e*l*g)*T,t[8]=b*T,t[9]=(p*d*a-h*v*a-p*n*g+e*v*g+h*n*m-e*d*m)*T,t[10]=(r*v*a-p*o*a+p*n*c-e*v*c-r*n*m+e*o*m)*T,t[11]=(h*o*a-r*d*a-h*n*c+e*d*c+r*n*g-e*o*g)*T,t[12]=R*T,t[13]=(h*v*i-p*d*i+p*n*u-e*v*u-h*n*f+e*d*f)*T,t[14]=(p*o*i-r*v*i-p*n*l+e*v*l+r*n*f-e*o*f)*T,t[15]=(r*d*i-h*o*i+h*n*l-e*d*l-r*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,d=o+o,u=a*c,g=a*h,p=a*d,v=r*h,f=r*d,m=o*d,y=l*c,_=l*h,b=l*d,R=n.x,A=n.y,T=n.z;return i[0]=(1-(v+m))*R,i[1]=(g+b)*R,i[2]=(p-_)*R,i[3]=0,i[4]=(g-b)*A,i[5]=(1-(u+m))*A,i[6]=(f+y)*A,i[7]=0,i[8]=(p+_)*T,i[9]=(f-y)*T,i[10]=(1-(u+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=ki.set(i[0],i[1],i[2]).length();const r=ki.set(i[4],i[5],i[6]).length(),o=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);const c=1/a,h=1/r,d=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,e.setFromRotationMatrix(xn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=Vn){const l=this.elements,c=2*a/(e-t),h=2*a/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let g,p;if(o===Vn)g=-(r+a)/(r-a),p=-2*r*a/(r-a);else if(o===za)g=-r/(r-a),p=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=Vn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(r-a),u=(e+t)*c,g=(n+i)*h;let p,v;if(o===Vn)p=(r+a)*d,v=-2*d;else if(o===za)p=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new D,xn=new pe,_u=new D(0,0,0),yu=new D(1,1,1),ii=new D,Qs=new D,an=new D,Dl=new pe,Nl=new zs;class In{constructor(t=0,e=0,n=0,i=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],g=i[10];switch(e){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class bh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mu=0;const Ul=new D,Bi=new zs,Fn=new pe,ta=new D,Ss=new D,Su=new D,Eu=new zs,Ol=new D(1,0,0),Fl=new D(0,1,0),kl=new D(0,0,1),Bl={type:"added"},bu={type:"removed"},zi={type:"childadded",child:null},ur={type:"childremoved",child:null};class Re extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new D,e=new In,n=new zs,i=new D(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Fl,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Fl,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ss,ta,this.up):Fn.lookAt(ta,Ss,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bl),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bu),ur.child=t,this.dispatchEvent(ur),ur.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bl),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,Su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Eu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),g=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new D(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new D,kn=new D,fr=new D,Bn=new D,Gi=new D,Hi=new D,zl=new D,pr=new D,mr=new D,gr=new D,vr=new fe,xr=new fe,_r=new fe;class Sn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){_n.subVectors(i,e),kn.subVectors(n,e),fr.subVectors(t,e);const r=_n.dot(_n),o=_n.dot(kn),l=_n.dot(fr),c=kn.dot(kn),h=kn.dot(fr),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,g=(c*l-o*h)*u,p=(r*h-o*l)*u;return a.set(1-g-p,p,g)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Bn.x),l.addScaledVector(r,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return vr.setScalar(0),xr.setScalar(0),_r.setScalar(0),vr.fromBufferAttribute(t,e),xr.fromBufferAttribute(t,n),_r.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(vr,a.x),r.addScaledVector(xr,a.y),r.addScaledVector(_r,a.z),r}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),kn.subVectors(t,e),_n.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),_n.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Gi.subVectors(i,n),Hi.subVectors(a,n),pr.subVectors(t,n);const l=Gi.dot(pr),c=Hi.dot(pr);if(l<=0&&c<=0)return e.copy(n);mr.subVectors(t,i);const h=Gi.dot(mr),d=Hi.dot(mr);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Gi,r);gr.subVectors(t,a);const g=Gi.dot(gr),p=Hi.dot(gr);if(p>=0&&g<=p)return e.copy(a);const v=g*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Hi,o);const f=h*p-g*d;if(f<=0&&d-h>=0&&g-p>=0)return zl.subVectors(a,i),o=(d-h)/(d-h+(g-p)),e.copy(i).addScaledVector(zl,o);const m=1/(f+v+u);return r=v*m,o=u*m,e.copy(n).addScaledVector(Gi,r).addScaledVector(Hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ea={h:0,s:0,l:0};function yr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=il(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=yr(r,a,t+1/3),this.g=yr(r,a,t),this.b=yr(r,a,t-1/3)}return he.toWorkingColorSpace(this,i),this}setStyle(t,e=dn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return he.fromWorkingColorSpace(Ve.copy(this),t),Math.round(ze(Ve.r*255,0,255))*65536+Math.round(ze(Ve.g*255,0,255))*256+Math.round(ze(Ve.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,a=Ve.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=dn){he.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(ea);const n=Ps(si.h,ea.h,e),i=Ps(si.s,ea.s,e),a=Ps(si.l,ea.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Yt;Yt.NAMES=Th;let Tu=0;class hs extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Ji,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zr,this.blendDst=jr,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fe extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new D,na=new ne;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),a=Ze(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}}class Ah extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wh extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ce extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Au=0;const ln=new pe,Mr=new Re,Vi=new D,rn=new Pi,Es=new Pi,Oe=new D;class nn extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yh(t)?wh:Ah)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Mr.lookAt(t),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const a=t[n];e.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Ce(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];rn.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(rn.min,Es.min),rn.expandByPoint(Oe),Oe.addVectors(rn.max,Es.max),rn.expandByPoint(Oe)):(rn.expandByPoint(Es.min),rn.expandByPoint(Es.max))}rn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Oe.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(t,c),Oe.add(Vi)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;const c=new D,h=new D,d=new D,u=new ne,g=new ne,p=new ne,v=new D,f=new D;function m(P,z,x){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,x),u.fromBufferAttribute(a,P),g.fromBufferAttribute(a,z),p.fromBufferAttribute(a,x),h.sub(c),d.sub(c),g.sub(u),p.sub(u);const S=1/(g.x*p.y-p.x*g.y);isFinite(S)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-g.y).multiplyScalar(S),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-p.x).multiplyScalar(S),o[P].add(v),o[z].add(v),o[x].add(v),l[P].add(f),l[z].add(f),l[x].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,z=y.length;P<z;++P){const x=y[P],S=x.start,U=x.count;for(let I=S,H=S+U;I<H;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new D,b=new D,R=new D,A=new D;function T(P){R.fromBufferAttribute(i,P),A.copy(R);const z=o[P];_.copy(z),_.sub(R.multiplyScalar(R.dot(z))).normalize(),b.crossVectors(A,z);const S=b.dot(l[P])<0?-1:1;r.setXYZW(P,_.x,_.y,_.z,S)}for(let P=0,z=y.length;P<z;++P){const x=y[P],S=x.start,U=x.count;for(let I=S,H=S+U;I<H;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const i=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,g=t.count;u<g;u+=3){const p=t.getX(u+0),v=t.getX(u+1),f=t.getX(u+2);i.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,f),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let g=0,p=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[g++]}return new fn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const g=c[d];h.push(g.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gl=new pe,gi=new Eh,ia=new cs,Hl=new D,sa=new D,aa=new D,ra=new D,Sr=new D,oa=new D,Vl=new D,la=new D;class dt extends Re{constructor(t=new nn,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){oa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(Sr.fromBufferAttribute(d,t),r?oa.addScaledVector(Sr,h):oa.addScaledVector(Sr.sub(e),h))}e.add(oa)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(a),gi.copy(t.ray).recast(t.near),!(ia.containsPoint(gi.origin)===!1&&(gi.intersectSphere(ia,Hl)===null||gi.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(Gl.copy(a).invert(),gi.copy(t.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,g=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const f=u[p],m=r[f.materialIndex],y=Math.max(f.start,g.start),_=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let b=y,R=_;b<R;b+=3){const A=o.getX(b),T=o.getX(b+1),P=o.getX(b+2);i=ca(this,m,t,n,c,h,d,A,T,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const p=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let f=p,m=v;f<m;f+=3){const y=o.getX(f),_=o.getX(f+1),b=o.getX(f+2);i=ca(this,r,t,n,c,h,d,y,_,b),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const f=u[p],m=r[f.materialIndex],y=Math.max(f.start,g.start),_=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let b=y,R=_;b<R;b+=3){const A=b,T=b+1,P=b+2;i=ca(this,m,t,n,c,h,d,A,T,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const p=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let f=p,m=v;f<m;f+=3){const y=f,_=f+1,b=f+2;i=ca(this,r,t,n,c,h,d,y,_,b),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}}function wu(s,t,e,n,i,a,r,o){let l;if(t.side===Je?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===ci,o),l===null)return null;la.copy(o),la.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:s}}function ca(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,sa),s.getVertexPosition(l,aa),s.getVertexPosition(c,ra);const h=wu(s,t,e,n,sa,aa,ra,Vl);if(h){const d=new D;Sn.getBarycoord(Vl,sa,aa,ra,d),i&&(h.uv=Sn.getInterpolatedAttribute(i,o,l,c,d,new ne)),a&&(h.uv1=Sn.getInterpolatedAttribute(a,o,l,c,d,new ne)),r&&(h.normal=Sn.getInterpolatedAttribute(r,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};Sn.getNormal(sa,aa,ra,u.normal),h.face=u,h.barycoord=d}return h}class Bt extends nn{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,g=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,a,4),p("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function p(v,f,m,y,_,b,R,A,T,P,z){const x=b/T,S=R/P,U=b/2,I=R/2,H=A/2,X=T+1,G=P+1;let Z=0,$=0;const mt=new D;for(let ut=0;ut<G;ut++){const St=ut*S-I;for(let gt=0;gt<X;gt++){const Kt=gt*x-U;mt[v]=Kt*y,mt[f]=St*_,mt[m]=H,c.push(mt.x,mt.y,mt.z),mt[v]=0,mt[f]=0,mt[m]=A>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(gt/T),d.push(1-ut/P),Z+=1}}for(let ut=0;ut<P;ut++)for(let St=0;St<T;St++){const gt=u+St+X*ut,Kt=u+St+X*(ut+1),j=u+(St+1)+X*(ut+1),at=u+(St+1)+X*ut;l.push(gt,Kt,at),l.push(Kt,j,at),$+=6}o.addGroup(g,$,z),g+=$,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const n=rs(s[e]);for(const i in n)t[i]=n[i]}return t}function Ru(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Cu={clone:rs,merge:je};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ch extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new D,Wl=new ne,ql=new ne;class en extends Ch{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,ql),e.subVectors(ql,Wl)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wi=-90,qi=1;class Iu extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new en(Wi,qi,t,e);i.layers=this.layers,this.add(i);const a=new en(Wi,qi,t,e);a.layers=this.layers,this.add(a);const r=new en(Wi,qi,t,e);r.layers=this.layers,this.add(r);const o=new en(Wi,qi,t,e);o.layers=this.layers,this.add(o);const l=new en(Wi,qi,t,e);l.layers=this.layers,this.add(l);const c=new en(Wi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,g),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Lh extends qe{constructor(t,e,n,i,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Du extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Lh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:li});a.uniforms.tEquirect.value=e;const r=new dt(i,a),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=Mn),new Iu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const Er=new D,Nu=new D,Uu=new Jt;class yi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Er.subVectors(n,e).cross(Nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Er),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Uu.getNormalMatrix(t),i=this.coplanarPoint(Er).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new cs,ha=new D;class sl{constructor(t=new yi,e=new yi,n=new yi,i=new yi,a=new yi,r=new yi){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],g=i[8],p=i[9],v=i[10],f=i[11],m=i[12],y=i[13],_=i[14],b=i[15];if(n[0].setComponents(l-a,u-c,f-g,b-m).normalize(),n[1].setComponents(l+a,u+c,f+g,b+m).normalize(),n[2].setComponents(l+r,u+h,f+p,b+y).normalize(),n[3].setComponents(l-r,u-h,f-p,b-y).normalize(),n[4].setComponents(l-o,u-d,f-v,b-_).normalize(),e===Vn)n[5].setComponents(l+o,u+d,f+v,b+_).normalize();else if(e===za)n[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ha.x=i.normal.x>0?t.max.x:t.min.x,ha.y=i.normal.y>0?t.max.y:t.min.y,ha.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ph(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Ou(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=s.SHORT;else if(c instanceof Uint32Array)g=s.UNSIGNED_INT;else if(c instanceof Int32Array)g=s.INT;else if(c instanceof Int8Array)g=s.BYTE;else if(c instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((g,p)=>g.start-p.start);let u=0;for(let g=1;g<d.length;g++){const p=d[u],v=d[g];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let g=0,p=d.length;g<p;g++){const v=d[g];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class De extends nn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,g=[],p=[],v=[],f=[];for(let m=0;m<h;m++){const y=m*u-r;for(let _=0;_<c;_++){const b=_*d-a;p.push(b,-y,0),v.push(0,0,1),f.push(_/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const _=y+c*m,b=y+c*(m+1),R=y+1+c*(m+1),A=y+1+c*m;g.push(_,b,A),g.push(b,R,A)}this.setIndex(g),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.widthSegments,t.heightSegments)}}var Fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ku=`#ifdef USE_ALPHAHASH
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
#endif`,Bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vu=`#ifdef USE_AOMAP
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
#endif`,Wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qu=`#ifdef USE_BATCHING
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
#endif`,$u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ku=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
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
#endif`,ju=`#ifdef USE_BUMPMAP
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,of=`#define PI 3.141592653589793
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
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`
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
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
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
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Of=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,im=`#define NORMAL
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
}`,sm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,om=`#define STANDARD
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
}`,lm=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,hm=`#define TOON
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
}`,dm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 color;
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
}`,mm=`uniform float rotation;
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
}`,gm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Fu,alphahash_pars_fragment:ku,alphamap_fragment:Bu,alphamap_pars_fragment:zu,alphatest_fragment:Gu,alphatest_pars_fragment:Hu,aomap_fragment:Vu,aomap_pars_fragment:Wu,batching_pars_vertex:qu,batching_vertex:$u,begin_vertex:Xu,beginnormal_vertex:Yu,bsdfs:Ku,iridescence_fragment:Zu,bumpmap_pars_fragment:ju,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:tf,clipping_planes_vertex:ef,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:af,color_vertex:rf,common:of,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:df,emissivemap_fragment:uf,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:vf,envmap_pars_fragment:xf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Lf,envmap_vertex:yf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:Ef,fog_pars_fragment:bf,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:Af,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Rf,lights_pars_begin:Cf,lights_toon_fragment:Pf,lights_toon_pars_fragment:If,lights_phong_fragment:Df,lights_phong_pars_fragment:Nf,lights_physical_fragment:Uf,lights_physical_pars_fragment:Of,lights_fragment_begin:Ff,lights_fragment_maps:kf,lights_fragment_end:Bf,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:Hf,logdepthbuf_vertex:Vf,map_fragment:Wf,map_pars_fragment:qf,map_particle_fragment:$f,map_particle_pars_fragment:Xf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:Zf,morphcolor_vertex:jf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:ap,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:dp,packing:up,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:yp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:Ep,skinning_pars_vertex:bp,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:wp,specularmap_pars_fragment:Rp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Lp,transmission_fragment:Pp,transmission_pars_fragment:Ip,uv_pars_fragment:Dp,uv_pars_vertex:Np,uv_vertex:Up,worldpos_vertex:Op,background_vert:Fp,background_frag:kp,backgroundCube_vert:Bp,backgroundCube_frag:zp,cube_vert:Gp,cube_frag:Hp,depth_vert:Vp,depth_frag:Wp,distanceRGBA_vert:qp,distanceRGBA_frag:$p,equirect_vert:Xp,equirect_frag:Yp,linedashed_vert:Kp,linedashed_frag:Zp,meshbasic_vert:jp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:tm,meshmatcap_vert:em,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:sm,meshphong_vert:am,meshphong_frag:rm,meshphysical_vert:om,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:dm,points_frag:um,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},vt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},wn={basic:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:je([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:je([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:je([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:je([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:je([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:je([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:je([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:je([vt.lights,vt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};wn.physical={uniforms:je([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const da={r:0,b:0,g:0},xi=new In,vm=new pe;function xm(s,t,e,n,i,a,r){const o=new Yt(0);let l=a===!0?0:1,c,h,d=null,u=0,g=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const b=p(y);b===null?m(o,l):b&&b.isColor&&(m(b,1),_=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(y,_){const b=p(_);b&&(b.isCubeTexture||b.mapping===$a)?(h===void 0&&(h=new dt(new Bt(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:rs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),xi.copy(_.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(xi)),h.material.toneMapped=he.getTransfer(b.colorSpace)!==ye,(d!==b||u!==b.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,d=b,u=b.version,g=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new dt(new De(2,2),new di({name:"BackgroundMaterial",uniforms:rs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=he.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||u!==b.version||g!==s.toneMapping)&&(c.material.needsUpdate=!0,d=b,u=b.version,g=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(da,Rh(s)),n.buffers.color.setClear(da.r,da.g,da.b,_,r)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:v,addToRenderList:f}}function _m(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(x,S,U,I,H){let X=!1;const G=d(I,U,S);a!==G&&(a=G,c(a.object)),X=g(x,I,U,H),X&&p(x,I,U,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,b(x,S,U,I),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function d(x,S,U){const I=U.wireframe===!0;let H=n[x.id];H===void 0&&(H={},n[x.id]=H);let X=H[S.id];X===void 0&&(X={},H[S.id]=X);let G=X[I];return G===void 0&&(G=u(l()),X[I]=G),G}function u(x){const S=[],U=[],I=[];for(let H=0;H<e;H++)S[H]=0,U[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:U,attributeDivisors:I,object:x,attributes:{},index:null}}function g(x,S,U,I){const H=a.attributes,X=S.attributes;let G=0;const Z=U.getAttributes();for(const $ in Z)if(Z[$].location>=0){const ut=H[$];let St=X[$];if(St===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(St=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(St=x.instanceColor)),ut===void 0||ut.attribute!==St||St&&ut.data!==St.data)return!0;G++}return a.attributesNum!==G||a.index!==I}function p(x,S,U,I){const H={},X=S.attributes;let G=0;const Z=U.getAttributes();for(const $ in Z)if(Z[$].location>=0){let ut=X[$];ut===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(ut=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(ut=x.instanceColor));const St={};St.attribute=ut,ut&&ut.data&&(St.data=ut.data),H[$]=St,G++}a.attributes=H,a.attributesNum=G,a.index=I}function v(){const x=a.newAttributes;for(let S=0,U=x.length;S<U;S++)x[S]=0}function f(x){m(x,0)}function m(x,S){const U=a.newAttributes,I=a.enabledAttributes,H=a.attributeDivisors;U[x]=1,I[x]===0&&(s.enableVertexAttribArray(x),I[x]=1),H[x]!==S&&(s.vertexAttribDivisor(x,S),H[x]=S)}function y(){const x=a.newAttributes,S=a.enabledAttributes;for(let U=0,I=S.length;U<I;U++)S[U]!==x[U]&&(s.disableVertexAttribArray(U),S[U]=0)}function _(x,S,U,I,H,X,G){G===!0?s.vertexAttribIPointer(x,S,U,H,X):s.vertexAttribPointer(x,S,U,I,H,X)}function b(x,S,U,I){v();const H=I.attributes,X=U.getAttributes(),G=S.defaultAttributeValues;for(const Z in X){const $=X[Z];if($.location>=0){let mt=H[Z];if(mt===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(mt=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(mt=x.instanceColor)),mt!==void 0){const ut=mt.normalized,St=mt.itemSize,gt=t.get(mt);if(gt===void 0)continue;const Kt=gt.buffer,j=gt.type,at=gt.bytesPerElement,nt=j===s.INT||j===s.UNSIGNED_INT||mt.gpuType===Ko;if(mt.isInterleavedBufferAttribute){const ot=mt.data,et=ot.stride,ct=mt.offset;if(ot.isInstancedInterleavedBuffer){for(let xt=0;xt<$.locationSize;xt++)m($.location+xt,ot.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let xt=0;xt<$.locationSize;xt++)f($.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let xt=0;xt<$.locationSize;xt++)_($.location+xt,St/$.locationSize,j,ut,et*at,(ct+St/$.locationSize*xt)*at,nt)}else{if(mt.isInstancedBufferAttribute){for(let ot=0;ot<$.locationSize;ot++)m($.location+ot,mt.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ot=0;ot<$.locationSize;ot++)f($.location+ot);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let ot=0;ot<$.locationSize;ot++)_($.location+ot,St/$.locationSize,j,ut,St*at,St/$.locationSize*ot*at,nt)}}else if(G!==void 0){const ut=G[Z];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv($.location,ut);break;case 3:s.vertexAttrib3fv($.location,ut);break;case 4:s.vertexAttrib4fv($.location,ut);break;default:s.vertexAttrib1fv($.location,ut)}}}}y()}function R(){P();for(const x in n){const S=n[x];for(const U in S){const I=S[U];for(const H in I)h(I[H].object),delete I[H];delete S[U]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const S=n[x.id];for(const U in S){const I=S[U];for(const H in I)h(I[H].object),delete I[H];delete S[U]}delete n[x.id]}function T(x){for(const S in n){const U=n[S];if(U[x.id]===void 0)continue;const I=U[x.id];for(const H in I)h(I[H].object),delete I[H];delete U[x.id]}}function P(){z(),r=!0,a!==i&&(a=i,c(a.object))}function z(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:z,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:f,disableUnusedAttributes:y}}function ym(s,t,e){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let g=0;for(let p=0;p<d;p++)g+=h[p];e.update(g,n,1)}function l(c,h,d,u){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<c.length;p++)r(c[p],h[p],u[p]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v];for(let v=0;v<u.length;v++)e.update(p,n,u[v])}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mm(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==En&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==$n&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ln&&!P)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:g,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:R,maxSamples:A}}function Sm(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new yi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const g=d.length!==0||u||n!==0||i;return i=u,n=d.length,g},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,g){const p=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||a&&!f)a?h(null):c();else{const y=a?0:n,_=y*4;let b=m.clippingState||null;l.value=b,b=h(p,u,_,g);for(let R=0;R!==_;++R)b[R]=e[R];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,g,p){const v=d!==null?d.length:0;let f=null;if(v!==0){if(f=l.value,p!==!0||f===null){const m=g+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,b=g;_!==v;++_,b+=4)r.copy(d[_]).applyMatrix4(y,o),r.normal.toArray(f,b),f[b+3]=r.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function Em(s){let t=new WeakMap;function e(r,o){return o===ao?r.mapping=ns:o===ro&&(r.mapping=is),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===ao||o===ro)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Du(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class al extends Ch{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Zi=4,$l=[.125,.215,.35,.446,.526,.582],Ei=20,br=new al,Xl=new Yt;let Tr=null,Ar=0,wr=0,Rr=!1;const Mi=(1+Math.sqrt(5))/2,$i=1/Mi,Yl=[new D(-Mi,$i,0),new D(Mi,$i,0),new D(-$i,0,Mi),new D($i,0,Mi),new D(0,Mi,-$i),new D(0,Mi,$i),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Kl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Tr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),wr=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tr,Ar,wr),this._renderer.xr.enabled=Rr,t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),wr=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Bs,format:En,colorSpace:Xn,depthBuffer:!1},i=Zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(a)),this._blurMaterial=Tm(a,t,e)}return i}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,br)}_sceneToCubeUV(t,e,n,i){const o=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Xl),h.toneMapping=Wn,h.autoClear=!1;const g=new Fe({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),p=new dt(new Bt,g);let v=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,v=!0):(g.color.copy(Xl),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const _=this._cubeSize;ua(i,y*_,m>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ns||t.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new dt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;ua(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,br)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Yl[(i-a-1)%Yl.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new dt(this._lodPlanes[i],c),u=c.uniforms,g=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*Ei-1),v=a/p,f=isFinite(a)?1+Math.floor(h*v):Ei;f>Ei&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ei}`);const m=[];let y=0;for(let T=0;T<Ei;++T){const P=T/v,z=Math.exp(-P*P/2);m.push(z),T===0?y+=z:T<f&&(y+=2*z)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;const b=this._sizeLods[i],R=3*b*(i>_-Zi?i-_+Zi:0),A=4*(this._cubeSize-b);ua(e,R,A,3*b,2*b),l.setRenderTarget(e),l.render(d,br)}}function bm(s){const t=[],e=[],n=[];let i=s;const a=s-Zi+1+$l.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-Zi?l=$l[r-s+Zi-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,p=6,v=3,f=2,m=1,y=new Float32Array(v*p*g),_=new Float32Array(f*p*g),b=new Float32Array(m*p*g);for(let A=0;A<g;A++){const T=A%3*2/3-1,P=A>2?0:-1,z=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(z,v*p*A),_.set(u,f*p*A);const x=[A,A,A,A,A,A];b.set(x,m*p*A)}const R=new nn;R.setAttribute("position",new fn(y,v)),R.setAttribute("uv",new fn(_,f)),R.setAttribute("faceIndex",new fn(b,m)),t.push(R),i>Zi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zl(s,t,e){const n=new hi(s,t,e);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Tm(s,t,e){const n=new Float32Array(Ei),i=new D(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function jl(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Jl(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function Am(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ao||l===ro,h=l===ns||l===is;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Kl(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const g=o.image;return c&&g&&g.height>0||h&&g&&i(g)?(e===null&&(e=new Kl(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function wm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&La("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Rm(s,t,e,n){const i={},a=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);for(const p in u.morphAttributes){const v=u.morphAttributes[p];for(let f=0,m=v.length;f<m;f++)t.remove(v[f])}u.removeEventListener("dispose",r),delete i[u.id];const g=a.get(u);g&&(t.remove(g),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],s.ARRAY_BUFFER);const g=d.morphAttributes;for(const p in g){const v=g[p];for(let f=0,m=v.length;f<m;f++)t.update(v[f],s.ARRAY_BUFFER)}}function c(d){const u=[],g=d.index,p=d.attributes.position;let v=0;if(g!==null){const y=g.array;v=g.version;for(let _=0,b=y.length;_<b;_+=3){const R=y[_+0],A=y[_+1],T=y[_+2];u.push(R,A,A,T,T,R)}}else if(p!==void 0){const y=p.array;v=p.version;for(let _=0,b=y.length/3-1;_<b;_+=3){const R=_+0,A=_+1,T=_+2;u.push(R,A,A,T,T,R)}}else return;const f=new(yh(u)?wh:Ah)(u,1);f.version=v;const m=a.get(d);m&&t.remove(m),a.set(d,f)}function h(d){const u=a.get(d);if(u){const g=d.index;g!==null&&u.version<g.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Cm(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,g){s.drawElements(n,g,a,u*r),e.update(g,n,1)}function c(u,g,p){p!==0&&(s.drawElementsInstanced(n,g,a,u*r,p),e.update(g,n,p))}function h(u,g,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,a,u,0,p);let f=0;for(let m=0;m<p;m++)f+=g[m];e.update(f,n,1)}function d(u,g,p,v){if(p===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)c(u[m]/r,g[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(n,g,0,a,u,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=g[y];for(let y=0;y<v.length;y++)e.update(m,n,v[y])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Lm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Pm(s,t,e){const n=new WeakMap,i=new fe;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var g=x;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),v===!0&&(b=2),f===!0&&(b=3);let R=o.attributes.position.count*b,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const T=new Float32Array(R*A*4*d),P=new Sh(T,R,A,d);P.type=Ln,P.needsUpdate=!0;const z=b*4;for(let S=0;S<d;S++){const U=m[S],I=y[S],H=_[S],X=R*A*4*S;for(let G=0;G<U.count;G++){const Z=G*z;p===!0&&(i.fromBufferAttribute(U,G),T[X+Z+0]=i.x,T[X+Z+1]=i.y,T[X+Z+2]=i.z,T[X+Z+3]=0),v===!0&&(i.fromBufferAttribute(I,G),T[X+Z+4]=i.x,T[X+Z+5]=i.y,T[X+Z+6]=i.z,T[X+Z+7]=0),f===!0&&(i.fromBufferAttribute(H,G),T[X+Z+8]=i.x,T[X+Z+9]=i.y,T[X+Z+10]=i.z,T[X+Z+11]=H.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new ne(R,A)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let f=0;f<c.length;f++)p+=c[f];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Im(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class Ih extends qe{constructor(t,e,n,i,a,r,o,l,c,h=Qi){if(h!==Qi&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qi&&(n=Ci),n===void 0&&h===as&&(n=ss),super(null,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:we,this.minFilter=l!==void 0?l:we,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Dh=new qe,Ql=new Ih(1,1),Nh=new Sh,Uh=new vu,Oh=new Lh,tc=[],ec=[],nc=new Float32Array(16),ic=new Float32Array(9),sc=new Float32Array(4);function ds(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=tc[i];if(a===void 0&&(a=new Float32Array(i),tc[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ya(s,t){let e=ec[t];e===void 0&&(e=new Int32Array(t),ec[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Dm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function Um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function Fm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;sc.set(n),s.uniformMatrix2fv(this.addr,!1,sc),Ue(e,n)}}function km(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;ic.set(n),s.uniformMatrix3fv(this.addr,!1,ic),Ue(e,n)}}function Bm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;nc.set(n),s.uniformMatrix4fv(this.addr,!1,nc),Ue(e,n)}}function zm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function Wm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function $m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function Xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function Ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Ql.compareFunction=_h,a=Ql):a=Dh,e.setTexture2D(t||a,i)}function Km(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Uh,i)}function Zm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Oh,i)}function jm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nh,i)}function Jm(s){switch(s){case 5126:return Dm;case 35664:return Nm;case 35665:return Um;case 35666:return Om;case 35674:return Fm;case 35675:return km;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return qm;case 36295:return $m;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return jm}}function Qm(s,t){s.uniform1fv(this.addr,t)}function tg(s,t){const e=ds(t,this.size,2);s.uniform2fv(this.addr,e)}function eg(s,t){const e=ds(t,this.size,3);s.uniform3fv(this.addr,e)}function ng(s,t){const e=ds(t,this.size,4);s.uniform4fv(this.addr,e)}function ig(s,t){const e=ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function sg(s,t){const e=ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ag(s,t){const e=ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function rg(s,t){s.uniform1iv(this.addr,t)}function og(s,t){s.uniform2iv(this.addr,t)}function lg(s,t){s.uniform3iv(this.addr,t)}function cg(s,t){s.uniform4iv(this.addr,t)}function hg(s,t){s.uniform1uiv(this.addr,t)}function dg(s,t){s.uniform2uiv(this.addr,t)}function ug(s,t){s.uniform3uiv(this.addr,t)}function fg(s,t){s.uniform4uiv(this.addr,t)}function pg(s,t,e){const n=this.cache,i=t.length,a=Ya(e,i);Ne(n,a)||(s.uniform1iv(this.addr,a),Ue(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Dh,a[r])}function mg(s,t,e){const n=this.cache,i=t.length,a=Ya(e,i);Ne(n,a)||(s.uniform1iv(this.addr,a),Ue(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Uh,a[r])}function gg(s,t,e){const n=this.cache,i=t.length,a=Ya(e,i);Ne(n,a)||(s.uniform1iv(this.addr,a),Ue(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Oh,a[r])}function vg(s,t,e){const n=this.cache,i=t.length,a=Ya(e,i);Ne(n,a)||(s.uniform1iv(this.addr,a),Ue(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Nh,a[r])}function xg(s){switch(s){case 5126:return Qm;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return ag;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return dg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}class _g{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jm(e.type)}}class yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xg(e.type)}}class Mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const Cr=/(\w+)(\])?(\[|\.)?/g;function ac(s,t){s.seq.push(t),s.map[t.id]=t}function Sg(s,t,e){const n=s.name,i=n.length;for(Cr.lastIndex=0;;){const a=Cr.exec(n),r=Cr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){ac(e,c===void 0?new _g(o,s,t):new yg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Mg(o),ac(e,d)),e=d}}}class Pa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);Sg(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function rc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Eg=37297;let bg=0;function Tg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}function Ag(s){const t=he.getPrimaries(he.workingColorSpace),e=he.getPrimaries(s);let n;switch(t===e?n="":t===Ba&&e===ka?n="LinearDisplayP3ToLinearSRGB":t===ka&&e===Ba&&(n="LinearSRGBToLinearDisplayP3"),s){case Xn:case Xa:return[n,"LinearTransferOETF"];case dn:case nl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function oc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+Tg(s.getShaderSource(t),r)}else return i}function wg(s,t){const e=Ag(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Rg(s,t){let e;switch(t){case Rd:e="Linear";break;case Cd:e="Reinhard";break;case Ld:e="Cineon";break;case Pd:e="ACESFilmic";break;case Dd:e="AgX";break;case Nd:e="Neutral";break;case Id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fa=new D;function Cg(){he.getLuminanceCoefficients(fa);const s=fa.x.toFixed(4),t=fa.y.toFixed(4),e=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Pg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Cs(s){return s!==""}function lc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(s){return s.replace(Dg,Ug)}const Ng=new Map;function Ug(s,t){let e=jt[t];if(e===void 0){const n=Ng.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uo(e)}const Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(s){return s.replace(Og,Fg)}function Fg(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function dc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function kg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===od?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function Gg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yo:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function Hg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Vg(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=kg(e),c=Bg(e),h=zg(e),d=Gg(e),u=Hg(e),g=Lg(e),p=Pg(a),v=i.createProgram();let f,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Cs).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Cs).join(`
`),m.length>0&&(m+=`
`)):(f=[dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),m=[dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),r=Uo(r),r=lc(r,e),r=cc(r,e),o=Uo(o),o=lc(o,e),o=cc(o,e),r=hc(r),o=hc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+f+r,b=y+m+o,R=rc(i,i.VERTEX_SHADER,_),A=rc(i,i.FRAGMENT_SHADER,b);i.attachShader(v,R),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(S){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),I=i.getShaderInfoLog(R).trim(),H=i.getShaderInfoLog(A).trim();let X=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,R,A);else{const Z=oc(i,R,"vertex"),$=oc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+Z+`
`+$)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||H==="")&&(G=!1);G&&(S.diagnostics={runnable:X,programLog:U,vertexShader:{log:I,prefix:f},fragmentShader:{log:H,prefix:m}})}i.deleteShader(R),i.deleteShader(A),P=new Pa(i,v),z=Ig(i,v)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let z;this.getAttributes=function(){return z===void 0&&T(this),z};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(v,Eg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let Wg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $g(t),e.set(t,n)),n}}class $g{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}}function Xg(s,t,e,n,i,a,r){const o=new bh,l=new qg,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,g=i.vertexTextures;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,U,I,H){const X=I.fog,G=H.geometry,Z=x.isMeshStandardMaterial?I.environment:null,$=(x.isMeshStandardMaterial?e:t).get(x.envMap||Z),mt=$&&$.mapping===$a?$.image.height:null,ut=v[x.type];x.precision!==null&&(p=i.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const St=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=St!==void 0?St.length:0;let Kt=0;G.morphAttributes.position!==void 0&&(Kt=1),G.morphAttributes.normal!==void 0&&(Kt=2),G.morphAttributes.color!==void 0&&(Kt=3);let j,at,nt,ot;if(ut){const Me=wn[ut];j=Me.vertexShader,at=Me.fragmentShader}else j=x.vertexShader,at=x.fragmentShader,l.update(x),nt=l.getVertexShaderID(x),ot=l.getFragmentShaderID(x);const et=s.getRenderTarget(),ct=H.isInstancedMesh===!0,xt=H.isBatchedMesh===!0,Lt=!!x.map,Rt=!!x.matcap,C=!!$,me=!!x.aoMap,Ht=!!x.lightMap,Vt=!!x.bumpMap,Nt=!!x.normalMap,oe=!!x.displacementMap,Gt=!!x.emissiveMap,w=!!x.metalnessMap,M=!!x.roughnessMap,V=x.anisotropy>0,J=x.clearcoat>0,it=x.dispersion>0,Q=x.iridescence>0,Dt=x.sheen>0,_t=x.transmission>0,wt=V&&!!x.anisotropyMap,ie=J&&!!x.clearcoatMap,rt=J&&!!x.clearcoatNormalMap,Et=J&&!!x.clearcoatRoughnessMap,Wt=Q&&!!x.iridescenceMap,qt=Q&&!!x.iridescenceThicknessMap,ft=Dt&&!!x.sheenColorMap,te=Dt&&!!x.sheenRoughnessMap,$t=!!x.specularMap,de=!!x.specularColorMap,N=!!x.specularIntensityMap,At=_t&&!!x.transmissionMap,Y=_t&&!!x.thicknessMap,tt=!!x.gradientMap,yt=!!x.alphaMap,bt=x.alphaTest>0,Xt=!!x.alphaHash,Te=!!x.extensions;let Ge=Wn;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ge=s.toneMapping);const Qt={shaderID:ut,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:at,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:xt,batchingColor:xt&&H._colorsTexture!==null,instancing:ct,instancingColor:ct&&H.instanceColor!==null,instancingMorph:ct&&H.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Xn,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:Rt,envMap:C,envMapMode:C&&$.mapping,envMapCubeUVHeight:mt,aoMap:me,lightMap:Ht,bumpMap:Vt,normalMap:Nt,displacementMap:g&&oe,emissiveMap:Gt,normalMapObjectSpace:Nt&&x.normalMapType===kd,normalMapTangentSpace:Nt&&x.normalMapType===xh,metalnessMap:w,roughnessMap:M,anisotropy:V,anisotropyMap:wt,clearcoat:J,clearcoatMap:ie,clearcoatNormalMap:rt,clearcoatRoughnessMap:Et,dispersion:it,iridescence:Q,iridescenceMap:Wt,iridescenceThicknessMap:qt,sheen:Dt,sheenColorMap:ft,sheenRoughnessMap:te,specularMap:$t,specularColorMap:de,specularIntensityMap:N,transmission:_t,transmissionMap:At,thicknessMap:Y,gradientMap:tt,opaque:x.transparent===!1&&x.blending===Ji&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:bt,alphaHash:Xt,combine:x.combine,mapUv:Lt&&f(x.map.channel),aoMapUv:me&&f(x.aoMap.channel),lightMapUv:Ht&&f(x.lightMap.channel),bumpMapUv:Vt&&f(x.bumpMap.channel),normalMapUv:Nt&&f(x.normalMap.channel),displacementMapUv:oe&&f(x.displacementMap.channel),emissiveMapUv:Gt&&f(x.emissiveMap.channel),metalnessMapUv:w&&f(x.metalnessMap.channel),roughnessMapUv:M&&f(x.roughnessMap.channel),anisotropyMapUv:wt&&f(x.anisotropyMap.channel),clearcoatMapUv:ie&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:rt&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(x.sheenRoughnessMap.channel),specularMapUv:$t&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:At&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:yt&&f(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Nt||V),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(Lt||yt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:u,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Kt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ie,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Te&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&x.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function y(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)S.push(U),S.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(_(S,x),b(S,x),S.push(s.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function _(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function b(x,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),x.push(o.mask)}function R(x){const S=v[x.type];let U;if(S){const I=wn[S];U=Cu.clone(I.uniforms)}else U=x.uniforms;return U}function A(x,S){let U;for(let I=0,H=h.length;I<H;I++){const X=h[I];if(X.cacheKey===S){U=X,++U.usedTimes;break}}return U===void 0&&(U=new Vg(s,S,x,a),h.push(U)),U}function T(x){if(--x.usedTimes===0){const S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),x.destroy()}}function P(x){l.remove(x)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:R,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:z}}function Yg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function Kg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function uc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fc(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,g,p,v,f){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:g,groupOrder:p,renderOrder:d.renderOrder,z:v,group:f},s[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=g,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=v,m.group=f),t++,m}function o(d,u,g,p,v,f){const m=r(d,u,g,p,v,f);g.transmission>0?n.push(m):g.transparent===!0?i.push(m):e.push(m)}function l(d,u,g,p,v,f){const m=r(d,u,g,p,v,f);g.transmission>0?n.unshift(m):g.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||Kg),n.length>1&&n.sort(u||uc),i.length>1&&i.sort(u||uc)}function h(){for(let d=t,u=s.length;d<u;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:h,sort:c}}function Zg(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new fc,s.set(n,[r])):i>=a.length?(r=new fc,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function jg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Yt};break;case"SpotLight":e={position:new D,direction:new D,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Jg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Qg=0;function t0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function e0(s){const t=new jg,e=Jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,a=new pe,r=new pe;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let g=0,p=0,v=0,f=0,m=0,y=0,_=0,b=0,R=0,A=0,T=0;c.sort(t0);for(let z=0,x=c.length;z<x;z++){const S=c[z],U=S.color,I=S.intensity,H=S.distance,X=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=U.r*I,d+=U.g*I,u+=U.b*I;else if(S.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(S.sh.coefficients[G],I);T++}else if(S.isDirectionalLight){const G=t.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const Z=S.shadow,$=e.get(S);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=S.shadow.matrix,y++}n.directional[g]=G,g++}else if(S.isSpotLight){const G=t.get(S);G.position.setFromMatrixPosition(S.matrixWorld),G.color.copy(U).multiplyScalar(I),G.distance=H,G.coneCos=Math.cos(S.angle),G.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),G.decay=S.decay,n.spot[v]=G;const Z=S.shadow;if(S.map&&(n.spotLightMap[R]=S.map,R++,Z.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[v]=Z.matrix,S.castShadow){const $=e.get(S);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=X,b++}v++}else if(S.isRectAreaLight){const G=t.get(S);G.color.copy(U).multiplyScalar(I),G.halfWidth.set(S.width*.5,0,0),G.halfHeight.set(0,S.height*.5,0),n.rectArea[f]=G,f++}else if(S.isPointLight){const G=t.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),G.distance=S.distance,G.decay=S.decay,S.castShadow){const Z=S.shadow,$=e.get(S);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=S.shadow.matrix,_++}n.point[p]=G,p++}else if(S.isHemisphereLight){const G=t.get(S);G.skyColor.copy(S.color).multiplyScalar(I),G.groundColor.copy(S.groundColor).multiplyScalar(I),n.hemi[m]=G,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==f||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==b||P.numSpotMaps!==R||P.numLightProbes!==T)&&(n.directional.length=g,n.spot.length=v,n.rectArea.length=f,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=f,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=b,P.numSpotMaps=R,P.numLightProbes=T,n.version=Qg++)}function l(c,h){let d=0,u=0,g=0,p=0,v=0;const f=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const _=c[m];if(_.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),d++}else if(_.isSpotLight){const b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),g++}else if(_.isRectAreaLight){const b=n.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),r.identity(),a.copy(_.matrixWorld),a.premultiply(f),r.extractRotation(a),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),p++}else if(_.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),u++}else if(_.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:n}}function pc(s){const t=new e0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function n0(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new pc(s),t.set(i,[o])):a>=r.length?(o=new pc(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class i0 extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class s0 extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const a0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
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
}`;function o0(s,t,e){let n=new sl;const i=new ne,a=new ne,r=new fe,o=new i0({depthPacking:Fd}),l=new s0,c={},h=e.maxTextureSize,d={[ci]:Je,[Je]:ci,[Ie]:Ie},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:a0,fragmentShader:r0}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const p=new nn;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(p,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let m=this.type;this.render=function(A,T,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const z=s.getRenderTarget(),x=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),U=s.state;U.setBlending(li),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=m!==Gn&&this.type===Gn,H=m===Gn&&this.type!==Gn;for(let X=0,G=A.length;X<G;X++){const Z=A[X],$=Z.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);const mt=$.getFrameExtents();if(i.multiply(mt),a.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/mt.x),i.x=a.x*mt.x,$.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/mt.y),i.y=a.y*mt.y,$.mapSize.y=a.y)),$.map===null||I===!0||H===!0){const St=this.type!==Gn?{minFilter:we,magFilter:we}:{};$.map!==null&&$.map.dispose(),$.map=new hi(i.x,i.y,St),$.map.texture.name=Z.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();const ut=$.getViewportCount();for(let St=0;St<ut;St++){const gt=$.getViewport(St);r.set(a.x*gt.x,a.y*gt.y,a.x*gt.z,a.y*gt.w),U.viewport(r),$.updateMatrices(Z,St),n=$.getFrustum(),b(T,P,$.camera,Z,this.type)}$.isPointLightShadow!==!0&&this.type===Gn&&y($,P),$.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(z,x,S)};function y(A,T){const P=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hi(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(T,null,P,u,v,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value=A.mapSize,g.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(T,null,P,g,v,null)}function _(A,T,P,z){let x=null;const S=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)x=S;else if(x=P.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=x.uuid,I=T.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let X=H[I];X===void 0&&(X=x.clone(),H[I]=X,T.addEventListener("dispose",R)),x=X}if(x.visible=T.visible,x.wireframe=T.wireframe,z===Gn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const U=s.properties.get(x);U.light=P}return x}function b(A,T,P,z,x){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const I=t.update(A),H=A.material;if(Array.isArray(H)){const X=I.groups;for(let G=0,Z=X.length;G<Z;G++){const $=X[G],mt=H[$.materialIndex];if(mt&&mt.visible){const ut=_(A,mt,z,x);A.onBeforeShadow(s,A,T,P,I,ut,$),s.renderBufferDirect(P,null,I,ut,A,$),A.onAfterShadow(s,A,T,P,I,ut,$)}}}else if(H.visible){const X=_(A,H,z,x);A.onBeforeShadow(s,A,T,P,I,X,null),s.renderBufferDirect(P,null,I,X,A,null),A.onAfterShadow(s,A,T,P,I,X,null)}}const U=A.children;for(let I=0,H=U.length;I<H;I++)b(U[I],T,P,z,x)}function R(A){A.target.removeEventListener("dispose",R);for(const P in c){const z=c[P],x=A.target.uuid;x in z&&(z[x].dispose(),delete z[x])}}}const l0={[Jr]:Qr,[to]:io,[eo]:so,[es]:no,[Qr]:Jr,[io]:to,[so]:eo,[no]:es};function c0(s){function t(){let N=!1;const At=new fe;let Y=null;const tt=new fe(0,0,0,0);return{setMask:function(yt){Y!==yt&&!N&&(s.colorMask(yt,yt,yt,yt),Y=yt)},setLocked:function(yt){N=yt},setClear:function(yt,bt,Xt,Te,Ge){Ge===!0&&(yt*=Te,bt*=Te,Xt*=Te),At.set(yt,bt,Xt,Te),tt.equals(At)===!1&&(s.clearColor(yt,bt,Xt,Te),tt.copy(At))},reset:function(){N=!1,Y=null,tt.set(-1,0,0,0)}}}function e(){let N=!1,At=!1,Y=null,tt=null,yt=null;return{setReversed:function(bt){At=bt},setTest:function(bt){bt?nt(s.DEPTH_TEST):ot(s.DEPTH_TEST)},setMask:function(bt){Y!==bt&&!N&&(s.depthMask(bt),Y=bt)},setFunc:function(bt){if(At&&(bt=l0[bt]),tt!==bt){switch(bt){case Jr:s.depthFunc(s.NEVER);break;case Qr:s.depthFunc(s.ALWAYS);break;case to:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case eo:s.depthFunc(s.EQUAL);break;case no:s.depthFunc(s.GEQUAL);break;case io:s.depthFunc(s.GREATER);break;case so:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=bt}},setLocked:function(bt){N=bt},setClear:function(bt){yt!==bt&&(s.clearDepth(bt),yt=bt)},reset:function(){N=!1,Y=null,tt=null,yt=null}}}function n(){let N=!1,At=null,Y=null,tt=null,yt=null,bt=null,Xt=null,Te=null,Ge=null;return{setTest:function(Qt){N||(Qt?nt(s.STENCIL_TEST):ot(s.STENCIL_TEST))},setMask:function(Qt){At!==Qt&&!N&&(s.stencilMask(Qt),At=Qt)},setFunc:function(Qt,Me,gn){(Y!==Qt||tt!==Me||yt!==gn)&&(s.stencilFunc(Qt,Me,gn),Y=Qt,tt=Me,yt=gn)},setOp:function(Qt,Me,gn){(bt!==Qt||Xt!==Me||Te!==gn)&&(s.stencilOp(Qt,Me,gn),bt=Qt,Xt=Me,Te=gn)},setLocked:function(Qt){N=Qt},setClear:function(Qt){Ge!==Qt&&(s.clearStencil(Qt),Ge=Qt)},reset:function(){N=!1,At=null,Y=null,tt=null,yt=null,bt=null,Xt=null,Te=null,Ge=null}}}const i=new t,a=new e,r=new n,o=new WeakMap,l=new WeakMap;let c={},h={},d=new WeakMap,u=[],g=null,p=!1,v=null,f=null,m=null,y=null,_=null,b=null,R=null,A=new Yt(0,0,0),T=0,P=!1,z=null,x=null,S=null,U=null,I=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,G=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=G>=1):Z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=G>=2);let $=null,mt={};const ut=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),gt=new fe().fromArray(ut),Kt=new fe().fromArray(St);function j(N,At,Y,tt){const yt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(N,bt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<Y;Xt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(At,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(At+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return bt}const at={};at[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),r.setClear(0),nt(s.DEPTH_TEST),a.setFunc(es),Ht(!1),Vt(Ml),nt(s.CULL_FACE),C(li);function nt(N){c[N]!==!0&&(s.enable(N),c[N]=!0)}function ot(N){c[N]!==!1&&(s.disable(N),c[N]=!1)}function et(N,At){return h[N]!==At?(s.bindFramebuffer(N,At),h[N]=At,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=At),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=At),!0):!1}function ct(N,At){let Y=u,tt=!1;if(N){Y=d.get(At),Y===void 0&&(Y=[],d.set(At,Y));const yt=N.textures;if(Y.length!==yt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Xt=yt.length;bt<Xt;bt++)Y[bt]=s.COLOR_ATTACHMENT0+bt;Y.length=yt.length,tt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,tt=!0);tt&&s.drawBuffers(Y)}function xt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const Lt={[Si]:s.FUNC_ADD,[cd]:s.FUNC_SUBTRACT,[hd]:s.FUNC_REVERSE_SUBTRACT};Lt[dd]=s.MIN,Lt[ud]=s.MAX;const Rt={[fd]:s.ZERO,[pd]:s.ONE,[md]:s.SRC_COLOR,[Zr]:s.SRC_ALPHA,[Md]:s.SRC_ALPHA_SATURATE,[_d]:s.DST_COLOR,[vd]:s.DST_ALPHA,[gd]:s.ONE_MINUS_SRC_COLOR,[jr]:s.ONE_MINUS_SRC_ALPHA,[yd]:s.ONE_MINUS_DST_COLOR,[xd]:s.ONE_MINUS_DST_ALPHA,[Sd]:s.CONSTANT_COLOR,[Ed]:s.ONE_MINUS_CONSTANT_COLOR,[bd]:s.CONSTANT_ALPHA,[Td]:s.ONE_MINUS_CONSTANT_ALPHA};function C(N,At,Y,tt,yt,bt,Xt,Te,Ge,Qt){if(N===li){p===!0&&(ot(s.BLEND),p=!1);return}if(p===!1&&(nt(s.BLEND),p=!0),N!==ld){if(N!==v||Qt!==P){if((f!==Si||_!==Si)&&(s.blendEquation(s.FUNC_ADD),f=Si,_=Si),Qt)switch(N){case Ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFunc(s.ONE,s.ONE);break;case El:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case El:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}m=null,y=null,b=null,R=null,A.set(0,0,0),T=0,v=N,P=Qt}return}yt=yt||At,bt=bt||Y,Xt=Xt||tt,(At!==f||yt!==_)&&(s.blendEquationSeparate(Lt[At],Lt[yt]),f=At,_=yt),(Y!==m||tt!==y||bt!==b||Xt!==R)&&(s.blendFuncSeparate(Rt[Y],Rt[tt],Rt[bt],Rt[Xt]),m=Y,y=tt,b=bt,R=Xt),(Te.equals(A)===!1||Ge!==T)&&(s.blendColor(Te.r,Te.g,Te.b,Ge),A.copy(Te),T=Ge),v=N,P=!1}function me(N,At){N.side===Ie?ot(s.CULL_FACE):nt(s.CULL_FACE);let Y=N.side===Je;At&&(Y=!Y),Ht(Y),N.blending===Ji&&N.transparent===!1?C(li):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),i.setMask(N.colorWrite);const tt=N.stencilWrite;r.setTest(tt),tt&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(N){z!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),z=N)}function Vt(N){N!==ad?(nt(s.CULL_FACE),N!==x&&(N===Ml?s.cullFace(s.BACK):N===rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ot(s.CULL_FACE),x=N}function Nt(N){N!==S&&(X&&s.lineWidth(N),S=N)}function oe(N,At,Y){N?(nt(s.POLYGON_OFFSET_FILL),(U!==At||I!==Y)&&(s.polygonOffset(At,Y),U=At,I=Y)):ot(s.POLYGON_OFFSET_FILL)}function Gt(N){N?nt(s.SCISSOR_TEST):ot(s.SCISSOR_TEST)}function w(N){N===void 0&&(N=s.TEXTURE0+H-1),$!==N&&(s.activeTexture(N),$=N)}function M(N,At,Y){Y===void 0&&($===null?Y=s.TEXTURE0+H-1:Y=$);let tt=mt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},mt[Y]=tt),(tt.type!==N||tt.texture!==At)&&($!==Y&&(s.activeTexture(Y),$=Y),s.bindTexture(N,At||at[N]),tt.type=N,tt.texture=At)}function V(){const N=mt[$];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(N){gt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),gt.copy(N))}function ft(N){Kt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Kt.copy(N))}function te(N,At){let Y=l.get(At);Y===void 0&&(Y=new WeakMap,l.set(At,Y));let tt=Y.get(N);tt===void 0&&(tt=s.getUniformBlockIndex(At,N.name),Y.set(N,tt))}function $t(N,At){const tt=l.get(At).get(N);o.get(At)!==tt&&(s.uniformBlockBinding(At,tt,N.__bindingPointIndex),o.set(At,tt))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},$=null,mt={},h={},d=new WeakMap,u=[],g=null,p=!1,v=null,f=null,m=null,y=null,_=null,b=null,R=null,A=new Yt(0,0,0),T=0,P=!1,z=null,x=null,S=null,U=null,I=null,gt.set(0,0,s.canvas.width,s.canvas.height),Kt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),a.reset(),r.reset()}return{buffers:{color:i,depth:a,stencil:r},enable:nt,disable:ot,bindFramebuffer:et,drawBuffers:ct,useProgram:xt,setBlending:C,setMaterial:me,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Nt,setPolygonOffset:oe,setScissorTest:Gt,activeTexture:w,bindTexture:M,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:Et,texImage3D:Wt,updateUBOMapping:te,uniformBlockBinding:$t,texStorage2D:ie,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:Dt,compressedTexSubImage2D:_t,compressedTexSubImage3D:wt,scissor:qt,viewport:ft,reset:de}}function mc(s,t,e,n){const i=h0(n);switch(e){case uh:return s*t;case ph:return s*t;case mh:return s*t*2;case Jo:return s*t/i.components*i.byteLength;case Qo:return s*t/i.components*i.byteLength;case gh:return s*t*2/i.components*i.byteLength;case tl:return s*t*2/i.components*i.byteLength;case fh:return s*t*3/i.components*i.byteLength;case En:return s*t*4/i.components*i.byteLength;case el:return s*t*4/i.components*i.byteLength;case Ta:case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case co:case uo:return Math.max(s,16)*Math.max(t,8)/4;case lo:case ho:return Math.max(s,8)*Math.max(t,8)/2;case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Lo:case Po:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vh:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Do:case No:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(s){switch(s){case $n:case ch:return{byteLength:1,components:1};case Fs:case hh:case Bs:return{byteLength:2,components:1};case Zo:case jo:return{byteLength:2,components:4};case Ci:case Ko:case Ln:return{byteLength:4,components:1};case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function d0(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap;let d;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,M){return g?new OffscreenCanvas(w,M):Ga("canvas")}function v(w,M,V){let J=1;const it=Gt(w);if((it.width>V||it.height>V)&&(J=V/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Q=Math.floor(J*it.width),Dt=Math.floor(J*it.height);d===void 0&&(d=p(Q,Dt));const _t=M?p(Q,Dt):d;return _t.width=Q,_t.height=Dt,_t.getContext("2d").drawImage(w,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Dt+")."),_t}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),w;return w}function f(w){return w.generateMipmaps&&w.minFilter!==we&&w.minFilter!==Mn}function m(w){s.generateMipmap(w)}function y(w,M,V,J,it=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=M;if(M===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),M===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),M===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),M===s.RGBA){const Dt=it?Fa:he.getTransfer(J);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=Dt===ye?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(w,M){let V;return w?M===null||M===Ci||M===ss?V=s.DEPTH24_STENCIL8:M===Ln?V=s.DEPTH32F_STENCIL8:M===Fs&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===ss?V=s.DEPTH_COMPONENT24:M===Ln?V=s.DEPTH_COMPONENT32F:M===Fs&&(V=s.DEPTH_COMPONENT16),V}function b(w,M){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==we&&w.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function R(w){const M=w.target;M.removeEventListener("dispose",R),T(M),M.isVideoTexture&&h.delete(M)}function A(w){const M=w.target;M.removeEventListener("dispose",A),z(M)}function T(w){const M=n.get(w);if(M.__webglInit===void 0)return;const V=w.source,J=u.get(V);if(J){const it=J[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&P(w),Object.keys(J).length===0&&u.delete(V)}n.remove(w)}function P(w){const M=n.get(w);s.deleteTexture(M.__webglTexture);const V=w.source,J=u.get(V);delete J[M.__cacheKey],r.memory.textures--}function z(w){const M=n.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let it=0;it<M.__webglFramebuffer[J].length;it++)s.deleteFramebuffer(M.__webglFramebuffer[J][it]);else s.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)s.deleteFramebuffer(M.__webglFramebuffer[J]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=w.textures;for(let J=0,it=V.length;J<it;J++){const Q=n.get(V[J]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(V[J])}n.remove(w)}let x=0;function S(){x=0}function U(){const w=x;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),x+=1,w}function I(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function H(w,M){const V=n.get(w);if(w.isVideoTexture&&Nt(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(V,w,M);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function X(w,M){const V=n.get(w);if(w.version>0&&V.__version!==w.version){Kt(V,w,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function G(w,M){const V=n.get(w);if(w.version>0&&V.__version!==w.version){Kt(V,w,M);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function Z(w,M){const V=n.get(w);if(w.version>0&&V.__version!==w.version){j(V,w,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}const $={[Os]:s.REPEAT,[Cn]:s.CLAMP_TO_EDGE,[oo]:s.MIRRORED_REPEAT},mt={[we]:s.NEAREST,[Ud]:s.NEAREST_MIPMAP_NEAREST,[Xs]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[nr]:s.LINEAR_MIPMAP_NEAREST,[bi]:s.LINEAR_MIPMAP_LINEAR},ut={[Bd]:s.NEVER,[qd]:s.ALWAYS,[zd]:s.LESS,[_h]:s.LEQUAL,[Gd]:s.EQUAL,[Wd]:s.GEQUAL,[Hd]:s.GREATER,[Vd]:s.NOTEQUAL};function St(w,M){if(M.type===Ln&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===nr||M.magFilter===Xs||M.magFilter===bi||M.minFilter===Mn||M.minFilter===nr||M.minFilter===Xs||M.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,$[M.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,$[M.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,$[M.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,mt[M.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,mt[M.minFilter]),M.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===we||M.minFilter!==Xs&&M.minFilter!==bi||M.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function gt(w,M){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",R));const J=M.source;let it=u.get(J);it===void 0&&(it={},u.set(J,it));const Q=I(M);if(Q!==w.__cacheKey){it[Q]===void 0&&(it[Q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),it[Q].usedTimes++;const Dt=it[w.__cacheKey];Dt!==void 0&&(it[w.__cacheKey].usedTimes--,Dt.usedTimes===0&&P(M)),w.__cacheKey=Q,w.__webglTexture=it[Q].texture}return V}function Kt(w,M,V){let J=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=s.TEXTURE_3D);const it=gt(w,M),Q=M.source;e.bindTexture(J,w.__webglTexture,s.TEXTURE0+V);const Dt=n.get(Q);if(Q.version!==Dt.__version||it===!0){e.activeTexture(s.TEXTURE0+V);const _t=he.getPrimaries(he.workingColorSpace),wt=M.colorSpace===ri?null:he.getPrimaries(M.colorSpace),ie=M.colorSpace===ri||_t===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let rt=v(M.image,!1,i.maxTextureSize);rt=oe(M,rt);const Et=a.convert(M.format,M.colorSpace),Wt=a.convert(M.type);let qt=y(M.internalFormat,Et,Wt,M.colorSpace,M.isVideoTexture);St(J,M);let ft;const te=M.mipmaps,$t=M.isVideoTexture!==!0,de=Dt.__version===void 0||it===!0,N=Q.dataReady,At=b(M,rt);if(M.isDepthTexture)qt=_(M.format===as,M.type),de&&($t?e.texStorage2D(s.TEXTURE_2D,1,qt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,qt,rt.width,rt.height,0,Et,Wt,null));else if(M.isDataTexture)if(te.length>0){$t&&de&&e.texStorage2D(s.TEXTURE_2D,At,qt,te[0].width,te[0].height);for(let Y=0,tt=te.length;Y<tt;Y++)ft=te[Y],$t?N&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,ft.width,ft.height,Et,Wt,ft.data):e.texImage2D(s.TEXTURE_2D,Y,qt,ft.width,ft.height,0,Et,Wt,ft.data);M.generateMipmaps=!1}else $t?(de&&e.texStorage2D(s.TEXTURE_2D,At,qt,rt.width,rt.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,Et,Wt,rt.data)):e.texImage2D(s.TEXTURE_2D,0,qt,rt.width,rt.height,0,Et,Wt,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$t&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,qt,te[0].width,te[0].height,rt.depth);for(let Y=0,tt=te.length;Y<tt;Y++)if(ft=te[Y],M.format!==En)if(Et!==null)if($t){if(N)if(M.layerUpdates.size>0){const yt=mc(ft.width,ft.height,M.format,M.type);for(const bt of M.layerUpdates){const Xt=ft.data.subarray(bt*yt/ft.data.BYTES_PER_ELEMENT,(bt+1)*yt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,bt,ft.width,ft.height,1,Et,Xt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,ft.width,ft.height,rt.depth,Et,ft.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,qt,ft.width,ft.height,rt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,ft.width,ft.height,rt.depth,Et,Wt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,qt,ft.width,ft.height,rt.depth,0,Et,Wt,ft.data)}else{$t&&de&&e.texStorage2D(s.TEXTURE_2D,At,qt,te[0].width,te[0].height);for(let Y=0,tt=te.length;Y<tt;Y++)ft=te[Y],M.format!==En?Et!==null?$t?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,ft.width,ft.height,Et,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,qt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?N&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,ft.width,ft.height,Et,Wt,ft.data):e.texImage2D(s.TEXTURE_2D,Y,qt,ft.width,ft.height,0,Et,Wt,ft.data)}else if(M.isDataArrayTexture)if($t){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,qt,rt.width,rt.height,rt.depth),N)if(M.layerUpdates.size>0){const Y=mc(rt.width,rt.height,M.format,M.type);for(const tt of M.layerUpdates){const yt=rt.data.subarray(tt*Y/rt.data.BYTES_PER_ELEMENT,(tt+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,Et,Wt,yt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Et,Wt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,qt,rt.width,rt.height,rt.depth,0,Et,Wt,rt.data);else if(M.isData3DTexture)$t?(de&&e.texStorage3D(s.TEXTURE_3D,At,qt,rt.width,rt.height,rt.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Et,Wt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,qt,rt.width,rt.height,rt.depth,0,Et,Wt,rt.data);else if(M.isFramebufferTexture){if(de)if($t)e.texStorage2D(s.TEXTURE_2D,At,qt,rt.width,rt.height);else{let Y=rt.width,tt=rt.height;for(let yt=0;yt<At;yt++)e.texImage2D(s.TEXTURE_2D,yt,qt,Y,tt,0,Et,Wt,null),Y>>=1,tt>>=1}}else if(te.length>0){if($t&&de){const Y=Gt(te[0]);e.texStorage2D(s.TEXTURE_2D,At,qt,Y.width,Y.height)}for(let Y=0,tt=te.length;Y<tt;Y++)ft=te[Y],$t?N&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Et,Wt,ft):e.texImage2D(s.TEXTURE_2D,Y,qt,Et,Wt,ft);M.generateMipmaps=!1}else if($t){if(de){const Y=Gt(rt);e.texStorage2D(s.TEXTURE_2D,At,qt,Y.width,Y.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Wt,rt)}else e.texImage2D(s.TEXTURE_2D,0,qt,Et,Wt,rt);f(M)&&m(J),Dt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function j(w,M,V){if(M.image.length!==6)return;const J=gt(w,M),it=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+V);const Q=n.get(it);if(it.version!==Q.__version||J===!0){e.activeTexture(s.TEXTURE0+V);const Dt=he.getPrimaries(he.workingColorSpace),_t=M.colorSpace===ri?null:he.getPrimaries(M.colorSpace),wt=M.colorSpace===ri||Dt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const ie=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!ie&&!rt?Et[tt]=v(M.image[tt],!0,i.maxCubemapSize):Et[tt]=rt?M.image[tt].image:M.image[tt],Et[tt]=oe(M,Et[tt]);const Wt=Et[0],qt=a.convert(M.format,M.colorSpace),ft=a.convert(M.type),te=y(M.internalFormat,qt,ft,M.colorSpace),$t=M.isVideoTexture!==!0,de=Q.__version===void 0||J===!0,N=it.dataReady;let At=b(M,Wt);St(s.TEXTURE_CUBE_MAP,M);let Y;if(ie){$t&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,te,Wt.width,Wt.height);for(let tt=0;tt<6;tt++){Y=Et[tt].mipmaps;for(let yt=0;yt<Y.length;yt++){const bt=Y[yt];M.format!==En?qt!==null?$t?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,0,0,bt.width,bt.height,qt,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,te,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,0,0,bt.width,bt.height,qt,ft,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,te,bt.width,bt.height,0,qt,ft,bt.data)}}}else{if(Y=M.mipmaps,$t&&de){Y.length>0&&At++;const tt=Gt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,At,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,qt,ft,Et[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Et[tt].width,Et[tt].height,0,qt,ft,Et[tt].data);for(let yt=0;yt<Y.length;yt++){const Xt=Y[yt].image[tt].image;$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,0,0,Xt.width,Xt.height,qt,ft,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,te,Xt.width,Xt.height,0,qt,ft,Xt.data)}}else{$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,qt,ft,Et[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,qt,ft,Et[tt]);for(let yt=0;yt<Y.length;yt++){const bt=Y[yt];$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,0,0,qt,ft,bt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,te,qt,ft,bt.image[tt])}}}f(M)&&m(s.TEXTURE_CUBE_MAP),Q.__version=it.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function at(w,M,V,J,it,Q){const Dt=a.convert(V.format,V.colorSpace),_t=a.convert(V.type),wt=y(V.internalFormat,Dt,_t,V.colorSpace);if(!n.get(M).__hasExternalTextures){const rt=Math.max(1,M.width>>Q),Et=Math.max(1,M.height>>Q);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,wt,rt,Et,M.depth,0,Dt,_t,null):e.texImage2D(it,Q,wt,rt,Et,0,Dt,_t,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),Vt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,it,n.get(V).__webglTexture,0,Ht(M)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,it,n.get(V).__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(w,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,w),M.depthBuffer){const J=M.depthTexture,it=J&&J.isDepthTexture?J.type:null,Q=_(M.stencilBuffer,it),Dt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=Ht(M);Vt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,Q,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,w)}else{const J=M.textures;for(let it=0;it<J.length;it++){const Q=J[it],Dt=a.convert(Q.format,Q.colorSpace),_t=a.convert(Q.type),wt=y(Q.internalFormat,Dt,_t,Q.colorSpace),ie=Ht(M);V&&Vt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,wt,M.width,M.height):Vt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,wt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,wt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ot(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);const J=n.get(M.depthTexture).__webglTexture,it=Ht(M);if(M.depthTexture.format===Qi)Vt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(M.depthTexture.format===as)Vt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function et(w){const M=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){const it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=J}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ot(M.__webglFramebuffer,w)}else if(V){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=s.createRenderbuffer(),nt(M.__webglDepthbuffer[J],w,!1);else{const it=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),nt(M.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(w,M,V){const J=n.get(w);M!==void 0&&at(J.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&et(w)}function xt(w){const M=w.texture,V=n.get(w),J=n.get(M);w.addEventListener("dispose",A);const it=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=M.version,r.memory.textures++),Q){V.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[_t]=[];for(let wt=0;wt<M.mipmaps.length;wt++)V.__webglFramebuffer[_t][wt]=s.createFramebuffer()}else V.__webglFramebuffer[_t]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let _t=0;_t<M.mipmaps.length;_t++)V.__webglFramebuffer[_t]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let _t=0,wt=it.length;_t<wt;_t++){const ie=n.get(it[_t]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),r.memory.textures++)}if(w.samples>0&&Vt(w)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let _t=0;_t<it.length;_t++){const wt=it[_t];V.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[_t]);const ie=a.convert(wt.format,wt.colorSpace),rt=a.convert(wt.type),Et=y(wt.internalFormat,ie,rt,wt.colorSpace,w.isXRRenderTarget===!0),Wt=Ht(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,Et,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,V.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(V.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),St(s.TEXTURE_CUBE_MAP,M);for(let _t=0;_t<6;_t++)if(M.mipmaps&&M.mipmaps.length>0)for(let wt=0;wt<M.mipmaps.length;wt++)at(V.__webglFramebuffer[_t][wt],w,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt);else at(V.__webglFramebuffer[_t],w,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);f(M)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let _t=0,wt=it.length;_t<wt;_t++){const ie=it[_t],rt=n.get(ie);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),St(s.TEXTURE_2D,ie),at(V.__webglFramebuffer,w,ie,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,0),f(ie)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let _t=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_t=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,J.__webglTexture),St(_t,M),M.mipmaps&&M.mipmaps.length>0)for(let wt=0;wt<M.mipmaps.length;wt++)at(V.__webglFramebuffer[wt],w,M,s.COLOR_ATTACHMENT0,_t,wt);else at(V.__webglFramebuffer,w,M,s.COLOR_ATTACHMENT0,_t,0);f(M)&&m(_t),e.unbindTexture()}w.depthBuffer&&et(w)}function Lt(w){const M=w.textures;for(let V=0,J=M.length;V<J;V++){const it=M[V];if(f(it)){const Q=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Dt=n.get(it).__webglTexture;e.bindTexture(Q,Dt),m(Q),e.unbindTexture()}}}const Rt=[],C=[];function me(w){if(w.samples>0){if(Vt(w)===!1){const M=w.textures,V=w.width,J=w.height;let it=s.COLOR_BUFFER_BIT;const Q=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(w),_t=M.length>1;if(_t)for(let wt=0;wt<M.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<M.length;wt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),_t){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const ie=n.get(M[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,V,J,0,0,V,J,it,s.NEAREST),l===!0&&(Rt.length=0,C.length=0,Rt.push(s.COLOR_ATTACHMENT0+wt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Rt.push(Q),C.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let wt=0;wt<M.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const ie=n.get(M[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,ie,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const M=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Ht(w){return Math.min(i.maxSamples,w.samples)}function Vt(w){const M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Nt(w){const M=r.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function oe(w,M){const V=w.colorSpace,J=w.format,it=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==Xn&&V!==ri&&(he.getTransfer(V)===ye?(J!==En||it!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Gt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=S,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=G,this.setTextureCube=Z,this.rebindTextures=ct,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Vt}function u0(s,t){function e(n,i=ri){let a;const r=he.getTransfer(i);if(n===$n)return s.UNSIGNED_BYTE;if(n===Zo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return s.BYTE;if(n===hh)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===Ko)return s.INT;if(n===Ci)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Bs)return s.HALF_FLOAT;if(n===uh)return s.ALPHA;if(n===fh)return s.RGB;if(n===En)return s.RGBA;if(n===ph)return s.LUMINANCE;if(n===mh)return s.LUMINANCE_ALPHA;if(n===Qi)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===Jo)return s.RED;if(n===Qo)return s.RED_INTEGER;if(n===gh)return s.RG;if(n===tl)return s.RG_INTEGER;if(n===el)return s.RGBA_INTEGER;if(n===Ta||n===Aa||n===wa||n===Ra)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===ho||n===uo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===lo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===fo||n===po)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===mo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===Eo||n===bo||n===To||n===Ao||n===wo||n===Ro||n===Co)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===go)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ca||n===Lo||n===Po)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ca)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vh||n===Io||n===Do||n===No)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ca)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class f0 extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const f=e.getJointPose(v,n),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,p=.005;c.inputState.pinching&&u>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const m0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g0=`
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

}`;class v0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new qe,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:m0,fragmentShader:g0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x0 extends os{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,g=null,p=null;const v=new v0,f=e.getContextAttributes();let m=null,y=null;const _=[],b=[],R=new ne;let A=null;const T=new en;T.layers.enable(1),T.viewport=new fe;const P=new en;P.layers.enable(2),P.viewport=new fe;const z=[T,P],x=new f0;x.layers.enable(1),x.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let at=_[j];return at===void 0&&(at=new Lr,_[j]=at),at.getTargetRaySpace()},this.getControllerGrip=function(j){let at=_[j];return at===void 0&&(at=new Lr,_[j]=at),at.getGripSpace()},this.getHand=function(j){let at=_[j];return at===void 0&&(at=new Lr,_[j]=at),at.getHandSpace()};function I(j){const at=b.indexOf(j.inputSource);if(at===-1)return;const nt=_[at];nt!==void 0&&(nt.update(j.inputSource,j.frame,c||r),nt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",X);for(let j=0;j<_.length;j++){const at=b[j];at!==null&&(b[j]=null,_[j].disconnect(at))}S=null,U=null,v.reset(),t.setRenderTarget(m),g=null,u=null,d=null,i=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",H),i.addEventListener("inputsourceschange",X),f.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const at={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new hi(g.framebufferWidth,g.framebufferHeight,{format:En,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let at=null,nt=null,ot=null;f.depth&&(ot=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=f.stencil?as:Qi,nt=f.stencil?ss:Ci);const et={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:a};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(et),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new hi(u.textureWidth,u.textureHeight,{format:En,type:$n,depthTexture:new Ih(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(j){for(let at=0;at<j.removed.length;at++){const nt=j.removed[at],ot=b.indexOf(nt);ot>=0&&(b[ot]=null,_[ot].disconnect(nt))}for(let at=0;at<j.added.length;at++){const nt=j.added[at];let ot=b.indexOf(nt);if(ot===-1){for(let ct=0;ct<_.length;ct++)if(ct>=b.length){b.push(nt),ot=ct;break}else if(b[ct]===null){b[ct]=nt,ot=ct;break}if(ot===-1)break}const et=_[ot];et&&et.connect(nt)}}const G=new D,Z=new D;function $(j,at,nt){G.setFromMatrixPosition(at.matrixWorld),Z.setFromMatrixPosition(nt.matrixWorld);const ot=G.distanceTo(Z),et=at.projectionMatrix.elements,ct=nt.projectionMatrix.elements,xt=et[14]/(et[10]-1),Lt=et[14]/(et[10]+1),Rt=(et[9]+1)/et[5],C=(et[9]-1)/et[5],me=(et[8]-1)/et[0],Ht=(ct[8]+1)/ct[0],Vt=xt*me,Nt=xt*Ht,oe=ot/(-me+Ht),Gt=oe*-me;if(at.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Gt),j.translateZ(oe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),et[10]===-1)j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const w=xt+oe,M=Lt+oe,V=Vt-Gt,J=Nt+(ot-Gt),it=Rt*Lt/M*w,Q=C*Lt/M*w;j.projectionMatrix.makePerspective(V,J,it,Q,w,M),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function mt(j,at){at===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(at.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let at=j.near,nt=j.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(nt=v.depthFar)),x.near=P.near=T.near=at,x.far=P.far=T.far=nt,(S!==x.near||U!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,U=x.far);const ot=j.parent,et=x.cameras;mt(x,ot);for(let ct=0;ct<et.length;ct++)mt(et[ct],ot);et.length===2?$(x,T,P):x.projectionMatrix.copy(T.projectionMatrix),ut(j,x,ot)};function ut(j,at,nt){nt===null?j.matrix.copy(at.matrixWorld):(j.matrix.copy(nt.matrixWorld),j.matrix.invert(),j.matrix.multiply(at.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ks*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let St=null;function gt(j,at){if(h=at.getViewerPose(c||r),p=at,h!==null){const nt=h.views;g!==null&&(t.setRenderTargetFramebuffer(y,g.framebuffer),t.setRenderTarget(y));let ot=!1;nt.length!==x.cameras.length&&(x.cameras.length=0,ot=!0);for(let ct=0;ct<nt.length;ct++){const xt=nt[ct];let Lt=null;if(g!==null)Lt=g.getViewport(xt);else{const C=d.getViewSubImage(u,xt);Lt=C.viewport,ct===0&&(t.setRenderTargetTextures(y,C.colorTexture,u.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(y))}let Rt=z[ct];Rt===void 0&&(Rt=new en,Rt.layers.enable(ct),Rt.viewport=new fe,z[ct]=Rt),Rt.matrix.fromArray(xt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(xt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),ct===0&&(x.matrix.copy(Rt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ot===!0&&x.cameras.push(Rt)}const et=i.enabledFeatures;if(et&&et.includes("depth-sensing")){const ct=d.getDepthInformation(nt[0]);ct&&ct.isValid&&ct.texture&&v.init(t,ct,i.renderState)}}for(let nt=0;nt<_.length;nt++){const ot=b[nt],et=_[nt];ot!==null&&et!==void 0&&et.update(ot,at,c||r)}St&&St(j,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}const Kt=new Ph;Kt.setAnimationLoop(gt),this.setAnimationLoop=function(j){St=j},this.dispose=function(){}}}const _i=new In,_0=new pe;function y0(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Rh(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,y,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(f,m):m.isMeshToonMaterial?(a(f,m),d(f,m)):m.isMeshPhongMaterial?(a(f,m),h(f,m)):m.isMeshStandardMaterial?(a(f,m),u(f,m),m.isMeshPhysicalMaterial&&g(f,m,b)):m.isMeshMatcapMaterial?(a(f,m),p(f,m)):m.isMeshDepthMaterial?a(f,m):m.isMeshDistanceMaterial?(a(f,m),v(f,m)):m.isMeshNormalMaterial?a(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,_):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Je&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Je&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const y=t.get(m),_=y.envMap,b=y.envMapRotation;_&&(f.envMap.value=_,_i.copy(b),_i.x*=-1,_i.y*=-1,_i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),f.envMapRotation.value.setFromMatrix4(_0.makeRotationFromEuler(_i)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=_*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){const y=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function M0(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const b=_.program;n.uniformBlockBinding(y,b)}function c(y,_){let b=i[y.id];b===void 0&&(p(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",f));const R=_.program;n.updateUBOMapping(y,R);const A=t.render.frame;a[y.id]!==A&&(u(y),a[y.id]=A)}function h(y){const _=d();y.__bindingPointIndex=_;const b=s.createBuffer(),R=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,b),b}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=i[y.id],b=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,T=b.length;A<T;A++){const P=Array.isArray(b[A])?b[A]:[b[A]];for(let z=0,x=P.length;z<x;z++){const S=P[z];if(g(S,A,z,R)===!0){const U=S.__offset,I=Array.isArray(S.value)?S.value:[S.value];let H=0;for(let X=0;X<I.length;X++){const G=I[X],Z=v(G);typeof G=="number"||typeof G=="boolean"?(S.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,U+H,S.__data)):G.isMatrix3?(S.__data[0]=G.elements[0],S.__data[1]=G.elements[1],S.__data[2]=G.elements[2],S.__data[3]=0,S.__data[4]=G.elements[3],S.__data[5]=G.elements[4],S.__data[6]=G.elements[5],S.__data[7]=0,S.__data[8]=G.elements[6],S.__data[9]=G.elements[7],S.__data[10]=G.elements[8],S.__data[11]=0):(G.toArray(S.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(y,_,b,R){const A=y.value,T=_+"_"+b;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{const P=R[T];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return R[T]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function p(y){const _=y.uniforms;let b=0;const R=16;for(let T=0,P=_.length;T<P;T++){const z=Array.isArray(_[T])?_[T]:[_[T]];for(let x=0,S=z.length;x<S;x++){const U=z[x],I=Array.isArray(U.value)?U.value:[U.value];for(let H=0,X=I.length;H<X;H++){const G=I[H],Z=v(G),$=b%R,mt=$%Z.boundary,ut=$+mt;b+=mt,ut!==0&&R-ut<Z.storage&&(b+=R-ut),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=Z.storage}}}const A=b%R;return A>0&&(b+=R-A),y.__size=b,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function f(y){const _=y.target;_.removeEventListener("dispose",f);const b=r.indexOf(_.__bindingPointIndex);r.splice(b,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete a[_.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}class S0{constructor(t={}){const{canvas:e=lu(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const g=new Uint32Array(4),p=new Int32Array(4);let v=null,f=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=Wn,this.toneMappingExposure=1;const _=this;let b=!1,R=0,A=0,T=null,P=-1,z=null;const x=new fe,S=new fe;let U=null;const I=new Yt(0);let H=0,X=e.width,G=e.height,Z=1,$=null,mt=null;const ut=new fe(0,0,X,G),St=new fe(0,0,X,G);let gt=!1;const Kt=new sl;let j=!1,at=!1;const nt=new pe,ot=new pe,et=new D,ct=new fe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function Rt(){return T===null?Z:1}let C=n;function me(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xo}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),C===null){const O="webgl2";if(C=me(O,E),C===null)throw me(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ht,Vt,Nt,oe,Gt,w,M,V,J,it,Q,Dt,_t,wt,ie,rt,Et,Wt,qt,ft,te,$t,de,N;function At(){Ht=new wm(C),Ht.init(),$t=new u0(C,Ht),Vt=new Mm(C,Ht,t,$t),Nt=new c0(C),Vt.reverseDepthBuffer&&Nt.buffers.depth.setReversed(!0),oe=new Lm(C),Gt=new Yg,w=new d0(C,Ht,Nt,Gt,Vt,$t,oe),M=new Em(_),V=new Am(_),J=new Ou(C),de=new _m(C,J),it=new Rm(C,J,oe,de),Q=new Im(C,it,J,oe),qt=new Pm(C,Vt,w),rt=new Sm(Gt),Dt=new Xg(_,M,V,Ht,Vt,de,rt),_t=new y0(_,Gt),wt=new Zg,ie=new n0(Ht),Wt=new xm(_,M,V,Nt,Q,u,l),Et=new o0(_,Q,Vt),N=new M0(C,oe,Vt,Nt),ft=new ym(C,Ht,oe),te=new Cm(C,Ht,oe),oe.programs=Dt.programs,_.capabilities=Vt,_.extensions=Ht,_.properties=Gt,_.renderLists=wt,_.shadowMap=Et,_.state=Nt,_.info=oe}At();const Y=new x0(_,C);this.xr=Y,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E!==void 0&&(Z=E,this.setSize(X,G,!1))},this.getSize=function(E){return E.set(X,G)},this.setSize=function(E,O,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,G=O,e.width=Math.floor(E*Z),e.height=Math.floor(O*Z),W===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(X*Z,G*Z).floor()},this.setDrawingBufferSize=function(E,O,W){X=E,G=O,Z=W,e.width=Math.floor(E*W),e.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(x)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,O,W,q){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,O,W,q),Nt.viewport(x.copy(ut).multiplyScalar(Z).round())},this.getScissor=function(E){return E.copy(St)},this.setScissor=function(E,O,W,q){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,O,W,q),Nt.scissor(S.copy(St).multiplyScalar(Z).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(E){Nt.setScissorTest(gt=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(E=!0,O=!0,W=!0){let q=0;if(E){let F=!1;if(T!==null){const lt=T.texture.format;F=lt===el||lt===tl||lt===Qo}if(F){const lt=T.texture.type,Mt=lt===$n||lt===Ci||lt===Fs||lt===ss||lt===Zo||lt===jo,Ct=Wt.getClearColor(),pt=Wt.getClearAlpha(),kt=Ct.r,zt=Ct.g,Ut=Ct.b;Mt?(g[0]=kt,g[1]=zt,g[2]=Ut,g[3]=pt,C.clearBufferuiv(C.COLOR,0,g)):(p[0]=kt,p[1]=zt,p[2]=Ut,p[3]=pt,C.clearBufferiv(C.COLOR,0,p))}else q|=C.COLOR_BUFFER_BIT}O&&(q|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),W&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),wt.dispose(),ie.dispose(),Gt.dispose(),M.dispose(),V.dispose(),Q.dispose(),de.dispose(),N.dispose(),Dt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",fs),Y.removeEventListener("sessionend",Gs),Dn.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const E=oe.autoReset,O=Et.enabled,W=Et.autoUpdate,q=Et.needsUpdate,F=Et.type;At(),oe.autoReset=E,Et.enabled=O,Et.autoUpdate=W,Et.needsUpdate=q,Et.type=F}function bt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){const O=E.target;O.removeEventListener("dispose",Xt),Te(O)}function Te(E){Ge(E),Gt.remove(E)}function Ge(E){const O=Gt.get(E).programs;O!==void 0&&(O.forEach(function(W){Dt.releaseProgram(W)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,q,F,lt){O===null&&(O=xt);const Mt=F.isMesh&&F.matrixWorld.determinant()<0,Ct=Ws(E,O,W,q,F);Nt.setMaterial(q,Mt);let pt=W.index,kt=1;if(q.wireframe===!0){if(pt=it.getWireframeAttribute(W),pt===void 0)return;kt=2}const zt=W.drawRange,Ut=W.attributes.position;let le=zt.start*kt,ue=(zt.start+zt.count)*kt;lt!==null&&(le=Math.max(le,lt.start*kt),ue=Math.min(ue,(lt.start+lt.count)*kt)),pt!==null?(le=Math.max(le,0),ue=Math.min(ue,pt.count)):Ut!=null&&(le=Math.max(le,0),ue=Math.min(ue,Ut.count));const ge=ue-le;if(ge<0||ge===1/0)return;de.setup(F,q,Ct,W,pt);let ke,re=ft;if(pt!==null&&(ke=J.get(pt),re=te,re.setIndex(ke)),F.isMesh)q.wireframe===!0?(Nt.setLineWidth(q.wireframeLinewidth*Rt()),re.setMode(C.LINES)):re.setMode(C.TRIANGLES);else if(F.isLine){let Ot=q.linewidth;Ot===void 0&&(Ot=1),Nt.setLineWidth(Ot*Rt()),F.isLineSegments?re.setMode(C.LINES):F.isLineLoop?re.setMode(C.LINE_LOOP):re.setMode(C.LINE_STRIP)}else F.isPoints?re.setMode(C.POINTS):F.isSprite&&re.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)re.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))re.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ot=F._multiDrawStarts,Pe=F._multiDrawCounts,se=F._multiDrawCount,Ye=pt?J.get(pt).bytesPerElement:1,Zn=Gt.get(q).currentProgram.getUniforms();for(let Ke=0;Ke<se;Ke++)Zn.setValue(C,"_gl_DrawID",Ke),re.render(Ot[Ke]/Ye,Pe[Ke])}else if(F.isInstancedMesh)re.renderInstances(le,ge,F.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pe=Math.min(W.instanceCount,Ot);re.renderInstances(le,ge,Pe)}else re.render(le,ge)};function Qt(E,O,W){E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,Ii(E,O,W),E.side=ci,E.needsUpdate=!0,Ii(E,O,W),E.side=Ie):Ii(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),f=ie.get(W),f.init(O),y.push(f),W.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),E!==W&&E.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const q=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const lt=F.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){const Ct=lt[Mt];Qt(Ct,W,F),q.add(Ct)}else Qt(lt,W,F),q.add(lt)}),y.pop(),f=null,q},this.compileAsync=function(E,O,W=null){const q=this.compile(E,O,W);return new Promise(F=>{function lt(){if(q.forEach(function(Mt){Gt.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){F(E);return}setTimeout(lt,10)}Ht.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Me=null;function gn(E){Me&&Me(E)}function fs(){Dn.stop()}function Gs(){Dn.start()}const Dn=new Ph;Dn.setAnimationLoop(gn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(E){Me=E,Y.setAnimationLoop(E),E===null?Dn.stop():Dn.start()},Y.addEventListener("sessionstart",fs),Y.addEventListener("sessionend",Gs),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,T),f=ie.get(E,y.length),f.init(O),y.push(f),ot.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Kt.setFromProjectionMatrix(ot),at=this.localClippingEnabled,j=rt.init(this.clippingPlanes,at),v=wt.get(E,m.length),v.init(),m.push(v),Y.enabled===!0&&Y.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&ps(lt,O,-1/0,_.sortObjects)}ps(E,O,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort($,mt),Lt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Lt&&Wt.addToRenderList(v,E),this.info.render.frame++,j===!0&&rt.beginShadows();const W=f.state.shadowsArray;Et.render(W,E,O),j===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=v.opaque,F=v.transmissive;if(f.setupLights(),O.isArrayCamera){const lt=O.cameras;if(F.length>0)for(let Mt=0,Ct=lt.length;Mt<Ct;Mt++){const pt=lt[Mt];Vs(q,F,E,pt)}Lt&&Wt.render(E);for(let Mt=0,Ct=lt.length;Mt<Ct;Mt++){const pt=lt[Mt];Hs(v,E,pt,pt.viewport)}}else F.length>0&&Vs(q,F,E,O),Lt&&Wt.render(E),Hs(v,E,O);T!==null&&(w.updateMultisampleRenderTarget(T),w.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(_,E,O),de.resetDefaultState(),P=-1,z=null,y.pop(),y.length>0?(f=y[y.length-1],j===!0&&rt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function ps(E,O,W,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Kt.intersectsSprite(E)){q&&ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ot);const Mt=Q.update(E),Ct=E.material;Ct.visible&&v.push(E,Mt,Ct,W,ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Kt.intersectsObject(E))){const Mt=Q.update(E),Ct=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ct.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ct.copy(Mt.boundingSphere.center)),ct.applyMatrix4(E.matrixWorld).applyMatrix4(ot)),Array.isArray(Ct)){const pt=Mt.groups;for(let kt=0,zt=pt.length;kt<zt;kt++){const Ut=pt[kt],le=Ct[Ut.materialIndex];le&&le.visible&&v.push(E,Mt,le,W,ct.z,Ut)}}else Ct.visible&&v.push(E,Mt,Ct,W,ct.z,null)}}const lt=E.children;for(let Mt=0,Ct=lt.length;Mt<Ct;Mt++)ps(lt[Mt],O,W,q)}function Hs(E,O,W,q){const F=E.opaque,lt=E.transmissive,Mt=E.transparent;f.setupLightsView(W),j===!0&&rt.setGlobalState(_.clippingPlanes,W),q&&Nt.viewport(x.copy(q)),F.length>0&&Yn(F,O,W),lt.length>0&&Yn(lt,O,W),Mt.length>0&&Yn(Mt,O,W),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Vs(E,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new hi(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Bs:$n,minFilter:bi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const lt=f.state.transmissionRenderTarget[q.id],Mt=q.viewport||x;lt.setSize(Mt.z,Mt.w);const Ct=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(I),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Lt&&Wt.render(W);const pt=_.toneMapping;_.toneMapping=Wn;const kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),j===!0&&rt.setGlobalState(_.clippingPlanes,q),Yn(E,W,q),w.updateMultisampleRenderTarget(lt),w.updateRenderTargetMipmap(lt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ut=0,le=O.length;Ut<le;Ut++){const ue=O[Ut],ge=ue.object,ke=ue.geometry,re=ue.material,Ot=ue.group;if(re.side===Ie&&ge.layers.test(q.layers)){const Pe=re.side;re.side=Je,re.needsUpdate=!0,Kn(ge,W,q,ke,re,Ot),re.side=Pe,re.needsUpdate=!0,zt=!0}}zt===!0&&(w.updateMultisampleRenderTarget(lt),w.updateRenderTargetMipmap(lt))}_.setRenderTarget(Ct),_.setClearColor(I,H),kt!==void 0&&(q.viewport=kt),_.toneMapping=pt}function Yn(E,O,W){const q=O.isScene===!0?O.overrideMaterial:null;for(let F=0,lt=E.length;F<lt;F++){const Mt=E[F],Ct=Mt.object,pt=Mt.geometry,kt=q===null?Mt.material:q,zt=Mt.group;Ct.layers.test(W.layers)&&Kn(Ct,O,W,pt,kt,zt)}}function Kn(E,O,W,q,F,lt){E.onBeforeRender(_,O,W,q,F,lt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,O,W,q,E,lt),F.transparent===!0&&F.side===Ie&&F.forceSinglePass===!1?(F.side=Je,F.needsUpdate=!0,_.renderBufferDirect(W,O,q,F,E,lt),F.side=ci,F.needsUpdate=!0,_.renderBufferDirect(W,O,q,F,E,lt),F.side=Ie):_.renderBufferDirect(W,O,q,F,E,lt),E.onAfterRender(_,O,W,q,F,lt)}function Ii(E,O,W){O.isScene!==!0&&(O=xt);const q=Gt.get(E),F=f.state.lights,lt=f.state.shadowsArray,Mt=F.state.version,Ct=Dt.getParameters(E,F.state,lt,O,W),pt=Dt.getProgramCacheKey(Ct);let kt=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?V:M).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",Xt),kt=new Map,q.programs=kt);let zt=kt.get(pt);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===Mt)return gs(E,Ct),zt}else Ct.uniforms=Dt.getUniforms(E),E.onBeforeCompile(Ct,_),zt=Dt.acquireProgram(Ct,pt),kt.set(pt,zt),q.uniforms=Ct.uniforms;const Ut=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=rt.uniform),gs(E,Ct),q.needsLights=qs(E),q.lightsStateVersion=Mt,q.needsLights&&(Ut.ambientLightColor.value=F.state.ambient,Ut.lightProbe.value=F.state.probe,Ut.directionalLights.value=F.state.directional,Ut.directionalLightShadows.value=F.state.directionalShadow,Ut.spotLights.value=F.state.spot,Ut.spotLightShadows.value=F.state.spotShadow,Ut.rectAreaLights.value=F.state.rectArea,Ut.ltc_1.value=F.state.rectAreaLTC1,Ut.ltc_2.value=F.state.rectAreaLTC2,Ut.pointLights.value=F.state.point,Ut.pointLightShadows.value=F.state.pointShadow,Ut.hemisphereLights.value=F.state.hemi,Ut.directionalShadowMap.value=F.state.directionalShadowMap,Ut.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ut.spotShadowMap.value=F.state.spotShadowMap,Ut.spotLightMatrix.value=F.state.spotLightMatrix,Ut.spotLightMap.value=F.state.spotLightMap,Ut.pointShadowMap.value=F.state.pointShadowMap,Ut.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=zt,q.uniformsList=null,zt}function ms(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Pa.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function gs(E,O){const W=Gt.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Ws(E,O,W,q,F){O.isScene!==!0&&(O=xt),w.resetTextureUnits();const lt=O.fog,Mt=q.isMeshStandardMaterial?O.environment:null,Ct=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Xn,pt=(q.isMeshStandardMaterial?V:M).get(q.envMap||Mt),kt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!W.morphAttributes.position,le=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color;let ge=Wn;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ge=_.toneMapping);const ke=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=ke!==void 0?ke.length:0,Ot=Gt.get(q),Pe=f.state.lights;if(j===!0&&(at===!0||E!==z)){const tn=E===z&&q.id===P;rt.setState(q,E,tn)}let se=!1;q.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Pe.state.version||Ot.outputColorSpace!==Ct||F.isBatchedMesh&&Ot.batching===!1||!F.isBatchedMesh&&Ot.batching===!0||F.isBatchedMesh&&Ot.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ot.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ot.instancing===!1||!F.isInstancedMesh&&Ot.instancing===!0||F.isSkinnedMesh&&Ot.skinning===!1||!F.isSkinnedMesh&&Ot.skinning===!0||F.isInstancedMesh&&Ot.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ot.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ot.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ot.instancingMorph===!1&&F.morphTexture!==null||Ot.envMap!==pt||q.fog===!0&&Ot.fog!==lt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==rt.numPlanes||Ot.numIntersection!==rt.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==zt||Ot.morphTargets!==Ut||Ot.morphNormals!==le||Ot.morphColors!==ue||Ot.toneMapping!==ge||Ot.morphTargetsCount!==re)&&(se=!0):(se=!0,Ot.__version=q.version);let Ye=Ot.currentProgram;se===!0&&(Ye=Ii(q,O,F));let Zn=!1,Ke=!1,ui=!1;const xe=Ye.getUniforms(),sn=Ot.uniforms;if(Nt.useProgram(Ye.program)&&(Zn=!0,Ke=!0,ui=!0),q.id!==P&&(P=q.id,Ke=!0),Zn||z!==E){Vt.reverseDepthBuffer?(nt.copy(E.projectionMatrix),hu(nt),du(nt),xe.setValue(C,"projectionMatrix",nt)):xe.setValue(C,"projectionMatrix",E.projectionMatrix),xe.setValue(C,"viewMatrix",E.matrixWorldInverse);const tn=xe.map.cameraPosition;tn!==void 0&&tn.setValue(C,et.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&xe.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,Ke=!0,ui=!0)}if(F.isSkinnedMesh){xe.setOptional(C,F,"bindMatrix"),xe.setOptional(C,F,"bindMatrixInverse");const tn=F.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),xe.setValue(C,"boneTexture",tn.boneTexture,w))}F.isBatchedMesh&&(xe.setOptional(C,F,"batchingTexture"),xe.setValue(C,"batchingTexture",F._matricesTexture,w),xe.setOptional(C,F,"batchingIdTexture"),xe.setValue(C,"batchingIdTexture",F._indirectTexture,w),xe.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&xe.setValue(C,"batchingColorTexture",F._colorsTexture,w));const jn=W.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&qt.update(F,W,Ye),(Ke||Ot.receiveShadow!==F.receiveShadow)&&(Ot.receiveShadow=F.receiveShadow,xe.setValue(C,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(sn.envMap.value=pt,sn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(sn.envMapIntensity.value=O.environmentIntensity),Ke&&(xe.setValue(C,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&vs(sn,ui),lt&&q.fog===!0&&_t.refreshFogUniforms(sn,lt),_t.refreshMaterialUniforms(sn,q,Z,G,f.state.transmissionRenderTarget[E.id]),Pa.upload(C,ms(Ot),sn,w)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Pa.upload(C,ms(Ot),sn,w),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(C,"center",F.center),xe.setValue(C,"modelViewMatrix",F.modelViewMatrix),xe.setValue(C,"normalMatrix",F.normalMatrix),xe.setValue(C,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const tn=q.uniformsGroups;for(let xs=0,k=tn.length;xs<k;xs++){const K=tn[xs];N.update(K,Ye),N.bind(K,Ye)}}return Ye}function vs(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function qs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,O,W){Gt.get(E.texture).__webglTexture=O,Gt.get(E.depthTexture).__webglTexture=W;const q=Gt.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const W=Gt.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,W=0){T=E,R=O,A=W;let q=!0,F=null,lt=!1,Mt=!1;if(E){const pt=Gt.get(E);if(pt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(C.FRAMEBUFFER,null),q=!1;else if(pt.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(pt.__hasExternalTextures)w.rebindTextures(E,Gt.get(E.texture).__webglTexture,Gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ut=E.depthTexture;if(pt.__boundDepthTexture!==Ut){if(Ut!==null&&Gt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Mt=!0);const zt=Gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?F=zt[O][W]:F=zt[O],lt=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?F=Gt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?F=zt[W]:F=zt,x.copy(E.viewport),S.copy(E.scissor),U=E.scissorTest}else x.copy(ut).multiplyScalar(Z).floor(),S.copy(St).multiplyScalar(Z).floor(),U=gt;if(Nt.bindFramebuffer(C.FRAMEBUFFER,F)&&q&&Nt.drawBuffers(E,F),Nt.viewport(x),Nt.scissor(S),Nt.setScissorTest(U),lt){const pt=Gt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,W)}else if(Mt){const pt=Gt.get(E.texture),kt=O||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,pt.__webglTexture,W||0,kt)}P=-1},this.readRenderTargetPixels=function(E,O,W,q,F,lt,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ct=Ct[Mt]),Ct){Nt.bindFramebuffer(C.FRAMEBUFFER,Ct);try{const pt=E.texture,kt=pt.format,zt=pt.type;if(!Vt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&W>=0&&W<=E.height-F&&C.readPixels(O,W,q,F,$t.convert(kt),$t.convert(zt),lt)}finally{const pt=T!==null?Gt.get(T).__webglFramebuffer:null;Nt.bindFramebuffer(C.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(E,O,W,q,F,lt,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ct=Ct[Mt]),Ct){const pt=E.texture,kt=pt.format,zt=pt.type;if(!Vt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-q&&W>=0&&W<=E.height-F){Nt.bindFramebuffer(C.FRAMEBUFFER,Ct);const Ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.bufferData(C.PIXEL_PACK_BUFFER,lt.byteLength,C.STREAM_READ),C.readPixels(O,W,q,F,$t.convert(kt),$t.convert(zt),0);const le=T!==null?Gt.get(T).__webglFramebuffer:null;Nt.bindFramebuffer(C.FRAMEBUFFER,le);const ue=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await cu(C,ue,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,lt),C.deleteBuffer(Ut),C.deleteSync(ue),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,W=0){E.isTexture!==!0&&(La("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-W),F=Math.floor(E.image.width*q),lt=Math.floor(E.image.height*q),Mt=O!==null?O.x:0,Ct=O!==null?O.y:0;w.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,Mt,Ct,F,lt),Nt.unbindTexture()},this.copyTextureToTexture=function(E,O,W=null,q=null,F=0){E.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],O=arguments[2],F=arguments[3]||0,W=null);let lt,Mt,Ct,pt,kt,zt;W!==null?(lt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Ct=W.min.x,pt=W.min.y):(lt=E.image.width,Mt=E.image.height,Ct=0,pt=0),q!==null?(kt=q.x,zt=q.y):(kt=0,zt=0);const Ut=$t.convert(O.format),le=$t.convert(O.type);w.setTexture2D(O,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const ue=C.getParameter(C.UNPACK_ROW_LENGTH),ge=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ke=C.getParameter(C.UNPACK_SKIP_PIXELS),re=C.getParameter(C.UNPACK_SKIP_ROWS),Ot=C.getParameter(C.UNPACK_SKIP_IMAGES),Pe=E.isCompressedTexture?E.mipmaps[F]:E.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Pe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Pe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ct),C.pixelStorei(C.UNPACK_SKIP_ROWS,pt),E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,F,kt,zt,lt,Mt,Ut,le,Pe.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,F,kt,zt,Pe.width,Pe.height,Ut,Pe.data):C.texSubImage2D(C.TEXTURE_2D,F,kt,zt,lt,Mt,Ut,le,Pe),C.pixelStorei(C.UNPACK_ROW_LENGTH,ue),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ge),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ke),C.pixelStorei(C.UNPACK_SKIP_ROWS,re),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ot),F===0&&O.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),Nt.unbindTexture()},this.copyTextureToTexture3D=function(E,O,W=null,q=null,F=0){E.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,E=arguments[2],O=arguments[3],F=arguments[4]||0);let lt,Mt,Ct,pt,kt,zt,Ut,le,ue;const ge=E.isCompressedTexture?E.mipmaps[F]:E.image;W!==null?(lt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Ct=W.max.z-W.min.z,pt=W.min.x,kt=W.min.y,zt=W.min.z):(lt=ge.width,Mt=ge.height,Ct=ge.depth,pt=0,kt=0,zt=0),q!==null?(Ut=q.x,le=q.y,ue=q.z):(Ut=0,le=0,ue=0);const ke=$t.convert(O.format),re=$t.convert(O.type);let Ot;if(O.isData3DTexture)w.setTexture3D(O,0),Ot=C.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)w.setTexture2DArray(O,0),Ot=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);const Pe=C.getParameter(C.UNPACK_ROW_LENGTH),se=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ye=C.getParameter(C.UNPACK_SKIP_PIXELS),Zn=C.getParameter(C.UNPACK_SKIP_ROWS),Ke=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ge.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ge.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,pt),C.pixelStorei(C.UNPACK_SKIP_ROWS,kt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,zt),E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ot,F,Ut,le,ue,lt,Mt,Ct,ke,re,ge.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Ot,F,Ut,le,ue,lt,Mt,Ct,ke,ge.data):C.texSubImage3D(Ot,F,Ut,le,ue,lt,Mt,Ct,ke,re,ge),C.pixelStorei(C.UNPACK_ROW_LENGTH,Pe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,se),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ye),C.pixelStorei(C.UNPACK_SKIP_ROWS,Zn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ke),F===0&&O.generateMipmaps&&C.generateMipmap(Ot),Nt.unbindTexture()},this.initRenderTarget=function(E){Gt.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Nt.unbindTexture()},this.resetState=function(){R=0,A=0,T=null,Nt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===nl?"display-p3":"srgb",e.unpackColorSpace=he.workingColorSpace===Xa?"display-p3":"srgb"}}class ol{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new ol(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ll extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class E0 extends qe{constructor(t=null,e=1,n=1,i,a,r,o,l,c=we,h=we,d,u){super(null,r,o,l,c,h,i,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gc extends fn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xi=new pe,vc=new pe,pa=[],xc=new Pi,b0=new pe,bs=new dt,Ts=new cs;class Tn extends dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,b0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),xc.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Ts.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Xi),vc.multiplyMatrices(n,Xi),bs.matrixWorld=vc,bs.raycast(t,pa);for(let r=0,o=pa.length;r<o;r++){const l=pa[r];l.instanceId=a,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new E0(new Float32Array(i*this.count),i,this.count,Jo,Ln));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Fh extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _c=new pe,Oo=new Eh,ma=new cs,ga=new D;class T0 extends Re{constructor(t=new nn,e=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=a,t.ray.intersectsSphere(ma)===!1)return;_c.copy(i).invert(),Oo.copy(t.ray).applyMatrix4(_c);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let p=u,v=g;p<v;p++){const f=c.getX(p);ga.fromBufferAttribute(d,f),yc(ga,f,l,i,t,e,this)}}else{const u=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let p=u,v=g;p<v;p++)ga.fromBufferAttribute(d,p),yc(ga,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function yc(s,t,e,n,i,a,r){const o=Oo.distanceSqToPoint(s);if(o<e){const l=new D;Oo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class cl extends qe{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class A0{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const h=n[i],u=n[i+1]-h,g=(r-h)/u;return(i+g)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new ne:new D);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,i=[],a=[],r=[],o=new D,l=new pe;for(let g=0;g<=t;g++){const p=g/t;i[g]=this.getTangentAt(p,new D)}a[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let g=1;g<=t;g++){if(a[g]=a[g-1].clone(),r[g]=r[g-1].clone(),o.crossVectors(i[g-1],i[g]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ze(i[g-1].dot(i[g]),-1,1));a[g].applyMatrix4(l.makeRotationAxis(o,p))}r[g].crossVectors(i[g],a[g])}if(e===!0){let g=Math.acos(ze(a[0].dot(a[t]),-1,1));g/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(g=-g);for(let p=1;p<=t;p++)a[p].applyMatrix4(l.makeRotationAxis(i[p],g*p)),r[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function hl(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,d){let u=(r-a)/c-(o-a)/(c+h)+(o-r)/h,g=(o-r)/h-(l-r)/(h+d)+(l-o)/d;u*=h,g*=h,i(r,o,u,g)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const va=new D,Pr=new hl,Ir=new hl,Dr=new hl;class w0 extends A0{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(va.subVectors(i[0],i[1]).add(i[0]),c=va);const d=i[o%a],u=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(va.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),g),v=Math.pow(d.distanceToSquared(u),g),f=Math.pow(u.distanceToSquared(h),g);v<1e-4&&(v=1),p<1e-4&&(p=v),f<1e-4&&(f=v),Pr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,f),Ir.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,f),Dr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,f)}else this.curveType==="catmullrom"&&(Pr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ir.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Dr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Pr.calc(l),Ir.calc(l),Dr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Pn extends nn{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],d=[],u=[],g=[];let p=0;const v=[],f=n/2;let m=0;y(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(g,2));function y(){const b=new D,R=new D;let A=0;const T=(e-t)/n;for(let P=0;P<=a;P++){const z=[],x=P/a,S=x*(e-t)+t;for(let U=0;U<=i;U++){const I=U/i,H=I*l+o,X=Math.sin(H),G=Math.cos(H);R.x=S*X,R.y=-x*n+f,R.z=S*G,d.push(R.x,R.y,R.z),b.set(X,T,G).normalize(),u.push(b.x,b.y,b.z),g.push(I,1-x),z.push(p++)}v.push(z)}for(let P=0;P<i;P++)for(let z=0;z<a;z++){const x=v[z][P],S=v[z+1][P],U=v[z+1][P+1],I=v[z][P+1];t>0&&(h.push(x,S,I),A+=3),e>0&&(h.push(S,U,I),A+=3)}c.addGroup(m,A,0),m+=A}function _(b){const R=p,A=new ne,T=new D;let P=0;const z=b===!0?t:e,x=b===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,f*x,0),u.push(0,x,0),g.push(.5,.5),p++;const S=p;for(let U=0;U<=i;U++){const H=U/i*l+o,X=Math.cos(H),G=Math.sin(H);T.x=z*G,T.y=f*x,T.z=z*X,d.push(T.x,T.y,T.z),u.push(0,x,0),A.x=X*.5+.5,A.y=G*.5*x+.5,g.push(A.x,A.y),p++}for(let U=0;U<i;U++){const I=R+U,H=S+U;b===!0?h.push(H,H+1,I):h.push(H+1,H,I),P+=3}c.addGroup(m,P,b===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ti extends Pn{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Ti(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ka extends nn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(a.slice(),3)),this.setAttribute("uv",new Ce(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new D,b=new D,R=new D;for(let A=0;A<e.length;A+=3)g(e[A+0],_),g(e[A+1],b),g(e[A+2],R),l(_,b,R,y)}function l(y,_,b,R){const A=R+1,T=[];for(let P=0;P<=A;P++){T[P]=[];const z=y.clone().lerp(b,P/A),x=_.clone().lerp(b,P/A),S=A-P;for(let U=0;U<=S;U++)U===0&&P===A?T[P][U]=z:T[P][U]=z.clone().lerp(x,U/S)}for(let P=0;P<A;P++)for(let z=0;z<2*(A-P)-1;z++){const x=Math.floor(z/2);z%2===0?(u(T[P][x+1]),u(T[P+1][x]),u(T[P][x])):(u(T[P][x+1]),u(T[P+1][x+1]),u(T[P+1][x]))}}function c(y){const _=new D;for(let b=0;b<a.length;b+=3)_.x=a[b+0],_.y=a[b+1],_.z=a[b+2],_.normalize().multiplyScalar(y),a[b+0]=_.x,a[b+1]=_.y,a[b+2]=_.z}function h(){const y=new D;for(let _=0;_<a.length;_+=3){y.x=a[_+0],y.y=a[_+1],y.z=a[_+2];const b=f(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;r.push(b,1-R)}p(),d()}function d(){for(let y=0;y<r.length;y+=6){const _=r[y+0],b=r[y+2],R=r[y+4],A=Math.max(_,b,R),T=Math.min(_,b,R);A>.9&&T<.1&&(_<.2&&(r[y+0]+=1),b<.2&&(r[y+2]+=1),R<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function g(y,_){const b=y*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function p(){const y=new D,_=new D,b=new D,R=new D,A=new ne,T=new ne,P=new ne;for(let z=0,x=0;z<a.length;z+=9,x+=6){y.set(a[z+0],a[z+1],a[z+2]),_.set(a[z+3],a[z+4],a[z+5]),b.set(a[z+6],a[z+7],a[z+8]),A.set(r[x+0],r[x+1]),T.set(r[x+2],r[x+3]),P.set(r[x+4],r[x+5]),R.copy(y).add(_).add(b).divideScalar(3);const S=f(R);v(A,x+0,y,S),v(T,x+2,_,S),v(P,x+4,b,S)}}function v(y,_,b,R){R<0&&y.x===1&&(r[_]=y.x-1),b.x===0&&b.z===0&&(r[_]=R/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.vertices,t.indices,t.radius,t.details)}}class dl extends Ka{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new dl(t.radius,t.detail)}}class Ha extends Ka{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ha(t.radius,t.detail)}}class wi extends nn{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new D,u=new D,g=[],p=[],v=[],f=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let b=0;m===0&&r===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let R=0;R<=e;R++){const A=R/e;d.x=-t*Math.cos(i+A*a)*Math.sin(r+_*o),d.y=t*Math.cos(r+_*o),d.z=t*Math.sin(i+A*a)*Math.sin(r+_*o),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(A+b,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const _=h[m][y+1],b=h[m][y],R=h[m+1][y],A=h[m+1][y+1];(m!==0||r>0)&&g.push(_,b,A),(m!==n-1||l<Math.PI)&&g.push(b,R,A)}this.setIndex(g),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Za extends nn{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new D,d=new D,u=new D;for(let g=0;g<=n;g++)for(let p=0;p<=i;p++){const v=p/i*a,f=g/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(v),d.y=(t+e*Math.cos(f))*Math.sin(v),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(g/n)}for(let g=1;g<=n;g++)for(let p=1;p<=i;p++){const v=(i+1)*g+p-1,f=(i+1)*(g-1)+p-1,m=(i+1)*(g-1)+p,y=(i+1)*g+p;r.push(v,f,y),r.push(f,m,y)}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Za(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ft extends hs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ja extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class kh extends ja{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Nr=new pe,Mc=new D,Sc=new D;class Bh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),Nr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ec=new pe,As=new D,Ur=new D;class R0 extends Bh{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),Ur.copy(n.position),Ur.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ur),n.updateMatrixWorld(),i.makeTranslation(-As.x,-As.y,-As.z),Ec.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec)}}class C0 extends ja{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new R0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class L0 extends Bh{constructor(){super(new al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ia extends ja{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new L0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zh extends ja{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);const bc={"320x180":[320,180],"426x240":[426,240],"640x360":[640,360]},Or=["320x180","426x240","640x360"];class P0{constructor(t,e="426x240"){L(this,"renderer");L(this,"canvas");L(this,"target");L(this,"quadScene");L(this,"quadCamera");L(this,"quadMat");L(this,"quad");L(this,"width");L(this,"height");L(this,"resName","426x240");this.canvas=t,this.renderer=new S0({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=dn,this.renderer.toneMapping=Wn,this.renderer.shadowMap.enabled=!1,this.renderer.autoClear=!1;const[n,i]=bc[e];this.width=n,this.height=i,this.resName=e,this.target=this.makeTarget(n,i),this.quadScene=new ll,this.quadCamera=new al(-1,1,1,-1,0,1),this.quadMat=new Fe({map:this.target.texture,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new dt(new De(2,2),this.quadMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.renderer.setSize(n,i,!1),this.canvas.width=n,this.canvas.height=i,this.resize()}makeTarget(t,e){const n=new hi(t,e,{minFilter:we,magFilter:we,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,samples:0});return n.texture.colorSpace=Xn,n}setResolution(t){if(t===this.resName)return;const[e,n]=bc[t];this.resName=t,this.width=e,this.height=n,this.target.dispose(),this.target=this.makeTarget(e,n),this.quadMat.map=this.target.texture,this.quadMat.needsUpdate=!0,this.renderer.setSize(e,n,!1),this.canvas.width=e,this.canvas.height=n,this.resize()}get resolutionName(){return this.resName}cycleResolution(){const t=Or.indexOf(this.resName),e=Or[(t+1)%Or.length];return this.setResolution(e),e}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.width/this.height;let i=t,a=e;t/e>n?i=e*n:a=t/n,this.canvas.style.width=`${Math.round(i)}px`,this.canvas.style.height=`${Math.round(a)}px`}render(t,e){this.renderer.setRenderTarget(this.target),this.renderer.clear(),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.quadScene,this.quadCamera)}}const Is=["throttle","brake","left","right","handbrake","ers"],Fo={throttle:"THROTTLE",brake:"BRAKE / REVERSE",left:"STEER LEFT",right:"STEER RIGHT",handbrake:"HANDBRAKE",ers:"ERS BOOST"},Tc={Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",ArrowUp:"UP",ArrowDown:"DOWN",ArrowLeft:"LEFT",ArrowRight:"RIGHT",Enter:"ENTER",Tab:"TAB",Backspace:"BKSP",CapsLock:"CAPS",Comma:"COMMA",Period:"PERIOD",Slash:"SLASH",Semicolon:"SEMI",Quote:"QUOTE",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Backslash:"\\"};function Rn(s){return s?Tc[s]?Tc[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?`NUM ${s.slice(6)}`:s.toUpperCase():"—"}const Ds={Escape:"PAUSE / BACK",KeyP:"CYCLE RENDER RESOLUTION",KeyM:"MUTE SOUND",KeyC:"CHANGE CAMERA",KeyR:"RESET CAR TO TRACK",KeyT:"TOGGLE TIMING TOWER",Enter:"CONFIRM / START RACE",Digit1:"PIT TYRE 1",Digit2:"PIT TYRE 2",Digit3:"PIT TYRE 3",Digit4:"PIT TYRE 4",Digit5:"PIT TYRE 5"};function I0(s,t,e){if(!t)return{ok:!1,reason:"NO KEY DETECTED"};if(Ds[t])return{ok:!1,reason:`${Rn(t)} IS RESERVED FOR ${Ds[t]}`};for(const n of Is)if(n!==s&&e[n]===t)return{ok:!1,reason:`${Rn(t)} IS ALREADY USED BY ${Fo[n]}`,duplicateOf:n};return{ok:!0}}function Gh(s){const t={},e=new Set;if(s&&typeof s=="object")for(const i of Is){const a=typeof s[i]=="string"?s[i]:"";a&&!e.has(a)&&!Ds[a]&&(t[i]=a,e.add(a))}for(const i of Is){if(t[i])continue;const a=$o[i];!e.has(a)&&!Ds[a]&&(t[i]=a,e.add(a))}const n="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(const i of Is)if(!t[i])for(const a of n){const r=`Key${a}`;if(!e.has(r)&&!Ds[r]){t[i]=r,e.add(r);break}}return t}function Fr(s,t,e=96){const n=[];for(let i=0;i<e;i++){const a=i/e*Math.PI*2;let r=1;for(const[o,l,c]of t)r+=o*Math.sin(l*a+c);n.push({x:Math.cos(a)*r*s,z:Math.sin(a)*r*s})}return n}const Ai=[{id:"builtin-harbor",name:"Harbor Point",builtin:!0,elevation:.7,points:Fr(182,[[.16,2,.4],[.07,3,1.1],[.03,5,.2]])},{id:"builtin-dune",name:"Dune Ridge",builtin:!0,elevation:1.4,points:Fr(196,[[.24,3,.5],[.08,5,2],[.025,8,.7]])},{id:"builtin-neon",name:"Neon Street",builtin:!0,elevation:.35,points:Fr(176,[[.13,2,1],[.12,4,.3],[.045,7,1.7]])}],be={tracks:"apexf1.tracks.v1",livery:"apexf1.livery.v1",bests:"apexf1.bests.v1",ghosts:"apexf1.ghosts.v1",champ:"apexf1.champ.v1",settings:"apexf1.settings.v1",difficulty:"apexf1.difficulty.v1",keys:"apexf1.keys.v1",graphics:"apexf1.graphics.v1",rules:"apexf1.rules.v1",audio:"apexf1.audio.v1",controller:"apexf1.controller.v1"},Hh=["redwhite","bluewhite","yellowblack"],Vh=["daylight","sunset","night","wet"],D0=["rookie","pro","ace"],N0=["320x180","426x240","640x360"],U0=["stripes","swoop","twotone","block"],O0=["soft","medium","hard","inter","wet"];let Da=null,Ac=0;function F0(s){Da=s}function k0(){const s=Date.now();s-Ac<1500||(Ac=s,Da==null||Da("SAVE FAILED · STORAGE UNAVAILABLE OR FULL"))}function pn(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function mn(s,t){try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch{return k0(),!1}}function bn(s){return!!s&&typeof s=="object"&&!Array.isArray(s)}function un(s,t,e,n){const i=typeof s=="number"&&Number.isFinite(s)?s:t;return Math.min(n,Math.max(e,i))}function Ri(s,t,e){return typeof s=="string"&&t.includes(s)?s:e}function kr(s,t){return typeof s=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function ko(s,t,e){return typeof s!="string"?t:s.trim().slice(0,e)||t}function B0(s,t=3){if(!Array.isArray(s))return null;const e=[];for(const n of s){if(!bn(n))continue;const i=n.x,a=n.z;typeof i!="number"||typeof a!="number"||!Number.isFinite(i)||!Number.isFinite(a)||e.push({x:i,z:a})}return e.length>=t?e:null}function Wh(s){if(!bn(s))return null;const t=B0(s.points,3);if(!t)return null;const n={id:typeof s.id=="string"&&s.id.trim()?s.id.trim().slice(0,80):`custom-${Date.now().toString(36)}`,name:ko(s.name,"Custom Circuit",28),points:t,width:un(s.width,Hn.width,10,30),kerb:Ri(s.kerb,Hh,Hn.kerb),updated:un(s.updated,Date.now(),0,Number.MAX_SAFE_INTEGER)};if(Array.isArray(s.banking)){const i=s.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64).map(a=>Math.min(12,Math.max(0,a)));i.length&&(n.banking=i)}return typeof s.elevation=="number"&&Number.isFinite(s.elevation)&&(n.elevation=Math.min(4,Math.max(0,s.elevation))),Vh.includes(s.theme)&&(n.theme=s.theme),n}function z0(){const s=pn(be.tracks,[]);if(!Array.isArray(s))return[];const t=new Set,e=[];for(const n of s){const i=Wh(n);!i||t.has(i.id)||(t.add(i.id),e.push(i))}return e}function xa(s){return mn(be.tracks,s)}function G0(){const s=pn(be.livery,{});if(!bn(s))return{...Qn};const e=(typeof s.number=="string"?s.number:String(s.number??"")).replace(/[^0-9]/g,"").slice(0,2);return{teamName:ko(s.teamName,Qn.teamName,22),driverName:ko(s.driverName,Qn.driverName,16).toUpperCase(),number:e||Qn.number,primary:kr(s.primary,Qn.primary),secondary:kr(s.secondary,Qn.secondary),accent:kr(s.accent,Qn.accent),pattern:Ri(s.pattern,U0,Qn.pattern)}}function H0(s){return mn(be.livery,s)}function V0(){const s=pn(be.settings,{});return bn(s)?{width:un(s.width,Hn.width,10,30),kerb:Ri(s.kerb,Hh,Hn.kerb),laps:Math.round(un(s.laps,Hn.laps,1,10)),theme:Ri(s.theme,Vh,Hn.theme),tyre:Ri(s.tyre,O0,Hn.tyre),grid:Math.round(un(s.grid,Hn.grid,1,10))}:{...Hn}}function wc(s){return mn(be.settings,s)}function W0(){return Ri(pn(be.difficulty,"pro"),D0,"pro")}function q0(s){return mn(be.difficulty,s)}function $0(){return Gh(pn(be.keys,null))}function X0(s){return mn(be.keys,Gh(s))}function Y0(){const s=pn(be.graphics,{});return bn(s)?{res:Ri(s.res,N0,$s.res),crt:typeof s.crt=="boolean"?s.crt:$s.crt,steer:un(s.steer,$s.steer,.3,2)}:{...$s}}function _a(s){return mn(be.graphics,s)}function K0(){const s=pn(be.rules,{});return bn(s)?{penalties:typeof s.penalties=="boolean"?s.penalties:er.penalties,collisions:typeof s.collisions=="boolean"?s.collisions:er.collisions}:{...er}}function Br(s){return mn(be.rules,s)}function qh(){const s=pn(be.audio,null);if(bn(s))return{master:un(s.master,fi.master,0,1),engine:un(s.engine,fi.engine,0,1),environment:un(s.environment,fi.environment,0,1),effects:un(s.effects,fi.effects,0,1),muted:typeof s.muted=="boolean"?s.muted:fi.muted};let t=fi.muted;try{t=localStorage.getItem("apexf1.sound")==="off"}catch{}return{...fi,muted:t}}function Z0(s){return mn(be.audio,s)}function j0(){const s=pn(be.controller,{});return bn(s)?{enabled:typeof s.enabled=="boolean"?s.enabled:Rs.enabled,deadzone:un(s.deadzone,Rs.deadzone,0,.5),sensitivity:un(s.sensitivity,Rs.sensitivity,.3,2)}:{...Rs}}function J0(s){return mn(be.controller,s)}function ul(s){return typeof s=="number"&&Number.isFinite(s)&&s>.5&&s<3600*1e3}function fl(){const s=pn(be.bests,{});if(!bn(s))return{};const t={};for(const[e,n]of Object.entries(s))ul(n)&&(t[e]=n);return t}function $h(s){return mn(be.bests,s)}function Rc(s){const e=fl()[s];return ul(e)?e:null}function Q0(s,t){if(!s||!ul(t))return!1;const e=fl(),n=e[s];return n&&n<=t?!1:(e[s]=t,$h(e))}function tv(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!bn(e))continue;const{t:n,x:i,y:a,z:r,yaw:o}=e;if(!(typeof n!="number"||typeof i!="number"||typeof a!="number"||typeof r!="number"||typeof o!="number"||!Number.isFinite(n)||!Number.isFinite(i)||!Number.isFinite(a)||!Number.isFinite(r)||!Number.isFinite(o))&&(t.push({t:n,x:i,y:a,z:r,yaw:o}),t.length>=1e4))break}return t.length?t:null}function pl(){const s=pn(be.ghosts,{});if(!bn(s))return{};const t={};for(const[e,n]of Object.entries(s)){const i=tv(n);i&&(t[e]=i)}return t}function Xh(s){return mn(be.ghosts,s)}function ev(s,t){if(!s)return!1;const e=pl();return e[s]=t,Xh(e)}function nv(s){const e=pl()[s];return Array.isArray(e)&&e.length?e:null}function iv(s){const t=new Map;for(const h of Ai)t.set(h.name.toLowerCase(),h.id),t.set(zr(h.name),h.id);const e=new Map;for(const h of s){const d=e.get(h.name.toLowerCase())??[];d.push(h.id),e.set(h.name.toLowerCase(),d)}for(const[h,d]of e)d.length===1&&(t.set(h,d[0]),t.set(zr(h),d[0]));const n=h=>Ai.some(d=>d.id===h)||s.some(d=>d.id===h)?null:t.get(h.toLowerCase())??t.get(zr(h))??null;let i=0;const a=fl();let r=!1;for(const[h,d]of Object.entries(a)){const u=n(h);u&&((!(u in a)||d<a[u])&&(a[u]=d),delete a[h],r=!0,i++)}r&&$h(a);let o=0;const l=pl();let c=!1;for(const[h,d]of Object.entries(l)){const u=n(h);u&&(u in l||(l[u]=d),delete l[h],c=!0,o++)}return c&&Xh(l),{bestsMigrated:i,ghostsMigrated:o}}function zr(s){return s.trim().toLowerCase().replace(/\s+/g,"-")}const Bo=be;function sv(s,t){return mn(s,t)}function av(s,t){return pn(s,t)}const rv=8;class ov{constructor(){L(this,"ctx",null);L(this,"master",null);L(this,"effectsBus",null);L(this,"oscA",null);L(this,"oscB",null);L(this,"oscSub",null);L(this,"engineFilter",null);L(this,"engineGain",null);L(this,"windGain",null);L(this,"tyreGain",null);L(this,"rumbleGain",null);L(this,"boostOsc",null);L(this,"boostGain",null);L(this,"noiseBuffer",null);L(this,"settings",qh());L(this,"paused",!1);L(this,"active",!1);if(typeof window>"u")return;const t=()=>{var e;this.ensure(),(e=this.ctx)==null||e.resume()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t)}get isMuted(){return this.settings.muted}get volumeSettings(){return{...this.settings}}masterLevel(){return this.settings.muted||this.paused||!this.active?0:.6*this.settings.master}applyVolumes(){if(!this.master)return;const t=this.now();this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.masterLevel(),t,.03),this.effectsBus&&this.effectsBus.gain.setTargetAtTime(this.settings.effects,t,.03)}ensure(){if(this.ctx||typeof window>"u")return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,n.connect(e.destination);const i=e.createGain();i.gain.value=this.masterLevel(),i.connect(n),this.master=i;const a=e.createGain();a.gain.value=this.settings.effects,a.connect(i),this.effectsBus=a;const r=Math.floor(e.sampleRate),o=e.createBuffer(1,r,e.sampleRate),l=o.getChannelData(0);for(let p=0;p<r;p++)l[p]=Math.random()*2-1;this.noiseBuffer=o;const c=()=>{const p=e.createBufferSource();return p.buffer=o,p.loop=!0,p.start(),p},h=e.createGain();h.gain.value=0,h.connect(i);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=600,d.Q.value=1.2,d.connect(h);const u=e.createGain();u.gain.value=.34,u.connect(d),this.engineFilter=d,this.engineGain=h,this.oscA=e.createOscillator(),this.oscA.type="sawtooth",this.oscB=e.createOscillator(),this.oscB.type="sawtooth",this.oscB.detune.value=14,this.oscSub=e.createOscillator(),this.oscSub.type="square";for(const p of[this.oscA,this.oscB,this.oscSub])p.frequency.value=60,p.connect(u),p.start();const g=(p,v,f)=>{const m=c(),y=e.createBiquadFilter();y.type=p,y.frequency.value=v,y.Q.value=f;const _=e.createGain();return _.gain.value=0,m.connect(y),y.connect(_),_.connect(i),_};this.windGain=g("lowpass",700,.7),this.tyreGain=g("bandpass",1400,5.5),this.rumbleGain=g("lowpass",260,.9),this.boostGain=e.createGain(),this.boostGain.gain.value=0,this.boostGain.connect(i),this.boostOsc=e.createOscillator(),this.boostOsc.type="triangle",this.boostOsc.frequency.value=520,this.boostOsc.connect(this.boostGain),this.boostOsc.start()}now(){return this.ctx?this.ctx.currentTime:0}glide(t,e,n=.04){t&&t.setTargetAtTime(e,this.now(),n)}setActive(t){var e,n,i,a,r,o;this.active=t,t?this.applyVolumes():(this.glide(((e=this.engineGain)==null?void 0:e.gain)??null,0,.12),this.glide(((n=this.windGain)==null?void 0:n.gain)??null,0,.12),this.glide(((i=this.tyreGain)==null?void 0:i.gain)??null,0,.1),this.glide(((a=this.rumbleGain)==null?void 0:a.gain)??null,0,.1),this.glide(((r=this.boostGain)==null?void 0:r.gain)??null,0,.1),this.glide(((o=this.master)==null?void 0:o.gain)??null,0,.12))}setPaused(t){this.paused=t,this.applyVolumes()}setVolumes(t){const e={...this.settings};typeof t.master=="number"&&(e.master=Math.min(1,Math.max(0,t.master))),typeof t.engine=="number"&&(e.engine=Math.min(1,Math.max(0,t.engine))),typeof t.environment=="number"&&(e.environment=Math.min(1,Math.max(0,t.environment))),typeof t.effects=="number"&&(e.effects=Math.min(1,Math.max(0,t.effects))),typeof t.muted=="boolean"&&(e.muted=t.muted),this.settings=e,Z0(e),this.applyVolumes()}toggleMute(){return this.setVolumes({muted:!this.settings.muted}),this.settings.muted}update(t){var c,h,d,u,g,p,v,f,m,y;if(!this.ctx||!this.active||this.paused)return;const e=t.maxSpeed/rv,n=Math.min(1,Math.max(0,(t.speed-(t.gear-1)*e)/e)),i=44+t.gear*6+n*58;this.glide(((c=this.oscA)==null?void 0:c.frequency)??null,i,.03),this.glide(((h=this.oscB)==null?void 0:h.frequency)??null,i*1.004,.03),this.glide(((d=this.oscSub)==null?void 0:d.frequency)??null,i*.5,.03),this.glide(((u=this.engineFilter)==null?void 0:u.frequency)??null,380+n*900+t.throttle*620,.05);const a=(.045+t.throttle*.15+n*.045)*this.settings.engine;this.glide(((g=this.engineGain)==null?void 0:g.gain)??null,a,.05);const r=Math.min(1,t.speed/Math.max(1,t.maxSpeed)),o=this.settings.environment,l=this.settings.effects;this.glide(((p=this.windGain)==null?void 0:p.gain)??null,(.012+r*r*.075)*o,.08),this.glide(((v=this.tyreGain)==null?void 0:v.gain)??null,Math.min(.12,t.slip*.11)*l,.05),this.glide(((f=this.rumbleGain)==null?void 0:f.gain)??null,t.offTrack?(.09+r*.05)*o:0,.06),this.glide(((m=this.boostGain)==null?void 0:m.gain)??null,t.boost?.035*this.settings.engine:0,.06),t.boost&&this.glide(((y=this.boostOsc)==null?void 0:y.frequency)??null,620+r*500,.2)}shift(t){var n;this.noiseBurst(t?2100:1500,6,.09,.1);const e=((n=this.engineGain)==null?void 0:n.gain)??null;if(e){const i=this.now();e.cancelScheduledValues(i),e.setValueAtTime(Math.max(.01,e.value*.4),i),e.setTargetAtTime(.16*this.settings.engine,i+.02,.06)}}impact(t){const e=Math.min(1,Math.max(.15,t));this.noiseBurst(220,.8,.22+.18*e,.12+.4*e),this.tone(70,55,.22,"sine",.12+.35*e)}countdown(t){this.tone(t?880:520,t?660:520,t?.4:.1,"square",.12)}limiter(t){this.tone(t?700:480,t?700:480,.09,"square",.06)}pitStop(){this.noiseBurst(1800,3,.12,.14),this.tone(320,220,.18,"square",.07)}pitDone(){this.tone(660,990,.16,"square",.09)}tone(t,e,n,i,a){const r=this.ctx;if(!r||!this.master||!this.effectsBus||this.settings.muted||!this.active)return;const o=this.now(),l=r.createOscillator();l.type=i,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n);const c=r.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(a,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.effectsBus),l.start(o),l.stop(o+n+.02)}noiseBurst(t,e,n,i){const a=this.ctx;if(!a||!this.master||!this.effectsBus||!this.noiseBuffer||this.settings.muted||!this.active)return;const r=this.now(),o=a.createBufferSource();o.buffer=this.noiseBuffer;const l=a.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=e;const c=a.createGain();c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(l),l.connect(c),c.connect(this.effectsBus),o.start(r),o.stop(r+n+.02)}}let Gr=null;function We(){return Gr||(Gr=new ov),Gr}const lv=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"]),Hr={left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1,ers:!1};class cv{constructor(){L(this,"down",new Set);L(this,"pressed",new Set);L(this,"binds",{...$o});L(this,"controller",{...Rs});L(this,"touch",{...Hr});L(this,"padThrottle",0);L(this,"padBrake",0);L(this,"padSteer",0);L(this,"padHandbrake",!1);L(this,"padErs",!1);L(this,"lastPoll",0);L(this,"onKeyDown",t=>{this.isTextTarget(t)||(this.isGameKey(t.code)&&t.preventDefault(),this.down.has(t.code)||this.pressed.add(t.code),this.down.add(t.code))});L(this,"onKeyUp",t=>{this.isTextTarget(t)||this.down.delete(t.code)});L(this,"onBlur",()=>{this.down.clear(),this.clearGamepad(),this.touch={...Hr}})}isTextTarget(t){const e=t.target;return e?e.isContentEditable?!0:e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT":!1}isGameKey(t){return lv.has(t)?!0:Object.values(this.binds).includes(t)}clearGamepad(){this.padThrottle=0,this.padBrake=0,this.padSteer=0,this.padHandbrake=!1,this.padErs=!1}pollGamepad(t=!1){if(!this.controller.enabled){this.clearGamepad();return}if(typeof navigator>"u"||typeof navigator.getGamepads!="function"){this.clearGamepad();return}const e=typeof performance<"u"?performance.now():Date.now();if(!t&&e-this.lastPoll<16)return;this.lastPoll=e;let n=[];try{n=navigator.getGamepads?Array.from(navigator.getGamepads()):[]}catch{n=[]}const i=n.find(g=>!!g&&g.connected);if(!i){this.clearGamepad();return}const a=i.axes??[],r=i.buttons??[],o=g=>{const p=r[g];return p?typeof p=="number"?p:p.value:0},l=Math.abs(a[0]??0)>this.controller.deadzone?a[0]:0,c=Math.sign(l),h=l===0?0:c*Math.min(1,(Math.abs(l)-this.controller.deadzone)/(1-this.controller.deadzone));this.padSteer=Math.max(-1,Math.min(1,h*this.controller.sensitivity));const d=Math.max(o(7),a[5]!=null?(a[5]+1)/2:0),u=Math.max(o(6),a[4]!=null?(a[4]+1)/2:0);this.padThrottle=Math.max(0,Math.min(1,d)),this.padBrake=Math.max(0,Math.min(1,u)),this.padHandbrake=o(0)>.5||o(2)>.5,this.padErs=o(1)>.5||o(3)>.5}setKeybinds(t){this.binds={...t}}setControllerSettings(t){this.controller={...t},this.pollGamepad(!0)}setTouch(t){this.touch={...this.touch,...t}}attach(){window.addEventListener("keydown",this.onKeyDown,!0),window.addEventListener("keyup",this.onKeyUp,!0),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),window.addEventListener("gamepaddisconnected",()=>this.clearGamepad()),window.addEventListener("gamepadconnected",()=>this.pollGamepad(!0))}isDown(...t){return t.some(e=>this.down.has(e))}consume(t){return this.pollGamepad(),this.pressed.has(t)?(this.pressed.delete(t),!0):!1}endFrame(){this.pressed.clear()}clear(){this.down.clear(),this.pressed.clear(),this.clearGamepad(),this.touch={...Hr}}held(t,...e){return this.isDown(this.binds[t],...e)}get throttle(){this.pollGamepad();const t=this.held("throttle","ArrowUp")||this.touch.throttle?1:0;return Math.max(t,this.padThrottle)}get brake(){this.pollGamepad();const t=this.held("brake","ArrowDown")||this.touch.brake?1:0;return Math.max(t,this.padBrake)}get steer(){this.pollGamepad();let t=0;return(this.held("left","ArrowLeft")||this.touch.left)&&(t+=1),(this.held("right","ArrowRight")||this.touch.right)&&(t-=1),t!==0?t:-this.padSteer}get handbrake(){return this.pollGamepad(),this.held("handbrake")||this.touch.handbrake||this.padHandbrake}get ers(){return this.pollGamepad(),this.held("ers")||this.touch.ers||this.padErs}get gamepadActive(){return this.pollGamepad(),this.padThrottle>.05||this.padBrake>.05||Math.abs(this.padSteer)>.05||this.padHandbrake||this.padErs}}function Va(s){const t={id:s.id,name:s.name,points:s.points.map(e=>({x:e.x,z:e.z})),elevation:typeof s.elevation=="number"?s.elevation:.55,builtin:!1};return Array.isArray(s.banking)&&(t.banking=s.banking.slice()),typeof s.width=="number"&&(t.width=s.width),s.kerb&&(t.kerb=s.kerb),t}function hv(s,t,e){const n={id:s.id,name:s.name.trim().slice(0,28)||"My Circuit",points:s.points.map(i=>({x:i.x,z:i.z})),width:s.width??(e==null?void 0:e.width)??t.width,kerb:s.kerb??(e==null?void 0:e.kerb)??t.kerb,updated:Date.now(),elevation:typeof s.elevation=="number"?s.elevation:(e==null?void 0:e.elevation)??.55};return Array.isArray(s.banking)&&(n.banking=s.banking.slice()),e!=null&&e.theme&&(n.theme=e.theme),n}function Cc(s,t){return{...t,width:s.width??t.width,kerb:s.kerb??t.kerb}}function dv(s,t=.004){const e=[];for(const n of s){const i=e[e.length-1];(!i||Math.hypot(n.x-i.x,n.z-i.z)>=t)&&e.push(n)}return e}function Lc(s,t=2){let e=s.slice();for(let n=0;n<t;n++){const i=[],a=e.length;for(let r=0;r<a;r++){const o=e[(r-1+a)%a],l=e[r],c=e[(r+1)%a];i.push({x:o.x*.25+l.x*.5+c.x*.25,z:o.z*.25+l.z*.5+c.z*.25})}e=i}return e}function Pc(s,t=20,e=14){let n=s.slice();const i=n.length;for(let a=0;a<e;a++){const r=n.slice();let o=!1;for(let l=0;l<i;l++){const c=n[(l-1+i)%i],h=n[l],d=n[(l+1)%i],u=Math.hypot(h.x-c.x,h.z-c.z),g=Math.hypot(d.x-h.x,d.z-h.z),p=Math.hypot(c.x-d.x,c.z-d.z),v=Math.abs((h.x-c.x)*(d.z-c.z)-(h.z-c.z)*(d.x-c.x));if(u<1e-6||g<1e-6||p<1e-6)continue;const f=u*g*p/(2*Math.max(1e-6,v));if(f>=t)continue;const m=Math.min(.5,.16+.4*(1-f/t));r[l]={x:h.x+(c.x+d.x)*.5*m-h.x*m,z:h.z+(c.z+d.z)*.5*m-h.z*m},o=!0}if(n=r,!o)break}return n}function uv(s,t){const e=s[0],n=s[s.length-1],i=Math.hypot(e.x-n.x,e.z-n.z);if(s.length<3||i<1e-4)return{points:s.slice(),gap:i};let a=0;for(let c=1;c<s.length;c++)a+=Math.hypot(s[c].x-s[c-1].x,s[c].z-s[c-1].z);a/=Math.max(1,s.length-1);const r=Math.max(.008,Math.min(.04,a)),o=Math.max(2,Math.min(160,Math.ceil(i/r))),l=s.slice();for(let c=1;c<o;c++){const h=c/o;l.push({x:n.x+(e.x-n.x)*h,z:n.z+(e.z-n.z)*h})}return{points:l,gap:i}}function ml(s,t=!0){let e=0;const n=s.length,i=t?n:n-1;for(let a=0;a<i;a++){const r=s[a],o=s[(a+1)%n];e+=Math.hypot(o.x-r.x,o.z-r.z)}return e}function fv(s,t=380){let e=1/0,n=-1/0,i=1/0,a=-1/0;for(const h of s)e=Math.min(e,h.x),n=Math.max(n,h.x),i=Math.min(i,h.z),a=Math.max(a,h.z);const r=(e+n)/2,o=(i+a)/2,l=Math.max(n-e,a-i,1e-6),c=t/2/(l/2);return s.map(h=>({x:(h.x-r)*c,z:(h.z-o)*c}))}function Ic(s,t){const e=s.length;if(e<3)return s.slice();const n=ml(s,!0),i=Math.max(48,Math.round(n/t)),a=n/i,r=[];let o=0,l=0,c=0,h=s[0],d=s[1%e],u=Math.hypot(d.x-h.x,d.z-h.z);const g=e;for(;r.length<i;){for(;l+u<o;)l+=u,c=(c+1)%g,h=s[c],d=s[(c+1)%g],u=Math.hypot(d.x-h.x,d.z-h.z),u<1e-9&&(u=1e-9);const p=(o-l)/u;r.push({x:h.x+(d.x-h.x)*p,z:h.z+(d.z-h.z)*p}),o+=a}return r}function pv(s){const t=s.length;if(t<12)return{ok:!1,reason:"Draw a longer loop before building."};let e=0;for(let n=0;n<t;n++){const i=s[n],a=s[(n+1)%t];e+=i.x*a.z-a.x*i.z}return Math.abs(e/2)<4e3?{ok:!1,reason:"The loop is too thin. Draw a wider circuit."}:{ok:!0}}function Dc(s,t,e,n){let i=dv(s,.006);if(i.length<8)return{error:"Draw a loop first, then build it."};i=uv(i).points,i=Lc(i,2),i=fv(i,400),i=Ic(i,7),i=Pc(i,20,16),i=Ic(i,6),i=Pc(i,18,10),i=Lc(i,1);let r=ml(i,!0);if(e&&e>0){const l=Math.max(.25,e/Math.max(1,r));Math.abs(l-1)>.01&&(i=i.map(c=>({x:c.x*l,z:c.z*l})),r*=l)}if(r<500)return{error:"That loop is tiny. Draw a bigger circuit."};const o=pv(i);return o.ok?{def:{id:n||`custom-${Date.now().toString(36)}`,name:t.trim().slice(0,28)||"My Circuit",points:i,elevation:.55,builtin:!1}}:{error:o.reason}}function zo(s){return s<45?0:s<90?3:s<160?4.5:s<260?6:7.5}const mv=new D(0,1,0),Nc=6.4,gv=-.45;class Go{constructor(t,e,n=0,i=2,a=[]){L(this,"curve");L(this,"samples",[]);L(this,"count");L(this,"length");L(this,"halfWidth");L(this,"spacing");L(this,"bridges",[]);L(this,"corners");L(this,"drsZones");L(this,"bankSlopes");const r=t.length,o=[];for(let f=0;f<r;f++){const m=t[f],y=n*Math.sin(f/r*Math.PI*2*i);o.push(new D(m.x,y,m.z))}this.curve=new w0(o,!0,"catmullrom",.5);const l=this.curve.getLength();this.length=l,this.halfWidth=e;const c=Math.max(240,Math.min(1600,Math.round(l/2.6)));this.count=c,this.spacing=l/c;const d=this.curve.getSpacedPoints(c).slice(0,c),u=new Float32Array(c);for(let f=0;f<c;f++)u[f]=n*Math.sin(f/c*Math.PI*2*i);const g=Math.max(10,Math.min(70,Math.round(80/this.spacing)));for(const f of this.findCrossings(d,g)){const m={...f,ramp:g,height:Nc};this.bridges.push(m);for(let y=-g;y<=g;y++){const _=Math.min(1,Math.abs(y)/g),b=.5+.5*Math.cos(Math.PI*_);u[this.wrap(m.index+y)]+=Nc*b}}let p=1/0;for(let f=0;f<c;f++)p=Math.min(p,u[f]);const v=Math.max(0,gv-p);if(v>0)for(let f=0;f<c;f++)u[f]+=v;for(let f=0;f<c;f++){const m=d[f].clone();m.y=u[f];const y=d[(f-1+c)%c],_=d[(f+1)%c],b=new D().subVectors(_,y);b.y*=.35,b.normalize();const R=new D().crossVectors(b,mv).normalize();this.samples.push({pos:m,tangent:b,right:R,curvature:0,dist:f*this.spacing})}for(let f=0;f<c;f++){const m=this.samples[(f-3+c)%c].tangent,y=this.samples[(f+3)%c].tangent,_=m.x*y.z-m.z*y.x,b=Math.max(-1,Math.min(1,m.dot(y))),R=Math.atan2(_,b);this.samples[f].curvature=R/(this.spacing*6)}this.corners=xv(this.samples,this.spacing),this.bankSlopes=new Float32Array(c);for(let f=0;f<this.corners.length;f++){const m=this.corners[f],y=Math.max(0,Math.min(12,a[f]??zo(m.radius)));if(y<.25)continue;const _=m.dir>0?-1:1,b=Math.tan(y*Math.PI/180)*_,R=(m.end-m.start+c)%c,A=Math.max(2,Math.min(Math.round(30/this.spacing),Math.floor(Math.max(6,R)/2)));for(let T=-A;T<=R+A;T++){const P=Math.max(0,Math.min(1,(T+A)/A,(R+A-T)/A)),z=P*P*(3-2*P),x=this.wrap(m.start+T),S=b*z;Math.abs(S)>Math.abs(this.bankSlopes[x])&&(this.bankSlopes[x]=S)}}this.drsZones=_v(this.samples,this.corners,this.spacing)}findCrossings(t,e){const n=t.length,i=[],a=Math.max(30,Math.ceil(170/this.spacing)),r=Math.min(6.5,Math.max(2.6,this.halfWidth*.85)),o=r*r,l=(h,d)=>{const u=Math.abs(h-d);return Math.min(u,n-u)},c=(h,d)=>i.every(u=>{const g=t[u.index],p=t[u.lower];return Math.hypot(g.x-h,g.z-d)>70&&Math.hypot(p.x-h,p.z-d)>70});for(let h=0;h<n;h++)for(let d=h+a;d<n;d++){if(n-(d-h)<a)continue;const u=t[d].x-t[h].x,g=t[d].z-t[h].z;if(u*u+g*g>o)continue;const p=(h+3)%n,v=(h-3+n)%n,f=(d+3)%n,m=(d-3+n)%n,y=t[p].x-t[v].x,_=t[p].z-t[v].z,b=t[f].x-t[m].x,R=t[f].z-t[m].z,A=Math.hypot(y,_),T=Math.hypot(b,R);if(!(A<1e-6||T<1e-6)&&!(Math.abs(y*R-_*b)/(A*T)<.48)&&!i.some(P=>l(P.index,d)<e*2||l(P.lower,h)<e*2)&&c(t[d].x,t[d].z)&&(i.push({index:d,lower:h}),i.length>=4))return i}return i}wrap(t){return(t%this.count+this.count)%this.count}bankHeight(t,e){return this.bankSlopes[this.wrap(t)]*Ee.clamp(e,-this.halfWidth,this.halfWidth)}bankAngleAt(t){return Math.atan(this.bankSlopes[this.wrap(t)])}sample(t){return this.samples[this.wrap(t)]}offsetPoint(t,e,n=0){const i=this.sample(t);return new D(i.pos.x+i.right.x*e,i.pos.y+n,i.pos.z+i.right.z*e)}yawAt(t){const e=this.sample(t).tangent;return Math.atan2(e.x,e.z)}nearest(t,e=-1){let n=-1,i=1/0;const a=l=>{const c=this.samples[this.wrap(l)].pos,h=t.x-c.x,d=t.z-c.z,u=h*h+d*d;u<i&&(i=u,n=this.wrap(l))};if(e>=0){for(let l=-30;l<=30;l++)a(e+l);i>3600&&(n=-1,i=1/0)}if(n<0)for(let l=0;l<this.count;l++)a(l);const r=this.samples[n],o=(t.x-r.pos.x)*r.right.x+(t.z-r.pos.z)*r.right.z;return{index:n,lateral:o,distSq:i}}distTo(t,e){let n=e-t;return n>this.count/2&&(n-=this.count),n<-this.count/2&&(n+=this.count),n*this.spacing}pointAtDist(t){const n=(t%this.length+this.length)%this.length/this.spacing,i=Math.floor(n)%this.count,a=(i+1)%this.count,r=n-Math.floor(n);return new D().lerpVectors(this.samples[i].pos,this.samples[a].pos,r)}bounds(){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(const a of this.samples)t=Math.min(t,a.pos.x),e=Math.max(e,a.pos.x),n=Math.min(n,a.pos.z),i=Math.max(i,a.pos.z);return{minX:t,maxX:e,minZ:n,maxZ:i}}}function Yh(s){const t=s.count,e=Math.max(10,Math.round(26/s.spacing)),n=new Float32Array(t);for(let i=0;i<t;i++){const a=s.samples[i].pos;let r=1/0;for(let o=0;o<t;o++){const l=Math.abs(i-o);if(Math.min(l,t-l)<e)continue;const c=s.samples[o].pos,h=Math.hypot(a.x-c.x,a.z-c.z);h<r&&(r=h)}n[i]=r}return n}function vv(s){const t=s.length,e=new Float32Array(t),n=3;for(let i=0;i<t;i++){let a=0;for(let r=-n;r<=n;r++)a+=s[(i+r+t)%t].curvature;e[i]=a/(n*2+1)}return e}function Vr(s,t){const e=t.length;let n=s[0],i=-1;for(let a=s[0];a<=s[1];a++){const r=Math.abs(t[(a%e+e)%e]);r>i&&(i=r,n=a)}return(n%e+e)%e}function xv(s,t){const e=s.length,n=vv(s),i=.0032,a=Math.max(6,Math.round(26/t)),r=[];let o=-1;for(let h=0;h<e;h++){const d=Math.abs(n[h])>=i;d&&o<0?o=h:!d&&o>=0&&(r.push([o,h-1]),o=-1)}if(o>=0&&r.push([o,e-1]),r.length>1&&r[0][0]===0&&r[r.length-1][1]===e-1){const h=r.shift(),d=r[r.length-1];r[r.length-1]=[d[0],h[1]+e]}const l=[];for(const h of r){const d=l[l.length-1];if(d){const u=Vr(d,n),g=Vr(h,n);if(Math.sign(n[u])===Math.sign(n[g])&&h[0]-d[1]<=a){d[1]=h[1];continue}}l.push([...h])}const c=[];for(const[h,d]of l){const u=Vr([h,d],n),g=Math.abs(n[u]);if(g<i)continue;let p=h,v=d;for(let f=0;f<e&&Math.abs(n[((p-1)%e+e)%e])>g*.3;f++)p--;for(let f=0;f<e&&Math.abs(n[(v+1)%e])>g*.3;f++)v++;if(c.push({apex:u,start:(p%e+e)%e,end:(v%e+e)%e,dir:Math.sign(n[u])||1,radius:1/g}),c.length>=24)break}return c}function _v(s,t,e){const n=s.length;if(!t.length)return[];const i=[];for(let r=0;r<t.length;r++){const o=t[r].end,l=t[(r+1)%t.length],c=(l.start-o+n)%n;if(c*e<170)continue;let d=0;for(let g=0;g<c;g++)d+=Math.abs(s[(o+g)%n].curvature);if(d/c>.0026)continue;const u=Math.round(14/e);c<=u*2+4||i.push({start:(o+u)%n,end:(l.start-u+n)%n,from:r+1,to:(r+1)%t.length+1})}const a=r=>(r.end-r.start+n)%n;return i.sort((r,o)=>a(o)-a(r)).slice(0,3).sort((r,o)=>r.start-o.start)}function Ho(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}const Ae={soft:{id:"soft",label:"SOFT",short:"S",color:"#ff3b3b",grip:1.12,wearRate:2.7,wetMul:.84,note:"QUICKEST · WEARS FASTEST"},medium:{id:"medium",label:"MEDIUM",short:"M",color:"#ffd447",grip:1,wearRate:1.2,wetMul:.86,note:"BALANCED PACE AND LIFE"},hard:{id:"hard",label:"HARD",short:"H",color:"#e8e8ee",grip:.935,wearRate:.6,wetMul:.86,note:"SLOWER · LASTS LONGEST"},inter:{id:"inter",label:"INTERMEDIATE",short:"I",color:"#39d353",grip:.93,wearRate:1.5,wetMul:1.02,note:"DAMP · THE RAIN COMPOUND"},wet:{id:"wet",label:"FULL WET",short:"W",color:"#3b7bff",grip:.86,wearRate:1.8,wetMul:1.14,note:"HEAVY RAIN · SLOW WHEN DRY"}},Na=["soft","medium","hard","inter","wet"];function yv(s,t){return t?s.wetMul:1}function Mv(s,t){const e=Math.min(1,Math.max(0,t));return s.grip*(1-.3*e*e)}function Sv(s,t){const e=Math.min(1,Math.max(0,t));return 1-.04*s.wearRate*e}function hn(s){if(s==null||!isFinite(s)||s<=0)return"--:--.---";const t=Math.floor(s*1e3),e=t%1e3,n=Math.floor(t/1e3)%60;return`${Math.floor(t/6e4)}:${String(n).padStart(2,"0")}.${String(e).padStart(3,"0")}`}function zn(s,t,e,n,i,a,r){return{teamName:s,driverName:t,number:e,primary:n,secondary:i,accent:a,pattern:r}}const Ns=[{name:"V. ROSSI",number:"16",team:"Scuderia Rosso",livery:zn("Scuderia Rosso","V. ROSSI","16","#e0362c","#1a1012","#ffd447","stripes")},{name:"K. TANAKA",number:"23",team:"Scuderia Rosso",livery:zn("Scuderia Rosso","K. TANAKA","23","#f0f0f5","#c22a22","#1a1a22","twotone")},{name:"L. MOREAU",number:"4",team:"Azure GP",livery:zn("Azure GP","L. MOREAU","4","#2158e0","#0a1226","#7be0ff","swoop")},{name:"M. SILVA",number:"31",team:"Azure GP",livery:zn("Azure GP","M. SILVA","31","#0f1a3c","#2f7dff","#ffffff","block")},{name:"J. OKAFOR",number:"11",team:"Verdant Racing",livery:zn("Verdant Racing","J. OKAFOR","11","#1fa564","#0a2418","#d9ff7a","swoop")},{name:"A. PETROV",number:"77",team:"Verdant Racing",livery:zn("Verdant Racing","A. PETROV","77","#b7e86b","#175c3a","#12200f","twotone")},{name:"S. NIELSEN",number:"3",team:"Solaris Motorsport",livery:zn("Solaris Motorsport","S. NIELSEN","3","#ffc02e","#26200f","#ff5c33","stripes")},{name:"D. HADDAD",number:"44",team:"Solaris Motorsport",livery:zn("Solaris Motorsport","D. HADDAD","44","#f2762c","#20222c","#ffe9b0","block")},{name:"T. BRANDT",number:"5",team:"Nightfall Racing",livery:zn("Nightfall Racing","T. BRANDT","5","#7a4ddb","#14101f","#ff5ce1","twotone")}],gl=[25,18,15,12,10,8,6,4,2,1],qn="player";function Li(s,t){return`ai:${s}|${t}`}function Ev(s){return gl[s-1]??0}function Kh(s){const t=new Set,e=[];for(const n of s)!n||!n.id||t.has(n.id)||(t.add(n.id),e.push(n));return e}function Vo(s){const t=Kh([...Ai,...s]),e=t.filter(i=>i.builtin),n=t.filter(i=>!i.builtin).slice(0,4);return[...e,...n]}function bv(s,t,e){const n=e?Kh(e):Vo(s),i=n.length?n:Vo([]),a=new Set,r=[];for(const l of Ns){const c=Li(l.name,l.team);a.has(c)||(a.add(c),r.push({key:c,name:l.name,team:l.team,number:l.number,points:0,isPlayer:!1,wins:0}))}r.push({key:qn,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0});const o={};for(const l of r)o[l.team]=0;return{season:i,round:0,drivers:r,constructors:o,complete:!1}}function vl(s){const t={};for(const e of s)t[e.team]=(t[e.team]??0)+e.points;return t}function Tv(s){return s.retired||s.disqualified||s.finished===!1?!1:s.position>=1&&s.position<=gl.length}function Av(s,t){const e={...s,drivers:s.drivers.map(n=>({...n,wins:n.wins??0})),constructors:{...s.constructors}};for(const n of t){const i=n.isPlayer?e.drivers.find(r=>r.isPlayer):e.drivers.find(r=>r.key===Li(n.name,n.team));if(!i||!Tv(n))continue;const a=Ev(n.position);i.points+=a,n.position===1&&(i.wins=(i.wins??0)+1)}return e.constructors=vl(e.drivers),e.round=Math.min(e.season.length,e.round+1),e.complete=e.round>=e.season.length,e}function ya(s,t){const e=s.drivers.map(a=>({...a,wins:a.wins??0})),n=e.find(a=>a.isPlayer||a.key===qn);return!n||n.name!==t.driverName||n.team!==t.teamName||n.number!==t.number?(n?(n.key=qn,n.name=t.driverName,n.team=t.teamName,n.number=t.number):e.push({key:qn,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0}),{...s,drivers:e,constructors:vl(e)}):s}function Uc(s){return[...s.drivers].sort((t,e)=>e.points-t.points||(e.wins??0)-(t.wins??0)||t.name.localeCompare(e.name))}function wv(s){return Object.entries(s.constructors).map(([t,e])=>({team:t,points:e})).sort((t,e)=>e.points-t.points||t.team.localeCompare(e.team))}function Rv(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!e||typeof e!="object")continue;const n=e.x,i=e.z;typeof n=="number"&&typeof i=="number"&&Number.isFinite(n)&&Number.isFinite(i)&&t.push({x:n,z:i})}return t.length>=3?t:null}function Cv(s,t){if(!s||typeof s!="object")return null;const e=s,n=Rv(e.points);if(!n)return null;const i={id:typeof e.id=="string"&&e.id?e.id:`season-round-${t+1}`,name:typeof e.name=="string"&&e.name?e.name.slice(0,28):`Round ${t+1}`,points:n,elevation:typeof e.elevation=="number"&&Number.isFinite(e.elevation)?e.elevation:.55,builtin:e.builtin===!0};return Array.isArray(e.banking)&&(i.banking=e.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64)),typeof e.width=="number"&&Number.isFinite(e.width)&&(i.width=e.width),(e.kerb==="redwhite"||e.kerb==="bluewhite"||e.kerb==="yellowblack")&&(i.kerb=e.kerb),i}function Lv(s){if(!s||typeof s!="object")return null;const t=s;if(!Array.isArray(t.season)||!Array.isArray(t.drivers))return null;const e=[];if(t.season.forEach((l,c)=>{const h=Cv(l,c);h&&e.push(h)}),!e.length)return null;const n=[],i=new Set;let a=!1;for(const l of t.drivers){if(!l||typeof l!="object")continue;const c=l,h=typeof c.name=="string"?c.name.slice(0,28):"",d=typeof c.team=="string"?c.team.slice(0,28):"";if(!h||!d)continue;const u=c.isPlayer===!0,g=u?qn:typeof c.key=="string"&&c.key.startsWith("ai:")?c.key:Li(h,d);i.has(g)||u&&a||(i.add(g),u&&(a=!0),n.push({key:g,name:h,team:d,number:typeof c.number=="string"?c.number.slice(0,2):"",points:typeof c.points=="number"&&Number.isFinite(c.points)&&c.points>=0?c.points:0,isPlayer:u,wins:typeof c.wins=="number"&&Number.isFinite(c.wins)&&c.wins>=0?Math.floor(c.wins):0}))}if(!n.length)return null;const r=typeof t.round=="number"&&Number.isFinite(t.round)?Math.floor(t.round):0,o=Math.max(0,Math.min(e.length,r));return{season:e,round:o,drivers:n,constructors:vl(n),complete:o>=e.length}}function Pv(){const s=av(Bo.champ,null);return Lv(s)}function Ma(s){try{return s?sv(Bo.champ,s):(localStorage.removeItem(Bo.champ),!0)}catch{return!1}}const Us={arcade:{label:"ARCADE",rules:{penalties:!1,collisions:!1}},clean:{label:"CLEAN",rules:{penalties:!0,collisions:!1}},full:{label:"FULL",rules:{penalties:!0,collisions:!0}}};function Iv(s){for(const t of Object.keys(Us)){const e=Us[t].rules;if(e.penalties===s.penalties&&e.collisions===s.collisions)return t}return null}function Dv(s,t){const e=[],n=new Set;for(const r of s)n.has(r)||(n.add(r),e.push(r));const i=[],a=new Set;for(const r of t??[])!n.has(r)||a.has(r)||(a.add(r),i.push(r));for(const r of e)a.has(r)||(a.add(r),i.push(r));return i}function Nv(s,t,e){const n=e,i=(0-s+n)%n,a=(t-s+n)%n,r=a>n/2?a-n:a,o=a>0&&a<n/2&&i>0&&i<=a,l=[!1,!1];for(let c=0;c<2;c++){const d=(Math.floor((c+1)*n/3)-s+n)%n,u=(t-s+n)%n;l[c]=u>0&&u<n/2&&d>0&&d<=u}return{signed:r,crossedLine:o,crossedSectors:l}}function Uv(s,t){return s>t}function Ov(s,t){if(t)return{playerSlot:0,playerGrid:1,aiSlots:[]};const e=Math.max(0,Math.min(9,Math.round(s)-1)),n=[];for(let i=0;i<10;i++)i!==e&&n.push({slot:i,grid:i+1});return{playerSlot:e,playerGrid:e+1,aiSlots:n}}function Fv(s,t){const n=.82/(.0035*t*1.4*Math.max(10,s));return Math.max(1,Math.floor(n))}function kv(s,t,e,n,i){const a=Math.max(10,t/48),r=Fv(a,i),o=Math.max(1,s),l=r>=o?0:Math.ceil(o/r)-1;if(l===0)return{stintLaps:r,stops:0,pitLap:null,text:n&&(e==="soft"||e==="medium"||e==="hard")?"WRONG TYRES FOR THE WET · PIT FOR WETS EARLY":`NO STOP NEEDED · TYRES LAST ~${r} LAPS`};const c=Math.min(o-1,r);return{stintLaps:r,stops:l,pitLap:c,text:l===1?`1 STOP · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`:`${l} STOPS · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`}}function Bv(s,t,e,n,i,a,r,o){if(!t||!e)return s.offTimer=0,s.offProgress=null,!1;if(s.limitsCooldown=Math.max(0,s.limitsCooldown-o),n&&i>6)return s.offTimer+=o,s.offProgress||(s.offProgress={progress:a,place:r}),!1;let l=!1;if(s.offProgress&&s.offTimer>1.2){const c=s.offProgress.place-r,h=a-s.offProgress.progress;c>0&&h>4e-4&&s.limitsCooldown<=0&&(l=!0)}return s.offTimer=0,s.offProgress=null,l}function ae(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function Sa(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}const zv={redwhite:"repeating-linear-gradient(90deg,#e02020 0 8px,#f4f4f4 8px 16px)",bluewhite:"repeating-linear-gradient(90deg,#1b52e0 0 8px,#f4f4f4 8px 16px)",yellowblack:"repeating-linear-gradient(90deg,#e8c11a 0 8px,#1a1a1a 8px 16px)"};class ji{constructor(t){L(this,"root");L(this,"toastEl");L(this,"toastTimer");L(this,"finishRunning",0);this.root=t,this.toastEl=document.createElement("div"),this.toastEl.className="ui-toast hidden"}clear(){this.root.innerHTML="",this.root.appendChild(this.toastEl),this.root.classList.remove("ui-active")}mount(t){this.root.innerHTML=t,this.root.appendChild(this.toastEl),this.root.classList.add("ui-active")}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),1800)}home(t){this.mount(`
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
            <button class="btn" data-act="practice"><span>PRACTICE</span><small>FULL GRID · NO POINTS</small></button>
            <button class="btn" data-act="qualify"><span>QUALIFY</span><small>SET THE GRID · ONE FLYING LAP</small></button>
            <button class="btn" data-act="champ"><span>CHAMPIONSHIP</span><small>SEASON CALENDAR · POINTS</small></button>
            <button class="btn" data-act="garage"><span>GARAGE</span><small>LIVERY &amp; TEAM</small></button>
            <button class="btn" data-act="draw"><span>DRAW A TRACK</span><small>TRACE · RACE IN 3D</small></button>
            <button class="btn feature" data-act="settings"><span>SETTINGS</span><small>STEERING · GRAPHICS · CRT · RESOLUTION</small></button>
          </div>
          <div class="home-foot">
            <span class="chip static">${ae(t.livery.teamName)} · #${ae(t.livery.number)}</span>
            <span class="chip static">${t.savedCount} CUSTOM CIRCUIT${t.savedCount===1?"":"S"}</span>
            <span class="chip static version">BUILD 0.9</span>
          </div>
        </div>
        <div class="corner-legend">WASD / ARROWS DRIVE · S REVERSE · SHIFT HANDBRAKE · SPACE ERS · C CAMERA · R RESET · ESC PAUSE · REMAP IN RACE SETUP</div>
      </div>
    `);const e={race:t.onRace,circuits:t.onCircuits,time:t.onTime,practice:t.onPractice,qualify:t.onQualify,champ:t.onChamp,garage:t.onGarage,draw:t.onDraw,settings:t.onSettings};this.root.querySelectorAll("[data-act]").forEach(n=>{const i=n.dataset.act;i&&e[i]&&n.addEventListener("click",e[i])})}tracks(t){const e=t.customs.map(a=>Va(a)),n=(a,r)=>{const o=r?` · ${r.width}M · ${yl[r.kerb]}`:"";return`
        <div class="track-card" data-pick="${ae(a.id)}">
          <canvas class="thumb" width="300" height="150" data-thumb="${ae(a.id)}"></canvas>
          <div class="card-meta">
            <div class="card-name">${ae(a.name)}</div>
            <div class="card-sub">${a.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}${o}</div>
          </div>
          ${r?`<button class="del" data-del="${ae(r.id)}" title="Delete">×</button>`:""}
        </div>
      `};this.mount(`
      <div class="ui-screen">
        <div class="panel-wide">
          <div class="screen-head">
            <h2>SELECT CIRCUIT</h2>
            <span class="mode-tag">${Sa(t.mode)}</span>
          </div>
          <div class="track-grid">
            ${t.presets.map(a=>n(a)).join("")}
            ${t.customs.map(a=>n(Va(a),a)).join("")}
          </div>
          <div class="screen-actions">
            <button class="btn small" data-act="back">BACK</button>
            <button class="btn small primary" data-act="draw">DRAW NEW</button>
            <button class="btn small" data-act="export">EXPORT JSON</button>
            <label class="btn small filebtn">IMPORT JSON<input type="file" accept=".json,application/json" data-act="import" /></label>
          </div>
        </div>
      </div>
    `);const i=[...t.presets,...e];for(const a of Array.from(this.root.querySelectorAll("[data-thumb]"))){const r=a.dataset.thumb,o=i.find(l=>l.id===r);o&&this.renderThumb(a,o)}this.root.querySelectorAll("[data-pick]").forEach(a=>{a.addEventListener("click",r=>{if(r.target.closest("[data-del]"))return;const o=i.find(l=>l.id===a.dataset.pick);o&&t.onPick(o)})}),this.root.querySelectorAll("[data-del]").forEach(a=>{a.addEventListener("click",r=>{r.stopPropagation();const o=a.dataset.del;o&&t.onDelete(o)})}),this.root.querySelectorAll("[data-act]").forEach(a=>{const r=a.dataset.act;if(r==="back"&&a.addEventListener("click",t.onBack),r==="draw"&&a.addEventListener("click",t.onDraw),r==="export"&&a.addEventListener("click",t.onExport),r==="import"){const o=a;o.addEventListener("change",()=>{var c;const l=(c=o.files)==null?void 0:c[0];l&&t.onImport(l)})}})}renderThumb(t,e){const n=t.getContext("2d");if(!n)return;const i=t.width,a=t.height;n.clearRect(0,0,i,a),n.fillStyle="#0a1220",n.fillRect(0,0,i,a),n.strokeStyle="rgba(53,231,255,0.07)",n.lineWidth=1;for(let f=0;f<i;f+=24)n.beginPath(),n.moveTo(f,0),n.lineTo(f,a),n.stroke();for(let f=0;f<a;f+=24)n.beginPath(),n.moveTo(0,f),n.lineTo(i,f),n.stroke();let r=1/0,o=-1/0,l=1/0,c=-1/0;for(const f of e.points)r=Math.min(r,f.x),o=Math.max(o,f.x),l=Math.min(l,f.z),c=Math.max(c,f.z);const h=18,d=Math.min((i-h*2)/(o-r||1),(a-h*2)/(c-l||1)),u=i/2-(r+o)/2*d,g=a/2-(l+c)/2*d,p=()=>{n.beginPath(),e.points.forEach((f,m)=>{const y=f.x*d+u,_=f.z*d+g;m===0?n.moveTo(y,_):n.lineTo(y,_)}),n.closePath()};p(),n.lineJoin="round",n.strokeStyle="rgba(0,0,0,0.7)",n.lineWidth=10,n.stroke(),p(),n.strokeStyle="#35e7ff",n.lineWidth=5,n.stroke(),p(),n.strokeStyle="#0a1220",n.lineWidth=2,n.stroke();const v=e.points[0];n.fillStyle="#ff3d81",n.fillRect(v.x*d+u-3,v.z*d+g-3,6,6)}briefing(t){var h,d;let e=t.tyre;const n=t.weather==="wet",i=u=>kv(t.laps,t.trackLength,u,n,Ae[u].wearRate).text;this.mount(`
      <div class="ui-screen briefing-screen">
        <div class="panel-wide briefing-panel">
          <div class="briefing-head">
            <div>
              <span class="mode-tag">${Sa(t.mode)}</span>
              <h2>${ae(t.track.name)}</h2>
              <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"} · ${Yr[t.difficulty]}</div>
            </div>
            <button class="btn primary brief-go" data-act="go">${t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"LIGHTS OUT"}</button>
          </div>
          <div class="briefing-body">
            <canvas class="briefing-map" width="420" height="250" id="brief-map"></canvas>
            <div class="briefing-facts">
              <div class="fact"><span>LENGTH</span><b>${(t.trackLength/1e3).toFixed(2)} KM</b></div>
              <div class="fact"><span>LAPS</span><b>${t.laps}</b></div>
              <div class="fact"><span>WEATHER</span><b>${Kr[t.weather]}</b></div>
              <div class="fact"><span>TRACK</span><b>${n?"WET":"DRY"}</b></div>
              <div class="fact"><span>STRATEGY</span><b id="brief-strategy">${i(e)}</b></div>
            </div>
          </div>
          <div class="field-label">AVAILABLE TYRES · PICK YOUR STARTING SET</div>
          <div class="brief-tyres">
            ${Na.map(u=>`<button class="brief-tyre${e===u?" active":""}" data-brief-tyre="${u}" style="--tyre:${Ae[u].color}"><b>${Ae[u].short}</b><span>${Ae[u].label}</span><em>${Ae[u].note}</em></button>`).join("")}
          </div>
          <div class="briefing-foot">
            <span class="card-sub">${t.mode==="qualifying"?"ENTER TO START · YOUR BEST LAP SETS THE STARTING GRID":"ENTER / LIGHTS OUT TO START · 1-5 CHANGES PIT TYRES DURING THE RACE"}</span>
            <button class="btn small" data-act="quit">BACK TO MENU</button>
          </div>
        </div>
      </div>
    `);const a=this.root.querySelector("#brief-map");a&&this.renderThumb(a,t.track);const r=u=>{e=u,this.root.querySelectorAll("[data-brief-tyre]").forEach(p=>{p.classList.toggle("active",p.dataset.briefTyre===u)});const g=this.root.querySelector("#brief-strategy");g&&(g.textContent=i(u)),t.onTyre(u)},o=u=>{if(u.code==="Enter"){u.preventDefault(),c();return}const g=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(u.code);g>=0&&r(Na[g])},l=()=>window.removeEventListener("keydown",o),c=()=>{l(),t.onStart()};window.addEventListener("keydown",o),this.root.querySelectorAll("[data-brief-tyre]").forEach(u=>{u.addEventListener("click",()=>r(u.dataset.briefTyre))}),(h=this.root.querySelector('[data-act="go"]'))==null||h.addEventListener("click",c),(d=this.root.querySelector('[data-act="quit"]'))==null||d.addEventListener("click",()=>{l(),t.onQuit()})}setup(t){const e={...t.settings};let n=t.difficulty;const i=t.mode==="time"||t.mode==="qualifying",a=t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"START RACE",r=["daylight","sunset","night","wet"],o=["redwhite","bluewhite","yellowblack"];this.mount(`
      <div class="ui-screen">
        <div class="panel-wide setup-panel">
          <div class="screen-head">
            <h2>RACE SETUP</h2>
            <span class="mode-tag">${Sa(t.mode)}</span>
          </div>
          <div class="setup-grid">
            <div class="setup-col">
              <div class="track-summary">
                <canvas class="thumb small-thumb" width="240" height="120" id="setup-thumb"></canvas>
                <div>
                  <div class="card-name">${ae(t.track.name)}</div>
                  <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}</div>
                  <div class="card-sub">BEST LAP ${hn(t.bestLap==null?null:t.bestLap/1e3)}</div>
                  <div class="card-sub teamline">${ae(t.livery.teamName)} · ${ae(t.livery.driverName)} · #${ae(t.livery.number)}</div>
                </div>
              </div>

              <div class="field-label">ENVIRONMENT / WEATHER</div>
              <div class="theme-grid">
                ${r.map(d=>`<button class="theme-card theme-${d}${d===e.theme?" active":""}" data-theme="${d}"><span>${Kr[d]}</span></button>`).join("")}
              </div>

              <div class="field-label">KERB STYLE</div>
              <div class="seg">
                ${o.map(d=>`<button class="segbtn${d===e.kerb?" active":""}" data-kerb="${d}"><i style="background:${zv[d]}"></i>${yl[d]}</button>`).join("")}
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
              ${i?"":`<label class="field">
                <span class="field-label">STARTING GRID <b id="val-grid">P${e.grid??10} OF 10</b></span>
                <input class="range" type="range" min="1" max="10" step="1" value="${e.grid??10}" data-range="grid" />
              </label>`}

              <div class="field-label">START TYRES</div>
              <div class="seg">
                ${Na.map(d=>`<button class="segbtn${e.tyre===d?" active":""}" data-tyre="${d}"><i class="tyredot" style="background:${Ae[d].color}"></i>${Ae[d].label}</button>`).join("")}
              </div>
              <div class="card-sub" id="tyre-note">${Ae[e.tyre].note} · 1-5 IN RACE PICKS THE NEXT SET</div>

              <div class="field-label">DIFFICULTY</div>
              <div class="diff-row">
                ${["rookie","pro","ace"].map(d=>`<button class="diffbtn${d===n?" active":""}" data-diff="${d}">${Yr[d]}</button>`).join("")}
              </div>
              <div class="diff-note" id="diff-note">${this.diffNote(n)}</div>

              <div class="setup-actions">
                <button class="btn primary big-start" data-act="start">${a}</button>
                ${t.onQualify?'<button class="btn small" data-act="qualify">QUALIFY FOR THE GRID</button>':""}
                <button class="btn small" data-act="garage">GARAGE / LIVERY</button>
                <button class="btn small" data-act="controls">CONTROLS</button>
                <button class="btn small" data-act="back">BACK</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `);const l=this.root.querySelector("#setup-thumb");l&&this.renderThumb(l,t.track);const c=()=>t.onChange({...e},n);this.root.querySelectorAll("[data-theme]").forEach(d=>{d.addEventListener("click",()=>{e.theme=d.dataset.theme,this.root.querySelectorAll("[data-theme]").forEach(u=>u.classList.toggle("active",u===d)),c()})}),this.root.querySelectorAll("[data-kerb]").forEach(d=>{d.addEventListener("click",()=>{e.kerb=d.dataset.kerb,this.root.querySelectorAll("[data-kerb]").forEach(u=>u.classList.toggle("active",u===d)),c()})}),this.root.querySelectorAll("[data-range]").forEach(d=>{d.addEventListener("input",()=>{if(d.dataset.range==="width"){e.width=Number(d.value);const u=this.root.querySelector("#val-width");u&&(u.textContent=`${e.width} M`)}else if(d.dataset.range==="grid"){e.grid=Number(d.value);const u=this.root.querySelector("#val-grid");u&&(u.textContent=`P${e.grid} OF 10`)}else{e.laps=Number(d.value);const u=this.root.querySelector("#val-laps");u&&(u.textContent=`${e.laps} LAPS`)}c()})}),this.root.querySelectorAll("[data-tyre]").forEach(d=>{d.addEventListener("click",()=>{e.tyre=d.dataset.tyre,this.root.querySelectorAll("[data-tyre]").forEach(g=>g.classList.toggle("active",g===d));const u=this.root.querySelector("#tyre-note");u&&(u.textContent=`${Ae[e.tyre].note} · 1·2·3 IN RACE PICKS THE NEXT SET`),c()})}),this.root.querySelectorAll("[data-diff]").forEach(d=>{d.addEventListener("click",()=>{n=d.dataset.diff,this.root.querySelectorAll("[data-diff]").forEach(g=>g.classList.toggle("active",g===d));const u=this.root.querySelector("#diff-note");u&&(u.textContent=this.diffNote(n)),c()})});const h={start:t.onStart,garage:t.onGarage,controls:t.onControls,back:t.onBack,qualify:()=>{var d;return(d=t.onQualify)==null?void 0:d.call(t)}};this.root.querySelectorAll("[data-act]").forEach(d=>{const u=d.dataset.act;u&&h[u]&&d.addEventListener("click",h[u])})}diffNote(t){return t==="rookie"?"AI eases off. Corner brake + grip assist enabled for you.":t==="ace"?"Maximum AI pace, sharper braking, no assist.":"Balanced AI pace with no driving assists."}garage(t){var u,g,p;const e=t.livery;this.mount(`
      <div class="ui-screen garage-screen">
        <div class="garage-panel">
          <div class="screen-head">
            <h2>GARAGE</h2>
            <span class="mode-tag">CONSTRUCTOR</span>
          </div>
          <div class="garage-fields">
            <label class="field"><span class="field-label">TEAM NAME</span>
              <input class="textin" id="g-team" maxlength="22" value="${ae(e.teamName)}" /></label>
            <label class="field"><span class="field-label">DRIVER NAME</span>
              <input class="textin" id="g-driver" maxlength="16" value="${ae(e.driverName)}" /></label>
            <label class="field"><span class="field-label">CAR NUMBER</span>
              <input class="textin" id="g-number" maxlength="2" value="${ae(e.number)}" /></label>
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
                ${["stripes","swoop","twotone","block"].map(v=>`<button class="patternbtn${v===e.pattern?" active":""}" data-pattern="${v}">${sd[v]}</button>`).join("")}
              </div>
            </div>
          </div>
          <div class="garage-actions">
            <button class="btn small" data-act="zoom-out">ZOOM −</button>
            <button class="btn small" data-act="zoom-in">ZOOM +</button>
            <button class="btn small${t.autoRotate?" active":""}" data-act="auto">TURNTABLE ${t.autoRotate?"ON":"OFF"}</button>
            <button class="btn primary" data-act="back">SAVE &amp; BACK</button>
          </div>
        </div>
        <div class="corner-legend">DRAG TO ROTATE THE CAR · MOUSE WHEEL OR ZOOM BUTTONS · PICK COLOURS AND WATCH IT UPDATE</div>
      </div>
    `);const n=this.root.querySelector("#g-team"),i=this.root.querySelector("#g-driver"),a=this.root.querySelector("#g-number"),r=this.root.querySelector("#g-primary"),o=this.root.querySelector("#g-secondary"),l=this.root.querySelector("#g-accent");let c=e.pattern;const h=()=>{const v=a.value.replace(/[^0-9]/g,"").slice(0,2)||"7";a.value=v,t.onChange({teamName:n.value.trim()||"Pixel Racing",driverName:(i.value.trim()||"YOU").toUpperCase(),number:v,primary:r.value,secondary:o.value,accent:l.value,pattern:c})};[n,i,a,r,o,l].forEach(v=>{v.addEventListener("input",h)}),this.root.querySelectorAll("[data-pattern]").forEach(v=>{v.addEventListener("click",()=>{c=v.dataset.pattern,this.root.querySelectorAll("[data-pattern]").forEach(f=>f.classList.toggle("active",f===v)),h()})});let d=t.autoRotate;(u=this.root.querySelector('[data-act="zoom-in"]'))==null||u.addEventListener("click",()=>t.onZoom(-.15)),(g=this.root.querySelector('[data-act="zoom-out"]'))==null||g.addEventListener("click",()=>t.onZoom(.15)),(p=this.root.querySelector('[data-act="auto"]'))==null||p.addEventListener("click",v=>{d=!d;const f=v.currentTarget;f.classList.toggle("active",d),f.textContent=`TURNTABLE ${d?"ON":"OFF"}`,t.onAutoRotate(d)}),this.root.querySelectorAll('[data-act="back"]').forEach(v=>{v.addEventListener("click",t.onBack)})}draw(t){var nt,ot;this.mount(`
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
            <input class="range" type="range" min="1" max="6" step="0.01" value="3" id="draw-len" />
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
    `);const e=this.root.querySelector("#draw-canvas"),n=e.getContext("2d"),i=this.root.querySelector("#draw-hint"),a=this.root.querySelector("#draw-error");let r=[],o=!1,l=3e3,c=null,h=[],d=[],u=[],g=-1,p=null,v=!1;const f=`custom-${Date.now().toString(36)}-${Math.floor(Math.random()*1e6).toString(36)}`,m=et=>{if(!r.length||!d.length){u=[];return}const ct=Math.min(...r.map(Vt=>Vt.x)),xt=Math.max(...r.map(Vt=>Vt.x)),Lt=Math.min(...r.map(Vt=>Vt.z)),Rt=Math.max(...r.map(Vt=>Vt.z)),C=et.bounds(),me=Math.max(1e-6,C.maxX-C.minX),Ht=Math.max(1e-6,C.maxZ-C.minZ);u=d.map(Vt=>{const Nt=et.samples[Vt.apex].pos;return{x:ct+(Nt.x-C.minX)/me*(xt-ct),z:Lt+(Nt.z-C.minZ)/Ht*(Rt-Lt)}})},y=this.root.querySelector("#draw-layout"),_=this.root.querySelector("#corner-bank-panel"),b=this.root.querySelector("#corner-name"),R=this.root.querySelector("#corner-bank"),A=this.root.querySelector("#corner-bank-val"),T=this.root.querySelector("#drs-list"),P=this.root.querySelector("#layout-len"),z=this.root.querySelector('[data-act="build"]'),x=this.root.querySelector('[data-act="save"]'),S=this.root.querySelector("#draw-len"),U=this.root.querySelector("#draw-len-val"),I=this.root.querySelector("#draw-len-note"),H=et=>({x:Math.max(-.98,Math.min(.98,et.x)),z:Math.max(-.98,Math.min(.98,et.z))}),X=(et,ct)=>{l=Math.max(1e3,Math.min(6e3,et)),S.value=(l/1e3).toFixed(2),U.textContent=`${(l/1e3).toFixed(2)} KM`,I.textContent=ct},G=(et=!1)=>{c=null,et||(h=[],g=-1),d=[],u=[],p=null,_.classList.add("hidden"),y.classList.add("hidden"),x.classList.add("hidden"),z.classList.remove("hidden"),z.textContent=et?"REBUILD 3D CIRCUIT":"BUILD 3D CIRCUIT",x.textContent="SAVE CIRCUIT"},Z=()=>{const et=e.width,ct=e.height;n.fillStyle="#080d16",n.fillRect(0,0,et,ct),n.strokeStyle="rgba(53,231,255,0.08)",n.lineWidth=1;for(let xt=0;xt<=et;xt+=40)n.beginPath(),n.moveTo(xt,0),n.lineTo(xt,ct),n.stroke();for(let xt=0;xt<=ct;xt+=40)n.beginPath(),n.moveTo(0,xt),n.lineTo(et,xt),n.stroke();if(n.strokeStyle="rgba(255,61,129,0.18)",n.setLineDash([4,6]),n.strokeRect(10,10,et-20,ct-20),n.setLineDash([]),r.length>1){n.lineJoin="round",n.lineCap="round";const xt=C=>({x:(C.x+1)/2*et,y:(C.z+1)/2*ct});n.beginPath(),r.forEach((C,me)=>{const Ht=xt(C);me===0?n.moveTo(Ht.x,Ht.y):n.lineTo(Ht.x,Ht.y)}),n.strokeStyle="rgba(53,231,255,0.35)",n.lineWidth=9,n.stroke(),n.strokeStyle="#35e7ff",n.lineWidth=4,n.stroke();const Lt=xt(r[0]),Rt=xt(r[r.length-1]);o||(n.setLineDash([6,6]),n.strokeStyle="rgba(255,61,129,0.9)",n.lineWidth=3,n.beginPath(),n.moveTo(Rt.x,Rt.y),n.lineTo(Lt.x,Lt.y),n.stroke(),n.setLineDash([])),n.fillStyle="#ff3d81",n.fillRect(Lt.x-4,Lt.y-4,8,8)}!o&&u.length&&u.forEach((xt,Lt)=>{const Rt=(xt.x+1)/2*et,C=(xt.z+1)/2*ct;n.beginPath(),n.arc(Rt,C,14,0,Math.PI*2),n.fillStyle=Lt===g?"#ff3d81":"#101a2c",n.fill(),n.lineWidth=2,n.strokeStyle="#ffffff",n.stroke(),n.fillStyle="#ffffff",n.font="bold 13px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(String(Lt+1),Rt,C+.5)})};let $=0;const mt=et=>{const ct=et.count;if(T.innerHTML="",!et.drsZones.length){T.innerHTML='<div class="drs-item"><span>NO DRS · LENGTHEN A STRAIGHT</span></div>';return}for(const[xt,Lt]of et.drsZones.entries()){const Rt=(Lt.end-Lt.start+ct)%ct,C=Math.round(Rt*et.spacing/10)*10;T.insertAdjacentHTML("beforeend",`<div class="drs-item"><b>DRS ${xt+1}</b> <span>T${Lt.from} → T${Lt.to}</span> <em>${C} M</em></div>`)}},ut=et=>{p=et,P.textContent=`${ji.fmtKm(et.length)} · ${d.length} CORNERS`,mt(et),d[g]?(_.classList.remove("hidden"),b.textContent=`T${g+1}  R ${Math.round(d[g].radius)}M  ${ji.bankDeg(h[g]??0)}° BANK`,R.value=String(h[g]??0),A.textContent=`${ji.bankDeg(h[g]??0)}°`):(_.classList.add("hidden"),b.textContent=d.length?"TAP A NUMBERED CORNER ON THE MAP":"NO CORNERS DETECTED",R.value="",A.textContent="—"),Z()},St=et=>{y.classList.remove("hidden"),ut(et)},gt=(et=!1)=>{const ct=performance.now();if(!et&&ct-$<120)return;$=ct;const xt=Dc(r,"PREVIEW",0,f);if(!xt.def)return;const Lt=ml(xt.def.points,!0),Rt=Math.round(Lt/50)*50;if(et){const C=new Go(xt.def.points,7,.55);d=C.corners,m(C),h.length!==d.length&&(h=d.map(me=>zo(me.radius))),ut(C)}S.min="1",S.max="6",X(Rt,"NATURAL LENGTH OF YOUR LOOP · DRAG TO STRETCH OR SHRINK IT")},Kt=et=>{const ct=e.getBoundingClientRect(),xt=(et.clientX-ct.left)/ct.width*2-1,Lt=(et.clientY-ct.top)/ct.height*2-1,Rt=H({x:xt,z:Lt}),C=r[r.length-1];C&&Math.hypot(C.x-Rt.x,C.z-Rt.z)<.005||(r.push(Rt),Z(),o&&gt())};e.addEventListener("pointerdown",et=>{if(!o&&p&&u.length){const ct=e.getBoundingClientRect(),xt=(et.clientX-ct.left)/ct.width*e.width,Lt=(et.clientY-ct.top)/ct.height*e.height;let Rt=-1,C=20*20;if(u.forEach((me,Ht)=>{const Vt=(me.x+1)/2*e.width-xt,Nt=(me.z+1)/2*e.height-Lt,oe=Vt*Vt+Nt*Nt;oe<=C&&(C=oe,Rt=Ht)}),Rt>=0){v=!0,g=Rt,ut(p),et.preventDefault();return}}o=!0,r=[],G(),a.classList.add("hidden");try{e.setPointerCapture(et.pointerId)}catch{}Kt(et)}),e.addEventListener("pointermove",et=>{o&&Kt(et)});const j=()=>{if(v){v=!1;return}o=!1,r.length&&(Z(),gt(!0),y.classList.remove("hidden"),i.textContent="TAP A NUMBERED CORNER ON THE TRACK MAP TO ADJUST ITS BANKING")};e.addEventListener("pointerup",j),e.addEventListener("pointercancel",j),(nt=this.root.querySelector('[data-act="clear"]'))==null||nt.addEventListener("click",()=>{r=[],a.classList.add("hidden"),G(),y.classList.add("hidden"),Z()}),(ot=this.root.querySelector('[data-act="cancel"]'))==null||ot.addEventListener("click",t.onCancel);const at=()=>{var C;const et=((C=this.root.querySelector("#draw-name"))==null?void 0:C.value)??"My Circuit",ct=Dc(r,et,l,f);if(ct.error||!ct.def)return a.textContent=ct.error??"Could not build that loop.",a.classList.remove("hidden"),!1;a.classList.add("hidden");const xt=ct.def,Lt=h.slice(),Rt=new Go(xt.points,7,xt.elevation);return d=Rt.corners,m(Rt),h=d.map((me,Ht)=>Lt[Ht]??zo(me.radius)),xt.banking=h.slice(),c=xt,g>=d.length&&(g=-1),l=Math.max(1e3,Math.min(6e3,Rt.length)),S.value=(Rt.length/1e3).toFixed(2),U.textContent=`${(Rt.length/1e3).toFixed(2)} KM`,I.textContent="BUILT CIRCUIT LENGTH · MATCHES THE 3D GEOMETRY",St(Rt),i.textContent="CIRCUIT BUILT · TAP A NUMBERED CORNER TO ADJUST BANKING",!0};z.addEventListener("click",()=>{at()&&(z.classList.add("hidden"),x.classList.remove("hidden"),x.textContent="SAVE CIRCUIT")}),x.addEventListener("click",()=>{var ct;if(!c)return;const et=((ct=this.root.querySelector("#draw-name"))==null?void 0:ct.value)??"";c.name=et.trim().slice(0,28)||c.name,c.banking=h.slice(),t.onSave(c)}),S.addEventListener("input",()=>{l=Math.max(1e3,Math.min(6e3,Number(S.value)*1e3)),U.textContent=`${(l/1e3).toFixed(2)} KM`,I.textContent="LENGTH CHANGED · REBUILD BEFORE SAVING",(c||d.length)&&(G(!0),i.textContent="LENGTH CHANGED · PRESS REBUILD 3D CIRCUIT · BANKING WILL BE KEPT",Z())}),R.addEventListener("input",()=>{d[g]&&(h[g]=Number(R.value),A.textContent=`${ji.bankDeg(h[g])}°`,c&&(c.banking=h.slice()))}),Z()}results(t){var u,g,p,v,f;const e=t.result,n=e.standings.find(m=>m.isPlayer),i=e.mode==="qualifying",a=i?"QUALIFYING CLASSIFICATION · BEST LAP SETS THE GRID":e.provisional?"PROVISIONAL CLASSIFICATION · NO POINTS AWARDED":e.earlyFinalized?"FINAL CLASSIFICATION · EARLY FINALIZE · REMAINING CARS DNF":"FINAL CLASSIFICATION",r=((u=e.standings[0])==null?void 0:u.bestLap)??null,o=e.standings.map(m=>`
        <tr class="${m.isPlayer?"me":""}">
          <td class="pos">P${m.position}${!i&&m.penalty>0&&m.positionBeforePenalty!==void 0&&m.positionBeforePenalty!==m.position?`<small class="pos-change">WAS P${m.positionBeforePenalty}</small>`:""}</td>
          <td><span class="dot" style="background:${this.teamColor(e,m)}"></span>${ae(m.name)}</td>
          <td class="team">${ae(m.team)}</td>
          ${i?`<td class="total">${m.bestLap!=null?hn(m.bestLap):"NO TIME"}</td>
          <td>${m.bestLap==null?"—":r!=null&&m.bestLap>r?`+${(m.bestLap-r).toFixed(3)}`:"POLE"}</td>`:`<td>${m.laps}</td>
          <td class="total">${m.totalTime!=null?`${m.finished?"":"~"}${hn(m.totalTime)}`:"DNF"}${m.penalty>0?`<em class="pen">+${m.penalty}S</em>`:""}</td>
          <td>${m.bestLap?hn(m.bestLap):"—"}</td>`}
          ${t.championship?`<td class="pts">${e.provisional?"—":`+${gl[m.position-1]??0}`}</td>`:""}
        </tr>`).join("");this.mount(`
      <div class="ui-screen">
        <div class="panel-wide results-panel">
          <div class="screen-head">
            <h2>${i?"QUALIFYING RESULT":e.mode==="practice"?"PRACTICE RESULT":"RACE RESULT"}</h2>
            <span class="mode-tag${e.provisional?" provisional":""}">${a} · ${Sa(e.mode)} · ${e.laps} LAPS</span>
          </div>
          <div class="result-hero">
            <div class="hero-pos">P${(n==null?void 0:n.position)??1}</div>
            <div class="hero-meta">
              <div class="hero-title">${ae(e.trackName).toUpperCase()}</div>
              <div class="hero-sub">${ae((n==null?void 0:n.team)??"")} · FASTEST LAP ${e.fastestLap?`${ae(e.fastestLap.name)} ${hn(e.fastestLap.time)}`:"—"}</div>
              ${n&&n.penalty>0?`<div class="hero-sub pen">TRACK LIMIT PENALTY +${n.penalty}S · ${n.positionBeforePenalty!==void 0&&n.positionBeforePenalty!==n.position?`POSITION REVISED P${n.positionBeforePenalty} → P${n.position}`:`FINAL POSITION P${n.position}`}</div>`:""}
              ${t.roundInfo?`<div class="hero-sub">ROUND ${t.roundInfo.round+1} / ${t.roundInfo.total}</div>`:""}
            </div>
          </div>
          <div class="table-wrap">
            <table class="standings">
              <thead>
                <tr><th>POS</th><th>DRIVER</th><th>TEAM</th>${i?"<th>BEST LAP</th><th>GAP</th>":"<th>LAPS</th><th>TOTAL</th><th>BEST</th>"}${t.championship?"<th>PTS</th>":""}</tr>
              </thead>
              <tbody>${o}</tbody>
            </table>
          </div>
          ${!i&&e.standings.some(m=>!m.finished&&!m.retired)?'<div class="hero-sub">~ STILL RUNNING · TIME PROJECTED · PROVISIONAL</div>':""}
          ${i?"":`<div class="race-stats hidden" id="race-stats">
            <div class="stats-head">
              <span class="field-label">RACE STATISTICS</span>
              <select class="textin stats-select" id="stats-driver">
                ${e.standings.map(m=>`<option value="${m.position}">${m.isPlayer?"YOU · ":""}${ae(m.name)}</option>`).join("")}
              </select>
            </div>
            <div id="stats-body"></div>
          </div>`}
          ${t.championship&&t.drivers&&!e.provisional?`<div class="champ-mini"><span>DRIVERS' STANDINGS</span>${t.drivers.slice(0,5).map((m,y)=>`<b>${y+1}. ${ae(m.name)} ${m.points}</b>`).join("")}</div>`:""}
          <div class="screen-actions">
            <button class="btn small" data-act="menu">MENU</button>
            ${i?"":'<button class="btn small" data-act="stats">RACE STATS</button>'}
            <button class="btn small" data-act="restart">${i?"RETRY QUALIFYING":"RESTART"}</button>
            <button class="btn primary" data-act="continue">${i?"START RACE":t.championship?"STANDINGS / NEXT ROUND":"CONTINUE"}</button>
          </div>
        </div>
      </div>
    `);const l=this.root.querySelector("#race-stats"),c=this.root.querySelector("#stats-body"),h=this.root.querySelector("#stats-driver"),d=()=>{const m=Number((h==null?void 0:h.value)??(n==null?void 0:n.position)??1),y=e.standings.find(z=>z.position===m)??n??e.standings[0];if(!c||!y)return;const _=y.lapTimes.length?y.lapTimes.map((z,x)=>`<div class="stat-lap"><span>LAP ${x+1}</span><b>${hn(z)}</b></div>`).join(""):'<div class="card-sub">NO COMPLETED LAPS</div>',b=z=>z.map((x,S)=>`<span>S${S+1} ${x==null?"—":x.toFixed(3)}</span>`).join(""),R=y.pitStops.length?y.pitStops.map(z=>`<span>L${z.lap} ${Ae[z.from].short}→${Ae[z.to].short}</span>`).join(""):"<span>NO STOPS</span>",A=y.stints.map(z=>`<span>${Ae[z.tyre].label} L${z.fromLap}–${z.toLap}</span>`).join(""),T=y.penalties.length?y.penalties.map(z=>`<span>+${z.seconds}S ${ae(z.reason)}</span>`).join(""):"<span>NONE</span>",P=y.positionsGained>0?`+${y.positionsGained}`:String(y.positionsGained);c.innerHTML=`
        <div class="stats-grid">
          <div class="stat-block"><h4>${ae(y.name)} · P${y.position}</h4>
            <div class="stat-line"><span>GRID</span><b>P${y.gridPosition}</b></div>
            <div class="stat-line"><span>POSITIONS GAINED</span><b>${P}</b></div>
            <div class="stat-line"><span>BEST LAP</span><b>${y.bestLap?hn(y.bestLap):"—"}</b></div>
            <div class="stat-line"><span>FASTEST LAP OF RACE</span><b>${e.fastestLap?`${ae(e.fastestLap.name)} ${hn(e.fastestLap.time)}`:"—"}</b></div>
            <div class="stat-line"><span>BEST SECTORS</span><b class="stat-sectors">${b(y.bestSectors)}</b></div>
            <div class="stat-line"><span>WORST SECTORS</span><b class="stat-sectors">${b(y.worstSectors)}</b></div>
          </div>
          <div class="stat-block"><h4>PIT STOPS</h4><div class="stat-tags">${R}</div>
            <h4>TYRE USAGE</h4><div class="stat-tags">${A}</div>
            <h4>PENALTIES</h4><div class="stat-tags">${T}</div>
          </div>
          <div class="stat-block"><h4>LAP BY LAP</h4><div class="stat-laps">${_}</div></div>
        </div>`};h==null||h.addEventListener("change",d),(g=this.root.querySelector('[data-act="stats"]'))==null||g.addEventListener("click",()=>{const m=(l==null?void 0:l.classList.toggle("hidden"))===!1,y=this.root.querySelector('[data-act="stats"]');y&&(y.textContent=m?"HIDE STATS":"RACE STATS"),m&&d()}),(p=this.root.querySelector('[data-act="menu"]'))==null||p.addEventListener("click",t.onMenu),(v=this.root.querySelector('[data-act="restart"]'))==null||v.addEventListener("click",t.onRestart),(f=this.root.querySelector('[data-act="continue"]'))==null||f.addEventListener("click",t.onContinue)}finishChoice(t){var i,a,r,o,l;this.finishRunning=t.running,this.mount(`
      <div class="ui-screen no-dim">
        <div class="panel finish-card">
          <div class="finish-head">${t.retired?"RETIRED · DNF":`CHEQUERED FLAG · P${t.position}`}</div>
          <div class="finish-sub">${t.retired?"THE RACE CONTINUES WITHOUT YOU":`OF ${t.total} DRIVERS`} · PROVISIONAL UNTIL THE FIELD FINISHES</div>
          <div class="finish-live" id="finish-live">${t.running} STILL RUNNING</div>
          <div class="finish-confirm hidden" id="finish-confirm">
            <div>FINALIZE EARLY? CARS STILL RUNNING WILL BE CLASSIFIED AS DNF AND SCORE NO POINTS.</div>
            <div class="finish-actions">
              <button class="btn small" data-act="wait">KEEP WAITING</button>
              <button class="btn small primary" data-act="confirm-early">FINALIZE EARLY</button>
            </div>
          </div>
          <div class="finish-actions" id="finish-actions">
            <button class="btn small" data-act="menu">MENU</button>
            <button class="btn small" data-act="results">RESULTS</button>
            <button class="btn primary" data-act="spectate">SPECTATE REMAINING</button>
          </div>
        </div>
      </div>
    `);const e=this.root.querySelector("#finish-confirm"),n=this.root.querySelector("#finish-actions");(i=this.root.querySelector('[data-act="spectate"]'))==null||i.addEventListener("click",t.onSpectate),(a=this.root.querySelector('[data-act="results"]'))==null||a.addEventListener("click",()=>{this.finishRunning>0?(e==null||e.classList.remove("hidden"),n==null||n.classList.add("hidden")):t.onResults()}),(r=this.root.querySelector('[data-act="wait"]'))==null||r.addEventListener("click",()=>{e==null||e.classList.add("hidden"),n==null||n.classList.remove("hidden")}),(o=this.root.querySelector('[data-act="confirm-early"]'))==null||o.addEventListener("click",t.onFinalizeEarly),(l=this.root.querySelector('[data-act="menu"]'))==null||l.addEventListener("click",t.onMenu)}spectateBar(t){var i,a;this.finishRunning=t.running,this.mount(`
      <div class="spectate-bar">
        <span class="spectate-tag">SPECTATING</span>
        <span class="spectate-live" id="finish-live">${t.running} STILL RUNNING</span>
        <button class="btn small" data-act="results">RESULTS (ESC)</button>
        <span class="spectate-confirm hidden" id="spectate-confirm">
          <span>FINALIZE EARLY? REMAINING CARS DNF · NO POINTS</span>
          <button class="btn small" data-act="wait">WAIT</button>
          <button class="btn small primary" data-act="confirm-early">FINALIZE</button>
        </span>
      </div>
    `);const e=this.root.querySelector("#spectate-confirm"),n=this.root.querySelector('[data-act="results"]');n==null||n.addEventListener("click",()=>{this.finishRunning>0?(e==null||e.classList.remove("hidden"),n.classList.add("hidden")):t.onResults()}),(i=this.root.querySelector('[data-act="wait"]'))==null||i.addEventListener("click",()=>{e==null||e.classList.add("hidden"),n==null||n.classList.remove("hidden")}),(a=this.root.querySelector('[data-act="confirm-early"]'))==null||a.addEventListener("click",t.onFinalizeEarly)}setFinishLive(t,e){typeof e=="number"&&(this.finishRunning=e);const n=this.root.querySelector("#finish-live");n&&n.textContent!==t&&(n.textContent=t)}teamColor(t,e){if(e.isPlayer)return"#ff3d81";const n=t.standings.findIndex(a=>a.name===e.name),i=["#ff5a3c","#f0f0f5","#2158e0","#2f7dff","#1fa564","#b7e86b","#ffc02e","#f2762c","#7a4ddb","#35e7ff"];return i[n%i.length]}championship(t){var a,r,o;const e=t.drivers.map((l,c)=>`<tr class="${l.isPlayer?"me":""}"><td class="pos">${c+1}</td><td>${ae(l.name)}</td><td class="team">${ae(l.team)}</td><td class="pts">${l.points}</td><td>${l.wins??0}</td></tr>`).join(""),n=t.constructors.map((l,c)=>`<tr><td class="pos">${c+1}</td><td>${ae(l.team)}</td><td class="pts">${l.points}</td></tr>`).join(""),i=t.state.season.map((l,c)=>{const h=c<t.state.round?"done":c===t.state.round?"next":"upcoming";return`<div class="cal-row ${h}">
          <span class="cal-round">R${c+1}</span>
          <span class="cal-name">${ae(l.name)}</span>
          <span class="cal-tag">${h==="done"?"COMPLETED":h==="next"?"NEXT":"UPCOMING"}</span>
        </div>`}).join("");this.mount(`
      <div class="ui-screen">
        <div class="panel-wide champ-panel">
          <div class="screen-head">
            <h2>CHAMPIONSHIP</h2>
            <span class="mode-tag">${t.complete?"SEASON COMPLETE":`ROUND ${t.state.round+1} / ${t.state.season.length}`} · ${t.state.season.length} ROUNDS</span>
          </div>
          <div class="champ-next">
            <div>
              <div class="field-label">${t.complete?"FINAL CLASSIFICATION":"NEXT ROUND"}</div>
              <div class="hero-title">${t.nextTrack?ae(t.nextTrack.name).toUpperCase():"SEASON OVER"}</div>
              <div class="card-sub">${t.state.season.length} ROUNDS · POINTS 25-18-15-12-10-8-6-4-2-1</div>
            </div>
            <div class="champ-actions">
              <button class="btn primary" data-act="start" ${t.complete?"disabled":""}>${t.complete?"SEASON COMPLETE":"START ROUND"}</button>
              <button class="btn small" data-act="reset">NEW SEASON</button>
              <button class="btn small" data-act="back">MENU</button>
            </div>
          </div>
          <div class="cal-wrap">
            <div class="table-title">SEASON CALENDAR</div>
            <div class="cal-list">${i}</div>
          </div>
          <div class="champ-tables">
            <div class="table-wrap">
              <div class="table-title">DRIVERS</div>
              <table class="standings"><thead><tr><th>POS</th><th>DRIVER</th><th>TEAM</th><th>PTS</th><th>WINS</th></tr></thead><tbody>${e}</tbody></table>
            </div>
            <div class="table-wrap">
              <div class="table-title">CONSTRUCTORS</div>
              <table class="standings"><thead><tr><th>POS</th><th>TEAM</th><th>PTS</th></tr></thead><tbody>${n}</tbody></table>
            </div>
          </div>
        </div>
      </div>
    `),(a=this.root.querySelector('[data-act="start"]'))==null||a.addEventListener("click",t.onStart),(r=this.root.querySelector('[data-act="reset"]'))==null||r.addEventListener("click",t.onReset),(o=this.root.querySelector('[data-act="back"]'))==null||o.addEventListener("click",t.onBack)}seasonBuilder(t){const e=[...t.presets,...t.customs],n=new Map(e.map(r=>[r.id,r]));let i=t.initial.map(r=>r.id).filter(r=>n.has(r));i.length||(i=e.map(r=>r.id));const a=()=>{var o,l;const r=e.map(c=>{const h=i.indexOf(c.id),d=h>=0;return`<div class="cal-pick${d?" on":""}">
            <button class="btn small${d?" primary":""}" data-toggle="${ae(c.id)}">${d?`R${h+1}`:"+"}</button>
            <span class="cal-name">${ae(c.name)}</span>
            <span class="cal-tag">${c.builtin?"OFFICIAL":"CUSTOM"}</span>
            <button class="btn small" data-up="${ae(c.id)}" ${!d||h===0?"disabled":""}>↑</button>
            <button class="btn small" data-down="${ae(c.id)}" ${!d||h===i.length-1?"disabled":""}>↓</button>
          </div>`}).join("");this.mount(`
        <div class="ui-screen">
          <div class="panel-wide season-builder">
            <div class="screen-head">
              <h2>NEW SEASON CALENDAR</h2>
              <span class="mode-tag">${i.length} ROUND${i.length===1?"":"S"}</span>
            </div>
            <div class="card-sub">CHOOSE CIRCUITS AND SET THE ROUND ORDER · CUSTOM CIRCUITS ARE INCLUDED</div>
            <div class="cal-picks">${r}</div>
            <div class="screen-actions">
              <button class="btn small" data-act="cancel">CANCEL</button>
              <button class="btn primary" data-act="confirm" ${i.length?"":"disabled"}>START SEASON</button>
            </div>
          </div>
        </div>
      `),this.root.querySelectorAll("[data-toggle]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.toggle,d=i.indexOf(h);d>=0?i.splice(d,1):i.push(h),a()})}),this.root.querySelectorAll("[data-up]").forEach(c=>{c.addEventListener("click",()=>{const h=i.indexOf(c.dataset.up);h>0&&([i[h-1],i[h]]=[i[h],i[h-1]]),a()})}),this.root.querySelectorAll("[data-down]").forEach(c=>{c.addEventListener("click",()=>{const h=i.indexOf(c.dataset.down);h>=0&&h<i.length-1&&([i[h+1],i[h]]=[i[h],i[h+1]]),a()})}),(o=this.root.querySelector('[data-act="cancel"]'))==null||o.addEventListener("click",t.onCancel),(l=this.root.querySelector('[data-act="confirm"]'))==null||l.addEventListener("click",()=>{t.onConfirm(i.map(c=>n.get(c)).filter(Boolean))})};a()}settings(t){var g;const e={...t.graphics},n={...t.audio},i={...t.controller},a=["320x180","426x240","640x360"],r=Math.round(e.steer*100);this.mount(`
      <div class="ui-screen">
        <div class="panel-narrow settings-panel">
          <div class="screen-head">
            <h2>SETTINGS</h2>
            <span class="mode-tag">GAMEPLAY &amp; DISPLAY</span>
          </div>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">DRIVING</span><span class="set-value" id="val-steer">${r}%</span></div>
            <span class="field-label">STEERING SENSITIVITY</span>
            <input class="range" type="range" min="30" max="200" step="5" value="${r}" data-steer />
            <div class="set-scale"><span>SOFT</span><span>BALANCED</span><span>SHARP</span></div>
            <div class="card-sub">HIGHER TURNS THE WHEELS FASTER · APPLIES IN RACE INSTANTLY</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">AUDIO</span></div>
            <label class="field"><span class="field-label">MASTER VOLUME <b id="val-audio-master">${Math.round(n.master*100)}%</b></span>
              <input class="range" type="range" min="0" max="100" step="1" value="${Math.round(n.master*100)}" data-audio="master" /></label>
            <label class="field"><span class="field-label">ENGINE VOLUME <b id="val-audio-engine">${Math.round(n.engine*100)}%</b></span>
              <input class="range" type="range" min="0" max="100" step="1" value="${Math.round(n.engine*100)}" data-audio="engine" /></label>
            <label class="field"><span class="field-label">ENVIRONMENT VOLUME <b id="val-audio-environment">${Math.round(n.environment*100)}%</b></span>
              <input class="range" type="range" min="0" max="100" step="1" value="${Math.round(n.environment*100)}" data-audio="environment" /></label>
            <label class="field"><span class="field-label">EFFECTS VOLUME <b id="val-audio-effects">${Math.round(n.effects*100)}%</b></span>
              <input class="range" type="range" min="0" max="100" step="1" value="${Math.round(n.effects*100)}" data-audio="effects" /></label>
            <button class="optbtn${n.muted?"":" active"}" data-mute>
              <b>MUTE ALL SOUND</b><span>${n.muted?"ON":"OFF"}</span>
            </button>
            <div class="card-sub">APPLIES IMMEDIATELY · SAVED BETWEEN SESSIONS</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">CONTROLLER / GAMEPAD</span></div>
            <button class="optbtn${i.enabled?" active":""}" data-pad>
              <b>GAMEPAD INPUT</b><span>${i.enabled?"ON":"OFF"}</span>
            </button>
            <label class="field"><span class="field-label">STICK DEADZONE <b id="val-pad-dead">${Math.round(i.deadzone*100)}%</b></span>
              <input class="range" type="range" min="0" max="50" step="1" value="${Math.round(i.deadzone*100)}" data-pad-dead /></label>
            <label class="field"><span class="field-label">ANALOG STEERING SENSITIVITY <b id="val-pad-sens">${Math.round(i.sensitivity*100)}%</b></span>
              <input class="range" type="range" min="30" max="200" step="5" value="${Math.round(i.sensitivity*100)}" data-pad-sens /></label>
            <div class="card-sub">STANDARD GAMEPAD MAPPING · KEYBOARD STILL WORKS WHEN A PAD IS CONNECTED</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">PICTURE</span></div>
            <span class="field-label">RENDER RESOLUTION</span>
            <div class="seg settings-res">
              ${a.map(p=>`<button class="segbtn${e.res===p?" active":""}" data-res="${p}">${p.replace("x"," × ")}</button>`).join("")}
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
    `);const o=this.root.querySelector("[data-steer]"),l=this.root.querySelector("#val-steer");o==null||o.addEventListener("input",()=>{const p=Number(o.value)/100;e.steer=p,l&&(l.textContent=`${Math.round(p*100)}%`),t.onSteer(p),t.onChange({...e})}),this.root.querySelectorAll("[data-res]").forEach(p=>{p.addEventListener("click",()=>{e.res=p.dataset.res,this.root.querySelectorAll("[data-res]").forEach(v=>{v.classList.toggle("active",v===p)}),t.onChange({...e})})}),this.bindOpt("crt",(p,v)=>{e.crt=v,t.onChange({...e})}),this.root.querySelectorAll("[data-audio]").forEach(p=>{p.addEventListener("input",()=>{const v=p.dataset.audio,f=Number(p.value)/100;n[v]=f;const m=this.root.querySelector(`#val-audio-${v}`);m&&(m.textContent=`${Math.round(f*100)}%`),t.onAudio({[v]:f})})});const c=this.root.querySelector("[data-mute]");c==null||c.addEventListener("click",()=>{n.muted=!n.muted,c.classList.toggle("active",!n.muted);const p=c.querySelector("span");p&&(p.textContent=n.muted?"ON":"OFF"),t.onAudio({muted:n.muted})});const h=this.root.querySelector("[data-pad]");h==null||h.addEventListener("click",()=>{i.enabled=!i.enabled,h.classList.toggle("active",i.enabled);const p=h.querySelector("span");p&&(p.textContent=i.enabled?"ON":"OFF"),t.onController({...i})});const d=this.root.querySelector("[data-pad-dead]");d==null||d.addEventListener("input",()=>{i.deadzone=Number(d.value)/100;const p=this.root.querySelector("#val-pad-dead");p&&(p.textContent=`${Math.round(i.deadzone*100)}%`),t.onController({...i})});const u=this.root.querySelector("[data-pad-sens]");u==null||u.addEventListener("input",()=>{i.sensitivity=Number(u.value)/100;const p=this.root.querySelector("#val-pad-sens");p&&(p.textContent=`${Math.round(i.sensitivity*100)}%`),t.onController({...i})}),(g=this.root.querySelector('[data-act="back"]'))==null||g.addEventListener("click",t.onBack)}bindOpt(t,e){this.root.querySelectorAll(`[data-${t}]`).forEach(n=>{n.addEventListener("click",()=>{const i=!n.classList.contains("active");n.classList.toggle("active",i);const a=n.querySelector("span");a&&(a.textContent=i?"ON":"OFF"),e(n.dataset[t]??"",i)})})}pause(t){var o,l,c,h;const e=Math.round(t.steer*100),n=Iv({penalties:t.penalties,collisions:t.collisions}),i=Object.keys(Us);this.mount(`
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
          <div class="field-label">RULE PRESET</div>
          <div class="seg rule-presets">
            ${i.map(d=>`<button class="segbtn${n===d?" active":""}" data-rule-preset="${d}">${Us[d].label}</button>`).join("")}
          </div>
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
    `);const a=this.root.querySelector("[data-steer]"),r=this.root.querySelector("#val-steer");a==null||a.addEventListener("input",()=>{const d=Number(a.value)/100;r&&(r.textContent=`${Math.round(d*100)}%`),t.onSteer(d)}),this.bindOpt("opt",(d,u)=>{d==="penalties"?t.onPenalties(u):d==="collisions"&&t.onCollisions(u)}),this.root.querySelectorAll("[data-rule-preset]").forEach(d=>{d.addEventListener("click",()=>{const u=d.dataset.rulePreset,g=Us[u];g&&t.onRules({...g.rules})})}),(o=this.root.querySelector('[data-act="resume"]'))==null||o.addEventListener("click",t.onResume),(l=this.root.querySelector('[data-act="controls"]'))==null||l.addEventListener("click",t.onControls),(c=this.root.querySelector('[data-act="restart"]'))==null||c.addEventListener("click",t.onRestart),(h=this.root.querySelector('[data-act="quit"]'))==null||h.addEventListener("click",t.onQuit)}controls(t){const e={...t.keybinds};let n=null,i="",a=!1;const r=()=>{var l,c;this.mount(`
        <div class="ui-screen">
          <div class="panel-narrow controls-panel">
            <div class="screen-head">
              <h2>CONTROLS</h2>
              <span class="mode-tag">KEYBOARD</span>
            </div>
            <div class="ctrl-grid">
              ${Is.map(h=>`
                <div class="ctrl-row">
                  <span class="ctrl-name">${Fo[h]}</span>
                  <button class="keybtn${n===h?" listening":""}" data-bind="${h}">
                    ${n===h?"PRESS A KEY":Rn(e[h])}
                  </button>
                </div>`).join("")}
            </div>
            <div class="ctrl-note">CLICK A KEY TO REBIND · ARROW KEYS ALWAYS STEER · ESC CLOSES A REBIND</div>
            <div class="ctrl-status${a?" error":""}" id="ctrl-status">${ae(i)}</div>
            <div class="screen-actions">
              <button class="btn small" data-act="reset">RESET DEFAULTS</button>
              <button class="btn primary" data-act="back">DONE</button>
            </div>
          </div>
        </div>
      `),this.root.querySelectorAll("[data-bind]").forEach(h=>{h.addEventListener("click",()=>{n=h.dataset.bind,i="",a=!1,r()})}),(l=this.root.querySelector('[data-act="reset"]'))==null||l.addEventListener("click",()=>{Object.assign(e,$o),n=null,i="DEFAULTS RESTORED",a=!1,t.onChange({...e}),r()}),(c=this.root.querySelector('[data-act="back"]'))==null||c.addEventListener("click",()=>{window.removeEventListener("keydown",o,!0),t.onBack()})},o=l=>{if(!n)return;if(l.preventDefault(),l.stopPropagation(),l.code==="Escape"){n=null,i="REBIND CANCELLED",a=!1,r();return}const c=n,h=I0(c,l.code,e);if(!h.ok){i=h.reason??"KEY UNAVAILABLE",a=!0,r();return}e[c]=l.code,t.onChange({...e}),n=null,i=`${Fo[c]} → ${Rn(l.code)}`,a=!1,r()};window.addEventListener("keydown",o,!0),r()}static fmtKm(t){return`${t/1e3}`.padStart(4,"0").slice(0,4)+" KM"}static meterTag(t){return`${Math.round(t)} M`}static bankDeg(t){return t.toFixed(t%1?1:0)}static zoneTag(t,e){return`<span>T${t} → T${e}</span>`}}class Gv{constructor(t){L(this,"ctx");L(this,"base");L(this,"scale",1);L(this,"ox",0);L(this,"oy",0);this.canvas=t;const e=t.getContext("2d");if(!e)throw new Error("minimap 2d context unavailable");this.ctx=e,this.base=document.createElement("canvas"),this.base.width=t.width,this.base.height=t.height}setPath(t){const e=this.canvas.width,n=this.canvas.height,i=t.bounds(),a=14,r=Math.max(1,i.maxX-i.minX),o=Math.max(1,i.maxZ-i.minZ);this.scale=Math.min((e-a*2)/r,(n-a*2)/o),this.ox=e/2-(i.minX+i.maxX)/2*this.scale,this.oy=n/2-(i.minZ+i.maxZ)/2*this.scale,this.base.width=e,this.base.height=n;const l=this.base.getContext("2d");l.clearRect(0,0,e,n),l.lineJoin="round",l.lineCap="round";const c=(g,p)=>{l.beginPath();for(let v=0;v<=t.count;v+=2){const f=t.sample(v),m=f.pos.x*this.scale+this.ox,y=f.pos.z*this.scale+this.oy;v===0?l.moveTo(m,y):l.lineTo(m,y)}l.closePath(),l.strokeStyle=p,l.lineWidth=g,l.stroke()};c(8,"rgba(0,0,0,0.55)"),c(5.5,"#33415a"),c(2.4,"#88a2c2");const h=t.sample(0),d=h.pos.x*this.scale+this.ox,u=h.pos.z*this.scale+this.oy;l.strokeStyle="#ffffff",l.lineWidth=2.5,l.beginPath(),l.moveTo(d-h.right.x*7,u-h.right.z*7),l.lineTo(d+h.right.x*7,u+h.right.z*7),l.stroke(),l.fillStyle="rgba(255,255,255,0.5)",l.fillRect(d-2,u-2,4,4)}draw(t){const e=this.canvas.width,n=this.canvas.height;this.ctx.clearRect(0,0,e,n),this.ctx.drawImage(this.base,0,0);for(const i of t){const a=i.x*this.scale+this.ox,r=i.z*this.scale+this.oy;i.isPlayer?(this.ctx.save(),this.ctx.translate(a,r),this.ctx.rotate(Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))),this.ctx.fillStyle="#ffffff",this.ctx.beginPath(),this.ctx.moveTo(0,-6),this.ctx.lineTo(4.5,5),this.ctx.lineTo(-4.5,5),this.ctx.closePath(),this.ctx.fill(),this.ctx.fillStyle="#ff3d81",this.ctx.beginPath(),this.ctx.moveTo(0,-3.5),this.ctx.lineTo(2.8,3),this.ctx.lineTo(-2.8,3),this.ctx.closePath(),this.ctx.fill(),this.ctx.restore()):(this.ctx.fillStyle=i.color,this.ctx.beginPath(),this.ctx.arc(a,r,2.6,0,Math.PI*2),this.ctx.fill(),this.ctx.strokeStyle="rgba(0,0,0,0.6)",this.ctx.lineWidth=1,this.ctx.stroke())}}}function Hv(s){return s.replace(/[&<>"']/g,t=>t==="&"?"&amp;":t==="<"?"&lt;":t===">"?"&gt;":t==='"'?"&quot;":"&#39;")}const Vv=5;function Wv(s){if(s<60)return s.toFixed(1);const t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(1).padStart(4,"0")}`}class qv{constructor(t){L(this,"root");L(this,"els",{});L(this,"minimap");L(this,"lights",[]);L(this,"lightsHost",null);L(this,"tyreChips",new Map);L(this,"lastTiming",null);L(this,"lastCount","");L(this,"toastTimer",0);L(this,"extraBase","");this.root=t,this.root.classList.add("hud-root"),this.root.innerHTML=`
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
        <div class="race-msg hidden" id="h-race-msg"></div>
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
    `;const e=["h-pos","h-total","h-lap","h-time","h-best","h-sectors","h-mode","h-track","h-extra","h-warning","h-limits","h-flag","h-race-msg","h-countdown","h-gear","h-speed","h-ers","h-boost","h-tyre","h-tyrewear","h-tyrenext","h-pit","h-toast","h-help","h-pitbox","h-pit-box","h-pit-dist","h-pit-tyres","h-pit-hint","h-tower","h-tower-rows","h-air","h-air-label","h-air-tow","h-air-dirty"];for(const r of e){const o=this.root.querySelector(`#${r}`);o&&(this.els[r]=o)}const n=this.root.querySelector("#h-minimap");if(!n)throw new Error("minimap canvas missing");this.minimap=new Gv(n);const i=this.root.querySelector("#h-pit-tyres");i&&Na.forEach((r,o)=>{const l=document.createElement("div");l.className="pchip",l.style.setProperty("--tyre",Ae[r].color),l.innerHTML=`<b>${o+1}</b><span>${Ae[r].short}</span><em>${Ae[r].label}</em>`,i.appendChild(l),this.tyreChips.set(r,l)});const a=this.root.querySelector("#h-lights");if(this.lightsHost=a,a)for(let r=0;r<Vv;r++){const o=document.createElement("span");o.className="startlight",a.appendChild(o),this.lights.push(o)}this.root.classList.add("hidden")}setControls(t){const e=this.els["h-help"];e&&(e.textContent=`${Rn(t.throttle)} / ${Rn(t.brake)} DRIVE · ${Rn(t.left)} / ${Rn(t.right)} STEER · ${Rn(t.handbrake)} HANDBRAKE · ${Rn(t.ers)} ERS · 1-5 PIT TYRES · T TIMING · C CAMERA · M SOUND · R RESET · ESC PAUSE`)}setTrack(t,e,n,i){this.minimap.setPath(t),this.els["h-track"]&&(this.els["h-track"].textContent=e.toUpperCase()),this.els["h-mode"]&&(this.els["h-mode"].textContent=n),this.extraBase=i,this.els["h-extra"]&&(this.els["h-extra"].textContent=i)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}toast(t){const e=this.els["h-toast"];e&&(e.textContent=t,e.classList.remove("hidden"),this.toastTimer=2)}tickToast(t){var e;this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&((e=this.els["h-toast"])==null||e.classList.add("hidden")))}update(t){var m,y,_,b;const e=(R,A)=>{const T=this.els[R];T&&T.textContent!==A&&(T.textContent=A)};e("h-pos",`P${t.position}`),e("h-total",`/ ${t.total}`),e("h-lap",`${Math.min(t.totalLaps,Math.max(1,t.lap))}/${t.totalLaps}`),e("h-time",hn(t.lapTime)),e("h-best",hn(t.bestLap)),e("h-speed",String(Math.round(t.speed))),e("h-gear",t.speed<1?"N":String(t.gear));const n=this.els["h-ers"];n&&(n.style.width=`${Math.round(t.ers*100)}%`,n.classList.toggle("active",t.boostActive),n.classList.toggle("low",t.ers<.2));const i=this.els["h-tyre"];i&&(i.textContent!==t.tyre.short&&(i.textContent=t.tyre.short),i.style.color=t.tyre.color);const a=this.els["h-tyrewear"];a&&(a.style.width=`${Math.round((1-t.tyreWear)*100)}%`,a.style.background=t.tyre.color,a.classList.toggle("worn",t.tyreWear>.72)),e("h-tyrenext",`NEXT ${t.nextTyre.short} · ${Math.round((1-t.tyreWear)*100)}% LIFE${t.stops?` · ${t.stops} STOP${t.stops>1?"S":""}`:""}`);const r=this.els["h-pit"];r&&(r.classList.toggle("hidden",!t.pitMessage),r.textContent!==t.pitMessage&&(r.textContent=t.pitMessage));const o=this.els["h-pitbox"];if(o&&(o.classList.toggle("hidden",!t.pit.inLane),t.pit.inLane)){e("h-pit-box",`BOX ${t.pit.box}`),e("h-pit-dist",t.pit.serving?"CREW":t.pit.atBox?"STOP":`${Math.round(t.pit.toBox)} M`);for(const[R,A]of this.tyreChips)A.classList.toggle("sel",R===t.nextTyre.id);e("h-pit-hint",t.pit.serving?"1-5 CHANGES TYRES":"AUTO STOP · 1-5 TYRES")}const l=this.els["h-sectors"];if(l){const R=l.querySelectorAll("span"),A=t.sectorSplits??t.sectors;for(let T=0;T<3;T++){const P=A[T],z=R[T];if(!z)continue;const x=`S${T+1} ${P==null?"--":P.toFixed(2)}`;z.textContent!==x&&(z.textContent=x);const S=((m=t.sectorSplits)==null?void 0:m[T])??null,U=((y=t.sectorBest)==null?void 0:y[T])??null,I=((_=t.sessionSectorBest)==null?void 0:_[T])??null,H=S!=null&&I!=null&&Math.abs(S-I)<5e-4,X=S!=null&&U!=null&&Math.abs(S-U)<5e-4;z.classList.toggle("sb",H),z.classList.toggle("pb",X&&!H),z.title=H?"SESSION BEST SECTOR":X?"PERSONAL BEST SECTOR":U!=null?`PERSONAL BEST ${U.toFixed(2)}`:""}}const c=this.els["h-tower"];if(c&&(c.classList.toggle("hidden",!t.showTiming),t.timing!==this.lastTiming)){this.lastTiming=t.timing;const R=this.els["h-tower-rows"];R&&(R.innerHTML=t.timing.map(A=>{const T=Ae[A.tyre],P=A.finishTime!=null?hn(A.finishTime):A.position===1?"LEADER":A.lapped?`+${A.lapped}L`:A.gap!=null?`+${Wv(A.gap)}`:"—",z=A.penalty>0?`<em class="tower-pen">+${A.penalty}</em>`:"";return`<div class="tower-row${A.isPlayer?" me":""}"><span class="tower-pos">P${A.position}</span><span class="tower-name">${Hv(A.name)}${z}</span><span class="tower-gap">${P}</span><span class="tower-tyre" style="color:${T.color}">${T.short}</span></div>`}).join(""))}const h=this.els["h-warning"];h&&h.classList.toggle("hidden",!t.wrongWay);const d=this.els["h-limits"];d&&d.classList.toggle("hidden",!t.limitsWarning);const u=this.els["h-race-msg"];if(u){const R=t.raceMessage||"";u.classList.toggle("hidden",!R),u.textContent!==R&&(u.textContent=R)}const g=this.els["h-flag"];if(g){const R=t.flag==="red",A=t.flag==="yellow"||t.flag==="double-yellow",T=t.flag==="vsc",P=t.scPhase==="ending",z=R||A||T||P||t.blueFlag;g.classList.toggle("hidden",!z),g.classList.toggle("yellow",!R&&A),g.classList.toggle("red",R),g.classList.toggle("blue",!R&&!A&&t.blueFlag),g.classList.toggle("sc",!R&&(t.scActive||T||P)&&!t.blueFlag);const x=R?t.phase==="suspended"?"RED FLAG · RACE SUSPENDED":"RED FLAG":P?"SAFETY CAR IN · NO OVERTAKING UNTIL THE LINE":t.scActive?t.scPhase==="in-lap"?"SAFETY CAR · IN THIS LAP":"SAFETY CAR · NO OVERTAKING":T?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":t.blueFlag&&!A?"BLUE FLAG · LET LEADER THROUGH":t.flag==="double-yellow"?`DOUBLE YELLOW · SECTOR ${t.flagSector}`:t.flag==="yellow"?`YELLOW · SECTOR ${t.flagSector}`:"";g.textContent!==x&&(g.textContent=x)}const p=this.els["h-air"];if(p){const R=Math.max(0,Math.min(1,t.tow)),A=Math.max(0,Math.min(1,t.dirtyAir)),T=this.els["h-air-tow"],P=this.els["h-air-dirty"];T&&(T.style.width=`${Math.round(R*50)}%`),P&&(P.style.width=`${Math.round(A*50)}%`),p.classList.toggle("active",Math.max(R,A)>.06),p.classList.toggle("tow",R>A+.06),p.classList.toggle("dirty",A>R+.06);const z=this.els["h-air-label"];if(z){const x=A>R+.06?`DIRTY AIR ${Math.round(A*100)}%`:R>A+.06?`SLIPSTREAM ${Math.round(R*100)}%`:R>.06?"IN THE WAKE":"CLEAN AIR";z.textContent!==x&&(z.textContent=x)}}const v=this.els["h-countdown"];if(v){const R=t.phase==="countdown";if(v.classList.toggle("hidden",!R),R){const A=t.countdown>0?String(Math.ceil(t.countdown)):"GO";A!==this.lastCount&&(v.textContent=A,this.lastCount=A,v.classList.remove("pop"),v.offsetWidth,v.classList.add("pop"))}else this.lastCount=""}(b=this.lightsHost)==null||b.classList.toggle("hidden",t.phase!=="countdown"),this.lights.forEach((R,A)=>{R.classList.toggle("on",t.phase==="countdown"&&A<t.lightsOn)});const f=this.els["h-extra"];f&&(f.textContent=t.offTrack?"OFF TRACK":t.penalty>0?`PENALTY +${t.penalty}S`:t.message||this.extraBase),this.minimap.draw(t.cars)}}function $e(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Qe(s){const t=s.getContext("2d");if(!t)throw new Error("2D canvas unavailable");return t.imageSmoothingEnabled=!1,t}function us(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Xe(s,t=!0){const e=new cl(s);return e.magFilter=we,e.minFilter=we,e.generateMipmaps=!1,e.colorSpace=dn,t&&(e.wrapS=Os,e.wrapT=Os),e.needsUpdate=!0,e}function $v(s){const t=$e(64),e=Qe(t),n=us(s?991:17);e.fillStyle=s?"#23262f":"#3d3d47",e.fillRect(0,0,64,64);for(let i=0;i<2200;i++){const a=Math.floor(n()*64),r=Math.floor(n()*64);n()<.5?e.fillStyle=s?"rgba(10,12,18,0.55)":"rgba(20,20,26,0.5)":e.fillStyle=s?"rgba(90,110,140,0.22)":"rgba(150,150,164,0.28)",e.fillRect(a,r,1,1)}for(let i=0;i<14;i++){const a=Math.floor(n()*64),r=Math.floor(n()*64),o=2+Math.floor(n()*4),l=2+Math.floor(n()*4);e.fillStyle=s?"rgba(70,86,112,0.20)":"rgba(120,120,132,0.18)",e.fillRect(a,r,o,l)}if(s)for(let i=0;i<10;i++){const a=Math.floor(n()*64);e.fillStyle="rgba(140,180,220,0.18)",e.fillRect(0,a,64,1)}return e.fillStyle=s?"rgba(6,8,12,0.6)":"rgba(22,22,28,0.5)",e.fillRect(0,31,64,1),e.fillRect(31,0,1,64),Xe(t)}function Oc(s){const t=$e(32),e=Qe(t),n=us(s?733:29);e.fillStyle=s?"#b08a50":"#35682f",e.fillRect(0,0,32,32);for(let i=0;i<620;i++){const a=Math.floor(n()*32),r=Math.floor(n()*32);if(s){const o=n();e.fillStyle=o<.4?"#c09a5c":o<.75?"#9c7843":"#cba869"}else{const o=n();e.fillStyle=o<.35?"#3f7b37":o<.7?"#2b5727":"#4b8d40"}e.fillRect(a,r,1,1)}for(let i=0;i<6;i++)e.fillStyle=s?"rgba(215,190,140,0.35)":"rgba(120,170,90,0.25)",e.fillRect(Math.floor(n()*30),Math.floor(n()*30),2,1);return Xe(t)}const Xv={redwhite:["#e02020","#f4f4f4","#3c1010"],bluewhite:["#1b52e0","#f4f4f4","#101d3c"],yellowblack:["#e8c11a","#1a1a1a","#3c3210"]};function Yv(s){const t=$e(32,32),e=Qe(t),[n,i,a]=Xv[s];e.fillStyle=n,e.fillRect(0,0,32,16),e.fillStyle=i,e.fillRect(0,16,32,16),e.fillStyle=a,e.fillRect(0,15,32,1),e.fillRect(0,31,32,1);const r=us(51);for(let o=0;o<120;o++)e.fillStyle=r()<.5?"rgba(0,0,0,0.14)":"rgba(255,255,255,0.14)",e.fillRect(Math.floor(r()*32),Math.floor(r()*32),1,1);return Xe(t)}function Kv(){const s=$e(32,32),t=Qe(s);for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.fillStyle=(e+n)%2===0?"#f2f2f2":"#15151b",t.fillRect(e*4,n*4,4,4);return Xe(s)}function Zv(){const s=$e(64,24),t=Qe(s),e=us(404);t.fillStyle="#1a1f2a",t.fillRect(0,0,64,24),t.fillStyle="#2a3242";for(let i=0;i<64;i+=8)t.fillRect(i,0,1,24);const n=["#ff5f6d","#ffd166","#5ee0c0","#6ea8ff","#ffffff","#ff9f43","#c084fc"];for(let i=0;i<260;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.globalAlpha=.65+e()*.35,t.fillRect(Math.floor(e()*64),Math.floor(e()*22),1+Math.floor(e()*2),2);return t.globalAlpha=1,Xe(s)}const Fc=["PIXEL","TURBO","APEX","NITRO","OCTANE","GRID","VOLT","DRIFT"];function kc(s=1){const t=$e(64,32),e=Qe(t),n=us(s*977+13),i=["#ff3355","#1e6bff","#ffd23f","#22d3a5","#f97316","#f5f5fa"],a=i[Math.floor(n()*i.length)];e.fillStyle=a,e.fillRect(0,0,64,32),e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,28,64,4);const r=a==="#ffd23f"||a==="#f5f5fa"?"#101018":"#ffffff";return e.fillStyle=r,e.font="bold 14px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(Fc[Math.floor(n()*Fc.length)],32,15),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(3,3,6,2),Xe(t)}function jv(){const s=$e(64,28),t=Qe(s);return t.fillStyle="#0b1220",t.fillRect(0,0,64,28),t.fillStyle="#22d47a",t.fillRect(0,0,64,4),t.fillRect(0,24,64,4),t.font="bold 16px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("DRS",32,14),Xe(s)}function Jv(){const s=$e(32,32),t=Qe(s);t.fillStyle="#e6ecf5",t.fillRect(0,0,32,32),t.fillStyle="#2159c9";for(let e=-32;e<64;e+=16)t.beginPath(),t.moveTo(e,32),t.lineTo(e+8,32),t.lineTo(e+24,0),t.lineTo(e+16,0),t.closePath(),t.fill();return t.fillStyle="#c33",t.fillRect(0,0,32,3),t.fillRect(0,29,32,3),Xe(s)}function Bc(){const s=$e(32),t=Qe(s),e=us(88);t.fillStyle="#9a9aa6",t.fillRect(0,0,32,32);for(let n=0;n<500;n++)t.fillStyle=e()<.5?"rgba(70,70,80,0.25)":"rgba(210,210,220,0.25)",t.fillRect(Math.floor(e()*32),Math.floor(e()*32),1,1);return t.fillStyle="rgba(60,60,70,0.5)",t.fillRect(0,15,32,1),t.fillRect(15,0,1,32),Xe(s)}function Qv(){const s=$e(64,64),t=Qe(s);t.clearRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(0,0,64,64),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=4,t.strokeRect(5,5,54,54),t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(28,8,8,8);const e=Xe(s,!1);return e.wrapS=e.wrapT=Cn,e}function zc(s){const t=$e(64),e=Qe(t);e.fillStyle=s.primary,e.fillRect(0,0,64,64);const n=s.secondary,i=s.accent;if(s.pattern==="stripes")e.fillStyle=n,e.fillRect(0,0,14,64),e.fillRect(50,0,14,64),e.fillStyle=i,e.fillRect(16,0,4,64),e.fillRect(44,0,4,64),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(30,0,2,64);else if(s.pattern==="swoop")e.fillStyle=n,e.beginPath(),e.moveTo(0,36),e.quadraticCurveTo(26,6,64,22),e.lineTo(64,64),e.lineTo(0,64),e.closePath(),e.fill(),e.strokeStyle=i,e.lineWidth=3,e.beginPath(),e.moveTo(0,32),e.quadraticCurveTo(26,3,64,18),e.stroke(),e.fillStyle=i,e.fillRect(0,46,64,3);else if(s.pattern==="twotone")e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.lineTo(64,0),e.lineTo(64,30),e.lineTo(0,52),e.closePath(),e.fill(),e.fillStyle=i,e.beginPath(),e.moveTo(0,52),e.lineTo(64,30),e.lineTo(64,36),e.lineTo(0,58),e.closePath(),e.fill();else{e.fillStyle=n;for(let r=8;r<64;r+=16)for(let o=4;o<64;o+=16)e.fillRect(o,r,10,8);e.fillStyle=i,e.fillRect(4,0,56,4),e.fillRect(30,4,4,58)}e.fillStyle="rgba(0,0,0,0.35)";for(let r=12;r<60;r+=10)e.fillRect(4,r,2,4);return e.fillStyle="rgba(255,255,255,0.18)",e.fillRect(0,3,64,1),e.fillRect(0,60,64,1),Xe(t)}function Gc(s,t="#ffffff"){const e=$e(32),n=Qe(e);return n.clearRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(2,6,28,20),n.fillStyle=t,n.font="bold 19px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(s.slice(0,2),16,17),Xe(e,!1)}function tx(s,t){const e=$e(32,64),n=Qe(e);n.clearRect(0,0,32,64),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,32,64),n.strokeStyle="rgba(245,245,250,0.95)",n.lineWidth=3,n.strokeRect(3,3,26,58),n.fillStyle=s,n.fillRect(6,6,20,12),n.fillStyle="#0a0d14",n.font="bold 11px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(t,16,12.5),n.fillStyle="rgba(10,12,18,0.22)",n.fillRect(9,40,4,18),n.fillRect(19,40,4,18);const i=Xe(e,!1);return i.wrapS=i.wrapT=Cn,i}function ex(){const s=$e(128,40),t=Qe(s);t.fillStyle="#0b1220",t.fillRect(0,0,128,40),t.fillStyle="#e63b2e",t.fillRect(0,0,128,4),t.fillRect(0,36,128,4),t.fillStyle="#ffd447",t.font="bold 15px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("YOUR BOX",64,15),t.beginPath(),t.moveTo(56,25),t.lineTo(72,25),t.lineTo(64,33),t.closePath(),t.fill();const e=Xe(s,!1);return e.wrapS=e.wrapT=Cn,e}function nx(){const s=$e(4,16),t=Qe(s);return t.clearRect(0,0,4,16),t.fillStyle="rgba(200,225,255,0.85)",t.fillRect(1,0,2,16),Xe(s,!1)}const Wr=.35,Hc=.41;function Ua(s){const t=new Se,e=new Se;t.add(e);let n=zc(s);const i=new Ft({map:n,flatShading:!0,shininess:60,specular:5592422}),a=new Ft({color:s.secondary,flatShading:!0}),r=new Ft({color:s.accent,flatShading:!0,emissive:new Yt(s.accent).multiplyScalar(.18)}),o=new Ft({color:1315866,flatShading:!0}),l=new Ft({color:2302764,flatShading:!0,shininess:40}),c=new Ft({color:1315864,flatShading:!0,shininess:8}),h=new Ft({color:s.accent,flatShading:!0,emissive:new Yt(s.accent).multiplyScalar(.25)}),d=new Ft({color:15790325,flatShading:!0}),u=new Ft({color:1778736,flatShading:!0,shininess:100}),g=[i,a,r,o,l,c,h,d,u],p=[],v=(I,H,X,G)=>{p.push(I);const Z=new dt(I,H);return Z.position.set(...X),G&&Z.rotation.set(...G),e.add(Z),Z};v(new Bt(1.55,.1,4.4),l,[0,.3,-.1]),v(new Bt(.95,.42,2.4),i,[0,.57,.2]),v(new Bt(.5,.28,1.55),i,[0,.55,1.85]),v(new Ti(.24,.62,4),a,[0,.52,2.72],[Math.PI/2,Math.PI/4,0]),v(new Bt(2,.06,.52),l,[0,.24,2.3]),v(new Bt(1.78,.05,.28),r,[0,.33,2.52]),v(new Bt(.06,.32,.66),r,[.97,.28,2.4]),v(new Bt(.06,.32,.66),r,[-.97,.28,2.4]),v(new Bt(.46,.4,1.6),i,[.63,.55,-.1]),v(new Bt(.46,.4,1.6),i,[-.63,.55,-.1]),v(new Bt(.4,.28,.16),o,[.63,.6,.72]),v(new Bt(.4,.28,.16),o,[-.63,.6,.72]),v(new Bt(.56,.5,1.6),i,[0,.74,-.95]),v(new Bt(.4,.3,.44),o,[0,1.02,-.36]),v(new Bt(.06,.34,1.05),r,[0,1.06,-1.35]);const f=new Za(.38,.05,4,10,Math.PI*1.4);v(f,l,[0,1.02,.12],[-Math.PI/2,0,.5]),v(new Bt(.07,.34,.07),l,[0,.86,.58]),v(new Bt(.6,.18,.55),o,[0,.82,.28]),v(new wi(.235,8,5),d,[0,.94,.3]),v(new Bt(.28,.08,.14),u,[0,.96,.49]),v(new Bt(1.42,.06,.44),a,[0,1.18,-2]),v(new Bt(1.3,.05,.26),r,[0,1.3,-1.98]),v(new Bt(.05,.52,.56),i,[.72,1.05,-2]),v(new Bt(.05,.52,.56),i,[-.72,1.05,-2]),v(new Bt(1.05,.05,.24),l,[0,.66,-2.06]),v(new Bt(1.15,.18,.4),o,[0,.32,-2.24]),v(new Bt(.12,.06,.06),r,[.34,.94,.62]),v(new Bt(.12,.06,.06),r,[-.34,.94,.62]);let m=Gc(s.number);const y=new Fe({map:m,transparent:!0,depthWrite:!1});g.push(y);const _=new De(.34,.34);p.push(_);for(const I of[1,-1]){const H=new dt(_,y);H.position.set(I*.285,.82,-.9),H.rotation.y=I*Math.PI*.5,e.add(H)}const b=[],R=[],A=(I,H,X,G,Z)=>{const $=new Se;$.position.set(I,X,H),t.add($);const mt=new Se;$.add(mt);const ut=new Pn(X,X,G,10);p.push(ut);const St=new dt(ut,c);St.rotation.z=Math.PI/2,mt.add(St);const gt=new Pn(X*.56,X*.56,G+.02,8);p.push(gt);const Kt=new dt(gt,h);Kt.rotation.z=Math.PI/2,mt.add(Kt),Z&&b.push($),R.push(mt)};A(.88,1.55,Wr,.32,!0),A(-.88,1.55,Wr,.32,!0),A(.9,-1.6,Hc,.44,!1),A(-.9,-1.6,Hc,.44,!1);for(const I of[1,-1])v(new Bt(.4,.04,.04),l,[I*.66,.42,1.55],[0,0,I*.2]),v(new Bt(.4,.04,.04),l,[I*.66,.42,-1.6],[0,0,I*.2]);const T=(()=>{const I=document.createElement("canvas");I.width=I.height=32;const H=I.getContext("2d"),X=H.createRadialGradient(16,16,2,16,16,16);X.addColorStop(0,"rgba(0,0,0,0.55)"),X.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=X,H.fillRect(0,0,32,32);const G=new cl(I);return G.magFilter=we,G.minFilter=we,G.generateMipmaps=!1,G})(),P=new Fe({map:T,transparent:!0,depthWrite:!1}),z=new De(3.2,6.2);p.push(z);const x=new dt(z,P);return x.rotation.x=-Math.PI/2,x.position.y=.03,t.add(x),{group:t,frontSteer:b,wheelSpins:R,setLivery:I=>{n.dispose(),n=zc(I),i.map=n,i.needsUpdate=!0,a.color.set(I.secondary),r.color.set(I.accent),r.emissive.set(I.accent).multiplyScalar(.18),h.color.set(I.accent),h.emissive.set(I.accent).multiplyScalar(.25),m.dispose(),m=Gc(I.number),y.map=m,y.needsUpdate=!0},setGhost:I=>{for(const H of g)H.transparent=I,H.opacity=I?.35:1,H.depthWrite=!I,H.needsUpdate=!0;x.visible=!I},wheelRadius:Wr,dispose(){var I,H;for(const X of p)X.dispose();for(const X of g)X.dispose();(I=i.map)==null||I.dispose(),(H=y.map)==null||H.dispose(),y.dispose(),P.dispose(),T.dispose()}}}class ix{constructor(t){L(this,"scene",new ll);L(this,"camera");L(this,"car");L(this,"turntable",new Se);L(this,"time",0);L(this,"autoRotate",!0);L(this,"zoom",1);L(this,"dragging",!1);L(this,"lastPointerX",0);L(this,"basePos",new D(4.6,2.9,7.6));L(this,"lookTarget",new D(0,.85,0));this.scene.background=new Yt(461588),this.camera=new en(48,16/9,.1,120),this.camera.position.copy(this.basePos),this.camera.lookAt(this.lookTarget);const e=new kh(8300799,658968,1.1);this.scene.add(e),this.scene.add(new zh(3359846,.9));const n=new Ia(16770760,2.2);n.position.set(6,9,5),this.scene.add(n);const i=new Ia(3532799,1.6);i.position.set(-7,4,-6),this.scene.add(i);const a=new Ia(16727425,1.2);a.position.set(3,2,-8),this.scene.add(a);const r=$e(64),o=r.getContext("2d");o.fillStyle="#0b1220",o.fillRect(0,0,64,64),o.strokeStyle="rgba(53,231,255,0.35)",o.lineWidth=1,o.strokeRect(.5,.5,63,63),o.strokeStyle="rgba(53,231,255,0.1)";for(let m=16;m<64;m+=16)o.beginPath(),o.moveTo(m,0),o.lineTo(m,64),o.stroke(),o.beginPath(),o.moveTo(0,m),o.lineTo(64,m),o.stroke();const l=Xe(r);l.repeat.set(24,24);const c=new dt(new De(60,60),new Ft({map:l,color:8366280}));c.rotation.x=-Math.PI/2,c.position.y=-.02,this.scene.add(c);const h=new dt(new Pn(4.6,5,.36,24),new Ft({color:1252396,flatShading:!0,shininess:60}));h.position.y=.05,this.scene.add(h);const d=new dt(new Za(4.7,.07,4,28),new Fe({color:3532799}));d.rotation.x=-Math.PI/2,d.position.y=.25,this.scene.add(d),[3532799,16727425,10354524].forEach((m,y)=>{const _=new dt(new Bt(.16,9,.16),new Fe({color:m}));_.position.set(-9+y*9,4.2,-10),this.scene.add(_)}),this.car=Ua(t),this.car.group.scale.setScalar(1.75),this.car.group.position.y=.15,this.turntable.add(this.car.group),this.scene.add(this.turntable),this.turntable.rotation.y=-.6;const g=document.createElement("canvas");g.width=256,g.height=64;const p=g.getContext("2d");p.fillStyle="#070b14",p.fillRect(0,0,256,64),p.fillStyle="#35e7ff",p.font="bold 30px monospace",p.textAlign="center",p.textBaseline="middle",p.fillText("APEX PIXELS F1",128,34);const v=new cl(g);v.magFilter=we,v.minFilter=we,v.generateMipmaps=!1;const f=new dt(new De(11,2.75),new Fe({map:v}));f.position.set(0,3.3,-11),this.scene.add(f)}setLivery(t){this.car.setLivery(t)}setAutoRotate(t){this.autoRotate=t}get isAutoRotating(){return this.autoRotate}setZoom(t){this.zoom=Math.max(.55,Math.min(1.8,t));const e=this.basePos.clone().sub(this.lookTarget).multiplyScalar(this.zoom);this.camera.position.copy(this.lookTarget).add(e),this.camera.lookAt(this.lookTarget)}zoomBy(t){this.setZoom(this.zoom+t)}rotateBy(t){this.turntable.rotation.y+=t}attachControls(t,e){t.addEventListener("pointerdown",i=>{if(!(!e()||i.button>0)){this.dragging=!0,this.lastPointerX=i.clientX;try{t.setPointerCapture(i.pointerId)}catch{}}}),t.addEventListener("pointermove",i=>{if(!this.dragging||!e())return;const a=i.clientX-this.lastPointerX;this.lastPointerX=i.clientX,this.rotateBy(a*.012)});const n=()=>{this.dragging=!1};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{e()&&(i.preventDefault(),this.zoomBy(i.deltaY>0?.12:-.12))},{passive:!1})}update(t){this.time+=t,this.autoRotate&&!this.dragging&&(this.turntable.rotation.y+=t*.4),this.turntable.position.y=Math.sin(this.time*.8)*.015}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const sx={daylight:{id:"daylight",name:"Daylight GP",sky:7976680,fog:10472426,fogDensity:.0016,hemiSky:12575999,hemiGround:4872762,hemiIntensity:1.05,sunColor:16774102,sunIntensity:2.1,sunPos:[180,260,120],ambient:8425640,ambientIntensity:.5,ground:"grass",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:0,sunDisc:16774084},sunset:{id:"sunset",name:"Sunset Desert",sky:15764043,fog:14252626,fogDensity:.0021,hemiSky:16757370,hemiGround:6964006,hemiIntensity:.9,sunColor:16761466,sunIntensity:2.3,sunPos:[-260,110,-160],ambient:11037258,ambientIntensity:.55,ground:"sand",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:.05,sunDisc:16767392},night:{id:"night",name:"Night Street",sky:593182,fog:857128,fogDensity:.0032,hemiSky:3361402,hemiGround:658968,hemiIntensity:.7,sunColor:10467583,sunIntensity:.7,sunPos:[-120,220,90],ambient:2767462,ambientIntensity:.6,ground:"grass",wet:!1,grip:1,lights:!0,rain:!1,kerbGlow:.55,sunDisc:14674175},wet:{id:"wet",name:"Wet Rain",sky:5925500,fog:6583434,fogDensity:.0042,hemiSky:11058383,hemiGround:3358794,hemiIntensity:1,sunColor:14082798,sunIntensity:.85,sunPos:[60,180,40],ambient:8031908,ambientIntensity:.7,ground:"grass",wet:!0,grip:.78,lights:!1,rain:!0,kerbGlow:.08,sunDisc:13622246}};function ax(){const t=new Float32Array(4200),e=new Float32Array(1400);for(let o=0;o<1400;o++)t[o*3]=(Math.random()-.5)*90,t[o*3+1]=Math.random()*45,t[o*3+2]=(Math.random()-.5)*90,e[o]=26+Math.random()*22;const n=new nn;n.setAttribute("position",new fn(t,3));const i=new Fh({map:nx(),color:13624575,size:.55,sizeAttenuation:!0,transparent:!0,opacity:.6,depthWrite:!1,alphaTest:.02}),a=new T0(n,i);a.frustumCulled=!1;const r=new D;return{object:a,update(o,l){r.copy(l.position);for(let c=0;c<1400;c++)t[c*3+1]-=e[c]*o,t[c*3]+=o*5,t[c*3+1]<-2&&(t[c*3+1]=42+Math.random()*12,t[c*3]=(Math.random()-.5)*90,t[c*3+2]=(Math.random()-.5)*90);n.attributes.position.needsUpdate=!0,a.position.set(r.x,r.y-12,r.z)},dispose(){var o;n.dispose(),(o=i.map)==null||o.dispose(),i.dispose()}}}function rx(s){const t=new wi(1200,16,10),e=[],n=new Yt(s.sky),i=new Yt(s.fog),a=t.attributes.position,r=new Yt;for(let c=0;c<a.count;c++){const h=a.getY(c)/1200,d=Ee.clamp(h*.5+.55,0,1);r.copy(i).lerp(n,d),e.push(r.r,r.g,r.b)}t.setAttribute("color",new Ce(e,3));const o=new Fe({vertexColors:!0,side:Je,fog:!1,depthWrite:!1}),l=new dt(t,o);return l.frustumCulled=!1,l.renderOrder=-10,l}function Wo(s,t=10){const e=[];for(let n=0;n<t;n++){const i=Math.floor(n/2),a=n%2,r=11+i*11+a*3,o=a===0?-3.2:3.2,l=((s.length-r)%s.length+s.length)%s.length,c=s.wrap(Math.round(l/s.spacing)),h=s.sample(c);e.push({pos:new D(h.pos.x+h.right.x*o,h.pos.y,h.pos.z+h.right.z*o),yaw:Math.atan2(h.tangent.x,h.tangent.z),index:c})}return e}const oi=80/3.6,Vc=2.1,Wa=34,qa=14,ox=Wa+4,qr=1.15,Wc=.55,lx=5,qc=10,$c=4;function An(s,t,e){return(t-s.entry+e)%e<s.span}function Zh(s,t,e){const n=(t-s.entry+e)%e;return n>=Wa&&n<=s.span-qa}function qo(s,t,e){return(s.boxIndex+lx*t)%e}function Oa(s,t,e){const n=(s-e+t)%t;return n>t/2?n-t:n}const _e=-.9;function yn(s,t){const e=[],n=[],i=[];let a=0;for(let l=0;l<s.length;l++){const c=s[l];l>0&&(a+=c.pos.distanceTo(s[l-1].pos));const h=t.sampleIndexAt?t.sampleIndexAt(l):l,d=typeof t.aOff=="function"?t.aOff(h):t.aOff,u=typeof t.bOff=="function"?t.bOff(h):t.bOff,g=c.pos.x+c.right.x*d,p=c.pos.z+c.right.z*d,v=c.pos.x+c.right.x*u,f=c.pos.z+c.right.z*u,m=t.lift?t.lift(h,d):0,y=t.lift?t.lift(h,u):0;e.push(g,t.aY(c.pos,l)+m,p),e.push(v,t.bY(c.pos,l)+y,f),t.along==="v"?(n.push(t.acrossMin,a*t.alongScale),n.push(t.acrossMax,a*t.alongScale)):(n.push(a*t.alongScale,t.acrossMin),n.push(a*t.alongScale,t.acrossMax))}const r=t.closed?s.length:s.length-1;for(let l=0;l<r;l++){const c=(l+1)%s.length,h=l*2,d=l*2+1,u=c*2,g=c*2+1;i.push(h,d,u,d,g,u)}const o=new nn;return o.setAttribute("position",new Ce(e,3)),o.setAttribute("uv",new Ce(n,2)),o.setIndex(i),o.computeVertexNormals(),o}function Ea(s,t,e){const n=[];for(let i=t;i<e;i++)n.push(s.sample(i));return n}function Xc(s){const t=s.count,e=s.samples.map(a=>Math.abs(a.curvature)>.0072),n=[];let i=-1;for(let a=0;a<t;a++)e[a]&&i<0&&(i=a),!e[a]&&i>=0&&(n.push([i,a-1]),i=-1);if(i>=0&&n.push([i,t-1]),e[0]&&e[t-1]&&n.length>1){const a=n.shift(),r=n[n.length-1];r[1]=a[1]+t}return n.map(([a,r])=>[a-5,r+5]).filter(([a,r])=>r-a>6)}function cx(s,t,e){const n=new Se,i=e.step,a=e.roof,r=e.crowd;for(let h=0;h<t;h++){const d=new dt(new Bt(s,.95,1.7),i);d.position.set(0,.48+h*.95,-h*1.7),n.add(d);const u=new dt(new De(s*.96,.85),r);u.position.set(0,.5+h*.95,-h*1.7+.86),n.add(u)}const o=t*.95,l=new dt(new Bt(s+1,.18,t*1.7+1.5),a);l.position.set(0,o+2.4,-(t*1.7)/2+.4),n.add(l);const c=new Bt(.22,2.5,.22);for(const h of[-s/2+.6,s/2-.6]){const d=new dt(c,a);d.position.set(h,o+1.2,.4),n.add(d)}return n}function hx(s,t){const e=new Se,n=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316"],i=new Ft({color:14212582,flatShading:!0}),a=new Ft({color:2831170,flatShading:!0}),r=new Ft({color:1711914,flatShading:!0}),o=new dt(new Bt(s,4,t),i);o.position.y=2,e.add(o);const l=new dt(new De(s*.36,3.2),r);l.position.set(0,1.7,t/2+.02),e.add(l);const c=new dt(new Bt(s,.5,.2),new Ft({color:n[Math.floor(Math.random()*n.length)],flatShading:!0}));c.position.set(0,4.1,t/2),e.add(c);const h=new dt(new Bt(s+.8,.3,t+.8),a);return h.position.y=4.3,e.add(h),e}function Yi(s,t,e,n,i,a){const r=s.count,o=Math.max(1,Math.floor(r/180)),l=n*n;for(let c=0;c<r;c+=o){if(Math.min(Math.abs(c-i),r-Math.abs(c-i))<a)continue;const d=s.samples[c].pos,u=d.x-t,g=d.z-e;if(u*u+g*g<l)return!1}return!0}function ws(s,t,e){let n=1/0;for(let i=0;i<s.count;i+=4){const a=s.samples[i].pos,r=a.x-t,o=a.z-e,l=r*r+o*o;l<n&&(n=l)}return Math.sqrt(n)}function dx(s){const t=new Se,e=new dt(new Bt(2.4,2.1,2.4),new Ft({color:14278376,flatShading:!0}));e.position.y=1.05,t.add(e);const n=new dt(new Bt(3.1,.3,3.1),new Ft({color:2831170,flatShading:!0}));n.position.y=2.24,t.add(n);const i=new dt(new Pn(.07,.09,5.2,4),new Ft({color:12174032,flatShading:!0}));i.position.set(1.6,2.6,.5),t.add(i);const a=new dt(new De(2.1,1.1),new Fe({color:s,side:Ie}));return a.position.set(2.7,4.6,.5),a.rotation.y=Math.PI/2,t.add(a),t}function ux(s,t,e){const n=new Se,i=new Go(s.points,t.width/2,s.elevation,2,s.banking),a=i.halfWidth,r=i.count,o=Yh(i),l=(k,K,B=1)=>Math.max(a+2,Math.min(K,o[i.wrap(k)]-a-B)),c=i.bounds(),h=Math.max(300,Math.abs(c.minX),Math.abs(c.maxX),Math.abs(c.minZ),Math.abs(c.maxZ)),d=Math.max(1250,h*2.6),u=(k,K)=>i.bankHeight(k,K),g=[],p=k=>(g.push(k),k),v=p(Oc(e.ground==="sand"));v.repeat.set(180,180);const f=p(new Ft({map:v,color:e.id==="night"?5922928:16777215,flatShading:!1,shininess:e.wet?20:2})),m=new dt(new De(Math.max(2400,d*1.8),Math.max(2400,d*1.8)),f);m.rotation.x=-Math.PI/2,m.position.y=_e-.03,n.add(m);const y=p($v(e.wet)),_=p(new Ft({map:y,flatShading:!0,side:Ie,shininess:e.wet?110:14,specular:e.wet?10470632:2763312})),b=new dt(yn(i.samples,{aOff:-a,bOff:a,aY:k=>k.y,bY:k=>k.y,along:"v",alongScale:1/6,acrossMin:0,acrossMax:t.width/6,closed:!0,lift:u}),_);n.add(b);const R=p(new Ft({color:15921906,flatShading:!0})),A=[];for(const k of[-1,1]){const K=yn(i.samples,{aOff:k*(a-.55),bOff:k*(a-.2),aY:B=>B.y+.02,bY:B=>B.y+.02,along:"v",alongScale:.25,acrossMin:0,acrossMax:1,closed:!0,lift:u});A.push(K),n.add(new dt(K,R))}g.push(...A);const T=p(Oc(e.ground==="sand")),P=p(new Ft({map:T,color:e.ground==="sand"?16777215:14279887,flatShading:!0,side:Ie}));for(const k of[-1,1]){const K=yn(i.samples,{aOff:k*a,bOff:k*(a+13),aY:B=>B.y-.02,bY:B=>B.y>_e+1.2?B.y-.45:_e,along:"v",alongScale:.125,acrossMin:0,acrossMax:2,closed:!0,lift:u});g.push(K),n.add(new dt(K,P))}const z=p(Yv(t.kerb)),x=p(new Ft({map:z,flatShading:!0,side:Ie,emissive:new Yt(0).setScalar(e.kerbGlow),shininess:e.wet?90:30})),S=p(Bc()),U=p(new Ft({map:S,color:13154197,flatShading:!0,side:Ie}));for(const[k,K]of Xc(i)){const B=[];for(let st=k;st<=K;st++)B.push(i.sample(st));if(!(B.length<3))for(const st of[-1,1]){const Tt=new dt(yn(B,{aOff:st*(a-.05),bOff:ht=>st*l(ht,a+1.65,.6),aY:ht=>ht.y+.05,bY:ht=>ht.y+.03,along:"v",alongScale:.5,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:ht=>i.wrap(k+ht),lift:u}),x);n.add(Tt);const Pt=new dt(yn(B,{aOff:st*(a+1.65),bOff:ht=>st*l(ht,a+8.5,.8),aY:ht=>ht.y+.01,bY:ht=>ht.y+.005,along:"v",alongScale:1/7,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:ht=>i.wrap(k+ht),lift:u}),U);n.add(Pt)}}const I=r-78,H=24,X=r-I+H;let G=1/0;for(let k=I;k<=I+X;k++)G=Math.min(G,o[i.wrap(k)]);const Z=Math.max(a+11,Math.min(a+22,G-3)),$=a+2.2,mt=Z-$,ut=$+Math.min(3.6,mt*.24),St=Math.max(ut+3.6,Z-3),gt={entry:I,span:X,boxIndex:(I+ox)%r,inner:$,outer:Z,fastLane:ut,serviceLane:St},Kt=Ea(i,I,I+gt.span+1),j=p(Jv()),at=p(new Ft({map:j,flatShading:!0,side:Ie})),nt=k=>l(k,An(gt,k,r)?gt.outer+2.4:a+9.2,.8),ot=(k,K)=>({aOff:B=>k*nt(B),bOff:B=>k*nt(B),aY:B=>Math.max(_e+.05,B.y-1.45),bY:B=>B.y+1.15,along:"u",alongScale:1/9,acrossMin:0,acrossMax:1,closed:!0,sampleIndexAt:K,lift:u});n.add(new dt(yn(i.samples,ot(-1)),at)),n.add(new dt(yn(Ea(i,H,I+1),ot(1,k=>i.wrap(H+k))),at));const et=new Bt(8,2.2,.25);for(let k=0;k<20;k++){const K=Math.floor(k/20*r)+20,B=i.sample(K),st=k%2===0?1:-1,Tt=p(new Ft({map:kc(k+3),flatShading:!0})),Pt=new dt(et,Tt);Pt.position.set(B.pos.x+B.right.x*st*(a+10.6),B.pos.y+1.6,B.pos.z+B.right.z*st*(a+10.6)),Pt.rotation.y=Math.atan2(-B.right.x*st,-B.right.z*st),n.add(Pt)}const ct=p(new Fe({color:2872442})),xt=p(new Ft({map:p(jv()),flatShading:!0}));for(const k of i.drsZones){const K=(k.end-k.start+r)%r;if(K<6)continue;const B=[];for(let ht=0;ht<=K;ht++)B.push(i.sample(k.start+ht));for(const ht of[-1,1])n.add(new dt(yn(B,{aOff:ht*(a-.72),bOff:ht*(a-.28),aY:It=>It.y+.035,bY:It=>It.y+.035,along:"u",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:It=>i.wrap(k.start+It),lift:u}),ct));const st=i.sample(k.start+Math.min(K,Math.round(8/i.spacing))),Tt=i.sample(k.start).curvature>0?-1:1,Pt=new dt(new Bt(4.2,1.5,.22),xt);Pt.position.set(st.pos.x+st.right.x*Tt*(a+11.5),st.pos.y+2.4,st.pos.z+st.right.z*Tt*(a+11.5)),Pt.rotation.y=Math.atan2(-st.right.x*Tt,-st.right.z*Tt),n.add(Pt)}const Lt=i.sample(0),Rt=new Se;Rt.position.set(Lt.pos.x,Lt.pos.y+.035,Lt.pos.z),Rt.rotation.y=Math.atan2(Lt.tangent.x,Lt.tangent.z);const C=p(Kv());C.repeat.set(t.width/4,1);const me=new dt(new De(t.width,3.2),p(new Ft({map:C,flatShading:!0})));me.rotation.x=-Math.PI/2,Rt.add(me),n.add(Rt);const Ht=p(Qv()),Vt=p(new Fe({map:Ht,transparent:!0,depthWrite:!1}));for(const k of Wo(i,10)){const K=new Se;K.position.set(k.pos.x,k.pos.y+.04,k.pos.z),K.rotation.y=k.yaw;const B=new dt(new De(3.2,6),Vt);B.rotation.x=-Math.PI/2,K.add(B),n.add(K)}const Nt=new Se;Nt.position.set(Lt.pos.x,Lt.pos.y,Lt.pos.z),Nt.rotation.y=Math.atan2(Lt.tangent.x,Lt.tangent.z);const oe=p(new Ft({color:2896964,flatShading:!0})),Gt=t.width+6;for(const k of[-Gt/2,Gt/2]){const K=new dt(new Bt(.55,7.6,.55),oe);K.position.set(k,3.8,0),Nt.add(K)}const w=new dt(new Bt(Gt+.6,.75,.75),oe);w.position.set(0,7.6,0),Nt.add(w);const M=new wi(.3,6,4),V=[];for(let k=0;k<5;k++){const K=p(new Fe({color:3804434})),B=new dt(M,K);B.position.set((k-2)*.95,6.95,.45),Nt.add(B),V.push({mat:K})}n.add(Nt);const J=p(Bc()),it=p(new Ft({map:J,flatShading:!0,side:Ie})),Q=new dt(yn(Kt,{aOff:gt.inner+.2,bOff:gt.outer+.4,aY:k=>k.y+.015,bY:k=>k.y+.015,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1.3,closed:!1}),it);J.repeat.set(2,1),n.add(Q);for(const[k,K]of[[I,I+Wa],[I+gt.span-qa,I+gt.span]])n.add(new dt(yn(Ea(i,k,K+1),{aOff:a-.4,bOff:gt.inner+.3,aY:B=>B.y+.012,bY:B=>B.y+.012,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:B=>i.wrap(k+B)}),it));const Dt=p(new Fe({color:16054010}));for(const k of[gt.inner+.55,gt.fastLane+(gt.serviceLane-gt.fastLane)*.5,gt.outer-1.15])n.add(new dt(yn(Kt,{aOff:k,bOff:k+.3,aY:K=>K.y+.03,bY:K=>K.y+.03,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1}),Dt));for(let k=4;k<Kt.length-4;k+=6){const K=Kt[k],B=new dt(new De(.28,3.2),Dt);B.position.set(K.pos.x+K.right.x*(gt.inner+gt.outer)*.5,K.pos.y+.03,K.pos.z+K.right.z*(gt.inner+gt.outer)*.5),B.rotation.x=-Math.PI/2,B.rotation.z=-Math.atan2(K.tangent.x,K.tangent.z),n.add(B)}const _t=p(new Ft({color:14169131,flatShading:!0})),wt=(k,K,B)=>{const st=new Se,Tt=Math.max(1,k.length-1),Pt=new Tn(p(new Bt(Wc,qr,1)),B,Tt),ht=new Tn(p(new Bt(Wc+.16,.14,1)),_t,Tt),It=new Re;for(let Zt=0;Zt<Tt;Zt++){const ee=k[Zt],ve=k[Zt+1],ce=ee.pos.x+ee.right.x*K,Be=ee.pos.z+ee.right.z*K,Nn=ve.pos.x+ve.right.x*K,on=ve.pos.z+ve.right.z*K,Jn=(ee.pos.y+ve.pos.y)*.5;It.position.set((ce+Nn)/2,Jn+qr/2,(Be+on)/2),It.rotation.set(0,Math.atan2(Nn-ce,on-Be),0),It.scale.set(1,1,Math.hypot(Nn-ce,on-Be)+.08),It.updateMatrix(),Pt.setMatrixAt(Zt,It.matrix),It.position.y=Jn+qr+.07,It.updateMatrix(),ht.setMatrixAt(Zt,It.matrix)}return st.add(Pt,ht),st},ie=p(new Ft({color:15002098,flatShading:!0}));n.add(wt(Ea(i,I+Wa,I+gt.span-qa+1),gt.inner,ie));const rt=gt.outer+8.5;for(let k=0;k<qc;k++){const K=qo(gt,k,r),B=i.sample(K),st=hx(11.5,8);st.position.set(B.pos.x+B.right.x*rt,_e,B.pos.z+B.right.z*rt),st.rotation.y=Math.atan2(-B.right.x,-B.right.z),n.add(st)}const Et=new Se;{const k=i.sample(gt.boxIndex),K=new dt(new De(9,2.8),p(new Fe({map:p(ex()),transparent:!0,side:Ie,depthWrite:!1})));K.position.y=7.6,Et.add(K);for(const B of[-4.2,4.2]){const st=new dt(new Bt(.18,3,.18),oe);st.position.set(B,6,0),Et.add(st)}Et.position.set(k.pos.x+k.right.x*rt,_e,k.pos.z+k.right.z*rt),Et.rotation.y=Math.atan2(-k.right.x,-k.right.z),Et.visible=!1,n.add(Et)}const Wt={step:p(new Ft({color:10134450,flatShading:!0})),roof:p(new Ft({color:3818324,flatShading:!0})),crowd:p(new Ft({map:p(Zv()),flatShading:!0,side:Ie}))};[.02,.07,.12,.17,.225,.28,.335,.39,.445,.5,.555,.61,.665,.72,.775,.83,.885,.94,.975].forEach((k,K)=>{const B=Math.floor(k*r),st=i.sample(B),Tt=K===0,Pt=Tt?76:40+K%3*7,ht=Tt?6:4,It=a+(Tt?23:27),Zt=K%2===0?[-1,1]:[1,-1];for(const ee of Zt){const ve=st.pos.x+st.right.x*ee*It,ce=st.pos.z+st.right.z*ee*It;let Be=!0;const Nn=Math.max(7,Math.ceil(Pt/5)),on=ht*1.7+1.5,Jn=Math.max(3,Math.ceil(on/3));for(let Qa=0;Qa<=Nn&&Be;Qa++){const xl=(Qa/Nn-.5)*Pt;for(let tr=0;tr<=Jn;tr++){const _l=-1.2+tr/Jn*(on+1.2),td=ve+st.tangent.x*xl-st.right.x*ee*_l,ed=ce+st.tangent.z*xl-st.right.z*ee*_l;if(ws(i,td,ed)<a+9){Be=!1;break}}}if(!Be||!Yi(i,ve,ce,21,B,30))continue;const Ja=cx(Pt,ht,Wt);Ja.position.set(ve,_e,ce),Ja.rotation.y=Math.atan2(-st.right.x*ee,-st.right.z*ee),n.add(Ja);break}});const ft=p(new Bt(1,1,1)),te=p(new Ft({color:11055293,flatShading:!0})),$t=p(new Ft({color:9081503,flatShading:!0}));for(const k of i.bridges){const K=Math.max(5,Math.round(17/i.spacing)),B=Math.round(k.ramp*.62);for(let st=-B;st<=B;st+=K){const Tt=i.wrap(k.index+st),Pt=i.sample(Tt),ht=Pt.pos,It=ht.y-_e;if(It<2.6||o[Tt]-a<5)continue;const Zt=l(Tt,a+9.5,1.4);for(const ve of[-1,1]){const ce=new dt(ft,te);ce.scale.set(1.6,It,1.6),ce.position.set(ht.x+Pt.right.x*ve*Zt,_e+It/2,ht.z+Pt.right.z*ve*Zt),ce.rotation.y=Math.atan2(Pt.tangent.x,Pt.tangent.z),n.add(ce)}const ee=new dt(ft,$t);ee.scale.set(a*2+21,.75,1.5),ee.position.set(ht.x,ht.y-.62,ht.z),ee.rotation.y=Math.atan2(Pt.tangent.x,Pt.tangent.z),n.add(ee)}}const de=[16766023,16727425,3532799,11992893];for(let k=0;k<12;k++){const K=Math.floor((k+.5)/12*r),B=i.sample(K),st=a+12.4;for(const Tt of k%2===0?[1,-1]:[-1,1]){const Pt=B.pos.x+B.right.x*Tt*st,ht=B.pos.z+B.right.z*Tt*st;if(!Yi(i,Pt,ht,12,K,16))continue;const It=dx(de[k%de.length]);It.position.set(Pt,_e,ht),It.rotation.y=Math.atan2(-B.right.x*Tt,-B.right.z*Tt),n.add(It);break}}const N=p(new Bt(.14,1.1,.14)),At=p(new Bt(.09,.13,1)),Y=p(new Ft({color:10003636,flatShading:!0})),tt=Math.max(3,Math.round(7/i.spacing)),yt=[],bt=[],Xt=new Re;for(let k=0;k<r;k+=tt){if(An(gt,k,r)||o[k]-a<22)continue;const K=i.sample(k),B=i.sample(k+tt);for(const st of[-1,1]){const Tt=l(k,a+13.5,2.2)*st,Pt=l(k+tt,a+13.5,2.2)*st,ht=K.pos.x+K.right.x*Tt,It=K.pos.z+K.right.z*Tt,Zt=B.pos.x+B.right.x*Pt,ee=B.pos.z+B.right.z*Pt,ve=Math.hypot(Zt-ht,ee-It);if(!(ve<2)){Xt.position.set(ht,_e+.55,It),Xt.rotation.set(0,Math.atan2(K.tangent.x,K.tangent.z),0),Xt.scale.setScalar(1),Xt.updateMatrix(),yt.push(Xt.matrix.clone());for(const ce of[.42,.84])Xt.position.set((ht+Zt)/2,_e+ce,(It+ee)/2),Xt.rotation.set(0,Math.atan2(Zt-ht,ee-It),0),Xt.scale.set(1,1,ve+.12),Xt.updateMatrix(),bt.push(Xt.matrix.clone())}}}if(yt.length){const k=new Tn(N,Y,yt.length);yt.forEach((B,st)=>k.setMatrixAt(st,B)),n.add(k);const K=new Tn(At,Y,bt.length);bt.forEach((B,st)=>K.setMatrixAt(st,B)),n.add(K)}const Te=p(new Pn(.62,.62,.42,8)),Ge=p(new Ft({color:1776418,flatShading:!0})),Qt=[],Me=new Re,gn=[...Xc(i)].sort((k,K)=>K[1]-K[0]-(k[1]-k[0])).slice(0,12);for(const[k,K]of gn){const B=Math.round((k+K)/2),st=i.sample(B).curvature>0?-1:1;for(let Tt=0;Tt<6;Tt++){const Pt=i.wrap(k+Math.round((Tt+.5)/5*(K-k))),ht=i.sample(Pt);if(o[Pt]-a<3)continue;const It=l(Pt,a+10.4,1.4);for(let Zt=0;Zt<3;Zt++)Me.position.set(ht.pos.x+ht.right.x*st*It,_e+.21+Zt*.42,ht.pos.z+ht.right.z*st*It),Me.rotation.set(0,0,0),Me.scale.setScalar(1),Me.updateMatrix(),Qt.push(Me.matrix.clone())}}const fs=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316","#35e7ff"],Gs=p(new De(4.6,7)),Dn=p(new Bt(.46,.95,.34)),ps=p(new wi(.22,6,4)),Hs=p(new Bt(.9,.55,.55)),Vs=p(new Ft({color:14262379,flatShading:!0}));for(let k=0;k<qc;k++){const K=qo(gt,k,r),B=i.sample(K),st=fs[k%fs.length],Tt=Math.atan2(B.tangent.x,B.tangent.z),Pt=p(tx(st,`P${k+1}`)),ht=new Se;ht.position.set(B.pos.x+B.right.x*gt.serviceLane,B.pos.y+.04,B.pos.z+B.right.z*gt.serviceLane),ht.rotation.y=Tt;const It=new dt(Gs,p(new Fe({map:Pt,transparent:!0,depthWrite:!1})));It.rotation.x=-Math.PI/2,ht.add(It),n.add(ht);const Zt=p(new Ft({color:st,flatShading:!0})),ee=p(new Ft({color:2765378,flatShading:!0}));for(let ce=0;ce<3;ce++){const Be=(ce-1)*1.9,Nn=gt.outer-2.6,on=new dt(Dn,Zt);on.position.set(B.pos.x+B.right.x*Nn+B.tangent.x*Be,B.pos.y+.48,B.pos.z+B.right.z*Nn+B.tangent.z*Be),on.rotation.y=Tt;const Jn=new dt(ps,Vs);Jn.position.set(on.position.x,B.pos.y+1.16,on.position.z),n.add(on,Jn)}const ve=new dt(Hs,ee);ve.position.set(B.pos.x+B.right.x*(gt.outer-3.2)-B.tangent.x*3.2,B.pos.y+.28,B.pos.z+B.right.z*(gt.outer-3.2)-B.tangent.z*3.2),ve.rotation.y=Tt,n.add(ve);for(let ce=0;ce<3;ce++)Me.position.set(B.pos.x+B.right.x*(gt.outer-3.2)+B.tangent.x*3.2,B.pos.y+.2+ce*.42,B.pos.z+B.right.z*(gt.outer-3.2)+B.tangent.z*3.2),Me.rotation.set(0,0,0),Me.updateMatrix(),Qt.push(Me.matrix.clone())}if(Qt.length){const k=new Tn(Te,Ge,Qt.length);Qt.forEach((K,B)=>k.setMatrixAt(B,K)),n.add(k)}const Yn=p(new Ft({color:5989751,flatShading:!0})),Kn=p(new Ft({color:2831170,flatShading:!0})),Ii=p(new Fe({color:1778736}));for(let k=0;k<7;k++){const K=Math.floor((k+.5)/7*r),B=i.sample(K),st=k%2===0?1:-1,Tt=a+15.5,Pt=B.pos.x+B.right.x*st*Tt,ht=B.pos.z+B.right.z*st*Tt;if(!Yi(i,Pt,ht,8,K,10))continue;const It=new Se;for(const ve of[-1,1])for(const ce of[-1,1]){const Be=new dt(ft,Yn);Be.scale.set(.34,9,.34),Be.position.set(ve*1.05,4.5,ce*1.05),It.add(Be)}const Zt=new dt(ft,Kn);Zt.scale.set(3.4,2.1,3.4),Zt.position.y=10,It.add(Zt);const ee=new dt(ft,Ii);ee.scale.set(.8,.8,.8),ee.position.set(0,10,2.05),It.add(ee),It.position.set(Pt,_e,ht),It.rotation.y=Math.atan2(-B.right.x*st,-B.right.z*st),n.add(It)}for(let k=0;k<5;k++){const K=Math.floor((.18+k*.15)*r),B=i.sample(K),st=new Se;st.position.set(B.pos.x,B.pos.y,B.pos.z),st.rotation.y=Math.atan2(B.tangent.x,B.tangent.z);for(const It of[-(a+1.4),a+1.4]){const Zt=new dt(ft,Kn);Zt.scale.set(.5,7.2,.5),Zt.position.set(It,3.6,0),st.add(Zt)}const Tt=new dt(ft,Kn);Tt.scale.set(a*2+3.2,.62,.62),Tt.position.y=7.2,st.add(Tt);const Pt=p(new Ft({map:kc(k+1),flatShading:!0})),ht=new dt(new De(a*2+1.6,1.9),Pt);ht.position.set(0,6.15,.42),st.add(ht),n.add(st)}const ms=p(new Ft({color:15001839,flatShading:!0})),gs=p(new Ft({color:4882344,flatShading:!0,shininess:80}));for(let k=0;k<4;k++){const K=I+8+k*10,B=i.sample(K),st=B.pos.x+B.right.x*(gt.outer+22),Tt=B.pos.z+B.right.z*(gt.outer+22);if(!Yi(i,st,Tt,13,K,30))continue;const Pt=new Se,ht=new dt(ft,ms);ht.scale.set(16,4.6,7),ht.position.y=2.3;const It=new dt(ft,gs);It.scale.set(16.2,1.5,7.2),It.position.y=3.3;const Zt=new dt(ft,Kn);Zt.scale.set(17,.5,8),Zt.position.y=5.05;const ee=new dt(ft,Yn);ee.scale.set(17,.35,.3),ee.position.set(0,5.6,4),Pt.add(ht,It,Zt,ee),Pt.position.set(st,_e,Tt),Pt.rotation.y=Math.atan2(-B.right.x,-B.right.z),n.add(Pt)}for(let k=0;k<6;k++){const K=I+6+k*11,B=i.sample(K),st=B.pos.x+B.right.x*(gt.outer+16),Tt=B.pos.z+B.right.z*(gt.outer+16);if(!Yi(i,st,Tt,10,K,20))continue;const Pt=new Se,ht=new dt(ft,ms);ht.scale.set(7.5,2.6,2.6),ht.position.y=1.7;const It=new dt(ft,gs);It.scale.set(2.2,2.1,2.5),It.position.set(4.4,1.3,0),Pt.add(ht,It),Pt.position.set(st,_e,Tt),Pt.rotation.y=Math.atan2(-B.right.x,-B.right.z),n.add(Pt)}const Ws=[15088430,1993727,2282405,16765503].map(k=>p(new Ft({color:k,flatShading:!0,side:Ie})));let vs=0,qs=0;for(;vs<10&&qs<500;){qs++;const k=Math.floor(Math.random()*r),K=i.sample(k),B=Math.random()<.5?1:-1,st=a+24+Math.random()*24,Tt=K.pos.x+K.right.x*B*st,Pt=K.pos.z+K.right.z*B*st;if(!Yi(i,Tt,Pt,13,k,20)||ws(i,Tt,Pt)<a+15)continue;const ht=new Se,It=new dt(new Ti(4.4,2.6,4),Ws[vs%Ws.length]);It.position.y=2.9,It.rotation.y=Math.PI/4,ht.add(It);for(const ee of[-1,1])for(const ve of[-1,1]){const ce=new dt(ft,Yn);ce.scale.set(.16,2.4,.16),ce.position.set(ee*2.6,1.2,ve*2.6),ht.add(ce)}const Zt=new dt(ft,Kn);Zt.scale.set(3.4,.9,1.6),Zt.position.set(0,.45,0),ht.add(Zt),ht.position.set(Tt,_e,Pt),ht.rotation.y=Math.random()*Math.PI,n.add(ht),vs++}const E=p(new Pn(.34,.48,3,5)),O=p(new Ti(2.3,5.4,6)),W=p(new Ft({color:5256479,flatShading:!0})),q=p(new Ft({color:e.id==="night"?1849898:e.ground==="sand"?5077562:3107636,flatShading:!0})),F=Math.max(1,Math.min(2.4,(d/1250)**2)),lt=Math.round(340*F),Mt=new Tn(E,W,lt),Ct=new Tn(O,q,lt),pt=new Re;let kt=0,zt=0;for(;kt<lt&&zt<7e3;){zt++;const k=(Math.random()-.5)*d,K=(Math.random()-.5)*d;if(ws(i,k,K)<26)continue;const B=.7+Math.random()*1.3;pt.position.set(k,_e+1.5*B,K),pt.scale.setScalar(B),pt.rotation.y=Math.random()*Math.PI,pt.updateMatrix(),Mt.setMatrixAt(kt,pt.matrix),pt.position.y=_e+5.2*B,pt.updateMatrix(),Ct.setMatrixAt(kt,pt.matrix),kt++}Mt.count=kt,Ct.count=kt,n.add(Mt,Ct);const Ut=p(new Ha(2.6,0)),le=p(new Ft({color:e.id==="night"?2048048:e.ground==="sand"?6589502:3963452,flatShading:!0})),ue=Math.round(170*F),ge=new Tn(Ut,le,ue);let ke=0,re=0;for(;ke<ue&&re<8e3;){re++;const k=(Math.random()-.5)*d,K=(Math.random()-.5)*d;if(ws(i,k,K)<22)continue;const B=.7+Math.random()*1.2;pt.position.set(k,_e+3.1*B,K),pt.scale.set(B*1.12,B*.92,B*1.12),pt.rotation.y=Math.random()*Math.PI,pt.updateMatrix(),ge.setMatrixAt(ke++,pt.matrix)}ge.count=ke,n.add(ge);const Ot=p(new Ha(1,0)),Pe=p(new Ft({color:e.id==="night"?1585695:e.ground==="sand"?6060602:2908721,flatShading:!0})),se=Math.round(250*F),Ye=new Tn(Ot,Pe,se),Zn=p(new dl(1,0)),Ke=p(new Ft({color:e.id==="night"?2765378:e.ground==="sand"?10123861:7304056,flatShading:!0})),ui=Math.round(110*F),xe=new Tn(Zn,Ke,ui);let sn=0,jn=0;for(zt=0;(sn<se||jn<ui)&&zt<16e3;){zt++;const k=(Math.random()-.5)*d*.75,K=(Math.random()-.5)*d*.75;if(ws(i,k,K)<20)continue;const B=.6+Math.random()*1.5,st=jn<ui&&Math.random()<.25;pt.position.set(k,_e+(st?.4:.5)*B,K),pt.scale.setScalar(st?B*1.5:B),pt.rotation.set(0,Math.random()*Math.PI,0),pt.updateMatrix(),st?xe.setMatrixAt(jn++,pt.matrix):sn<se&&Ye.setMatrixAt(sn++,pt.matrix)}Ye.count=sn,xe.count=jn,n.add(Ye,xe);const tn=p(new Ft({color:e.ground==="sand"?10254924:e.id==="night"?1320477:4158272,flatShading:!0}));for(let k=0;k<9;k++){const K=k/9*Math.PI*2+.4,B=Math.max(520,h+220)+k%3*80,st=32+k*17%42,Tt=new dt(new Ti(110+k*23%60,st,6),tn);Tt.position.set(Math.cos(K)*B,_e+st/2-6,Math.sin(K)*B),Tt.rotation.y=K,n.add(Tt)}const xs=p(new Ft({color:e.ground==="sand"?9068348:e.id==="night"?1055276:4874059,flatShading:!0,fog:!0}));for(let k=0;k<12;k++){const K=k/12*Math.PI*2+Math.random()*.3,B=Math.max(720,h+420)+Math.random()*260,st=110+Math.random()*180,Tt=new dt(new Ti(90+Math.random()*80,st,5),xs);Tt.position.set(Math.cos(K)*B,_e+st/2-20,Math.sin(K)*B),Tt.rotation.y=Math.random()*Math.PI,n.add(Tt)}if(e.lights){const k=p(new Ft({color:2765378,flatShading:!0})),K=p(new Fe({color:16770728})),B=p(new Pn(.16,.22,8.5,5)),st=p(new wi(.42,6,4));for(let Tt=0;Tt<32;Tt++){const Pt=Math.floor(Tt/32*r),ht=i.sample(Pt),It=Tt%2===0?1:-1,Zt=a+11.5,ee=ht.pos.x+ht.right.x*It*Zt,ve=ht.pos.z+ht.right.z*It*Zt,ce=new dt(B,k);ce.position.set(ee,_e+4.25,ve),n.add(ce);const Be=new dt(st,K);Be.position.set(ee,_e+8.5,ve),n.add(Be)}for(let Tt=0;Tt<5;Tt++){const Pt=i.sample(Math.floor(Tt/5*r)),ht=new C0(16768168,55,90,2);ht.position.set(Pt.pos.x,Pt.pos.y+7,Pt.pos.z),n.add(ht)}}return{group:n,path:i,startLights:V,pitLane:gt,pitMarker:Et,dispose(){n.traverse(k=>{const K=k;K.geometry&&K.geometry.dispose();const B=K.material;Array.isArray(B)?B.forEach(st=>st.dispose()):B==null||B.dispose()});for(const k of g)k.dispose()}}}const fx=7,jh=18,px=6,Yc={phase:"none",offset:null,cap:null,hold:!1};function mx(s){return s*s/(2*jh)}function gx(s){const{pit:t,count:e,spacing:n,state:i}=s;if(i.pitPhase==="service")return{phase:"service",offset:t.serviceLane,cap:0,hold:!0};const a=((s.index-t.entry)%e+e)%e;if(!(a<t.span)){i.pitPhase="none";const c=((t.entry-s.index)%e+e)%e*n;return!i.pitRequest||c>mx(s.speed)+40?Yc:(i.pitPhase="approach",{phase:"approach",offset:c<45?t.fastLane:null,cap:Math.max(oi,Math.sqrt(2*jh*c)),hold:!1})}if(i.pitPhase==="out")return{phase:"out",offset:a>t.span-qa?0:t.fastLane,cap:oi,hold:!1};if(!i.pitRequest)return i.pitPhase="none",Yc;const o=-Oa(s.index,e,s.box)*n;return o<-Math.max(px,s.bayMetres)?(i.pitRequest=!1,i.pitPhase="out",{phase:"out",offset:t.fastLane,cap:oi,hold:!1}):(i.pitPhase="stopping",o<=.7?{phase:"stopping",offset:t.serviceLane,cap:0,hold:!0}:{phase:"stopping",offset:t.serviceLane,cap:Math.min(oi,Math.sqrt(2*fx*o)+.5),hold:!1})}const cn=780,vx=3.55,ba=9.81,Kc=28;class xx{constructor(t=88,e=27){L(this,"pos",new D);L(this,"vel",new D);L(this,"yaw",0);L(this,"speed",0);L(this,"steerSmooth",0);L(this,"boost",1);L(this,"gear",1);L(this,"wheelDistance",0);L(this,"wallImpact",0);L(this,"boostActive",!1);L(this,"draft",0);L(this,"dirtyAir",0);L(this,"maxSpeed");L(this,"power");L(this,"yawRate",0);L(this,"slipAngle",0);L(this,"damage",0);L(this,"vLong",0);L(this,"vLat",0);L(this,"lastAx",0);this.maxSpeed=t,this.power=e}reset(t,e){this.pos.copy(t),this.yaw=e,this.vel.set(0,0,0),this.speed=0,this.vLong=0,this.vLat=0,this.yawRate=0,this.slipAngle=0,this.lastAx=0,this.steerSmooth=0,this.gear=1,this.wallImpact=0,this.draft=0,this.dirtyAir=0}syncBodyVelocity(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw),n=Math.cos(this.yaw),i=-Math.sin(this.yaw);this.vLong=this.vel.x*t+this.vel.z*e,this.vLat=this.vel.x*n+this.vel.z*i,this.speed=Math.hypot(this.vel.x,this.vel.z)}applyImpulse(t,e,n=0,i=0){this.vel.x+=t,this.vel.z+=e,this.yawRate+=(i*t*cn-n*e*cn)/1180,this.yawRate=Ee.clamp(this.yawRate,-3,3),this.syncBodyVelocity()}addDamage(t){this.damage=Ee.clamp(this.damage+t,0,1)}limitSpeed(t){const e=Math.hypot(this.vel.x,this.vel.z);if(e<=t||e<1e-4)return;const n=Math.max(0,t)/e;this.vel.x*=n,this.vel.z*=n,this.syncBodyVelocity()}halt(){this.vel.set(0,0,0),this.yawRate=0,this.syncBodyVelocity()}step(t,e,n){this.syncBodyVelocity();const i={wall:!1,kerb:e.onKerb,offTrack:!e.onTrack,boostActive:!1,slide:0};this.steerSmooth+=(t.steer-this.steerSmooth)*Math.min(1,n*14);const a=this.speed,r=!e.onTrack,o=t.ers&&this.boost>.02&&t.throttle>.1;if(i.boostActive=o,this.boostActive=o,o)this.boost=Math.max(0,this.boost-.34*n);else{const G=t.brake>0&&a>6?.13:t.throttle<.2?.06:.012;this.boost=Math.min(1,this.boost+G*n)}const l=Math.max(.3,e.grip*(1-.16*this.damage)*(r?.85:1)),c=.65/(1+a*.02),h=this.steerSmooth*c,d=this.topSpeed,u=Math.max(0,1-Math.pow(Math.min(1,Math.abs(this.vLong)/Math.max(8,d)),2));let g=t.throttle*cn*this.power*u*(o?1.5:1);const p=l*cn*ba*1;g=Math.min(g,p);let v=0;t.brake>0&&(v=Math.min(t.brake*cn*Kc,l*cn*ba*.9)),t.throttle<.05&&t.brake>.5&&a<2&&(g=0,v=-t.brake*cn*6);const f=Math.abs(this.vLong)<.15?0:Math.sign(this.vLong),m=.4*this.vLong*Math.abs(this.vLong)+2*this.vLong,y=t.throttle<.1&&t.brake<.1?f*cn*1.2:f*cn*.3,_=r?f*cn*(e.onGravel?1.6:1):0;let R=(g-Math.sign(this.vLong||1)*Math.abs(v)-m-y-_)/cn;t.brake>0&&a>.5&&(R=Math.min(R,-Math.min(Kc,l*ba*.9)*t.brake)),t.brake>0&&a<.5&&t.throttle<.05&&(R=v/cn),t.handbrake&&a>3&&(this.vLong*=.995,R-=.5);const A=this.vLong/vx*Math.tan(h),T=Math.abs(this.vLong*A),P=l*ba*5*(1-.1*this.damage);let z=A;T>P&&Math.abs(this.vLong)>.5&&(z=Math.sign(A)*(P/Math.abs(this.vLong))),this.yawRate+=(z-this.yawRate)*Math.min(1,n*8),this.yawRate-=this.yawRate*.5*n,this.yawRate=Ee.clamp(this.yawRate,-2.6,2.6),this.vLong+=R*n,this.vLong=Ee.clamp(this.vLong,-12,d),this.vLat*=Math.max(0,1-1.8*n),this.vLat=Ee.clamp(this.vLat,-6,6),this.yaw+=this.yawRate*n,this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.6);const x=Math.sin(this.yaw),S=Math.cos(this.yaw),U=Math.cos(this.yaw),I=-Math.sin(this.yaw);this.vel.set(x*this.vLong+U*this.vLat,0,S*this.vLong+I*this.vLat),this.speed=Math.hypot(this.vel.x,this.vel.z),this.pos.x+=this.vel.x*n,this.pos.z+=this.vel.z*n,this.wheelDistance+=this.speed*n,this.wallImpact=Math.max(0,this.wallImpact-n*3);const H=this.maxSpeed/8;this.gear=this.speed<.8?1:Math.min(8,Math.floor(this.speed/H)+1);const X=Math.min(1,Math.abs(this.yawRate)/2.6+Math.abs(this.vLat)/6);return i.slide=X,i}get topSpeed(){return this.maxSpeed*(this.boostActive?1.13:1)*(1+.055*this.draft)*(1-.02*this.dirtyAir)*(1-.12*this.damage)}get forward(){return Zc.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),Zc}}const Zc=new D;function _x(s,t,e=null){const n=t==="wet"?.8:1,i=Yh(s);return{barrierOffsetAt(a){const r=s.halfWidth;return Math.max(r+2,Math.min(r+9.2,i[s.wrap(a)]-r-1))},resolve(a,r){const o=s.nearest(a,r),l=s.halfWidth,c=s.sample(o.index).right,h=e&&Zh(e,o.index,s.count)?e.inner:l+.3;if(!!e&&An(e,o.index,s.count)&&o.lateral>h&&o.lateral<=e.outer+1.2)return{index:o.index,lateral:o.lateral,bankAngle:s.bankAngleAt(o.index),rightX:c.x,rightZ:c.z,onTrack:!0,onKerb:!1,onGravel:!1,onPitLane:!0,grip:n*.98};const u=Math.abs(o.lateral),g=u<=l,p=u>l&&u<=l+1.7,v=u>l+1.7&&u<=l+7;let f=n;return g||(f*=p?.92:.64),{index:o.index,lateral:o.lateral,bankAngle:s.bankAngleAt(o.index),rightX:c.x,rightZ:c.z,onTrack:g,onKerb:p,onGravel:v,onPitLane:!1,grip:f}}}}class yx{constructor(t){L(this,"camera");L(this,"mode",0);L(this,"smoothed",new D);L(this,"look",new D);L(this,"fov",70);L(this,"init",!1);this.camera=new en(70,t,.3,1600),this.camera.position.set(0,6,-12)}cycle(){return this.mode=(this.mode+1)%4,this.mode}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}snap(t,e){this.init=!1,this.update(.016,t,e,0,0,null)}update(t,e,n,i,a,r){const o=Math.sin(n),l=Math.cos(n);let c=a;r!=null&&r.kerb&&(c=Math.max(c,.22)),r!=null&&r.offTrack&&(c=Math.max(c,.4));let h=0,d=0,u=0,g=0,p=0,v=0,f=70,m=7;if(this.mode===0){const _=8.6+i*.026,b=3.3+i*.008;h=e.x-o*_,d=e.y+b,u=e.z-l*_,g=e.x+o*(6+i*.06),p=e.y+1.1,v=e.z+l*(6+i*.06),f=68+Math.min(12,i*.2),m=6.5}else if(this.mode===1)h=e.x+o*.35+Math.cos(n)*0,d=e.y+1.16,u=e.z+l*.35,g=e.x+o*30,p=e.y+1.35,v=e.z+l*30,f=78,m=22;else if(this.mode===2){const _=16+i*.05;h=e.x-o*_,d=e.y+8.2,u=e.z-l*_,g=e.x+o*4,p=e.y+.7,v=e.z+l*4,f=64+Math.min(8,i*.1),m=4.2}else{const _=10+i*.03;h=e.x-o*_,d=e.y+26,u=e.z-l*_,g=e.x+o*10,p=e.y+.5,v=e.z+l*10,f=52,m=4}if(!this.init)this.smoothed.set(h,d,u),this.look.set(g,p,v),this.init=!0;else{const _=1-Math.exp(-t*m);this.smoothed.x+=(h-this.smoothed.x)*_,this.smoothed.y+=(d-this.smoothed.y)*_,this.smoothed.z+=(u-this.smoothed.z)*_;const b=this.mode===1?1:1-Math.exp(-t*9);this.look.x+=(g-this.look.x)*b,this.look.y+=(p-this.look.y)*b,this.look.z+=(v-this.look.z)*b}const y=c*.28;this.camera.position.set(this.smoothed.x+(Math.random()-.5)*y,Math.max(e.y+.55,this.smoothed.y+(Math.random()-.5)*y),this.smoothed.z+(Math.random()-.5)*y),this.camera.lookAt(this.look),this.mode===1&&(this.camera.rotation.z+=(Math.random()-.5)*c*.03),this.fov+=(f-this.fov)*Math.min(1,t*3),Math.abs(this.camera.fov-this.fov)>.05&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}}const Mx={rookie:.55,pro:1,ace:1.3};function Jh(s){return s==="rookie"?92:s==="pro"?99:105}function Qh(s){return s==="rookie"?.35:s==="pro"?.68:.96}class Sx{constructor(t,e=0,n=0){L(this,"offset");L(this,"phase",Math.random()*Math.PI*2);L(this,"formPhase",Math.random()*Math.PI*2);L(this,"formRate",.05+Math.random()*.08);L(this,"clock",0);L(this,"skill");L(this,"pace");L(this,"seed");L(this,"reliability");L(this,"mistakeRisk",0);L(this,"mistake",null);this.skill=t,this.seed=e,this.reliability=.985+Math.random()*.013,this.offset=n,this.pace=.945+e%7*.011+Math.random()*.02}update(t,e,n){var j,at;const{path:i,phys:a}=t,r=i.halfWidth,o=a.speed,l=t.index;this.phase+=n*(1.3+this.skill),this.clock+=n;const c=t.launch===!0,h=i.sample(l+Math.round(14/i.spacing)).curvature;let d=c?Ee.clamp(t.lateral,-r+2.2,r-2.2):Ee.clamp(h*320,-r+2.6,r-2.6);Math.abs(t.lateral)>r*.85&&(d=0);const u=Mx[e],g=[];for(const nt of t.cars){const ot=(nt.progress-t.progress)*i.length;ot>-9&&ot<34&&g.push({gap:ot,lat:nt.lateral,speed:nt.speed})}let p=null;for(const nt of g)nt.gap<.4||(!p||nt.gap<p.gap)&&(p=nt);if(!c&&!t.noOvertake&&p&&Math.abs(p.lat-t.lateral)<3&&o>p.speed+4){const nt=Math.abs(p.lat)>.6?p.lat>0?-1:1:this.seed%2===0?-1:1;for(const ot of[nt,-nt]){const et=Ee.clamp(p.lat+ot*(4.4+(1-u)*2),-r+2.2,r-2.2);if(Math.abs(et-p.lat)<3.4)continue;if(!g.some(xt=>Math.abs(xt.lat-et)<2.8&&xt.gap>-6&&xt.gap<15)){d=et;break}}}for(const nt of g){if(c)break;if(Math.abs(nt.gap)>5.5||Math.abs(nt.lat-d)>2.4)continue;const ot=Math.abs(nt.lat-d)>.4?nt.lat>d?-1:1:this.seed%2===0?-1:1;d=Ee.clamp(nt.lat+ot*3.6,-r+2.2,r-2.2)}const v=t.pit??null;(v==null?void 0:v.offset)!==void 0&&(d=v.offset),this.offset+=(d-this.offset)*Math.min(1,n*(v?3.4:2.4));let f=0;const m=Math.max(8,Math.round(60/i.spacing));for(let nt=1;nt<=m;nt++)f=Math.max(f,Math.abs(i.sample(l+nt).curvature));const y=Math.min(1,f*160),_=p&&p.gap>-1&&p.gap<12?1:0,b=Math.max(0,1-(t.grip??1)),R=(.006+.05*(1-this.skill))*(y*.7+b*1.6+_*.25);if(this.mistake)this.mistake.timer-=n,this.mistake.timer<=0&&(this.mistake=null);else if(!t.cruise&&(this.mistakeRisk+=R*n,this.mistakeRisk>=1)){this.mistakeRisk=0;const nt=Math.random(),ot=nt<.26&&o>12?"spin":nt<.62?"wide":"lift";this.mistake={kind:ot,timer:ot==="lift"?1.1:2.2},ot==="spin"&&(a.yawRate+=(Math.random()<.5?-1:1)*(.15+.2*(1-this.skill)))}if(((j=this.mistake)==null?void 0:j.kind)==="wide"){const nt=this.offset>=0?1:-1;d=Ee.clamp(d+nt*3.4,-r+1.2,r-1.2)}const A=(t.grip??1)*(1-.12*a.dirtyAir),T=.58+.3*this.skill,P=9.81*5*A*T*(1-.12*a.damage),z=20,x=Math.min(320,45+o*o/(2*z)),S=Math.max(1,Math.round(3.5/i.spacing));let U=1e4;for(let nt=1;nt*S*i.spacing<=x;nt++){const ot=Math.abs(i.sample(l+nt*S).curvature),et=ot>1e-5?Math.sqrt(P/ot):1e4,ct=nt*S*i.spacing;U=Math.min(U,Math.sqrt(et*et+2*z*ct))}U=Math.min(U,a.topSpeed*(.96+.04*this.skill));const I=1+.024*Math.sin(this.formPhase+this.clock*this.formRate);U*=this.pace*I;const H=t.playerProgress-t.progress;if(U*=1+Ee.clamp(H*1.6,-.04,.05),U*=1+.045*a.draft,this.mistake&&(U*=.9),v&&(U=Math.min(U,v.targetSpeed)),t.speedLimit!==void 0&&(U=Math.min(U,t.speedLimit)),t.cruise&&(U=Math.min(U,16)),U=Math.max(v||t.cruise?0:15,U),p&&!v&&!c&&Math.abs(p.lat-this.offset)<2.7){const ot=18+o*.35+(1-this.skill)*6;if(p.gap<ot){const et=1-p.gap/ot;U=Math.min(U,Math.max(4,p.speed*(1-.08-et*.22)))}}const X=(v==null?void 0:v.offset)!==void 0?6+o*.16:9+o*.42,G=i.offsetPoint(i.wrap(l+Math.round(X/i.spacing)),this.offset),Z=Math.atan2(G.x-a.pos.x,G.z-a.pos.z),$=Ho(Z-a.yaw),ut=Ee.clamp($*2-a.yawRate*.6+0,-1,1);let St=o<U?1:0;((at=this.mistake)==null?void 0:at.kind)==="lift"&&(St*=.25);const gt=o>U*1.02?Ee.clamp((o-U)/8,0,1):0,Kt=!v&&o<U-4&&o>28&&a.boost>.45;return{throttle:St,brake:gt,steer:ut,ers:Kt,handbrake:!1}}}const jc=1.8,Ex=6,Jc=9,bx=45,Tx=60,Qc=32,Ax=3,wx=20,Rx=40,Cx=12,Lx=3.5,Px=6,th=190,Ix=45,eh=7,Dx=.62,Nx=.55,Ux=.3,Ox=.72,Fx=.5,kx=.17,nh=.16,$r=40,Bx=2;class zx{constructor(){L(this,"flag","none");L(this,"zones",[]);L(this,"scPhase","none");L(this,"scTimer",0);L(this,"suspended",!1);L(this,"redPhase","none");L(this,"redTimer",0);L(this,"vscPhase","none");L(this,"vscTimer",0);L(this,"incidents",[]);L(this,"spacing",5);L(this,"blue",new Set);L(this,"hazard",new Map);L(this,"scCount",0);L(this,"redCount",0);L(this,"deployCooldown",0);L(this,"redCooldown",0);L(this,"clearTime",0);L(this,"pending",[]);L(this,"sinceUpdate",0)}setBlue(t,e){e?this.blue.add(t):this.blue.delete(t)}isBlue(t){return this.blue.has(t)}notifyCollision(t,e){if(t<9||this.suspended||this.redPhase!=="none")return;const n=this.incidents.find(a=>Math.abs(a.index-e)*this.spacing<60),i=t>15;n?(n.life=eh,n.double=n.double||i):this.incidents.push({index:e,life:eh,double:i})}forget(t){this.hazard.delete(t),this.blue.delete(t)}takeEvents(){const t=this.pending;return this.pending=[],t}update(t,e,n){this.sinceUpdate+=t,this.spacing=n.spacing,this.deployCooldown=Math.max(0,this.deployCooldown-t),this.redCooldown=Math.max(0,this.redCooldown-t);for(const f of this.incidents)f.life-=t;if(this.incidents=this.incidents.filter(f=>f.life>0),this.redPhase==="slowing"&&(this.redTimer+=t),!n.racing||this.suspended||this.sinceUpdate<.12)return;const i=this.sinceUpdate;this.sinceUpdate=0;const a=new Set;let r=0,o=0,l=0,c=null;for(const f of e){if(a.add(f.id),f.retired||f.finished){this.hazard.delete(f.id);continue}if(f.inPit){const b=this.hazard.get(f.id);b&&(b.time=Math.max(0,b.time-i*2));continue}const y=n.raceTime>6&&(f.speed<1.2||f.offTrack&&f.speed<3.5||f.damage>.9&&f.speed<8);let _=this.hazard.get(f.id);y?(_||(_={time:0,sector:ih(f.index,n.count),index:f.index,onTrack:f.onTrack&&!f.offTrack},this.hazard.set(f.id,_)),_.index=f.index,_.time+=i,_.time>jc&&(r++,_.onTrack&&o++,_.time>l&&(l=_.time,c=f))):_&&(_.time=Math.max(0,_.time-i*1.8),_.time<=0&&this.hazard.delete(f.id))}for(const f of[...this.hazard.keys()])a.has(f)||this.hazard.delete(f);const h=Math.ceil(th/n.spacing),d=Math.ceil(Ix/n.spacing),u=[];for(const f of this.hazard.values()){if(f.time<=jc)continue;const m=f.time>Ex||f.onTrack?"double-yellow":"yellow";u.push({sector:f.sector,level:m,index:f.index,behind:h,ahead:d})}for(const f of this.incidents)u.push({sector:ih(f.index,n.count),level:f.double?"double-yellow":"yellow",index:f.index,behind:h,ahead:d});this.zones=u,r>0?this.clearTime=0:this.clearTime+=i,this.redPhase!=="none"?this.flag="red":this.scPhase!=="none"&&this.scPhase!=="ending"?this.flag="yellow":this.vscPhase!=="none"?this.flag="vsc":u.some(f=>f.level==="double-yellow")?this.flag="double-yellow":u.length?this.flag="yellow":this.scPhase==="none"&&(this.flag="green");const g=this.redPhase!=="none",p=this.scPhase!=="none",v=this.scCount<Ax&&n.lapsLeft>2;if(!p&&!g&&v&&this.deployCooldown<=0){const f=c!==null&&c.onTrack&&l>Jc,m=o>=2||r>=3;(f||m)&&(this.scPhase="deploying",this.scTimer=0,this.scCount++,this.deployCooldown=Tx,this.vscPhase="none",this.pending.push({kind:"sc-deploy",reason:f?"STRANDED CAR":"MULTIPLE INCIDENTS"}))}if(!this.scLiveNow()&&!g)if(this.vscPhase==="none"){const f=c!==null&&l>Cx,m=c!==null&&c.onTrack&&l>Jc&&!v;(f||m)&&(this.vscPhase="active",this.vscTimer=0,this.pending.push({kind:"vsc",on:!0}))}else this.vscPhase==="active"?(this.vscTimer+=i,r===0&&this.clearTime>4&&this.vscTimer>6&&(this.vscPhase="ending",this.vscTimer=0)):(this.vscTimer+=i,r>0?this.vscPhase="active":this.vscTimer>Lx&&(this.vscPhase="none",this.flag="green",this.pending.push({kind:"vsc",on:!1})));if(this.scPhase==="deploying"||this.scPhase==="leading"){this.scTimer+=i;const f=n.queueFormed||this.scTimer>Rx;this.scTimer>wx&&r===0&&this.clearTime>5&&f&&(this.scPhase="in-lap",this.pending.push({kind:"sc-in"}))}else(this.scPhase==="in-lap"||this.scPhase==="ending")&&(this.scTimer+=i);if(!this.suspended&&this.redPhase==="none"&&this.redCount<Bx&&this.redCooldown<=0&&n.lapsLeft>0&&n.raceTime>20){const f=c!==null&&c.onTrack&&l>bx,m=o>=4&&l>10;(f||m)&&(this.redCount++,this.redCooldown=Qc,this.redPhase="slowing",this.redTimer=0,this.flag="red",this.scPhase="none",this.vscPhase="none",this.pending.push({kind:"red-flag",reason:"CIRCUIT BLOCKED"}))}}scLiveNow(){return this.scPhase!=="none"}get redSlowDone(){return this.redPhase==="slowing"&&this.redTimer>=Px}onRedStopped(){this.redPhase="stopped",this.suspended=!0,this.zones=[],this.incidents=[],this.hazard.clear(),this.flag="red"}onRestarted(){this.suspended=!1,this.redPhase="none",this.redTimer=0,this.hazard.clear(),this.zones=[],this.incidents=[],this.flag="green",this.clearTime=0,this.redCooldown=Qc}finish(){this.flag="chequered",this.zones=[],this.scPhase="none",this.vscPhase="none",this.redPhase="none",this.suspended=!1}markLeading(){this.scPhase==="deploying"&&(this.scPhase="leading")}scPulledIn(){this.scPhase==="in-lap"&&(this.scPhase="ending",this.scTimer=0)}scEnded(){this.scPhase!=="none"&&(this.scPhase="none",this.scTimer=0,this.deployCooldown=Math.max(this.deployCooldown,18),this.flag="green",this.pending.push("green"),this.pending.push("sc-ended"))}speedFactorAt(t,e){if(this.suspended)return 0;if(this.redPhase==="slowing")return Math.max(Ux,1-kx*this.redTimer);if(this.scPhase==="ending")return 1;if(this.scPhase!=="none")return Math.max(Dx,1-nh*this.scTimer);if(this.vscPhase!=="none")return Math.max(Nx,1-nh*(this.vscPhase==="active"?this.vscTimer:9));const n=this.zoneAt(t,e);if(!n)return 1;const i=n.level==="double-yellow"?Fx:Ox;let a=(t-n.index+e)%e;a>e/2&&(a-=e);const r=-a*this.spacing;if(r<=$r)return i;const o=Math.min(1,(r-$r)/(th-$r));return i+(1-i)*o}zoneAt(t,e){let n=null;for(const i of this.zones){let a=(t-i.index+e)%e;a>e/2&&(a-=e),!(a<-i.behind||a>i.ahead)&&(!n||i.level==="double-yellow")&&(n=i)}return n}overtakingAllowed(t,e){return this.suspended||this.redPhase!=="none"||this.scPhase!=="none"||this.vscPhase!=="none"?!1:!this.zoneAt(t,e)}get neutralised(){return this.scPhase!=="none"||this.vscPhase!=="none"||this.redPhase!=="none"}get busy(){return this.neutralised||this.suspended||this.zones.length>0}}function ih(s,t){return Math.max(1,Math.min(3,Math.floor(s/Math.max(1,t)*3)+1))}function Gx(s,t,e){const n=Math.min(1.05,Qh(t)*(.93+e*13%9*.018)),a=Jh(t)*(.975+e*7%10*.0045)*(.62+.1*n);return Math.max(5,s/Math.max(15,a))*(.985+e*17%11*.003)}function Hx(s,t){return Ns.map((e,n)=>({key:Li(e.name,e.team),name:e.name,team:e.team,number:e.number,isPlayer:!1,bestLap:Gx(s,t,n)}))}function Vx(s,t,e){return[{key:qn,name:s.name,team:s.team,number:s.number,isPlayer:!0,bestLap:s.bestLap},...Hx(t,e)].sort((i,a)=>i.bestLap==null&&a.bestLap==null?i.isPlayer!==a.isPlayer?i.isPlayer?-1:1:i.name.localeCompare(a.name):i.bestLap==null?1:a.bestLap==null?-1:i.bestLap-a.bestLap||i.name.localeCompare(a.name))}const Wx=95,Xr=.95,sh=24,ah=18,rh=8,qx=2,$x=120;class Xx{constructor(t){L(this,"scene",new ll);L(this,"cameraRig");L(this,"path");L(this,"circuit");L(this,"theme");L(this,"trackId");L(this,"trackName");L(this,"mode");L(this,"difficulty");L(this,"totalLaps");L(this,"cars",[]);L(this,"player");L(this,"phase","countdown");L(this,"countdown",4.2);L(this,"lightsOn",0);L(this,"time",0);L(this,"finishTimer",0);L(this,"spectating",!1);L(this,"resultSent",!1);L(this,"finishNoticeSent",!1);L(this,"spectateTarget",null);L(this,"lastViewCar",null);L(this,"acc",0);L(this,"resolver");L(this,"rain",null);L(this,"sky");L(this,"ghostVisual",null);L(this,"ghostTimeMs");L(this,"storedGhostFrames",null);L(this,"onPlayerFinished");L(this,"camPos",new D);L(this,"playerInPit",!1);L(this,"playerAtBox",!1);L(this,"lastGear",1);L(this,"wasInPit",!1);L(this,"briefing",!0);L(this,"showTiming",!0);L(this,"timing",[]);L(this,"sessionSectorBest",[null,null,null]);L(this,"timingClock",0);L(this,"historyClock",0);L(this,"penaltiesEnabled",!0);L(this,"collisionsEnabled",!0);L(this,"steerSensitivity",1);L(this,"control",new zx);L(this,"scVisual",null);L(this,"scIndex",0);L(this,"scIndexF",0);L(this,"scSpeed",0);L(this,"scActive",!1);L(this,"scLaneTimer",0);L(this,"message","");L(this,"messageTimer",0);L(this,"suspendedFor",0);L(this,"resuming",!1);L(this,"endingPrev",-1);L(this,"restartLeader",null);L(this,"queueHeld",new Map);this.trackId=t.trackDef.id,this.trackName=t.trackDef.name,this.mode=t.mode,this.difficulty=t.difficulty,this.totalLaps=Math.max(1,Math.min(10,t.settings.laps)),this.theme=sx[t.settings.theme],this.onPlayerFinished=t.onPlayerFinished,this.penaltiesEnabled=t.penalties??!0,this.collisionsEnabled=t.collisions??!0,We().setActive(!0),this.ghostTimeMs=t.ghostTimeMs;const e=this.theme.wet,n=t.settings.tyre??"medium",i=e&&n!=="inter"&&n!=="wet"?"inter":n,a=this.theme;this.scene.background=new Yt(a.sky),this.scene.fog=new ol(a.fog,a.fogDensity),this.sky=rx(a),this.scene.add(this.sky),this.scene.add(new kh(a.hemiSky,a.hemiGround,a.hemiIntensity)),this.scene.add(new zh(a.ambient,a.ambientIntensity));const r=new Ia(a.sunColor,a.sunIntensity);r.position.set(...a.sunPos),this.scene.add(r),this.circuit=ux(t.trackDef,t.settings,a),this.path=this.circuit.path,this.scene.add(this.circuit.group),this.resolver=_x(this.path,t.settings.theme,this.circuit.pitLane),a.rain&&(this.rain=ax(),this.scene.add(this.rain.object));const o=Wo(this.path,10),l=t.mode==="time"||t.mode==="qualifying";let c=0,h=1,d=[];if(!l&&t.gridOrder&&t.gridOrder.length){const g=[qn,...Ns.map(f=>Li(f.name,f.team))],p=Dv(g,t.gridOrder),v=new Map(p.map((f,m)=>[f,m]));c=v.get(qn)??0,h=c+1,d=Ns.map((f,m)=>{const y=v.get(Li(f.name,f.team))??m;return{slot:y,grid:y+1}})}else{const g=Ov(l?1:t.settings.grid??10,l);c=g.playerSlot,h=g.playerGrid,d=g.aiSlots}const u=o[c];this.player=this.makeCar({isPlayer:!0,name:t.livery.driverName.toUpperCase()||"YOU",team:t.livery.teamName,number:t.livery.number,livery:t.livery,maxSpeed:Wx,power:38,skill:1,slot:u,tyre:i,pitLap:1/0,pitBox:this.circuit.pitLane.boxIndex,pitSlot:0,gridPosition:h}),this.cars.push(this.player),l||Ns.forEach((g,p)=>{const v=Qh(t.difficulty),f=Math.min(1.05,v*(.93+p*13%9*.018)),m=d[p]??{slot:p,grid:p+1};this.cars.push(this.makeCar({isPlayer:!1,name:g.name,team:g.team,number:g.number,livery:g.livery,maxSpeed:Jh(t.difficulty)*(.975+p*7%10*.0045),power:30,skill:f,slot:o[m.slot],tyre:this.theme.wet?"inter":p%3===0?"soft":p%3===1?"medium":"hard",pitLap:1/0,pitBox:qo(this.circuit.pitLane,p+1,this.path.count),pitSlot:p+1,gridPosition:m.grid}))}),t.ghostFrames&&t.ghostFrames.length>1&&(this.storedGhostFrames=t.ghostFrames,this.ghostVisual=Ua(t.livery),this.ghostVisual.setGhost(!0),this.ghostVisual.group.visible=!1,this.scene.add(this.ghostVisual.group)),this.scVisual=Ua({number:"SC",primary:"#e8ebf1",secondary:"#161a22",accent:"#ff8a00",pattern:"twotone"}),this.scVisual.group.visible=!1,this.scene.add(this.scVisual.group),this.cameraRig=new yx(16/9),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.updatePositions(),this.refreshTiming(),this.applyStartLights(),this.refreshCamPos(),this.cameraRig.snap(this.camPos,this.player.phys.yaw)}camPosOf(t){return new D(t.phys.pos.x,t.visY,t.phys.pos.z)}refreshCamPos(){const t=this.viewCar;this.camPos.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.spectating&&t!==this.lastViewCar&&(this.lastViewCar=t,this.cameraRig.snap(this.camPos,t.phys.yaw))}get viewCar(){return this.spectating?((!this.spectateTarget||this.spectateTarget.finished||this.spectateTarget.retired)&&(this.spectateTarget=this.pickSpectate()),this.spectateTarget??this.player):this.player}startSpectate(){this.spectating=!0,this.spectateTarget=this.pickSpectate();const t=this.spectateTarget??this.player;this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}pickSpectate(){return this.cars.filter(e=>!e.finished&&!e.retired).sort((e,n)=>e.position-n.position)[0]??null}get fieldDone(){return this.finishTimer>$x?!0:this.cars.every(t=>t.finished||t.retired)}liveSummary(){return{running:this.cars.filter(t=>!t.finished&&!t.retired).length,total:this.cars.length}}takeResult(t=!1){this.resultSent=!0,this.spectating=!1;const e=this.cars.some(n=>!n.finished&&!n.retired);if(t)for(const n of this.cars)!n.finished&&!n.retired&&(n.retired=!0);return this.buildResult(!0,t&&e)}cruiseFinished(t,e){if(t.retired)return;const n=this.resolver.resolve(t.phys.pos,t.hint);t.hint=n.index,t.lateral=n.lateral;const i=Math.round((8+t.phys.speed*.4)/this.path.spacing),a=this.path.offsetPoint(this.path.wrap(n.index+i),0),r=Math.atan2(a.x-t.phys.pos.x,a.z-t.phys.pos.z),o=Ho(r-t.phys.yaw),l=Ee.clamp(o*2-t.phys.yawRate*.6,-1,1),c=13,h={throttle:t.phys.speed<c-1?.45:0,brake:t.phys.speed>c+3?.4:0,steer:l,ers:!1,handbrake:!1};t.phys.step(h,n,e),t.phys.limitSpeed(c+4),this.handleWalls(t,e),t.index=n.index,t.visX=t.phys.pos.x,t.visZ=t.phys.pos.z;const d=this.path.nearest(t.phys.pos,n.index),u=this.path.sample(d.index).pos.y+this.path.bankHeight(d.index,d.lateral);t.visY+=(u-t.visY)*Math.min(1,e*12),t.visual.group.position.set(t.visX,t.visY,t.visZ),t.visual.group.rotation.order="YXZ",t.visual.group.rotation.set(0,t.phys.yaw,-this.path.bankAngleAt(d.index));const g=t.phys.wheelDistance/.37;for(const p of t.visual.wheelSpins)p.rotation.x=g;for(const p of t.visual.frontSteer)p.rotation.y=t.phys.steerSmooth*.42}makeCar(t){const e=Ua(t.livery);e.group.position.set(t.slot.pos.x,t.slot.pos.y,t.slot.pos.z),e.group.rotation.y=t.slot.yaw,this.scene.add(e.group);const n=new xx(t.maxSpeed,t.power);n.reset(t.slot.pos,t.slot.yaw);const i=this.path.nearest(t.slot.pos,t.slot.index).lateral;return{id:this.cars.length,isPlayer:t.isPlayer,name:t.name,team:t.team,number:t.number,color:t.livery.primary,visual:e,phys:n,ai:t.isPlayer?null:new Sx(t.skill,this.cars.length,i),hint:t.slot.index,index:t.slot.index,lateral:0,crossings:0,lapStart:0,lastLap:null,bestLap:null,sectors:[null,null,null],finished:!1,finishTime:0,position:this.cars.length+1,progress:-1+t.slot.index/this.path.count,history:[{t:0,progress:-1+t.slot.index/this.path.count}],offTrack:!1,wrongWay:0,shake:0,stuck:0,startDelay:0,visX:t.slot.pos.x,visY:t.slot.pos.y,visZ:t.slot.pos.z,lapTrace:[],traceClock:0,lapTimes:[],sectorBest:[null,null,null],sectorWorst:[null,null,null],gridPosition:t.gridPosition,pitHistory:[],stints:[{tyre:t.tyre,fromLap:1,toLap:null}],penaltyLog:[],tyre:t.tyre,nextTyre:this.theme.wet?"inter":t.tyre==="medium"?"soft":"medium",pitBox:t.pitBox,pitSlot:t.pitSlot,tyreWear:0,stops:0,pitService:0,pitPhase:"none",pitRequest:!1,pitExit:!1,pitLap:t.pitLap,penalty:0,offTimer:0,limitsCooldown:0,incident:0,recoveries:0,retired:!1,damage:0,restartPending:!1,offProgress:null,yellowTime:0,yellowPenalised:!1,giveBack:null,lastPlace:0}}applyStartLights(){this.circuit.startLights.forEach((t,e)=>{t.mat.color.setHex(e<this.lightsOn?16720944:3804434)})}update(t,e){if(this.briefing){this.refreshCamPos(),this.cameraRig.update(Math.min(t,.05),this.camPos,this.player.phys.yaw,0,0,null);return}e.consume("KeyC")&&this.cameraRig.cycle(),this.phase==="racing"&&e.consume("KeyR")&&this.resetPlayer(),e.consume("KeyT")&&(this.showTiming=!this.showTiming),(this.phase==="racing"||this.phase==="suspended")&&(e.consume("Digit1")?this.player.nextTyre="soft":e.consume("Digit2")?this.player.nextTyre="medium":e.consume("Digit3")?this.player.nextTyre="hard":e.consume("Digit4")?this.player.nextTyre="inter":e.consume("Digit5")&&(this.player.nextTyre="wet"));const n=Math.min(t,.05);this.acc+=n;const i=1/120;let a=0;for(;this.acc>=i&&a<8;)this.step(i,e),this.acc-=i,a++;this.refreshCamPos();const r=this.viewCar;this.cameraRig.update(n,this.camPos,r.phys.yaw,r.phys.speed,r.shake,null),this.player.shake=Math.max(0,this.player.shake-n*1.6),this.updateGhost(),this.updatePitMarker(),this.updateAudio(e),this.rain&&this.rain.update(n,this.cameraRig.camera)}updatePitMarker(){const t=this.circuit.pitMarker,e=this.phase==="racing"&&this.playerInPit&&!this.player.pitExit&&this.player.pitService<=0;t.visible=e,e&&t.scale.setScalar(1+.05*Math.sin(this.time*6))}updateAudio(t){const e=We(),n=this.player;n.phys.gear!==this.lastGear&&(e.shift(n.phys.gear>this.lastGear),this.lastGear=n.phys.gear);const i=Math.min(1,n.phys.speed/n.phys.maxSpeed),a=t.handbrake&&n.phys.speed>4?.65:0;e.update({speed:n.phys.speed,maxSpeed:n.phys.maxSpeed,gear:n.phys.gear,throttle:this.phase==="racing"?t.throttle:0,brake:t.brake,boost:n.phys.boostActive,slip:Math.min(1,Math.abs(n.phys.steerSmooth)*i*1.7+a),offTrack:n.offTrack}),this.playerInPit!==this.wasInPit&&(e.limiter(this.playerInPit),this.wasInPit=this.playerInPit)}step(t,e){if(this.phase==="countdown"){this.countdown=Math.max(0,this.countdown-t);const n=4.2-this.countdown,i=this.lightsOn;if(this.lightsOn=Math.min(5,Math.floor(n/.7)),this.applyStartLights(),this.lightsOn>i&&We().countdown(!1),this.countdown<=0){const a=this.resuming;this.resuming=!1,this.phase="racing",this.lightsOn=0,this.applyStartLights(),We().countdown(!0);for(const r of this.cars)r.startDelay=0,r.stuck=0,r.lapStart=a?this.time:0;a?(this.control.onRestarted(),this.message="GREEN FLAG · RACE RESUMED",this.messageTimer=4):this.time=0}return}if(this.phase==="finished"&&(this.finishTimer+=t,!this.finishNoticeSent&&this.finishTimer>=qx&&(this.finishNoticeSent=!0,this.onPlayerFinished(this.buildResult(!1)))),!this.resultSent){if(this.phase==="suspended"){this.tickSuspension(t);return}if(this.time+=t,this.messageTimer=Math.max(0,this.messageTimer-t),this.messageTimer<=0&&(this.message=""),this.updateSafetyCar(t),this.updateProgresses(),this.historyClock+=t,this.historyClock>=.4){this.historyClock=0;for(const n of this.cars)n.history.push({t:this.time,progress:n.progress}),n.history.length>900&&n.history.shift()}for(const n of this.cars){if(n.startDelay>0){n.startDelay=Math.max(0,n.startDelay-t);continue}if(n.finished){this.phase==="finished"&&!n.retired&&this.cruiseFinished(n,t);continue}const i=this.resolver.resolve(n.phys.pos,n.hint);n.hint=i.index,n.lateral=i.lateral;const a=this.airFor(n);n.phys.draft=a.tow,n.phys.dirtyAir=a.dirty,!this.theme.wet&&!this.control.neutralised&&this.inDrsZone(i.index)&&this.cars.some(l=>{if(l===n||l.finished)return!1;const c=this.path.distTo(n.index,l.index);return c>0&&c<Math.max(8,n.phys.speed*1.1)})&&(n.phys.draft=Math.max(n.phys.draft,1));const r=this.controlCapFor(n,i.index);if(n.pitService>0)this.tickPitService(n,t);else{!n.isPlayer&&n.pitRequest===!1&&n.stops===0&&this.aiWantsPit(n)&&(n.pitRequest=!0,n.nextTyre=this.aiNextTyre(n)),n.isPlayer&&!n.pitRequest&&n.pitPhase==="none"&&!n.pitExit&&i.onPitLane&&i.lateral>this.circuit.pitLane.inner+.6&&-Oa(i.index,this.path.count,n.pitBox)*this.path.spacing>-$c&&(n.pitRequest=!0);const o=gx({pit:this.circuit.pitLane,count:this.path.count,spacing:this.path.spacing,index:i.index,speed:n.phys.speed,onLane:i.onPitLane,box:n.pitBox,bayMetres:this.bayHalf*this.path.spacing,state:n});let l;n.isPlayer?(l={throttle:e.throttle,brake:e.brake,steer:Math.max(-1,Math.min(1,e.steer*this.steerSensitivity)),ers:e.ers,handbrake:e.handbrake},this.difficulty==="rookie"&&this.applyRookieAssist(n,i.index,l),o.offset!==null&&this.pitSteerAssist(n,i,o.offset,l)):l=n.ai.update({path:this.path,phys:n.phys,index:n.index,lateral:i.lateral,progress:n.progress,playerProgress:this.player.progress,grip:this.tyreGripOf(n)*(this.theme.wet?.8:1),pit:this.aiPitTarget(o),speedLimit:r,noOvertake:!this.control.overtakingAllowed(i.index,this.path.count),launch:this.time<2.2,cars:this.cars.filter(f=>f.id!==n.id).map(f=>({progress:f.progress,lateral:f.lateral,speed:f.phys.speed}))},this.difficulty,t),this.time<1.2&&(l.throttle*=Math.min(1,.42+this.time*.55));const c=this.control.busy&&n.phys.speed>r,h=n.isPlayer&&this.penaltiesEnabled&&!this.control.neutralised;c&&!h&&(l.throttle=0,l.brake=Math.max(l.brake,Math.min(1,(n.phys.speed-r)/7+.2))),n.isPlayer&&this.policeYellow(n,c&&h,t),this.control.isBlue(n.id)&&n.phys.speed>14&&(l.throttle=Math.min(l.throttle,.7));const d=this.control.scPhase;(this.scActive&&d!=="in-lap"||d==="ending"&&n!==this.restartLeader)&&this.holdBehindSafetyCar(n,l);const u=n.isPlayer&&this.difficulty==="rookie"?1.06:1,g=this.tyreGripOf(n),p=n.phys.step(l,{...i,grip:Math.min(1.12,i.grip*u*g)},t),v=n.phys.topSpeed*Sv(Ae[n.tyre],n.tyreWear);n.phys.speed>v&&n.phys.limitSpeed(v),this.applyPitLimit(n,i),o.cap!==null&&n.phys.limitSpeed(o.cap),this.wearTyres(n,t),o.hold&&this.beginPitService(n,i),n.isPlayer&&(this.playerInPit=i.onPitLane,this.playerAtBox=i.onPitLane&&n.pitRequest&&this.atPitBox(n,i.index),n.pitExit&&!An(this.circuit.pitLane,i.index,this.path.count)&&(n.pitExit=!1)),this.handleWalls(n,t),this.trackCar(n,i.index,p),n.offTrack=p.offTrack,n.isPlayer&&this.applyTrackLimits(n,t),n.shake=Math.max(n.shake,p.wall?1:0,p.offTrack?.5:p.kerb?.28:0),n.phys.damage>=1&&this.retire(n),n.isPlayer||(this.tickReliability(n,t),n.phys.speed<1.2&&!n.finished&&!i.onPitLane&&this.time>4?n.stuck+=t*(this.queueHeld.get(n.id)??1):n.stuck=0,n.stuck>4&&(n.recoveries++,n.stuck=0,n.recoveries>=3||n.phys.damage>.85?this.retire(n):this.recoverCar(n)))}}this.resolveCarCollisions(),this.updateControl(t);for(const n of this.cars){if(n.retired)continue;const i=this.path.sample(n.index);n.phys.vel.x*i.tangent.x+n.phys.vel.z*i.tangent.z<-2&&n.phys.speed>3?n.wrongWay+=t:n.wrongWay=Math.max(0,n.wrongWay-t*3),n.visX=n.phys.pos.x,n.visZ=n.phys.pos.z;const r=this.path.nearest(n.phys.pos,n.index),l=this.path.sample(r.index).pos.y+this.path.bankHeight(r.index,r.lateral);n.visY+=(l-n.visY)*Math.min(1,t*20),n.visual.group.position.set(n.visX,n.visY,n.visZ),n.visual.group.rotation.order="YXZ",n.visual.group.rotation.set(0,n.phys.yaw,-this.path.bankAngleAt(r.index));const c=n.phys.wheelDistance/.37;for(const h of n.visual.wheelSpins)h.rotation.x=c;for(const h of n.visual.frontSteer)h.rotation.y=n.phys.steerSmooth*.42}this.timingClock+=t,this.timingClock>=2&&(this.timingClock=0,this.refreshTiming()),this.recordGhostTrace(t)}}inDrsZone(t){const e=this.path.count;for(const n of this.path.drsZones){const i=(n.end-n.start+e)%e;if((t-n.start+e)%e<=i)return!0}return!1}airFor(t){if(t.phys.speed<ah)return{tow:0,dirty:0};let e=0,n=0;for(const i of this.cars){if(i===t||i.finished||i.phys.speed<ah)continue;const a=this.path.distTo(t.index,i.index);if(a<1||a>sh)continue;const r=Math.abs(i.lateral-t.lateral);if(!(r>5)){if(a>=2.5){const o=(1-(a-2.5)/(sh-2.5))*Math.max(.25,1-r/5);e=Math.max(e,o)}if(a<9&&r<3.4){const o=(1-a/9)*(1-r/3.4)*1.15;n=Math.max(n,o)}}}return{tow:Math.min(1,e),dirty:Math.min(1,n)}}wearTyres(t,e){const n=Ae[t.tyre],i=Math.min(1,t.phys.speed/t.phys.maxSpeed),a=Math.abs(t.phys.steerSmooth)*i,r=.0035*n.wearRate*(.6+a*2.2+i*.5);t.tyreWear=Math.min(1,t.tyreWear+r*e)}aiWantsPit(t){if(t.isPlayer||t.stops>0||An(this.circuit.pitLane,t.index,this.path.count))return!1;const e=Math.max(0,t.crossings-1);if(e>=this.totalLaps-1)return!1;const n=this.totalLaps-e;return e+1>=t.pitLap||t.tyreWear>.82&&n>=3}aiPitTarget(t){return t.cap===null&&t.offset===null?null:{offset:t.offset??void 0,targetSpeed:t.cap??oi}}pitApproach(){const t=this.player;if(t.finished||t.retired)return"";const e=this.path.count,a=((this.circuit.pitLane.entry-t.index)%e+e)%e*this.path.spacing,r=t.tyreWear>.72;return a>150?r&&!t.pitExit&&this.totalLaps>1?`PIT WINDOW OPEN · TYRES ${Math.round(t.tyreWear*100)}% WORN · 1-5 SELECTS TYRE`:"":r?`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT · PIT WINDOW OPEN`:`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT`}applyPitLimit(t,e){e.onPitLane&&(e.lateral<this.circuit.pitLane.inner-.1||t.phys.speed>oi&&t.phys.limitSpeed(oi))}get bayHalf(){return Math.max(3,Math.round($c/this.path.spacing))}atPitBox(t,e){return Math.abs(Oa(e,this.path.count,t.pitBox))<=this.bayHalf}pitSteerAssist(t,e,n,i){const a=Math.round((6+t.phys.speed*.3)/this.path.spacing),r=this.path.offsetPoint(this.path.wrap(e.index+a),n),o=Math.atan2(r.x-t.phys.pos.x,r.z-t.phys.pos.z),l=Ho(o-t.phys.yaw),c=Ee.clamp(l*2.2-t.phys.yawRate*.5,-1,1);i.steer=Ee.clamp(i.steer*.28+c*.72,-1,1)}beginPitService(t,e){t.pitService>0||!this.atPitBox(t,e.index)||t.phys.speed>2.2||(t.phys.halt(),t.pitService=Vc,t.pitPhase="service",t.pitRequest=!1,t.isPlayer&&We().pitStop())}tickPitService(t,e){if(t.phys.halt(),t.pitService=Math.max(0,t.pitService-e),t.pitService>0)return;const n=t.tyre,i=t.nextTyre,a=Math.min(this.totalLaps,Math.max(1,t.crossings));t.tyre=i,t.tyreWear=0,t.stops++,t.pitHistory.push({lap:a,from:n,to:i,serviceTime:Vc,raceTime:this.time});const r=t.stints[t.stints.length-1];r&&(r.toLap=a),t.stints.push({tyre:i,fromLap:a,toLap:null}),t.pitExit=!0,t.pitPhase="out",t.isPlayer?We().pitDone():t.nextTyre=this.aiNextTyre(t)}aiNextTyre(t){if(this.theme.wet)return"inter";const e=this.totalLaps-Math.max(0,t.crossings-1);return e>=4?"hard":e>=2?"medium":"soft"}tyreGripOf(t){const e=Ae[t.tyre];return Mv(e,t.tyreWear)*yv(e,this.theme.wet)}applyRookieAssist(t,e,n){let i=0;for(let a=1;a<=10;a++){const r=this.path.sample(e+Math.round(a*12/this.path.spacing));i=Math.max(i,Math.abs(r.curvature))}if(i>.004){const a=Math.sqrt(22/i);t.phys.speed>a*1.08&&(n.brake=Math.max(n.brake,.22),n.throttle=0)}t.offTrack&&(n.throttle=Math.min(n.throttle,.75))}handleWalls(t,e){const n=this.path.nearest(t.phys.pos,t.hint),i=this.resolver.barrierOffsetAt(n.index)-Xr,a=Math.abs(n.lateral),r=this.path.sample(n.index),o=Math.sign(n.lateral)||1,l=a-i;if(l>0){t.phys.pos.x-=r.right.x*o*l,t.phys.pos.z-=r.right.z*o*l;const c=t.phys.vel.x*r.right.x+t.phys.vel.z*r.right.z;if(c*o>0){t.phys.vel.x-=r.right.x*c*1.25,t.phys.vel.z-=r.right.z*c*1.25;const h=Math.max(.45,1-(.3+Math.abs(c)*1.2)*e);t.phys.vel.multiplyScalar(h);const d=Math.abs(c);if(d>6){t.phys.addDamage(Math.max(0,d-6)/240);const u=r.right.x+r.right.z>=0?1:-1;t.phys.yawRate=Ee.clamp(t.phys.yawRate+u*Math.min(.5,d*.02),-2.4,2.4)}t.shake=Math.min(1,t.shake+(t.isPlayer?Math.min(1,.35+Math.abs(c)*.14):.35)),t.isPlayer&&We().impact(.35+Math.abs(c)*.14),d>9&&this.control.notifyCollision(d,n.index)}}this.handlePitWall(t,n,e)}handlePitWall(t,e,n){const i=this.circuit.pitLane;if(!Zh(i,e.index,this.path.count))return;const a=e.lateral-i.inner;if(Math.abs(a)>=Xr)return;const r=this.path.sample(e.index),o=a>=0?1:-1,l=i.inner+o*Xr-e.lateral;t.phys.pos.x+=r.right.x*l,t.phys.pos.z+=r.right.z*l;const c=t.phys.vel.x*r.right.x+t.phys.vel.z*r.right.z;if(c*o<0){t.phys.vel.x-=r.right.x*c*1.15,t.phys.vel.z-=r.right.z*c*1.15;const h=Math.max(.5,1-(.25+Math.abs(c)*1.1)*n);t.phys.vel.multiplyScalar(h),t.shake=Math.min(1,t.shake+(t.isPlayer?.35:.25)),t.isPlayer&&We().impact(.3+Math.abs(c)*.12)}}carCircles(t){const e=Math.sin(t.phys.yaw)*1.35,n=Math.cos(t.phys.yaw)*1.35;return[{x:t.phys.pos.x+e,z:t.phys.pos.z+n},{x:t.phys.pos.x-e,z:t.phys.pos.z-n}]}applyTrackLimits(t,e){Bv(t,this.penaltiesEnabled,this.phase==="racing",t.offTrack,t.phys.speed,t.progress,t.position,e)&&(t.penalty+=5,t.penaltyLog.push({reason:"TRACK LIMITS · GAINED ADVANTAGE",seconds:5}),t.limitsCooldown=3,this.message=`${t.name} · 5s PENALTY · GAINED ADVANTAGE`,this.messageTimer=4)}gapAhead(t,e){const n=this.path.count;let i=(e-t+n)%n;return i>n/2&&(i-=n),i*this.path.spacing}leader(){let t=this.player;for(const e of this.cars)e.finished||e.progress>t.progress&&(t=e);return t}updateControl(t){for(const e of this.cars){if(e.finished){this.control.setBlue(e.id,!1);continue}let n=!1;for(const i of this.cars){if(i===e||i.finished||i.progress-e.progress<.9)continue;const a=this.gapAhead(e.index,i.index);if(a>-320&&a<-2){n=!0;break}}this.control.setBlue(e.id,n)}this.control.update(t,this.cars.map(e=>({id:e.id,index:e.index,speed:e.phys.speed,progress:e.progress,offTrack:e.offTrack,onTrack:!e.offTrack,inPit:e.isPlayer?this.playerInPit:An(this.circuit.pitLane,e.index,this.path.count),retired:e.retired,finished:e.finished,damage:e.phys.damage})),{count:this.path.count,lapsLeft:this.totalLaps-Math.max(0,this.player.crossings-1),racing:this.phase==="racing",raceTime:this.time,spacing:this.path.spacing,queueFormed:this.queueFormed()});for(const e of this.control.takeEvents())e==="green"||e==="sc-ended"||(e.kind==="red-flag"?(this.message="RED FLAG · SLOW DOWN · RETURN TO PIT LANE",this.messageTimer=6,We().impact(.4)):e.kind==="vsc"&&(this.message=e.on?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":"VSC ENDED · GREEN",this.messageTimer=4));this.control.redSlowDone&&this.suspendRace(),!this.control.neutralised&&this.queueHeld.size&&this.queueHeld.clear(),this.policeOvertake(t)}controlCapFor(t,e){const n=t.phys.maxSpeed;return this.control.scPhase==="ending"&&t===this.restartLeader?(this.path.count-e)*this.path.spacing>260?n*.5:n:this.control.speedFactorAt(e,this.path.count)*n}queueFormed(){if(!this.scActive)return!1;const t=this.leader(),e=this.cars.filter(r=>!r.retired&&!r.finished&&r.progress>t.progress-.9&&!An(this.circuit.pitLane,r.index,this.path.count)).sort((r,o)=>o.progress-r.progress);let n=this.scIndex,i=95,a=0;for(const r of e){if(r.offTrack||r.phys.speed<2)continue;const o=this.gapAhead(r.index,n);if(o>i||o<-12){a++;continue}n=r.index,i=70}return a<=1}policeYellow(t,e,n){if(!e||this.phase!=="racing"){t.yellowTime=0,this.control.zoneAt(t.index,this.path.count)||(t.yellowPenalised=!1);return}t.yellowTime+=n,t.yellowTime>.4&&this.messageTimer<1&&(this.message="YELLOW FLAG · LIFT",this.messageTimer=1.2),t.yellowTime>1.6&&!t.yellowPenalised&&(t.yellowPenalised=!0,t.penalty+=5,t.penaltyLog.push({reason:"YELLOW FLAG · SPEEDING",seconds:5}),this.message=`${t.name} · 5s PENALTY · IGNORED YELLOW FLAG`,this.messageTimer=4)}policeOvertake(t){const e=this.player;if(!this.penaltiesEnabled||this.phase!=="racing"||e.finished){e.giveBack=null,e.lastPlace=e.position;return}if(e.giveBack)e.giveBack.timer-=t,e.position>=e.giveBack.place?(e.giveBack=null,this.message="POSITION RETURNED",this.messageTimer=2.5):e.giveBack.timer<=0&&(e.giveBack=null,e.penalty+=5,e.penaltyLog.push({reason:"OVERTAKING UNDER FLAG",seconds:5}),this.message=`${e.name} · 5s PENALTY · OVERTAKING UNDER FLAG`,this.messageTimer=4);else if(e.lastPlace>0&&e.position<e.lastPlace&&!this.control.overtakingAllowed(e.index,this.path.count)){const n=this.cars.find(a=>a.position===e.position+1);!n||n.retired||n.finished||n.phys.speed<6||An(this.circuit.pitLane,n.index,this.path.count)||this.playerInPit||(e.giveBack={place:e.lastPlace,timer:8},this.message="NO OVERTAKING · GIVE THE POSITION BACK",this.messageTimer=5)}e.lastPlace=e.position}updateSafetyCar(t){const e=this.control;if(!this.scActive&&e.scPhase==="deploying"){const l=this.leader();this.scIndexF=l.index+Math.round(55/this.path.spacing),this.scIndex=this.path.wrap(Math.round(this.scIndexF)),this.scSpeed=Math.max(10,l.phys.speed*.45),this.scActive=!0,this.scLaneTimer=0,this.scVisual&&(this.scVisual.group.visible=!0),this.message="SAFETY CAR DEPLOYED · NO OVERTAKING",this.messageTimer=5}if(e.scPhase==="ending"){const l=this.leader();this.restartLeader=l;const c=this.path.count,h=this.endingPrev>=0&&this.endingPrev-l.index>c/2;this.endingPrev=l.index,(h||e.scTimer>45)&&(this.endSafetyCar(),this.message="GREEN FLAG · RACING",this.messageTimer=3);return}if(!this.scActive)return;let n=0;for(let l=1;l<=12;l++){const c=this.path.sample(this.scIndex+Math.round(l*8/this.path.spacing));n=Math.max(n,Math.abs(c.curvature))}const i=n>.002?Math.sqrt(15/n):99,a=e.scPhase==="in-lap"?Ee.clamp(i,14,42):Ee.clamp(i,12,28);this.scSpeed=Math.max(0,this.scSpeed+Math.max(-7*t,Math.min(3*t,a-this.scSpeed))),this.scIndexF+=this.scSpeed*t/this.path.spacing;const r=this.path.count;this.scIndexF=(this.scIndexF%r+r)%r,this.scIndex=this.path.wrap(Math.round(this.scIndexF));const o=this.path.sample(this.scIndex);if(this.scVisual){const l=this.scVisual.group;l.position.set(o.pos.x,o.pos.y+.02,o.pos.z),l.rotation.order="YXZ",l.rotation.set(0,Math.atan2(o.tangent.x,o.tangent.z),-this.path.bankAngleAt(this.scIndex));for(const c of this.scVisual.wheelSpins)c.rotation.x+=this.scSpeed*t/.37}if(e.scPhase==="deploying"&&e.scTimer>2.5&&e.markLeading(),e.scPhase==="in-lap"){this.scLaneTimer+=t;const l=this.gapAhead(this.scIndex,this.circuit.pitLane.entry);(this.scLaneTimer>.5&&l<=0&&l>-90||this.scLaneTimer>70)&&(this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.endingPrev=-1,e.scPulledIn(),this.message="SAFETY CAR IN · GREEN AT THE LINE",this.messageTimer=5)}}endSafetyCar(){this.scActive=!1,this.scIndexF=0,this.endingPrev=-1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scEnded()}holdBehindSafetyCar(t,e){const n=this.control.scPhase==="ending";if(t.offTrack){this.queueHeld.delete(t.id);return}let i=1/0,a=99;if(this.scActive){const l=this.gapAhead(t.index,this.scIndex);l>-8&&l<160&&(i=l)}for(const l of this.cars){if(l===t||l.finished||l.retired||l.offTrack||Math.abs(l.lateral-t.lateral)>5.5)continue;const c=this.gapAhead(t.index,l.index);c>1.5&&c<i&&(i=c,a=l.phys.speed)}if(!Number.isFinite(i))return;const r=t.phys.speed;i<22&&r<4?this.queueHeld.set(t.id,a>1.5?0:.35):this.queueHeld.delete(t.id);const o=n?7+r*.28:10+r*.5;if(i<o){const l=1-Math.max(0,i)/o;i<o*.55&&r>3?(e.throttle=0,e.brake=Math.max(e.brake,Math.min(1,.1+l*.95))):e.throttle=Math.min(e.throttle,.5)}i<3&&r>this.scSpeed+2&&!n&&t.phys.limitSpeed(Math.max(this.scSpeed,r-.07))}suspendRace(){if(this.phase==="racing"){this.phase="suspended",this.suspendedFor=0,this.resuming=!1,this.scActive=!1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scPhase="none",this.control.onRedStopped();for(const t of this.cars)if(!t.finished){if(!t.isPlayer&&t.phys.damage>.7){this.retire(t);continue}t.phys.halt(),t.phys.steerSmooth=0,t.stuck=0,t.incident=0,t.pitService=0,t.pitPhase="none",t.pitRequest=!1,t.giveBack=null,t.phys.damage*=.25}this.playerInPit=!1,this.playerAtBox=!1,this.message="RED FLAG · RACE SUSPENDED · PICK YOUR TYRES (1-5)",this.messageTimer=8,We().impact(.6)}}tickSuspension(t){this.suspendedFor+=t;for(const e of this.cars)e.finished||e.phys.halt();this.suspendedFor>rh&&!this.resuming&&this.gridRestart()}gridRestart(){const t=this.cars.filter(n=>!n.retired&&!n.finished).sort((n,i)=>i.progress-n.progress),e=Wo(this.path,10);t.forEach((n,i)=>{const a=e[Math.min(i,e.length-1)];n.phys.reset(a.pos,a.yaw),n.hint=a.index,n.index=a.index,n.lateral=0,n.crossings=Math.max(1,n.crossings),n.restartPending=!0,n.lapStart=this.time,n.sectors=[null,null,null],n.lapTrace=[],n.history=[{t:this.time,progress:n.progress}],n.pitService=0,n.pitExit=!1,n.pitPhase="none",n.pitRequest=!1,n.stuck=0,n.incident=0,n.offTimer=0,n.offProgress=null,n.giveBack=null,n.lastPlace=0,n.yellowTime=0,n.yellowPenalised=!1,n.tyre=n.isPlayer?n.nextTyre:this.aiNextTyre(n),n.tyreWear=0,n.isPlayer||(n.nextTyre=this.aiNextTyre(n),n.pitLap=1/0),n.visual.group.position.copy(a.pos),n.visual.group.rotation.set(0,a.yaw,0)}),this.playerInPit=!1,this.playerAtBox=!1,this.updatePositions(),this.refreshTiming(),this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.phase="countdown",this.resuming=!0,this.suspendedFor=0,this.countdown=4.2,this.lightsOn=0,this.applyStartLights(),this.message="RESTART · GRID FORMATION",this.messageTimer=4}tickReliability(t,e){if(this.phase!=="racing"||t.retired||!t.ai)return;const n=(1-t.ai.reliability)*.02*(1+t.phys.damage*6)*e;Math.random()<n&&(t.phys.addDamage(1),this.message=`${t.name} · MECHANICAL FAILURE`,this.messageTimer=4,this.control.forget(t.id))}retire(t){if(t.retired)return;t.retired=!0,t.finished=!0,t.finishTime=Number.POSITIVE_INFINITY,t.phys.vel.set(0,0,0),t.phys.speed=0,t.phys.yawRate=0;const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=e.lateral>=0?1:-1,a=this.path.halfWidth+3.4;t.phys.pos.set(n.pos.x+n.right.x*i*a,n.pos.y,n.pos.z+n.right.z*i*a),t.visual.group.position.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.control.forget(t.id),this.message=t.isPlayer?"RETIRED · DNF":`${t.name} · RETIRED`,this.messageTimer=4,t.isPlayer&&(this.phase="finished",this.finishTimer=0,this.resultSent=!1,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1))}setPenalties(t){this.penaltiesEnabled=t,t||(this.player.offTimer=0)}setCollisions(t){this.collisionsEnabled=t}setSteerSensitivity(t){this.steerSensitivity=Math.max(.3,Math.min(2,t))}resolveCarCollisions(){if(!this.collisionsEnabled)return;const e=1.24*2;for(let n=0;n<this.cars.length;n++){const i=this.cars[n];if(i.finished)continue;const a=An(this.circuit.pitLane,i.index,this.path.count),r=this.carCircles(i);for(let o=n+1;o<this.cars.length;o++){const l=this.cars[o];if(l.finished)continue;const c=An(this.circuit.pitLane,l.index,this.path.count);if((a||c)&&(Math.abs(i.lateral-l.lateral)>2.2||i.pitService>0||l.pitService>0))continue;const h=6.6,d=l.phys.pos.x-i.phys.pos.x,u=l.phys.pos.z-i.phys.pos.z;if(d*d+u*u>h*h)continue;const g=this.carCircles(l);let p=0,v=0,f=0,m=0,y=0;for(const X of r)for(const G of g){const Z=G.x-X.x,$=G.z-X.z,mt=Z*Z+$*$;if(mt<1e-6)continue;const ut=Math.sqrt(mt),St=e-ut;St>p&&(p=St,v=Z/ut,f=$/ut,m=(X.x+G.x)*.5,y=(X.z+G.z)*.5)}if(p<=0)continue;const _=p*.5;i.phys.pos.x-=v*_,i.phys.pos.z-=f*_,l.phys.pos.x+=v*_,l.phys.pos.z+=f*_;const b=l.phys.vel.x-i.phys.vel.x,R=l.phys.vel.z-i.phys.vel.z,A=b*v+R*f;if(A>=0)continue;const T=-A,P=(1+.1)*T/2,z=.18,x=(m-i.phys.pos.x)*z,S=(y-i.phys.pos.z)*z,U=(m-l.phys.pos.x)*z,I=(y-l.phys.pos.z)*z;i.phys.applyImpulse(-v*P,-f*P,x,S),l.phys.applyImpulse(v*P,f*P,U,I);const H=Math.max(0,T-6)**2/4e3;i.phys.addDamage(H),l.phys.addDamage(H),T>6&&(i.shake=Math.min(1,T/22),l.shake=Math.min(1,T/22),(i.isPlayer||l.isPlayer)&&(this.player.shake=Math.min(1,.3+T/18),We().impact(Math.min(1,.2+T/20))),this.control.notifyCollision(T,i.index))}}}trackCar(t,e,n){const i=this.path.count,a=t.index,r=e,o=Nv(a,r,i);if(t.progress+=o.signed*this.path.spacing/this.path.length,o.crossedLine){if(t.restartPending)t.restartPending=!1,t.lapStart=this.time;else{if(t.crossings++,t.crossings>1){const c=this.time-t.lapStart;t.lastLap=c,t.lapTimes.push(c),(!t.bestLap||c<t.bestLap)&&(t.bestLap=c);const h=t.sectors[1]!=null?Math.max(0,c-t.sectors[1]):c;this.recordSector(t,2,h),t.isPlayer&&this.onPlayerLap(c,t)}t.lapStart=this.time,Uv(t.crossings,this.totalLaps)&&(t.finished=!0,t.finishTime=this.time+t.penalty,t.isPlayer&&(this.phase="finished",this.finishTimer=0,t.visual.group.visible=!0,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.message="CHEQUERED FLAG",this.messageTimer=6))}t.sectors=[null,null,null],t.lapTrace=[],t.traceClock=0}for(let c=0;c<2;c++)if(o.crossedSectors[c]){const h=this.time-t.lapStart,d=h-(c>0?t.sectors[c-1]??0:0);t.sectors[c]=h,d>0&&this.recordSector(t,c,d)}t.index=r,this.updatePositions()}recordSector(t,e,n){if(!Number.isFinite(n)||n<=0)return;const i=t.sectorBest[e];(i==null||n<i)&&(t.sectorBest[e]=n);const a=t.sectorWorst[e];(a==null||n>a)&&(t.sectorWorst[e]=n);const r=this.sessionSectorBest[e];(r==null||n<r)&&(this.sessionSectorBest[e]=n)}onPlayerLap(t,e){if(this.mode==="time"){const n=this.ghostTimeMs;(!n||t*1e3<n)&&e.lapTrace.length>8&&(ev(this.trackId,e.lapTrace),this.ghostTimeMs=t*1e3,this.storedGhostFrames=e.lapTrace)}e.sectors[2]=t}recordGhostTrace(t){if(this.mode!=="time"||this.phase!=="racing")return;const e=this.player;if(e.finished||(e.traceClock+=t,e.traceClock<.04))return;e.traceClock=0;const n=this.path.sample(e.index);e.lapTrace.push({t:this.time-e.lapStart,x:e.phys.pos.x,y:n.pos.y,z:e.phys.pos.z,yaw:e.phys.yaw}),e.lapTrace.length>4e3&&e.lapTrace.shift()}updateGhost(){if(!this.ghostVisual)return;const t=this.storedGhostFrames;if(!t||t.length<2||this.phase!=="racing"){this.ghostVisual.group.visible=!1;return}const e=this.time-this.player.lapStart;if(e>t[t.length-1].t+.1){this.ghostVisual.group.visible=!1;return}let n=0,i=t.length-1;for(;n<i-1;){const c=n+i>>1;t[c].t<=e?n=c:i=c}const a=t[n],r=t[i],o=Math.max(0,Math.min(1,(e-a.t)/Math.max(.001,r.t-a.t)));let l=r.yaw-a.yaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.ghostVisual.group.position.set(a.x+(r.x-a.x)*o,a.y+(r.y-a.y)*o,a.z+(r.z-a.z)*o),this.ghostVisual.group.rotation.y=a.yaw+l*o,this.ghostVisual.group.visible=!0}updateProgresses(){this.updatePositions()}updatePositions(){[...this.cars].sort((e,n)=>e.retired&&n.retired?n.progress-e.progress:e.retired?1:n.retired?-1:e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress).forEach((e,n)=>{e.position=n+1})}resetPlayer(){const t=this.player,e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=Ee.clamp(e.lateral,-this.path.halfWidth*.6,this.path.halfWidth*.6),a=new D(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i);t.phys.reset(a,Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index,t.shake=0,this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}recoverCar(t){const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=Ee.clamp(e.lateral,-this.path.halfWidth*.5,this.path.halfWidth*.5);t.phys.reset(new D(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i),Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index}hudFlagState(){var a;const t=this.control,e=this.spectating?this.viewCar:this.player;if(t.flag!=="yellow"&&t.flag!=="double-yellow")return{flag:t.flag,sector:1};if(t.neutralised)return{flag:t.flag,sector:((a=t.zones[0])==null?void 0:a.sector)??1};const n=Math.round(300/this.path.spacing),i=t.zoneAt(e.index,this.path.count)??t.zoneAt(e.index+n,this.path.count);return i?{flag:i.level,sector:i.sector}:{flag:"green",sector:1}}getHudState(){const t=this.player,e=this.spectating?this.viewCar:t,n=this.hudFlagState(),i=e.bestLap??(this.ghostTimeMs?this.ghostTimeMs/1e3:null);return{position:e.position,total:this.cars.length,lap:Math.min(this.totalLaps,Math.max(1,e.crossings)),totalLaps:this.totalLaps,lapTime:this.phase==="countdown"?0:this.time-e.lapStart,bestLap:i,lastLap:e.lastLap,speed:e.phys.speed*3.6,gear:e.phys.gear,ers:e.phys.boost,boostActive:e.phys.boostActive,countdown:this.countdown,lightsOn:this.lightsOn,phase:this.phase,offTrack:e.offTrack,penalty:e.penalty,flag:n.flag,flagSector:n.sector,redCountdown:this.phase==="suspended"?Math.max(0,rh-this.suspendedFor):0,scActive:this.scActive,scPhase:this.control.scPhase,blueFlag:this.control.isBlue(e.id),raceMessage:this.message,limitsWarning:this.phase==="racing"&&e.offTrack&&e.offTimer>.9,tow:e.phys.draft,dirtyAir:e.phys.dirtyAir,wrongWay:e.wrongWay>.55,sectors:e.sectors,sectorSplits:[0,1,2].map(a=>{const r=e.sectors[a];if(r==null)return null;const o=a>0?e.sectors[a-1]:0;return o==null?null:Math.max(0,r-o)}),sectorBest:e.sectorBest.slice(),sessionSectorBest:this.sessionSectorBest.slice(),tyre:Ae[e.tyre],nextTyre:Ae[e.nextTyre],timing:this.timing,showTiming:this.showTiming,tyreWear:e.tyreWear,stops:e.stops,pitMessage:t.pitService>0?`FITTING ${Ae[t.nextTyre].label} · ${t.pitService.toFixed(1)}`:this.playerAtBox?"STOP IN BOX":this.playerInPit?`PIT LANE · LIMITER ${Math.round(oi*3.6)}`:this.pitApproach(),pit:{inLane:this.playerInPit,atBox:this.playerAtBox,serving:t.pitService>0,box:t.pitSlot+1,toBox:this.playerInPit?Math.max(0,-Oa(t.index,this.path.count,t.pitBox)*this.path.spacing):0},cars:this.cars.map(a=>({x:a.visX,z:a.visZ,yaw:a.phys.yaw,color:a.color,isPlayer:a.isPlayer||this.spectating&&a===e})),message:this.phase==="finished"?this.player.retired?"RETIRED · DNF":this.spectating?"SPECTATING · FIELD STILL RUNNING":"CHEQUERED FLAG":this.message||(this.mode==="time"?i?`GHOST ${hn(i)}`:"NO GHOST YET":this.mode==="qualifying"?"QUALIFYING · BEST LAP SETS THE GRID":"")}}buildQualifyingResult(){var r;const t=this.player,e=Vx({name:t.name,team:t.team,number:t.number,bestLap:t.bestLap},this.path.length,this.difficulty),n=t.lapTimes.slice(),i=e.map((o,l)=>({name:o.name,team:o.team,number:o.number,isPlayer:o.isPlayer,position:l+1,laps:o.isPlayer?n.length:this.totalLaps,bestLap:o.bestLap,totalTime:o.bestLap,finished:o.bestLap!=null,penalty:0,retired:!1,disqualified:!1,lapTimes:o.isPlayer?n:[],bestSectors:o.isPlayer?t.sectorBest.slice():[null,null,null],worstSectors:o.isPlayer?t.sectorWorst.slice():[null,null,null],gridPosition:l+1,positionsGained:0,pitStops:o.isPlayer?t.pitHistory.map(c=>({...c})):[],stints:o.isPlayer?t.stints.map(c=>({tyre:c.tyre,fromLap:c.fromLap,toLap:c.toLap??Math.max(1,n.length)})):[],penalties:o.isPlayer?t.penaltyLog.map(c=>({...c})):[]})),a=((r=e[0])==null?void 0:r.bestLap)??null;return{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:i,bestLap:t.bestLap,fastestLap:a!=null?{name:e[0].name,time:a}:null,playerFinished:t.bestLap!=null,provisional:!1,earlyFinalized:!1}}buildResult(t=!0,e=!1){if(this.mode==="qualifying")return this.buildQualifyingResult();const n=this.cars.map(l=>({car:l,totalTime:l.retired?Number.POSITIVE_INFINITY:l.finished?l.finishTime:this.projectFinish(l)+l.penalty})).sort((l,c)=>l.car.retired!==c.car.retired?l.car.retired?1:-1:l.totalTime!==c.totalTime?l.totalTime-c.totalTime:c.car.progress-l.car.progress),i=new Map([...n].sort((l,c)=>{if(l.car.retired!==c.car.retired)return l.car.retired?1:-1;const h=l.totalTime-l.car.penalty,d=c.totalTime-c.car.penalty;return h!==d?h-d:c.car.progress-l.car.progress}).map(({car:l},c)=>[l,c+1])),a=n.map(({car:l,totalTime:c},h)=>({name:l.name,team:l.team,number:l.number,isPlayer:l.isPlayer,position:h+1,positionBeforePenalty:i.get(l)??h+1,laps:Math.max(0,l.crossings-1),bestLap:l.bestLap,totalTime:l.retired?null:c,finished:l.finished&&!l.retired,penalty:l.penalty,retired:l.retired,disqualified:!1,lapTimes:l.lapTimes.slice(),bestSectors:l.sectorBest.slice(),worstSectors:l.sectorWorst.slice(),gridPosition:l.gridPosition,positionsGained:l.gridPosition-(h+1),pitStops:l.pitHistory.map(d=>({...d})),stints:l.stints.map(d=>({tyre:d.tyre,fromLap:d.fromLap,toLap:d.toLap??Math.max(1,l.lapTimes.length)})),penalties:l.penaltyLog.map(d=>({...d}))}));let r=null;for(const l of this.cars)l.bestLap&&(!r||l.bestLap<r.time)&&(r={name:l.name,time:l.bestLap});const o=this.player;return t&&o.bestLap&&Q0(this.trackId,o.bestLap*1e3),{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:a,bestLap:o.bestLap,fastestLap:r,playerFinished:o.finished&&!o.retired,provisional:!t,earlyFinalized:e}}setPaused(t){We().setPaused(t)}setBriefing(t){this.briefing=t,this.acc=0,We().setPaused(t)}setStartTyre(t){this.phase==="countdown"&&(this.player.tyre=t,this.player.tyreWear=0,this.player.stints.length&&(this.player.stints[0].tyre=t))}projectFinish(t){const e=Math.max(0,this.totalLaps-t.progress)*this.path.length,n=t.lastLap?this.path.length/t.lastLap:Math.max(20,t.phys.speed);return this.time+e/Math.max(15,n)}gapTo(t,e){const n=(t.progress-e.progress)*this.path.length;if(n<=.5)return 0;const i=t.history;for(let r=i.length-1;r>0;r--){const o=i[r-1],l=i[r];if(o.progress<=e.progress&&e.progress<=l.progress){const c=(e.progress-o.progress)/Math.max(1e-9,l.progress-o.progress);return Math.max(0,this.time-(o.t+(l.t-o.t)*c))}}const a=t.lastLap?this.path.length/t.lastLap:Math.max(15,t.phys.speed);return n/Math.max(15,a)}refreshTiming(){const t=[...this.cars].sort((e,n)=>e.position-n.position);this.timing=t.map((e,n)=>{const i=n>0?t[n-1]:null;let a=null,r=0;if(i){const o=(i.progress-e.progress)*this.path.length;r=Math.max(0,Math.floor(o/this.path.length)),r||(a=this.gapTo(i,e))}return{position:e.position,name:e.name,number:e.number,isPlayer:e.isPlayer,gap:a,lapped:r,lastLap:e.lastLap,bestLap:e.bestLap,tyre:e.tyre,stops:e.stops,penalty:e.penalty,finishTime:e.finished&&!e.retired?e.finishTime:null}})}dispose(){var t,e;We().setActive(!1),this.circuit.dispose();for(const n of this.cars)n.visual.dispose();(t=this.ghostVisual)==null||t.dispose(),(e=this.rain)==null||e.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose(),this.scene.clear()}setAspect(t){this.cameraRig.setAspect(t)}}function Yx(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}class Kx{constructor(){L(this,"renderer");L(this,"input",new cv);L(this,"ui");L(this,"hud");L(this,"garage");L(this,"race",null);L(this,"livery");L(this,"settings");L(this,"graphics");L(this,"raceRules");L(this,"difficulty");L(this,"keybinds");L(this,"audioSettings");L(this,"controllerSettings");L(this,"controlsOpen",!1);L(this,"savedTracks");L(this,"selectedTrack",Ai[0]);L(this,"setupTrack",Ai[0]);L(this,"setupMode","quick");L(this,"champ",null);L(this,"raceChampRound",null);L(this,"paused",!1);L(this,"resultsOpen",!1);L(this,"briefingOpen",!1);L(this,"finishOpen",!1);L(this,"spectating",!1);L(this,"liveClock",0);L(this,"lastGridOrder",null);L(this,"qualiTargetMode","quick");L(this,"last",performance.now());L(this,"tick",t=>{const e=Math.min(.06,Math.max(1e-4,(t-this.last)/1e3));if(this.last=t,this.input.consume("KeyP")&&this.cycleResolution(),this.input.consume("KeyM")){const n=We().toggleMute()?"SOUND OFF":"SOUND ON";this.race?this.hud.toast(n):this.ui.toast(n)}this.input.consume("Escape")&&!this.controlsOpen&&(this.finishOpen||this.spectating?this.race&&this.race.fieldDone?this.endRace(!1):this.race&&this.hud.toast("FIELD STILL RUNNING · USE RESULTS TO CONFIRM EARLY FINALIZE"):this.togglePause()),this.race?(this.paused||this.race.update(e,this.input),this.hud.update(this.race.getHudState()),this.hud.tickToast(e),this.updateRaceEnd(e),this.renderer.render(this.race.scene,this.race.cameraRig.camera)):(this.garage.update(e),this.renderer.render(this.garage.scene,this.garage.camera)),this.input.endFrame(),requestAnimationFrame(this.tick)});const t=document.querySelector("#game"),e=document.querySelector("#ui"),n=document.querySelector("#hud");if(!t||!e||!n)throw new Error("Missing DOM roots");if(this.graphics=Y0(),this.renderer=new P0(t,this.graphics.res),this.applyCrt(),this.ui=new ji(e),this.hud=new qv(n),F0(i=>{this.race?this.hud.toast(i):this.ui.toast(i)}),this.input.attach(),this.livery=G0(),this.settings=V0(),this.raceRules=K0(),this.difficulty=W0(),this.keybinds=$0(),this.audioSettings=qh(),this.controllerSettings=j0(),this.input.setKeybinds(this.keybinds),this.input.setControllerSettings(this.controllerSettings),this.hud.setControls(this.keybinds),this.savedTracks=z0(),iv(this.savedTracks),this.champ=Pv(),this.champ){const i=ya(this.champ,this.livery);i!==this.champ&&(this.champ=i,Ma(this.champ))}this.garage=new ix(this.livery),this.garage.attachControls(t,()=>!this.race),this.setupTouchControls(n),this.updateAspect(),document.documentElement.dataset.res=this.graphics.res,window.addEventListener("resize",()=>{this.renderer.resize(),this.updateAspect()}),this.showHome(),requestAnimationFrame(this.tick)}updateAspect(){var e;const t=this.renderer.width/this.renderer.height;this.garage.setAspect(t),(e=this.race)==null||e.setAspect(t)}applyCrt(){var t;(t=document.querySelector("#scanlines"))==null||t.classList.toggle("hidden",!this.graphics.crt)}showSettings(){this.disposeRace(),this.ui.settings({graphics:this.graphics,audio:this.audioSettings,controller:this.controllerSettings,onChange:t=>{var n;const e=t.res!==this.graphics.res;this.graphics=t,_a(t),e&&(this.renderer.setResolution(t.res),this.updateAspect()),this.applyCrt(),(n=this.race)==null||n.setSteerSensitivity(t.steer)},onSteer:t=>{var e;this.graphics={...this.graphics,steer:t},_a(this.graphics),(e=this.race)==null||e.setSteerSensitivity(t)},onAudio:t=>{this.audioSettings={...this.audioSettings,...t},We().setVolumes(t)},onController:t=>{this.controllerSettings={...t},this.input.setControllerSettings(t),J0(t)},onBack:()=>this.showHome()})}setupTouchControls(t){if(!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0))return;const n=document.createElement("div");n.className="touch-controls",n.innerHTML=`
      <div class="touch-left">
        <button data-touch="left">◀</button>
        <button data-touch="right">▶</button>
      </div>
      <div class="touch-right">
        <button data-touch="ers">ERS</button>
        <button data-touch="handbrake">HB</button>
        <button data-touch="brake">BRAKE</button>
        <button data-touch="throttle">GO</button>
      </div>
    `,t.appendChild(n),n.querySelectorAll("[data-touch]").forEach(i=>{const a=i.dataset.touch,r=o=>l=>{l.preventDefault(),this.input.setTouch({[a]:o}),i.classList.toggle("active",o)};i.addEventListener("pointerdown",r(!0)),i.addEventListener("pointerup",r(!1)),i.addEventListener("pointercancel",r(!1)),i.addEventListener("pointerleave",r(!1))})}cycleResolution(){const t=this.renderer.cycleResolution();this.graphics={...this.graphics,res:t},document.documentElement.dataset.res=t,_a(this.graphics),this.updateAspect();const e=`RENDER ${t} PX`;this.race?this.hud.toast(e):this.ui.toast(e)}disposeRace(){this.race&&(this.race.dispose(),this.race=null),this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.controlsOpen=!1,this.briefingOpen=!1,this.finishOpen=!1,this.spectating=!1}customDefs(){return this.savedTracks.map(t=>Va(t))}showHome(){this.disposeRace(),this.ui.clear(),this.garage.setLivery(this.livery),this.ui.home({livery:this.livery,savedCount:this.savedTracks.length,onRace:()=>this.startRace(this.selectedTrack,"quick"),onCircuits:()=>this.showTracks("quick"),onTime:()=>this.showTracks("time"),onChamp:()=>this.openChampionship(),onPractice:()=>this.showTracks("practice"),onQualify:()=>this.showTracks("qualifying"),onGarage:()=>this.showGarage("home"),onDraw:()=>this.showDraw(),onSettings:()=>this.showSettings()})}showTracks(t){this.disposeRace(),this.ui.tracks({mode:t,presets:Ai,customs:this.savedTracks,onPick:e=>{this.selectedTrack=e,this.showSetup(e,t)},onBack:()=>this.showHome(),onDelete:e=>{const n=this.savedTracks.find(i=>i.id===e);n&&window.confirm(`Delete "${n.name}"?`)&&(this.savedTracks=this.savedTracks.filter(i=>i.id!==e),xa(this.savedTracks),this.showTracks(t))},onDraw:()=>this.showDraw(),onExport:()=>this.exportTracks(),onImport:e=>this.importTracks(e,t)})}showSetup(t,e){this.disposeRace(),this.setupTrack=t,this.setupMode=e,this.ui.setup({track:t,mode:e,settings:Cc(t,this.settings),difficulty:this.difficulty,livery:this.livery,bestLap:Rc(t.id),onChange:(n,i)=>{this.difficulty=i,t.builtin?this.settings={...n}:(this.settings={...this.settings,laps:n.laps,theme:n.theme,tyre:n.tyre},t.width=n.width,t.kerb=n.kerb,this.savedTracks=this.savedTracks.map(a=>a.id===t.id?{...a,width:n.width,kerb:n.kerb,updated:Date.now()}:a),xa(this.savedTracks)),wc(this.settings),q0(i)},onStart:()=>this.startRace(t,e),onBack:()=>{e==="championship"&&this.champ?this.showChampionship():this.showTracks(e)},onGarage:()=>this.showGarage("setup"),onControls:()=>this.showControls("setup"),onQualify:e==="quick"||e==="championship"?()=>this.startRace(t,"qualifying",{targetMode:e}):void 0})}startRace(t,e,n){var l;this.ui.clear(),(l=this.race)==null||l.dispose(),this.race=null,this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.setupTrack=t,this.setupMode=e,this.selectedTrack=t,e==="qualifying"&&(this.qualiTargetMode=(n==null?void 0:n.targetMode)??"quick");const i=e==="qualifying"?null:(n==null?void 0:n.gridOrder)??null;this.lastGridOrder=i,this.raceChampRound=e==="championship"&&this.champ&&(n==null?void 0:n.scoring)!==!1?this.champ.round:null;const a=Cc(t,this.settings),r=e==="time"?nv(t.id):null;this.race=new Xx({trackDef:t,settings:a,livery:this.livery,mode:e,difficulty:this.difficulty,ghostFrames:r,ghostTimeMs:Rc(t.id),penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,gridOrder:i,onPlayerFinished:c=>this.showFinishChoice(c)}),this.race.setAspect(this.renderer.width/this.renderer.height),this.race.setSteerSensitivity(this.graphics.steer),this.race.setPaused(!1),this.hud.setTrack(this.race.path,t.name,Yx(e),`${Yr[this.difficulty]} · ${Kr[a.theme]}`),this.hud.setControls(this.keybinds),this.hud.hide();const o=this.race;this.briefingOpen=!0,o.setBriefing(!0),this.ui.briefing({track:t,trackLength:o.path.length,mode:e,weather:a.theme,laps:a.laps,difficulty:this.difficulty,tyre:o.player.tyre,onTyre:c=>{this.settings={...this.settings,tyre:c},wc(this.settings),o.setStartTyre(c)},onStart:()=>{this.briefingOpen=!1,o.setBriefing(!1),this.ui.clear(),this.hud.show()},onQuit:()=>{this.briefingOpen=!1,this.showHome()}})}showFinishChoice(t){if(this.resultsOpen||this.finishOpen)return;if(t.mode==="qualifying"){this.endRace(!1);return}const e=t.standings.find(i=>i.isPlayer),n=t.standings.filter(i=>!i.finished&&!i.retired).length;this.finishOpen=!0,this.liveClock=0,this.ui.finishChoice({position:(e==null?void 0:e.position)??1,total:t.standings.length,running:n,retired:!!(e!=null&&e.retired),onSpectate:()=>{this.race&&(this.finishOpen=!1,this.spectating=!0,this.liveClock=0,this.race.startSpectate(),this.ui.spectateBar({running:this.race.liveSummary().running,onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0)}))},onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0),onMenu:()=>this.showHome()})}updateRaceEnd(t){if(!this.race||this.resultsOpen||!this.finishOpen&&!this.spectating||(this.liveClock+=t,this.liveClock<.4))return;this.liveClock=0;const e=this.race.liveSummary().running;this.ui.setFinishLive(e>0?`${e} STILL RUNNING`:"ALL CARS FINISHED",e),this.spectating&&this.race.fieldDone&&this.endRace(!1)}endRace(t=!1){!this.race||this.resultsOpen||(this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.onRaceFinish(this.race.takeResult(t)))}onRaceFinish(t){var r;this.paused=!0,this.finishOpen=!1,this.spectating=!1,(r=this.race)==null||r.setPaused(!0),this.resultsOpen=!0;let e=!1,n=!1;t.mode==="championship"&&!t.provisional&&this.raceChampRound!==null&&this.champ&&this.champ.round===this.raceChampRound&&(this.champ=ya(this.champ,this.livery),this.champ=Av(this.champ,t.standings.map(o=>({name:o.name,team:o.team,position:o.position,isPlayer:o.isPlayer,finished:o.finished,retired:o.retired,disqualified:o.disqualified}))),n=!0,Ma(this.champ)||(e=!0)),this.raceChampRound=null;const i=this.champ,a=t.mode==="qualifying"?t.standings.map(o=>o.isPlayer?qn:Li(o.name,o.team)):null;this.ui.results({result:t,championship:t.mode==="championship"&&n,roundInfo:n&&i?{round:Math.max(0,i.round-1),total:i.season.length}:void 0,drivers:n&&i?Uc(i):void 0,onRestart:()=>{t.mode==="qualifying"?this.startRace(this.setupTrack,"qualifying",{targetMode:this.qualiTargetMode}):this.startRace(this.setupTrack,this.setupMode,{scoring:t.mode==="championship"?!1:void 0,gridOrder:this.lastGridOrder??void 0})},onMenu:()=>this.showHome(),onContinue:()=>{t.mode==="qualifying"?a?this.startRace(this.setupTrack,this.qualiTargetMode,{gridOrder:a}):this.showSetup(this.setupTrack,this.qualiTargetMode):t.mode==="championship"?this.showChampionship():this.showHome()}}),e&&this.ui.toast("SAVE FAILED · CHAMPIONSHIP NOT STORED")}togglePause(){!this.race||this.resultsOpen||this.briefingOpen||(this.paused=!this.paused,this.controlsOpen=!1,this.race.setPaused(this.paused),this.paused?this.showPause():this.ui.clear())}showPause(){this.race&&this.ui.pause({penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,steer:this.graphics.steer,onSteer:t=>{var e;this.graphics={...this.graphics,steer:t},_a(this.graphics),(e=this.race)==null||e.setSteerSensitivity(t)},onPenalties:t=>{var e;this.raceRules={...this.raceRules,penalties:t},Br(this.raceRules),(e=this.race)==null||e.setPenalties(t)},onCollisions:t=>{var e;this.raceRules={...this.raceRules,collisions:t},Br(this.raceRules),(e=this.race)==null||e.setCollisions(t)},onRules:t=>{var e,n;this.raceRules={...t},Br(this.raceRules),(e=this.race)==null||e.setPenalties(t.penalties),(n=this.race)==null||n.setCollisions(t.collisions),this.showPause()},onResume:()=>this.togglePause(),onControls:()=>this.showControls("pause"),onRestart:()=>this.startRace(this.setupTrack,this.setupMode),onQuit:()=>this.showHome()})}showControls(t){this.controlsOpen=!0,this.ui.controls({keybinds:this.keybinds,onChange:e=>{this.keybinds=e,this.input.setKeybinds(e),this.hud.setControls(e),X0(e)},onBack:()=>{this.controlsOpen=!1,t==="setup"?this.showSetup(this.setupTrack,this.setupMode):this.paused?this.showPause():this.showHome()}})}showGarage(t){this.ui.garage({livery:this.livery,autoRotate:this.garage.isAutoRotating,onChange:e=>{if(this.livery=e,H0(e),this.garage.setLivery(e),this.champ){const n=ya(this.champ,e);n!==this.champ&&(this.champ=n,Ma(this.champ))}},onZoom:e=>this.garage.zoomBy(e),onAutoRotate:e=>this.garage.setAutoRotate(e),onBack:()=>{t==="setup"?this.showSetup(this.setupTrack,this.setupMode):this.showHome()}})}showDraw(){this.disposeRace(),this.ui.draw({onSave:t=>{const e=this.savedTracks.find(a=>a.id===t.id)??null,n=hv(t,this.settings,e);this.savedTracks=[...this.savedTracks.filter(a=>a.id!==n.id),n];const i=xa(this.savedTracks);this.ui.toast(i?`Saved "${n.name}"`:"SAVE FAILED · CIRCUIT NOT STORED"),this.showSetup(Va(n),"quick")},onCancel:()=>this.showTracks("quick")})}exportTracks(){const t=JSON.stringify(this.savedTracks,null,2),e=new Blob([t],{type:"application/json"}),n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download="apex-pixels-circuits.json",i.click(),URL.revokeObjectURL(n),this.ui.toast("Exported circuits JSON")}importTracks(t,e){const n=new FileReader;n.onload=()=>{try{const i=JSON.parse(String(n.result)),a=Array.isArray(i)?i:i.tracks;if(!Array.isArray(a))throw new Error("invalid");const r=[];for(const o of a){const l=Wh(o);!l||l.points.length<12||(l.id=`import-${Date.now().toString(36)}-${r.length}`,l.name=l.name||"Imported Circuit",l.width=l.width||this.settings.width,l.kerb=l.kerb||this.settings.kerb,l.updated=Date.now(),r.push(l))}if(!r.length){this.ui.toast("No valid circuits found");return}this.savedTracks=[...r,...this.savedTracks],xa(this.savedTracks),this.ui.toast(`Imported ${r.length} circuit(s)`),this.showTracks(e)}catch{this.ui.toast("Invalid JSON file")}},n.readAsText(t)}openChampionship(){if(!this.champ){this.showSeasonBuilder();return}this.showChampionship()}showSeasonBuilder(){var t;this.disposeRace(),this.ui.seasonBuilder({presets:Ai,customs:this.customDefs(),initial:((t=this.champ)==null?void 0:t.season)??Vo(this.customDefs()),onConfirm:e=>{this.champ=ya(bv(this.customDefs(),this.livery,e),this.livery),Ma(this.champ),this.showChampionship()},onCancel:()=>{this.champ?this.showChampionship():this.showHome()}})}showChampionship(){this.disposeRace();const t=this.champ;if(!t){this.showHome();return}this.garage.setLivery(this.livery);const e=t.complete?null:t.season[t.round]??null;this.ui.championship({state:t,drivers:Uc(t),constructors:wv(t),nextTrack:e,complete:t.complete,onStart:()=>{e&&this.showSetup(e,"championship")},onReset:()=>{window.confirm("Start a brand new season? Current standings will be erased.")&&this.showSeasonBuilder()},onBack:()=>this.showHome()})}}new Kx;
