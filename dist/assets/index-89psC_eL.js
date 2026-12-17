(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const qs={res:"426x240",crt:!0,steer:1},Qa={penalties:!0,collisions:!0},ui={master:.8,engine:.8,environment:.7,effects:.8,muted:!1},Rs={enabled:!0,deadzone:.14,sensitivity:1},Wo={throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",handbrake:"ShiftLeft",ers:"Space"},Jn={teamName:"Pixel Racing",driverName:"YOU",number:"07",primary:"#e63b2e",secondary:"#101018",accent:"#ffd447",pattern:"stripes"},Gn={width:18,kerb:"redwhite",laps:3,theme:"daylight",tyre:"medium",grid:10},$r={rookie:"ROOKIE",pro:"PRO",ace:"ACE"},Xr={daylight:"DAYLIGHT GP",sunset:"SUNSET DESERT",night:"NIGHT STREET",wet:"WET RAIN"},xl={redwhite:"RED / WHITE",bluewhite:"BLUE / WHITE",yellowblack:"YELLOW / BLACK"},ed={stripes:"CLASSIC STRIPES",swoop:"SIDEPOD SWOOP",twotone:"TWO-TONE SPLIT",block:"RETRO BLOCK"};const qo="169",nd=0,_l=1,id=2,ah=1,sd=2,zn=3,li=0,je=1,Pe=2,oi=0,ji=1,yl=2,Ml=3,Sl=4,ad=5,Mi=100,rd=101,od=102,ld=103,cd=104,hd=200,dd=201,ud=202,fd=203,Yr=204,Kr=205,pd=206,md=207,gd=208,vd=209,xd=210,_d=211,yd=212,Md=213,Sd=214,Zr=0,jr=1,Jr=2,es=3,Qr=4,to=5,eo=6,no=7,$o=0,Ed=1,bd=2,Vn=0,Td=1,Ad=2,wd=3,Rd=4,Cd=5,Ld=6,Pd=7,rh=300,ns=301,is=302,io=303,so=304,Wa=306,Us=1e3,Rn=1001,ao=1002,Ae=1003,Id=1004,$s=1005,yn=1006,tr=1007,Ei=1008,qn=1009,oh=1010,lh=1011,Os=1012,Xo=1013,Ri=1014,Cn=1015,ks=1016,Yo=1017,Ko=1018,ss=1020,ch=35902,hh=1021,dh=1022,Sn=1023,uh=1024,fh=1025,Ji=1026,as=1027,Zo=1028,jo=1029,ph=1030,Jo=1031,Qo=1033,ba=33776,Ta=33777,Aa=33778,wa=33779,ro=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,go=37810,vo=37811,xo=37812,_o=37813,yo=37814,Mo=37815,So=37816,Eo=37817,bo=37818,To=37819,Ao=37820,wo=37821,Ra=36492,Ro=36494,Co=36495,mh=36283,Lo=36284,Po=36285,Io=36286,Dd=3200,Nd=3201,gh=0,Ud=1,ai="",hn="srgb",$n="srgb-linear",tl="display-p3",qa="display-p3-linear",Ua="linear",_e="srgb",Oa="rec709",Fa="p3",Ii=7680,El=519,Od=512,Fd=513,kd=514,vh=515,Bd=516,zd=517,Gd=518,Hd=519,bl=35044,Tl="300 es",Hn=2e3,ka=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Al=1234567;const Ls=Math.PI/180,Fs=180/Math.PI;function ls(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Be(s,t,e){return Math.max(t,Math.min(e,s))}function el(s,t){return(s%t+t)%t}function Vd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Wd(s,t,e){return s!==t?(e-s)/(t-s):0}function Ps(s,t,e){return(1-e)*s+e*t}function qd(s,t,e,n){return Ps(s,t,1-Math.exp(-e*n))}function $d(s,t=1){return t-Math.abs(el(s,t*2)-t)}function Xd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Yd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Kd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Zd(s,t){return s+Math.random()*(t-s)}function jd(s){return s*(.5-Math.random())}function Jd(s){s!==void 0&&(Al=s);let t=Al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qd(s){return s*Ls}function tu(s){return s*Fs}function eu(s){return(s&s-1)===0&&s!==0}function nu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function iu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function su(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),d=r((t+n)/2),h=a((t-n)/2),u=r((t-n)/2),p=a((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(o*d,l*h,l*u,o*c);break;case"YZY":s.set(l*u,o*d,l*h,o*c);break;case"ZXZ":s.set(l*h,l*u,o*d,o*c);break;case"XZX":s.set(o*d,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*d,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Se={DEG2RAD:Ls,RAD2DEG:Fs,generateUUID:ls,clamp:Be,euclideanModulo:el,mapLinear:Vd,inverseLerp:Wd,lerp:Ps,damp:qd,pingpong:$d,smoothstep:Xd,smootherstep:Yd,randInt:Kd,randFloat:Zd,randFloatSpread:jd,seededRandom:Jd,degToRad:Qd,radToDeg:tu,isPowerOfTwo:eu,ceilPowerOfTwo:nu,floorPowerOfTwo:iu,setQuaternionFromProperEuler:su,normalize:Ke,denormalize:Yi};class ee{constructor(t=0,e=0){ee.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,i,a,r,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],g=n[8],v=i[0],f=i[3],m=i[6],y=i[1],_=i[4],S=i[7],R=i[2],w=i[5],T=i[8];return a[0]=r*v+o*y+l*R,a[3]=r*f+o*_+l*w,a[6]=r*m+o*S+l*T,a[1]=c*v+d*y+h*R,a[4]=c*f+d*_+h*w,a[7]=c*m+d*S+h*T,a[2]=u*v+p*y+g*R,a[5]=u*f+p*_+g*w,a[8]=u*m+p*S+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*r-o*c,u=o*l-d*a,p=c*a-r*l,g=e*h+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(i*c-d*n)*v,t[2]=(o*n-i*r)*v,t[3]=u*v,t[4]=(d*e-i*l)*v,t[5]=(i*a-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(er.makeScale(t,e)),this}rotate(t){return this.premultiply(er.makeRotation(-t)),this}translate(t,e){return this.premultiply(er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const er=new Zt;function xh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ba(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function au(){const s=Ba("canvas");return s.style.display="block",s}const wl={};function Ca(s){s in wl||(wl[s]=!0,console.warn(s))}function ru(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function ou(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Rl=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Cl=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_s={[$n]:{transfer:Ua,primaries:Oa,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[hn]:{transfer:_e,primaries:Oa,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[qa]:{transfer:Ua,primaries:Fa,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Cl),fromReference:s=>s.applyMatrix3(Rl)},[tl]:{transfer:_e,primaries:Fa,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Cl),fromReference:s=>s.applyMatrix3(Rl).convertLinearToSRGB()}},cu=new Set([$n,qa]),le={enabled:!0,_workingColorSpace:$n,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!cu.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=_s[t].toReference,i=_s[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return _s[s].primaries},getTransfer:function(s){return s===ai?Ua:_s[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(_s[t].luminanceCoefficients)}};function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Di;class hu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Ba("canvas")),Di.width=t.width,Di.height=t.height;const n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ba("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Qi(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let du=0;class _h{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(ir(i[r].image)):a.push(ir(i[r]))}else a=ir(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function ir(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uu=0;class We extends os{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Rn,i=Rn,a=yn,r=Ei,o=Sn,l=qn,c=We.DEFAULT_ANISOTROPY,d=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=ls(),this.name="",this.source=new _h(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=rh;We.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,S=(p+1)/2,R=(m+1)/2,w=(d+u)/4,T=(h+v)/4,L=(g+f)/4;return _>S&&_>R?_<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(_),i=w/n,a=T/n):S>R?S<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(S),n=w/i,a=L/i):R<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(R),n=T/a,i=L/a),this.set(n,i,a,e),this}let y=Math.sqrt((f-g)*(f-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fu extends os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new _h(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends fu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yh extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pu extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=a[r+0],p=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==u||c!==p||d!==g){let f=1-o;const m=l*u+c*p+d*g+h*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const R=Math.sqrt(_),w=Math.atan2(R,m*y);f=Math.sin(f*w)/R,o=Math.sin(o*w)/R}const S=o*y;if(l=l*f+u*S,c=c*f+p*S,d=d*f+g*S,h=h*f+v*S,f===1-o){const R=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=R,c*=R,d*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=a[r],u=a[r+1],p=a[r+2],g=a[r+3];return t[e]=o*g+d*h+l*p-c*u,t[e+1]=l*g+d*u+c*h-o*p,t[e+2]=c*g+d*p+o*u-l*h,t[e+3]=d*g-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),h=o(a/2),u=l(n/2),p=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+i*c-a*l,this._y=i*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-i*o,this._w=r*d-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),d=2*(o*e-a*i),h=2*(a*n-r*e);return this.x=e+l*c+r*h-o*d,this.y=n+l*d+o*c-a*h,this.z=i+l*h+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sr.copy(this).projectOnVector(t),this.sub(sr)}reflect(t){return this.sub(sr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sr=new P,Ll=new Bs;class Li{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,gn):gn.fromBufferAttribute(a,r),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),Ys.subVectors(this.max,ys),Ni.subVectors(t.a,ys),Ui.subVectors(t.b,ys),Oi.subVectors(t.c,ys),Qn.subVectors(Ui,Ni),ti.subVectors(Oi,Ui),fi.subVectors(Ni,Oi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-fi.z,fi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,fi.z,0,-fi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-fi.y,fi.x,0];return!ar(e,Ni,Ui,Oi,Ys)||(e=[1,0,0,0,1,0,0,0,1],!ar(e,Ni,Ui,Oi,Ys))?!1:(Ks.crossVectors(Qn,ti),e=[Ks.x,Ks.y,Ks.z],ar(e,Ni,Ui,Oi,Ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Nn=[new P,new P,new P,new P,new P,new P,new P,new P],gn=new P,Xs=new Li,Ni=new P,Ui=new P,Oi=new P,Qn=new P,ti=new P,fi=new P,ys=new P,Ys=new P,Ks=new P,pi=new P;function ar(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){pi.fromArray(s,a);const o=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),d=n.dot(pi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const mu=new Li,Ms=new P,rr=new P;class cs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mu.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(rr)),this.expandByPoint(Ms.copy(t.center).sub(rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new P,or=new P,Zs=new P,ei=new P,lr=new P,js=new P,cr=new P;class Mh{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){or.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(or);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Zs),o=ei.dot(this.direction),l=-ei.dot(Zs),c=ei.lengthSq(),d=Math.abs(1-r*r);let h,u,p,g;if(d>0)if(h=r*l-o,u=r*o-l,g=a*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,p=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(or).addScaledVector(Zs,u),p}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),i=Un.dot(Un)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,i,a){lr.subVectors(e,t),js.subVectors(n,t),cr.crossVectors(lr,js);let r=this.direction.dot(cr),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ei.subVectors(this.origin,t);const l=o*this.direction.dot(js.crossVectors(ei,js));if(l<0)return null;const c=o*this.direction.dot(lr.cross(ei));if(c<0||l+c>r)return null;const d=-o*ei.dot(cr);return d<0?null:this.at(d/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,a,r,o,l,c,d,h,u,p,g,v,f){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,d,h,u,p,g,v,f)}set(t,e,n,i,a,r,o,l,c,d,h,u,p,g,v,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Fi.setFromMatrixColumn(t,0).length(),a=1/Fi.setFromMatrixColumn(t,1).length(),r=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=r*d,p=r*h,g=o*d,v=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,p=l*h,g=c*d,v=c*h;e[0]=u+v*o,e[4]=g*o-p,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,p=l*h,g=c*d,v=c*h;e[0]=u-v*o,e[4]=-r*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*d,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,p=r*h,g=o*d,v=o*h;e[0]=l*d,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=v-u*h,e[8]=g*h+p,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+v,e[5]=r*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gu,t,vu)}lookAt(t,e,n){const i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ni.crossVectors(n,sn),ni.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ni.crossVectors(n,sn)),ni.normalize(),Js.crossVectors(sn,ni),i[0]=ni.x,i[4]=Js.x,i[8]=sn.x,i[1]=ni.y,i[5]=Js.y,i[9]=sn.y,i[2]=ni.z,i[6]=Js.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],g=n[2],v=n[6],f=n[10],m=n[14],y=n[3],_=n[7],S=n[11],R=n[15],w=i[0],T=i[4],L=i[8],$=i[12],x=i[1],E=i[5],O=i[9],I=i[13],V=i[2],Y=i[6],B=i[10],Z=i[14],q=i[3],ft=i[7],ht=i[11],yt=i[15];return a[0]=r*w+o*x+l*V+c*q,a[4]=r*T+o*E+l*Y+c*ft,a[8]=r*L+o*O+l*B+c*ht,a[12]=r*$+o*I+l*Z+c*yt,a[1]=d*w+h*x+u*V+p*q,a[5]=d*T+h*E+u*Y+p*ft,a[9]=d*L+h*O+u*B+p*ht,a[13]=d*$+h*I+u*Z+p*yt,a[2]=g*w+v*x+f*V+m*q,a[6]=g*T+v*E+f*Y+m*ft,a[10]=g*L+v*O+f*B+m*ht,a[14]=g*$+v*I+f*Z+m*yt,a[3]=y*w+_*x+S*V+R*q,a[7]=y*T+_*E+S*Y+R*ft,a[11]=y*L+_*O+S*B+R*ht,a[15]=y*$+_*I+S*Z+R*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],g=t[3],v=t[7],f=t[11],m=t[15];return g*(+a*l*h-i*c*h-a*o*u+n*c*u+i*o*p-n*l*p)+v*(+e*l*p-e*c*u+a*r*u-i*r*p+i*c*d-a*l*d)+f*(+e*c*h-e*o*p-a*r*h+n*r*p+a*o*d-n*c*d)+m*(-i*o*d-e*l*h+e*o*u+i*r*h-n*r*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],g=t[12],v=t[13],f=t[14],m=t[15],y=h*f*c-v*u*c+v*l*p-o*f*p-h*l*m+o*u*m,_=g*u*c-d*f*c-g*l*p+r*f*p+d*l*m-r*u*m,S=d*v*c-g*h*c+g*o*p-r*v*p-d*o*m+r*h*m,R=g*h*l-d*v*l-g*o*u+r*v*u+d*o*f-r*h*f,w=e*y+n*_+i*S+a*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=y*T,t[1]=(v*u*a-h*f*a-v*i*p+n*f*p+h*i*m-n*u*m)*T,t[2]=(o*f*a-v*l*a+v*i*c-n*f*c-o*i*m+n*l*m)*T,t[3]=(h*l*a-o*u*a-h*i*c+n*u*c+o*i*p-n*l*p)*T,t[4]=_*T,t[5]=(d*f*a-g*u*a+g*i*p-e*f*p-d*i*m+e*u*m)*T,t[6]=(g*l*a-r*f*a-g*i*c+e*f*c+r*i*m-e*l*m)*T,t[7]=(r*u*a-d*l*a+d*i*c-e*u*c-r*i*p+e*l*p)*T,t[8]=S*T,t[9]=(g*h*a-d*v*a-g*n*p+e*v*p+d*n*m-e*h*m)*T,t[10]=(r*v*a-g*o*a+g*n*c-e*v*c-r*n*m+e*o*m)*T,t[11]=(d*o*a-r*h*a-d*n*c+e*h*c+r*n*p-e*o*p)*T,t[12]=R*T,t[13]=(d*v*i-g*h*i+g*n*u-e*v*u-d*n*f+e*h*f)*T,t[14]=(g*o*i-r*v*i-g*n*l+e*v*l+r*n*f-e*o*f)*T,t[15]=(r*h*i-d*o*i+d*n*l-e*h*l-r*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*r,0,c*l-i*o,d*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,h=o+o,u=a*c,p=a*d,g=a*h,v=r*d,f=r*h,m=o*h,y=l*c,_=l*d,S=l*h,R=n.x,w=n.y,T=n.z;return i[0]=(1-(v+m))*R,i[1]=(p+S)*R,i[2]=(g-_)*R,i[3]=0,i[4]=(p-S)*w,i[5]=(1-(u+m))*w,i[6]=(f+y)*w,i[7]=0,i[8]=(g+_)*T,i[9]=(f-y)*T,i[10]=(1-(u+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=Fi.set(i[0],i[1],i[2]).length();const r=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],vn.copy(this);const c=1/a,d=1/r,h=1/o;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=d,vn.elements[5]*=d,vn.elements[6]*=d,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,e.setFromRotationMatrix(vn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=Hn){const l=this.elements,c=2*a/(e-t),d=2*a/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let p,g;if(o===Hn)p=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===ka)p=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=Hn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(r-a),u=(e+t)*c,p=(n+i)*d;let g,v;if(o===Hn)g=(r+a)*h,v=-2*h;else if(o===ka)g=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new P,vn=new pe,gu=new P(0,0,0),vu=new P(1,1,1),ni=new P,Js=new P,sn=new P,Pl=new pe,Il=new Bs;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Sh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xu=0;const Dl=new P,ki=new Bs,On=new pe,Qs=new P,Ss=new P,_u=new P,yu=new Bs,Nl=new P(1,0,0),Ul=new P(0,1,0),Ol=new P(0,0,1),Fl={type:"added"},Mu={type:"removed"},Bi={type:"childadded",child:null},hr={type:"childremoved",child:null};class we extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new P,e=new Pn,n=new Bs,i=new P(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Zt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Nl,t)}rotateY(t){return this.rotateOnAxis(Ul,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,e){return Dl.copy(t).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nl,t)}translateY(t){return this.translateOnAxis(Ul,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ss,Qs,this.up):On.lookAt(Qs,Ss,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(On),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mu),hr.child=t,this.dispatchEvent(hr),hr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,_u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}we.DEFAULT_UP=new P(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new P,Fn=new P,dr=new P,kn=new P,zi=new P,Gi=new P,kl=new P,ur=new P,fr=new P,pr=new P,mr=new fe,gr=new fe,vr=new fe;class Mn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){xn.subVectors(i,e),Fn.subVectors(n,e),dr.subVectors(t,e);const r=xn.dot(xn),o=xn.dot(Fn),l=xn.dot(dr),c=Fn.dot(Fn),d=Fn.dot(dr),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,p=(c*l-o*d)*u,g=(r*d-o*l)*u;return a.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,kn.x),l.addScaledVector(r,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return mr.setScalar(0),gr.setScalar(0),vr.setScalar(0),mr.fromBufferAttribute(t,e),gr.fromBufferAttribute(t,n),vr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(mr,a.x),r.addScaledVector(gr,a.y),r.addScaledVector(vr,a.z),r}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),Fn.subVectors(t,e),xn.cross(Fn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),xn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;zi.subVectors(i,n),Gi.subVectors(a,n),ur.subVectors(t,n);const l=zi.dot(ur),c=Gi.dot(ur);if(l<=0&&c<=0)return e.copy(n);fr.subVectors(t,i);const d=zi.dot(fr),h=Gi.dot(fr);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(zi,r);pr.subVectors(t,a);const p=zi.dot(pr),g=Gi.dot(pr);if(g>=0&&p<=g)return e.copy(a);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gi,o);const f=d*g-p*h;if(f<=0&&h-d>=0&&p-g>=0)return kl.subVectors(a,i),o=(h-d)/(h-d+(p-g)),e.copy(i).addScaledVector(kl,o);const m=1/(f+v+u);return r=v*m,o=u*m,e.copy(n).addScaledVector(zi,r).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ta={h:0,s:0,l:0};function xr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=el(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=xr(r,a,t+1/3),this.g=xr(r,a,t),this.b=xr(r,a,t-1/3)}return le.toWorkingColorSpace(this,i),this}setStyle(t,e=hn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return le.fromWorkingColorSpace(He.copy(this),t),Math.round(Be(He.r*255,0,255))*65536+Math.round(Be(He.g*255,0,255))*256+Math.round(Be(He.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(He.copy(this),e);const n=He.r,i=He.g,a=He.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-a)/h+(i<a?6:0);break;case i:l=(a-n)/h+2;break;case a:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=hn){le.fromWorkingColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(ta);const n=Ps(ii.h,ta.h,e),i=Ps(ii.s,ta.s,e),a=Ps(ii.l,ta.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new qt;qt.NAMES=Eh;let Su=0;class hs extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=ji,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=Kr,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oe extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new P,ea=new ee;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array),a=Ke(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bl&&(t.usage=this.usage),t}}class bh extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Th extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Re extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Eu=0;const on=new pe,_r=new we,Hi=new P,an=new Li,Es=new Li,Ue=new P;class en extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xh(t)?Th:bh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Zt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return _r.lookAt(t),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const a=t[n];e.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Re(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];an.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(an.min,Es.min),an.expandByPoint(Ue),Ue.addVectors(an.max,Es.max),an.expandByPoint(Ue)):(an.expandByPoint(Es.min),an.expandByPoint(Es.max))}an.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Ue.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ue.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),Ue.add(Hi)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;const c=new P,d=new P,h=new P,u=new ee,p=new ee,g=new ee,v=new P,f=new P;function m(L,$,x){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,$),h.fromBufferAttribute(n,x),u.fromBufferAttribute(a,L),p.fromBufferAttribute(a,$),g.fromBufferAttribute(a,x),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(E),f.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(E),o[L].add(v),o[$].add(v),o[x].add(v),l[L].add(f),l[$].add(f),l[x].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,$=y.length;L<$;++L){const x=y[L],E=x.start,O=x.count;for(let I=E,V=E+O;I<V;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new P,S=new P,R=new P,w=new P;function T(L){R.fromBufferAttribute(i,L),w.copy(R);const $=o[L];_.copy($),_.sub(R.multiplyScalar(R.dot($))).normalize(),S.crossVectors(w,$);const E=S.dot(l[L])<0?-1:1;r.setXYZW(L,_.x,_.y,_.z,E)}for(let L=0,$=y.length;L<$;++L){const x=y[L],E=x.start,O=x.count;for(let I=E,V=E+O;I<V;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new P,a=new P,r=new P,o=new P,l=new P,c=new P,d=new P,h=new P;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),f=t.getX(u+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,f),d.subVectors(r,a),h.subVectors(i,a),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),h.subVectors(i,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*d;for(let m=0;m<d;m++)u[g++]=c[p++]}return new un(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new en,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(i[l]=d,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bl=new pe,mi=new Mh,na=new cs,zl=new P,ia=new P,sa=new P,aa=new P,yr=new P,ra=new P,Gl=new P,oa=new P;class ct extends we{constructor(t=new en,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){ra.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],h=a[l];d!==0&&(yr.fromBufferAttribute(h,t),r?ra.addScaledVector(yr,d):ra.addScaledVector(yr.sub(e),d))}e.add(ra)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(a),mi.copy(t.ray).recast(t.near),!(na.containsPoint(mi.origin)===!1&&(mi.intersectSphere(na,zl)===null||mi.origin.distanceToSquared(zl)>(t.far-t.near)**2))&&(Bl.copy(a).invert(),mi.copy(t.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const f=u[g],m=r[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=y,R=_;S<R;S+=3){const w=o.getX(S),T=o.getX(S+1),L=o.getX(S+2);i=la(this,m,t,n,c,d,h,w,T,L),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){const y=o.getX(f),_=o.getX(f+1),S=o.getX(f+2);i=la(this,r,t,n,c,d,h,y,_,S),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const f=u[g],m=r[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=y,R=_;S<R;S+=3){const w=S,T=S+1,L=S+2;i=la(this,m,t,n,c,d,h,w,T,L),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){const y=f,_=f+1,S=f+2;i=la(this,r,t,n,c,d,h,y,_,S),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}}function bu(s,t,e,n,i,a,r,o){let l;if(t.side===je?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===li,o),l===null)return null;oa.copy(o),oa.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:s}}function la(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,ia),s.getVertexPosition(l,sa),s.getVertexPosition(c,aa);const d=bu(s,t,e,n,ia,sa,aa,Gl);if(d){const h=new P;Mn.getBarycoord(Gl,ia,sa,aa,h),i&&(d.uv=Mn.getInterpolatedAttribute(i,o,l,c,h,new ee)),a&&(d.uv1=Mn.getInterpolatedAttribute(a,o,l,c,h,new ee)),r&&(d.normal=Mn.getInterpolatedAttribute(r,o,l,c,h,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};Mn.getNormal(ia,sa,aa,u.normal),d.face=u,d.barycoord=h}return d}class Ot extends en{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(h,2));function g(v,f,m,y,_,S,R,w,T,L,$){const x=S/T,E=R/L,O=S/2,I=R/2,V=w/2,Y=T+1,B=L+1;let Z=0,q=0;const ft=new P;for(let ht=0;ht<B;ht++){const yt=ht*E-I;for(let pt=0;pt<Y;pt++){const $t=pt*x-O;ft[v]=$t*y,ft[f]=yt*_,ft[m]=V,c.push(ft.x,ft.y,ft.z),ft[v]=0,ft[f]=0,ft[m]=w>0?1:-1,d.push(ft.x,ft.y,ft.z),h.push(pt/T),h.push(1-ht/L),Z+=1}}for(let ht=0;ht<L;ht++)for(let yt=0;yt<T;yt++){const pt=u+yt+Y*ht,$t=u+yt+Y*(ht+1),G=u+(yt+1)+Y*(ht+1),tt=u+(yt+1)+Y*ht;l.push(pt,$t,tt),l.push($t,G,tt),q+=6}o.addGroup(p,q,$),p+=q,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){const t={};for(let e=0;e<s.length;e++){const n=rs(s[e]);for(const i in n)t[i]=n[i]}return t}function Tu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ah(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Au={clone:rs,merge:Ze};var wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wh extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new P,Hl=new ee,Vl=new ee;class tn extends wh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Hl,Vl),e.subVectors(Vl,Hl)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Wi=1;class Cu extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(Vi,Wi,t,e);i.layers=this.layers,this.add(i);const a=new tn(Vi,Wi,t,e);a.layers=this.layers,this.add(a);const r=new tn(Vi,Wi,t,e);r.layers=this.layers,this.add(r);const o=new tn(Vi,Wi,t,e);o.layers=this.layers,this.add(o);const l=new tn(Vi,Wi,t,e);l.layers=this.layers,this.add(l);const c=new tn(Vi,Wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rh extends We{constructor(t,e,n,i,a,r,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,i,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lu extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ot(5,5,5),a=new hi({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:oi});a.uniforms.tEquirect.value=e;const r=new ct(i,a),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=yn),new Cu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const Mr=new P,Pu=new P,Iu=new Zt;class _i{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Mr.subVectors(n,e).cross(Pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Iu.getNormalMatrix(t),i=this.coplanarPoint(Mr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new cs,ca=new P;class nl{constructor(t=new _i,e=new _i,n=new _i,i=new _i,a=new _i,r=new _i){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],p=i[8],g=i[9],v=i[10],f=i[11],m=i[12],y=i[13],_=i[14],S=i[15];if(n[0].setComponents(l-a,u-c,f-p,S-m).normalize(),n[1].setComponents(l+a,u+c,f+p,S+m).normalize(),n[2].setComponents(l+r,u+d,f+g,S+y).normalize(),n[3].setComponents(l-r,u-d,f-g,S-y).normalize(),n[4].setComponents(l-o,u-h,f-v,S-_).normalize(),e===Hn)n[5].setComponents(l+o,u+h,f+v,S+_).normalize();else if(e===ka)n[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ca.x=i.normal.x>0?t.max.x:t.min.x,ca.y=i.normal.y>0?t.max.y:t.min.y,ca.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ch(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Du(s){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class Ie extends en{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,h=t/o,u=e/l,p=[],g=[],v=[],f=[];for(let m=0;m<d;m++){const y=m*u-r;for(let _=0;_<c;_++){const S=_*h-a;g.push(S,-y,0),v.push(0,0,1),f.push(_/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const _=y+c*m,S=y+c*(m+1),R=y+1+c*(m+1),w=y+1+c*m;p.push(_,S,w),p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.width,t.height,t.widthSegments,t.heightSegments)}}var Nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uu=`#ifdef USE_ALPHAHASH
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
#endif`,Ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,Gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xu=`#ifdef USE_IRIDESCENCE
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
#endif`,Yu=`#ifdef USE_BUMPMAP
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
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",uf=`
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
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Df=`struct PhysicalMaterial {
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
}`,Nf=`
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ff=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
}`,Hp=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,nm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,om=`#define TOON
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
}`,lm=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Nu,alphahash_pars_fragment:Uu,alphamap_fragment:Ou,alphamap_pars_fragment:Fu,alphatest_fragment:ku,alphatest_pars_fragment:Bu,aomap_fragment:zu,aomap_pars_fragment:Gu,batching_pars_vertex:Hu,batching_vertex:Vu,begin_vertex:Wu,beginnormal_vertex:qu,bsdfs:$u,iridescence_fragment:Xu,bumpmap_pars_fragment:Yu,clipping_planes_fragment:Ku,clipping_planes_pars_fragment:Zu,clipping_planes_pars_vertex:ju,clipping_planes_vertex:Ju,color_fragment:Qu,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,cube_uv_reflection_fragment:af,defaultnormal_vertex:rf,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:df,colorspace_pars_fragment:uf,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:wf,envmap_vertex:vf,fog_vertex:xf,fog_pars_vertex:_f,fog_fragment:yf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:Ef,lights_lambert_fragment:bf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:Rf,lights_toon_pars_fragment:Cf,lights_phong_fragment:Lf,lights_phong_pars_fragment:Pf,lights_physical_fragment:If,lights_physical_pars_fragment:Df,lights_fragment_begin:Nf,lights_fragment_maps:Uf,lights_fragment_end:Of,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:zf,map_fragment:Gf,map_pars_fragment:Hf,map_particle_fragment:Vf,map_particle_pars_fragment:Wf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Xf,morphcolor_vertex:Yf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Zf,morphtarget_vertex:jf,normal_fragment_begin:Jf,normal_fragment_maps:Qf,normal_pars_fragment:tp,normal_pars_vertex:ep,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:rp,iridescence_pars_fragment:op,opaque_fragment:lp,packing:cp,premultiplied_alpha_fragment:hp,project_vertex:dp,dithering_fragment:up,dithering_pars_fragment:fp,roughnessmap_fragment:pp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:vp,shadowmap_vertex:xp,shadowmask_pars_fragment:_p,skinbase_vertex:yp,skinning_pars_vertex:Mp,skinning_vertex:Sp,skinnormal_vertex:Ep,specularmap_fragment:bp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ap,tonemapping_pars_fragment:wp,transmission_fragment:Rp,transmission_pars_fragment:Cp,uv_pars_fragment:Lp,uv_pars_vertex:Pp,uv_vertex:Ip,worldpos_vertex:Dp,background_vert:Np,background_frag:Up,backgroundCube_vert:Op,backgroundCube_frag:Fp,cube_vert:kp,cube_frag:Bp,depth_vert:zp,depth_frag:Gp,distanceRGBA_vert:Hp,distanceRGBA_frag:Vp,equirect_vert:Wp,equirect_frag:qp,linedashed_vert:$p,linedashed_frag:Xp,meshbasic_vert:Yp,meshbasic_frag:Kp,meshlambert_vert:Zp,meshlambert_frag:jp,meshmatcap_vert:Jp,meshmatcap_frag:Qp,meshnormal_vert:tm,meshnormal_frag:em,meshphong_vert:nm,meshphong_frag:im,meshphysical_vert:sm,meshphysical_frag:am,meshtoon_vert:rm,meshtoon_frag:om,points_vert:lm,points_frag:cm,shadow_vert:hm,shadow_frag:dm,sprite_vert:um,sprite_frag:fm},mt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},An={basic:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Ze([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Ze([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Ze([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Ze([mt.points,mt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Ze([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Ze([mt.common,mt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Ze([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Ze([mt.sprite,mt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Ze([mt.common,mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Ze([mt.lights,mt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};An.physical={uniforms:Ze([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const ha={r:0,b:0,g:0},vi=new Pn,pm=new pe;function mm(s,t,e,n,i,a,r){const o=new qt(0);let l=a===!0?0:1,c,d,h=null,u=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const S=g(y);S===null?m(o,l):S&&S.isColor&&(m(S,1),_=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(y,_){const S=g(_);S&&(S.isCubeTexture||S.mapping===Wa)?(d===void 0&&(d=new ct(new Ot(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:rs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),vi.copy(_.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(vi)),d.material.toneMapped=le.getTransfer(S.colorSpace)!==_e,(h!==S||u!==S.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=S,u=S.version,p=s.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ct(new Ie(2,2),new hi({name:"BackgroundMaterial",uniforms:rs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(S.colorSpace)!==_e,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(ha,Ah(s)),n.buffers.color.setClear(ha.r,ha.g,ha.b,_,r)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:v,addToRenderList:f}}function gm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(x,E,O,I,V){let Y=!1;const B=h(I,O,E);a!==B&&(a=B,c(a.object)),Y=p(x,I,O,V),Y&&g(x,I,O,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,S(x,E,O,I),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function d(x){return s.deleteVertexArray(x)}function h(x,E,O){const I=O.wireframe===!0;let V=n[x.id];V===void 0&&(V={},n[x.id]=V);let Y=V[E.id];Y===void 0&&(Y={},V[E.id]=Y);let B=Y[I];return B===void 0&&(B=u(l()),Y[I]=B),B}function u(x){const E=[],O=[],I=[];for(let V=0;V<e;V++)E[V]=0,O[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:O,attributeDivisors:I,object:x,attributes:{},index:null}}function p(x,E,O,I){const V=a.attributes,Y=E.attributes;let B=0;const Z=O.getAttributes();for(const q in Z)if(Z[q].location>=0){const ht=V[q];let yt=Y[q];if(yt===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(yt=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(yt=x.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;B++}return a.attributesNum!==B||a.index!==I}function g(x,E,O,I){const V={},Y=E.attributes;let B=0;const Z=O.getAttributes();for(const q in Z)if(Z[q].location>=0){let ht=Y[q];ht===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor));const yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),V[q]=yt,B++}a.attributes=V,a.attributesNum=B,a.index=I}function v(){const x=a.newAttributes;for(let E=0,O=x.length;E<O;E++)x[E]=0}function f(x){m(x,0)}function m(x,E){const O=a.newAttributes,I=a.enabledAttributes,V=a.attributeDivisors;O[x]=1,I[x]===0&&(s.enableVertexAttribArray(x),I[x]=1),V[x]!==E&&(s.vertexAttribDivisor(x,E),V[x]=E)}function y(){const x=a.newAttributes,E=a.enabledAttributes;for(let O=0,I=E.length;O<I;O++)E[O]!==x[O]&&(s.disableVertexAttribArray(O),E[O]=0)}function _(x,E,O,I,V,Y,B){B===!0?s.vertexAttribIPointer(x,E,O,V,Y):s.vertexAttribPointer(x,E,O,I,V,Y)}function S(x,E,O,I){v();const V=I.attributes,Y=O.getAttributes(),B=E.defaultAttributeValues;for(const Z in Y){const q=Y[Z];if(q.location>=0){let ft=V[Z];if(ft===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor)),ft!==void 0){const ht=ft.normalized,yt=ft.itemSize,pt=t.get(ft);if(pt===void 0)continue;const $t=pt.buffer,G=pt.type,tt=pt.bytesPerElement,j=G===s.INT||G===s.UNSIGNED_INT||ft.gpuType===Xo;if(ft.isInterleavedBufferAttribute){const nt=ft.data,ot=nt.stride,xt=ft.offset;if(nt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<q.locationSize;Rt++)m(q.location+Rt,nt.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)f(q.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let Rt=0;Rt<q.locationSize;Rt++)_(q.location+Rt,yt/q.locationSize,G,ht,ot*tt,(xt+yt/q.locationSize*Rt)*tt,j)}else{if(ft.isInstancedBufferAttribute){for(let nt=0;nt<q.locationSize;nt++)m(q.location+nt,ft.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let nt=0;nt<q.locationSize;nt++)f(q.location+nt);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let nt=0;nt<q.locationSize;nt++)_(q.location+nt,yt/q.locationSize,G,ht,yt*tt,yt/q.locationSize*nt*tt,j)}}else if(B!==void 0){const ht=B[Z];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(q.location,ht);break;case 3:s.vertexAttrib3fv(q.location,ht);break;case 4:s.vertexAttrib4fv(q.location,ht);break;default:s.vertexAttrib1fv(q.location,ht)}}}}y()}function R(){L();for(const x in n){const E=n[x];for(const O in E){const I=E[O];for(const V in I)d(I[V].object),delete I[V];delete E[O]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const E=n[x.id];for(const O in E){const I=E[O];for(const V in I)d(I[V].object),delete I[V];delete E[O]}delete n[x.id]}function T(x){for(const E in n){const O=n[E];if(O[x.id]===void 0)continue;const I=O[x.id];for(const V in I)d(I[V].object),delete I[V];delete O[x.id]}}function L(){$(),r=!0,a!==i&&(a=i,c(a.object))}function $(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:$,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:f,disableUnusedAttributes:y}}function vm(s,t,e){let n;function i(c){n=c}function a(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function r(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,n,1)}function l(c,d,h,u){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v];for(let v=0;v<u.length;v++)e.update(g,n,u[v])}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xm(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Sn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==qn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Cn&&!L)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:R,maxSamples:w}}function _m(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new _i,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,v=h.clipIntersection,f=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||a&&!f)a?d(null):c();else{const y=a?0:n,_=y*4;let S=m.clippingState||null;l.value=S,S=d(g,u,_,p);for(let R=0;R!==_;++R)S[R]=e[R];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,g){const v=h!==null?h.length:0;let f=null;if(v!==0){if(f=l.value,g!==!0||f===null){const m=p+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,S=p;_!==v;++_,S+=4)r.copy(h[_]).applyMatrix4(y,o),r.normal.toArray(f,S),f[S+3]=r.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function ym(s){let t=new WeakMap;function e(r,o){return o===io?r.mapping=ns:o===so&&(r.mapping=is),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===io||o===so)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Lu(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class il extends wh{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ki=4,Wl=[.125,.215,.35,.446,.526,.582],Si=20,Sr=new il,ql=new qt;let Er=null,br=0,Tr=0,Ar=!1;const yi=(1+Math.sqrt(5))/2,qi=1/yi,$l=[new P(-yi,qi,0),new P(yi,qi,0),new P(-qi,0,yi),new P(qi,0,yi),new P(0,yi,-qi),new P(0,yi,qi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Xl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Er=this._renderer.getRenderTarget(),br=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Er,br,Tr),this._renderer.xr.enabled=Ar,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Er=this._renderer.getRenderTarget(),br=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:ks,format:Sn,colorSpace:$n,depthBuffer:!1},i=Yl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mm(a)),this._blurMaterial=Sm(a,t,e)}return i}_compileMaterial(t){const e=new ct(this._lodPlanes[0],t);this._renderer.compile(e,Sr)}_sceneToCubeUV(t,e,n,i){const o=new tn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(ql),d.toneMapping=Vn,d.autoClear=!1;const p=new Oe({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new ct(new Ot,p);let v=!1;const f=t.background;f?f.isColor&&(p.color.copy(f),t.background=null,v=!0):(p.color.copy(ql),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const _=this._cubeSize;da(i,y*_,m>2?_:0,_,_),d.setRenderTarget(i),v&&d.render(g,o),d.render(t,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ns||t.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new ct(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;da(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Sr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=$l[(i-a-1)%$l.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new ct(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Si-1),v=a/g,f=isFinite(a)?1+Math.floor(d*v):Si;f>Si&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Si}`);const m=[];let y=0;for(let T=0;T<Si;++T){const L=T/v,$=Math.exp(-L*L/2);m.push($),T===0?y+=$:T<f&&(y+=2*$)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const S=this._sizeLods[i],R=3*S*(i>_-Ki?i-_+Ki:0),w=4*(this._cubeSize-S);da(e,R,w,3*S,2*S),l.setRenderTarget(e),l.render(h,Sr)}}function Mm(s){const t=[],e=[],n=[];let i=s;const a=s-Ki+1+Wl.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-Ki?l=Wl[r-s+Ki-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,v=3,f=2,m=1,y=new Float32Array(v*g*p),_=new Float32Array(f*g*p),S=new Float32Array(m*g*p);for(let w=0;w<p;w++){const T=w%3*2/3-1,L=w>2?0:-1,$=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];y.set($,v*g*w),_.set(u,f*g*w);const x=[w,w,w,w,w,w];S.set(x,m*g*w)}const R=new en;R.setAttribute("position",new un(y,v)),R.setAttribute("uv",new un(_,f)),R.setAttribute("faceIndex",new un(S,m)),t.push(R),i>Ki&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yl(s,t,e){const n=new ci(s,t,e);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Sm(s,t,e){const n=new Float32Array(Si),i=new P(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Kl(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Zl(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function Em(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===io||l===so,d=l===ns||l===is;if(c||d){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Xl(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&i(p)?(e===null&&(e=new Xl(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function bm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ca("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Tm(s,t,e,n){const i={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let f=0,m=v.length;f<m;f++)t.remove(v[f])}u.removeEventListener("dispose",r),delete i[u.id];const p=a.get(u);p&&(t.remove(p),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)t.update(u[g],s.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const v=p[g];for(let f=0,m=v.length;f<m;f++)t.update(v[f],s.ARRAY_BUFFER)}}function c(h){const u=[],p=h.index,g=h.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let _=0,S=y.length;_<S;_+=3){const R=y[_+0],w=y[_+1],T=y[_+2];u.push(R,w,w,T,T,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,S=y.length/3-1;_<S;_+=3){const R=_+0,w=_+1,T=_+2;u.push(R,w,w,T,T,R)}}else return;const f=new(xh(u)?Th:bh)(u,1);f.version=v;const m=a.get(h);m&&t.remove(m),a.set(h,f)}function d(h){const u=a.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Am(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,p){s.drawElements(n,p,a,u*r),e.update(p,n,1)}function c(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,a,u*r,g),e.update(p,n,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,u,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];e.update(f,n,1)}function h(u,p,g,v){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)c(u[m]/r,p[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,a,u,0,v,0,g);let m=0;for(let y=0;y<g;y++)m+=p[y];for(let y=0;y<v.length;y++)e.update(m,n,v[y])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function wm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rm(s,t,e){const n=new WeakMap,i=new fe;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let x=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var p=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),f===!0&&(S=3);let R=o.attributes.position.count*S,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const T=new Float32Array(R*w*4*h),L=new yh(T,R,w,h);L.type=Cn,L.needsUpdate=!0;const $=S*4;for(let E=0;E<h;E++){const O=m[E],I=y[E],V=_[E],Y=R*w*4*E;for(let B=0;B<O.count;B++){const Z=B*$;g===!0&&(i.fromBufferAttribute(O,B),T[Y+Z+0]=i.x,T[Y+Z+1]=i.y,T[Y+Z+2]=i.z,T[Y+Z+3]=0),v===!0&&(i.fromBufferAttribute(I,B),T[Y+Z+4]=i.x,T[Y+Z+5]=i.y,T[Y+Z+6]=i.z,T[Y+Z+7]=0),f===!0&&(i.fromBufferAttribute(V,B),T[Y+Z+8]=i.x,T[Y+Z+9]=i.y,T[Y+Z+10]=i.z,T[Y+Z+11]=V.itemSize===4?i.w:1)}}u={count:h,texture:L,size:new ee(R,w)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Cm(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class Lh extends We{constructor(t,e,n,i,a,r,o,l,c,d=Ji){if(d!==Ji&&d!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ji&&(n=Ri),n===void 0&&d===as&&(n=ss),super(null,i,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ae,this.minFilter=l!==void 0?l:Ae,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ph=new We,jl=new Lh(1,1),Ih=new yh,Dh=new pu,Nh=new Rh,Jl=[],Ql=[],tc=new Float32Array(16),ec=new Float32Array(9),nc=new Float32Array(4);function ds(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Jl[i];if(a===void 0&&(a=new Float32Array(i),Jl[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $a(s,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function Nm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;nc.set(n),s.uniformMatrix2fv(this.addr,!1,nc),Ne(e,n)}}function Um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;ec.set(n),s.uniformMatrix3fv(this.addr,!1,ec),Ne(e,n)}}function Om(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;tc.set(n),s.uniformMatrix4fv(this.addr,!1,tc),Ne(e,n)}}function Fm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function Gm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function Wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(jl.compareFunction=vh,a=jl):a=Ph,e.setTexture2D(t||a,i)}function $m(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Dh,i)}function Xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Nh,i)}function Ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ih,i)}function Km(s){switch(s){case 5126:return Lm;case 35664:return Pm;case 35665:return Im;case 35666:return Dm;case 35674:return Nm;case 35675:return Um;case 35676:return Om;case 5124:case 35670:return Fm;case 35667:case 35671:return km;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return Gm;case 36294:return Hm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Zm(s,t){s.uniform1fv(this.addr,t)}function jm(s,t){const e=ds(t,this.size,2);s.uniform2fv(this.addr,e)}function Jm(s,t){const e=ds(t,this.size,3);s.uniform3fv(this.addr,e)}function Qm(s,t){const e=ds(t,this.size,4);s.uniform4fv(this.addr,e)}function tg(s,t){const e=ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function eg(s,t){const e=ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ng(s,t){const e=ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ig(s,t){s.uniform1iv(this.addr,t)}function sg(s,t){s.uniform2iv(this.addr,t)}function ag(s,t){s.uniform3iv(this.addr,t)}function rg(s,t){s.uniform4iv(this.addr,t)}function og(s,t){s.uniform1uiv(this.addr,t)}function lg(s,t){s.uniform2uiv(this.addr,t)}function cg(s,t){s.uniform3uiv(this.addr,t)}function hg(s,t){s.uniform4uiv(this.addr,t)}function dg(s,t,e){const n=this.cache,i=t.length,a=$a(e,i);De(n,a)||(s.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Ph,a[r])}function ug(s,t,e){const n=this.cache,i=t.length,a=$a(e,i);De(n,a)||(s.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Dh,a[r])}function fg(s,t,e){const n=this.cache,i=t.length,a=$a(e,i);De(n,a)||(s.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Nh,a[r])}function pg(s,t,e){const n=this.cache,i=t.length,a=$a(e,i);De(n,a)||(s.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ih,a[r])}function mg(s){switch(s){case 5126:return Zm;case 35664:return jm;case 35665:return Jm;case 35666:return Qm;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return ag;case 35669:case 35673:return rg;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}class gg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Km(e.type)}}class vg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}}class xg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const wr=/(\w+)(\])?(\[|\.)?/g;function ic(s,t){s.seq.push(t),s.map[t.id]=t}function _g(s,t,e){const n=s.name,i=n.length;for(wr.lastIndex=0;;){const a=wr.exec(n),r=wr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){ic(e,c===void 0?new gg(o,s,t):new vg(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new xg(o),ic(e,h)),e=h}}}class La{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);_g(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function sc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const yg=37297;let Mg=0;function Sg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}function Eg(s){const t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(s);let n;switch(t===e?n="":t===Fa&&e===Oa?n="LinearDisplayP3ToLinearSRGB":t===Oa&&e===Fa&&(n="LinearSRGBToLinearDisplayP3"),s){case $n:case qa:return[n,"LinearTransferOETF"];case hn:case tl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function ac(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+Sg(s.getShaderSource(t),r)}else return i}function bg(s,t){const e=Eg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Tg(s,t){let e;switch(t){case Td:e="Linear";break;case Ad:e="Reinhard";break;case wd:e="Cineon";break;case Rd:e="ACESFilmic";break;case Ld:e="AgX";break;case Pd:e="Neutral";break;case Cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new P;function Ag(){le.getLuminanceCoefficients(ua);const s=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Rg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Cs(s){return s!==""}function rc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(s){return s.replace(Lg,Ig)}const Pg=new Map;function Ig(s,t){let e=Kt[t];if(e===void 0){const n=Pg.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Do(e)}const Dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(s){return s.replace(Dg,Ng)}function Ng(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function cc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Ug(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Og(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case Wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===is&&(t="ENVMAP_MODE_REFRACTION"),t}function kg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $o:t="ENVMAP_BLENDING_MULTIPLY";break;case Ed:t="ENVMAP_BLENDING_MIX";break;case bd:t="ENVMAP_BLENDING_ADD";break}return t}function Bg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zg(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Ug(e),c=Og(e),d=Fg(e),h=kg(e),u=Bg(e),p=wg(e),g=Rg(a),v=i.createProgram();let f,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cs).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cs).join(`
`),m.length>0&&(m+=`
`)):(f=[cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),m=[cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),r=Do(r),r=rc(r,e),r=oc(r,e),o=Do(o),o=rc(o,e),o=oc(o,e),r=lc(r),o=lc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+f+r,S=y+m+o,R=sc(i,i.VERTEX_SHADER,_),w=sc(i,i.FRAGMENT_SHADER,S);i.attachShader(v,R),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(E){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(v).trim(),I=i.getShaderInfoLog(R).trim(),V=i.getShaderInfoLog(w).trim();let Y=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,R,w);else{const Z=ac(i,R,"vertex"),q=ac(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+Z+`
`+q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(I===""||V==="")&&(B=!1);B&&(E.diagnostics={runnable:Y,programLog:O,vertexShader:{log:I,prefix:f},fragmentShader:{log:V,prefix:m}})}i.deleteShader(R),i.deleteShader(w),L=new La(i,v),$=Cg(i,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let $;this.getAttributes=function(){return $===void 0&&T(this),$};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(v,yg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}let Gg=0;class Hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vg(t),e.set(t,n)),n}}class Vg{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}}function Wg(s,t,e,n,i,a,r){const o=new Sh,l=new Hg,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,p=i.vertexTextures;let g=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,E,O,I,V){const Y=I.fog,B=V.geometry,Z=x.isMeshStandardMaterial?I.environment:null,q=(x.isMeshStandardMaterial?e:t).get(x.envMap||Z),ft=q&&q.mapping===Wa?q.image.height:null,ht=v[x.type];x.precision!==null&&(g=i.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const yt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=yt!==void 0?yt.length:0;let $t=0;B.morphAttributes.position!==void 0&&($t=1),B.morphAttributes.normal!==void 0&&($t=2),B.morphAttributes.color!==void 0&&($t=3);let G,tt,j,nt;if(ht){const ye=An[ht];G=ye.vertexShader,tt=ye.fragmentShader}else G=x.vertexShader,tt=x.fragmentShader,l.update(x),j=l.getVertexShaderID(x),nt=l.getFragmentShaderID(x);const ot=s.getRenderTarget(),xt=V.isInstancedMesh===!0,Rt=V.isBatchedMesh===!0,bt=!!x.map,Bt=!!x.matcap,C=!!q,ce=!!x.aoMap,Xt=!!x.lightMap,jt=!!x.bumpMap,Ft=!!x.normalMap,he=!!x.displacementMap,zt=!!x.emissiveMap,A=!!x.metalnessMap,M=!!x.roughnessMap,z=x.anisotropy>0,J=x.clearcoat>0,it=x.dispersion>0,Q=x.iridescence>0,Pt=x.sheen>0,gt=x.transmission>0,At=z&&!!x.anisotropyMap,ne=J&&!!x.clearcoatMap,at=J&&!!x.clearcoatNormalMap,Mt=J&&!!x.clearcoatRoughnessMap,Gt=Q&&!!x.iridescenceMap,Ht=Q&&!!x.iridescenceThicknessMap,dt=Pt&&!!x.sheenColorMap,Qt=Pt&&!!x.sheenRoughnessMap,Vt=!!x.specularMap,de=!!x.specularColorMap,D=!!x.specularIntensityMap,Tt=gt&&!!x.transmissionMap,X=gt&&!!x.thicknessMap,et=!!x.gradientMap,vt=!!x.alphaMap,St=x.alphaTest>0,Wt=!!x.alphaHash,be=!!x.extensions;let ze=Vn;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ze=s.toneMapping);const Jt={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:G,fragmentShader:tt,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Rt,batchingColor:Rt&&V._colorsTexture!==null,instancing:xt,instancingColor:xt&&V.instanceColor!==null,instancingMorph:xt&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:$n,alphaToCoverage:!!x.alphaToCoverage,map:bt,matcap:Bt,envMap:C,envMapMode:C&&q.mapping,envMapCubeUVHeight:ft,aoMap:ce,lightMap:Xt,bumpMap:jt,normalMap:Ft,displacementMap:p&&he,emissiveMap:zt,normalMapObjectSpace:Ft&&x.normalMapType===Ud,normalMapTangentSpace:Ft&&x.normalMapType===gh,metalnessMap:A,roughnessMap:M,anisotropy:z,anisotropyMap:At,clearcoat:J,clearcoatMap:ne,clearcoatNormalMap:at,clearcoatRoughnessMap:Mt,dispersion:it,iridescence:Q,iridescenceMap:Gt,iridescenceThicknessMap:Ht,sheen:Pt,sheenColorMap:dt,sheenRoughnessMap:Qt,specularMap:Vt,specularColorMap:de,specularIntensityMap:D,transmission:gt,transmissionMap:Tt,thicknessMap:X,gradientMap:et,opaque:x.transparent===!1&&x.blending===ji&&x.alphaToCoverage===!1,alphaMap:vt,alphaTest:St,alphaHash:Wt,combine:x.combine,mapUv:bt&&f(x.map.channel),aoMapUv:ce&&f(x.aoMap.channel),lightMapUv:Xt&&f(x.lightMap.channel),bumpMapUv:jt&&f(x.bumpMap.channel),normalMapUv:Ft&&f(x.normalMap.channel),displacementMapUv:he&&f(x.displacementMap.channel),emissiveMapUv:zt&&f(x.emissiveMap.channel),metalnessMapUv:A&&f(x.metalnessMap.channel),roughnessMapUv:M&&f(x.roughnessMap.channel),anisotropyMapUv:At&&f(x.anisotropyMap.channel),clearcoatMapUv:ne&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:at&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&f(x.sheenRoughnessMap.channel),specularMapUv:Vt&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:Tt&&f(x.transmissionMap.channel),thicknessMapUv:X&&f(x.thicknessMap.channel),alphaMapUv:vt&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ft||z),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!B.attributes.uv&&(bt||vt),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:V.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:$t,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,decodeVideoTexture:bt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pe,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function y(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const O in x.defines)E.push(O),E.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(_(E,x),S(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function _(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function S(x,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),x.push(o.mask)}function R(x){const E=v[x.type];let O;if(E){const I=An[E];O=Au.clone(I.uniforms)}else O=x.uniforms;return O}function w(x,E){let O;for(let I=0,V=d.length;I<V;I++){const Y=d[I];if(Y.cacheKey===E){O=Y,++O.usedTimes;break}}return O===void 0&&(O=new zg(s,E,x,a),d.push(O)),O}function T(x){if(--x.usedTimes===0){const E=d.indexOf(x);d[E]=d[d.length-1],d.pop(),x.destroy()}}function L(x){l.remove(x)}function $(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:R,acquireProgram:w,releaseProgram:T,releaseShaderCache:L,programs:d,dispose:$}}function qg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function $g(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function hc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function dc(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(h,u,p,g,v,f){let m=s[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:f},s[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=p,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=f),t++,m}function o(h,u,p,g,v,f){const m=r(h,u,p,g,v,f);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):e.push(m)}function l(h,u,p,g,v,f){const m=r(h,u,p,g,v,f);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,u){e.length>1&&e.sort(h||$g),n.length>1&&n.sort(u||hc),i.length>1&&i.sort(u||hc)}function d(){for(let h=t,u=s.length;h<u;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:d,sort:c}}function Xg(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new dc,s.set(n,[r])):i>=a.length?(r=new dc,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Yg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new qt};break;case"SpotLight":e={position:new P,direction:new P,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Kg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Zg=0;function jg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Jg(s){const t=new Yg,e=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,a=new pe,r=new pe;function o(c){let d=0,h=0,u=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,y=0,_=0,S=0,R=0,w=0,T=0;c.sort(jg);for(let $=0,x=c.length;$<x;$++){const E=c[$],O=E.color,I=E.intensity,V=E.distance,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=O.r*I,h+=O.g*I,u+=O.b*I;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],I);T++}else if(E.isDirectionalLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const Z=E.shadow,q=e.get(E);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=E.shadow.matrix,y++}n.directional[p]=B,p++}else if(E.isSpotLight){const B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(O).multiplyScalar(I),B.distance=V,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[v]=B;const Z=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,Z.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[v]=Z.matrix,E.castShadow){const q=e.get(E);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=Y,S++}v++}else if(E.isRectAreaLight){const B=t.get(E);B.color.copy(O).multiplyScalar(I),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[f]=B,f++}else if(E.isPointLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const Z=E.shadow,q=e.get(E);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,q.shadowCameraNear=Z.camera.near,q.shadowCameraFar=Z.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=E.shadow.matrix,_++}n.point[g]=B,g++}else if(E.isHemisphereLight){const B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(I),B.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[m]=B,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==f||L.hemiLength!==m||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==S||L.numSpotMaps!==R||L.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=f,L.hemiLength=m,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=S,L.numSpotMaps=R,L.numLightProbes=T,n.version=Zg++)}function l(c,d){let h=0,u=0,p=0,g=0,v=0;const f=d.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const _=c[m];if(_.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(f),h++}else if(_.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(f),p++}else if(_.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),r.identity(),a.copy(_.matrixWorld),a.premultiply(f),r.extractRotation(a),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),u++}else if(_.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:n}}function uc(s){const t=new Jg(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function a(d){e.push(d)}function r(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Qg(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new uc(s),t.set(i,[o])):a>=r.length?(o=new uc(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class t0 extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class e0 extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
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
}`;function s0(s,t,e){let n=new nl;const i=new ee,a=new ee,r=new fe,o=new t0({depthPacking:Nd}),l=new e0,c={},d=e.maxTextureSize,h={[li]:je,[je]:li,[Pe]:Pe},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ct(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let m=this.type;this.render=function(w,T,L){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;const $=s.getRenderTarget(),x=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),O=s.state;O.setBlending(oi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const I=m!==zn&&this.type===zn,V=m===zn&&this.type!==zn;for(let Y=0,B=w.length;Y<B;Y++){const Z=w[Y],q=Z.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const ft=q.getFrameExtents();if(i.multiply(ft),a.copy(q.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/ft.x),i.x=a.x*ft.x,q.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/ft.y),i.y=a.y*ft.y,q.mapSize.y=a.y)),q.map===null||I===!0||V===!0){const yt=this.type!==zn?{minFilter:Ae,magFilter:Ae}:{};q.map!==null&&q.map.dispose(),q.map=new ci(i.x,i.y,yt),q.map.texture.name=Z.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const ht=q.getViewportCount();for(let yt=0;yt<ht;yt++){const pt=q.getViewport(yt);r.set(a.x*pt.x,a.y*pt.y,a.x*pt.z,a.y*pt.w),O.viewport(r),q.updateMatrices(Z,yt),n=q.getFrustum(),S(T,L,q.camera,Z,this.type)}q.isPointLightShadow!==!0&&this.type===zn&&y(q,L),q.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget($,x,E)};function y(w,T){const L=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ci(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,L,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,L,p,v,null)}function _(w,T,L,$){let x=null;const E=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)x=E;else if(x=L.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=x.uuid,I=T.uuid;let V=c[O];V===void 0&&(V={},c[O]=V);let Y=V[I];Y===void 0&&(Y=x.clone(),V[I]=Y,T.addEventListener("dispose",R)),x=Y}if(x.visible=T.visible,x.wireframe=T.wireframe,$===zn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const O=s.properties.get(x);O.light=L}return x}function S(w,T,L,$,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const I=t.update(w),V=w.material;if(Array.isArray(V)){const Y=I.groups;for(let B=0,Z=Y.length;B<Z;B++){const q=Y[B],ft=V[q.materialIndex];if(ft&&ft.visible){const ht=_(w,ft,$,x);w.onBeforeShadow(s,w,T,L,I,ht,q),s.renderBufferDirect(L,null,I,ht,w,q),w.onAfterShadow(s,w,T,L,I,ht,q)}}}else if(V.visible){const Y=_(w,V,$,x);w.onBeforeShadow(s,w,T,L,I,Y,null),s.renderBufferDirect(L,null,I,Y,w,null),w.onAfterShadow(s,w,T,L,I,Y,null)}}const O=w.children;for(let I=0,V=O.length;I<V;I++)S(O[I],T,L,$,x)}function R(w){w.target.removeEventListener("dispose",R);for(const L in c){const $=c[L],x=w.target.uuid;x in $&&($[x].dispose(),delete $[x])}}}const a0={[Zr]:jr,[Jr]:eo,[Qr]:no,[es]:to,[jr]:Zr,[eo]:Jr,[no]:Qr,[to]:es};function r0(s){function t(){let D=!1;const Tt=new fe;let X=null;const et=new fe(0,0,0,0);return{setMask:function(vt){X!==vt&&!D&&(s.colorMask(vt,vt,vt,vt),X=vt)},setLocked:function(vt){D=vt},setClear:function(vt,St,Wt,be,ze){ze===!0&&(vt*=be,St*=be,Wt*=be),Tt.set(vt,St,Wt,be),et.equals(Tt)===!1&&(s.clearColor(vt,St,Wt,be),et.copy(Tt))},reset:function(){D=!1,X=null,et.set(-1,0,0,0)}}}function e(){let D=!1,Tt=!1,X=null,et=null,vt=null;return{setReversed:function(St){Tt=St},setTest:function(St){St?j(s.DEPTH_TEST):nt(s.DEPTH_TEST)},setMask:function(St){X!==St&&!D&&(s.depthMask(St),X=St)},setFunc:function(St){if(Tt&&(St=a0[St]),et!==St){switch(St){case Zr:s.depthFunc(s.NEVER);break;case jr:s.depthFunc(s.ALWAYS);break;case Jr:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case Qr:s.depthFunc(s.EQUAL);break;case to:s.depthFunc(s.GEQUAL);break;case eo:s.depthFunc(s.GREATER);break;case no:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=St}},setLocked:function(St){D=St},setClear:function(St){vt!==St&&(s.clearDepth(St),vt=St)},reset:function(){D=!1,X=null,et=null,vt=null}}}function n(){let D=!1,Tt=null,X=null,et=null,vt=null,St=null,Wt=null,be=null,ze=null;return{setTest:function(Jt){D||(Jt?j(s.STENCIL_TEST):nt(s.STENCIL_TEST))},setMask:function(Jt){Tt!==Jt&&!D&&(s.stencilMask(Jt),Tt=Jt)},setFunc:function(Jt,ye,mn){(X!==Jt||et!==ye||vt!==mn)&&(s.stencilFunc(Jt,ye,mn),X=Jt,et=ye,vt=mn)},setOp:function(Jt,ye,mn){(St!==Jt||Wt!==ye||be!==mn)&&(s.stencilOp(Jt,ye,mn),St=Jt,Wt=ye,be=mn)},setLocked:function(Jt){D=Jt},setClear:function(Jt){ze!==Jt&&(s.clearStencil(Jt),ze=Jt)},reset:function(){D=!1,Tt=null,X=null,et=null,vt=null,St=null,Wt=null,be=null,ze=null}}}const i=new t,a=new e,r=new n,o=new WeakMap,l=new WeakMap;let c={},d={},h=new WeakMap,u=[],p=null,g=!1,v=null,f=null,m=null,y=null,_=null,S=null,R=null,w=new qt(0,0,0),T=0,L=!1,$=null,x=null,E=null,O=null,I=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,B=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=B>=1):Z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=B>=2);let q=null,ft={};const ht=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),pt=new fe().fromArray(ht),$t=new fe().fromArray(yt);function G(D,Tt,X,et){const vt=new Uint8Array(4),St=s.createTexture();s.bindTexture(D,St),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<X;Wt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Tt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(Tt+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return St}const tt={};tt[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),r.setClear(0),j(s.DEPTH_TEST),a.setFunc(es),Xt(!1),jt(_l),j(s.CULL_FACE),C(oi);function j(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function nt(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function ot(D,Tt){return d[D]!==Tt?(s.bindFramebuffer(D,Tt),d[D]=Tt,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Tt),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Tt),!0):!1}function xt(D,Tt){let X=u,et=!1;if(D){X=h.get(Tt),X===void 0&&(X=[],h.set(Tt,X));const vt=D.textures;if(X.length!==vt.length||X[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Wt=vt.length;St<Wt;St++)X[St]=s.COLOR_ATTACHMENT0+St;X.length=vt.length,et=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,et=!0);et&&s.drawBuffers(X)}function Rt(D){return p!==D?(s.useProgram(D),p=D,!0):!1}const bt={[Mi]:s.FUNC_ADD,[rd]:s.FUNC_SUBTRACT,[od]:s.FUNC_REVERSE_SUBTRACT};bt[ld]=s.MIN,bt[cd]=s.MAX;const Bt={[hd]:s.ZERO,[dd]:s.ONE,[ud]:s.SRC_COLOR,[Yr]:s.SRC_ALPHA,[xd]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[fd]:s.ONE_MINUS_SRC_COLOR,[Kr]:s.ONE_MINUS_SRC_ALPHA,[vd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[_d]:s.CONSTANT_COLOR,[yd]:s.ONE_MINUS_CONSTANT_COLOR,[Md]:s.CONSTANT_ALPHA,[Sd]:s.ONE_MINUS_CONSTANT_ALPHA};function C(D,Tt,X,et,vt,St,Wt,be,ze,Jt){if(D===oi){g===!0&&(nt(s.BLEND),g=!1);return}if(g===!1&&(j(s.BLEND),g=!0),D!==ad){if(D!==v||Jt!==L){if((f!==Mi||_!==Mi)&&(s.blendEquation(s.FUNC_ADD),f=Mi,_=Mi),Jt)switch(D){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yl:s.blendFunc(s.ONE,s.ONE);break;case Ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}m=null,y=null,S=null,R=null,w.set(0,0,0),T=0,v=D,L=Jt}return}vt=vt||Tt,St=St||X,Wt=Wt||et,(Tt!==f||vt!==_)&&(s.blendEquationSeparate(bt[Tt],bt[vt]),f=Tt,_=vt),(X!==m||et!==y||St!==S||Wt!==R)&&(s.blendFuncSeparate(Bt[X],Bt[et],Bt[St],Bt[Wt]),m=X,y=et,S=St,R=Wt),(be.equals(w)===!1||ze!==T)&&(s.blendColor(be.r,be.g,be.b,ze),w.copy(be),T=ze),v=D,L=!1}function ce(D,Tt){D.side===Pe?nt(s.CULL_FACE):j(s.CULL_FACE);let X=D.side===je;Tt&&(X=!X),Xt(X),D.blending===ji&&D.transparent===!1?C(oi):C(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),i.setMask(D.colorWrite);const et=D.stencilWrite;r.setTest(et),et&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),he(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(D){$!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),$=D)}function jt(D){D!==nd?(j(s.CULL_FACE),D!==x&&(D===_l?s.cullFace(s.BACK):D===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):nt(s.CULL_FACE),x=D}function Ft(D){D!==E&&(Y&&s.lineWidth(D),E=D)}function he(D,Tt,X){D?(j(s.POLYGON_OFFSET_FILL),(O!==Tt||I!==X)&&(s.polygonOffset(Tt,X),O=Tt,I=X)):nt(s.POLYGON_OFFSET_FILL)}function zt(D){D?j(s.SCISSOR_TEST):nt(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+V-1),q!==D&&(s.activeTexture(D),q=D)}function M(D,Tt,X){X===void 0&&(q===null?X=s.TEXTURE0+V-1:X=q);let et=ft[X];et===void 0&&(et={type:void 0,texture:void 0},ft[X]=et),(et.type!==D||et.texture!==Tt)&&(q!==X&&(s.activeTexture(X),q=X),s.bindTexture(D,Tt||tt[D]),et.type=D,et.texture=Tt)}function z(){const D=ft[q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ht(D){pt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),pt.copy(D))}function dt(D){$t.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),$t.copy(D))}function Qt(D,Tt){let X=l.get(Tt);X===void 0&&(X=new WeakMap,l.set(Tt,X));let et=X.get(D);et===void 0&&(et=s.getUniformBlockIndex(Tt,D.name),X.set(D,et))}function Vt(D,Tt){const et=l.get(Tt).get(D);o.get(Tt)!==et&&(s.uniformBlockBinding(Tt,et,D.__bindingPointIndex),o.set(Tt,et))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},q=null,ft={},d={},h=new WeakMap,u=[],p=null,g=!1,v=null,f=null,m=null,y=null,_=null,S=null,R=null,w=new qt(0,0,0),T=0,L=!1,$=null,x=null,E=null,O=null,I=null,pt.set(0,0,s.canvas.width,s.canvas.height),$t.set(0,0,s.canvas.width,s.canvas.height),i.reset(),a.reset(),r.reset()}return{buffers:{color:i,depth:a,stencil:r},enable:j,disable:nt,bindFramebuffer:ot,drawBuffers:xt,useProgram:Rt,setBlending:C,setMaterial:ce,setFlipSided:Xt,setCullFace:jt,setLineWidth:Ft,setPolygonOffset:he,setScissorTest:zt,activeTexture:A,bindTexture:M,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:Mt,texImage3D:Gt,updateUBOMapping:Qt,uniformBlockBinding:Vt,texStorage2D:ne,texStorage3D:at,texSubImage2D:Q,texSubImage3D:Pt,compressedTexSubImage2D:gt,compressedTexSubImage3D:At,scissor:Ht,viewport:dt,reset:de}}function fc(s,t,e,n){const i=o0(n);switch(e){case hh:return s*t;case uh:return s*t;case fh:return s*t*2;case Zo:return s*t/i.components*i.byteLength;case jo:return s*t/i.components*i.byteLength;case ph:return s*t*2/i.components*i.byteLength;case Jo:return s*t*2/i.components*i.byteLength;case dh:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case Qo:return s*t*4/i.components*i.byteLength;case ba:case Ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Aa:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(s,16)*Math.max(t,8)/4;case ro:case lo:return Math.max(s,8)*Math.max(t,8)/2;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _o:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ro:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16;case mh:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Po:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(s){switch(s){case qn:case oh:return{byteLength:1,components:1};case Os:case lh:case ks:return{byteLength:2,components:1};case Yo:case Ko:return{byteLength:2,components:4};case Ri:case Xo:case Cn:return{byteLength:4,components:1};case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function l0(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Ba("canvas")}function v(A,M,z){let J=1;const it=zt(A);if((it.width>z||it.height>z)&&(J=z/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Q=Math.floor(J*it.width),Pt=Math.floor(J*it.height);h===void 0&&(h=g(Q,Pt));const gt=M?g(Q,Pt):h;return gt.width=Q,gt.height=Pt,gt.getContext("2d").drawImage(A,0,0,Q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Pt+")."),gt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function f(A){return A.generateMipmaps&&A.minFilter!==Ae&&A.minFilter!==yn}function m(A){s.generateMipmap(A)}function y(A,M,z,J,it=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=M;if(M===s.RED&&(z===s.FLOAT&&(Q=s.R32F),z===s.HALF_FLOAT&&(Q=s.R16F),z===s.UNSIGNED_BYTE&&(Q=s.R8)),M===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.R8UI),z===s.UNSIGNED_SHORT&&(Q=s.R16UI),z===s.UNSIGNED_INT&&(Q=s.R32UI),z===s.BYTE&&(Q=s.R8I),z===s.SHORT&&(Q=s.R16I),z===s.INT&&(Q=s.R32I)),M===s.RG&&(z===s.FLOAT&&(Q=s.RG32F),z===s.HALF_FLOAT&&(Q=s.RG16F),z===s.UNSIGNED_BYTE&&(Q=s.RG8)),M===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RG8UI),z===s.UNSIGNED_SHORT&&(Q=s.RG16UI),z===s.UNSIGNED_INT&&(Q=s.RG32UI),z===s.BYTE&&(Q=s.RG8I),z===s.SHORT&&(Q=s.RG16I),z===s.INT&&(Q=s.RG32I)),M===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),z===s.UNSIGNED_INT&&(Q=s.RGB32UI),z===s.BYTE&&(Q=s.RGB8I),z===s.SHORT&&(Q=s.RGB16I),z===s.INT&&(Q=s.RGB32I)),M===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),z===s.UNSIGNED_INT&&(Q=s.RGBA32UI),z===s.BYTE&&(Q=s.RGBA8I),z===s.SHORT&&(Q=s.RGBA16I),z===s.INT&&(Q=s.RGBA32I)),M===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),M===s.RGBA){const Pt=it?Ua:le.getTransfer(J);z===s.FLOAT&&(Q=s.RGBA32F),z===s.HALF_FLOAT&&(Q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Q=Pt===_e?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(A,M){let z;return A?M===null||M===Ri||M===ss?z=s.DEPTH24_STENCIL8:M===Cn?z=s.DEPTH32F_STENCIL8:M===Os&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ri||M===ss?z=s.DEPTH_COMPONENT24:M===Cn?z=s.DEPTH_COMPONENT32F:M===Os&&(z=s.DEPTH_COMPONENT16),z}function S(A,M){return f(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ae&&A.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function R(A){const M=A.target;M.removeEventListener("dispose",R),T(M),M.isVideoTexture&&d.delete(M)}function w(A){const M=A.target;M.removeEventListener("dispose",w),$(M)}function T(A){const M=n.get(A);if(M.__webglInit===void 0)return;const z=A.source,J=u.get(z);if(J){const it=J[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&L(A),Object.keys(J).length===0&&u.delete(z)}n.remove(A)}function L(A){const M=n.get(A);s.deleteTexture(M.__webglTexture);const z=A.source,J=u.get(z);delete J[M.__cacheKey],r.memory.textures--}function $(A){const M=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let it=0;it<M.__webglFramebuffer[J].length;it++)s.deleteFramebuffer(M.__webglFramebuffer[J][it]);else s.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)s.deleteFramebuffer(M.__webglFramebuffer[J]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=A.textures;for(let J=0,it=z.length;J<it;J++){const Q=n.get(z[J]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(z[J])}n.remove(A)}let x=0;function E(){x=0}function O(){const A=x;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),x+=1,A}function I(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function V(A,M){const z=n.get(A);if(A.isVideoTexture&&Ft(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$t(z,A,M);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+M)}function Y(A,M){const z=n.get(A);if(A.version>0&&z.__version!==A.version){$t(z,A,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+M)}function B(A,M){const z=n.get(A);if(A.version>0&&z.__version!==A.version){$t(z,A,M);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+M)}function Z(A,M){const z=n.get(A);if(A.version>0&&z.__version!==A.version){G(z,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+M)}const q={[Us]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[ao]:s.MIRRORED_REPEAT},ft={[Ae]:s.NEAREST,[Id]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[tr]:s.LINEAR_MIPMAP_NEAREST,[Ei]:s.LINEAR_MIPMAP_LINEAR},ht={[Od]:s.NEVER,[Hd]:s.ALWAYS,[Fd]:s.LESS,[vh]:s.LEQUAL,[kd]:s.EQUAL,[Gd]:s.GEQUAL,[Bd]:s.GREATER,[zd]:s.NOTEQUAL};function yt(A,M){if(M.type===Cn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===tr||M.magFilter===$s||M.magFilter===Ei||M.minFilter===yn||M.minFilter===tr||M.minFilter===$s||M.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,q[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,q[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,q[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ft[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ft[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ae||M.minFilter!==$s&&M.minFilter!==Ei||M.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function pt(A,M){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",R));const J=M.source;let it=u.get(J);it===void 0&&(it={},u.set(J,it));const Q=I(M);if(Q!==A.__cacheKey){it[Q]===void 0&&(it[Q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,z=!0),it[Q].usedTimes++;const Pt=it[A.__cacheKey];Pt!==void 0&&(it[A.__cacheKey].usedTimes--,Pt.usedTimes===0&&L(M)),A.__cacheKey=Q,A.__webglTexture=it[Q].texture}return z}function $t(A,M,z){let J=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=s.TEXTURE_3D);const it=pt(A,M),Q=M.source;e.bindTexture(J,A.__webglTexture,s.TEXTURE0+z);const Pt=n.get(Q);if(Q.version!==Pt.__version||it===!0){e.activeTexture(s.TEXTURE0+z);const gt=le.getPrimaries(le.workingColorSpace),At=M.colorSpace===ai?null:le.getPrimaries(M.colorSpace),ne=M.colorSpace===ai||gt===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let at=v(M.image,!1,i.maxTextureSize);at=he(M,at);const Mt=a.convert(M.format,M.colorSpace),Gt=a.convert(M.type);let Ht=y(M.internalFormat,Mt,Gt,M.colorSpace,M.isVideoTexture);yt(J,M);let dt;const Qt=M.mipmaps,Vt=M.isVideoTexture!==!0,de=Pt.__version===void 0||it===!0,D=Q.dataReady,Tt=S(M,at);if(M.isDepthTexture)Ht=_(M.format===as,M.type),de&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Ht,at.width,at.height,0,Mt,Gt,null));else if(M.isDataTexture)if(Qt.length>0){Vt&&de&&e.texStorage2D(s.TEXTURE_2D,Tt,Ht,Qt[0].width,Qt[0].height);for(let X=0,et=Qt.length;X<et;X++)dt=Qt[X],Vt?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,dt.width,dt.height,Mt,Gt,dt.data):e.texImage2D(s.TEXTURE_2D,X,Ht,dt.width,dt.height,0,Mt,Gt,dt.data);M.generateMipmaps=!1}else Vt?(de&&e.texStorage2D(s.TEXTURE_2D,Tt,Ht,at.width,at.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at.width,at.height,Mt,Gt,at.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,at.width,at.height,0,Mt,Gt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ht,Qt[0].width,Qt[0].height,at.depth);for(let X=0,et=Qt.length;X<et;X++)if(dt=Qt[X],M.format!==Sn)if(Mt!==null)if(Vt){if(D)if(M.layerUpdates.size>0){const vt=fc(dt.width,dt.height,M.format,M.type);for(const St of M.layerUpdates){const Wt=dt.data.subarray(St*vt/dt.data.BYTES_PER_ELEMENT,(St+1)*vt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,St,dt.width,dt.height,1,Mt,Wt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,dt.width,dt.height,at.depth,Mt,dt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Ht,dt.width,dt.height,at.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,dt.width,dt.height,at.depth,Mt,Gt,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,Ht,dt.width,dt.height,at.depth,0,Mt,Gt,dt.data)}else{Vt&&de&&e.texStorage2D(s.TEXTURE_2D,Tt,Ht,Qt[0].width,Qt[0].height);for(let X=0,et=Qt.length;X<et;X++)dt=Qt[X],M.format!==Sn?Mt!==null?Vt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,dt.width,dt.height,Mt,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,X,Ht,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,dt.width,dt.height,Mt,Gt,dt.data):e.texImage2D(s.TEXTURE_2D,X,Ht,dt.width,dt.height,0,Mt,Gt,dt.data)}else if(M.isDataArrayTexture)if(Vt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ht,at.width,at.height,at.depth),D)if(M.layerUpdates.size>0){const X=fc(at.width,at.height,M.format,M.type);for(const et of M.layerUpdates){const vt=at.data.subarray(et*X/at.data.BYTES_PER_ELEMENT,(et+1)*X/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,Mt,Gt,vt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,Gt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,Mt,Gt,at.data);else if(M.isData3DTexture)Vt?(de&&e.texStorage3D(s.TEXTURE_3D,Tt,Ht,at.width,at.height,at.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,Gt,at.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,Mt,Gt,at.data);else if(M.isFramebufferTexture){if(de)if(Vt)e.texStorage2D(s.TEXTURE_2D,Tt,Ht,at.width,at.height);else{let X=at.width,et=at.height;for(let vt=0;vt<Tt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Ht,X,et,0,Mt,Gt,null),X>>=1,et>>=1}}else if(Qt.length>0){if(Vt&&de){const X=zt(Qt[0]);e.texStorage2D(s.TEXTURE_2D,Tt,Ht,X.width,X.height)}for(let X=0,et=Qt.length;X<et;X++)dt=Qt[X],Vt?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,Mt,Gt,dt):e.texImage2D(s.TEXTURE_2D,X,Ht,Mt,Gt,dt);M.generateMipmaps=!1}else if(Vt){if(de){const X=zt(at);e.texStorage2D(s.TEXTURE_2D,Tt,Ht,X.width,X.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Gt,at)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Mt,Gt,at);f(M)&&m(J),Pt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function G(A,M,z){if(M.image.length!==6)return;const J=pt(A,M),it=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+z);const Q=n.get(it);if(it.version!==Q.__version||J===!0){e.activeTexture(s.TEXTURE0+z);const Pt=le.getPrimaries(le.workingColorSpace),gt=M.colorSpace===ai?null:le.getPrimaries(M.colorSpace),At=M.colorSpace===ai||Pt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const ne=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!ne&&!at?Mt[et]=v(M.image[et],!0,i.maxCubemapSize):Mt[et]=at?M.image[et].image:M.image[et],Mt[et]=he(M,Mt[et]);const Gt=Mt[0],Ht=a.convert(M.format,M.colorSpace),dt=a.convert(M.type),Qt=y(M.internalFormat,Ht,dt,M.colorSpace),Vt=M.isVideoTexture!==!0,de=Q.__version===void 0||J===!0,D=it.dataReady;let Tt=S(M,Gt);yt(s.TEXTURE_CUBE_MAP,M);let X;if(ne){Vt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,Qt,Gt.width,Gt.height);for(let et=0;et<6;et++){X=Mt[et].mipmaps;for(let vt=0;vt<X.length;vt++){const St=X[vt];M.format!==Sn?Ht!==null?Vt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,St.width,St.height,Ht,St.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,Qt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,St.width,St.height,Ht,dt,St.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,Qt,St.width,St.height,0,Ht,dt,St.data)}}}else{if(X=M.mipmaps,Vt&&de){X.length>0&&Tt++;const et=zt(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,Qt,et.width,et.height)}for(let et=0;et<6;et++)if(at){Vt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,Ht,dt,Mt[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Mt[et].width,Mt[et].height,0,Ht,dt,Mt[et].data);for(let vt=0;vt<X.length;vt++){const Wt=X[vt].image[et].image;Vt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Wt.width,Wt.height,Ht,dt,Wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,Qt,Wt.width,Wt.height,0,Ht,dt,Wt.data)}}else{Vt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ht,dt,Mt[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Ht,dt,Mt[et]);for(let vt=0;vt<X.length;vt++){const St=X[vt];Vt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Ht,dt,St.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,Qt,Ht,dt,St.image[et])}}}f(M)&&m(s.TEXTURE_CUBE_MAP),Q.__version=it.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function tt(A,M,z,J,it,Q){const Pt=a.convert(z.format,z.colorSpace),gt=a.convert(z.type),At=y(z.internalFormat,Pt,gt,z.colorSpace);if(!n.get(M).__hasExternalTextures){const at=Math.max(1,M.width>>Q),Mt=Math.max(1,M.height>>Q);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,At,at,Mt,M.depth,0,Pt,gt,null):e.texImage2D(it,Q,At,at,Mt,0,Pt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,it,n.get(z).__webglTexture,0,Xt(M)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,it,n.get(z).__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function j(A,M,z){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const J=M.depthTexture,it=J&&J.isDepthTexture?J.type:null,Q=_(M.stencilBuffer,it),Pt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=Xt(M);jt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,Q,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,A)}else{const J=M.textures;for(let it=0;it<J.length;it++){const Q=J[it],Pt=a.convert(Q.format,Q.colorSpace),gt=a.convert(Q.type),At=y(Q.internalFormat,Pt,gt,Q.colorSpace),ne=Xt(M);z&&jt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,At,M.width,M.height):jt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,At,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,At,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function nt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);const J=n.get(M.depthTexture).__webglTexture,it=Xt(M);if(M.depthTexture.format===Ji)jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(M.depthTexture.format===as)jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function ot(A){const M=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){const it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=J}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");nt(M.__webglFramebuffer,A)}else if(z){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=s.createRenderbuffer(),j(M.__webglDepthbuffer[J],A,!1);else{const it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),j(M.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(A,M,z){const J=n.get(A);M!==void 0&&tt(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ot(A)}function Rt(A){const M=A.texture,z=n.get(A),J=n.get(M);A.addEventListener("dispose",w);const it=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=M.version,r.memory.textures++),Q){z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[gt]=[];for(let At=0;At<M.mipmaps.length;At++)z.__webglFramebuffer[gt][At]=s.createFramebuffer()}else z.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let gt=0;gt<M.mipmaps.length;gt++)z.__webglFramebuffer[gt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let gt=0,At=it.length;gt<At;gt++){const ne=n.get(it[gt]);ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&jt(A)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let gt=0;gt<it.length;gt++){const At=it[gt];z.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[gt]);const ne=a.convert(At.format,At.colorSpace),at=a.convert(At.type),Mt=y(At.internalFormat,ne,at,At.colorSpace,A.isXRRenderTarget===!0),Gt=Xt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Mt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,z.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),j(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),yt(s.TEXTURE_CUBE_MAP,M);for(let gt=0;gt<6;gt++)if(M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)tt(z.__webglFramebuffer[gt][At],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,At);else tt(z.__webglFramebuffer[gt],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);f(M)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let gt=0,At=it.length;gt<At;gt++){const ne=it[gt],at=n.get(ne);e.bindTexture(s.TEXTURE_2D,at.__webglTexture),yt(s.TEXTURE_2D,ne),tt(z.__webglFramebuffer,A,ne,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),f(ne)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(gt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,J.__webglTexture),yt(gt,M),M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)tt(z.__webglFramebuffer[At],A,M,s.COLOR_ATTACHMENT0,gt,At);else tt(z.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,gt,0);f(M)&&m(gt),e.unbindTexture()}A.depthBuffer&&ot(A)}function bt(A){const M=A.textures;for(let z=0,J=M.length;z<J;z++){const it=M[z];if(f(it)){const Q=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Pt=n.get(it).__webglTexture;e.bindTexture(Q,Pt),m(Q),e.unbindTexture()}}}const Bt=[],C=[];function ce(A){if(A.samples>0){if(jt(A)===!1){const M=A.textures,z=A.width,J=A.height;let it=s.COLOR_BUFFER_BIT;const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(A),gt=M.length>1;if(gt)for(let At=0;At<M.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let At=0;At<M.length;At++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);const ne=n.get(M[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,z,J,0,0,z,J,it,s.NEAREST),l===!0&&(Bt.length=0,C.length=0,Bt.push(s.COLOR_ATTACHMENT0+At),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Bt.push(Q),C.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let At=0;At<M.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);const ne=n.get(M[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,ne,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Xt(A){return Math.min(i.maxSamples,A.samples)}function jt(A){const M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ft(A){const M=r.render.frame;d.get(A)!==M&&(d.set(A,M),A.update())}function he(A,M){const z=A.colorSpace,J=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==$n&&z!==ai&&(le.getTransfer(z)===_e?(J!==Sn||it!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=E,this.setTexture2D=V,this.setTexture2DArray=Y,this.setTexture3D=B,this.setTextureCube=Z,this.rebindTextures=xt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=jt}function c0(s,t){function e(n,i=ai){let a;const r=le.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Yo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return s.BYTE;if(n===lh)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===Xo)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===ks)return s.HALF_FLOAT;if(n===hh)return s.ALPHA;if(n===dh)return s.RGB;if(n===Sn)return s.RGBA;if(n===uh)return s.LUMINANCE;if(n===fh)return s.LUMINANCE_ALPHA;if(n===Ji)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===Zo)return s.RED;if(n===jo)return s.RED_INTEGER;if(n===ph)return s.RG;if(n===Jo)return s.RG_INTEGER;if(n===Qo)return s.RGBA_INTEGER;if(n===ba||n===Ta||n===Aa||n===wa)if(r===_e)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===oo||n===lo||n===co)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ro)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ho||n===uo)return r===_e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===fo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===Eo||n===bo||n===To||n===Ao||n===wo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===po)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ro||n===Co)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ra)return r===_e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===Lo||n===Po||n===Io)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ra)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class h0 extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Me extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const d0={type:"move"};class Rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const f=e.getJointPose(v,n),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const u0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`;class p0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hi({vertexShader:u0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ct(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m0 extends os{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const v=new p0,f=e.getContextAttributes();let m=null,y=null;const _=[],S=[],R=new ee;let w=null;const T=new tn;T.layers.enable(1),T.viewport=new fe;const L=new tn;L.layers.enable(2),L.viewport=new fe;const $=[T,L],x=new h0;x.layers.enable(1),x.layers.enable(2);let E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let tt=_[G];return tt===void 0&&(tt=new Rr,_[G]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(G){let tt=_[G];return tt===void 0&&(tt=new Rr,_[G]=tt),tt.getGripSpace()},this.getHand=function(G){let tt=_[G];return tt===void 0&&(tt=new Rr,_[G]=tt),tt.getHandSpace()};function I(G){const tt=S.indexOf(G.inputSource);if(tt===-1)return;const j=_[tt];j!==void 0&&(j.update(G.inputSource,G.frame,c||r),j.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Y);for(let G=0;G<_.length;G++){const tt=S[G];tt!==null&&(S[G]=null,_[G].disconnect(tt))}E=null,O=null,v.reset(),t.setRenderTarget(m),p=null,u=null,h=null,i=null,y=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Y),f.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const tt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ci(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let tt=null,j=null,nt=null;f.depth&&(nt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=f.stencil?as:Ji,j=f.stencil?ss:Ri);const ot={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:a};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(ot),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ci(u.textureWidth,u.textureHeight,{format:Sn,type:qn,depthTexture:new Lh(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(G){for(let tt=0;tt<G.removed.length;tt++){const j=G.removed[tt],nt=S.indexOf(j);nt>=0&&(S[nt]=null,_[nt].disconnect(j))}for(let tt=0;tt<G.added.length;tt++){const j=G.added[tt];let nt=S.indexOf(j);if(nt===-1){for(let xt=0;xt<_.length;xt++)if(xt>=S.length){S.push(j),nt=xt;break}else if(S[xt]===null){S[xt]=j,nt=xt;break}if(nt===-1)break}const ot=_[nt];ot&&ot.connect(j)}}const B=new P,Z=new P;function q(G,tt,j){B.setFromMatrixPosition(tt.matrixWorld),Z.setFromMatrixPosition(j.matrixWorld);const nt=B.distanceTo(Z),ot=tt.projectionMatrix.elements,xt=j.projectionMatrix.elements,Rt=ot[14]/(ot[10]-1),bt=ot[14]/(ot[10]+1),Bt=(ot[9]+1)/ot[5],C=(ot[9]-1)/ot[5],ce=(ot[8]-1)/ot[0],Xt=(xt[8]+1)/xt[0],jt=Rt*ce,Ft=Rt*Xt,he=nt/(-ce+Xt),zt=he*-ce;if(tt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(zt),G.translateZ(he),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ot[10]===-1)G.projectionMatrix.copy(tt.projectionMatrix),G.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const A=Rt+he,M=bt+he,z=jt-zt,J=Ft+(nt-zt),it=Bt*bt/M*A,Q=C*bt/M*A;G.projectionMatrix.makePerspective(z,J,it,Q,A,M),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ft(G,tt){tt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(tt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let tt=G.near,j=G.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(j=v.depthFar)),x.near=L.near=T.near=tt,x.far=L.far=T.far=j,(E!==x.near||O!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,O=x.far);const nt=G.parent,ot=x.cameras;ft(x,nt);for(let xt=0;xt<ot.length;xt++)ft(ot[xt],nt);ot.length===2?q(x,T,L):x.projectionMatrix.copy(T.projectionMatrix),ht(G,x,nt)};function ht(G,tt,j){j===null?G.matrix.copy(tt.matrixWorld):(G.matrix.copy(j.matrixWorld),G.matrix.invert(),G.matrix.multiply(tt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(tt.projectionMatrix),G.projectionMatrixInverse.copy(tt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Fs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let yt=null;function pt(G,tt){if(d=tt.getViewerPose(c||r),g=tt,d!==null){const j=d.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let nt=!1;j.length!==x.cameras.length&&(x.cameras.length=0,nt=!0);for(let xt=0;xt<j.length;xt++){const Rt=j[xt];let bt=null;if(p!==null)bt=p.getViewport(Rt);else{const C=h.getViewSubImage(u,Rt);bt=C.viewport,xt===0&&(t.setRenderTargetTextures(y,C.colorTexture,u.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(y))}let Bt=$[xt];Bt===void 0&&(Bt=new tn,Bt.layers.enable(xt),Bt.viewport=new fe,$[xt]=Bt),Bt.matrix.fromArray(Rt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Rt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(bt.x,bt.y,bt.width,bt.height),xt===0&&(x.matrix.copy(Bt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),nt===!0&&x.cameras.push(Bt)}const ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")){const xt=h.getDepthInformation(j[0]);xt&&xt.isValid&&xt.texture&&v.init(t,xt,i.renderState)}}for(let j=0;j<_.length;j++){const nt=S[j],ot=_[j];nt!==null&&ot!==void 0&&ot.update(nt,tt,c||r)}yt&&yt(G,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const $t=new Ch;$t.setAnimationLoop(pt),this.setAnimationLoop=function(G){yt=G},this.dispose=function(){}}}const xi=new Pn,g0=new pe;function v0(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Ah(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,y,_,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(f,m):m.isMeshToonMaterial?(a(f,m),h(f,m)):m.isMeshPhongMaterial?(a(f,m),d(f,m)):m.isMeshStandardMaterial?(a(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,S)):m.isMeshMatcapMaterial?(a(f,m),g(f,m)):m.isMeshDepthMaterial?a(f,m):m.isMeshDistanceMaterial?(a(f,m),v(f,m)):m.isMeshNormalMaterial?a(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,_):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===je&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===je&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const y=t.get(m),_=y.envMap,S=y.envMapRotation;_&&(f.envMap.value=_,xi.copy(S),xi.x*=-1,xi.y*=-1,xi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),f.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(xi)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=_*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){const y=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function x0(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const S=_.program;n.uniformBlockBinding(y,S)}function c(y,_){let S=i[y.id];S===void 0&&(g(y),S=d(y),i[y.id]=S,y.addEventListener("dispose",f));const R=_.program;n.updateUBOMapping(y,R);const w=t.render.frame;a[y.id]!==w&&(u(y),a[y.id]=w)}function d(y){const _=h();y.__bindingPointIndex=_;const S=s.createBuffer(),R=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,R,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,S),S}function h(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=i[y.id],S=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,T=S.length;w<T;w++){const L=Array.isArray(S[w])?S[w]:[S[w]];for(let $=0,x=L.length;$<x;$++){const E=L[$];if(p(E,w,$,R)===!0){const O=E.__offset,I=Array.isArray(E.value)?E.value:[E.value];let V=0;for(let Y=0;Y<I.length;Y++){const B=I[Y],Z=v(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,O+V,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,V),V+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,_,S,R){const w=y.value,T=_+"_"+S;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const L=R[T];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return R[T]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){const _=y.uniforms;let S=0;const R=16;for(let T=0,L=_.length;T<L;T++){const $=Array.isArray(_[T])?_[T]:[_[T]];for(let x=0,E=$.length;x<E;x++){const O=$[x],I=Array.isArray(O.value)?O.value:[O.value];for(let V=0,Y=I.length;V<Y;V++){const B=I[V],Z=v(B),q=S%R,ft=q%Z.boundary,ht=q+ft;S+=ft,ht!==0&&R-ht<Z.storage&&(S+=R-ht),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=Z.storage}}}const w=S%R;return w>0&&(S+=R-w),y.__size=S,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function f(y){const _=y.target;_.removeEventListener("dispose",f);const S=r.indexOf(_.__bindingPointIndex);r.splice(S,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete a[_.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}class _0{constructor(t={}){const{canvas:e=au(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const p=new Uint32Array(4),g=new Int32Array(4);let v=null,f=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=Vn,this.toneMappingExposure=1;const _=this;let S=!1,R=0,w=0,T=null,L=-1,$=null;const x=new fe,E=new fe;let O=null;const I=new qt(0);let V=0,Y=e.width,B=e.height,Z=1,q=null,ft=null;const ht=new fe(0,0,Y,B),yt=new fe(0,0,Y,B);let pt=!1;const $t=new nl;let G=!1,tt=!1;const j=new pe,nt=new pe,ot=new P,xt=new fe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Bt(){return T===null?Z:1}let C=n;function ce(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qo}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",St,!1),C===null){const N="webgl2";if(C=ce(N,b),C===null)throw ce(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Xt,jt,Ft,he,zt,A,M,z,J,it,Q,Pt,gt,At,ne,at,Mt,Gt,Ht,dt,Qt,Vt,de,D;function Tt(){Xt=new bm(C),Xt.init(),Vt=new c0(C,Xt),jt=new xm(C,Xt,t,Vt),Ft=new r0(C),jt.reverseDepthBuffer&&Ft.buffers.depth.setReversed(!0),he=new wm(C),zt=new qg,A=new l0(C,Xt,Ft,zt,jt,Vt,he),M=new ym(_),z=new Em(_),J=new Du(C),de=new gm(C,J),it=new Tm(C,J,he,de),Q=new Cm(C,it,J,he),Ht=new Rm(C,jt,A),at=new _m(zt),Pt=new Wg(_,M,z,Xt,jt,de,at),gt=new v0(_,zt),At=new Xg,ne=new Qg(Xt),Gt=new mm(_,M,z,Ft,Q,u,l),Mt=new s0(_,Q,jt),D=new x0(C,he,jt,Ft),dt=new vm(C,Xt,he),Qt=new Am(C,Xt,he),he.programs=Pt.programs,_.capabilities=jt,_.extensions=Xt,_.properties=zt,_.renderLists=At,_.shadowMap=Mt,_.state=Ft,_.info=he}Tt();const X=new m0(_,C);this.xr=X,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(b){b!==void 0&&(Z=b,this.setSize(Y,B,!1))},this.getSize=function(b){return b.set(Y,B)},this.setSize=function(b,N,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,B=N,e.width=Math.floor(b*Z),e.height=Math.floor(N*Z),H===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Y*Z,B*Z).floor()},this.setDrawingBufferSize=function(b,N,H){Y=b,B=N,Z=H,e.width=Math.floor(b*H),e.height=Math.floor(N*H),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(x)},this.getViewport=function(b){return b.copy(ht)},this.setViewport=function(b,N,H,W){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,N,H,W),Ft.viewport(x.copy(ht).multiplyScalar(Z).round())},this.getScissor=function(b){return b.copy(yt)},this.setScissor=function(b,N,H,W){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,N,H,W),Ft.scissor(E.copy(yt).multiplyScalar(Z).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(b){Ft.setScissorTest(pt=b)},this.setOpaqueSort=function(b){q=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(b=!0,N=!0,H=!0){let W=0;if(b){let U=!1;if(T!==null){const rt=T.texture.format;U=rt===Qo||rt===Jo||rt===jo}if(U){const rt=T.texture.type,_t=rt===qn||rt===Ri||rt===Os||rt===ss||rt===Yo||rt===Ko,wt=Gt.getClearColor(),ut=Gt.getClearAlpha(),Ut=wt.r,kt=wt.g,It=wt.b;_t?(p[0]=Ut,p[1]=kt,p[2]=It,p[3]=ut,C.clearBufferuiv(C.COLOR,0,p)):(g[0]=Ut,g[1]=kt,g[2]=It,g[3]=ut,C.clearBufferiv(C.COLOR,0,g))}else W|=C.COLOR_BUFFER_BIT}N&&(W|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),At.dispose(),ne.dispose(),zt.dispose(),M.dispose(),z.dispose(),Q.dispose(),de.dispose(),D.dispose(),Pt.dispose(),X.dispose(),X.removeEventListener("sessionstart",fs),X.removeEventListener("sessionend",zs),In.stop()};function et(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const b=he.autoReset,N=Mt.enabled,H=Mt.autoUpdate,W=Mt.needsUpdate,U=Mt.type;Tt(),he.autoReset=b,Mt.enabled=N,Mt.autoUpdate=H,Mt.needsUpdate=W,Mt.type=U}function St(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Wt(b){const N=b.target;N.removeEventListener("dispose",Wt),be(N)}function be(b){ze(b),zt.remove(b)}function ze(b){const N=zt.get(b).programs;N!==void 0&&(N.forEach(function(H){Pt.releaseProgram(H)}),b.isShaderMaterial&&Pt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,H,W,U,rt){N===null&&(N=Rt);const _t=U.isMesh&&U.matrixWorld.determinant()<0,wt=Vs(b,N,H,W,U);Ft.setMaterial(W,_t);let ut=H.index,Ut=1;if(W.wireframe===!0){if(ut=it.getWireframeAttribute(H),ut===void 0)return;Ut=2}const kt=H.drawRange,It=H.attributes.position;let re=kt.start*Ut,ue=(kt.start+kt.count)*Ut;rt!==null&&(re=Math.max(re,rt.start*Ut),ue=Math.min(ue,(rt.start+rt.count)*Ut)),ut!==null?(re=Math.max(re,0),ue=Math.min(ue,ut.count)):It!=null&&(re=Math.max(re,0),ue=Math.min(ue,It.count));const me=ue-re;if(me<0||me===1/0)return;de.setup(U,W,wt,H,ut);let Fe,ae=dt;if(ut!==null&&(Fe=J.get(ut),ae=Qt,ae.setIndex(Fe)),U.isMesh)W.wireframe===!0?(Ft.setLineWidth(W.wireframeLinewidth*Bt()),ae.setMode(C.LINES)):ae.setMode(C.TRIANGLES);else if(U.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),Ft.setLineWidth(Dt*Bt()),U.isLineSegments?ae.setMode(C.LINES):U.isLineLoop?ae.setMode(C.LINE_LOOP):ae.setMode(C.LINE_STRIP)}else U.isPoints?ae.setMode(C.POINTS):U.isSprite&&ae.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ae.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ae.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Dt=U._multiDrawStarts,Le=U._multiDrawCounts,ie=U._multiDrawCount,Xe=ut?J.get(ut).bytesPerElement:1,Kn=zt.get(W).currentProgram.getUniforms();for(let Ye=0;Ye<ie;Ye++)Kn.setValue(C,"_gl_DrawID",Ye),ae.render(Dt[Ye]/Xe,Le[Ye])}else if(U.isInstancedMesh)ae.renderInstances(re,me,U.count);else if(H.isInstancedBufferGeometry){const Dt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Le=Math.min(H.instanceCount,Dt);ae.renderInstances(re,me,Le)}else ae.render(re,me)};function Jt(b,N,H){b.transparent===!0&&b.side===Pe&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,Pi(b,N,H),b.side=li,b.needsUpdate=!0,Pi(b,N,H),b.side=Pe):Pi(b,N,H)}this.compile=function(b,N,H=null){H===null&&(H=b),f=ne.get(H),f.init(N),y.push(f),H.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),b!==H&&b.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const W=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const rt=U.material;if(rt)if(Array.isArray(rt))for(let _t=0;_t<rt.length;_t++){const wt=rt[_t];Jt(wt,H,U),W.add(wt)}else Jt(rt,H,U),W.add(rt)}),y.pop(),f=null,W},this.compileAsync=function(b,N,H=null){const W=this.compile(b,N,H);return new Promise(U=>{function rt(){if(W.forEach(function(_t){zt.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){U(b);return}setTimeout(rt,10)}Xt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ye=null;function mn(b){ye&&ye(b)}function fs(){In.stop()}function zs(){In.start()}const In=new Ch;In.setAnimationLoop(mn),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(b){ye=b,X.setAnimationLoop(b),b===null?In.stop():In.start()},X.addEventListener("sessionstart",fs),X.addEventListener("sessionend",zs),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,T),f=ne.get(b,y.length),f.init(N),y.push(f),nt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$t.setFromProjectionMatrix(nt),tt=this.localClippingEnabled,G=at.init(this.clippingPlanes,tt),v=At.get(b,m.length),v.init(),m.push(v),X.enabled===!0&&X.isPresenting===!0){const rt=_.xr.getDepthSensingMesh();rt!==null&&ps(rt,N,-1/0,_.sortObjects)}ps(b,N,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(q,ft),bt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,bt&&Gt.addToRenderList(v,b),this.info.render.frame++,G===!0&&at.beginShadows();const H=f.state.shadowsArray;Mt.render(H,b,N),G===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=v.opaque,U=v.transmissive;if(f.setupLights(),N.isArrayCamera){const rt=N.cameras;if(U.length>0)for(let _t=0,wt=rt.length;_t<wt;_t++){const ut=rt[_t];Hs(W,U,b,ut)}bt&&Gt.render(b);for(let _t=0,wt=rt.length;_t<wt;_t++){const ut=rt[_t];Gs(v,b,ut,ut.viewport)}}else U.length>0&&Hs(W,U,b,N),bt&&Gt.render(b),Gs(v,b,N);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(_,b,N),de.resetDefaultState(),L=-1,$=null,y.pop(),y.length>0?(f=y[y.length-1],G===!0&&at.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function ps(b,N,H,W){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$t.intersectsSprite(b)){W&&xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(nt);const _t=Q.update(b),wt=b.material;wt.visible&&v.push(b,_t,wt,H,xt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$t.intersectsObject(b))){const _t=Q.update(b),wt=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),xt.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),xt.copy(_t.boundingSphere.center)),xt.applyMatrix4(b.matrixWorld).applyMatrix4(nt)),Array.isArray(wt)){const ut=_t.groups;for(let Ut=0,kt=ut.length;Ut<kt;Ut++){const It=ut[Ut],re=wt[It.materialIndex];re&&re.visible&&v.push(b,_t,re,H,xt.z,It)}}else wt.visible&&v.push(b,_t,wt,H,xt.z,null)}}const rt=b.children;for(let _t=0,wt=rt.length;_t<wt;_t++)ps(rt[_t],N,H,W)}function Gs(b,N,H,W){const U=b.opaque,rt=b.transmissive,_t=b.transparent;f.setupLightsView(H),G===!0&&at.setGlobalState(_.clippingPlanes,H),W&&Ft.viewport(x.copy(W)),U.length>0&&Xn(U,N,H),rt.length>0&&Xn(rt,N,H),_t.length>0&&Xn(_t,N,H),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Hs(b,N,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new ci(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?ks:qn,minFilter:Ei,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const rt=f.state.transmissionRenderTarget[W.id],_t=W.viewport||x;rt.setSize(_t.z,_t.w);const wt=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(I),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),bt&&Gt.render(H);const ut=_.toneMapping;_.toneMapping=Vn;const Ut=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),G===!0&&at.setGlobalState(_.clippingPlanes,W),Xn(b,H,W),A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let It=0,re=N.length;It<re;It++){const ue=N[It],me=ue.object,Fe=ue.geometry,ae=ue.material,Dt=ue.group;if(ae.side===Pe&&me.layers.test(W.layers)){const Le=ae.side;ae.side=je,ae.needsUpdate=!0,Yn(me,H,W,Fe,ae,Dt),ae.side=Le,ae.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt))}_.setRenderTarget(wt),_.setClearColor(I,V),Ut!==void 0&&(W.viewport=Ut),_.toneMapping=ut}function Xn(b,N,H){const W=N.isScene===!0?N.overrideMaterial:null;for(let U=0,rt=b.length;U<rt;U++){const _t=b[U],wt=_t.object,ut=_t.geometry,Ut=W===null?_t.material:W,kt=_t.group;wt.layers.test(H.layers)&&Yn(wt,N,H,ut,Ut,kt)}}function Yn(b,N,H,W,U,rt){b.onBeforeRender(_,N,H,W,U,rt),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(_,N,H,W,b,rt),U.transparent===!0&&U.side===Pe&&U.forceSinglePass===!1?(U.side=je,U.needsUpdate=!0,_.renderBufferDirect(H,N,W,U,b,rt),U.side=li,U.needsUpdate=!0,_.renderBufferDirect(H,N,W,U,b,rt),U.side=Pe):_.renderBufferDirect(H,N,W,U,b,rt),b.onAfterRender(_,N,H,W,U,rt)}function Pi(b,N,H){N.isScene!==!0&&(N=Rt);const W=zt.get(b),U=f.state.lights,rt=f.state.shadowsArray,_t=U.state.version,wt=Pt.getParameters(b,U.state,rt,N,H),ut=Pt.getProgramCacheKey(wt);let Ut=W.programs;W.environment=b.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(b.isMeshStandardMaterial?z:M).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Wt),Ut=new Map,W.programs=Ut);let kt=Ut.get(ut);if(kt!==void 0){if(W.currentProgram===kt&&W.lightsStateVersion===_t)return gs(b,wt),kt}else wt.uniforms=Pt.getUniforms(b),b.onBeforeCompile(wt,_),kt=Pt.acquireProgram(wt,ut),Ut.set(ut,kt),W.uniforms=wt.uniforms;const It=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=at.uniform),gs(b,wt),W.needsLights=Ws(b),W.lightsStateVersion=_t,W.needsLights&&(It.ambientLightColor.value=U.state.ambient,It.lightProbe.value=U.state.probe,It.directionalLights.value=U.state.directional,It.directionalLightShadows.value=U.state.directionalShadow,It.spotLights.value=U.state.spot,It.spotLightShadows.value=U.state.spotShadow,It.rectAreaLights.value=U.state.rectArea,It.ltc_1.value=U.state.rectAreaLTC1,It.ltc_2.value=U.state.rectAreaLTC2,It.pointLights.value=U.state.point,It.pointLightShadows.value=U.state.pointShadow,It.hemisphereLights.value=U.state.hemi,It.directionalShadowMap.value=U.state.directionalShadowMap,It.directionalShadowMatrix.value=U.state.directionalShadowMatrix,It.spotShadowMap.value=U.state.spotShadowMap,It.spotLightMatrix.value=U.state.spotLightMatrix,It.spotLightMap.value=U.state.spotLightMap,It.pointShadowMap.value=U.state.pointShadowMap,It.pointShadowMatrix.value=U.state.pointShadowMatrix),W.currentProgram=kt,W.uniformsList=null,kt}function ms(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=La.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function gs(b,N){const H=zt.get(b);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Vs(b,N,H,W,U){N.isScene!==!0&&(N=Rt),A.resetTextureUnits();const rt=N.fog,_t=W.isMeshStandardMaterial?N.environment:null,wt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:$n,ut=(W.isMeshStandardMaterial?z:M).get(W.envMap||_t),Ut=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!H.morphAttributes.position,re=!!H.morphAttributes.normal,ue=!!H.morphAttributes.color;let me=Vn;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(me=_.toneMapping);const Fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ae=Fe!==void 0?Fe.length:0,Dt=zt.get(W),Le=f.state.lights;if(G===!0&&(tt===!0||b!==$)){const Qe=b===$&&W.id===L;at.setState(W,b,Qe)}let ie=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Le.state.version||Dt.outputColorSpace!==wt||U.isBatchedMesh&&Dt.batching===!1||!U.isBatchedMesh&&Dt.batching===!0||U.isBatchedMesh&&Dt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Dt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Dt.instancing===!1||!U.isInstancedMesh&&Dt.instancing===!0||U.isSkinnedMesh&&Dt.skinning===!1||!U.isSkinnedMesh&&Dt.skinning===!0||U.isInstancedMesh&&Dt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Dt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Dt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Dt.instancingMorph===!1&&U.morphTexture!==null||Dt.envMap!==ut||W.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==at.numPlanes||Dt.numIntersection!==at.numIntersection)||Dt.vertexAlphas!==Ut||Dt.vertexTangents!==kt||Dt.morphTargets!==It||Dt.morphNormals!==re||Dt.morphColors!==ue||Dt.toneMapping!==me||Dt.morphTargetsCount!==ae)&&(ie=!0):(ie=!0,Dt.__version=W.version);let Xe=Dt.currentProgram;ie===!0&&(Xe=Pi(W,N,U));let Kn=!1,Ye=!1,di=!1;const ve=Xe.getUniforms(),nn=Dt.uniforms;if(Ft.useProgram(Xe.program)&&(Kn=!0,Ye=!0,di=!0),W.id!==L&&(L=W.id,Ye=!0),Kn||$!==b){jt.reverseDepthBuffer?(j.copy(b.projectionMatrix),ou(j),lu(j),ve.setValue(C,"projectionMatrix",j)):ve.setValue(C,"projectionMatrix",b.projectionMatrix),ve.setValue(C,"viewMatrix",b.matrixWorldInverse);const Qe=ve.map.cameraPosition;Qe!==void 0&&Qe.setValue(C,ot.setFromMatrixPosition(b.matrixWorld)),jt.logarithmicDepthBuffer&&ve.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,Ye=!0,di=!0)}if(U.isSkinnedMesh){ve.setOptional(C,U,"bindMatrix"),ve.setOptional(C,U,"bindMatrixInverse");const Qe=U.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ve.setValue(C,"boneTexture",Qe.boneTexture,A))}U.isBatchedMesh&&(ve.setOptional(C,U,"batchingTexture"),ve.setValue(C,"batchingTexture",U._matricesTexture,A),ve.setOptional(C,U,"batchingIdTexture"),ve.setValue(C,"batchingIdTexture",U._indirectTexture,A),ve.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&ve.setValue(C,"batchingColorTexture",U._colorsTexture,A));const Zn=H.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&Ht.update(U,H,Xe),(Ye||Dt.receiveShadow!==U.receiveShadow)&&(Dt.receiveShadow=U.receiveShadow,ve.setValue(C,"receiveShadow",U.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(nn.envMap.value=ut,nn.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),Ye&&(ve.setValue(C,"toneMappingExposure",_.toneMappingExposure),Dt.needsLights&&vs(nn,di),rt&&W.fog===!0&&gt.refreshFogUniforms(nn,rt),gt.refreshMaterialUniforms(nn,W,Z,B,f.state.transmissionRenderTarget[b.id]),La.upload(C,ms(Dt),nn,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(La.upload(C,ms(Dt),nn,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(C,"center",U.center),ve.setValue(C,"modelViewMatrix",U.modelViewMatrix),ve.setValue(C,"normalMatrix",U.normalMatrix),ve.setValue(C,"modelMatrix",U.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Qe=W.uniformsGroups;for(let xs=0,F=Qe.length;xs<F;xs++){const K=Qe[xs];D.update(K,Xe),D.bind(K,Xe)}}return Xe}function vs(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ws(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,N,H){zt.get(b.texture).__webglTexture=N,zt.get(b.depthTexture).__webglTexture=H;const W=zt.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const H=zt.get(b);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,H=0){T=b,R=N,w=H;let W=!0,U=null,rt=!1,_t=!1;if(b){const ut=zt.get(b);if(ut.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(C.FRAMEBUFFER,null),W=!1;else if(ut.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(ut.__hasExternalTextures)A.rebindTextures(b,zt.get(b.texture).__webglTexture,zt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const It=b.depthTexture;if(ut.__boundDepthTexture!==It){if(It!==null&&zt.has(It)&&(b.width!==It.image.width||b.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(_t=!0);const kt=zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?U=kt[N][H]:U=kt[N],rt=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?U=zt.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?U=kt[H]:U=kt,x.copy(b.viewport),E.copy(b.scissor),O=b.scissorTest}else x.copy(ht).multiplyScalar(Z).floor(),E.copy(yt).multiplyScalar(Z).floor(),O=pt;if(Ft.bindFramebuffer(C.FRAMEBUFFER,U)&&W&&Ft.drawBuffers(b,U),Ft.viewport(x),Ft.scissor(E),Ft.setScissorTest(O),rt){const ut=zt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,H)}else if(_t){const ut=zt.get(b.texture),Ut=N||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ut.__webglTexture,H||0,Ut)}L=-1},this.readRenderTargetPixels=function(b,N,H,W,U,rt,_t){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){Ft.bindFramebuffer(C.FRAMEBUFFER,wt);try{const ut=b.texture,Ut=ut.format,kt=ut.type;if(!jt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-W&&H>=0&&H<=b.height-U&&C.readPixels(N,H,W,U,Vt.convert(Ut),Vt.convert(kt),rt)}finally{const ut=T!==null?zt.get(T).__webglFramebuffer:null;Ft.bindFramebuffer(C.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(b,N,H,W,U,rt,_t){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){const ut=b.texture,Ut=ut.format,kt=ut.type;if(!jt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-W&&H>=0&&H<=b.height-U){Ft.bindFramebuffer(C.FRAMEBUFFER,wt);const It=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,It),C.bufferData(C.PIXEL_PACK_BUFFER,rt.byteLength,C.STREAM_READ),C.readPixels(N,H,W,U,Vt.convert(Ut),Vt.convert(kt),0);const re=T!==null?zt.get(T).__webglFramebuffer:null;Ft.bindFramebuffer(C.FRAMEBUFFER,re);const ue=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ru(C,ue,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,It),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,rt),C.deleteBuffer(It),C.deleteSync(ue),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,H=0){b.isTexture!==!0&&(Ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-H),U=Math.floor(b.image.width*W),rt=Math.floor(b.image.height*W),_t=N!==null?N.x:0,wt=N!==null?N.y:0;A.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,_t,wt,U,rt),Ft.unbindTexture()},this.copyTextureToTexture=function(b,N,H=null,W=null,U=0){b.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],N=arguments[2],U=arguments[3]||0,H=null);let rt,_t,wt,ut,Ut,kt;H!==null?(rt=H.max.x-H.min.x,_t=H.max.y-H.min.y,wt=H.min.x,ut=H.min.y):(rt=b.image.width,_t=b.image.height,wt=0,ut=0),W!==null?(Ut=W.x,kt=W.y):(Ut=0,kt=0);const It=Vt.convert(N.format),re=Vt.convert(N.type);A.setTexture2D(N,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const ue=C.getParameter(C.UNPACK_ROW_LENGTH),me=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Fe=C.getParameter(C.UNPACK_SKIP_PIXELS),ae=C.getParameter(C.UNPACK_SKIP_ROWS),Dt=C.getParameter(C.UNPACK_SKIP_IMAGES),Le=b.isCompressedTexture?b.mipmaps[U]:b.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Le.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Le.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wt),C.pixelStorei(C.UNPACK_SKIP_ROWS,ut),b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,U,Ut,kt,rt,_t,It,re,Le.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,U,Ut,kt,Le.width,Le.height,It,Le.data):C.texSubImage2D(C.TEXTURE_2D,U,Ut,kt,rt,_t,It,re,Le),C.pixelStorei(C.UNPACK_ROW_LENGTH,ue),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,me),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,ae),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Dt),U===0&&N.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),Ft.unbindTexture()},this.copyTextureToTexture3D=function(b,N,H=null,W=null,U=0){b.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,b=arguments[2],N=arguments[3],U=arguments[4]||0);let rt,_t,wt,ut,Ut,kt,It,re,ue;const me=b.isCompressedTexture?b.mipmaps[U]:b.image;H!==null?(rt=H.max.x-H.min.x,_t=H.max.y-H.min.y,wt=H.max.z-H.min.z,ut=H.min.x,Ut=H.min.y,kt=H.min.z):(rt=me.width,_t=me.height,wt=me.depth,ut=0,Ut=0,kt=0),W!==null?(It=W.x,re=W.y,ue=W.z):(It=0,re=0,ue=0);const Fe=Vt.convert(N.format),ae=Vt.convert(N.type);let Dt;if(N.isData3DTexture)A.setTexture3D(N,0),Dt=C.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)A.setTexture2DArray(N,0),Dt=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const Le=C.getParameter(C.UNPACK_ROW_LENGTH),ie=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Xe=C.getParameter(C.UNPACK_SKIP_PIXELS),Kn=C.getParameter(C.UNPACK_SKIP_ROWS),Ye=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,me.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,me.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ut),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ut),C.pixelStorei(C.UNPACK_SKIP_IMAGES,kt),b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Dt,U,It,re,ue,rt,_t,wt,Fe,ae,me.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Dt,U,It,re,ue,rt,_t,wt,Fe,me.data):C.texSubImage3D(Dt,U,It,re,ue,rt,_t,wt,Fe,ae,me),C.pixelStorei(C.UNPACK_ROW_LENGTH,Le),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ie),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Xe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Kn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ye),U===0&&N.generateMipmaps&&C.generateMipmap(Dt),Ft.unbindTexture()},this.initRenderTarget=function(b){zt.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Ft.unbindTexture()},this.resetState=function(){R=0,w=0,T=null,Ft.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===tl?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===qa?"display-p3":"srgb"}}class al{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new al(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rl extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class y0 extends We{constructor(t=null,e=1,n=1,i,a,r,o,l,c=Ae,d=Ae,h,u){super(null,r,o,l,c,d,i,a,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pc extends un{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new pe,mc=new pe,fa=[],gc=new Li,M0=new pe,bs=new ct,Ts=new cs;class bn extends ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,M0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),gc.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(gc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Ts.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,$i),mc.multiplyMatrices(n,$i),bs.matrixWorld=mc,bs.raycast(t,fa);for(let r=0,o=fa.length;r<o;r++){const l=fa[r];l.instanceId=a,l.object=this,e.push(l)}fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new y0(new Float32Array(i*this.count),i,this.count,Zo,Cn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Uh extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vc=new pe,No=new Mh,pa=new cs,ma=new P;class S0 extends we{constructor(t=new en,e=new Uh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),pa.radius+=a,t.ray.intersectsSphere(pa)===!1)return;vc.copy(i).invert(),No.copy(t.ray).applyMatrix4(vc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,v=p;g<v;g++){const f=c.getX(g);ma.fromBufferAttribute(h,f),xc(ma,f,l,i,t,e,this)}}else{const u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=u,v=p;g<v;g++)ma.fromBufferAttribute(h,g),xc(ma,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function xc(s,t,e,n,i,a,r){const o=No.distanceSqToPoint(s);if(o<e){const l=new P;No.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ol extends We{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class E0{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const d=n[i],u=n[i+1]-d,p=(r-d)/u;return(i+p)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new ee:new P);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],a=[],r=[],o=new P,l=new pe;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new P)}a[0]=new P,r[0]=new P;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Be(i[p-1].dot(i[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(i[p],a[p])}if(e===!0){let p=Math.acos(Be(a[0].dot(a[t]),-1,1));p/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function ll(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,h){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,p=(o-r)/d-(l-r)/(d+h)+(l-o)/h;u*=d,p*=d,i(r,o,u,p)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const ga=new P,Cr=new ll,Lr=new ll,Pr=new ll;class b0 extends E0{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%a]:(ga.subVectors(i[0],i[1]).add(i[0]),c=ga);const h=i[o%a],u=i[(o+1)%a];if(this.closed||o+2<a?d=i[(o+2)%a]:(ga.subVectors(i[a-1],i[a-2]).add(i[a-1]),d=ga),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Cr.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,v,f),Lr.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,v,f),Pr.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,v,f)}else this.curveType==="catmullrom"&&(Cr.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Lr.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Pr.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(Cr.calc(l),Lr.calc(l),Pr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Ln extends en{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],h=[],u=[],p=[];let g=0;const v=[],f=n/2;let m=0;y(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function y(){const S=new P,R=new P;let w=0;const T=(e-t)/n;for(let L=0;L<=a;L++){const $=[],x=L/a,E=x*(e-t)+t;for(let O=0;O<=i;O++){const I=O/i,V=I*l+o,Y=Math.sin(V),B=Math.cos(V);R.x=E*Y,R.y=-x*n+f,R.z=E*B,h.push(R.x,R.y,R.z),S.set(Y,T,B).normalize(),u.push(S.x,S.y,S.z),p.push(I,1-x),$.push(g++)}v.push($)}for(let L=0;L<i;L++)for(let $=0;$<a;$++){const x=v[$][L],E=v[$+1][L],O=v[$+1][L+1],I=v[$][L+1];t>0&&(d.push(x,E,I),w+=3),e>0&&(d.push(E,O,I),w+=3)}c.addGroup(m,w,0),m+=w}function _(S){const R=g,w=new ee,T=new P;let L=0;const $=S===!0?t:e,x=S===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,f*x,0),u.push(0,x,0),p.push(.5,.5),g++;const E=g;for(let O=0;O<=i;O++){const V=O/i*l+o,Y=Math.cos(V),B=Math.sin(V);T.x=$*B,T.y=f*x,T.z=$*Y,h.push(T.x,T.y,T.z),u.push(0,x,0),w.x=Y*.5+.5,w.y=B*.5*x+.5,p.push(w.x,w.y),g++}for(let O=0;O<i;O++){const I=R+O,V=E+O;S===!0?d.push(V,V+1,I):d.push(V+1,V,I),L+=3}c.addGroup(m,L,S===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bi extends Ln{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new bi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xa extends en{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),d(),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(a.slice(),3)),this.setAttribute("uv",new Re(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new P,S=new P,R=new P;for(let w=0;w<e.length;w+=3)p(e[w+0],_),p(e[w+1],S),p(e[w+2],R),l(_,S,R,y)}function l(y,_,S,R){const w=R+1,T=[];for(let L=0;L<=w;L++){T[L]=[];const $=y.clone().lerp(S,L/w),x=_.clone().lerp(S,L/w),E=w-L;for(let O=0;O<=E;O++)O===0&&L===w?T[L][O]=$:T[L][O]=$.clone().lerp(x,O/E)}for(let L=0;L<w;L++)for(let $=0;$<2*(w-L)-1;$++){const x=Math.floor($/2);$%2===0?(u(T[L][x+1]),u(T[L+1][x]),u(T[L][x])):(u(T[L][x+1]),u(T[L+1][x+1]),u(T[L+1][x]))}}function c(y){const _=new P;for(let S=0;S<a.length;S+=3)_.x=a[S+0],_.y=a[S+1],_.z=a[S+2],_.normalize().multiplyScalar(y),a[S+0]=_.x,a[S+1]=_.y,a[S+2]=_.z}function d(){const y=new P;for(let _=0;_<a.length;_+=3){y.x=a[_+0],y.y=a[_+1],y.z=a[_+2];const S=f(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;r.push(S,1-R)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const _=r[y+0],S=r[y+2],R=r[y+4],w=Math.max(_,S,R),T=Math.min(_,S,R);w>.9&&T<.1&&(_<.2&&(r[y+0]+=1),S<.2&&(r[y+2]+=1),R<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function p(y,_){const S=y*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function g(){const y=new P,_=new P,S=new P,R=new P,w=new ee,T=new ee,L=new ee;for(let $=0,x=0;$<a.length;$+=9,x+=6){y.set(a[$+0],a[$+1],a[$+2]),_.set(a[$+3],a[$+4],a[$+5]),S.set(a[$+6],a[$+7],a[$+8]),w.set(r[x+0],r[x+1]),T.set(r[x+2],r[x+3]),L.set(r[x+4],r[x+5]),R.copy(y).add(_).add(S).divideScalar(3);const E=f(R);v(w,x+0,y,E),v(T,x+2,_,E),v(L,x+4,S,E)}}function v(y,_,S,R){R<0&&y.x===1&&(r[_]=y.x-1),S.x===0&&S.z===0&&(r[_]=R/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.vertices,t.indices,t.radius,t.details)}}class cl extends Xa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class za extends Xa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new za(t.radius,t.detail)}}class Ai extends en{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new P,u=new P,p=[],g=[],v=[],f=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let S=0;m===0&&r===0?S=.5/e:m===n&&l===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){const w=R/e;h.x=-t*Math.cos(i+w*a)*Math.sin(r+_*o),h.y=t*Math.cos(r+_*o),h.z=t*Math.sin(i+w*a)*Math.sin(r+_*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),f.push(w+S,1-_),y.push(c++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const _=d[m][y+1],S=d[m][y],R=d[m+1][y],w=d[m+1][y+1];(m!==0||r>0)&&p.push(_,S,w),(m!==n-1||l<Math.PI)&&p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ya extends en{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],d=new P,h=new P,u=new P;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*a,f=p/n*Math.PI*2;h.x=(t+e*Math.cos(f))*Math.cos(v),h.y=(t+e*Math.cos(f))*Math.sin(v),h.z=e*Math.sin(f),o.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,f=(i+1)*(p-1)+g-1,m=(i+1)*(p-1)+g,y=(i+1)*p+g;r.push(v,f,y),r.push(f,m,y)}this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nt extends hs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qt(16777215),this.specular=new qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ka extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Oh extends Ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ir=new pe,_c=new P,yc=new P;class Fh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_c.setFromMatrixPosition(t.matrixWorld),e.position.copy(_c),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),Ir.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ir),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ir)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mc=new pe,As=new P,Dr=new P;class T0 extends Fh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),Dr.copy(n.position),Dr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dr),n.updateMatrixWorld(),i.makeTranslation(-As.x,-As.y,-As.z),Mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc)}}class A0 extends Ka{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new T0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class w0 extends Fh{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pa extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new w0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class kh extends Ka{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qo);const Sc={"320x180":[320,180],"426x240":[426,240],"640x360":[640,360]},Nr=["320x180","426x240","640x360"];class R0{renderer;canvas;target;quadScene;quadCamera;quadMat;quad;width;height;resName="426x240";constructor(t,e="426x240"){this.canvas=t,this.renderer=new _0({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=hn,this.renderer.toneMapping=Vn,this.renderer.shadowMap.enabled=!1,this.renderer.autoClear=!1;const[n,i]=Sc[e];this.width=n,this.height=i,this.resName=e,this.target=this.makeTarget(n,i),this.quadScene=new rl,this.quadCamera=new il(-1,1,1,-1,0,1),this.quadMat=new Oe({map:this.target.texture,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new ct(new Ie(2,2),this.quadMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.renderer.setSize(n,i,!1),this.canvas.width=n,this.canvas.height=i,this.resize()}makeTarget(t,e){const n=new ci(t,e,{minFilter:Ae,magFilter:Ae,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,samples:0});return n.texture.colorSpace=$n,n}setResolution(t){if(t===this.resName)return;const[e,n]=Sc[t];this.resName=t,this.width=e,this.height=n,this.target.dispose(),this.target=this.makeTarget(e,n),this.quadMat.map=this.target.texture,this.quadMat.needsUpdate=!0,this.renderer.setSize(e,n,!1),this.canvas.width=e,this.canvas.height=n,this.resize()}get resolutionName(){return this.resName}cycleResolution(){const t=Nr.indexOf(this.resName),e=Nr[(t+1)%Nr.length];return this.setResolution(e),e}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.width/this.height;let i=t,a=e;t/e>n?i=e*n:a=t/n,this.canvas.style.width=`${Math.round(i)}px`,this.canvas.style.height=`${Math.round(a)}px`}render(t,e){this.renderer.setRenderTarget(this.target),this.renderer.clear(),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.quadScene,this.quadCamera)}}const ts=["throttle","brake","left","right","handbrake","ers"],Uo={throttle:"THROTTLE",brake:"BRAKE / REVERSE",left:"STEER LEFT",right:"STEER RIGHT",handbrake:"HANDBRAKE",ers:"ERS BOOST"},Ec={Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",ArrowUp:"UP",ArrowDown:"DOWN",ArrowLeft:"LEFT",ArrowRight:"RIGHT",Enter:"ENTER",Tab:"TAB",Backspace:"BKSP",CapsLock:"CAPS",Comma:"COMMA",Period:"PERIOD",Slash:"SLASH",Semicolon:"SEMI",Quote:"QUOTE",BracketLeft:"[",BracketRight:"]",Backquote:"`",Minus:"-",Equal:"=",Backslash:"\\"};function wn(s){return s?Ec[s]?Ec[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?`NUM ${s.slice(6)}`:s.toUpperCase():"—"}const Is={ArrowUp:"DEFAULT THROTTLE",ArrowDown:"DEFAULT BRAKE / REVERSE",ArrowLeft:"DEFAULT STEER LEFT",ArrowRight:"DEFAULT STEER RIGHT",Escape:"PAUSE / BACK",KeyP:"CYCLE RENDER RESOLUTION",KeyM:"MUTE SOUND",KeyC:"CHANGE CAMERA",KeyR:"RESET CAR TO TRACK",KeyT:"TOGGLE TIMING TOWER",Enter:"CONFIRM / START RACE",Digit1:"PIT TYRE 1",Digit2:"PIT TYRE 2",Digit3:"PIT TYRE 3",Digit4:"PIT TYRE 4",Digit5:"PIT TYRE 5"};function C0(s,t,e){if(!t)return{ok:!1,reason:"NO KEY DETECTED"};if(Is[t])return{ok:!1,reason:`${wn(t)} IS RESERVED FOR ${Is[t]}`};for(const n of ts)if(n!==s&&e[n]===t)return{ok:!1,reason:`${wn(t)} IS ALREADY USED BY ${Uo[n]}`,duplicateOf:n};return{ok:!0}}function Bh(s){const t={},e=new Set;if(s&&typeof s=="object")for(const i of ts){const a=typeof s[i]=="string"?s[i]:"";a&&!e.has(a)&&!Is[a]&&(t[i]=a,e.add(a))}for(const i of ts){if(t[i])continue;const a=Wo[i];!e.has(a)&&!Is[a]&&(t[i]=a,e.add(a))}const n="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(const i of ts)if(!t[i])for(const a of n){const r=`Key${a}`;if(!e.has(r)&&!Is[r]){t[i]=r,e.add(r);break}}return t}function Ur(s,t,e=96){const n=[];for(let i=0;i<e;i++){const a=i/e*Math.PI*2;let r=1;for(const[o,l,c]of t)r+=o*Math.sin(l*a+c);n.push({x:Math.cos(a)*r*s,z:Math.sin(a)*r*s})}return n}const Ti=[{id:"builtin-harbor",name:"Harbor Point",builtin:!0,elevation:.7,points:Ur(182,[[.16,2,.4],[.07,3,1.1],[.03,5,.2]])},{id:"builtin-dune",name:"Dune Ridge",builtin:!0,elevation:1.4,points:Ur(196,[[.24,3,.5],[.08,5,2],[.025,8,.7]])},{id:"builtin-neon",name:"Neon Street",builtin:!0,elevation:.35,points:Ur(176,[[.13,2,1],[.12,4,.3],[.045,7,1.7]])}],Ee={tracks:"apexf1.tracks.v1",livery:"apexf1.livery.v1",bests:"apexf1.bests.v1",ghosts:"apexf1.ghosts.v1",champ:"apexf1.champ.v1",settings:"apexf1.settings.v1",difficulty:"apexf1.difficulty.v1",keys:"apexf1.keys.v1",graphics:"apexf1.graphics.v1",rules:"apexf1.rules.v1",audio:"apexf1.audio.v1",controller:"apexf1.controller.v1"},zh=["redwhite","bluewhite","yellowblack"],Gh=["daylight","sunset","night","wet"],L0=["rookie","pro","ace"],P0=["320x180","426x240","640x360"],I0=["stripes","swoop","twotone","block"],D0=["soft","medium","hard","inter","wet"];let Hh=null,bc=0;function N0(s){Hh=s}function U0(){const s=Date.now();s-bc<1500||(bc=s,Hh?.("SAVE FAILED · STORAGE UNAVAILABLE OR FULL"))}function fn(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function pn(s,t){try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch{return U0(),!1}}function En(s){return!!s&&typeof s=="object"&&!Array.isArray(s)}function dn(s,t,e,n){const i=typeof s=="number"&&Number.isFinite(s)?s:t;return Math.min(n,Math.max(e,i))}function wi(s,t,e){return typeof s=="string"&&t.includes(s)?s:e}function Or(s,t){return typeof s=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function Oo(s,t,e){return typeof s!="string"?t:s.trim().slice(0,e)||t}function O0(s,t=3){if(!Array.isArray(s))return null;const e=[];for(const n of s){if(!En(n))continue;const i=n.x,a=n.z;typeof i!="number"||typeof a!="number"||!Number.isFinite(i)||!Number.isFinite(a)||e.push({x:i,z:a})}return e.length>=t?e:null}function Vh(s){if(!En(s))return null;const t=O0(s.points,3);if(!t)return null;const n={id:typeof s.id=="string"&&s.id.trim()?s.id.trim().slice(0,80):`custom-${Date.now().toString(36)}`,name:Oo(s.name,"Custom Circuit",28),points:t,width:dn(s.width,Gn.width,10,30),kerb:wi(s.kerb,zh,Gn.kerb),updated:dn(s.updated,Date.now(),0,Number.MAX_SAFE_INTEGER)};if(Array.isArray(s.banking)){const i=s.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64).map(a=>Math.min(12,Math.max(0,a)));i.length&&(n.banking=i)}return typeof s.elevation=="number"&&Number.isFinite(s.elevation)&&(n.elevation=Math.min(4,Math.max(0,s.elevation))),Gh.includes(s.theme)&&(n.theme=s.theme),n}function F0(){const s=fn(Ee.tracks,[]);if(!Array.isArray(s))return[];const t=new Set,e=[];for(const n of s){const i=Vh(n);!i||t.has(i.id)||(t.add(i.id),e.push(i))}return e}function va(s){return pn(Ee.tracks,s)}function k0(){const s=fn(Ee.livery,{});if(!En(s))return{...Jn};const e=(typeof s.number=="string"?s.number:String(s.number??"")).replace(/[^0-9]/g,"").slice(0,2);return{teamName:Oo(s.teamName,Jn.teamName,22),driverName:Oo(s.driverName,Jn.driverName,16).toUpperCase(),number:e||Jn.number,primary:Or(s.primary,Jn.primary),secondary:Or(s.secondary,Jn.secondary),accent:Or(s.accent,Jn.accent),pattern:wi(s.pattern,I0,Jn.pattern)}}function B0(s){return pn(Ee.livery,s)}function z0(){const s=fn(Ee.settings,{});return En(s)?{width:dn(s.width,Gn.width,10,30),kerb:wi(s.kerb,zh,Gn.kerb),laps:Math.round(dn(s.laps,Gn.laps,1,10)),theme:wi(s.theme,Gh,Gn.theme),tyre:wi(s.tyre,D0,Gn.tyre),grid:Math.round(dn(s.grid,Gn.grid,1,10))}:{...Gn}}function Tc(s){return pn(Ee.settings,s)}function G0(){return wi(fn(Ee.difficulty,"pro"),L0,"pro")}function H0(s){return pn(Ee.difficulty,s)}function V0(){return Bh(fn(Ee.keys,null))}function W0(s){return pn(Ee.keys,Bh(s))}function q0(){const s=fn(Ee.graphics,{});return En(s)?{res:wi(s.res,P0,qs.res),crt:typeof s.crt=="boolean"?s.crt:qs.crt,steer:dn(s.steer,qs.steer,.3,2)}:{...qs}}function xa(s){return pn(Ee.graphics,s)}function $0(){const s=fn(Ee.rules,{});return En(s)?{penalties:typeof s.penalties=="boolean"?s.penalties:Qa.penalties,collisions:typeof s.collisions=="boolean"?s.collisions:Qa.collisions}:{...Qa}}function Fr(s){return pn(Ee.rules,s)}function Wh(){const s=fn(Ee.audio,null);if(En(s))return{master:dn(s.master,ui.master,0,1),engine:dn(s.engine,ui.engine,0,1),environment:dn(s.environment,ui.environment,0,1),effects:dn(s.effects,ui.effects,0,1),muted:typeof s.muted=="boolean"?s.muted:ui.muted};let t=ui.muted;try{t=localStorage.getItem("apexf1.sound")==="off"}catch{}return{...ui,muted:t}}function X0(s){return pn(Ee.audio,s)}function Y0(){const s=fn(Ee.controller,{});return En(s)?{enabled:typeof s.enabled=="boolean"?s.enabled:Rs.enabled,deadzone:dn(s.deadzone,Rs.deadzone,0,.5),sensitivity:dn(s.sensitivity,Rs.sensitivity,.3,2)}:{...Rs}}function K0(s){return pn(Ee.controller,s)}function hl(s){return typeof s=="number"&&Number.isFinite(s)&&s>.5&&s<3600*1e3}function dl(){const s=fn(Ee.bests,{});if(!En(s))return{};const t={};for(const[e,n]of Object.entries(s))hl(n)&&(t[e]=n);return t}function qh(s){return pn(Ee.bests,s)}function Ac(s){const e=dl()[s];return hl(e)?e:null}function Z0(s,t){if(!s||!hl(t))return!1;const e=dl(),n=e[s];return n&&n<=t?!1:(e[s]=t,qh(e))}function j0(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!En(e))continue;const{t:n,x:i,y:a,z:r,yaw:o}=e;if(!(typeof n!="number"||typeof i!="number"||typeof a!="number"||typeof r!="number"||typeof o!="number"||!Number.isFinite(n)||!Number.isFinite(i)||!Number.isFinite(a)||!Number.isFinite(r)||!Number.isFinite(o))&&(t.push({t:n,x:i,y:a,z:r,yaw:o}),t.length>=1e4))break}return t.length?t:null}function ul(){const s=fn(Ee.ghosts,{});if(!En(s))return{};const t={};for(const[e,n]of Object.entries(s)){const i=j0(n);i&&(t[e]=i)}return t}function $h(s){return pn(Ee.ghosts,s)}function J0(s,t){if(!s)return!1;const e=ul();return e[s]=t,$h(e)}function Q0(s){const e=ul()[s];return Array.isArray(e)&&e.length?e:null}function tv(s){const t=new Map;for(const h of Ti)t.set(h.name.toLowerCase(),h.id),t.set(kr(h.name),h.id);const e=new Map;for(const h of s)for(const u of new Set([h.name.toLowerCase(),kr(h.name)])){if(t.has(u))continue;const p=e.get(u)??new Set;p.add(h.id),e.set(u,p)}const n=new Map(t);for(const[h,u]of e)u.size===1&&n.set(h,u.values().next().value);const i=h=>Ti.some(u=>u.id===h)||s.some(u=>u.id===h)?null:n.get(h.toLowerCase())??n.get(kr(h))??null;let a=0;const r=dl();let o=!1;for(const[h,u]of Object.entries(r)){const p=i(h);p&&((!(p in r)||u<r[p])&&(r[p]=u),delete r[h],o=!0,a++)}o&&qh(r);let l=0;const c=ul();let d=!1;for(const[h,u]of Object.entries(c)){const p=i(h);p&&(p in c||(c[p]=u),delete c[h],d=!0,l++)}return d&&$h(c),{bestsMigrated:a,ghostsMigrated:l}}function kr(s){return s.trim().toLowerCase().replace(/\s+/g,"-")}const Fo=Ee;function ev(s,t){return pn(s,t)}function nv(s,t){return fn(s,t)}const iv=8;class sv{ctx=null;master=null;effectsBus=null;oscA=null;oscB=null;oscSub=null;engineFilter=null;engineGain=null;windGain=null;tyreGain=null;rumbleGain=null;boostOsc=null;boostGain=null;noiseBuffer=null;settings=Wh();paused=!1;active=!1;constructor(){if(typeof window>"u")return;const t=()=>{this.ensure(),this.ctx?.resume()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t)}get isMuted(){return this.settings.muted}get volumeSettings(){return{...this.settings}}masterLevel(){return this.settings.muted||this.paused||!this.active?0:.6*this.settings.master}applyVolumes(){if(!this.master)return;const t=this.now();this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.masterLevel(),t,.03),this.effectsBus&&this.effectsBus.gain.setTargetAtTime(this.settings.effects,t,.03)}ensure(){if(this.ctx||typeof window>"u")return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,n.connect(e.destination);const i=e.createGain();i.gain.value=this.masterLevel(),i.connect(n),this.master=i;const a=e.createGain();a.gain.value=this.settings.effects,a.connect(i),this.effectsBus=a;const r=Math.floor(e.sampleRate),o=e.createBuffer(1,r,e.sampleRate),l=o.getChannelData(0);for(let g=0;g<r;g++)l[g]=Math.random()*2-1;this.noiseBuffer=o;const c=()=>{const g=e.createBufferSource();return g.buffer=o,g.loop=!0,g.start(),g},d=e.createGain();d.gain.value=0,d.connect(i);const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=600,h.Q.value=1.2,h.connect(d);const u=e.createGain();u.gain.value=.34,u.connect(h),this.engineFilter=h,this.engineGain=d,this.oscA=e.createOscillator(),this.oscA.type="sawtooth",this.oscB=e.createOscillator(),this.oscB.type="sawtooth",this.oscB.detune.value=14,this.oscSub=e.createOscillator(),this.oscSub.type="square";for(const g of[this.oscA,this.oscB,this.oscSub])g.frequency.value=60,g.connect(u),g.start();const p=(g,v,f)=>{const m=c(),y=e.createBiquadFilter();y.type=g,y.frequency.value=v,y.Q.value=f;const _=e.createGain();return _.gain.value=0,m.connect(y),y.connect(_),_.connect(i),_};this.windGain=p("lowpass",700,.7),this.tyreGain=p("bandpass",1400,5.5),this.rumbleGain=p("lowpass",260,.9),this.boostGain=e.createGain(),this.boostGain.gain.value=0,this.boostGain.connect(i),this.boostOsc=e.createOscillator(),this.boostOsc.type="triangle",this.boostOsc.frequency.value=520,this.boostOsc.connect(this.boostGain),this.boostOsc.start()}now(){return this.ctx?this.ctx.currentTime:0}glide(t,e,n=.04){t&&t.setTargetAtTime(e,this.now(),n)}setActive(t){this.active=t,t?this.applyVolumes():(this.glide(this.engineGain?.gain??null,0,.12),this.glide(this.windGain?.gain??null,0,.12),this.glide(this.tyreGain?.gain??null,0,.1),this.glide(this.rumbleGain?.gain??null,0,.1),this.glide(this.boostGain?.gain??null,0,.1),this.glide(this.master?.gain??null,0,.12))}setPaused(t){this.paused=t,this.applyVolumes()}setVolumes(t){const e={...this.settings};typeof t.master=="number"&&(e.master=Math.min(1,Math.max(0,t.master))),typeof t.engine=="number"&&(e.engine=Math.min(1,Math.max(0,t.engine))),typeof t.environment=="number"&&(e.environment=Math.min(1,Math.max(0,t.environment))),typeof t.effects=="number"&&(e.effects=Math.min(1,Math.max(0,t.effects))),typeof t.muted=="boolean"&&(e.muted=t.muted),this.settings=e,X0(e),this.applyVolumes()}toggleMute(){return this.setVolumes({muted:!this.settings.muted}),this.settings.muted}update(t){if(!this.ctx||!this.active||this.paused)return;const e=t.maxSpeed/iv,n=Math.min(1,Math.max(0,(t.speed-(t.gear-1)*e)/e)),i=44+t.gear*6+n*58;this.glide(this.oscA?.frequency??null,i,.03),this.glide(this.oscB?.frequency??null,i*1.004,.03),this.glide(this.oscSub?.frequency??null,i*.5,.03),this.glide(this.engineFilter?.frequency??null,380+n*900+t.throttle*620,.05);const a=(.045+t.throttle*.15+n*.045)*this.settings.engine;this.glide(this.engineGain?.gain??null,a,.05);const r=Math.min(1,t.speed/Math.max(1,t.maxSpeed)),o=this.settings.environment,l=this.settings.effects;this.glide(this.windGain?.gain??null,(.012+r*r*.075)*o,.08),this.glide(this.tyreGain?.gain??null,Math.min(.12,t.slip*.11)*l,.05),this.glide(this.rumbleGain?.gain??null,t.offTrack?(.09+r*.05)*o:0,.06),this.glide(this.boostGain?.gain??null,t.boost?.035*this.settings.engine:0,.06),t.boost&&this.glide(this.boostOsc?.frequency??null,620+r*500,.2)}shift(t){this.noiseBurst(t?2100:1500,6,.09,.1);const e=this.engineGain?.gain??null;if(e){const n=this.now();e.cancelScheduledValues(n),e.setValueAtTime(Math.max(.01,e.value*.4),n),e.setTargetAtTime(.16*this.settings.engine,n+.02,.06)}}impact(t){const e=Math.min(1,Math.max(.15,t));this.noiseBurst(220,.8,.22+.18*e,.12+.4*e),this.tone(70,55,.22,"sine",.12+.35*e)}countdown(t){this.tone(t?880:520,t?660:520,t?.4:.1,"square",.12)}limiter(t){this.tone(t?700:480,t?700:480,.09,"square",.06)}pitStop(){this.noiseBurst(1800,3,.12,.14),this.tone(320,220,.18,"square",.07)}pitDone(){this.tone(660,990,.16,"square",.09)}tone(t,e,n,i,a){const r=this.ctx;if(!r||!this.master||!this.effectsBus||this.settings.muted||!this.active)return;const o=this.now(),l=r.createOscillator();l.type=i,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n);const c=r.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(a,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.effectsBus),l.start(o),l.stop(o+n+.02)}noiseBurst(t,e,n,i){const a=this.ctx;if(!a||!this.master||!this.effectsBus||!this.noiseBuffer||this.settings.muted||!this.active)return;const r=this.now(),o=a.createBufferSource();o.buffer=this.noiseBuffer;const l=a.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=e;const c=a.createGain();c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(l),l.connect(c),c.connect(this.effectsBus),o.start(r),o.stop(r+n+.02)}}let Br=null;function Ve(){return Br||(Br=new sv),Br}const av=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"]),zr={left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1,ers:!1};class rv{down=new Set;pressed=new Set;binds={...Wo};controller={...Rs};touch={...zr};padThrottle=0;padBrake=0;padSteer=0;padHandbrake=!1;padErs=!1;lastPoll=0;isTextTarget(t){const e=t.target;return e?e.isContentEditable?!0:e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT":!1}isGameKey(t){return av.has(t)?!0:Object.values(this.binds).includes(t)}onKeyDown=t=>{this.isTextTarget(t)||(this.isGameKey(t.code)&&t.preventDefault(),this.down.has(t.code)||this.pressed.add(t.code),this.down.add(t.code))};onKeyUp=t=>{this.isTextTarget(t)||this.down.delete(t.code)};onBlur=()=>{this.down.clear(),this.clearGamepad(),this.touch={...zr}};clearGamepad(){this.padThrottle=0,this.padBrake=0,this.padSteer=0,this.padHandbrake=!1,this.padErs=!1}pollGamepad(t=!1){if(!this.controller.enabled){this.clearGamepad();return}if(typeof navigator>"u"||typeof navigator.getGamepads!="function"){this.clearGamepad();return}const e=typeof performance<"u"?performance.now():Date.now();if(!t&&e-this.lastPoll<16)return;this.lastPoll=e;let n=[];try{n=navigator.getGamepads?Array.from(navigator.getGamepads()):[]}catch{n=[]}const i=n.find(p=>!!p&&p.connected);if(!i){this.clearGamepad();return}const a=i.axes??[],r=i.buttons??[],o=p=>{const g=r[p];return g?typeof g=="number"?g:g.value:0},l=Math.abs(a[0]??0)>this.controller.deadzone?a[0]:0,c=Math.sign(l),d=l===0?0:c*Math.min(1,(Math.abs(l)-this.controller.deadzone)/(1-this.controller.deadzone));this.padSteer=Math.max(-1,Math.min(1,d*this.controller.sensitivity));const h=Math.max(o(7),a[5]!=null?(a[5]+1)/2:0),u=Math.max(o(6),a[4]!=null?(a[4]+1)/2:0);this.padThrottle=Math.max(0,Math.min(1,h)),this.padBrake=Math.max(0,Math.min(1,u)),this.padHandbrake=o(0)>.5||o(2)>.5,this.padErs=o(1)>.5||o(3)>.5}setKeybinds(t){this.binds={...t}}setControllerSettings(t){this.controller={...t},this.pollGamepad(!0)}setTouch(t){this.touch={...this.touch,...t}}attach(){window.addEventListener("keydown",this.onKeyDown,!0),window.addEventListener("keyup",this.onKeyUp,!0),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),window.addEventListener("gamepaddisconnected",()=>this.clearGamepad()),window.addEventListener("gamepadconnected",()=>this.pollGamepad(!0))}isDown(...t){return t.some(e=>this.down.has(e))}consume(t){return this.pollGamepad(),this.pressed.has(t)?(this.pressed.delete(t),!0):!1}endFrame(){this.pressed.clear()}clear(){this.down.clear(),this.pressed.clear(),this.clearGamepad(),this.touch={...zr}}held(t,...e){if(this.isDown(this.binds[t]))return!0;for(const n of e)if(!ts.some(a=>this.binds[a]===n)&&this.isDown(n))return!0;return!1}get throttle(){this.pollGamepad();const t=this.held("throttle","ArrowUp")||this.touch.throttle?1:0;return Math.max(t,this.padThrottle)}get brake(){this.pollGamepad();const t=this.held("brake","ArrowDown")||this.touch.brake?1:0;return Math.max(t,this.padBrake)}get steer(){this.pollGamepad();let t=0;return(this.held("left","ArrowLeft")||this.touch.left)&&(t+=1),(this.held("right","ArrowRight")||this.touch.right)&&(t-=1),t!==0?t:-this.padSteer}get handbrake(){return this.pollGamepad(),this.held("handbrake")||this.touch.handbrake||this.padHandbrake}get ers(){return this.pollGamepad(),this.held("ers")||this.touch.ers||this.padErs}get gamepadActive(){return this.pollGamepad(),this.padThrottle>.05||this.padBrake>.05||Math.abs(this.padSteer)>.05||this.padHandbrake||this.padErs}}function Ga(s){const t={id:s.id,name:s.name,points:s.points.map(e=>({x:e.x,z:e.z})),elevation:typeof s.elevation=="number"?s.elevation:.55,builtin:!1};return Array.isArray(s.banking)&&(t.banking=s.banking.slice()),typeof s.width=="number"&&(t.width=s.width),s.kerb&&(t.kerb=s.kerb),t}function ov(s,t,e){const n={id:s.id,name:s.name.trim().slice(0,28)||"My Circuit",points:s.points.map(i=>({x:i.x,z:i.z})),width:s.width??e?.width??t.width,kerb:s.kerb??e?.kerb??t.kerb,updated:Date.now(),elevation:typeof s.elevation=="number"?s.elevation:e?.elevation??.55};return Array.isArray(s.banking)&&(n.banking=s.banking.slice()),e?.theme&&(n.theme=e.theme),n}function wc(s,t){return{...t,width:s.width??t.width,kerb:s.kerb??t.kerb}}function lv(s,t=.004){const e=[];for(const n of s){const i=e[e.length-1];(!i||Math.hypot(n.x-i.x,n.z-i.z)>=t)&&e.push(n)}return e}function Rc(s,t=2){let e=s.slice();for(let n=0;n<t;n++){const i=[],a=e.length;for(let r=0;r<a;r++){const o=e[(r-1+a)%a],l=e[r],c=e[(r+1)%a];i.push({x:o.x*.25+l.x*.5+c.x*.25,z:o.z*.25+l.z*.5+c.z*.25})}e=i}return e}function Cc(s,t=20,e=14){let n=s.slice();const i=n.length;for(let a=0;a<e;a++){const r=n.slice();let o=!1;for(let l=0;l<i;l++){const c=n[(l-1+i)%i],d=n[l],h=n[(l+1)%i],u=Math.hypot(d.x-c.x,d.z-c.z),p=Math.hypot(h.x-d.x,h.z-d.z),g=Math.hypot(c.x-h.x,c.z-h.z),v=Math.abs((d.x-c.x)*(h.z-c.z)-(d.z-c.z)*(h.x-c.x));if(u<1e-6||p<1e-6||g<1e-6)continue;const f=u*p*g/(2*Math.max(1e-6,v));if(f>=t)continue;const m=Math.min(.5,.16+.4*(1-f/t));r[l]={x:d.x+(c.x+h.x)*.5*m-d.x*m,z:d.z+(c.z+h.z)*.5*m-d.z*m},o=!0}if(n=r,!o)break}return n}function cv(s,t){const e=s[0],n=s[s.length-1],i=Math.hypot(e.x-n.x,e.z-n.z);if(s.length<3||i<1e-4)return{points:s.slice(),gap:i};let a=0;for(let c=1;c<s.length;c++)a+=Math.hypot(s[c].x-s[c-1].x,s[c].z-s[c-1].z);a/=Math.max(1,s.length-1);const r=Math.max(.008,Math.min(.04,a)),o=Math.max(2,Math.min(160,Math.ceil(i/r))),l=s.slice();for(let c=1;c<o;c++){const d=c/o;l.push({x:n.x+(e.x-n.x)*d,z:n.z+(e.z-n.z)*d})}return{points:l,gap:i}}function fl(s,t=!0){let e=0;const n=s.length,i=t?n:n-1;for(let a=0;a<i;a++){const r=s[a],o=s[(a+1)%n];e+=Math.hypot(o.x-r.x,o.z-r.z)}return e}function hv(s,t=380){let e=1/0,n=-1/0,i=1/0,a=-1/0;for(const d of s)e=Math.min(e,d.x),n=Math.max(n,d.x),i=Math.min(i,d.z),a=Math.max(a,d.z);const r=(e+n)/2,o=(i+a)/2,l=Math.max(n-e,a-i,1e-6),c=t/2/(l/2);return s.map(d=>({x:(d.x-r)*c,z:(d.z-o)*c}))}function Lc(s,t){const e=s.length;if(e<3)return s.slice();const n=fl(s,!0),i=Math.max(48,Math.round(n/t)),a=n/i,r=[];let o=0,l=0,c=0,d=s[0],h=s[1%e],u=Math.hypot(h.x-d.x,h.z-d.z);const p=e;for(;r.length<i;){for(;l+u<o;)l+=u,c=(c+1)%p,d=s[c],h=s[(c+1)%p],u=Math.hypot(h.x-d.x,h.z-d.z),u<1e-9&&(u=1e-9);const g=(o-l)/u;r.push({x:d.x+(h.x-d.x)*g,z:d.z+(h.z-d.z)*g}),o+=a}return r}function dv(s){const t=s.length;if(t<12)return{ok:!1,reason:"Draw a longer loop before building."};let e=0;for(let n=0;n<t;n++){const i=s[n],a=s[(n+1)%t];e+=i.x*a.z-a.x*i.z}return Math.abs(e/2)<4e3?{ok:!1,reason:"The loop is too thin. Draw a wider circuit."}:{ok:!0}}function Pc(s,t,e,n){let i=lv(s,.006);if(i.length<8)return{error:"Draw a loop first, then build it."};i=cv(i).points,i=Rc(i,2),i=hv(i,400),i=Lc(i,7),i=Cc(i,20,16),i=Lc(i,6),i=Cc(i,18,10),i=Rc(i,1);let r=fl(i,!0);if(e&&e>0){const l=Math.max(.25,e/Math.max(1,r));Math.abs(l-1)>.01&&(i=i.map(c=>({x:c.x*l,z:c.z*l})),r*=l)}if(r<500)return{error:"That loop is tiny. Draw a bigger circuit."};const o=dv(i);return o.ok?{def:{id:n||`custom-${Date.now().toString(36)}`,name:t.trim().slice(0,28)||"My Circuit",points:i,elevation:.55,builtin:!1}}:{error:o.reason}}function ko(s){return s<45?0:s<90?3:s<160?4.5:s<260?6:7.5}const uv=new P(0,1,0),Ic=6.4,fv=-.45;class Bo{curve;samples=[];count;length;halfWidth;spacing;bridges=[];corners;drsZones;bankSlopes;constructor(t,e,n=0,i=2,a=[]){const r=t.length,o=[];for(let f=0;f<r;f++){const m=t[f],y=n*Math.sin(f/r*Math.PI*2*i);o.push(new P(m.x,y,m.z))}this.curve=new b0(o,!0,"catmullrom",.5);const l=this.curve.getLength();this.length=l,this.halfWidth=e;const c=Math.max(240,Math.min(1600,Math.round(l/2.6)));this.count=c,this.spacing=l/c;const h=this.curve.getSpacedPoints(c).slice(0,c),u=new Float32Array(c);for(let f=0;f<c;f++)u[f]=n*Math.sin(f/c*Math.PI*2*i);const p=Math.max(10,Math.min(70,Math.round(80/this.spacing)));for(const f of this.findCrossings(h,p)){const m={...f,ramp:p,height:Ic};this.bridges.push(m);for(let y=-p;y<=p;y++){const _=Math.min(1,Math.abs(y)/p),S=.5+.5*Math.cos(Math.PI*_);u[this.wrap(m.index+y)]+=Ic*S}}let g=1/0;for(let f=0;f<c;f++)g=Math.min(g,u[f]);const v=Math.max(0,fv-g);if(v>0)for(let f=0;f<c;f++)u[f]+=v;for(let f=0;f<c;f++){const m=h[f].clone();m.y=u[f];const y=h[(f-1+c)%c],_=h[(f+1)%c],S=new P().subVectors(_,y);S.y*=.35,S.normalize();const R=new P().crossVectors(S,uv).normalize();this.samples.push({pos:m,tangent:S,right:R,curvature:0,dist:f*this.spacing})}for(let f=0;f<c;f++){const m=this.samples[(f-3+c)%c].tangent,y=this.samples[(f+3)%c].tangent,_=m.x*y.z-m.z*y.x,S=Math.max(-1,Math.min(1,m.dot(y))),R=Math.atan2(_,S);this.samples[f].curvature=R/(this.spacing*6)}this.corners=mv(this.samples,this.spacing),this.bankSlopes=new Float32Array(c);for(let f=0;f<this.corners.length;f++){const m=this.corners[f],y=Math.max(0,Math.min(12,a[f]??ko(m.radius)));if(y<.25)continue;const _=m.dir>0?-1:1,S=Math.tan(y*Math.PI/180)*_,R=(m.end-m.start+c)%c,w=Math.max(2,Math.min(Math.round(30/this.spacing),Math.floor(Math.max(6,R)/2)));for(let T=-w;T<=R+w;T++){const L=Math.max(0,Math.min(1,(T+w)/w,(R+w-T)/w)),$=L*L*(3-2*L),x=this.wrap(m.start+T),E=S*$;Math.abs(E)>Math.abs(this.bankSlopes[x])&&(this.bankSlopes[x]=E)}}this.drsZones=gv(this.samples,this.corners,this.spacing)}findCrossings(t,e){const n=t.length,i=[],a=Math.max(30,Math.ceil(170/this.spacing)),r=Math.min(6.5,Math.max(2.6,this.halfWidth*.85)),o=r*r,l=(d,h)=>{const u=Math.abs(d-h);return Math.min(u,n-u)},c=(d,h)=>i.every(u=>{const p=t[u.index],g=t[u.lower];return Math.hypot(p.x-d,p.z-h)>70&&Math.hypot(g.x-d,g.z-h)>70});for(let d=0;d<n;d++)for(let h=d+a;h<n;h++){if(n-(h-d)<a)continue;const u=t[h].x-t[d].x,p=t[h].z-t[d].z;if(u*u+p*p>o)continue;const g=(d+3)%n,v=(d-3+n)%n,f=(h+3)%n,m=(h-3+n)%n,y=t[g].x-t[v].x,_=t[g].z-t[v].z,S=t[f].x-t[m].x,R=t[f].z-t[m].z,w=Math.hypot(y,_),T=Math.hypot(S,R);if(!(w<1e-6||T<1e-6)&&!(Math.abs(y*R-_*S)/(w*T)<.48)&&!i.some(L=>l(L.index,h)<e*2||l(L.lower,d)<e*2)&&c(t[h].x,t[h].z)&&(i.push({index:h,lower:d}),i.length>=4))return i}return i}wrap(t){return(t%this.count+this.count)%this.count}bankHeight(t,e){return this.bankSlopes[this.wrap(t)]*Se.clamp(e,-this.halfWidth,this.halfWidth)}bankAngleAt(t){return Math.atan(this.bankSlopes[this.wrap(t)])}sample(t){return this.samples[this.wrap(t)]}offsetPoint(t,e,n=0){const i=this.sample(t);return new P(i.pos.x+i.right.x*e,i.pos.y+n,i.pos.z+i.right.z*e)}yawAt(t){const e=this.sample(t).tangent;return Math.atan2(e.x,e.z)}nearest(t,e=-1){let n=-1,i=1/0;const a=l=>{const c=this.samples[this.wrap(l)].pos,d=t.x-c.x,h=t.z-c.z,u=d*d+h*h;u<i&&(i=u,n=this.wrap(l))};if(e>=0){for(let l=-30;l<=30;l++)a(e+l);i>3600&&(n=-1,i=1/0)}if(n<0)for(let l=0;l<this.count;l++)a(l);const r=this.samples[n],o=(t.x-r.pos.x)*r.right.x+(t.z-r.pos.z)*r.right.z;return{index:n,lateral:o,distSq:i}}distTo(t,e){let n=e-t;return n>this.count/2&&(n-=this.count),n<-this.count/2&&(n+=this.count),n*this.spacing}pointAtDist(t){const n=(t%this.length+this.length)%this.length/this.spacing,i=Math.floor(n)%this.count,a=(i+1)%this.count,r=n-Math.floor(n);return new P().lerpVectors(this.samples[i].pos,this.samples[a].pos,r)}bounds(){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(const a of this.samples)t=Math.min(t,a.pos.x),e=Math.max(e,a.pos.x),n=Math.min(n,a.pos.z),i=Math.max(i,a.pos.z);return{minX:t,maxX:e,minZ:n,maxZ:i}}}function Xh(s){const t=s.count,e=Math.max(10,Math.round(26/s.spacing)),n=new Float32Array(t);for(let i=0;i<t;i++){const a=s.samples[i].pos;let r=1/0;for(let o=0;o<t;o++){const l=Math.abs(i-o);if(Math.min(l,t-l)<e)continue;const c=s.samples[o].pos,d=Math.hypot(a.x-c.x,a.z-c.z);d<r&&(r=d)}n[i]=r}return n}function pv(s){const t=s.length,e=new Float32Array(t),n=3;for(let i=0;i<t;i++){let a=0;for(let r=-n;r<=n;r++)a+=s[(i+r+t)%t].curvature;e[i]=a/(n*2+1)}return e}function Gr(s,t){const e=t.length;let n=s[0],i=-1;for(let a=s[0];a<=s[1];a++){const r=Math.abs(t[(a%e+e)%e]);r>i&&(i=r,n=a)}return(n%e+e)%e}function mv(s,t){const e=s.length,n=pv(s),i=.0032,a=Math.max(6,Math.round(26/t)),r=[];let o=-1;for(let d=0;d<e;d++){const h=Math.abs(n[d])>=i;h&&o<0?o=d:!h&&o>=0&&(r.push([o,d-1]),o=-1)}if(o>=0&&r.push([o,e-1]),r.length>1&&r[0][0]===0&&r[r.length-1][1]===e-1){const d=r.shift(),h=r[r.length-1];r[r.length-1]=[h[0],d[1]+e]}const l=[];for(const d of r){const h=l[l.length-1];if(h){const u=Gr(h,n),p=Gr(d,n);if(Math.sign(n[u])===Math.sign(n[p])&&d[0]-h[1]<=a){h[1]=d[1];continue}}l.push([...d])}const c=[];for(const[d,h]of l){const u=Gr([d,h],n),p=Math.abs(n[u]);if(p<i)continue;let g=d,v=h;for(let f=0;f<e&&Math.abs(n[((g-1)%e+e)%e])>p*.3;f++)g--;for(let f=0;f<e&&Math.abs(n[(v+1)%e])>p*.3;f++)v++;if(c.push({apex:u,start:(g%e+e)%e,end:(v%e+e)%e,dir:Math.sign(n[u])||1,radius:1/p}),c.length>=24)break}return c}function gv(s,t,e){const n=s.length;if(!t.length)return[];const i=[];for(let r=0;r<t.length;r++){const o=t[r].end,l=t[(r+1)%t.length],c=(l.start-o+n)%n;if(c*e<170)continue;let h=0;for(let p=0;p<c;p++)h+=Math.abs(s[(o+p)%n].curvature);if(h/c>.0026)continue;const u=Math.round(14/e);c<=u*2+4||i.push({start:(o+u)%n,end:(l.start-u+n)%n,from:r+1,to:(r+1)%t.length+1})}const a=r=>(r.end-r.start+n)%n;return i.sort((r,o)=>a(o)-a(r)).slice(0,3).sort((r,o)=>r.start-o.start)}function zo(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}const Te={soft:{id:"soft",label:"SOFT",short:"S",color:"#ff3b3b",grip:1.12,wearRate:2.7,wetMul:.84,note:"QUICKEST · WEARS FASTEST"},medium:{id:"medium",label:"MEDIUM",short:"M",color:"#ffd447",grip:1,wearRate:1.2,wetMul:.86,note:"BALANCED PACE AND LIFE"},hard:{id:"hard",label:"HARD",short:"H",color:"#e8e8ee",grip:.935,wearRate:.6,wetMul:.86,note:"SLOWER · LASTS LONGEST"},inter:{id:"inter",label:"INTERMEDIATE",short:"I",color:"#39d353",grip:.93,wearRate:1.5,wetMul:1.02,note:"DAMP · THE RAIN COMPOUND"},wet:{id:"wet",label:"FULL WET",short:"W",color:"#3b7bff",grip:.86,wearRate:1.8,wetMul:1.14,note:"HEAVY RAIN · SLOW WHEN DRY"}},Ia=["soft","medium","hard","inter","wet"];function vv(s,t){return t?s.wetMul:1}function xv(s,t){const e=Math.min(1,Math.max(0,t));return s.grip*(1-.3*e*e)}function _v(s,t){const e=Math.min(1,Math.max(0,t));return 1-.04*s.wearRate*e}function cn(s){if(s==null||!isFinite(s)||s<=0)return"--:--.---";const t=Math.floor(s*1e3),e=t%1e3,n=Math.floor(t/1e3)%60;return`${Math.floor(t/6e4)}:${String(n).padStart(2,"0")}.${String(e).padStart(3,"0")}`}function Bn(s,t,e,n,i,a,r){return{teamName:s,driverName:t,number:e,primary:n,secondary:i,accent:a,pattern:r}}const Ds=[{name:"V. ROSSI",number:"16",team:"Scuderia Rosso",livery:Bn("Scuderia Rosso","V. ROSSI","16","#e0362c","#1a1012","#ffd447","stripes")},{name:"K. TANAKA",number:"23",team:"Scuderia Rosso",livery:Bn("Scuderia Rosso","K. TANAKA","23","#f0f0f5","#c22a22","#1a1a22","twotone")},{name:"L. MOREAU",number:"4",team:"Azure GP",livery:Bn("Azure GP","L. MOREAU","4","#2158e0","#0a1226","#7be0ff","swoop")},{name:"M. SILVA",number:"31",team:"Azure GP",livery:Bn("Azure GP","M. SILVA","31","#0f1a3c","#2f7dff","#ffffff","block")},{name:"J. OKAFOR",number:"11",team:"Verdant Racing",livery:Bn("Verdant Racing","J. OKAFOR","11","#1fa564","#0a2418","#d9ff7a","swoop")},{name:"A. PETROV",number:"77",team:"Verdant Racing",livery:Bn("Verdant Racing","A. PETROV","77","#b7e86b","#175c3a","#12200f","twotone")},{name:"S. NIELSEN",number:"3",team:"Solaris Motorsport",livery:Bn("Solaris Motorsport","S. NIELSEN","3","#ffc02e","#26200f","#ff5c33","stripes")},{name:"D. HADDAD",number:"44",team:"Solaris Motorsport",livery:Bn("Solaris Motorsport","D. HADDAD","44","#f2762c","#20222c","#ffe9b0","block")},{name:"T. BRANDT",number:"5",team:"Nightfall Racing",livery:Bn("Nightfall Racing","T. BRANDT","5","#7a4ddb","#14101f","#ff5ce1","twotone")}],pl=[25,18,15,12,10,8,6,4,2,1],Wn="player";function Ci(s,t){return`ai:${s}|${t}`}function yv(s){return pl[s-1]??0}function Yh(s){const t=new Set,e=[];for(const n of s)!n||!n.id||t.has(n.id)||(t.add(n.id),e.push(n));return e}function Go(s){const t=Yh([...Ti,...s]),e=t.filter(i=>i.builtin),n=t.filter(i=>!i.builtin).slice(0,4);return[...e,...n]}function Mv(s,t,e){const n=e?Yh(e):Go(s),i=n.length?n:Go([]),a=new Set,r=[];for(const l of Ds){const c=Ci(l.name,l.team);a.has(c)||(a.add(c),r.push({key:c,name:l.name,team:l.team,number:l.number,points:0,isPlayer:!1,wins:0}))}r.push({key:Wn,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0});const o={};for(const l of r)o[l.team]=0;return{season:i,round:0,drivers:r,constructors:o,complete:!1}}function ml(s){const t={};for(const e of s)t[e.team]=(t[e.team]??0)+e.points;return t}function Sv(s){return s.retired||s.disqualified||s.finished===!1?!1:s.position>=1&&s.position<=pl.length}function Ev(s,t){const e={...s,drivers:s.drivers.map(n=>({...n,wins:n.wins??0})),constructors:{...s.constructors}};for(const n of t){const i=n.isPlayer?e.drivers.find(r=>r.isPlayer):e.drivers.find(r=>r.key===Ci(n.name,n.team));if(!i||!Sv(n))continue;const a=yv(n.position);i.points+=a,n.position===1&&(i.wins=(i.wins??0)+1)}return e.constructors=ml(e.drivers),e.round=Math.min(e.season.length,e.round+1),e.complete=e.round>=e.season.length,e}function _a(s,t){const e=s.drivers.map(a=>({...a,wins:a.wins??0})),n=e.find(a=>a.isPlayer||a.key===Wn);return!n||n.name!==t.driverName||n.team!==t.teamName||n.number!==t.number?(n?(n.key=Wn,n.name=t.driverName,n.team=t.teamName,n.number=t.number):e.push({key:Wn,name:t.driverName,team:t.teamName,number:t.number,points:0,isPlayer:!0,wins:0}),{...s,drivers:e,constructors:ml(e)}):s}function Dc(s){return[...s.drivers].sort((t,e)=>e.points-t.points||(e.wins??0)-(t.wins??0)||t.name.localeCompare(e.name))}function bv(s){return Object.entries(s.constructors).map(([t,e])=>({team:t,points:e})).sort((t,e)=>e.points-t.points||t.team.localeCompare(e.team))}function Tv(s){if(!Array.isArray(s))return null;const t=[];for(const e of s){if(!e||typeof e!="object")continue;const n=e.x,i=e.z;typeof n=="number"&&typeof i=="number"&&Number.isFinite(n)&&Number.isFinite(i)&&t.push({x:n,z:i})}return t.length>=3?t:null}function Av(s,t){if(!s||typeof s!="object")return null;const e=s,n=Tv(e.points);if(!n)return null;const i={id:typeof e.id=="string"&&e.id?e.id:`season-round-${t+1}`,name:typeof e.name=="string"&&e.name?e.name.slice(0,28):`Round ${t+1}`,points:n,elevation:typeof e.elevation=="number"&&Number.isFinite(e.elevation)?e.elevation:.55,builtin:e.builtin===!0};return Array.isArray(e.banking)&&(i.banking=e.banking.filter(a=>typeof a=="number"&&Number.isFinite(a)).slice(0,64)),typeof e.width=="number"&&Number.isFinite(e.width)&&(i.width=e.width),(e.kerb==="redwhite"||e.kerb==="bluewhite"||e.kerb==="yellowblack")&&(i.kerb=e.kerb),i}function wv(s){if(!s||typeof s!="object")return null;const t=s;if(!Array.isArray(t.season)||!Array.isArray(t.drivers))return null;const e=[];if(t.season.forEach((l,c)=>{const d=Av(l,c);d&&e.push(d)}),!e.length)return null;const n=[],i=new Set;let a=!1;for(const l of t.drivers){if(!l||typeof l!="object")continue;const c=l,d=typeof c.name=="string"?c.name.slice(0,28):"",h=typeof c.team=="string"?c.team.slice(0,28):"";if(!d||!h)continue;const u=c.isPlayer===!0,p=u?Wn:typeof c.key=="string"&&c.key.startsWith("ai:")?c.key:Ci(d,h);i.has(p)||u&&a||(i.add(p),u&&(a=!0),n.push({key:p,name:d,team:h,number:typeof c.number=="string"?c.number.slice(0,2):"",points:typeof c.points=="number"&&Number.isFinite(c.points)&&c.points>=0?c.points:0,isPlayer:u,wins:typeof c.wins=="number"&&Number.isFinite(c.wins)&&c.wins>=0?Math.floor(c.wins):0}))}if(!n.length)return null;const r=typeof t.round=="number"&&Number.isFinite(t.round)?Math.floor(t.round):0,o=Math.max(0,Math.min(e.length,r));return{season:e,round:o,drivers:n,constructors:ml(n),complete:o>=e.length}}function Rv(){const s=nv(Fo.champ,null);return wv(s)}function ya(s){try{return s?ev(Fo.champ,s):(localStorage.removeItem(Fo.champ),!0)}catch{return!1}}const Ns={arcade:{label:"ARCADE",rules:{penalties:!1,collisions:!1}},clean:{label:"CLEAN",rules:{penalties:!0,collisions:!1}},full:{label:"FULL",rules:{penalties:!0,collisions:!0}}};function Cv(s){for(const t of Object.keys(Ns)){const e=Ns[t].rules;if(e.penalties===s.penalties&&e.collisions===s.collisions)return t}return null}function Lv(s,t){const e=[],n=new Set;for(const r of s)n.has(r)||(n.add(r),e.push(r));const i=[],a=new Set;for(const r of t??[])!n.has(r)||a.has(r)||(a.add(r),i.push(r));for(const r of e)a.has(r)||(a.add(r),i.push(r));return i}function Pv(s,t,e){const n=e,i=(0-s+n)%n,a=(t-s+n)%n,r=a>n/2?a-n:a,o=a>0&&a<n/2&&i>0&&i<=a,l=[!1,!1];for(let c=0;c<2;c++){const h=(Math.floor((c+1)*n/3)-s+n)%n,u=(t-s+n)%n;l[c]=u>0&&u<n/2&&h>0&&h<=u}return{signed:r,crossedLine:o,crossedSectors:l}}function Iv(s,t){return s>t}function Dv(s,t){if(t)return{playerSlot:0,playerGrid:1,aiSlots:[]};const e=Math.max(0,Math.min(9,Math.round(s)-1)),n=[];for(let i=0;i<10;i++)i!==e&&n.push({slot:i,grid:i+1});return{playerSlot:e,playerGrid:e+1,aiSlots:n}}function Nv(s,t){const n=.82/(.0035*t*1.4*Math.max(10,s));return Math.max(1,Math.floor(n))}function Uv(s,t,e,n,i){const a=Math.max(10,t/48),r=Nv(a,i),o=Math.max(1,s),l=r>=o?0:Math.ceil(o/r)-1;if(l===0)return{stintLaps:r,stops:0,pitLap:null,text:n&&(e==="soft"||e==="medium"||e==="hard")?"WRONG TYRES FOR THE WET · PIT FOR WETS EARLY":`NO STOP NEEDED · TYRES LAST ~${r} LAPS`};const c=Math.min(o-1,r);return{stintLaps:r,stops:l,pitLap:c,text:l===1?`1 STOP · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`:`${l} STOPS · PIT AFTER LAP ${c} · 1-5 PICKS NEW SET`}}function Ov(s,t,e,n,i,a,r,o){if(!t||!e)return s.offTimer=0,s.offProgress=null,s.wasOffTrack=!1,s.limitsCooldown=0,!1;if(s.limitsCooldown=Math.max(0,s.limitsCooldown-o),n)return s.wasOffTrack=!0,i>6&&(s.offTimer+=o,s.offProgress||(s.offProgress={progress:a,place:r})),!1;let l=!1;if(s.wasOffTrack&&s.offProgress&&s.offTimer>1.2){const c=s.offProgress.place-r,d=a-s.offProgress.progress;c>0&&d>4e-4&&s.limitsCooldown<=0&&(l=!0)}return s.offTimer=0,s.offProgress=null,s.wasOffTrack=!1,l}function se(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function Ma(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}const Fv={redwhite:"repeating-linear-gradient(90deg,#e02020 0 8px,#f4f4f4 8px 16px)",bluewhite:"repeating-linear-gradient(90deg,#1b52e0 0 8px,#f4f4f4 8px 16px)",yellowblack:"repeating-linear-gradient(90deg,#e8c11a 0 8px,#1a1a1a 8px 16px)"};class Zi{root;toastEl;toastTimer;finishRunning=0;constructor(t){this.root=t,this.toastEl=document.createElement("div"),this.toastEl.className="ui-toast hidden"}clear(){this.root.innerHTML="",this.root.appendChild(this.toastEl),this.root.classList.remove("ui-active")}mount(t){this.root.innerHTML=t,this.root.appendChild(this.toastEl),this.root.classList.add("ui-active")}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),1800)}home(t){this.mount(`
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
            <span class="chip static">${se(t.livery.teamName)} · #${se(t.livery.number)}</span>
            <span class="chip static">${t.savedCount} CUSTOM CIRCUIT${t.savedCount===1?"":"S"}</span>
            <span class="chip static version">BUILD 0.9</span>
          </div>
        </div>
        <div class="corner-legend">WASD / ARROWS DRIVE · S REVERSE · SHIFT HANDBRAKE · SPACE ERS · C CAMERA · R RESET · ESC PAUSE · REMAP IN RACE SETUP</div>
      </div>
    `);const e={race:t.onRace,circuits:t.onCircuits,time:t.onTime,practice:t.onPractice,qualify:t.onQualify,champ:t.onChamp,garage:t.onGarage,draw:t.onDraw,settings:t.onSettings};this.root.querySelectorAll("[data-act]").forEach(n=>{const i=n.dataset.act;i&&e[i]&&n.addEventListener("click",e[i])})}tracks(t){const e=t.customs.map(a=>Ga(a)),n=(a,r)=>{const o=r?` · ${r.width}M · ${xl[r.kerb]}`:"";return`
        <div class="track-card" data-pick="${se(a.id)}">
          <canvas class="thumb" width="300" height="150" data-thumb="${se(a.id)}"></canvas>
          <div class="card-meta">
            <div class="card-name">${se(a.name)}</div>
            <div class="card-sub">${a.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}${o}</div>
          </div>
          ${r?`<button class="del" data-del="${se(r.id)}" title="Delete">×</button>`:""}
        </div>
      `};this.mount(`
      <div class="ui-screen">
        <div class="panel-wide">
          <div class="screen-head">
            <h2>SELECT CIRCUIT</h2>
            <span class="mode-tag">${Ma(t.mode)}</span>
          </div>
          <div class="track-grid">
            ${t.presets.map(a=>n(a)).join("")}
            ${t.customs.map(a=>n(Ga(a),a)).join("")}
          </div>
          <div class="screen-actions">
            <button class="btn small" data-act="back">BACK</button>
            <button class="btn small primary" data-act="draw">DRAW NEW</button>
            <button class="btn small" data-act="export">EXPORT JSON</button>
            <label class="btn small filebtn">IMPORT JSON<input type="file" accept=".json,application/json" data-act="import" /></label>
          </div>
        </div>
      </div>
    `);const i=[...t.presets,...e];for(const a of Array.from(this.root.querySelectorAll("[data-thumb]"))){const r=a.dataset.thumb,o=i.find(l=>l.id===r);o&&this.renderThumb(a,o)}this.root.querySelectorAll("[data-pick]").forEach(a=>{a.addEventListener("click",r=>{if(r.target.closest("[data-del]"))return;const o=i.find(l=>l.id===a.dataset.pick);o&&t.onPick(o)})}),this.root.querySelectorAll("[data-del]").forEach(a=>{a.addEventListener("click",r=>{r.stopPropagation();const o=a.dataset.del;o&&t.onDelete(o)})}),this.root.querySelectorAll("[data-act]").forEach(a=>{const r=a.dataset.act;if(r==="back"&&a.addEventListener("click",t.onBack),r==="draw"&&a.addEventListener("click",t.onDraw),r==="export"&&a.addEventListener("click",t.onExport),r==="import"){const o=a;o.addEventListener("change",()=>{const l=o.files?.[0];l&&t.onImport(l)})}})}renderThumb(t,e){const n=t.getContext("2d");if(!n)return;const i=t.width,a=t.height;n.clearRect(0,0,i,a),n.fillStyle="#0a1220",n.fillRect(0,0,i,a),n.strokeStyle="rgba(53,231,255,0.07)",n.lineWidth=1;for(let f=0;f<i;f+=24)n.beginPath(),n.moveTo(f,0),n.lineTo(f,a),n.stroke();for(let f=0;f<a;f+=24)n.beginPath(),n.moveTo(0,f),n.lineTo(i,f),n.stroke();let r=1/0,o=-1/0,l=1/0,c=-1/0;for(const f of e.points)r=Math.min(r,f.x),o=Math.max(o,f.x),l=Math.min(l,f.z),c=Math.max(c,f.z);const d=18,h=Math.min((i-d*2)/(o-r||1),(a-d*2)/(c-l||1)),u=i/2-(r+o)/2*h,p=a/2-(l+c)/2*h,g=()=>{n.beginPath(),e.points.forEach((f,m)=>{const y=f.x*h+u,_=f.z*h+p;m===0?n.moveTo(y,_):n.lineTo(y,_)}),n.closePath()};g(),n.lineJoin="round",n.strokeStyle="rgba(0,0,0,0.7)",n.lineWidth=10,n.stroke(),g(),n.strokeStyle="#35e7ff",n.lineWidth=5,n.stroke(),g(),n.strokeStyle="#0a1220",n.lineWidth=2,n.stroke();const v=e.points[0];n.fillStyle="#ff3d81",n.fillRect(v.x*h+u-3,v.z*h+p-3,6,6)}briefing(t){let e=t.tyre;const n=t.weather==="wet",i=d=>Uv(t.laps,t.trackLength,d,n,Te[d].wearRate).text;this.mount(`
      <div class="ui-screen briefing-screen">
        <div class="panel-wide briefing-panel">
          <div class="briefing-head">
            <div>
              <span class="mode-tag">${Ma(t.mode)}</span>
              <h2>${se(t.track.name)}</h2>
              <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"} · ${$r[t.difficulty]}</div>
            </div>
            <button class="btn primary brief-go" data-act="go">${t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"LIGHTS OUT"}</button>
          </div>
          <div class="briefing-body">
            <canvas class="briefing-map" width="420" height="250" id="brief-map"></canvas>
            <div class="briefing-facts">
              <div class="fact"><span>LENGTH</span><b>${(t.trackLength/1e3).toFixed(2)} KM</b></div>
              <div class="fact"><span>LAPS</span><b>${t.laps}</b></div>
              <div class="fact"><span>WEATHER</span><b>${Xr[t.weather]}</b></div>
              <div class="fact"><span>TRACK</span><b>${n?"WET":"DRY"}</b></div>
              <div class="fact"><span>STRATEGY</span><b id="brief-strategy">${i(e)}</b></div>
            </div>
          </div>
          <div class="field-label">AVAILABLE TYRES · PICK YOUR STARTING SET</div>
          <div class="brief-tyres">
            ${Ia.map(d=>`<button class="brief-tyre${e===d?" active":""}" data-brief-tyre="${d}" style="--tyre:${Te[d].color}"><b>${Te[d].short}</b><span>${Te[d].label}</span><em>${Te[d].note}</em></button>`).join("")}
          </div>
          <div class="briefing-foot">
            <span class="card-sub">${t.mode==="qualifying"?"ENTER TO START · YOUR BEST LAP SETS THE STARTING GRID":"ENTER / LIGHTS OUT TO START · 1-5 CHANGES PIT TYRES DURING THE RACE"}</span>
            <button class="btn small" data-act="quit">BACK TO MENU</button>
          </div>
        </div>
      </div>
    `);const a=this.root.querySelector("#brief-map");a&&this.renderThumb(a,t.track);const r=d=>{e=d,this.root.querySelectorAll("[data-brief-tyre]").forEach(u=>{u.classList.toggle("active",u.dataset.briefTyre===d)});const h=this.root.querySelector("#brief-strategy");h&&(h.textContent=i(d)),t.onTyre(d)},o=d=>{if(d.code==="Enter"){d.preventDefault(),c();return}const h=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(d.code);h>=0&&r(Ia[h])},l=()=>window.removeEventListener("keydown",o),c=()=>{l(),t.onStart()};window.addEventListener("keydown",o),this.root.querySelectorAll("[data-brief-tyre]").forEach(d=>{d.addEventListener("click",()=>r(d.dataset.briefTyre))}),this.root.querySelector('[data-act="go"]')?.addEventListener("click",c),this.root.querySelector('[data-act="quit"]')?.addEventListener("click",()=>{l(),t.onQuit()})}setup(t){const e={...t.settings};let n=t.difficulty;const i=t.mode==="time"||t.mode==="qualifying",a=t.mode==="qualifying"?"START QUALIFYING":t.mode==="practice"?"START PRACTICE":"START RACE",r=["daylight","sunset","night","wet"],o=["redwhite","bluewhite","yellowblack"];this.mount(`
      <div class="ui-screen">
        <div class="panel-wide setup-panel">
          <div class="screen-head">
            <h2>RACE SETUP</h2>
            <span class="mode-tag">${Ma(t.mode)}</span>
          </div>
          <div class="setup-grid">
            <div class="setup-col">
              <div class="track-summary">
                <canvas class="thumb small-thumb" width="240" height="120" id="setup-thumb"></canvas>
                <div>
                  <div class="card-name">${se(t.track.name)}</div>
                  <div class="card-sub">${t.track.builtin?"OFFICIAL CIRCUIT":"CUSTOM CIRCUIT"}</div>
                  <div class="card-sub">BEST LAP ${cn(t.bestLap==null?null:t.bestLap/1e3)}</div>
                  <div class="card-sub teamline">${se(t.livery.teamName)} · ${se(t.livery.driverName)} · #${se(t.livery.number)}</div>
                </div>
              </div>

              <div class="field-label">ENVIRONMENT / WEATHER</div>
              <div class="theme-grid">
                ${r.map(h=>`<button class="theme-card theme-${h}${h===e.theme?" active":""}" data-theme="${h}"><span>${Xr[h]}</span></button>`).join("")}
              </div>

              <div class="field-label">KERB STYLE</div>
              <div class="seg">
                ${o.map(h=>`<button class="segbtn${h===e.kerb?" active":""}" data-kerb="${h}"><i style="background:${Fv[h]}"></i>${xl[h]}</button>`).join("")}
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
                ${Ia.map(h=>`<button class="segbtn${e.tyre===h?" active":""}" data-tyre="${h}"><i class="tyredot" style="background:${Te[h].color}"></i>${Te[h].label}</button>`).join("")}
              </div>
              <div class="card-sub" id="tyre-note">${Te[e.tyre].note} · 1-5 IN RACE PICKS THE NEXT SET</div>

              <div class="field-label">DIFFICULTY</div>
              <div class="diff-row">
                ${["rookie","pro","ace"].map(h=>`<button class="diffbtn${h===n?" active":""}" data-diff="${h}">${$r[h]}</button>`).join("")}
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
    `);const l=this.root.querySelector("#setup-thumb");l&&this.renderThumb(l,t.track);const c=()=>t.onChange({...e},n);this.root.querySelectorAll("[data-theme]").forEach(h=>{h.addEventListener("click",()=>{e.theme=h.dataset.theme,this.root.querySelectorAll("[data-theme]").forEach(u=>u.classList.toggle("active",u===h)),c()})}),this.root.querySelectorAll("[data-kerb]").forEach(h=>{h.addEventListener("click",()=>{e.kerb=h.dataset.kerb,this.root.querySelectorAll("[data-kerb]").forEach(u=>u.classList.toggle("active",u===h)),c()})}),this.root.querySelectorAll("[data-range]").forEach(h=>{h.addEventListener("input",()=>{if(h.dataset.range==="width"){e.width=Number(h.value);const u=this.root.querySelector("#val-width");u&&(u.textContent=`${e.width} M`)}else if(h.dataset.range==="grid"){e.grid=Number(h.value);const u=this.root.querySelector("#val-grid");u&&(u.textContent=`P${e.grid} OF 10`)}else{e.laps=Number(h.value);const u=this.root.querySelector("#val-laps");u&&(u.textContent=`${e.laps} LAPS`)}c()})}),this.root.querySelectorAll("[data-tyre]").forEach(h=>{h.addEventListener("click",()=>{e.tyre=h.dataset.tyre,this.root.querySelectorAll("[data-tyre]").forEach(p=>p.classList.toggle("active",p===h));const u=this.root.querySelector("#tyre-note");u&&(u.textContent=`${Te[e.tyre].note} · 1·2·3 IN RACE PICKS THE NEXT SET`),c()})}),this.root.querySelectorAll("[data-diff]").forEach(h=>{h.addEventListener("click",()=>{n=h.dataset.diff,this.root.querySelectorAll("[data-diff]").forEach(p=>p.classList.toggle("active",p===h));const u=this.root.querySelector("#diff-note");u&&(u.textContent=this.diffNote(n)),c()})});const d={start:t.onStart,garage:t.onGarage,controls:t.onControls,back:t.onBack,qualify:()=>t.onQualify?.()};this.root.querySelectorAll("[data-act]").forEach(h=>{const u=h.dataset.act;u&&d[u]&&h.addEventListener("click",d[u])})}diffNote(t){return t==="rookie"?"AI eases off. Corner brake + grip assist enabled for you.":t==="ace"?"Maximum AI pace, sharper braking, no assist.":"Balanced AI pace with no driving assists."}garage(t){const e=t.livery;this.mount(`
      <div class="ui-screen garage-screen">
        <div class="garage-panel">
          <div class="screen-head">
            <h2>GARAGE</h2>
            <span class="mode-tag">CONSTRUCTOR</span>
          </div>
          <div class="garage-fields">
            <label class="field"><span class="field-label">TEAM NAME</span>
              <input class="textin" id="g-team" maxlength="22" value="${se(e.teamName)}" /></label>
            <label class="field"><span class="field-label">DRIVER NAME</span>
              <input class="textin" id="g-driver" maxlength="16" value="${se(e.driverName)}" /></label>
            <label class="field"><span class="field-label">CAR NUMBER</span>
              <input class="textin" id="g-number" maxlength="2" value="${se(e.number)}" /></label>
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
                ${["stripes","swoop","twotone","block"].map(u=>`<button class="patternbtn${u===e.pattern?" active":""}" data-pattern="${u}">${ed[u]}</button>`).join("")}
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
    `);const n=this.root.querySelector("#g-team"),i=this.root.querySelector("#g-driver"),a=this.root.querySelector("#g-number"),r=this.root.querySelector("#g-primary"),o=this.root.querySelector("#g-secondary"),l=this.root.querySelector("#g-accent");let c=e.pattern;const d=()=>{const u=a.value.replace(/[^0-9]/g,"").slice(0,2)||"7";a.value=u,t.onChange({teamName:n.value.trim()||"Pixel Racing",driverName:(i.value.trim()||"YOU").toUpperCase(),number:u,primary:r.value,secondary:o.value,accent:l.value,pattern:c})};[n,i,a,r,o,l].forEach(u=>{u.addEventListener("input",d)}),this.root.querySelectorAll("[data-pattern]").forEach(u=>{u.addEventListener("click",()=>{c=u.dataset.pattern,this.root.querySelectorAll("[data-pattern]").forEach(p=>p.classList.toggle("active",p===u)),d()})});let h=t.autoRotate;this.root.querySelector('[data-act="zoom-in"]')?.addEventListener("click",()=>t.onZoom(-.15)),this.root.querySelector('[data-act="zoom-out"]')?.addEventListener("click",()=>t.onZoom(.15)),this.root.querySelector('[data-act="auto"]')?.addEventListener("click",u=>{h=!h;const p=u.currentTarget;p.classList.toggle("active",h),p.textContent=`TURNTABLE ${h?"ON":"OFF"}`,t.onAutoRotate(h)}),this.root.querySelectorAll('[data-act="back"]').forEach(u=>{u.addEventListener("click",t.onBack)})}draw(t){this.mount(`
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
    `);const e=this.root.querySelector("#draw-canvas"),n=e.getContext("2d"),i=this.root.querySelector("#draw-hint"),a=this.root.querySelector("#draw-error");let r=[],o=!1,l=3e3,c=null,d=[],h=[],u=[],p=-1,g=null,v=!1;const f=`custom-${Date.now().toString(36)}-${Math.floor(Math.random()*1e6).toString(36)}`,m=j=>{if(!r.length||!h.length){u=[];return}const nt=Math.min(...r.map(ce=>ce.x)),ot=Math.max(...r.map(ce=>ce.x)),xt=Math.min(...r.map(ce=>ce.z)),Rt=Math.max(...r.map(ce=>ce.z)),bt=j.bounds(),Bt=Math.max(1e-6,bt.maxX-bt.minX),C=Math.max(1e-6,bt.maxZ-bt.minZ);u=h.map(ce=>{const Xt=j.samples[ce.apex].pos;return{x:nt+(Xt.x-bt.minX)/Bt*(ot-nt),z:xt+(Xt.z-bt.minZ)/C*(Rt-xt)}})},y=this.root.querySelector("#draw-layout"),_=this.root.querySelector("#corner-bank-panel"),S=this.root.querySelector("#corner-name"),R=this.root.querySelector("#corner-bank"),w=this.root.querySelector("#corner-bank-val"),T=this.root.querySelector("#drs-list"),L=this.root.querySelector("#layout-len"),$=this.root.querySelector('[data-act="build"]'),x=this.root.querySelector('[data-act="save"]'),E=this.root.querySelector("#draw-len"),O=this.root.querySelector("#draw-len-val"),I=this.root.querySelector("#draw-len-note"),V=j=>({x:Math.max(-.98,Math.min(.98,j.x)),z:Math.max(-.98,Math.min(.98,j.z))}),Y=(j,nt)=>{l=Math.max(1e3,Math.min(6e3,j)),E.value=(l/1e3).toFixed(2),O.textContent=`${(l/1e3).toFixed(2)} KM`,I.textContent=nt},B=(j=!1)=>{c=null,j||(d=[],p=-1),h=[],u=[],g=null,_.classList.add("hidden"),y.classList.add("hidden"),x.classList.add("hidden"),$.classList.remove("hidden"),$.textContent=j?"REBUILD 3D CIRCUIT":"BUILD 3D CIRCUIT",x.textContent="SAVE CIRCUIT"},Z=()=>{const j=e.width,nt=e.height;n.fillStyle="#080d16",n.fillRect(0,0,j,nt),n.strokeStyle="rgba(53,231,255,0.08)",n.lineWidth=1;for(let ot=0;ot<=j;ot+=40)n.beginPath(),n.moveTo(ot,0),n.lineTo(ot,nt),n.stroke();for(let ot=0;ot<=nt;ot+=40)n.beginPath(),n.moveTo(0,ot),n.lineTo(j,ot),n.stroke();if(n.strokeStyle="rgba(255,61,129,0.18)",n.setLineDash([4,6]),n.strokeRect(10,10,j-20,nt-20),n.setLineDash([]),r.length>1){n.lineJoin="round",n.lineCap="round";const ot=bt=>({x:(bt.x+1)/2*j,y:(bt.z+1)/2*nt});n.beginPath(),r.forEach((bt,Bt)=>{const C=ot(bt);Bt===0?n.moveTo(C.x,C.y):n.lineTo(C.x,C.y)}),n.strokeStyle="rgba(53,231,255,0.35)",n.lineWidth=9,n.stroke(),n.strokeStyle="#35e7ff",n.lineWidth=4,n.stroke();const xt=ot(r[0]),Rt=ot(r[r.length-1]);o||(n.setLineDash([6,6]),n.strokeStyle="rgba(255,61,129,0.9)",n.lineWidth=3,n.beginPath(),n.moveTo(Rt.x,Rt.y),n.lineTo(xt.x,xt.y),n.stroke(),n.setLineDash([])),n.fillStyle="#ff3d81",n.fillRect(xt.x-4,xt.y-4,8,8)}!o&&u.length&&u.forEach((ot,xt)=>{const Rt=(ot.x+1)/2*j,bt=(ot.z+1)/2*nt;n.beginPath(),n.arc(Rt,bt,14,0,Math.PI*2),n.fillStyle=xt===p?"#ff3d81":"#101a2c",n.fill(),n.lineWidth=2,n.strokeStyle="#ffffff",n.stroke(),n.fillStyle="#ffffff",n.font="bold 13px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(String(xt+1),Rt,bt+.5)})};let q=0;const ft=j=>{const nt=j.count;if(T.innerHTML="",!j.drsZones.length){T.innerHTML='<div class="drs-item"><span>NO DRS · LENGTHEN A STRAIGHT</span></div>';return}for(const[ot,xt]of j.drsZones.entries()){const Rt=(xt.end-xt.start+nt)%nt,bt=Math.round(Rt*j.spacing/10)*10;T.insertAdjacentHTML("beforeend",`<div class="drs-item"><b>DRS ${ot+1}</b> <span>T${xt.from} → T${xt.to}</span> <em>${bt} M</em></div>`)}},ht=j=>{g=j,L.textContent=`${Zi.fmtKm(j.length)} · ${h.length} CORNERS`,ft(j),h[p]?(_.classList.remove("hidden"),S.textContent=`T${p+1}  R ${Math.round(h[p].radius)}M  ${Zi.bankDeg(d[p]??0)}° BANK`,R.value=String(d[p]??0),w.textContent=`${Zi.bankDeg(d[p]??0)}°`):(_.classList.add("hidden"),S.textContent=h.length?"TAP A NUMBERED CORNER ON THE MAP":"NO CORNERS DETECTED",R.value="",w.textContent="—"),Z()},yt=j=>{y.classList.remove("hidden"),ht(j)},pt=(j=!1)=>{const nt=performance.now();if(!j&&nt-q<120)return;q=nt;const ot=Pc(r,"PREVIEW",0,f);if(!ot.def)return;const xt=fl(ot.def.points,!0),Rt=Math.round(xt/50)*50;if(j){const bt=new Bo(ot.def.points,7,.55);h=bt.corners,m(bt),d.length!==h.length&&(d=h.map(Bt=>ko(Bt.radius))),ht(bt)}E.min="1",E.max="6",Y(Rt,"NATURAL LENGTH OF YOUR LOOP · DRAG TO STRETCH OR SHRINK IT")},$t=j=>{const nt=e.getBoundingClientRect(),ot=(j.clientX-nt.left)/nt.width*2-1,xt=(j.clientY-nt.top)/nt.height*2-1,Rt=V({x:ot,z:xt}),bt=r[r.length-1];bt&&Math.hypot(bt.x-Rt.x,bt.z-Rt.z)<.005||(r.push(Rt),Z(),o&&pt())};e.addEventListener("pointerdown",j=>{if(!o&&g&&u.length){const nt=e.getBoundingClientRect(),ot=(j.clientX-nt.left)/nt.width*e.width,xt=(j.clientY-nt.top)/nt.height*e.height;let Rt=-1,bt=400;if(u.forEach((Bt,C)=>{const ce=(Bt.x+1)/2*e.width-ot,Xt=(Bt.z+1)/2*e.height-xt,jt=ce*ce+Xt*Xt;jt<=bt&&(bt=jt,Rt=C)}),Rt>=0){v=!0,p=Rt,ht(g),j.preventDefault();return}}o=!0,r=[],B(),a.classList.add("hidden");try{e.setPointerCapture(j.pointerId)}catch{}$t(j)}),e.addEventListener("pointermove",j=>{o&&$t(j)});const G=()=>{if(v){v=!1;return}o=!1,r.length&&(Z(),pt(!0),y.classList.remove("hidden"),i.textContent="TAP A NUMBERED CORNER ON THE TRACK MAP TO ADJUST ITS BANKING")};e.addEventListener("pointerup",G),e.addEventListener("pointercancel",G),this.root.querySelector('[data-act="clear"]')?.addEventListener("click",()=>{r=[],a.classList.add("hidden"),B(),y.classList.add("hidden"),Z()}),this.root.querySelector('[data-act="cancel"]')?.addEventListener("click",t.onCancel);const tt=()=>{const j=this.root.querySelector("#draw-name")?.value??"My Circuit",nt=Pc(r,j,l,f);if(nt.error||!nt.def)return a.textContent=nt.error??"Could not build that loop.",a.classList.remove("hidden"),!1;a.classList.add("hidden");const ot=nt.def,xt=d.slice(),Rt=new Bo(ot.points,7,ot.elevation);return h=Rt.corners,m(Rt),d=h.map((bt,Bt)=>xt[Bt]??ko(bt.radius)),ot.banking=d.slice(),c=ot,p>=h.length&&(p=-1),l=Math.max(1e3,Math.min(6e3,Rt.length)),E.value=(Rt.length/1e3).toFixed(2),O.textContent=`${(Rt.length/1e3).toFixed(2)} KM`,I.textContent="BUILT CIRCUIT LENGTH · MATCHES THE 3D GEOMETRY",yt(Rt),i.textContent="CIRCUIT BUILT · TAP A NUMBERED CORNER TO ADJUST BANKING",!0};$.addEventListener("click",()=>{tt()&&($.classList.add("hidden"),x.classList.remove("hidden"),x.textContent="SAVE CIRCUIT")}),x.addEventListener("click",()=>{if(!c)return;const j=this.root.querySelector("#draw-name")?.value??"";c.name=j.trim().slice(0,28)||c.name,c.banking=d.slice(),t.onSave(c)}),E.addEventListener("input",()=>{l=Math.max(1e3,Math.min(6e3,Number(E.value)*1e3)),O.textContent=`${(l/1e3).toFixed(2)} KM`,I.textContent="LENGTH CHANGED · REBUILD BEFORE SAVING",(c||h.length)&&(B(!0),i.textContent="LENGTH CHANGED · PRESS REBUILD 3D CIRCUIT · BANKING WILL BE KEPT",Z())}),R.addEventListener("input",()=>{h[p]&&(d[p]=Number(R.value),w.textContent=`${Zi.bankDeg(d[p])}°`,c&&(c.banking=d.slice()))}),Z()}results(t){const e=t.result,n=e.standings.find(u=>u.isPlayer),i=e.mode==="qualifying",a=i?"QUALIFYING CLASSIFICATION · BEST LAP SETS THE GRID":e.provisional?"PROVISIONAL CLASSIFICATION · NO POINTS AWARDED":e.earlyFinalized?"FINAL CLASSIFICATION · EARLY FINALIZE · REMAINING CARS DNF":"FINAL CLASSIFICATION",r=e.standings[0]?.bestLap??null,o=e.standings.map(u=>`
        <tr class="${u.isPlayer?"me":""}">
          <td class="pos">P${u.position}${!i&&u.penalty>0&&u.positionBeforePenalty!==void 0&&u.positionBeforePenalty!==u.position?`<small class="pos-change">WAS P${u.positionBeforePenalty}</small>`:""}</td>
          <td><span class="dot" style="background:${this.teamColor(e,u)}"></span>${se(u.name)}</td>
          <td class="team">${se(u.team)}</td>
          ${i?`<td class="total">${u.bestLap!=null?cn(u.bestLap):"NO TIME"}</td>
          <td>${u.bestLap==null?"—":r!=null&&u.bestLap>r?`+${(u.bestLap-r).toFixed(3)}`:"POLE"}</td>`:`<td>${u.laps}</td>
          <td class="total">${u.totalTime!=null?`${u.finished?"":"~"}${cn(u.totalTime)}`:"DNF"}${u.penalty>0?`<em class="pen">+${u.penalty}S</em>`:""}</td>
          <td>${u.bestLap?cn(u.bestLap):"—"}</td>`}
          ${t.championship?`<td class="pts">${e.provisional?"—":`+${pl[u.position-1]??0}`}</td>`:""}
        </tr>`).join("");this.mount(`
      <div class="ui-screen">
        <div class="panel-wide results-panel">
          <div class="screen-head">
            <h2>${i?"QUALIFYING RESULT":e.mode==="practice"?"PRACTICE RESULT":"RACE RESULT"}</h2>
            <span class="mode-tag${e.provisional?" provisional":""}">${a} · ${Ma(e.mode)} · ${e.laps} LAPS</span>
          </div>
          <div class="result-hero">
            <div class="hero-pos">P${n?.position??1}</div>
            <div class="hero-meta">
              <div class="hero-title">${se(e.trackName).toUpperCase()}</div>
              <div class="hero-sub">${se(n?.team??"")} · FASTEST LAP ${e.fastestLap?`${se(e.fastestLap.name)} ${cn(e.fastestLap.time)}`:"—"}</div>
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
          ${!i&&e.standings.some(u=>!u.finished&&!u.retired)?'<div class="hero-sub">~ STILL RUNNING · TIME PROJECTED · PROVISIONAL</div>':""}
          ${i?"":`<div class="race-stats hidden" id="race-stats">
            <div class="stats-head">
              <span class="field-label">RACE STATISTICS</span>
              <select class="textin stats-select" id="stats-driver">
                ${e.standings.map(u=>`<option value="${u.position}">${u.isPlayer?"YOU · ":""}${se(u.name)}</option>`).join("")}
              </select>
            </div>
            <div id="stats-body"></div>
          </div>`}
          ${t.championship&&t.drivers&&!e.provisional?`<div class="champ-mini"><span>DRIVERS' STANDINGS</span>${t.drivers.slice(0,5).map((u,p)=>`<b>${p+1}. ${se(u.name)} ${u.points}</b>`).join("")}</div>`:""}
          <div class="screen-actions">
            <button class="btn small" data-act="menu">MENU</button>
            ${i?"":'<button class="btn small" data-act="stats">RACE STATS</button>'}
            <button class="btn small" data-act="restart">${i?"RETRY QUALIFYING":"RESTART"}</button>
            <button class="btn primary" data-act="continue">${i?"START RACE":t.championship?"STANDINGS / NEXT ROUND":"CONTINUE"}</button>
          </div>
        </div>
      </div>
    `);const l=this.root.querySelector("#race-stats"),c=this.root.querySelector("#stats-body"),d=this.root.querySelector("#stats-driver"),h=()=>{const u=Number(d?.value??n?.position??1),p=e.standings.find(S=>S.position===u)??n??e.standings[0];if(!c||!p)return;const g=p.lapTimes.length?p.lapTimes.map((S,R)=>`<div class="stat-lap"><span>LAP ${R+1}</span><b>${cn(S)}</b></div>`).join(""):'<div class="card-sub">NO COMPLETED LAPS</div>',v=S=>S.map((R,w)=>`<span>S${w+1} ${R==null?"—":R.toFixed(3)}</span>`).join(""),f=p.pitStops.length?p.pitStops.map(S=>`<span>L${S.lap} ${Te[S.from].short}→${Te[S.to].short}</span>`).join(""):"<span>NO STOPS</span>",m=p.stints.map(S=>`<span>${Te[S.tyre].label} L${S.fromLap}–${S.toLap}</span>`).join(""),y=p.penalties.length?p.penalties.map(S=>`<span>+${S.seconds}S ${se(S.reason)}</span>`).join(""):"<span>NONE</span>",_=p.positionsGained>0?`+${p.positionsGained}`:String(p.positionsGained);c.innerHTML=`
        <div class="stats-grid">
          <div class="stat-block"><h4>${se(p.name)} · P${p.position}</h4>
            <div class="stat-line"><span>GRID</span><b>P${p.gridPosition}</b></div>
            <div class="stat-line"><span>POSITIONS GAINED</span><b>${_}</b></div>
            <div class="stat-line"><span>BEST LAP</span><b>${p.bestLap?cn(p.bestLap):"—"}</b></div>
            <div class="stat-line"><span>FASTEST LAP OF RACE</span><b>${e.fastestLap?`${se(e.fastestLap.name)} ${cn(e.fastestLap.time)}`:"—"}</b></div>
            <div class="stat-line"><span>BEST SECTORS</span><b class="stat-sectors">${v(p.bestSectors)}</b></div>
            <div class="stat-line"><span>WORST SECTORS</span><b class="stat-sectors">${v(p.worstSectors)}</b></div>
          </div>
          <div class="stat-block"><h4>PIT STOPS</h4><div class="stat-tags">${f}</div>
            <h4>TYRE USAGE</h4><div class="stat-tags">${m}</div>
            <h4>PENALTIES</h4><div class="stat-tags">${y}</div>
          </div>
          <div class="stat-block"><h4>LAP BY LAP</h4><div class="stat-laps">${g}</div></div>
        </div>`};d?.addEventListener("change",h),this.root.querySelector('[data-act="stats"]')?.addEventListener("click",()=>{const u=l?.classList.toggle("hidden")===!1,p=this.root.querySelector('[data-act="stats"]');p&&(p.textContent=u?"HIDE STATS":"RACE STATS"),u&&h()}),this.root.querySelector('[data-act="menu"]')?.addEventListener("click",t.onMenu),this.root.querySelector('[data-act="restart"]')?.addEventListener("click",t.onRestart),this.root.querySelector('[data-act="continue"]')?.addEventListener("click",t.onContinue)}finishChoice(t){this.finishRunning=t.running,this.mount(`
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
    `);const e=this.root.querySelector("#finish-confirm"),n=this.root.querySelector("#finish-actions");this.root.querySelector('[data-act="spectate"]')?.addEventListener("click",t.onSpectate),this.root.querySelector('[data-act="results"]')?.addEventListener("click",()=>{this.finishRunning>0?(e?.classList.remove("hidden"),n?.classList.add("hidden")):t.onResults()}),this.root.querySelector('[data-act="wait"]')?.addEventListener("click",()=>{e?.classList.add("hidden"),n?.classList.remove("hidden")}),this.root.querySelector('[data-act="confirm-early"]')?.addEventListener("click",t.onFinalizeEarly),this.root.querySelector('[data-act="menu"]')?.addEventListener("click",t.onMenu)}spectateBar(t){this.finishRunning=t.running,this.mount(`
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
    `);const e=this.root.querySelector("#spectate-confirm"),n=this.root.querySelector('[data-act="results"]');n?.addEventListener("click",()=>{this.finishRunning>0?(e?.classList.remove("hidden"),n.classList.add("hidden")):t.onResults()}),this.root.querySelector('[data-act="wait"]')?.addEventListener("click",()=>{e?.classList.add("hidden"),n?.classList.remove("hidden")}),this.root.querySelector('[data-act="confirm-early"]')?.addEventListener("click",t.onFinalizeEarly)}setFinishLive(t,e){typeof e=="number"&&(this.finishRunning=e);const n=this.root.querySelector("#finish-live");n&&n.textContent!==t&&(n.textContent=t)}teamColor(t,e){if(e.isPlayer)return"#ff3d81";const n=t.standings.findIndex(a=>a.name===e.name),i=["#ff5a3c","#f0f0f5","#2158e0","#2f7dff","#1fa564","#b7e86b","#ffc02e","#f2762c","#7a4ddb","#35e7ff"];return i[n%i.length]}championship(t){const e=t.drivers.map((a,r)=>`<tr class="${a.isPlayer?"me":""}"><td class="pos">${r+1}</td><td>${se(a.name)}</td><td class="team">${se(a.team)}</td><td class="pts">${a.points}</td><td>${a.wins??0}</td></tr>`).join(""),n=t.constructors.map((a,r)=>`<tr><td class="pos">${r+1}</td><td>${se(a.team)}</td><td class="pts">${a.points}</td></tr>`).join(""),i=t.state.season.map((a,r)=>{const o=r<t.state.round?"done":r===t.state.round?"next":"upcoming";return`<div class="cal-row ${o}">
          <span class="cal-round">R${r+1}</span>
          <span class="cal-name">${se(a.name)}</span>
          <span class="cal-tag">${o==="done"?"COMPLETED":o==="next"?"NEXT":"UPCOMING"}</span>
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
              <div class="hero-title">${t.nextTrack?se(t.nextTrack.name).toUpperCase():"SEASON OVER"}</div>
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
    `),this.root.querySelector('[data-act="start"]')?.addEventListener("click",t.onStart),this.root.querySelector('[data-act="reset"]')?.addEventListener("click",t.onReset),this.root.querySelector('[data-act="back"]')?.addEventListener("click",t.onBack)}seasonBuilder(t){const e=[...t.presets,...t.customs],n=new Map(e.map(r=>[r.id,r]));let i=t.initial.map(r=>r.id).filter(r=>n.has(r));i.length||(i=e.map(r=>r.id));const a=()=>{const r=e.map(o=>{const l=i.indexOf(o.id),c=l>=0;return`<div class="cal-pick${c?" on":""}">
            <button class="btn small${c?" primary":""}" data-toggle="${se(o.id)}">${c?`R${l+1}`:"+"}</button>
            <span class="cal-name">${se(o.name)}</span>
            <span class="cal-tag">${o.builtin?"OFFICIAL":"CUSTOM"}</span>
            <button class="btn small" data-up="${se(o.id)}" ${!c||l===0?"disabled":""}>↑</button>
            <button class="btn small" data-down="${se(o.id)}" ${!c||l===i.length-1?"disabled":""}>↓</button>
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
      `),this.root.querySelectorAll("[data-toggle]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.toggle,c=i.indexOf(l);c>=0?i.splice(c,1):i.push(l),a()})}),this.root.querySelectorAll("[data-up]").forEach(o=>{o.addEventListener("click",()=>{const l=i.indexOf(o.dataset.up);l>0&&([i[l-1],i[l]]=[i[l],i[l-1]]),a()})}),this.root.querySelectorAll("[data-down]").forEach(o=>{o.addEventListener("click",()=>{const l=i.indexOf(o.dataset.down);l>=0&&l<i.length-1&&([i[l+1],i[l]]=[i[l],i[l+1]]),a()})}),this.root.querySelector('[data-act="cancel"]')?.addEventListener("click",t.onCancel),this.root.querySelector('[data-act="confirm"]')?.addEventListener("click",()=>{t.onConfirm(i.map(o=>n.get(o)).filter(Boolean))})};a()}settings(t){const e={...t.graphics},n={...t.audio},i={...t.controller},a=["320x180","426x240","640x360"],r=Math.round(e.steer*100);this.mount(`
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
    `);const o=this.root.querySelector("[data-steer]"),l=this.root.querySelector("#val-steer");o?.addEventListener("input",()=>{const p=Number(o.value)/100;e.steer=p,l&&(l.textContent=`${Math.round(p*100)}%`),t.onSteer(p),t.onChange({...e})}),this.root.querySelectorAll("[data-res]").forEach(p=>{p.addEventListener("click",()=>{e.res=p.dataset.res,this.root.querySelectorAll("[data-res]").forEach(g=>{g.classList.toggle("active",g===p)}),t.onChange({...e})})}),this.bindOpt("crt",(p,g)=>{e.crt=g,t.onChange({...e})}),this.root.querySelectorAll("[data-audio]").forEach(p=>{p.addEventListener("input",()=>{const g=p.dataset.audio,v=Number(p.value)/100;n[g]=v;const f=this.root.querySelector(`#val-audio-${g}`);f&&(f.textContent=`${Math.round(v*100)}%`),t.onAudio({[g]:v})})});const c=this.root.querySelector("[data-mute]");c?.addEventListener("click",()=>{n.muted=!n.muted,c.classList.toggle("active",!n.muted);const p=c.querySelector("span");p&&(p.textContent=n.muted?"ON":"OFF"),t.onAudio({muted:n.muted})});const d=this.root.querySelector("[data-pad]");d?.addEventListener("click",()=>{i.enabled=!i.enabled,d.classList.toggle("active",i.enabled);const p=d.querySelector("span");p&&(p.textContent=i.enabled?"ON":"OFF"),t.onController({...i})});const h=this.root.querySelector("[data-pad-dead]");h?.addEventListener("input",()=>{i.deadzone=Number(h.value)/100;const p=this.root.querySelector("#val-pad-dead");p&&(p.textContent=`${Math.round(i.deadzone*100)}%`),t.onController({...i})});const u=this.root.querySelector("[data-pad-sens]");u?.addEventListener("input",()=>{i.sensitivity=Number(u.value)/100;const p=this.root.querySelector("#val-pad-sens");p&&(p.textContent=`${Math.round(i.sensitivity*100)}%`),t.onController({...i})}),this.root.querySelector('[data-act="back"]')?.addEventListener("click",t.onBack)}bindOpt(t,e){this.root.querySelectorAll(`[data-${t}]`).forEach(n=>{n.addEventListener("click",()=>{const i=!n.classList.contains("active");n.classList.toggle("active",i);const a=n.querySelector("span");a&&(a.textContent=i?"ON":"OFF"),e(n.dataset[t]??"",i)})})}pause(t){const e=Math.round(t.steer*100),n=Cv({penalties:t.penalties,collisions:t.collisions}),i=Object.keys(Ns);this.mount(`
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
            ${i.map(o=>`<button class="segbtn${n===o?" active":""}" data-rule-preset="${o}">${Ns[o].label}</button>`).join("")}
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
    `);const a=this.root.querySelector("[data-steer]"),r=this.root.querySelector("#val-steer");a?.addEventListener("input",()=>{const o=Number(a.value)/100;r&&(r.textContent=`${Math.round(o*100)}%`),t.onSteer(o)}),this.bindOpt("opt",(o,l)=>{o==="penalties"?t.onPenalties(l):o==="collisions"&&t.onCollisions(l)}),this.root.querySelectorAll("[data-rule-preset]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.rulePreset,c=Ns[l];c&&t.onRules({...c.rules})})}),this.root.querySelector('[data-act="resume"]')?.addEventListener("click",t.onResume),this.root.querySelector('[data-act="controls"]')?.addEventListener("click",t.onControls),this.root.querySelector('[data-act="restart"]')?.addEventListener("click",t.onRestart),this.root.querySelector('[data-act="quit"]')?.addEventListener("click",t.onQuit)}controls(t){const e={...t.keybinds};let n=null,i="",a=!1;const r=()=>{this.mount(`
        <div class="ui-screen">
          <div class="panel-narrow controls-panel">
            <div class="screen-head">
              <h2>CONTROLS</h2>
              <span class="mode-tag">KEYBOARD</span>
            </div>
            <div class="ctrl-grid">
              ${ts.map(l=>`
                <div class="ctrl-row">
                  <span class="ctrl-name">${Uo[l]}</span>
                  <button class="keybtn${n===l?" listening":""}" data-bind="${l}">
                    ${n===l?"PRESS A KEY":wn(e[l])}
                  </button>
                </div>`).join("")}
            </div>
            <div class="ctrl-note">CLICK A KEY TO REBIND · ARROW KEYS ALWAYS STEER · ESC CLOSES A REBIND</div>
            <div class="ctrl-status${a?" error":""}" id="ctrl-status">${se(i)}</div>
            <div class="screen-actions">
              <button class="btn small" data-act="reset">RESET DEFAULTS</button>
              <button class="btn primary" data-act="back">DONE</button>
            </div>
          </div>
        </div>
      `),this.root.querySelectorAll("[data-bind]").forEach(l=>{l.addEventListener("click",()=>{n=l.dataset.bind,i="",a=!1,r()})}),this.root.querySelector('[data-act="reset"]')?.addEventListener("click",()=>{Object.assign(e,Wo),n=null,i="DEFAULTS RESTORED",a=!1,t.onChange({...e}),r()}),this.root.querySelector('[data-act="back"]')?.addEventListener("click",()=>{window.removeEventListener("keydown",o,!0),t.onBack()})},o=l=>{if(!n)return;if(l.preventDefault(),l.stopPropagation(),l.code==="Escape"){n=null,i="REBIND CANCELLED",a=!1,r();return}const c=n,d=C0(c,l.code,e);if(!d.ok){i=d.reason??"KEY UNAVAILABLE",a=!0,r();return}e[c]=l.code,t.onChange({...e}),n=null,i=`${Uo[c]} → ${wn(l.code)}`,a=!1,r()};window.addEventListener("keydown",o,!0),r()}static fmtKm(t){return`${t/1e3}`.padStart(4,"0").slice(0,4)+" KM"}static meterTag(t){return`${Math.round(t)} M`}static bankDeg(t){return t.toFixed(t%1?1:0)}static zoneTag(t,e){return`<span>T${t} → T${e}</span>`}}class kv{constructor(t){this.canvas=t;const e=t.getContext("2d");if(!e)throw new Error("minimap 2d context unavailable");this.ctx=e,this.base=document.createElement("canvas"),this.base.width=t.width,this.base.height=t.height}canvas;ctx;base;scale=1;ox=0;oy=0;setPath(t){const e=this.canvas.width,n=this.canvas.height,i=t.bounds(),a=14,r=Math.max(1,i.maxX-i.minX),o=Math.max(1,i.maxZ-i.minZ);this.scale=Math.min((e-a*2)/r,(n-a*2)/o),this.ox=e/2-(i.minX+i.maxX)/2*this.scale,this.oy=n/2-(i.minZ+i.maxZ)/2*this.scale,this.base.width=e,this.base.height=n;const l=this.base.getContext("2d");l.clearRect(0,0,e,n),l.lineJoin="round",l.lineCap="round";const c=(p,g)=>{l.beginPath();for(let v=0;v<=t.count;v+=2){const f=t.sample(v),m=f.pos.x*this.scale+this.ox,y=f.pos.z*this.scale+this.oy;v===0?l.moveTo(m,y):l.lineTo(m,y)}l.closePath(),l.strokeStyle=g,l.lineWidth=p,l.stroke()};c(8,"rgba(0,0,0,0.55)"),c(5.5,"#33415a"),c(2.4,"#88a2c2");const d=t.sample(0),h=d.pos.x*this.scale+this.ox,u=d.pos.z*this.scale+this.oy;l.strokeStyle="#ffffff",l.lineWidth=2.5,l.beginPath(),l.moveTo(h-d.right.x*7,u-d.right.z*7),l.lineTo(h+d.right.x*7,u+d.right.z*7),l.stroke(),l.fillStyle="rgba(255,255,255,0.5)",l.fillRect(h-2,u-2,4,4)}draw(t){const e=this.canvas.width,n=this.canvas.height;this.ctx.clearRect(0,0,e,n),this.ctx.drawImage(this.base,0,0);for(const i of t){const a=i.x*this.scale+this.ox,r=i.z*this.scale+this.oy;i.isPlayer?(this.ctx.save(),this.ctx.translate(a,r),this.ctx.rotate(Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))),this.ctx.fillStyle="#ffffff",this.ctx.beginPath(),this.ctx.moveTo(0,-6),this.ctx.lineTo(4.5,5),this.ctx.lineTo(-4.5,5),this.ctx.closePath(),this.ctx.fill(),this.ctx.fillStyle="#ff3d81",this.ctx.beginPath(),this.ctx.moveTo(0,-3.5),this.ctx.lineTo(2.8,3),this.ctx.lineTo(-2.8,3),this.ctx.closePath(),this.ctx.fill(),this.ctx.restore()):(this.ctx.fillStyle=i.color,this.ctx.beginPath(),this.ctx.arc(a,r,2.6,0,Math.PI*2),this.ctx.fill(),this.ctx.strokeStyle="rgba(0,0,0,0.6)",this.ctx.lineWidth=1,this.ctx.stroke())}}}function Bv(s){return s.replace(/[&<>"']/g,t=>t==="&"?"&amp;":t==="<"?"&lt;":t===">"?"&gt;":t==='"'?"&quot;":"&#39;")}const zv=5;function Gv(s){if(s<60)return s.toFixed(1);const t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(1).padStart(4,"0")}`}class Hv{root;els={};minimap;lights=[];lightsHost=null;tyreChips=new Map;lastTiming=null;lastCount="";toastTimer=0;extraBase="";constructor(t){this.root=t,this.root.classList.add("hud-root"),this.root.innerHTML=`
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
    `;const e=["h-pos","h-total","h-lap","h-time","h-best","h-sectors","h-mode","h-track","h-extra","h-warning","h-limits","h-flag","h-race-msg","h-countdown","h-gear","h-speed","h-ers","h-boost","h-tyre","h-tyrewear","h-tyrenext","h-pit","h-toast","h-help","h-pitbox","h-pit-box","h-pit-dist","h-pit-tyres","h-pit-hint","h-tower","h-tower-rows","h-air","h-air-label","h-air-tow","h-air-dirty"];for(const r of e){const o=this.root.querySelector(`#${r}`);o&&(this.els[r]=o)}const n=this.root.querySelector("#h-minimap");if(!n)throw new Error("minimap canvas missing");this.minimap=new kv(n);const i=this.root.querySelector("#h-pit-tyres");i&&Ia.forEach((r,o)=>{const l=document.createElement("div");l.className="pchip",l.style.setProperty("--tyre",Te[r].color),l.innerHTML=`<b>${o+1}</b><span>${Te[r].short}</span><em>${Te[r].label}</em>`,i.appendChild(l),this.tyreChips.set(r,l)});const a=this.root.querySelector("#h-lights");if(this.lightsHost=a,a)for(let r=0;r<zv;r++){const o=document.createElement("span");o.className="startlight",a.appendChild(o),this.lights.push(o)}this.root.classList.add("hidden")}setControls(t){const e=this.els["h-help"];e&&(e.textContent=`${wn(t.throttle)} / ${wn(t.brake)} DRIVE · ${wn(t.left)} / ${wn(t.right)} STEER · ${wn(t.handbrake)} HANDBRAKE · ${wn(t.ers)} ERS · 1-5 PIT TYRES · T TIMING · C CAMERA · M SOUND · R RESET · ESC PAUSE`)}setTrack(t,e,n,i){this.minimap.setPath(t),this.els["h-track"]&&(this.els["h-track"].textContent=e.toUpperCase()),this.els["h-mode"]&&(this.els["h-mode"].textContent=n),this.extraBase=i,this.els["h-extra"]&&(this.els["h-extra"].textContent=i)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}toast(t){const e=this.els["h-toast"];e&&(e.textContent=t,e.classList.remove("hidden"),this.toastTimer=2)}tickToast(t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.els["h-toast"]?.classList.add("hidden"))}update(t){const e=(m,y)=>{const _=this.els[m];_&&_.textContent!==y&&(_.textContent=y)};e("h-pos",`P${t.position}`),e("h-total",`/ ${t.total}`),e("h-lap",`${Math.min(t.totalLaps,Math.max(1,t.lap))}/${t.totalLaps}`),e("h-time",cn(t.lapTime)),e("h-best",cn(t.bestLap)),e("h-speed",String(Math.round(t.speed))),e("h-gear",t.speed<1?"N":String(t.gear));const n=this.els["h-ers"];n&&(n.style.width=`${Math.round(t.ers*100)}%`,n.classList.toggle("active",t.boostActive),n.classList.toggle("low",t.ers<.2));const i=this.els["h-tyre"];i&&(i.textContent!==t.tyre.short&&(i.textContent=t.tyre.short),i.style.color=t.tyre.color);const a=this.els["h-tyrewear"];a&&(a.style.width=`${Math.round((1-t.tyreWear)*100)}%`,a.style.background=t.tyre.color,a.classList.toggle("worn",t.tyreWear>.72)),e("h-tyrenext",`NEXT ${t.nextTyre.short} · ${Math.round((1-t.tyreWear)*100)}% LIFE${t.stops?` · ${t.stops} STOP${t.stops>1?"S":""}`:""}`);const r=this.els["h-pit"];r&&(r.classList.toggle("hidden",!t.pitMessage),r.textContent!==t.pitMessage&&(r.textContent=t.pitMessage));const o=this.els["h-pitbox"];if(o&&(o.classList.toggle("hidden",!t.pit.inLane),t.pit.inLane)){e("h-pit-box",`BOX ${t.pit.box}`),e("h-pit-dist",t.pit.serving?"CREW":t.pit.atBox?"STOP":`${Math.round(t.pit.toBox)} M`);for(const[m,y]of this.tyreChips)y.classList.toggle("sel",m===t.nextTyre.id);e("h-pit-hint",t.pit.serving?"1-5 CHANGES TYRES":"AUTO STOP · 1-5 TYRES")}const l=this.els["h-sectors"];if(l){const m=l.querySelectorAll("span"),y=t.sectorSplits??t.sectors;for(let _=0;_<3;_++){const S=y[_],R=m[_];if(!R)continue;const w=`S${_+1} ${S==null?"--":S.toFixed(2)}`;R.textContent!==w&&(R.textContent=w);const T=t.sectorSplits?.[_]??null,L=t.sectorBest?.[_]??null,$=t.sessionSectorBest?.[_]??null,x=T!=null&&$!=null&&Math.abs(T-$)<5e-4,E=T!=null&&L!=null&&Math.abs(T-L)<5e-4;R.classList.toggle("sb",x),R.classList.toggle("pb",E&&!x),R.title=x?"SESSION BEST SECTOR":E?"PERSONAL BEST SECTOR":L!=null?`PERSONAL BEST ${L.toFixed(2)}`:""}}const c=this.els["h-tower"];if(c&&(c.classList.toggle("hidden",!t.showTiming),t.timing!==this.lastTiming)){this.lastTiming=t.timing;const m=this.els["h-tower-rows"];m&&(m.innerHTML=t.timing.map(y=>{const _=Te[y.tyre],S=y.finishTime!=null?cn(y.finishTime):y.position===1?"LEADER":y.lapped?`+${y.lapped}L`:y.gap!=null?`+${Gv(y.gap)}`:"—",R=y.penalty>0?`<em class="tower-pen">+${y.penalty}</em>`:"";return`<div class="tower-row${y.isPlayer?" me":""}"><span class="tower-pos">P${y.position}</span><span class="tower-name">${Bv(y.name)}${R}</span><span class="tower-gap">${S}</span><span class="tower-tyre" style="color:${_.color}">${_.short}</span></div>`}).join(""))}const d=this.els["h-warning"];d&&d.classList.toggle("hidden",!t.wrongWay);const h=this.els["h-limits"];h&&h.classList.toggle("hidden",!t.limitsWarning);const u=this.els["h-race-msg"];if(u){const m=t.raceMessage||"";u.classList.toggle("hidden",!m),u.textContent!==m&&(u.textContent=m)}const p=this.els["h-flag"];if(p){const m=t.flag==="red",y=t.flag==="yellow"||t.flag==="double-yellow",_=t.flag==="vsc",S=t.scPhase==="ending",R=m||y||_||S||t.blueFlag;p.classList.toggle("hidden",!R),p.classList.toggle("yellow",!m&&y),p.classList.toggle("red",m),p.classList.toggle("blue",!m&&!y&&t.blueFlag),p.classList.toggle("sc",!m&&(t.scActive||_||S)&&!t.blueFlag);const w=m?t.phase==="suspended"?"RED FLAG · RACE SUSPENDED":"RED FLAG":S?"SAFETY CAR IN · NO OVERTAKING UNTIL THE LINE":t.scActive?t.scPhase==="in-lap"?"SAFETY CAR · IN THIS LAP":"SAFETY CAR · NO OVERTAKING":_?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":t.blueFlag&&!y?"BLUE FLAG · LET LEADER THROUGH":t.flag==="double-yellow"?`DOUBLE YELLOW · SECTOR ${t.flagSector}`:t.flag==="yellow"?`YELLOW · SECTOR ${t.flagSector}`:"";p.textContent!==w&&(p.textContent=w)}const g=this.els["h-air"];if(g){const m=Math.max(0,Math.min(1,t.tow)),y=Math.max(0,Math.min(1,t.dirtyAir)),_=this.els["h-air-tow"],S=this.els["h-air-dirty"];_&&(_.style.width=`${Math.round(m*50)}%`),S&&(S.style.width=`${Math.round(y*50)}%`),g.classList.toggle("active",Math.max(m,y)>.06),g.classList.toggle("tow",m>y+.06),g.classList.toggle("dirty",y>m+.06);const R=this.els["h-air-label"];if(R){const w=y>m+.06?`DIRTY AIR ${Math.round(y*100)}%`:m>y+.06?`SLIPSTREAM ${Math.round(m*100)}%`:m>.06?"IN THE WAKE":"CLEAN AIR";R.textContent!==w&&(R.textContent=w)}}const v=this.els["h-countdown"];if(v){const m=t.phase==="countdown";if(v.classList.toggle("hidden",!m),m){const y=t.countdown>0?String(Math.ceil(t.countdown)):"GO";y!==this.lastCount&&(v.textContent=y,this.lastCount=y,v.classList.remove("pop"),v.offsetWidth,v.classList.add("pop"))}else this.lastCount=""}this.lightsHost?.classList.toggle("hidden",t.phase!=="countdown"),this.lights.forEach((m,y)=>{m.classList.toggle("on",t.phase==="countdown"&&y<t.lightsOn)});const f=this.els["h-extra"];f&&(f.textContent=t.offTrack?"OFF TRACK":t.penalty>0?`PENALTY +${t.penalty}S`:t.message||this.extraBase),this.minimap.draw(t.cars)}}function qe(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Je(s){const t=s.getContext("2d");if(!t)throw new Error("2D canvas unavailable");return t.imageSmoothingEnabled=!1,t}function us(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function $e(s,t=!0){const e=new ol(s);return e.magFilter=Ae,e.minFilter=Ae,e.generateMipmaps=!1,e.colorSpace=hn,t&&(e.wrapS=Us,e.wrapT=Us),e.needsUpdate=!0,e}function Vv(s){const t=qe(64),e=Je(t),n=us(s?991:17);e.fillStyle=s?"#23262f":"#3d3d47",e.fillRect(0,0,64,64);for(let i=0;i<2200;i++){const a=Math.floor(n()*64),r=Math.floor(n()*64);n()<.5?e.fillStyle=s?"rgba(10,12,18,0.55)":"rgba(20,20,26,0.5)":e.fillStyle=s?"rgba(90,110,140,0.22)":"rgba(150,150,164,0.28)",e.fillRect(a,r,1,1)}for(let i=0;i<14;i++){const a=Math.floor(n()*64),r=Math.floor(n()*64),o=2+Math.floor(n()*4),l=2+Math.floor(n()*4);e.fillStyle=s?"rgba(70,86,112,0.20)":"rgba(120,120,132,0.18)",e.fillRect(a,r,o,l)}if(s)for(let i=0;i<10;i++){const a=Math.floor(n()*64);e.fillStyle="rgba(140,180,220,0.18)",e.fillRect(0,a,64,1)}return e.fillStyle=s?"rgba(6,8,12,0.6)":"rgba(22,22,28,0.5)",e.fillRect(0,31,64,1),e.fillRect(31,0,1,64),$e(t)}function Nc(s){const t=qe(32),e=Je(t),n=us(s?733:29);e.fillStyle=s?"#b08a50":"#35682f",e.fillRect(0,0,32,32);for(let i=0;i<620;i++){const a=Math.floor(n()*32),r=Math.floor(n()*32);if(s){const o=n();e.fillStyle=o<.4?"#c09a5c":o<.75?"#9c7843":"#cba869"}else{const o=n();e.fillStyle=o<.35?"#3f7b37":o<.7?"#2b5727":"#4b8d40"}e.fillRect(a,r,1,1)}for(let i=0;i<6;i++)e.fillStyle=s?"rgba(215,190,140,0.35)":"rgba(120,170,90,0.25)",e.fillRect(Math.floor(n()*30),Math.floor(n()*30),2,1);return $e(t)}const Wv={redwhite:["#e02020","#f4f4f4","#3c1010"],bluewhite:["#1b52e0","#f4f4f4","#101d3c"],yellowblack:["#e8c11a","#1a1a1a","#3c3210"]};function qv(s){const t=qe(32,32),e=Je(t),[n,i,a]=Wv[s];e.fillStyle=n,e.fillRect(0,0,32,16),e.fillStyle=i,e.fillRect(0,16,32,16),e.fillStyle=a,e.fillRect(0,15,32,1),e.fillRect(0,31,32,1);const r=us(51);for(let o=0;o<120;o++)e.fillStyle=r()<.5?"rgba(0,0,0,0.14)":"rgba(255,255,255,0.14)",e.fillRect(Math.floor(r()*32),Math.floor(r()*32),1,1);return $e(t)}function $v(){const s=qe(32,32),t=Je(s);for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.fillStyle=(e+n)%2===0?"#f2f2f2":"#15151b",t.fillRect(e*4,n*4,4,4);return $e(s)}function Xv(){const s=qe(64,24),t=Je(s),e=us(404);t.fillStyle="#1a1f2a",t.fillRect(0,0,64,24),t.fillStyle="#2a3242";for(let i=0;i<64;i+=8)t.fillRect(i,0,1,24);const n=["#ff5f6d","#ffd166","#5ee0c0","#6ea8ff","#ffffff","#ff9f43","#c084fc"];for(let i=0;i<260;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.globalAlpha=.65+e()*.35,t.fillRect(Math.floor(e()*64),Math.floor(e()*22),1+Math.floor(e()*2),2);return t.globalAlpha=1,$e(s)}const Uc=["PIXEL","TURBO","APEX","NITRO","OCTANE","GRID","VOLT","DRIFT"];function Oc(s=1){const t=qe(64,32),e=Je(t),n=us(s*977+13),i=["#ff3355","#1e6bff","#ffd23f","#22d3a5","#f97316","#f5f5fa"],a=i[Math.floor(n()*i.length)];e.fillStyle=a,e.fillRect(0,0,64,32),e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,28,64,4);const r=a==="#ffd23f"||a==="#f5f5fa"?"#101018":"#ffffff";return e.fillStyle=r,e.font="bold 14px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(Uc[Math.floor(n()*Uc.length)],32,15),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(3,3,6,2),$e(t)}function Yv(){const s=qe(64,28),t=Je(s);return t.fillStyle="#0b1220",t.fillRect(0,0,64,28),t.fillStyle="#22d47a",t.fillRect(0,0,64,4),t.fillRect(0,24,64,4),t.font="bold 16px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("DRS",32,14),$e(s)}function Kv(){const s=qe(32,32),t=Je(s);t.fillStyle="#e6ecf5",t.fillRect(0,0,32,32),t.fillStyle="#2159c9";for(let e=-32;e<64;e+=16)t.beginPath(),t.moveTo(e,32),t.lineTo(e+8,32),t.lineTo(e+24,0),t.lineTo(e+16,0),t.closePath(),t.fill();return t.fillStyle="#c33",t.fillRect(0,0,32,3),t.fillRect(0,29,32,3),$e(s)}function Fc(){const s=qe(32),t=Je(s),e=us(88);t.fillStyle="#9a9aa6",t.fillRect(0,0,32,32);for(let n=0;n<500;n++)t.fillStyle=e()<.5?"rgba(70,70,80,0.25)":"rgba(210,210,220,0.25)",t.fillRect(Math.floor(e()*32),Math.floor(e()*32),1,1);return t.fillStyle="rgba(60,60,70,0.5)",t.fillRect(0,15,32,1),t.fillRect(15,0,1,32),$e(s)}function Zv(){const s=qe(64,64),t=Je(s);t.clearRect(0,0,64,64),t.fillStyle="rgba(255,255,255,0.10)",t.fillRect(0,0,64,64),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=4,t.strokeRect(5,5,54,54),t.fillStyle="rgba(255,255,255,0.9)",t.fillRect(28,8,8,8);const e=$e(s,!1);return e.wrapS=e.wrapT=Rn,e}function kc(s){const t=qe(64),e=Je(t);e.fillStyle=s.primary,e.fillRect(0,0,64,64);const n=s.secondary,i=s.accent;if(s.pattern==="stripes")e.fillStyle=n,e.fillRect(0,0,14,64),e.fillRect(50,0,14,64),e.fillStyle=i,e.fillRect(16,0,4,64),e.fillRect(44,0,4,64),e.fillStyle="rgba(255,255,255,0.55)",e.fillRect(30,0,2,64);else if(s.pattern==="swoop")e.fillStyle=n,e.beginPath(),e.moveTo(0,36),e.quadraticCurveTo(26,6,64,22),e.lineTo(64,64),e.lineTo(0,64),e.closePath(),e.fill(),e.strokeStyle=i,e.lineWidth=3,e.beginPath(),e.moveTo(0,32),e.quadraticCurveTo(26,3,64,18),e.stroke(),e.fillStyle=i,e.fillRect(0,46,64,3);else if(s.pattern==="twotone")e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.lineTo(64,0),e.lineTo(64,30),e.lineTo(0,52),e.closePath(),e.fill(),e.fillStyle=i,e.beginPath(),e.moveTo(0,52),e.lineTo(64,30),e.lineTo(64,36),e.lineTo(0,58),e.closePath(),e.fill();else{e.fillStyle=n;for(let r=8;r<64;r+=16)for(let o=4;o<64;o+=16)e.fillRect(o,r,10,8);e.fillStyle=i,e.fillRect(4,0,56,4),e.fillRect(30,4,4,58)}e.fillStyle="rgba(0,0,0,0.35)";for(let r=12;r<60;r+=10)e.fillRect(4,r,2,4);return e.fillStyle="rgba(255,255,255,0.18)",e.fillRect(0,3,64,1),e.fillRect(0,60,64,1),$e(t)}function Bc(s,t="#ffffff"){const e=qe(32),n=Je(e);return n.clearRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(2,6,28,20),n.fillStyle=t,n.font="bold 19px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(s.slice(0,2),16,17),$e(e,!1)}function jv(s,t){const e=qe(32,64),n=Je(e);n.clearRect(0,0,32,64),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,0,32,64),n.strokeStyle="rgba(245,245,250,0.95)",n.lineWidth=3,n.strokeRect(3,3,26,58),n.fillStyle=s,n.fillRect(6,6,20,12),n.fillStyle="#0a0d14",n.font="bold 11px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(t,16,12.5),n.fillStyle="rgba(10,12,18,0.22)",n.fillRect(9,40,4,18),n.fillRect(19,40,4,18);const i=$e(e,!1);return i.wrapS=i.wrapT=Rn,i}function Jv(){const s=qe(128,40),t=Je(s);t.fillStyle="#0b1220",t.fillRect(0,0,128,40),t.fillStyle="#e63b2e",t.fillRect(0,0,128,4),t.fillRect(0,36,128,4),t.fillStyle="#ffd447",t.font="bold 15px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("YOUR BOX",64,15),t.beginPath(),t.moveTo(56,25),t.lineTo(72,25),t.lineTo(64,33),t.closePath(),t.fill();const e=$e(s,!1);return e.wrapS=e.wrapT=Rn,e}function Qv(){const s=qe(4,16),t=Je(s);return t.clearRect(0,0,4,16),t.fillStyle="rgba(200,225,255,0.85)",t.fillRect(1,0,2,16),$e(s,!1)}const Hr=.35,zc=.41;function Da(s){const t=new Me,e=new Me;t.add(e);let n=kc(s);const i=new Nt({map:n,flatShading:!0,shininess:60,specular:5592422}),a=new Nt({color:s.secondary,flatShading:!0}),r=new Nt({color:s.accent,flatShading:!0,emissive:new qt(s.accent).multiplyScalar(.18)}),o=new Nt({color:1315866,flatShading:!0}),l=new Nt({color:2302764,flatShading:!0,shininess:40}),c=new Nt({color:1315864,flatShading:!0,shininess:8}),d=new Nt({color:s.accent,flatShading:!0,emissive:new qt(s.accent).multiplyScalar(.25)}),h=new Nt({color:15790325,flatShading:!0}),u=new Nt({color:1778736,flatShading:!0,shininess:100}),p=[i,a,r,o,l,c,d,h,u],g=[],v=(I,V,Y,B)=>{g.push(I);const Z=new ct(I,V);return Z.position.set(...Y),B&&Z.rotation.set(...B),e.add(Z),Z};v(new Ot(1.55,.1,4.4),l,[0,.3,-.1]),v(new Ot(.95,.42,2.4),i,[0,.57,.2]),v(new Ot(.5,.28,1.55),i,[0,.55,1.85]),v(new bi(.24,.62,4),a,[0,.52,2.72],[Math.PI/2,Math.PI/4,0]),v(new Ot(2,.06,.52),l,[0,.24,2.3]),v(new Ot(1.78,.05,.28),r,[0,.33,2.52]),v(new Ot(.06,.32,.66),r,[.97,.28,2.4]),v(new Ot(.06,.32,.66),r,[-.97,.28,2.4]),v(new Ot(.46,.4,1.6),i,[.63,.55,-.1]),v(new Ot(.46,.4,1.6),i,[-.63,.55,-.1]),v(new Ot(.4,.28,.16),o,[.63,.6,.72]),v(new Ot(.4,.28,.16),o,[-.63,.6,.72]),v(new Ot(.56,.5,1.6),i,[0,.74,-.95]),v(new Ot(.4,.3,.44),o,[0,1.02,-.36]),v(new Ot(.06,.34,1.05),r,[0,1.06,-1.35]);const f=new Ya(.38,.05,4,10,Math.PI*1.4);v(f,l,[0,1.02,.12],[-Math.PI/2,0,.5]),v(new Ot(.07,.34,.07),l,[0,.86,.58]),v(new Ot(.6,.18,.55),o,[0,.82,.28]),v(new Ai(.235,8,5),h,[0,.94,.3]),v(new Ot(.28,.08,.14),u,[0,.96,.49]),v(new Ot(1.42,.06,.44),a,[0,1.18,-2]),v(new Ot(1.3,.05,.26),r,[0,1.3,-1.98]),v(new Ot(.05,.52,.56),i,[.72,1.05,-2]),v(new Ot(.05,.52,.56),i,[-.72,1.05,-2]),v(new Ot(1.05,.05,.24),l,[0,.66,-2.06]),v(new Ot(1.15,.18,.4),o,[0,.32,-2.24]),v(new Ot(.12,.06,.06),r,[.34,.94,.62]),v(new Ot(.12,.06,.06),r,[-.34,.94,.62]);let m=Bc(s.number);const y=new Oe({map:m,transparent:!0,depthWrite:!1});p.push(y);const _=new Ie(.34,.34);g.push(_);for(const I of[1,-1]){const V=new ct(_,y);V.position.set(I*.285,.82,-.9),V.rotation.y=I*Math.PI*.5,e.add(V)}const S=[],R=[],w=(I,V,Y,B,Z)=>{const q=new Me;q.position.set(I,Y,V),t.add(q);const ft=new Me;q.add(ft);const ht=new Ln(Y,Y,B,10);g.push(ht);const yt=new ct(ht,c);yt.rotation.z=Math.PI/2,ft.add(yt);const pt=new Ln(Y*.56,Y*.56,B+.02,8);g.push(pt);const $t=new ct(pt,d);$t.rotation.z=Math.PI/2,ft.add($t),Z&&S.push(q),R.push(ft)};w(.88,1.55,Hr,.32,!0),w(-.88,1.55,Hr,.32,!0),w(.9,-1.6,zc,.44,!1),w(-.9,-1.6,zc,.44,!1);for(const I of[1,-1])v(new Ot(.4,.04,.04),l,[I*.66,.42,1.55],[0,0,I*.2]),v(new Ot(.4,.04,.04),l,[I*.66,.42,-1.6],[0,0,I*.2]);const T=(()=>{const I=document.createElement("canvas");I.width=I.height=32;const V=I.getContext("2d"),Y=V.createRadialGradient(16,16,2,16,16,16);Y.addColorStop(0,"rgba(0,0,0,0.55)"),Y.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=Y,V.fillRect(0,0,32,32);const B=new ol(I);return B.magFilter=Ae,B.minFilter=Ae,B.generateMipmaps=!1,B})(),L=new Oe({map:T,transparent:!0,depthWrite:!1}),$=new Ie(3.2,6.2);g.push($);const x=new ct($,L);return x.rotation.x=-Math.PI/2,x.position.y=.03,t.add(x),{group:t,frontSteer:S,wheelSpins:R,setLivery:I=>{n.dispose(),n=kc(I),i.map=n,i.needsUpdate=!0,a.color.set(I.secondary),r.color.set(I.accent),r.emissive.set(I.accent).multiplyScalar(.18),d.color.set(I.accent),d.emissive.set(I.accent).multiplyScalar(.25),m.dispose(),m=Bc(I.number),y.map=m,y.needsUpdate=!0},setGhost:I=>{for(const V of p)V.transparent=I,V.opacity=I?.35:1,V.depthWrite=!I,V.needsUpdate=!0;x.visible=!I},wheelRadius:Hr,dispose(){for(const I of g)I.dispose();for(const I of p)I.dispose();i.map?.dispose(),y.map?.dispose(),y.dispose(),L.dispose(),T.dispose()}}}class tx{scene=new rl;camera;car;turntable=new Me;time=0;autoRotate=!0;zoom=1;dragging=!1;lastPointerX=0;basePos=new P(4.6,2.9,7.6);lookTarget=new P(0,.85,0);constructor(t){this.scene.background=new qt(461588),this.camera=new tn(48,16/9,.1,120),this.camera.position.copy(this.basePos),this.camera.lookAt(this.lookTarget);const e=new Oh(8300799,658968,1.1);this.scene.add(e),this.scene.add(new kh(3359846,.9));const n=new Pa(16770760,2.2);n.position.set(6,9,5),this.scene.add(n);const i=new Pa(3532799,1.6);i.position.set(-7,4,-6),this.scene.add(i);const a=new Pa(16727425,1.2);a.position.set(3,2,-8),this.scene.add(a);const r=qe(64),o=r.getContext("2d");o.fillStyle="#0b1220",o.fillRect(0,0,64,64),o.strokeStyle="rgba(53,231,255,0.35)",o.lineWidth=1,o.strokeRect(.5,.5,63,63),o.strokeStyle="rgba(53,231,255,0.1)";for(let m=16;m<64;m+=16)o.beginPath(),o.moveTo(m,0),o.lineTo(m,64),o.stroke(),o.beginPath(),o.moveTo(0,m),o.lineTo(64,m),o.stroke();const l=$e(r);l.repeat.set(24,24);const c=new ct(new Ie(60,60),new Nt({map:l,color:8366280}));c.rotation.x=-Math.PI/2,c.position.y=-.02,this.scene.add(c);const d=new ct(new Ln(4.6,5,.36,24),new Nt({color:1252396,flatShading:!0,shininess:60}));d.position.y=.05,this.scene.add(d);const h=new ct(new Ya(4.7,.07,4,28),new Oe({color:3532799}));h.rotation.x=-Math.PI/2,h.position.y=.25,this.scene.add(h),[3532799,16727425,10354524].forEach((m,y)=>{const _=new ct(new Ot(.16,9,.16),new Oe({color:m}));_.position.set(-9+y*9,4.2,-10),this.scene.add(_)}),this.car=Da(t),this.car.group.scale.setScalar(1.75),this.car.group.position.y=.15,this.turntable.add(this.car.group),this.scene.add(this.turntable),this.turntable.rotation.y=-.6;const p=document.createElement("canvas");p.width=256,p.height=64;const g=p.getContext("2d");g.fillStyle="#070b14",g.fillRect(0,0,256,64),g.fillStyle="#35e7ff",g.font="bold 30px monospace",g.textAlign="center",g.textBaseline="middle",g.fillText("APEX PIXELS F1",128,34);const v=new ol(p);v.magFilter=Ae,v.minFilter=Ae,v.generateMipmaps=!1;const f=new ct(new Ie(11,2.75),new Oe({map:v}));f.position.set(0,3.3,-11),this.scene.add(f)}setLivery(t){this.car.setLivery(t)}setAutoRotate(t){this.autoRotate=t}get isAutoRotating(){return this.autoRotate}setZoom(t){this.zoom=Math.max(.55,Math.min(1.8,t));const e=this.basePos.clone().sub(this.lookTarget).multiplyScalar(this.zoom);this.camera.position.copy(this.lookTarget).add(e),this.camera.lookAt(this.lookTarget)}zoomBy(t){this.setZoom(this.zoom+t)}rotateBy(t){this.turntable.rotation.y+=t}attachControls(t,e){t.addEventListener("pointerdown",i=>{if(!(!e()||i.button>0)){this.dragging=!0,this.lastPointerX=i.clientX;try{t.setPointerCapture(i.pointerId)}catch{}}}),t.addEventListener("pointermove",i=>{if(!this.dragging||!e())return;const a=i.clientX-this.lastPointerX;this.lastPointerX=i.clientX,this.rotateBy(a*.012)});const n=()=>{this.dragging=!1};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{e()&&(i.preventDefault(),this.zoomBy(i.deltaY>0?.12:-.12))},{passive:!1})}update(t){this.time+=t,this.autoRotate&&!this.dragging&&(this.turntable.rotation.y+=t*.4),this.turntable.position.y=Math.sin(this.time*.8)*.015}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const ex={daylight:{id:"daylight",name:"Daylight GP",sky:7976680,fog:10472426,fogDensity:.0016,hemiSky:12575999,hemiGround:4872762,hemiIntensity:1.05,sunColor:16774102,sunIntensity:2.1,sunPos:[180,260,120],ambient:8425640,ambientIntensity:.5,ground:"grass",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:0,sunDisc:16774084},sunset:{id:"sunset",name:"Sunset Desert",sky:15764043,fog:14252626,fogDensity:.0021,hemiSky:16757370,hemiGround:6964006,hemiIntensity:.9,sunColor:16761466,sunIntensity:2.3,sunPos:[-260,110,-160],ambient:11037258,ambientIntensity:.55,ground:"sand",wet:!1,grip:1,lights:!1,rain:!1,kerbGlow:.05,sunDisc:16767392},night:{id:"night",name:"Night Street",sky:593182,fog:857128,fogDensity:.0032,hemiSky:3361402,hemiGround:658968,hemiIntensity:.7,sunColor:10467583,sunIntensity:.7,sunPos:[-120,220,90],ambient:2767462,ambientIntensity:.6,ground:"grass",wet:!1,grip:1,lights:!0,rain:!1,kerbGlow:.55,sunDisc:14674175},wet:{id:"wet",name:"Wet Rain",sky:5925500,fog:6583434,fogDensity:.0042,hemiSky:11058383,hemiGround:3358794,hemiIntensity:1,sunColor:14082798,sunIntensity:.85,sunPos:[60,180,40],ambient:8031908,ambientIntensity:.7,ground:"grass",wet:!0,grip:.78,lights:!1,rain:!0,kerbGlow:.08,sunDisc:13622246}};function nx(){const t=new Float32Array(4200),e=new Float32Array(1400);for(let o=0;o<1400;o++)t[o*3]=(Math.random()-.5)*90,t[o*3+1]=Math.random()*45,t[o*3+2]=(Math.random()-.5)*90,e[o]=26+Math.random()*22;const n=new en;n.setAttribute("position",new un(t,3));const i=new Uh({map:Qv(),color:13624575,size:.55,sizeAttenuation:!0,transparent:!0,opacity:.6,depthWrite:!1,alphaTest:.02}),a=new S0(n,i);a.frustumCulled=!1;const r=new P;return{object:a,update(o,l){r.copy(l.position);for(let c=0;c<1400;c++)t[c*3+1]-=e[c]*o,t[c*3]+=o*5,t[c*3+1]<-2&&(t[c*3+1]=42+Math.random()*12,t[c*3]=(Math.random()-.5)*90,t[c*3+2]=(Math.random()-.5)*90);n.attributes.position.needsUpdate=!0,a.position.set(r.x,r.y-12,r.z)},dispose(){n.dispose(),i.map?.dispose(),i.dispose()}}}function ix(s){const t=new Ai(1200,16,10),e=[],n=new qt(s.sky),i=new qt(s.fog),a=t.attributes.position,r=new qt;for(let c=0;c<a.count;c++){const d=a.getY(c)/1200,h=Se.clamp(d*.5+.55,0,1);r.copy(i).lerp(n,h),e.push(r.r,r.g,r.b)}t.setAttribute("color",new Re(e,3));const o=new Oe({vertexColors:!0,side:je,fog:!1,depthWrite:!1}),l=new ct(t,o);return l.frustumCulled=!1,l.renderOrder=-10,l}function Ho(s,t=10){const e=[];for(let n=0;n<t;n++){const i=Math.floor(n/2),a=n%2,r=11+i*11+a*3,o=a===0?-3.2:3.2,l=((s.length-r)%s.length+s.length)%s.length,c=s.wrap(Math.round(l/s.spacing)),d=s.sample(c);e.push({pos:new P(d.pos.x+d.right.x*o,d.pos.y,d.pos.z+d.right.z*o),yaw:Math.atan2(d.tangent.x,d.tangent.z),index:c})}return e}const ri=80/3.6,Gc=2.1,Ha=34,Va=14,sx=Ha+4,Vr=1.15,Hc=.55,ax=5,Vc=10,Wc=4;function Tn(s,t,e){return(t-s.entry+e)%e<s.span}function Kh(s,t,e){const n=(t-s.entry+e)%e;return n>=Ha&&n<=s.span-Va}function Vo(s,t,e){return(s.boxIndex+ax*t)%e}function Na(s,t,e){const n=(s-e+t)%t;return n>t/2?n-t:n}const xe=-.9;function _n(s,t){const e=[],n=[],i=[];let a=0;for(let l=0;l<s.length;l++){const c=s[l];l>0&&(a+=c.pos.distanceTo(s[l-1].pos));const d=t.sampleIndexAt?t.sampleIndexAt(l):l,h=typeof t.aOff=="function"?t.aOff(d):t.aOff,u=typeof t.bOff=="function"?t.bOff(d):t.bOff,p=c.pos.x+c.right.x*h,g=c.pos.z+c.right.z*h,v=c.pos.x+c.right.x*u,f=c.pos.z+c.right.z*u,m=t.lift?t.lift(d,h):0,y=t.lift?t.lift(d,u):0;e.push(p,t.aY(c.pos,l)+m,g),e.push(v,t.bY(c.pos,l)+y,f),t.along==="v"?(n.push(t.acrossMin,a*t.alongScale),n.push(t.acrossMax,a*t.alongScale)):(n.push(a*t.alongScale,t.acrossMin),n.push(a*t.alongScale,t.acrossMax))}const r=t.closed?s.length:s.length-1;for(let l=0;l<r;l++){const c=(l+1)%s.length,d=l*2,h=l*2+1,u=c*2,p=c*2+1;i.push(d,h,u,h,p,u)}const o=new en;return o.setAttribute("position",new Re(e,3)),o.setAttribute("uv",new Re(n,2)),o.setIndex(i),o.computeVertexNormals(),o}function Sa(s,t,e){const n=[];for(let i=t;i<e;i++)n.push(s.sample(i));return n}function qc(s){const t=s.count,e=s.samples.map(a=>Math.abs(a.curvature)>.0072),n=[];let i=-1;for(let a=0;a<t;a++)e[a]&&i<0&&(i=a),!e[a]&&i>=0&&(n.push([i,a-1]),i=-1);if(i>=0&&n.push([i,t-1]),e[0]&&e[t-1]&&n.length>1){const a=n.shift(),r=n[n.length-1];r[1]=a[1]+t}return n.map(([a,r])=>[a-5,r+5]).filter(([a,r])=>r-a>6)}function rx(s,t,e){const n=new Me,i=e.step,a=e.roof,r=e.crowd;for(let d=0;d<t;d++){const h=new ct(new Ot(s,.95,1.7),i);h.position.set(0,.48+d*.95,-d*1.7),n.add(h);const u=new ct(new Ie(s*.96,.85),r);u.position.set(0,.5+d*.95,-d*1.7+.86),n.add(u)}const o=t*.95,l=new ct(new Ot(s+1,.18,t*1.7+1.5),a);l.position.set(0,o+2.4,-(t*1.7)/2+.4),n.add(l);const c=new Ot(.22,2.5,.22);for(const d of[-s/2+.6,s/2-.6]){const h=new ct(c,a);h.position.set(d,o+1.2,.4),n.add(h)}return n}function ox(s,t){const e=new Me,n=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316"],i=new Nt({color:14212582,flatShading:!0}),a=new Nt({color:2831170,flatShading:!0}),r=new Nt({color:1711914,flatShading:!0}),o=new ct(new Ot(s,4,t),i);o.position.y=2,e.add(o);const l=new ct(new Ie(s*.36,3.2),r);l.position.set(0,1.7,t/2+.02),e.add(l);const c=new ct(new Ot(s,.5,.2),new Nt({color:n[Math.floor(Math.random()*n.length)],flatShading:!0}));c.position.set(0,4.1,t/2),e.add(c);const d=new ct(new Ot(s+.8,.3,t+.8),a);return d.position.y=4.3,e.add(d),e}function Xi(s,t,e,n,i,a){const r=s.count,o=Math.max(1,Math.floor(r/180)),l=n*n;for(let c=0;c<r;c+=o){if(Math.min(Math.abs(c-i),r-Math.abs(c-i))<a)continue;const h=s.samples[c].pos,u=h.x-t,p=h.z-e;if(u*u+p*p<l)return!1}return!0}function ws(s,t,e){let n=1/0;for(let i=0;i<s.count;i+=4){const a=s.samples[i].pos,r=a.x-t,o=a.z-e,l=r*r+o*o;l<n&&(n=l)}return Math.sqrt(n)}function lx(s){const t=new Me,e=new ct(new Ot(2.4,2.1,2.4),new Nt({color:14278376,flatShading:!0}));e.position.y=1.05,t.add(e);const n=new ct(new Ot(3.1,.3,3.1),new Nt({color:2831170,flatShading:!0}));n.position.y=2.24,t.add(n);const i=new ct(new Ln(.07,.09,5.2,4),new Nt({color:12174032,flatShading:!0}));i.position.set(1.6,2.6,.5),t.add(i);const a=new ct(new Ie(2.1,1.1),new Oe({color:s,side:Pe}));return a.position.set(2.7,4.6,.5),a.rotation.y=Math.PI/2,t.add(a),t}function cx(s,t,e){const n=new Me,i=new Bo(s.points,t.width/2,s.elevation,2,s.banking),a=i.halfWidth,r=i.count,o=Xh(i),l=(F,K,k=1)=>Math.max(a+2,Math.min(K,o[i.wrap(F)]-a-k)),c=i.bounds(),d=Math.max(300,Math.abs(c.minX),Math.abs(c.maxX),Math.abs(c.minZ),Math.abs(c.maxZ)),h=Math.max(1250,d*2.6),u=(F,K)=>i.bankHeight(F,K),p=[],g=F=>(p.push(F),F),v=g(Nc(e.ground==="sand"));v.repeat.set(180,180);const f=g(new Nt({map:v,color:e.id==="night"?5922928:16777215,flatShading:!1,shininess:e.wet?20:2})),m=new ct(new Ie(Math.max(2400,h*1.8),Math.max(2400,h*1.8)),f);m.rotation.x=-Math.PI/2,m.position.y=xe-.03,n.add(m);const y=g(Vv(e.wet)),_=g(new Nt({map:y,flatShading:!0,side:Pe,shininess:e.wet?110:14,specular:e.wet?10470632:2763312})),S=new ct(_n(i.samples,{aOff:-a,bOff:a,aY:F=>F.y,bY:F=>F.y,along:"v",alongScale:1/6,acrossMin:0,acrossMax:t.width/6,closed:!0,lift:u}),_);n.add(S);const R=g(new Nt({color:15921906,flatShading:!0})),w=[];for(const F of[-1,1]){const K=_n(i.samples,{aOff:F*(a-.55),bOff:F*(a-.2),aY:k=>k.y+.02,bY:k=>k.y+.02,along:"v",alongScale:.25,acrossMin:0,acrossMax:1,closed:!0,lift:u});w.push(K),n.add(new ct(K,R))}p.push(...w);const T=g(Nc(e.ground==="sand")),L=g(new Nt({map:T,color:e.ground==="sand"?16777215:14279887,flatShading:!0,side:Pe}));for(const F of[-1,1]){const K=_n(i.samples,{aOff:F*a,bOff:F*(a+13),aY:k=>k.y-.02,bY:k=>k.y>xe+1.2?k.y-.45:xe,along:"v",alongScale:.125,acrossMin:0,acrossMax:2,closed:!0,lift:u});p.push(K),n.add(new ct(K,L))}const $=g(qv(t.kerb)),x=g(new Nt({map:$,flatShading:!0,side:Pe,emissive:new qt(0).setScalar(e.kerbGlow),shininess:e.wet?90:30})),E=g(Fc()),O=g(new Nt({map:E,color:13154197,flatShading:!0,side:Pe}));for(const[F,K]of qc(i)){const k=[];for(let st=F;st<=K;st++)k.push(i.sample(st));if(!(k.length<3))for(const st of[-1,1]){const Et=new ct(_n(k,{aOff:st*(a-.05),bOff:lt=>st*l(lt,a+1.65,.6),aY:lt=>lt.y+.05,bY:lt=>lt.y+.03,along:"v",alongScale:.5,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:lt=>i.wrap(F+lt),lift:u}),x);n.add(Et);const Ct=new ct(_n(k,{aOff:st*(a+1.65),bOff:lt=>st*l(lt,a+8.5,.8),aY:lt=>lt.y+.01,bY:lt=>lt.y+.005,along:"v",alongScale:1/7,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:lt=>i.wrap(F+lt),lift:u}),O);n.add(Ct)}}const I=r-78,V=24,Y=r-I+V;let B=1/0;for(let F=I;F<=I+Y;F++)B=Math.min(B,o[i.wrap(F)]);const Z=Math.max(a+11,Math.min(a+22,B-3)),q=a+2.2,ft=Z-q,ht=q+Math.min(3.6,ft*.24),yt=Math.max(ht+3.6,Z-3),pt={entry:I,span:Y,boxIndex:(I+sx)%r,inner:q,outer:Z,fastLane:ht,serviceLane:yt},$t=Sa(i,I,I+pt.span+1),G=g(Kv()),tt=g(new Nt({map:G,flatShading:!0,side:Pe})),j=F=>l(F,Tn(pt,F,r)?pt.outer+2.4:a+9.2,.8),nt=(F,K)=>({aOff:k=>F*j(k),bOff:k=>F*j(k),aY:k=>Math.max(xe+.05,k.y-1.45),bY:k=>k.y+1.15,along:"u",alongScale:1/9,acrossMin:0,acrossMax:1,closed:!0,sampleIndexAt:K,lift:u});n.add(new ct(_n(i.samples,nt(-1)),tt)),n.add(new ct(_n(Sa(i,V,I+1),nt(1,F=>i.wrap(V+F))),tt));const ot=new Ot(8,2.2,.25);for(let F=0;F<20;F++){const K=Math.floor(F/20*r)+20,k=i.sample(K),st=F%2===0?1:-1,Et=g(new Nt({map:Oc(F+3),flatShading:!0})),Ct=new ct(ot,Et);Ct.position.set(k.pos.x+k.right.x*st*(a+10.6),k.pos.y+1.6,k.pos.z+k.right.z*st*(a+10.6)),Ct.rotation.y=Math.atan2(-k.right.x*st,-k.right.z*st),n.add(Ct)}const xt=g(new Oe({color:2872442})),Rt=g(new Nt({map:g(Yv()),flatShading:!0}));for(const F of i.drsZones){const K=(F.end-F.start+r)%r;if(K<6)continue;const k=[];for(let lt=0;lt<=K;lt++)k.push(i.sample(F.start+lt));for(const lt of[-1,1])n.add(new ct(_n(k,{aOff:lt*(a-.72),bOff:lt*(a-.28),aY:Lt=>Lt.y+.035,bY:Lt=>Lt.y+.035,along:"u",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:Lt=>i.wrap(F.start+Lt),lift:u}),xt));const st=i.sample(F.start+Math.min(K,Math.round(8/i.spacing))),Et=i.sample(F.start).curvature>0?-1:1,Ct=new ct(new Ot(4.2,1.5,.22),Rt);Ct.position.set(st.pos.x+st.right.x*Et*(a+11.5),st.pos.y+2.4,st.pos.z+st.right.z*Et*(a+11.5)),Ct.rotation.y=Math.atan2(-st.right.x*Et,-st.right.z*Et),n.add(Ct)}const bt=i.sample(0),Bt=new Me;Bt.position.set(bt.pos.x,bt.pos.y+.035,bt.pos.z),Bt.rotation.y=Math.atan2(bt.tangent.x,bt.tangent.z);const C=g($v());C.repeat.set(t.width/4,1);const ce=new ct(new Ie(t.width,3.2),g(new Nt({map:C,flatShading:!0})));ce.rotation.x=-Math.PI/2,Bt.add(ce),n.add(Bt);const Xt=g(Zv()),jt=g(new Oe({map:Xt,transparent:!0,depthWrite:!1}));for(const F of Ho(i,10)){const K=new Me;K.position.set(F.pos.x,F.pos.y+.04,F.pos.z),K.rotation.y=F.yaw;const k=new ct(new Ie(3.2,6),jt);k.rotation.x=-Math.PI/2,K.add(k),n.add(K)}const Ft=new Me;Ft.position.set(bt.pos.x,bt.pos.y,bt.pos.z),Ft.rotation.y=Math.atan2(bt.tangent.x,bt.tangent.z);const he=g(new Nt({color:2896964,flatShading:!0})),zt=t.width+6;for(const F of[-zt/2,zt/2]){const K=new ct(new Ot(.55,7.6,.55),he);K.position.set(F,3.8,0),Ft.add(K)}const A=new ct(new Ot(zt+.6,.75,.75),he);A.position.set(0,7.6,0),Ft.add(A);const M=new Ai(.3,6,4),z=[];for(let F=0;F<5;F++){const K=g(new Oe({color:3804434})),k=new ct(M,K);k.position.set((F-2)*.95,6.95,.45),Ft.add(k),z.push({mat:K})}n.add(Ft);const J=g(Fc()),it=g(new Nt({map:J,flatShading:!0,side:Pe})),Q=new ct(_n($t,{aOff:pt.inner+.2,bOff:pt.outer+.4,aY:F=>F.y+.015,bY:F=>F.y+.015,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1.3,closed:!1}),it);J.repeat.set(2,1),n.add(Q);for(const[F,K]of[[I,I+Ha],[I+pt.span-Va,I+pt.span]])n.add(new ct(_n(Sa(i,F,K+1),{aOff:a-.4,bOff:pt.inner+.3,aY:k=>k.y+.012,bY:k=>k.y+.012,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1,sampleIndexAt:k=>i.wrap(F+k)}),it));const Pt=g(new Oe({color:16054010}));for(const F of[pt.inner+.55,pt.fastLane+(pt.serviceLane-pt.fastLane)*.5,pt.outer-1.15])n.add(new ct(_n($t,{aOff:F,bOff:F+.3,aY:K=>K.y+.03,bY:K=>K.y+.03,along:"v",alongScale:1/6,acrossMin:0,acrossMax:1,closed:!1}),Pt));for(let F=4;F<$t.length-4;F+=6){const K=$t[F],k=new ct(new Ie(.28,3.2),Pt);k.position.set(K.pos.x+K.right.x*(pt.inner+pt.outer)*.5,K.pos.y+.03,K.pos.z+K.right.z*(pt.inner+pt.outer)*.5),k.rotation.x=-Math.PI/2,k.rotation.z=-Math.atan2(K.tangent.x,K.tangent.z),n.add(k)}const gt=g(new Nt({color:14169131,flatShading:!0})),At=(F,K,k)=>{const st=new Me,Et=Math.max(1,F.length-1),Ct=new bn(g(new Ot(Hc,Vr,1)),k,Et),lt=new bn(g(new Ot(Hc+.16,.14,1)),gt,Et),Lt=new we;for(let Yt=0;Yt<Et;Yt++){const te=F[Yt],ge=F[Yt+1],oe=te.pos.x+te.right.x*K,ke=te.pos.z+te.right.z*K,Dn=ge.pos.x+ge.right.x*K,rn=ge.pos.z+ge.right.z*K,jn=(te.pos.y+ge.pos.y)*.5;Lt.position.set((oe+Dn)/2,jn+Vr/2,(ke+rn)/2),Lt.rotation.set(0,Math.atan2(Dn-oe,rn-ke),0),Lt.scale.set(1,1,Math.hypot(Dn-oe,rn-ke)+.08),Lt.updateMatrix(),Ct.setMatrixAt(Yt,Lt.matrix),Lt.position.y=jn+Vr+.07,Lt.updateMatrix(),lt.setMatrixAt(Yt,Lt.matrix)}return st.add(Ct,lt),st},ne=g(new Nt({color:15002098,flatShading:!0}));n.add(At(Sa(i,I+Ha,I+pt.span-Va+1),pt.inner,ne));const at=pt.outer+8.5;for(let F=0;F<Vc;F++){const K=Vo(pt,F,r),k=i.sample(K),st=ox(11.5,8);st.position.set(k.pos.x+k.right.x*at,xe,k.pos.z+k.right.z*at),st.rotation.y=Math.atan2(-k.right.x,-k.right.z),n.add(st)}const Mt=new Me;{const F=i.sample(pt.boxIndex),K=new ct(new Ie(9,2.8),g(new Oe({map:g(Jv()),transparent:!0,side:Pe,depthWrite:!1})));K.position.y=7.6,Mt.add(K);for(const k of[-4.2,4.2]){const st=new ct(new Ot(.18,3,.18),he);st.position.set(k,6,0),Mt.add(st)}Mt.position.set(F.pos.x+F.right.x*at,xe,F.pos.z+F.right.z*at),Mt.rotation.y=Math.atan2(-F.right.x,-F.right.z),Mt.visible=!1,n.add(Mt)}const Gt={step:g(new Nt({color:10134450,flatShading:!0})),roof:g(new Nt({color:3818324,flatShading:!0})),crowd:g(new Nt({map:g(Xv()),flatShading:!0,side:Pe}))};[.02,.07,.12,.17,.225,.28,.335,.39,.445,.5,.555,.61,.665,.72,.775,.83,.885,.94,.975].forEach((F,K)=>{const k=Math.floor(F*r),st=i.sample(k),Et=K===0,Ct=Et?76:40+K%3*7,lt=Et?6:4,Lt=a+(Et?23:27),Yt=K%2===0?[-1,1]:[1,-1];for(const te of Yt){const ge=st.pos.x+st.right.x*te*Lt,oe=st.pos.z+st.right.z*te*Lt;let ke=!0;const Dn=Math.max(7,Math.ceil(Ct/5)),rn=lt*1.7+1.5,jn=Math.max(3,Math.ceil(rn/3));for(let ja=0;ja<=Dn&&ke;ja++){const gl=(ja/Dn-.5)*Ct;for(let Ja=0;Ja<=jn;Ja++){const vl=-1.2+Ja/jn*(rn+1.2),Qh=ge+st.tangent.x*gl-st.right.x*te*vl,td=oe+st.tangent.z*gl-st.right.z*te*vl;if(ws(i,Qh,td)<a+9){ke=!1;break}}}if(!ke||!Xi(i,ge,oe,21,k,30))continue;const Za=rx(Ct,lt,Gt);Za.position.set(ge,xe,oe),Za.rotation.y=Math.atan2(-st.right.x*te,-st.right.z*te),n.add(Za);break}});const dt=g(new Ot(1,1,1)),Qt=g(new Nt({color:11055293,flatShading:!0})),Vt=g(new Nt({color:9081503,flatShading:!0}));for(const F of i.bridges){const K=Math.max(5,Math.round(17/i.spacing)),k=Math.round(F.ramp*.62);for(let st=-k;st<=k;st+=K){const Et=i.wrap(F.index+st),Ct=i.sample(Et),lt=Ct.pos,Lt=lt.y-xe;if(Lt<2.6||o[Et]-a<5)continue;const Yt=l(Et,a+9.5,1.4);for(const ge of[-1,1]){const oe=new ct(dt,Qt);oe.scale.set(1.6,Lt,1.6),oe.position.set(lt.x+Ct.right.x*ge*Yt,xe+Lt/2,lt.z+Ct.right.z*ge*Yt),oe.rotation.y=Math.atan2(Ct.tangent.x,Ct.tangent.z),n.add(oe)}const te=new ct(dt,Vt);te.scale.set(a*2+21,.75,1.5),te.position.set(lt.x,lt.y-.62,lt.z),te.rotation.y=Math.atan2(Ct.tangent.x,Ct.tangent.z),n.add(te)}}const de=[16766023,16727425,3532799,11992893];for(let F=0;F<12;F++){const K=Math.floor((F+.5)/12*r),k=i.sample(K),st=a+12.4;for(const Et of F%2===0?[1,-1]:[-1,1]){const Ct=k.pos.x+k.right.x*Et*st,lt=k.pos.z+k.right.z*Et*st;if(!Xi(i,Ct,lt,12,K,16))continue;const Lt=lx(de[F%de.length]);Lt.position.set(Ct,xe,lt),Lt.rotation.y=Math.atan2(-k.right.x*Et,-k.right.z*Et),n.add(Lt);break}}const D=g(new Ot(.14,1.1,.14)),Tt=g(new Ot(.09,.13,1)),X=g(new Nt({color:10003636,flatShading:!0})),et=Math.max(3,Math.round(7/i.spacing)),vt=[],St=[],Wt=new we;for(let F=0;F<r;F+=et){if(Tn(pt,F,r)||o[F]-a<22)continue;const K=i.sample(F),k=i.sample(F+et);for(const st of[-1,1]){const Et=l(F,a+13.5,2.2)*st,Ct=l(F+et,a+13.5,2.2)*st,lt=K.pos.x+K.right.x*Et,Lt=K.pos.z+K.right.z*Et,Yt=k.pos.x+k.right.x*Ct,te=k.pos.z+k.right.z*Ct,ge=Math.hypot(Yt-lt,te-Lt);if(!(ge<2)){Wt.position.set(lt,xe+.55,Lt),Wt.rotation.set(0,Math.atan2(K.tangent.x,K.tangent.z),0),Wt.scale.setScalar(1),Wt.updateMatrix(),vt.push(Wt.matrix.clone());for(const oe of[.42,.84])Wt.position.set((lt+Yt)/2,xe+oe,(Lt+te)/2),Wt.rotation.set(0,Math.atan2(Yt-lt,te-Lt),0),Wt.scale.set(1,1,ge+.12),Wt.updateMatrix(),St.push(Wt.matrix.clone())}}}if(vt.length){const F=new bn(D,X,vt.length);vt.forEach((k,st)=>F.setMatrixAt(st,k)),n.add(F);const K=new bn(Tt,X,St.length);St.forEach((k,st)=>K.setMatrixAt(st,k)),n.add(K)}const be=g(new Ln(.62,.62,.42,8)),ze=g(new Nt({color:1776418,flatShading:!0})),Jt=[],ye=new we,mn=[...qc(i)].sort((F,K)=>K[1]-K[0]-(F[1]-F[0])).slice(0,12);for(const[F,K]of mn){const k=Math.round((F+K)/2),st=i.sample(k).curvature>0?-1:1;for(let Et=0;Et<6;Et++){const Ct=i.wrap(F+Math.round((Et+.5)/5*(K-F))),lt=i.sample(Ct);if(o[Ct]-a<3)continue;const Lt=l(Ct,a+10.4,1.4);for(let Yt=0;Yt<3;Yt++)ye.position.set(lt.pos.x+lt.right.x*st*Lt,xe+.21+Yt*.42,lt.pos.z+lt.right.z*st*Lt),ye.rotation.set(0,0,0),ye.scale.setScalar(1),ye.updateMatrix(),Jt.push(ye.matrix.clone())}}const fs=["#e63b2e","#1e6bff","#22d3a5","#ffd23f","#c084fc","#f97316","#35e7ff"],zs=g(new Ie(4.6,7)),In=g(new Ot(.46,.95,.34)),ps=g(new Ai(.22,6,4)),Gs=g(new Ot(.9,.55,.55)),Hs=g(new Nt({color:14262379,flatShading:!0}));for(let F=0;F<Vc;F++){const K=Vo(pt,F,r),k=i.sample(K),st=fs[F%fs.length],Et=Math.atan2(k.tangent.x,k.tangent.z),Ct=g(jv(st,`P${F+1}`)),lt=new Me;lt.position.set(k.pos.x+k.right.x*pt.serviceLane,k.pos.y+.04,k.pos.z+k.right.z*pt.serviceLane),lt.rotation.y=Et;const Lt=new ct(zs,g(new Oe({map:Ct,transparent:!0,depthWrite:!1})));Lt.rotation.x=-Math.PI/2,lt.add(Lt),n.add(lt);const Yt=g(new Nt({color:st,flatShading:!0})),te=g(new Nt({color:2765378,flatShading:!0}));for(let oe=0;oe<3;oe++){const ke=(oe-1)*1.9,Dn=pt.outer-2.6,rn=new ct(In,Yt);rn.position.set(k.pos.x+k.right.x*Dn+k.tangent.x*ke,k.pos.y+.48,k.pos.z+k.right.z*Dn+k.tangent.z*ke),rn.rotation.y=Et;const jn=new ct(ps,Hs);jn.position.set(rn.position.x,k.pos.y+1.16,rn.position.z),n.add(rn,jn)}const ge=new ct(Gs,te);ge.position.set(k.pos.x+k.right.x*(pt.outer-3.2)-k.tangent.x*3.2,k.pos.y+.28,k.pos.z+k.right.z*(pt.outer-3.2)-k.tangent.z*3.2),ge.rotation.y=Et,n.add(ge);for(let oe=0;oe<3;oe++)ye.position.set(k.pos.x+k.right.x*(pt.outer-3.2)+k.tangent.x*3.2,k.pos.y+.2+oe*.42,k.pos.z+k.right.z*(pt.outer-3.2)+k.tangent.z*3.2),ye.rotation.set(0,0,0),ye.updateMatrix(),Jt.push(ye.matrix.clone())}if(Jt.length){const F=new bn(be,ze,Jt.length);Jt.forEach((K,k)=>F.setMatrixAt(k,K)),n.add(F)}const Xn=g(new Nt({color:5989751,flatShading:!0})),Yn=g(new Nt({color:2831170,flatShading:!0})),Pi=g(new Oe({color:1778736}));for(let F=0;F<7;F++){const K=Math.floor((F+.5)/7*r),k=i.sample(K),st=F%2===0?1:-1,Et=a+15.5,Ct=k.pos.x+k.right.x*st*Et,lt=k.pos.z+k.right.z*st*Et;if(!Xi(i,Ct,lt,8,K,10))continue;const Lt=new Me;for(const ge of[-1,1])for(const oe of[-1,1]){const ke=new ct(dt,Xn);ke.scale.set(.34,9,.34),ke.position.set(ge*1.05,4.5,oe*1.05),Lt.add(ke)}const Yt=new ct(dt,Yn);Yt.scale.set(3.4,2.1,3.4),Yt.position.y=10,Lt.add(Yt);const te=new ct(dt,Pi);te.scale.set(.8,.8,.8),te.position.set(0,10,2.05),Lt.add(te),Lt.position.set(Ct,xe,lt),Lt.rotation.y=Math.atan2(-k.right.x*st,-k.right.z*st),n.add(Lt)}for(let F=0;F<5;F++){const K=Math.floor((.18+F*.15)*r),k=i.sample(K),st=new Me;st.position.set(k.pos.x,k.pos.y,k.pos.z),st.rotation.y=Math.atan2(k.tangent.x,k.tangent.z);for(const Lt of[-(a+1.4),a+1.4]){const Yt=new ct(dt,Yn);Yt.scale.set(.5,7.2,.5),Yt.position.set(Lt,3.6,0),st.add(Yt)}const Et=new ct(dt,Yn);Et.scale.set(a*2+3.2,.62,.62),Et.position.y=7.2,st.add(Et);const Ct=g(new Nt({map:Oc(F+1),flatShading:!0})),lt=new ct(new Ie(a*2+1.6,1.9),Ct);lt.position.set(0,6.15,.42),st.add(lt),n.add(st)}const ms=g(new Nt({color:15001839,flatShading:!0})),gs=g(new Nt({color:4882344,flatShading:!0,shininess:80}));for(let F=0;F<4;F++){const K=I+8+F*10,k=i.sample(K),st=k.pos.x+k.right.x*(pt.outer+22),Et=k.pos.z+k.right.z*(pt.outer+22);if(!Xi(i,st,Et,13,K,30))continue;const Ct=new Me,lt=new ct(dt,ms);lt.scale.set(16,4.6,7),lt.position.y=2.3;const Lt=new ct(dt,gs);Lt.scale.set(16.2,1.5,7.2),Lt.position.y=3.3;const Yt=new ct(dt,Yn);Yt.scale.set(17,.5,8),Yt.position.y=5.05;const te=new ct(dt,Xn);te.scale.set(17,.35,.3),te.position.set(0,5.6,4),Ct.add(lt,Lt,Yt,te),Ct.position.set(st,xe,Et),Ct.rotation.y=Math.atan2(-k.right.x,-k.right.z),n.add(Ct)}for(let F=0;F<6;F++){const K=I+6+F*11,k=i.sample(K),st=k.pos.x+k.right.x*(pt.outer+16),Et=k.pos.z+k.right.z*(pt.outer+16);if(!Xi(i,st,Et,10,K,20))continue;const Ct=new Me,lt=new ct(dt,ms);lt.scale.set(7.5,2.6,2.6),lt.position.y=1.7;const Lt=new ct(dt,gs);Lt.scale.set(2.2,2.1,2.5),Lt.position.set(4.4,1.3,0),Ct.add(lt,Lt),Ct.position.set(st,xe,Et),Ct.rotation.y=Math.atan2(-k.right.x,-k.right.z),n.add(Ct)}const Vs=[15088430,1993727,2282405,16765503].map(F=>g(new Nt({color:F,flatShading:!0,side:Pe})));let vs=0,Ws=0;for(;vs<10&&Ws<500;){Ws++;const F=Math.floor(Math.random()*r),K=i.sample(F),k=Math.random()<.5?1:-1,st=a+24+Math.random()*24,Et=K.pos.x+K.right.x*k*st,Ct=K.pos.z+K.right.z*k*st;if(!Xi(i,Et,Ct,13,F,20)||ws(i,Et,Ct)<a+15)continue;const lt=new Me,Lt=new ct(new bi(4.4,2.6,4),Vs[vs%Vs.length]);Lt.position.y=2.9,Lt.rotation.y=Math.PI/4,lt.add(Lt);for(const te of[-1,1])for(const ge of[-1,1]){const oe=new ct(dt,Xn);oe.scale.set(.16,2.4,.16),oe.position.set(te*2.6,1.2,ge*2.6),lt.add(oe)}const Yt=new ct(dt,Yn);Yt.scale.set(3.4,.9,1.6),Yt.position.set(0,.45,0),lt.add(Yt),lt.position.set(Et,xe,Ct),lt.rotation.y=Math.random()*Math.PI,n.add(lt),vs++}const b=g(new Ln(.34,.48,3,5)),N=g(new bi(2.3,5.4,6)),H=g(new Nt({color:5256479,flatShading:!0})),W=g(new Nt({color:e.id==="night"?1849898:e.ground==="sand"?5077562:3107636,flatShading:!0})),U=Math.max(1,Math.min(2.4,(h/1250)**2)),rt=Math.round(340*U),_t=new bn(b,H,rt),wt=new bn(N,W,rt),ut=new we;let Ut=0,kt=0;for(;Ut<rt&&kt<7e3;){kt++;const F=(Math.random()-.5)*h,K=(Math.random()-.5)*h;if(ws(i,F,K)<26)continue;const k=.7+Math.random()*1.3;ut.position.set(F,xe+1.5*k,K),ut.scale.setScalar(k),ut.rotation.y=Math.random()*Math.PI,ut.updateMatrix(),_t.setMatrixAt(Ut,ut.matrix),ut.position.y=xe+5.2*k,ut.updateMatrix(),wt.setMatrixAt(Ut,ut.matrix),Ut++}_t.count=Ut,wt.count=Ut,n.add(_t,wt);const It=g(new za(2.6,0)),re=g(new Nt({color:e.id==="night"?2048048:e.ground==="sand"?6589502:3963452,flatShading:!0})),ue=Math.round(170*U),me=new bn(It,re,ue);let Fe=0,ae=0;for(;Fe<ue&&ae<8e3;){ae++;const F=(Math.random()-.5)*h,K=(Math.random()-.5)*h;if(ws(i,F,K)<22)continue;const k=.7+Math.random()*1.2;ut.position.set(F,xe+3.1*k,K),ut.scale.set(k*1.12,k*.92,k*1.12),ut.rotation.y=Math.random()*Math.PI,ut.updateMatrix(),me.setMatrixAt(Fe++,ut.matrix)}me.count=Fe,n.add(me);const Dt=g(new za(1,0)),Le=g(new Nt({color:e.id==="night"?1585695:e.ground==="sand"?6060602:2908721,flatShading:!0})),ie=Math.round(250*U),Xe=new bn(Dt,Le,ie),Kn=g(new cl(1,0)),Ye=g(new Nt({color:e.id==="night"?2765378:e.ground==="sand"?10123861:7304056,flatShading:!0})),di=Math.round(110*U),ve=new bn(Kn,Ye,di);let nn=0,Zn=0;for(kt=0;(nn<ie||Zn<di)&&kt<16e3;){kt++;const F=(Math.random()-.5)*h*.75,K=(Math.random()-.5)*h*.75;if(ws(i,F,K)<20)continue;const k=.6+Math.random()*1.5,st=Zn<di&&Math.random()<.25;ut.position.set(F,xe+(st?.4:.5)*k,K),ut.scale.setScalar(st?k*1.5:k),ut.rotation.set(0,Math.random()*Math.PI,0),ut.updateMatrix(),st?ve.setMatrixAt(Zn++,ut.matrix):nn<ie&&Xe.setMatrixAt(nn++,ut.matrix)}Xe.count=nn,ve.count=Zn,n.add(Xe,ve);const Qe=g(new Nt({color:e.ground==="sand"?10254924:e.id==="night"?1320477:4158272,flatShading:!0}));for(let F=0;F<9;F++){const K=F/9*Math.PI*2+.4,k=Math.max(520,d+220)+F%3*80,st=32+F*17%42,Et=new ct(new bi(110+F*23%60,st,6),Qe);Et.position.set(Math.cos(K)*k,xe+st/2-6,Math.sin(K)*k),Et.rotation.y=K,n.add(Et)}const xs=g(new Nt({color:e.ground==="sand"?9068348:e.id==="night"?1055276:4874059,flatShading:!0,fog:!0}));for(let F=0;F<12;F++){const K=F/12*Math.PI*2+Math.random()*.3,k=Math.max(720,d+420)+Math.random()*260,st=110+Math.random()*180,Et=new ct(new bi(90+Math.random()*80,st,5),xs);Et.position.set(Math.cos(K)*k,xe+st/2-20,Math.sin(K)*k),Et.rotation.y=Math.random()*Math.PI,n.add(Et)}if(e.lights){const F=g(new Nt({color:2765378,flatShading:!0})),K=g(new Oe({color:16770728})),k=g(new Ln(.16,.22,8.5,5)),st=g(new Ai(.42,6,4));for(let Et=0;Et<32;Et++){const Ct=Math.floor(Et/32*r),lt=i.sample(Ct),Lt=Et%2===0?1:-1,Yt=a+11.5,te=lt.pos.x+lt.right.x*Lt*Yt,ge=lt.pos.z+lt.right.z*Lt*Yt,oe=new ct(k,F);oe.position.set(te,xe+4.25,ge),n.add(oe);const ke=new ct(st,K);ke.position.set(te,xe+8.5,ge),n.add(ke)}for(let Et=0;Et<5;Et++){const Ct=i.sample(Math.floor(Et/5*r)),lt=new A0(16768168,55,90,2);lt.position.set(Ct.pos.x,Ct.pos.y+7,Ct.pos.z),n.add(lt)}}return{group:n,path:i,startLights:z,pitLane:pt,pitMarker:Mt,dispose(){n.traverse(F=>{const K=F;K.geometry&&K.geometry.dispose();const k=K.material;Array.isArray(k)?k.forEach(st=>st.dispose()):k?.dispose()});for(const F of p)F.dispose()}}}const hx=7,Zh=18,dx=6,$c={phase:"none",offset:null,cap:null,hold:!1};function ux(s){return s*s/(2*Zh)}function fx(s){const{pit:t,count:e,spacing:n,state:i}=s;if(i.pitPhase==="service")return{phase:"service",offset:t.serviceLane,cap:0,hold:!0};const a=((s.index-t.entry)%e+e)%e;if(!(a<t.span)){i.pitPhase="none";const c=((t.entry-s.index)%e+e)%e*n;return!i.pitRequest||c>ux(s.speed)+40?$c:(i.pitPhase="approach",{phase:"approach",offset:c<45?t.fastLane:null,cap:Math.max(ri,Math.sqrt(2*Zh*c)),hold:!1})}if(i.pitPhase==="out")return{phase:"out",offset:a>t.span-Va?0:t.fastLane,cap:ri,hold:!1};if(!i.pitRequest)return i.pitPhase="none",$c;const o=-Na(s.index,e,s.box)*n;return o<-Math.max(dx,s.bayMetres)?(i.pitRequest=!1,i.pitPhase="out",{phase:"out",offset:t.fastLane,cap:ri,hold:!1}):(i.pitPhase="stopping",o<=.7?{phase:"stopping",offset:t.serviceLane,cap:0,hold:!0}:{phase:"stopping",offset:t.serviceLane,cap:Math.min(ri,Math.sqrt(2*hx*o)+.5),hold:!1})}const ln=780,px=3.55,Ea=9.81,Xc=28;class mx{pos=new P;vel=new P;yaw=0;speed=0;steerSmooth=0;boost=1;gear=1;wheelDistance=0;wallImpact=0;boostActive=!1;draft=0;dirtyAir=0;maxSpeed;power;yawRate=0;slipAngle=0;damage=0;vLong=0;vLat=0;lastAx=0;constructor(t=88,e=27){this.maxSpeed=t,this.power=e}reset(t,e){this.pos.copy(t),this.yaw=e,this.vel.set(0,0,0),this.speed=0,this.vLong=0,this.vLat=0,this.yawRate=0,this.slipAngle=0,this.lastAx=0,this.steerSmooth=0,this.gear=1,this.wallImpact=0,this.draft=0,this.dirtyAir=0}syncBodyVelocity(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw),n=Math.cos(this.yaw),i=-Math.sin(this.yaw);this.vLong=this.vel.x*t+this.vel.z*e,this.vLat=this.vel.x*n+this.vel.z*i,this.speed=Math.hypot(this.vel.x,this.vel.z)}applyImpulse(t,e,n=0,i=0){this.vel.x+=t,this.vel.z+=e,this.yawRate+=(i*t*ln-n*e*ln)/1180,this.yawRate=Se.clamp(this.yawRate,-3,3),this.syncBodyVelocity()}addDamage(t){this.damage=Se.clamp(this.damage+t,0,1)}limitSpeed(t){const e=Math.hypot(this.vel.x,this.vel.z);if(e<=t||e<1e-4)return;const n=Math.max(0,t)/e;this.vel.x*=n,this.vel.z*=n,this.syncBodyVelocity()}halt(){this.vel.set(0,0,0),this.yawRate=0,this.syncBodyVelocity()}step(t,e,n){this.syncBodyVelocity();const i={wall:!1,kerb:e.onKerb,offTrack:!e.onTrack,boostActive:!1,slide:0};this.steerSmooth+=(t.steer-this.steerSmooth)*Math.min(1,n*14);const a=this.speed,r=!e.onTrack,o=t.ers&&this.boost>.02&&t.throttle>.1;if(i.boostActive=o,this.boostActive=o,o)this.boost=Math.max(0,this.boost-.34*n);else{const B=t.brake>0&&a>6?.13:t.throttle<.2?.06:.012;this.boost=Math.min(1,this.boost+B*n)}const l=Math.max(.3,e.grip*(1-.16*this.damage)*(r?.85:1)),c=.65/(1+a*.02),d=this.steerSmooth*c,h=this.topSpeed,u=Math.max(0,1-Math.pow(Math.min(1,Math.abs(this.vLong)/Math.max(8,h)),2));let p=t.throttle*ln*this.power*u*(o?1.5:1);const g=l*ln*Ea*1;p=Math.min(p,g);let v=0;t.brake>0&&(v=Math.min(t.brake*ln*Xc,l*ln*Ea*.9)),t.throttle<.05&&t.brake>.5&&a<2&&(p=0,v=-t.brake*ln*6);const f=Math.abs(this.vLong)<.15?0:Math.sign(this.vLong),m=.4*this.vLong*Math.abs(this.vLong)+2*this.vLong,y=t.throttle<.1&&t.brake<.1?f*ln*1.2:f*ln*.3,_=r?f*ln*(e.onGravel?1.6:1):0;let R=(p-Math.sign(this.vLong||1)*Math.abs(v)-m-y-_)/ln;t.brake>0&&a>.5&&(R=Math.min(R,-Math.min(Xc,l*Ea*.9)*t.brake)),t.brake>0&&a<.5&&t.throttle<.05&&(R=v/ln),t.handbrake&&a>3&&(this.vLong*=.995,R-=.5);const w=this.vLong/px*Math.tan(d),T=Math.abs(this.vLong*w),L=l*Ea*5*(1-.1*this.damage);let $=w;T>L&&Math.abs(this.vLong)>.5&&($=Math.sign(w)*(L/Math.abs(this.vLong))),this.yawRate+=($-this.yawRate)*Math.min(1,n*8),this.yawRate-=this.yawRate*.5*n,this.yawRate=Se.clamp(this.yawRate,-2.6,2.6),this.vLong+=R*n,this.vLong=Se.clamp(this.vLong,-12,h),this.vLat*=Math.max(0,1-1.8*n),this.vLat=Se.clamp(this.vLat,-6,6),this.yaw+=this.yawRate*n,this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.6);const x=Math.sin(this.yaw),E=Math.cos(this.yaw),O=Math.cos(this.yaw),I=-Math.sin(this.yaw);this.vel.set(x*this.vLong+O*this.vLat,0,E*this.vLong+I*this.vLat),this.speed=Math.hypot(this.vel.x,this.vel.z),this.pos.x+=this.vel.x*n,this.pos.z+=this.vel.z*n,this.wheelDistance+=this.speed*n,this.wallImpact=Math.max(0,this.wallImpact-n*3);const V=this.maxSpeed/8;this.gear=this.speed<.8?1:Math.min(8,Math.floor(this.speed/V)+1);const Y=Math.min(1,Math.abs(this.yawRate)/2.6+Math.abs(this.vLat)/6);return i.slide=Y,i}get topSpeed(){return this.maxSpeed*(this.boostActive?1.13:1)*(1+.055*this.draft)*(1-.02*this.dirtyAir)*(1-.12*this.damage)}get forward(){return Yc.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),Yc}}const Yc=new P;function gx(s,t,e=null){const n=t==="wet"?.8:1,i=Xh(s);return{barrierOffsetAt(a){const r=s.halfWidth;return Math.max(r+2,Math.min(r+9.2,i[s.wrap(a)]-r-1))},resolve(a,r){const o=s.nearest(a,r),l=s.halfWidth,c=s.sample(o.index).right,d=e&&Kh(e,o.index,s.count)?e.inner:l+.3;if(!!e&&Tn(e,o.index,s.count)&&o.lateral>d&&o.lateral<=e.outer+1.2)return{index:o.index,lateral:o.lateral,bankAngle:s.bankAngleAt(o.index),rightX:c.x,rightZ:c.z,onTrack:!0,onKerb:!1,onGravel:!1,onPitLane:!0,grip:n*.98};const u=Math.abs(o.lateral),p=u<=l,g=u>l&&u<=l+1.7,v=u>l+1.7&&u<=l+7;let f=n;return p||(f*=g?.92:.64),{index:o.index,lateral:o.lateral,bankAngle:s.bankAngleAt(o.index),rightX:c.x,rightZ:c.z,onTrack:p,onKerb:g,onGravel:v,onPitLane:!1,grip:f}}}}class vx{camera;mode=0;smoothed=new P;look=new P;fov=70;init=!1;constructor(t){this.camera=new tn(70,t,.3,1600),this.camera.position.set(0,6,-12)}cycle(){return this.mode=(this.mode+1)%4,this.mode}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}snap(t,e){this.init=!1,this.update(.016,t,e,0,0,null)}update(t,e,n,i,a,r){const o=Math.sin(n),l=Math.cos(n);let c=a;r?.kerb&&(c=Math.max(c,.22)),r?.offTrack&&(c=Math.max(c,.4));let d=0,h=0,u=0,p=0,g=0,v=0,f=70,m=7;if(this.mode===0){const _=8.6+i*.026,S=3.3+i*.008;d=e.x-o*_,h=e.y+S,u=e.z-l*_,p=e.x+o*(6+i*.06),g=e.y+1.1,v=e.z+l*(6+i*.06),f=68+Math.min(12,i*.2),m=6.5}else if(this.mode===1)d=e.x+o*.35+Math.cos(n)*0,h=e.y+1.16,u=e.z+l*.35,p=e.x+o*30,g=e.y+1.35,v=e.z+l*30,f=78,m=22;else if(this.mode===2){const _=16+i*.05;d=e.x-o*_,h=e.y+8.2,u=e.z-l*_,p=e.x+o*4,g=e.y+.7,v=e.z+l*4,f=64+Math.min(8,i*.1),m=4.2}else{const _=10+i*.03;d=e.x-o*_,h=e.y+26,u=e.z-l*_,p=e.x+o*10,g=e.y+.5,v=e.z+l*10,f=52,m=4}if(!this.init)this.smoothed.set(d,h,u),this.look.set(p,g,v),this.init=!0;else{const _=1-Math.exp(-t*m);this.smoothed.x+=(d-this.smoothed.x)*_,this.smoothed.y+=(h-this.smoothed.y)*_,this.smoothed.z+=(u-this.smoothed.z)*_;const S=this.mode===1?1:1-Math.exp(-t*9);this.look.x+=(p-this.look.x)*S,this.look.y+=(g-this.look.y)*S,this.look.z+=(v-this.look.z)*S}const y=c*.28;this.camera.position.set(this.smoothed.x+(Math.random()-.5)*y,Math.max(e.y+.55,this.smoothed.y+(Math.random()-.5)*y),this.smoothed.z+(Math.random()-.5)*y),this.camera.lookAt(this.look),this.mode===1&&(this.camera.rotation.z+=(Math.random()-.5)*c*.03),this.fov+=(f-this.fov)*Math.min(1,t*3),Math.abs(this.camera.fov-this.fov)>.05&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}}const xx={rookie:.55,pro:1,ace:1.3};function jh(s){return s==="rookie"?92:s==="pro"?99:105}function Jh(s){return s==="rookie"?.35:s==="pro"?.68:.96}class _x{offset;phase=Math.random()*Math.PI*2;formPhase=Math.random()*Math.PI*2;formRate=.05+Math.random()*.08;clock=0;skill;pace;seed;reliability;mistakeRisk=0;mistake=null;constructor(t,e=0,n=0){this.skill=t,this.seed=e,this.reliability=.985+Math.random()*.013,this.offset=n,this.pace=.945+e%7*.011+Math.random()*.02}update(t,e,n){const{path:i,phys:a}=t,r=i.halfWidth,o=a.speed,l=t.index;this.phase+=n*(1.3+this.skill),this.clock+=n;const c=t.launch===!0,d=i.sample(l+Math.round(14/i.spacing)).curvature;let h=c?Se.clamp(t.lateral,-r+2.2,r-2.2):Se.clamp(d*320,-r+2.6,r-2.6);Math.abs(t.lateral)>r*.85&&(h=0);const u=xx[e],p=[];for(const G of t.cars){const tt=(G.progress-t.progress)*i.length;tt>-9&&tt<34&&p.push({gap:tt,lat:G.lateral,speed:G.speed})}let g=null;for(const G of p)G.gap<.4||(!g||G.gap<g.gap)&&(g=G);if(!c&&!t.noOvertake&&g&&Math.abs(g.lat-t.lateral)<3&&o>g.speed+4){const G=Math.abs(g.lat)>.6?g.lat>0?-1:1:this.seed%2===0?-1:1;for(const tt of[G,-G]){const j=Se.clamp(g.lat+tt*(4.4+(1-u)*2),-r+2.2,r-2.2);if(Math.abs(j-g.lat)<3.4)continue;if(!p.some(ot=>Math.abs(ot.lat-j)<2.8&&ot.gap>-6&&ot.gap<15)){h=j;break}}}for(const G of p){if(c)break;if(Math.abs(G.gap)>5.5||Math.abs(G.lat-h)>2.4)continue;const tt=Math.abs(G.lat-h)>.4?G.lat>h?-1:1:this.seed%2===0?-1:1;h=Se.clamp(G.lat+tt*3.6,-r+2.2,r-2.2)}const v=t.pit??null;v?.offset!==void 0&&(h=v.offset),this.offset+=(h-this.offset)*Math.min(1,n*(v?3.4:2.4));let f=0;const m=Math.max(8,Math.round(60/i.spacing));for(let G=1;G<=m;G++)f=Math.max(f,Math.abs(i.sample(l+G).curvature));const y=Math.min(1,f*160),_=g&&g.gap>-1&&g.gap<12?1:0,S=Math.max(0,1-(t.grip??1)),R=(.006+.05*(1-this.skill))*(y*.7+S*1.6+_*.25);if(this.mistake)this.mistake.timer-=n,this.mistake.timer<=0&&(this.mistake=null);else if(!t.cruise&&(this.mistakeRisk+=R*n,this.mistakeRisk>=1)){this.mistakeRisk=0;const G=Math.random(),tt=G<.26&&o>12?"spin":G<.62?"wide":"lift";this.mistake={kind:tt,timer:tt==="lift"?1.1:2.2},tt==="spin"&&(a.yawRate+=(Math.random()<.5?-1:1)*(.15+.2*(1-this.skill)))}if(this.mistake?.kind==="wide"){const G=this.offset>=0?1:-1;h=Se.clamp(h+G*3.4,-r+1.2,r-1.2)}const w=(t.grip??1)*(1-.12*a.dirtyAir),T=.58+.3*this.skill,L=9.81*5*w*T*(1-.12*a.damage),$=20,x=Math.min(320,45+o*o/(2*$)),E=Math.max(1,Math.round(3.5/i.spacing));let O=1e4;for(let G=1;G*E*i.spacing<=x;G++){const tt=Math.abs(i.sample(l+G*E).curvature),j=tt>1e-5?Math.sqrt(L/tt):1e4,nt=G*E*i.spacing;O=Math.min(O,Math.sqrt(j*j+2*$*nt))}O=Math.min(O,a.topSpeed*(.96+.04*this.skill));const I=1+.024*Math.sin(this.formPhase+this.clock*this.formRate);O*=this.pace*I;const V=t.playerProgress-t.progress;if(O*=1+Se.clamp(V*1.6,-.04,.05),O*=1+.045*a.draft,this.mistake&&(O*=.9),v&&(O=Math.min(O,v.targetSpeed)),t.speedLimit!==void 0&&(O=Math.min(O,t.speedLimit)),t.cruise&&(O=Math.min(O,16)),O=Math.max(v||t.cruise?0:15,O),g&&!v&&!c&&Math.abs(g.lat-this.offset)<2.7){const tt=18+o*.35+(1-this.skill)*6;if(g.gap<tt){const j=1-g.gap/tt;O=Math.min(O,Math.max(4,g.speed*(1-.08-j*.22)))}}const Y=v?.offset!==void 0?6+o*.16:9+o*.42,B=i.offsetPoint(i.wrap(l+Math.round(Y/i.spacing)),this.offset),Z=Math.atan2(B.x-a.pos.x,B.z-a.pos.z),q=zo(Z-a.yaw),ht=Se.clamp(q*2-a.yawRate*.6+0,-1,1);let yt=o<O?1:0;this.mistake?.kind==="lift"&&(yt*=.25);const pt=o>O*1.02?Se.clamp((o-O)/8,0,1):0,$t=!v&&o<O-4&&o>28&&a.boost>.45;return{throttle:yt,brake:pt,steer:ht,ers:$t,handbrake:!1}}}const Kc=1.8,yx=6,Zc=9,Mx=45,Sx=60,jc=32,Ex=3,bx=20,Tx=40,Ax=12,wx=3.5,Rx=6,Jc=190,Cx=45,Qc=7,Lx=.62,Px=.55,Ix=.3,Dx=.72,Nx=.5,Ux=.17,th=.16,Wr=40,Ox=2;class Fx{flag="none";zones=[];scPhase="none";scTimer=0;suspended=!1;redPhase="none";redTimer=0;vscPhase="none";vscTimer=0;incidents=[];spacing=5;blue=new Set;hazard=new Map;scCount=0;redCount=0;deployCooldown=0;redCooldown=0;clearTime=0;pending=[];sinceUpdate=0;setBlue(t,e){e?this.blue.add(t):this.blue.delete(t)}isBlue(t){return this.blue.has(t)}notifyCollision(t,e){if(t<9||this.suspended||this.redPhase!=="none")return;const n=this.incidents.find(a=>Math.abs(a.index-e)*this.spacing<60),i=t>15;n?(n.life=Qc,n.double=n.double||i):this.incidents.push({index:e,life:Qc,double:i})}forget(t){this.hazard.delete(t),this.blue.delete(t)}takeEvents(){const t=this.pending;return this.pending=[],t}update(t,e,n){this.sinceUpdate+=t,this.spacing=n.spacing,this.deployCooldown=Math.max(0,this.deployCooldown-t),this.redCooldown=Math.max(0,this.redCooldown-t);for(const f of this.incidents)f.life-=t;if(this.incidents=this.incidents.filter(f=>f.life>0),this.redPhase==="slowing"&&(this.redTimer+=t),!n.racing||this.suspended||this.sinceUpdate<.12)return;const i=this.sinceUpdate;this.sinceUpdate=0;const a=new Set;let r=0,o=0,l=0,c=null;for(const f of e){if(a.add(f.id),f.retired||f.finished){this.hazard.delete(f.id);continue}if(f.inPit){const S=this.hazard.get(f.id);S&&(S.time=Math.max(0,S.time-i*2));continue}const y=n.raceTime>6&&(f.speed<1.2||f.offTrack&&f.speed<3.5||f.damage>.9&&f.speed<8);let _=this.hazard.get(f.id);y?(_||(_={time:0,sector:eh(f.index,n.count),index:f.index,onTrack:f.onTrack&&!f.offTrack},this.hazard.set(f.id,_)),_.index=f.index,_.time+=i,_.time>Kc&&(r++,_.onTrack&&o++,_.time>l&&(l=_.time,c=f))):_&&(_.time=Math.max(0,_.time-i*1.8),_.time<=0&&this.hazard.delete(f.id))}for(const f of[...this.hazard.keys()])a.has(f)||this.hazard.delete(f);const d=Math.ceil(Jc/n.spacing),h=Math.ceil(Cx/n.spacing),u=[];for(const f of this.hazard.values()){if(f.time<=Kc)continue;const m=f.time>yx||f.onTrack?"double-yellow":"yellow";u.push({sector:f.sector,level:m,index:f.index,behind:d,ahead:h})}for(const f of this.incidents)u.push({sector:eh(f.index,n.count),level:f.double?"double-yellow":"yellow",index:f.index,behind:d,ahead:h});this.zones=u,r>0?this.clearTime=0:this.clearTime+=i,this.redPhase!=="none"?this.flag="red":this.scPhase!=="none"&&this.scPhase!=="ending"?this.flag="yellow":this.vscPhase!=="none"?this.flag="vsc":u.some(f=>f.level==="double-yellow")?this.flag="double-yellow":u.length?this.flag="yellow":this.scPhase==="none"&&(this.flag="green");const p=this.redPhase!=="none",g=this.scPhase!=="none",v=this.scCount<Ex&&n.lapsLeft>2;if(!g&&!p&&v&&this.deployCooldown<=0){const f=c!==null&&c.onTrack&&l>Zc,m=o>=2||r>=3;(f||m)&&(this.scPhase="deploying",this.scTimer=0,this.scCount++,this.deployCooldown=Sx,this.vscPhase="none",this.pending.push({kind:"sc-deploy",reason:f?"STRANDED CAR":"MULTIPLE INCIDENTS"}))}if(!this.scLiveNow()&&!p)if(this.vscPhase==="none"){const f=c!==null&&l>Ax,m=c!==null&&c.onTrack&&l>Zc&&!v;(f||m)&&(this.vscPhase="active",this.vscTimer=0,this.pending.push({kind:"vsc",on:!0}))}else this.vscPhase==="active"?(this.vscTimer+=i,r===0&&this.clearTime>4&&this.vscTimer>6&&(this.vscPhase="ending",this.vscTimer=0)):(this.vscTimer+=i,r>0?this.vscPhase="active":this.vscTimer>wx&&(this.vscPhase="none",this.flag="green",this.pending.push({kind:"vsc",on:!1})));if(this.scPhase==="deploying"||this.scPhase==="leading"){this.scTimer+=i;const f=n.queueFormed||this.scTimer>Tx;this.scTimer>bx&&r===0&&this.clearTime>5&&f&&(this.scPhase="in-lap",this.pending.push({kind:"sc-in"}))}else(this.scPhase==="in-lap"||this.scPhase==="ending")&&(this.scTimer+=i);if(!this.suspended&&this.redPhase==="none"&&this.redCount<Ox&&this.redCooldown<=0&&n.lapsLeft>0&&n.raceTime>20){const f=c!==null&&c.onTrack&&l>Mx,m=o>=4&&l>10;(f||m)&&(this.redCount++,this.redCooldown=jc,this.redPhase="slowing",this.redTimer=0,this.flag="red",this.scPhase="none",this.vscPhase="none",this.pending.push({kind:"red-flag",reason:"CIRCUIT BLOCKED"}))}}scLiveNow(){return this.scPhase!=="none"}get redSlowDone(){return this.redPhase==="slowing"&&this.redTimer>=Rx}onRedStopped(){this.redPhase="stopped",this.suspended=!0,this.zones=[],this.incidents=[],this.hazard.clear(),this.flag="red"}onRestarted(){this.suspended=!1,this.redPhase="none",this.redTimer=0,this.hazard.clear(),this.zones=[],this.incidents=[],this.flag="green",this.clearTime=0,this.redCooldown=jc}finish(){this.flag="chequered",this.zones=[],this.scPhase="none",this.vscPhase="none",this.redPhase="none",this.suspended=!1}markLeading(){this.scPhase==="deploying"&&(this.scPhase="leading")}scPulledIn(){this.scPhase==="in-lap"&&(this.scPhase="ending",this.scTimer=0)}scEnded(){this.scPhase!=="none"&&(this.scPhase="none",this.scTimer=0,this.deployCooldown=Math.max(this.deployCooldown,18),this.flag="green",this.pending.push("green"),this.pending.push("sc-ended"))}speedFactorAt(t,e){if(this.suspended)return 0;if(this.redPhase==="slowing")return Math.max(Ix,1-Ux*this.redTimer);if(this.scPhase==="ending")return 1;if(this.scPhase!=="none")return Math.max(Lx,1-th*this.scTimer);if(this.vscPhase!=="none")return Math.max(Px,1-th*(this.vscPhase==="active"?this.vscTimer:9));const n=this.zoneAt(t,e);if(!n)return 1;const i=n.level==="double-yellow"?Nx:Dx;let a=(t-n.index+e)%e;a>e/2&&(a-=e);const r=-a*this.spacing;if(r<=Wr)return i;const o=Math.min(1,(r-Wr)/(Jc-Wr));return i+(1-i)*o}zoneAt(t,e){let n=null;for(const i of this.zones){let a=(t-i.index+e)%e;a>e/2&&(a-=e),!(a<-i.behind||a>i.ahead)&&(!n||i.level==="double-yellow")&&(n=i)}return n}overtakingAllowed(t,e){return this.suspended||this.redPhase!=="none"||this.scPhase!=="none"||this.vscPhase!=="none"?!1:!this.zoneAt(t,e)}get neutralised(){return this.scPhase!=="none"||this.vscPhase!=="none"||this.redPhase!=="none"}get busy(){return this.neutralised||this.suspended||this.zones.length>0}}function eh(s,t){return Math.max(1,Math.min(3,Math.floor(s/Math.max(1,t)*3)+1))}function kx(s,t,e){const n=Math.min(1.05,Jh(t)*(.93+e*13%9*.018)),a=jh(t)*(.975+e*7%10*.0045)*(.62+.1*n);return Math.max(5,s/Math.max(15,a))*(.985+e*17%11*.003)}function Bx(s,t){return Ds.map((e,n)=>({key:Ci(e.name,e.team),name:e.name,team:e.team,number:e.number,isPlayer:!1,bestLap:kx(s,t,n)}))}function zx(s,t,e){return[{key:Wn,name:s.name,team:s.team,number:s.number,isPlayer:!0,bestLap:s.bestLap},...Bx(t,e)].sort((i,a)=>i.bestLap==null&&a.bestLap==null?i.isPlayer!==a.isPlayer?i.isPlayer?-1:1:i.name.localeCompare(a.name):i.bestLap==null?1:a.bestLap==null?-1:i.bestLap-a.bestLap||i.name.localeCompare(a.name))}const Gx=95,qr=.95,nh=24,ih=18,sh=8,Hx=2,Vx=120;class Wx{scene=new rl;cameraRig;path;circuit;theme;trackId;trackName;mode;difficulty;totalLaps;cars=[];player;phase="countdown";countdown=4.2;lightsOn=0;time=0;finishTimer=0;spectating=!1;resultSent=!1;finishNoticeSent=!1;spectateTarget=null;lastViewCar=null;acc=0;resolver;rain=null;sky;ghostVisual=null;ghostTimeMs;storedGhostFrames=null;onPlayerFinished;camPos=new P;playerInPit=!1;playerAtBox=!1;lastGear=1;wasInPit=!1;briefing=!0;showTiming=!0;timing=[];sessionSectorBest=[null,null,null];timingClock=0;historyClock=0;penaltiesEnabled=!0;collisionsEnabled=!0;steerSensitivity=1;control=new Fx;scVisual=null;scIndex=0;scIndexF=0;scSpeed=0;scActive=!1;scLaneTimer=0;message="";messageTimer=0;suspendedFor=0;resuming=!1;endingPrev=-1;restartLeader=null;queueHeld=new Map;constructor(t){this.trackId=t.trackDef.id,this.trackName=t.trackDef.name,this.mode=t.mode,this.difficulty=t.difficulty,this.totalLaps=Math.max(1,Math.min(10,t.settings.laps)),this.theme=ex[t.settings.theme],this.onPlayerFinished=t.onPlayerFinished,this.penaltiesEnabled=t.penalties??!0,this.collisionsEnabled=t.collisions??!0,Ve().setActive(!0),this.ghostTimeMs=t.ghostTimeMs;const e=this.theme.wet,n=t.settings.tyre??"medium",i=e&&n!=="inter"&&n!=="wet"?"inter":n,a=this.theme;this.scene.background=new qt(a.sky),this.scene.fog=new al(a.fog,a.fogDensity),this.sky=ix(a),this.scene.add(this.sky),this.scene.add(new Oh(a.hemiSky,a.hemiGround,a.hemiIntensity)),this.scene.add(new kh(a.ambient,a.ambientIntensity));const r=new Pa(a.sunColor,a.sunIntensity);r.position.set(...a.sunPos),this.scene.add(r),this.circuit=cx(t.trackDef,t.settings,a),this.path=this.circuit.path,this.scene.add(this.circuit.group),this.resolver=gx(this.path,t.settings.theme,this.circuit.pitLane),a.rain&&(this.rain=nx(),this.scene.add(this.rain.object));const o=Ho(this.path,10),l=t.mode==="time"||t.mode==="qualifying";let c=0,d=1,h=[];if(!l&&t.gridOrder&&t.gridOrder.length){const p=[Wn,...Ds.map(f=>Ci(f.name,f.team))],g=Lv(p,t.gridOrder),v=new Map(g.map((f,m)=>[f,m]));c=v.get(Wn)??0,d=c+1,h=Ds.map((f,m)=>{const y=v.get(Ci(f.name,f.team))??m;return{slot:y,grid:y+1}})}else{const p=Dv(l?1:t.settings.grid??10,l);c=p.playerSlot,d=p.playerGrid,h=p.aiSlots}const u=o[c];this.player=this.makeCar({isPlayer:!0,name:t.livery.driverName.toUpperCase()||"YOU",team:t.livery.teamName,number:t.livery.number,livery:t.livery,maxSpeed:Gx,power:38,skill:1,slot:u,tyre:i,pitLap:1/0,pitBox:this.circuit.pitLane.boxIndex,pitSlot:0,gridPosition:d}),this.cars.push(this.player),l||Ds.forEach((p,g)=>{const v=Jh(t.difficulty),f=Math.min(1.05,v*(.93+g*13%9*.018)),m=h[g]??{slot:g,grid:g+1};this.cars.push(this.makeCar({isPlayer:!1,name:p.name,team:p.team,number:p.number,livery:p.livery,maxSpeed:jh(t.difficulty)*(.975+g*7%10*.0045),power:30,skill:f,slot:o[m.slot],tyre:this.theme.wet?"inter":g%3===0?"soft":g%3===1?"medium":"hard",pitLap:1/0,pitBox:Vo(this.circuit.pitLane,g+1,this.path.count),pitSlot:g+1,gridPosition:m.grid}))}),t.ghostFrames&&t.ghostFrames.length>1&&(this.storedGhostFrames=t.ghostFrames,this.ghostVisual=Da(t.livery),this.ghostVisual.setGhost(!0),this.ghostVisual.group.visible=!1,this.scene.add(this.ghostVisual.group)),this.scVisual=Da({number:"SC",primary:"#e8ebf1",secondary:"#161a22",accent:"#ff8a00",pattern:"twotone"}),this.scVisual.group.visible=!1,this.scene.add(this.scVisual.group),this.cameraRig=new vx(16/9),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.updatePositions(),this.refreshTiming(),this.applyStartLights(),this.refreshCamPos(),this.cameraRig.snap(this.camPos,this.player.phys.yaw)}camPosOf(t){return new P(t.phys.pos.x,t.visY,t.phys.pos.z)}refreshCamPos(){const t=this.viewCar;this.camPos.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.spectating&&t!==this.lastViewCar&&(this.lastViewCar=t,this.cameraRig.snap(this.camPos,t.phys.yaw))}get viewCar(){return this.spectating?((!this.spectateTarget||this.spectateTarget.finished||this.spectateTarget.retired)&&(this.spectateTarget=this.pickSpectate()),this.spectateTarget??this.player):this.player}startSpectate(){this.spectating=!0,this.spectateTarget=this.pickSpectate();const t=this.spectateTarget??this.player;this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}pickSpectate(){return this.cars.filter(e=>!e.finished&&!e.retired).sort((e,n)=>e.position-n.position)[0]??null}get fieldDone(){return this.finishTimer>Vx?!0:this.cars.every(t=>t.finished||t.retired)}liveSummary(){return{running:this.cars.filter(t=>!t.finished&&!t.retired).length,total:this.cars.length}}takeResult(t=!1){this.resultSent=!0,this.spectating=!1;const e=this.cars.some(n=>!n.finished&&!n.retired);if(t)for(const n of this.cars)!n.finished&&!n.retired&&(n.retired=!0);return this.buildResult(!0,t&&e)}cruiseFinished(t,e){if(t.retired)return;const n=this.resolver.resolve(t.phys.pos,t.hint);t.hint=n.index,t.lateral=n.lateral;const i=Math.round((8+t.phys.speed*.4)/this.path.spacing),a=this.path.offsetPoint(this.path.wrap(n.index+i),0),r=Math.atan2(a.x-t.phys.pos.x,a.z-t.phys.pos.z),o=zo(r-t.phys.yaw),l=Se.clamp(o*2-t.phys.yawRate*.6,-1,1),c=13,d={throttle:t.phys.speed<c-1?.45:0,brake:t.phys.speed>c+3?.4:0,steer:l,ers:!1,handbrake:!1};t.phys.step(d,n,e),t.phys.limitSpeed(c+4),this.handleWalls(t,e),t.index=n.index,t.visX=t.phys.pos.x,t.visZ=t.phys.pos.z;const h=this.path.nearest(t.phys.pos,n.index),u=this.path.sample(h.index).pos.y+this.path.bankHeight(h.index,h.lateral);t.visY+=(u-t.visY)*Math.min(1,e*12),t.visual.group.position.set(t.visX,t.visY,t.visZ),t.visual.group.rotation.order="YXZ",t.visual.group.rotation.set(0,t.phys.yaw,-this.path.bankAngleAt(h.index));const p=t.phys.wheelDistance/.37;for(const g of t.visual.wheelSpins)g.rotation.x=p;for(const g of t.visual.frontSteer)g.rotation.y=t.phys.steerSmooth*.42}makeCar(t){const e=Da(t.livery);e.group.position.set(t.slot.pos.x,t.slot.pos.y,t.slot.pos.z),e.group.rotation.y=t.slot.yaw,this.scene.add(e.group);const n=new mx(t.maxSpeed,t.power);n.reset(t.slot.pos,t.slot.yaw);const i=this.path.nearest(t.slot.pos,t.slot.index).lateral;return{id:this.cars.length,isPlayer:t.isPlayer,name:t.name,team:t.team,number:t.number,color:t.livery.primary,visual:e,phys:n,ai:t.isPlayer?null:new _x(t.skill,this.cars.length,i),hint:t.slot.index,index:t.slot.index,lateral:0,crossings:0,lapStart:0,lastLap:null,bestLap:null,sectors:[null,null,null],finished:!1,finishTime:0,position:this.cars.length+1,progress:-1+t.slot.index/this.path.count,history:[{t:0,progress:-1+t.slot.index/this.path.count}],offTrack:!1,wrongWay:0,shake:0,stuck:0,startDelay:0,visX:t.slot.pos.x,visY:t.slot.pos.y,visZ:t.slot.pos.z,lapTrace:[],traceClock:0,lapTimes:[],sectorBest:[null,null,null],sectorWorst:[null,null,null],gridPosition:t.gridPosition,pitHistory:[],stints:[{tyre:t.tyre,fromLap:1,toLap:null}],penaltyLog:[],tyre:t.tyre,nextTyre:this.theme.wet?"inter":t.tyre==="medium"?"soft":"medium",pitBox:t.pitBox,pitSlot:t.pitSlot,tyreWear:0,stops:0,pitService:0,pitPhase:"none",pitRequest:!1,pitExit:!1,pitLap:t.pitLap,penalty:0,offTimer:0,limitsCooldown:0,incident:0,recoveries:0,retired:!1,damage:0,restartPending:!1,offProgress:null,yellowTime:0,yellowPenalised:!1,giveBack:null,lastPlace:0}}applyStartLights(){this.circuit.startLights.forEach((t,e)=>{t.mat.color.setHex(e<this.lightsOn?16720944:3804434)})}update(t,e){if(this.briefing){this.refreshCamPos(),this.cameraRig.update(Math.min(t,.05),this.camPos,this.player.phys.yaw,0,0,null);return}e.consume("KeyC")&&this.cameraRig.cycle(),this.phase==="racing"&&e.consume("KeyR")&&this.resetPlayer(),e.consume("KeyT")&&(this.showTiming=!this.showTiming),(this.phase==="racing"||this.phase==="suspended")&&(e.consume("Digit1")?this.player.nextTyre="soft":e.consume("Digit2")?this.player.nextTyre="medium":e.consume("Digit3")?this.player.nextTyre="hard":e.consume("Digit4")?this.player.nextTyre="inter":e.consume("Digit5")&&(this.player.nextTyre="wet"));const n=Math.min(t,.05);this.acc+=n;const i=1/120;let a=0;for(;this.acc>=i&&a<8;)this.step(i,e),this.acc-=i,a++;this.refreshCamPos();const r=this.viewCar;this.cameraRig.update(n,this.camPos,r.phys.yaw,r.phys.speed,r.shake,null),this.player.shake=Math.max(0,this.player.shake-n*1.6),this.updateGhost(),this.updatePitMarker(),this.updateAudio(e),this.rain&&this.rain.update(n,this.cameraRig.camera)}updatePitMarker(){const t=this.circuit.pitMarker,e=this.phase==="racing"&&this.playerInPit&&!this.player.pitExit&&this.player.pitService<=0;t.visible=e,e&&t.scale.setScalar(1+.05*Math.sin(this.time*6))}updateAudio(t){const e=Ve(),n=this.player;n.phys.gear!==this.lastGear&&(e.shift(n.phys.gear>this.lastGear),this.lastGear=n.phys.gear);const i=Math.min(1,n.phys.speed/n.phys.maxSpeed),a=t.handbrake&&n.phys.speed>4?.65:0;e.update({speed:n.phys.speed,maxSpeed:n.phys.maxSpeed,gear:n.phys.gear,throttle:this.phase==="racing"?t.throttle:0,brake:t.brake,boost:n.phys.boostActive,slip:Math.min(1,Math.abs(n.phys.steerSmooth)*i*1.7+a),offTrack:n.offTrack}),this.playerInPit!==this.wasInPit&&(e.limiter(this.playerInPit),this.wasInPit=this.playerInPit)}step(t,e){if(this.phase==="countdown"){this.countdown=Math.max(0,this.countdown-t);const n=4.2-this.countdown,i=this.lightsOn;if(this.lightsOn=Math.min(5,Math.floor(n/.7)),this.applyStartLights(),this.lightsOn>i&&Ve().countdown(!1),this.countdown<=0){const a=this.resuming;this.resuming=!1,this.phase="racing",this.lightsOn=0,this.applyStartLights(),Ve().countdown(!0);for(const r of this.cars)r.startDelay=0,r.stuck=0,r.lapStart=a?this.time:0;a?(this.control.onRestarted(),this.message="GREEN FLAG · RACE RESUMED",this.messageTimer=4):this.time=0}return}if(this.phase==="finished"&&(this.finishTimer+=t,!this.finishNoticeSent&&this.finishTimer>=Hx&&(this.finishNoticeSent=!0,this.onPlayerFinished(this.buildResult(!1)))),!this.resultSent){if(this.phase==="suspended"){this.tickSuspension(t);return}if(this.time+=t,this.messageTimer=Math.max(0,this.messageTimer-t),this.messageTimer<=0&&(this.message=""),this.updateSafetyCar(t),this.updateProgresses(),this.historyClock+=t,this.historyClock>=.4){this.historyClock=0;for(const n of this.cars)n.history.push({t:this.time,progress:n.progress}),n.history.length>900&&n.history.shift()}for(const n of this.cars){if(n.startDelay>0){n.startDelay=Math.max(0,n.startDelay-t);continue}if(n.finished){this.phase==="finished"&&!n.retired&&this.cruiseFinished(n,t);continue}const i=this.resolver.resolve(n.phys.pos,n.hint);n.hint=i.index,n.lateral=i.lateral;const a=this.airFor(n);n.phys.draft=a.tow,n.phys.dirtyAir=a.dirty,!this.theme.wet&&!this.control.neutralised&&this.inDrsZone(i.index)&&this.cars.some(l=>{if(l===n||l.finished)return!1;const c=this.path.distTo(n.index,l.index);return c>0&&c<Math.max(8,n.phys.speed*1.1)})&&(n.phys.draft=Math.max(n.phys.draft,1));const r=this.controlCapFor(n,i.index);if(n.pitService>0)this.tickPitService(n,t);else{!n.isPlayer&&n.pitRequest===!1&&n.stops===0&&this.aiWantsPit(n)&&(n.pitRequest=!0,n.nextTyre=this.aiNextTyre(n)),n.isPlayer&&!n.pitRequest&&n.pitPhase==="none"&&!n.pitExit&&i.onPitLane&&i.lateral>this.circuit.pitLane.inner+.6&&-Na(i.index,this.path.count,n.pitBox)*this.path.spacing>-Wc&&(n.pitRequest=!0);const o=fx({pit:this.circuit.pitLane,count:this.path.count,spacing:this.path.spacing,index:i.index,speed:n.phys.speed,onLane:i.onPitLane,box:n.pitBox,bayMetres:this.bayHalf*this.path.spacing,state:n});let l;n.isPlayer?(l={throttle:e.throttle,brake:e.brake,steer:Math.max(-1,Math.min(1,e.steer*this.steerSensitivity)),ers:e.ers,handbrake:e.handbrake},this.difficulty==="rookie"&&this.applyRookieAssist(n,i.index,l),o.offset!==null&&this.pitSteerAssist(n,i,o.offset,l)):l=n.ai.update({path:this.path,phys:n.phys,index:n.index,lateral:i.lateral,progress:n.progress,playerProgress:this.player.progress,grip:this.tyreGripOf(n)*(this.theme.wet?.8:1),pit:this.aiPitTarget(o),speedLimit:r,noOvertake:!this.control.overtakingAllowed(i.index,this.path.count),launch:this.time<2.2,cars:this.cars.filter(f=>f.id!==n.id).map(f=>({progress:f.progress,lateral:f.lateral,speed:f.phys.speed}))},this.difficulty,t),this.time<1.2&&(l.throttle*=Math.min(1,.42+this.time*.55));const c=this.control.busy&&n.phys.speed>r,d=n.isPlayer&&this.penaltiesEnabled&&!this.control.neutralised;c&&!d&&(l.throttle=0,l.brake=Math.max(l.brake,Math.min(1,(n.phys.speed-r)/7+.2))),n.isPlayer&&this.policeYellow(n,c&&d,t),this.control.isBlue(n.id)&&n.phys.speed>14&&(l.throttle=Math.min(l.throttle,.7));const h=this.control.scPhase;(this.scActive&&h!=="in-lap"||h==="ending"&&n!==this.restartLeader)&&this.holdBehindSafetyCar(n,l);const u=n.isPlayer&&this.difficulty==="rookie"?1.06:1,p=this.tyreGripOf(n),g=n.phys.step(l,{...i,grip:Math.min(1.12,i.grip*u*p)},t),v=n.phys.topSpeed*_v(Te[n.tyre],n.tyreWear);n.phys.speed>v&&n.phys.limitSpeed(v),this.applyPitLimit(n,i),o.cap!==null&&n.phys.limitSpeed(o.cap),this.wearTyres(n,t),o.hold&&this.beginPitService(n,i),n.isPlayer&&(this.playerInPit=i.onPitLane,this.playerAtBox=i.onPitLane&&n.pitRequest&&this.atPitBox(n,i.index),n.pitExit&&!Tn(this.circuit.pitLane,i.index,this.path.count)&&(n.pitExit=!1)),this.handleWalls(n,t),this.trackCar(n,i.index,g),n.offTrack=g.offTrack,n.isPlayer&&this.applyTrackLimits(n,t),n.shake=Math.max(n.shake,g.wall?1:0,g.offTrack?.5:g.kerb?.28:0),n.phys.damage>=1&&this.retire(n),n.isPlayer||(this.tickReliability(n,t),n.phys.speed<1.2&&!n.finished&&!i.onPitLane&&this.time>4?n.stuck+=t*(this.queueHeld.get(n.id)??1):n.stuck=0,n.stuck>4&&(n.recoveries++,n.stuck=0,n.recoveries>=3||n.phys.damage>.85?this.retire(n):this.recoverCar(n)))}}this.resolveCarCollisions(),this.updateControl(t);for(const n of this.cars){if(n.retired)continue;const i=this.path.sample(n.index);n.phys.vel.x*i.tangent.x+n.phys.vel.z*i.tangent.z<-2&&n.phys.speed>3?n.wrongWay+=t:n.wrongWay=Math.max(0,n.wrongWay-t*3),n.visX=n.phys.pos.x,n.visZ=n.phys.pos.z;const r=this.path.nearest(n.phys.pos,n.index),l=this.path.sample(r.index).pos.y+this.path.bankHeight(r.index,r.lateral);n.visY+=(l-n.visY)*Math.min(1,t*20),n.visual.group.position.set(n.visX,n.visY,n.visZ),n.visual.group.rotation.order="YXZ",n.visual.group.rotation.set(0,n.phys.yaw,-this.path.bankAngleAt(r.index));const c=n.phys.wheelDistance/.37;for(const d of n.visual.wheelSpins)d.rotation.x=c;for(const d of n.visual.frontSteer)d.rotation.y=n.phys.steerSmooth*.42}this.timingClock+=t,this.timingClock>=2&&(this.timingClock=0,this.refreshTiming()),this.recordGhostTrace(t)}}inDrsZone(t){const e=this.path.count;for(const n of this.path.drsZones){const i=(n.end-n.start+e)%e;if((t-n.start+e)%e<=i)return!0}return!1}airFor(t){if(t.phys.speed<ih)return{tow:0,dirty:0};let e=0,n=0;for(const i of this.cars){if(i===t||i.finished||i.phys.speed<ih)continue;const a=this.path.distTo(t.index,i.index);if(a<1||a>nh)continue;const r=Math.abs(i.lateral-t.lateral);if(!(r>5)){if(a>=2.5){const o=(1-(a-2.5)/(nh-2.5))*Math.max(.25,1-r/5);e=Math.max(e,o)}if(a<9&&r<3.4){const o=(1-a/9)*(1-r/3.4)*1.15;n=Math.max(n,o)}}}return{tow:Math.min(1,e),dirty:Math.min(1,n)}}wearTyres(t,e){const n=Te[t.tyre],i=Math.min(1,t.phys.speed/t.phys.maxSpeed),a=Math.abs(t.phys.steerSmooth)*i,r=.0035*n.wearRate*(.6+a*2.2+i*.5);t.tyreWear=Math.min(1,t.tyreWear+r*e)}aiWantsPit(t){if(t.isPlayer||t.stops>0||Tn(this.circuit.pitLane,t.index,this.path.count))return!1;const e=Math.max(0,t.crossings-1);if(e>=this.totalLaps-1)return!1;const n=this.totalLaps-e;return e+1>=t.pitLap||t.tyreWear>.82&&n>=3}aiPitTarget(t){return t.cap===null&&t.offset===null?null:{offset:t.offset??void 0,targetSpeed:t.cap??ri}}pitApproach(){const t=this.player;if(t.finished||t.retired)return"";const e=this.path.count,a=((this.circuit.pitLane.entry-t.index)%e+e)%e*this.path.spacing,r=t.tyreWear>.72;return a>150?r&&!t.pitExit&&this.totalLaps>1?`PIT WINDOW OPEN · TYRES ${Math.round(t.tyreWear*100)}% WORN · 1-5 SELECTS TYRE`:"":r?`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT · PIT WINDOW OPEN`:`PIT ENTRY IN ${Math.round(a)} M · KEEP RIGHT`}applyPitLimit(t,e){e.onPitLane&&(e.lateral<this.circuit.pitLane.inner-.1||t.phys.speed>ri&&t.phys.limitSpeed(ri))}get bayHalf(){return Math.max(3,Math.round(Wc/this.path.spacing))}atPitBox(t,e){return Math.abs(Na(e,this.path.count,t.pitBox))<=this.bayHalf}pitSteerAssist(t,e,n,i){const a=Math.round((6+t.phys.speed*.3)/this.path.spacing),r=this.path.offsetPoint(this.path.wrap(e.index+a),n),o=Math.atan2(r.x-t.phys.pos.x,r.z-t.phys.pos.z),l=zo(o-t.phys.yaw),c=Se.clamp(l*2.2-t.phys.yawRate*.5,-1,1);i.steer=Se.clamp(i.steer*.28+c*.72,-1,1)}beginPitService(t,e){t.pitService>0||!this.atPitBox(t,e.index)||t.phys.speed>2.2||(t.phys.halt(),t.pitService=Gc,t.pitPhase="service",t.pitRequest=!1,t.isPlayer&&Ve().pitStop())}tickPitService(t,e){if(t.phys.halt(),t.pitService=Math.max(0,t.pitService-e),t.pitService>0)return;const n=t.tyre,i=t.nextTyre,a=Math.min(this.totalLaps,Math.max(1,t.crossings));t.tyre=i,t.tyreWear=0,t.stops++,t.pitHistory.push({lap:a,from:n,to:i,serviceTime:Gc,raceTime:this.time});const r=t.stints[t.stints.length-1];r&&(r.toLap=a),t.stints.push({tyre:i,fromLap:a,toLap:null}),t.pitExit=!0,t.pitPhase="out",t.isPlayer?Ve().pitDone():t.nextTyre=this.aiNextTyre(t)}aiNextTyre(t){if(this.theme.wet)return"inter";const e=this.totalLaps-Math.max(0,t.crossings-1);return e>=4?"hard":e>=2?"medium":"soft"}tyreGripOf(t){const e=Te[t.tyre];return xv(e,t.tyreWear)*vv(e,this.theme.wet)}applyRookieAssist(t,e,n){let i=0;for(let a=1;a<=10;a++){const r=this.path.sample(e+Math.round(a*12/this.path.spacing));i=Math.max(i,Math.abs(r.curvature))}if(i>.004){const a=Math.sqrt(22/i);t.phys.speed>a*1.08&&(n.brake=Math.max(n.brake,.22),n.throttle=0)}t.offTrack&&(n.throttle=Math.min(n.throttle,.75))}handleWalls(t,e){const n=this.path.nearest(t.phys.pos,t.hint),i=this.resolver.barrierOffsetAt(n.index)-qr,a=Math.abs(n.lateral),r=this.path.sample(n.index),o=Math.sign(n.lateral)||1,l=a-i;if(l>0){t.phys.pos.x-=r.right.x*o*l,t.phys.pos.z-=r.right.z*o*l;const c=t.phys.vel.x*r.right.x+t.phys.vel.z*r.right.z;if(c*o>0){t.phys.vel.x-=r.right.x*c*1.25,t.phys.vel.z-=r.right.z*c*1.25;const d=Math.max(.45,1-(.3+Math.abs(c)*1.2)*e);t.phys.vel.multiplyScalar(d);const h=Math.abs(c);if(h>6){t.phys.addDamage(Math.max(0,h-6)/240);const u=r.right.x+r.right.z>=0?1:-1;t.phys.yawRate=Se.clamp(t.phys.yawRate+u*Math.min(.5,h*.02),-2.4,2.4)}t.shake=Math.min(1,t.shake+(t.isPlayer?Math.min(1,.35+Math.abs(c)*.14):.35)),t.isPlayer&&Ve().impact(.35+Math.abs(c)*.14),h>9&&this.control.notifyCollision(h,n.index)}}this.handlePitWall(t,n,e)}handlePitWall(t,e,n){const i=this.circuit.pitLane;if(!Kh(i,e.index,this.path.count))return;const a=e.lateral-i.inner;if(Math.abs(a)>=qr)return;const r=this.path.sample(e.index),o=a>=0?1:-1,l=i.inner+o*qr-e.lateral;t.phys.pos.x+=r.right.x*l,t.phys.pos.z+=r.right.z*l;const c=t.phys.vel.x*r.right.x+t.phys.vel.z*r.right.z;if(c*o<0){t.phys.vel.x-=r.right.x*c*1.15,t.phys.vel.z-=r.right.z*c*1.15;const d=Math.max(.5,1-(.25+Math.abs(c)*1.1)*n);t.phys.vel.multiplyScalar(d),t.shake=Math.min(1,t.shake+(t.isPlayer?.35:.25)),t.isPlayer&&Ve().impact(.3+Math.abs(c)*.12)}}carCircles(t){const e=Math.sin(t.phys.yaw)*1.35,n=Math.cos(t.phys.yaw)*1.35;return[{x:t.phys.pos.x+e,z:t.phys.pos.z+n},{x:t.phys.pos.x-e,z:t.phys.pos.z-n}]}applyTrackLimits(t,e){Ov(t,this.penaltiesEnabled,this.phase==="racing",t.offTrack,t.phys.speed,t.progress,t.position,e)&&(t.penalty+=5,t.penaltyLog.push({reason:"TRACK LIMITS · GAINED ADVANTAGE",seconds:5}),t.limitsCooldown=3,this.message=`${t.name} · 5s PENALTY · GAINED ADVANTAGE`,this.messageTimer=4)}gapAhead(t,e){const n=this.path.count;let i=(e-t+n)%n;return i>n/2&&(i-=n),i*this.path.spacing}leader(){let t=this.player;for(const e of this.cars)e.finished||e.progress>t.progress&&(t=e);return t}updateControl(t){for(const e of this.cars){if(e.finished){this.control.setBlue(e.id,!1);continue}let n=!1;for(const i of this.cars){if(i===e||i.finished||i.progress-e.progress<.9)continue;const a=this.gapAhead(e.index,i.index);if(a>-320&&a<-2){n=!0;break}}this.control.setBlue(e.id,n)}this.control.update(t,this.cars.map(e=>({id:e.id,index:e.index,speed:e.phys.speed,progress:e.progress,offTrack:e.offTrack,onTrack:!e.offTrack,inPit:e.isPlayer?this.playerInPit:Tn(this.circuit.pitLane,e.index,this.path.count),retired:e.retired,finished:e.finished,damage:e.phys.damage})),{count:this.path.count,lapsLeft:this.totalLaps-Math.max(0,this.player.crossings-1),racing:this.phase==="racing",raceTime:this.time,spacing:this.path.spacing,queueFormed:this.queueFormed()});for(const e of this.control.takeEvents())e==="green"||e==="sc-ended"||(e.kind==="red-flag"?(this.message="RED FLAG · SLOW DOWN · RETURN TO PIT LANE",this.messageTimer=6,Ve().impact(.4)):e.kind==="vsc"&&(this.message=e.on?"VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT":"VSC ENDED · GREEN",this.messageTimer=4));this.control.redSlowDone&&this.suspendRace(),!this.control.neutralised&&this.queueHeld.size&&this.queueHeld.clear(),this.policeOvertake(t)}controlCapFor(t,e){const n=t.phys.maxSpeed;return this.control.scPhase==="ending"&&t===this.restartLeader?(this.path.count-e)*this.path.spacing>260?n*.5:n:this.control.speedFactorAt(e,this.path.count)*n}queueFormed(){if(!this.scActive)return!1;const t=this.leader(),e=this.cars.filter(r=>!r.retired&&!r.finished&&r.progress>t.progress-.9&&!Tn(this.circuit.pitLane,r.index,this.path.count)).sort((r,o)=>o.progress-r.progress);let n=this.scIndex,i=95,a=0;for(const r of e){if(r.offTrack||r.phys.speed<2)continue;const o=this.gapAhead(r.index,n);if(o>i||o<-12){a++;continue}n=r.index,i=70}return a<=1}policeYellow(t,e,n){if(!e||this.phase!=="racing"){t.yellowTime=0,this.control.zoneAt(t.index,this.path.count)||(t.yellowPenalised=!1);return}t.yellowTime+=n,t.yellowTime>.4&&this.messageTimer<1&&(this.message="YELLOW FLAG · LIFT",this.messageTimer=1.2),t.yellowTime>1.6&&!t.yellowPenalised&&(t.yellowPenalised=!0,t.penalty+=5,t.penaltyLog.push({reason:"YELLOW FLAG · SPEEDING",seconds:5}),this.message=`${t.name} · 5s PENALTY · IGNORED YELLOW FLAG`,this.messageTimer=4)}policeOvertake(t){const e=this.player;if(!this.penaltiesEnabled||this.phase!=="racing"||e.finished){e.giveBack=null,e.lastPlace=e.position;return}if(e.giveBack)e.giveBack.timer-=t,e.position>=e.giveBack.place?(e.giveBack=null,this.message="POSITION RETURNED",this.messageTimer=2.5):e.giveBack.timer<=0&&(e.giveBack=null,e.penalty+=5,e.penaltyLog.push({reason:"OVERTAKING UNDER FLAG",seconds:5}),this.message=`${e.name} · 5s PENALTY · OVERTAKING UNDER FLAG`,this.messageTimer=4);else if(e.lastPlace>0&&e.position<e.lastPlace&&!this.control.overtakingAllowed(e.index,this.path.count)){const n=this.cars.find(a=>a.position===e.position+1);!n||n.retired||n.finished||n.phys.speed<6||Tn(this.circuit.pitLane,n.index,this.path.count)||this.playerInPit||(e.giveBack={place:e.lastPlace,timer:8},this.message="NO OVERTAKING · GIVE THE POSITION BACK",this.messageTimer=5)}e.lastPlace=e.position}updateSafetyCar(t){const e=this.control;if(!this.scActive&&e.scPhase==="deploying"){const l=this.leader();this.scIndexF=l.index+Math.round(55/this.path.spacing),this.scIndex=this.path.wrap(Math.round(this.scIndexF)),this.scSpeed=Math.max(10,l.phys.speed*.45),this.scActive=!0,this.scLaneTimer=0,this.scVisual&&(this.scVisual.group.visible=!0),this.message="SAFETY CAR DEPLOYED · NO OVERTAKING",this.messageTimer=5}if(e.scPhase==="ending"){const l=this.leader();this.restartLeader=l;const c=this.path.count,d=this.endingPrev>=0&&this.endingPrev-l.index>c/2;this.endingPrev=l.index,(d||e.scTimer>45)&&(this.endSafetyCar(),this.message="GREEN FLAG · RACING",this.messageTimer=3);return}if(!this.scActive)return;let n=0;for(let l=1;l<=12;l++){const c=this.path.sample(this.scIndex+Math.round(l*8/this.path.spacing));n=Math.max(n,Math.abs(c.curvature))}const i=n>.002?Math.sqrt(15/n):99,a=e.scPhase==="in-lap"?Se.clamp(i,14,42):Se.clamp(i,12,28);this.scSpeed=Math.max(0,this.scSpeed+Math.max(-7*t,Math.min(3*t,a-this.scSpeed))),this.scIndexF+=this.scSpeed*t/this.path.spacing;const r=this.path.count;this.scIndexF=(this.scIndexF%r+r)%r,this.scIndex=this.path.wrap(Math.round(this.scIndexF));const o=this.path.sample(this.scIndex);if(this.scVisual){const l=this.scVisual.group;l.position.set(o.pos.x,o.pos.y+.02,o.pos.z),l.rotation.order="YXZ",l.rotation.set(0,Math.atan2(o.tangent.x,o.tangent.z),-this.path.bankAngleAt(this.scIndex));for(const c of this.scVisual.wheelSpins)c.rotation.x+=this.scSpeed*t/.37}if(e.scPhase==="deploying"&&e.scTimer>2.5&&e.markLeading(),e.scPhase==="in-lap"){this.scLaneTimer+=t;const l=this.gapAhead(this.scIndex,this.circuit.pitLane.entry);(this.scLaneTimer>.5&&l<=0&&l>-90||this.scLaneTimer>70)&&(this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.endingPrev=-1,e.scPulledIn(),this.message="SAFETY CAR IN · GREEN AT THE LINE",this.messageTimer=5)}}endSafetyCar(){this.scActive=!1,this.scIndexF=0,this.endingPrev=-1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scEnded()}holdBehindSafetyCar(t,e){const n=this.control.scPhase==="ending";if(t.offTrack){this.queueHeld.delete(t.id);return}let i=1/0,a=99;if(this.scActive){const l=this.gapAhead(t.index,this.scIndex);l>-8&&l<160&&(i=l)}for(const l of this.cars){if(l===t||l.finished||l.retired||l.offTrack||Math.abs(l.lateral-t.lateral)>5.5)continue;const c=this.gapAhead(t.index,l.index);c>1.5&&c<i&&(i=c,a=l.phys.speed)}if(!Number.isFinite(i))return;const r=t.phys.speed;i<22&&r<4?this.queueHeld.set(t.id,a>1.5?0:.35):this.queueHeld.delete(t.id);const o=n?7+r*.28:10+r*.5;if(i<o){const l=1-Math.max(0,i)/o;i<o*.55&&r>3?(e.throttle=0,e.brake=Math.max(e.brake,Math.min(1,.1+l*.95))):e.throttle=Math.min(e.throttle,.5)}i<3&&r>this.scSpeed+2&&!n&&t.phys.limitSpeed(Math.max(this.scSpeed,r-.07))}suspendRace(){if(this.phase==="racing"){this.phase="suspended",this.suspendedFor=0,this.resuming=!1,this.scActive=!1,this.restartLeader=null,this.scVisual&&(this.scVisual.group.visible=!1),this.control.scPhase="none",this.control.onRedStopped();for(const t of this.cars)if(!t.finished){if(!t.isPlayer&&t.phys.damage>.7){this.retire(t);continue}t.phys.halt(),t.phys.steerSmooth=0,t.stuck=0,t.incident=0,t.pitService=0,t.pitPhase="none",t.pitRequest=!1,t.giveBack=null,t.phys.damage*=.25}this.playerInPit=!1,this.playerAtBox=!1,this.message="RED FLAG · RACE SUSPENDED · PICK YOUR TYRES (1-5)",this.messageTimer=8,Ve().impact(.6)}}tickSuspension(t){this.suspendedFor+=t;for(const e of this.cars)e.finished||e.phys.halt();this.suspendedFor>sh&&!this.resuming&&this.gridRestart()}gridRestart(){const t=this.cars.filter(n=>!n.retired&&!n.finished).sort((n,i)=>i.progress-n.progress),e=Ho(this.path,10);t.forEach((n,i)=>{const a=e[Math.min(i,e.length-1)];n.phys.reset(a.pos,a.yaw),n.hint=a.index,n.index=a.index,n.lateral=0,n.crossings=Math.max(1,n.crossings),n.restartPending=!0,n.lapStart=this.time,n.sectors=[null,null,null],n.lapTrace=[],n.history=[{t:this.time,progress:n.progress}],n.pitService=0,n.pitExit=!1,n.pitPhase="none",n.pitRequest=!1,n.stuck=0,n.incident=0,n.offTimer=0,n.offProgress=null,n.giveBack=null,n.lastPlace=0,n.yellowTime=0,n.yellowPenalised=!1,n.tyre=n.isPlayer?n.nextTyre:this.aiNextTyre(n),n.tyreWear=0,n.isPlayer||(n.nextTyre=this.aiNextTyre(n),n.pitLap=1/0),n.visual.group.position.copy(a.pos),n.visual.group.rotation.set(0,a.yaw,0)}),this.playerInPit=!1,this.playerAtBox=!1,this.updatePositions(),this.refreshTiming(),this.refreshCamPos(),this.cameraRig.snap(this.camPosOf(this.player),this.player.phys.yaw),this.phase="countdown",this.resuming=!0,this.suspendedFor=0,this.countdown=4.2,this.lightsOn=0,this.applyStartLights(),this.message="RESTART · GRID FORMATION",this.messageTimer=4}tickReliability(t,e){if(this.phase!=="racing"||t.retired||!t.ai)return;const n=(1-t.ai.reliability)*.02*(1+t.phys.damage*6)*e;Math.random()<n&&(t.phys.addDamage(1),this.message=`${t.name} · MECHANICAL FAILURE`,this.messageTimer=4,this.control.forget(t.id))}retire(t){if(t.retired)return;t.retired=!0,t.finished=!0,t.finishTime=Number.POSITIVE_INFINITY,t.phys.vel.set(0,0,0),t.phys.speed=0,t.phys.yawRate=0;const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=e.lateral>=0?1:-1,a=this.path.halfWidth+3.4;t.phys.pos.set(n.pos.x+n.right.x*i*a,n.pos.y,n.pos.z+n.right.z*i*a),t.visual.group.position.set(t.phys.pos.x,t.visY,t.phys.pos.z),this.control.forget(t.id),this.message=t.isPlayer?"RETIRED · DNF":`${t.name} · RETIRED`,this.messageTimer=4,t.isPlayer&&(this.phase="finished",this.finishTimer=0,this.resultSent=!1,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1))}setPenalties(t){this.penaltiesEnabled=t,t||(this.player.offTimer=0)}setCollisions(t){this.collisionsEnabled=t}setSteerSensitivity(t){this.steerSensitivity=Math.max(.3,Math.min(2,t))}resolveCarCollisions(){if(!this.collisionsEnabled)return;const e=1.24*2;for(let n=0;n<this.cars.length;n++){const i=this.cars[n];if(i.finished)continue;const a=Tn(this.circuit.pitLane,i.index,this.path.count),r=this.carCircles(i);for(let o=n+1;o<this.cars.length;o++){const l=this.cars[o];if(l.finished)continue;const c=Tn(this.circuit.pitLane,l.index,this.path.count);if((a||c)&&(Math.abs(i.lateral-l.lateral)>2.2||i.pitService>0||l.pitService>0))continue;const d=6.6,h=l.phys.pos.x-i.phys.pos.x,u=l.phys.pos.z-i.phys.pos.z;if(h*h+u*u>d*d)continue;const p=this.carCircles(l);let g=0,v=0,f=0,m=0,y=0;for(const Y of r)for(const B of p){const Z=B.x-Y.x,q=B.z-Y.z,ft=Z*Z+q*q;if(ft<1e-6)continue;const ht=Math.sqrt(ft),yt=e-ht;yt>g&&(g=yt,v=Z/ht,f=q/ht,m=(Y.x+B.x)*.5,y=(Y.z+B.z)*.5)}if(g<=0)continue;const _=g*.5;i.phys.pos.x-=v*_,i.phys.pos.z-=f*_,l.phys.pos.x+=v*_,l.phys.pos.z+=f*_;const S=l.phys.vel.x-i.phys.vel.x,R=l.phys.vel.z-i.phys.vel.z,w=S*v+R*f;if(w>=0)continue;const T=-w,L=(1+.1)*T/2,$=.18,x=(m-i.phys.pos.x)*$,E=(y-i.phys.pos.z)*$,O=(m-l.phys.pos.x)*$,I=(y-l.phys.pos.z)*$;i.phys.applyImpulse(-v*L,-f*L,x,E),l.phys.applyImpulse(v*L,f*L,O,I);const V=Math.max(0,T-6)**2/4e3;i.phys.addDamage(V),l.phys.addDamage(V),T>6&&(i.shake=Math.min(1,T/22),l.shake=Math.min(1,T/22),(i.isPlayer||l.isPlayer)&&(this.player.shake=Math.min(1,.3+T/18),Ve().impact(Math.min(1,.2+T/20))),this.control.notifyCollision(T,i.index))}}}trackCar(t,e,n){const i=this.path.count,a=t.index,r=e,o=Pv(a,r,i);if(t.progress+=o.signed*this.path.spacing/this.path.length,o.crossedLine){if(t.restartPending)t.restartPending=!1,t.lapStart=this.time;else{if(t.crossings++,t.crossings>1){const c=this.time-t.lapStart;t.lastLap=c,t.lapTimes.push(c),(!t.bestLap||c<t.bestLap)&&(t.bestLap=c);const d=t.sectors[1]!=null?Math.max(0,c-t.sectors[1]):c;this.recordSector(t,2,d),t.isPlayer&&this.onPlayerLap(c,t)}t.lapStart=this.time,Iv(t.crossings,this.totalLaps)&&(t.finished=!0,t.finishTime=this.time+t.penalty,t.isPlayer&&(this.phase="finished",this.finishTimer=0,t.visual.group.visible=!0,this.control.finish(),this.scActive=!1,this.scVisual&&(this.scVisual.group.visible=!1),this.message="CHEQUERED FLAG",this.messageTimer=6))}t.sectors=[null,null,null],t.lapTrace=[],t.traceClock=0}for(let c=0;c<2;c++)if(o.crossedSectors[c]){const d=this.time-t.lapStart,h=d-(c>0?t.sectors[c-1]??0:0);t.sectors[c]=d,h>0&&this.recordSector(t,c,h)}t.index=r,this.updatePositions()}recordSector(t,e,n){if(!Number.isFinite(n)||n<=0)return;const i=t.sectorBest[e];(i==null||n<i)&&(t.sectorBest[e]=n);const a=t.sectorWorst[e];(a==null||n>a)&&(t.sectorWorst[e]=n);const r=this.sessionSectorBest[e];(r==null||n<r)&&(this.sessionSectorBest[e]=n)}onPlayerLap(t,e){if(this.mode==="time"){const n=this.ghostTimeMs;(!n||t*1e3<n)&&e.lapTrace.length>8&&(J0(this.trackId,e.lapTrace),this.ghostTimeMs=t*1e3,this.storedGhostFrames=e.lapTrace)}e.sectors[2]=t}recordGhostTrace(t){if(this.mode!=="time"||this.phase!=="racing")return;const e=this.player;if(e.finished||(e.traceClock+=t,e.traceClock<.04))return;e.traceClock=0;const n=this.path.sample(e.index);e.lapTrace.push({t:this.time-e.lapStart,x:e.phys.pos.x,y:n.pos.y,z:e.phys.pos.z,yaw:e.phys.yaw}),e.lapTrace.length>4e3&&e.lapTrace.shift()}updateGhost(){if(!this.ghostVisual)return;const t=this.storedGhostFrames;if(!t||t.length<2||this.phase!=="racing"){this.ghostVisual.group.visible=!1;return}const e=this.time-this.player.lapStart;if(e>t[t.length-1].t+.1){this.ghostVisual.group.visible=!1;return}let n=0,i=t.length-1;for(;n<i-1;){const c=n+i>>1;t[c].t<=e?n=c:i=c}const a=t[n],r=t[i],o=Math.max(0,Math.min(1,(e-a.t)/Math.max(.001,r.t-a.t)));let l=r.yaw-a.yaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.ghostVisual.group.position.set(a.x+(r.x-a.x)*o,a.y+(r.y-a.y)*o,a.z+(r.z-a.z)*o),this.ghostVisual.group.rotation.y=a.yaw+l*o,this.ghostVisual.group.visible=!0}updateProgresses(){this.updatePositions()}updatePositions(){[...this.cars].sort((e,n)=>e.retired&&n.retired?n.progress-e.progress:e.retired?1:n.retired?-1:e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress).forEach((e,n)=>{e.position=n+1})}resetPlayer(){const t=this.player,e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=Se.clamp(e.lateral,-this.path.halfWidth*.6,this.path.halfWidth*.6),a=new P(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i);t.phys.reset(a,Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index,t.shake=0,this.cameraRig.snap(this.camPosOf(t),t.phys.yaw)}recoverCar(t){const e=this.path.nearest(t.phys.pos,t.hint),n=this.path.sample(e.index),i=Se.clamp(e.lateral,-this.path.halfWidth*.5,this.path.halfWidth*.5);t.phys.reset(new P(n.pos.x+n.right.x*i,n.pos.y,n.pos.z+n.right.z*i),Math.atan2(n.tangent.x,n.tangent.z)),t.hint=e.index,t.index=e.index}hudFlagState(){const t=this.control,e=this.spectating?this.viewCar:this.player;if(t.flag!=="yellow"&&t.flag!=="double-yellow")return{flag:t.flag,sector:1};if(t.neutralised)return{flag:t.flag,sector:t.zones[0]?.sector??1};const n=Math.round(300/this.path.spacing),i=t.zoneAt(e.index,this.path.count)??t.zoneAt(e.index+n,this.path.count);return i?{flag:i.level,sector:i.sector}:{flag:"green",sector:1}}getHudState(){const t=this.player,e=this.spectating?this.viewCar:t,n=this.hudFlagState(),i=e.bestLap??(this.ghostTimeMs?this.ghostTimeMs/1e3:null);return{position:e.position,total:this.cars.length,lap:Math.min(this.totalLaps,Math.max(1,e.crossings)),totalLaps:this.totalLaps,lapTime:this.phase==="countdown"?0:this.time-e.lapStart,bestLap:i,lastLap:e.lastLap,speed:e.phys.speed*3.6,gear:e.phys.gear,ers:e.phys.boost,boostActive:e.phys.boostActive,countdown:this.countdown,lightsOn:this.lightsOn,phase:this.phase,offTrack:e.offTrack,penalty:e.penalty,flag:n.flag,flagSector:n.sector,redCountdown:this.phase==="suspended"?Math.max(0,sh-this.suspendedFor):0,scActive:this.scActive,scPhase:this.control.scPhase,blueFlag:this.control.isBlue(e.id),raceMessage:this.message,limitsWarning:this.phase==="racing"&&e.offTrack&&e.offTimer>.9,tow:e.phys.draft,dirtyAir:e.phys.dirtyAir,wrongWay:e.wrongWay>.55,sectors:e.sectors,sectorSplits:[0,1,2].map(a=>{const r=e.sectors[a];if(r==null)return null;const o=a>0?e.sectors[a-1]:0;return o==null?null:Math.max(0,r-o)}),sectorBest:e.sectorBest.slice(),sessionSectorBest:this.sessionSectorBest.slice(),tyre:Te[e.tyre],nextTyre:Te[e.nextTyre],timing:this.timing,showTiming:this.showTiming,tyreWear:e.tyreWear,stops:e.stops,pitMessage:t.pitService>0?`FITTING ${Te[t.nextTyre].label} · ${t.pitService.toFixed(1)}`:this.playerAtBox?"STOP IN BOX":this.playerInPit?`PIT LANE · LIMITER ${Math.round(ri*3.6)}`:this.pitApproach(),pit:{inLane:this.playerInPit,atBox:this.playerAtBox,serving:t.pitService>0,box:t.pitSlot+1,toBox:this.playerInPit?Math.max(0,-Na(t.index,this.path.count,t.pitBox)*this.path.spacing):0},cars:this.cars.map(a=>({x:a.visX,z:a.visZ,yaw:a.phys.yaw,color:a.color,isPlayer:a.isPlayer||this.spectating&&a===e})),message:this.phase==="finished"?this.player.retired?"RETIRED · DNF":this.spectating?"SPECTATING · FIELD STILL RUNNING":"CHEQUERED FLAG":this.message||(this.mode==="time"?i?`GHOST ${cn(i)}`:"NO GHOST YET":this.mode==="qualifying"?"QUALIFYING · BEST LAP SETS THE GRID":"")}}buildQualifyingResult(){const t=this.player,e=zx({name:t.name,team:t.team,number:t.number,bestLap:t.bestLap},this.path.length,this.difficulty),n=t.lapTimes.slice(),i=e.map((r,o)=>({name:r.name,team:r.team,number:r.number,isPlayer:r.isPlayer,position:o+1,laps:r.isPlayer?n.length:this.totalLaps,bestLap:r.bestLap,totalTime:r.bestLap,finished:r.bestLap!=null,penalty:0,retired:!1,disqualified:!1,lapTimes:r.isPlayer?n:[],bestSectors:r.isPlayer?t.sectorBest.slice():[null,null,null],worstSectors:r.isPlayer?t.sectorWorst.slice():[null,null,null],gridPosition:o+1,positionsGained:0,pitStops:r.isPlayer?t.pitHistory.map(l=>({...l})):[],stints:r.isPlayer?t.stints.map(l=>({tyre:l.tyre,fromLap:l.fromLap,toLap:l.toLap??Math.max(1,n.length)})):[],penalties:r.isPlayer?t.penaltyLog.map(l=>({...l})):[]})),a=e[0]?.bestLap??null;return{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:i,bestLap:t.bestLap,fastestLap:a!=null?{name:e[0].name,time:a}:null,playerFinished:t.bestLap!=null,provisional:!1,earlyFinalized:!1}}buildResult(t=!0,e=!1){if(this.mode==="qualifying")return this.buildQualifyingResult();const n=this.cars.map(l=>({car:l,totalTime:l.retired?Number.POSITIVE_INFINITY:l.finished?l.finishTime:this.projectFinish(l)+l.penalty})).sort((l,c)=>l.car.retired!==c.car.retired?l.car.retired?1:-1:l.totalTime!==c.totalTime?l.totalTime-c.totalTime:c.car.progress-l.car.progress),i=new Map([...n].sort((l,c)=>{if(l.car.retired!==c.car.retired)return l.car.retired?1:-1;const d=l.totalTime-l.car.penalty,h=c.totalTime-c.car.penalty;return d!==h?d-h:c.car.progress-l.car.progress}).map(({car:l},c)=>[l,c+1])),a=n.map(({car:l,totalTime:c},d)=>({name:l.name,team:l.team,number:l.number,isPlayer:l.isPlayer,position:d+1,positionBeforePenalty:i.get(l)??d+1,laps:Math.max(0,l.crossings-1),bestLap:l.bestLap,totalTime:l.retired?null:c,finished:l.finished&&!l.retired,penalty:l.penalty,retired:l.retired,disqualified:!1,lapTimes:l.lapTimes.slice(),bestSectors:l.sectorBest.slice(),worstSectors:l.sectorWorst.slice(),gridPosition:l.gridPosition,positionsGained:l.gridPosition-(d+1),pitStops:l.pitHistory.map(h=>({...h})),stints:l.stints.map(h=>({tyre:h.tyre,fromLap:h.fromLap,toLap:h.toLap??Math.max(1,l.lapTimes.length)})),penalties:l.penaltyLog.map(h=>({...h}))}));let r=null;for(const l of this.cars)l.bestLap&&(!r||l.bestLap<r.time)&&(r={name:l.name,time:l.bestLap});const o=this.player;return t&&o.bestLap&&Z0(this.trackId,o.bestLap*1e3),{trackId:this.trackId,trackName:this.trackName,mode:this.mode,difficulty:this.difficulty,laps:this.totalLaps,standings:a,bestLap:o.bestLap,fastestLap:r,playerFinished:o.finished&&!o.retired,provisional:!t,earlyFinalized:e}}setPaused(t){Ve().setPaused(t)}setBriefing(t){this.briefing=t,this.acc=0,Ve().setPaused(t)}setStartTyre(t){this.phase==="countdown"&&(this.player.tyre=t,this.player.tyreWear=0,this.player.stints.length&&(this.player.stints[0].tyre=t))}projectFinish(t){const e=Math.max(0,this.totalLaps-t.progress)*this.path.length,n=t.lastLap?this.path.length/t.lastLap:Math.max(20,t.phys.speed);return this.time+e/Math.max(15,n)}gapTo(t,e){const n=(t.progress-e.progress)*this.path.length;if(n<=.5)return 0;const i=t.history;for(let r=i.length-1;r>0;r--){const o=i[r-1],l=i[r];if(o.progress<=e.progress&&e.progress<=l.progress){const c=(e.progress-o.progress)/Math.max(1e-9,l.progress-o.progress);return Math.max(0,this.time-(o.t+(l.t-o.t)*c))}}const a=t.lastLap?this.path.length/t.lastLap:Math.max(15,t.phys.speed);return n/Math.max(15,a)}refreshTiming(){const t=[...this.cars].sort((e,n)=>e.position-n.position);this.timing=t.map((e,n)=>{const i=n>0?t[n-1]:null;let a=null,r=0;if(i){const o=(i.progress-e.progress)*this.path.length;r=Math.max(0,Math.floor(o/this.path.length)),r||(a=this.gapTo(i,e))}return{position:e.position,name:e.name,number:e.number,isPlayer:e.isPlayer,gap:a,lapped:r,lastLap:e.lastLap,bestLap:e.bestLap,tyre:e.tyre,stops:e.stops,penalty:e.penalty,finishTime:e.finished&&!e.retired?e.finishTime:null}})}dispose(){Ve().setActive(!1),this.circuit.dispose();for(const t of this.cars)t.visual.dispose();this.ghostVisual?.dispose(),this.rain?.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose(),this.scene.clear()}setAspect(t){this.cameraRig.setAspect(t)}}function qx(s){switch(s){case"time":return"TIME TRIAL";case"championship":return"CHAMPIONSHIP";case"practice":return"PRACTICE";case"qualifying":return"QUALIFYING";default:return"QUICK RACE"}}class $x{renderer;input=new rv;ui;hud;garage;race=null;livery;settings;graphics;raceRules;difficulty;keybinds;audioSettings;controllerSettings;controlsOpen=!1;savedTracks;selectedTrack=Ti[0];setupTrack=Ti[0];setupMode="quick";champ=null;raceChampRound=null;paused=!1;resultsOpen=!1;briefingOpen=!1;finishOpen=!1;spectating=!1;liveClock=0;lastGridOrder=null;qualiTargetMode="quick";last=performance.now();constructor(){const t=document.querySelector("#game"),e=document.querySelector("#ui"),n=document.querySelector("#hud");if(!t||!e||!n)throw new Error("Missing DOM roots");if(this.graphics=q0(),this.renderer=new R0(t,this.graphics.res),this.applyCrt(),this.ui=new Zi(e),this.hud=new Hv(n),N0(i=>{this.race?this.hud.toast(i):this.ui.toast(i)}),this.input.attach(),this.livery=k0(),this.settings=z0(),this.raceRules=$0(),this.difficulty=G0(),this.keybinds=V0(),this.audioSettings=Wh(),this.controllerSettings=Y0(),this.input.setKeybinds(this.keybinds),this.input.setControllerSettings(this.controllerSettings),this.hud.setControls(this.keybinds),this.savedTracks=F0(),tv(this.savedTracks),this.champ=Rv(),this.champ){const i=_a(this.champ,this.livery);i!==this.champ&&(this.champ=i,ya(this.champ))}this.garage=new tx(this.livery),this.garage.attachControls(t,()=>!this.race),this.setupTouchControls(n),this.updateAspect(),document.documentElement.dataset.res=this.graphics.res,window.addEventListener("resize",()=>{this.renderer.resize(),this.updateAspect()}),this.showHome(),requestAnimationFrame(this.tick)}tick=t=>{const e=Math.min(.06,Math.max(1e-4,(t-this.last)/1e3));if(this.last=t,this.input.consume("KeyP")&&this.cycleResolution(),this.input.consume("KeyM")){const n=Ve().toggleMute()?"SOUND OFF":"SOUND ON";this.race?this.hud.toast(n):this.ui.toast(n)}this.input.consume("Escape")&&!this.controlsOpen&&(this.finishOpen||this.spectating?this.race&&this.race.fieldDone?this.endRace(!1):this.race&&this.hud.toast("FIELD STILL RUNNING · USE RESULTS TO CONFIRM EARLY FINALIZE"):this.togglePause()),this.race?(this.paused||this.race.update(e,this.input),this.hud.update(this.race.getHudState()),this.hud.tickToast(e),this.updateRaceEnd(e),this.renderer.render(this.race.scene,this.race.cameraRig.camera)):(this.garage.update(e),this.renderer.render(this.garage.scene,this.garage.camera)),this.input.endFrame(),requestAnimationFrame(this.tick)};updateAspect(){const t=this.renderer.width/this.renderer.height;this.garage.setAspect(t),this.race?.setAspect(t)}applyCrt(){document.querySelector("#scanlines")?.classList.toggle("hidden",!this.graphics.crt)}showSettings(){this.disposeRace(),this.ui.settings({graphics:this.graphics,audio:this.audioSettings,controller:this.controllerSettings,onChange:t=>{const e=t.res!==this.graphics.res;this.graphics=t,xa(t),e&&(this.renderer.setResolution(t.res),this.updateAspect()),this.applyCrt(),this.race?.setSteerSensitivity(t.steer)},onSteer:t=>{this.graphics={...this.graphics,steer:t},xa(this.graphics),this.race?.setSteerSensitivity(t)},onAudio:t=>{this.audioSettings={...this.audioSettings,...t},Ve().setVolumes(t)},onController:t=>{this.controllerSettings={...t},this.input.setControllerSettings(t),K0(t)},onBack:()=>this.showHome()})}setupTouchControls(t){if(!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0))return;const n=document.createElement("div");n.className="touch-controls",n.innerHTML=`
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
    `,t.appendChild(n),n.querySelectorAll("[data-touch]").forEach(i=>{const a=i.dataset.touch,r=o=>l=>{l.preventDefault(),this.input.setTouch({[a]:o}),i.classList.toggle("active",o)};i.addEventListener("pointerdown",r(!0)),i.addEventListener("pointerup",r(!1)),i.addEventListener("pointercancel",r(!1)),i.addEventListener("pointerleave",r(!1))})}cycleResolution(){const t=this.renderer.cycleResolution();this.graphics={...this.graphics,res:t},document.documentElement.dataset.res=t,xa(this.graphics),this.updateAspect();const e=`RENDER ${t} PX`;this.race?this.hud.toast(e):this.ui.toast(e)}disposeRace(){this.race&&(this.race.dispose(),this.race=null),this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.controlsOpen=!1,this.briefingOpen=!1,this.finishOpen=!1,this.spectating=!1}customDefs(){return this.savedTracks.map(t=>Ga(t))}showHome(){this.disposeRace(),this.ui.clear(),this.garage.setLivery(this.livery),this.ui.home({livery:this.livery,savedCount:this.savedTracks.length,onRace:()=>this.startRace(this.selectedTrack,"quick"),onCircuits:()=>this.showTracks("quick"),onTime:()=>this.showTracks("time"),onChamp:()=>this.openChampionship(),onPractice:()=>this.showTracks("practice"),onQualify:()=>this.showTracks("qualifying"),onGarage:()=>this.showGarage("home"),onDraw:()=>this.showDraw(),onSettings:()=>this.showSettings()})}showTracks(t){this.disposeRace(),this.ui.tracks({mode:t,presets:Ti,customs:this.savedTracks,onPick:e=>{this.selectedTrack=e,this.showSetup(e,t)},onBack:()=>this.showHome(),onDelete:e=>{const n=this.savedTracks.find(i=>i.id===e);n&&window.confirm(`Delete "${n.name}"?`)&&(this.savedTracks=this.savedTracks.filter(i=>i.id!==e),va(this.savedTracks),this.showTracks(t))},onDraw:()=>this.showDraw(),onExport:()=>this.exportTracks(),onImport:e=>this.importTracks(e,t)})}showSetup(t,e){this.disposeRace(),this.setupTrack=t,this.setupMode=e,this.ui.setup({track:t,mode:e,settings:wc(t,this.settings),difficulty:this.difficulty,livery:this.livery,bestLap:Ac(t.id),onChange:(n,i)=>{this.difficulty=i,t.builtin?this.settings={...n}:(this.settings={...this.settings,laps:n.laps,theme:n.theme,tyre:n.tyre},t.width=n.width,t.kerb=n.kerb,this.savedTracks=this.savedTracks.map(a=>a.id===t.id?{...a,width:n.width,kerb:n.kerb,updated:Date.now()}:a),va(this.savedTracks)),Tc(this.settings),H0(i)},onStart:()=>this.startRace(t,e),onBack:()=>{e==="championship"&&this.champ?this.showChampionship():this.showTracks(e)},onGarage:()=>this.showGarage("setup"),onControls:()=>this.showControls("setup"),onQualify:e==="quick"||e==="championship"?()=>this.startRace(t,"qualifying",{targetMode:e}):void 0})}startRace(t,e,n){this.ui.clear(),this.race?.dispose(),this.race=null,this.hud.hide(),this.paused=!1,this.resultsOpen=!1,this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.setupTrack=t,this.setupMode=e,this.selectedTrack=t,e==="qualifying"&&(this.qualiTargetMode=n?.targetMode??"quick");const i=e==="qualifying"?null:n?.gridOrder??null;this.lastGridOrder=i,this.raceChampRound=e==="championship"&&this.champ&&n?.scoring!==!1?this.champ.round:null;const a=wc(t,this.settings),r=e==="time"?Q0(t.id):null;this.race=new Wx({trackDef:t,settings:a,livery:this.livery,mode:e,difficulty:this.difficulty,ghostFrames:r,ghostTimeMs:Ac(t.id),penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,gridOrder:i,onPlayerFinished:l=>this.showFinishChoice(l)}),this.race.setAspect(this.renderer.width/this.renderer.height),this.race.setSteerSensitivity(this.graphics.steer),this.race.setPaused(!1),this.hud.setTrack(this.race.path,t.name,qx(e),`${$r[this.difficulty]} · ${Xr[a.theme]}`),this.hud.setControls(this.keybinds),this.hud.hide();const o=this.race;this.briefingOpen=!0,o.setBriefing(!0),this.ui.briefing({track:t,trackLength:o.path.length,mode:e,weather:a.theme,laps:a.laps,difficulty:this.difficulty,tyre:o.player.tyre,onTyre:l=>{this.settings={...this.settings,tyre:l},Tc(this.settings),o.setStartTyre(l)},onStart:()=>{this.briefingOpen=!1,o.setBriefing(!1),this.ui.clear(),this.hud.show()},onQuit:()=>{this.briefingOpen=!1,this.showHome()}})}showFinishChoice(t){if(this.resultsOpen||this.finishOpen)return;if(t.mode==="qualifying"){this.endRace(!1);return}const e=t.standings.find(i=>i.isPlayer),n=t.standings.filter(i=>!i.finished&&!i.retired).length;this.finishOpen=!0,this.liveClock=0,this.ui.finishChoice({position:e?.position??1,total:t.standings.length,running:n,retired:!!e?.retired,onSpectate:()=>{this.race&&(this.finishOpen=!1,this.spectating=!0,this.liveClock=0,this.race.startSpectate(),this.ui.spectateBar({running:this.race.liveSummary().running,onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0)}))},onResults:()=>this.endRace(!1),onFinalizeEarly:()=>this.endRace(!0),onMenu:()=>this.showHome()})}updateRaceEnd(t){if(!this.race||this.resultsOpen||!this.finishOpen&&!this.spectating||(this.liveClock+=t,this.liveClock<.4))return;this.liveClock=0;const e=this.race.liveSummary().running;this.ui.setFinishLive(e>0?`${e} STILL RUNNING`:"ALL CARS FINISHED",e),this.spectating&&this.race.fieldDone&&this.endRace(!1)}endRace(t=!1){!this.race||this.resultsOpen||(this.finishOpen=!1,this.spectating=!1,this.liveClock=0,this.onRaceFinish(this.race.takeResult(t)))}onRaceFinish(t){this.paused=!0,this.finishOpen=!1,this.spectating=!1,this.race?.setPaused(!0),this.resultsOpen=!0;let e=!1,n=!1;t.mode==="championship"&&!t.provisional&&this.raceChampRound!==null&&this.champ&&this.champ.round===this.raceChampRound&&(this.champ=_a(this.champ,this.livery),this.champ=Ev(this.champ,t.standings.map(r=>({name:r.name,team:r.team,position:r.position,isPlayer:r.isPlayer,finished:r.finished,retired:r.retired,disqualified:r.disqualified}))),n=!0,ya(this.champ)||(e=!0)),this.raceChampRound=null;const i=this.champ,a=t.mode==="qualifying"?t.standings.map(r=>r.isPlayer?Wn:Ci(r.name,r.team)):null;this.ui.results({result:t,championship:t.mode==="championship"&&n,roundInfo:n&&i?{round:Math.max(0,i.round-1),total:i.season.length}:void 0,drivers:n&&i?Dc(i):void 0,onRestart:()=>{t.mode==="qualifying"?this.startRace(this.setupTrack,"qualifying",{targetMode:this.qualiTargetMode}):this.startRace(this.setupTrack,this.setupMode,{scoring:t.mode==="championship"?!1:void 0,gridOrder:this.lastGridOrder??void 0})},onMenu:()=>this.showHome(),onContinue:()=>{t.mode==="qualifying"?a?this.startRace(this.setupTrack,this.qualiTargetMode,{gridOrder:a}):this.showSetup(this.setupTrack,this.qualiTargetMode):t.mode==="championship"?this.showChampionship():this.showHome()}}),e&&this.ui.toast("SAVE FAILED · CHAMPIONSHIP NOT STORED")}togglePause(){!this.race||this.resultsOpen||this.briefingOpen||(this.paused=!this.paused,this.controlsOpen=!1,this.race.setPaused(this.paused),this.paused?this.showPause():this.ui.clear())}showPause(){this.race&&this.ui.pause({penalties:this.raceRules.penalties,collisions:this.raceRules.collisions,steer:this.graphics.steer,onSteer:t=>{this.graphics={...this.graphics,steer:t},xa(this.graphics),this.race?.setSteerSensitivity(t)},onPenalties:t=>{this.raceRules={...this.raceRules,penalties:t},Fr(this.raceRules),this.race?.setPenalties(t)},onCollisions:t=>{this.raceRules={...this.raceRules,collisions:t},Fr(this.raceRules),this.race?.setCollisions(t)},onRules:t=>{this.raceRules={...t},Fr(this.raceRules),this.race?.setPenalties(t.penalties),this.race?.setCollisions(t.collisions),this.showPause()},onResume:()=>this.togglePause(),onControls:()=>this.showControls("pause"),onRestart:()=>this.startRace(this.setupTrack,this.setupMode),onQuit:()=>this.showHome()})}showControls(t){this.controlsOpen=!0,this.ui.controls({keybinds:this.keybinds,onChange:e=>{this.keybinds=e,this.input.setKeybinds(e),this.hud.setControls(e),W0(e)},onBack:()=>{this.controlsOpen=!1,t==="setup"?this.showSetup(this.setupTrack,this.setupMode):this.paused?this.showPause():this.showHome()}})}showGarage(t){this.ui.garage({livery:this.livery,autoRotate:this.garage.isAutoRotating,onChange:e=>{if(this.livery=e,B0(e),this.garage.setLivery(e),this.champ){const n=_a(this.champ,e);n!==this.champ&&(this.champ=n,ya(this.champ))}},onZoom:e=>this.garage.zoomBy(e),onAutoRotate:e=>this.garage.setAutoRotate(e),onBack:()=>{t==="setup"?this.showSetup(this.setupTrack,this.setupMode):this.showHome()}})}showDraw(){this.disposeRace(),this.ui.draw({onSave:t=>{const e=this.savedTracks.find(a=>a.id===t.id)??null,n=ov(t,this.settings,e);this.savedTracks=[...this.savedTracks.filter(a=>a.id!==n.id),n];const i=va(this.savedTracks);this.ui.toast(i?`Saved "${n.name}"`:"SAVE FAILED · CIRCUIT NOT STORED"),this.showSetup(Ga(n),"quick")},onCancel:()=>this.showTracks("quick")})}exportTracks(){const t=JSON.stringify(this.savedTracks,null,2),e=new Blob([t],{type:"application/json"}),n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download="apex-pixels-circuits.json",i.click(),URL.revokeObjectURL(n),this.ui.toast("Exported circuits JSON")}importTracks(t,e){const n=new FileReader;n.onload=()=>{try{const i=JSON.parse(String(n.result)),a=Array.isArray(i)?i:i.tracks;if(!Array.isArray(a))throw new Error("invalid");const r=[];for(const o of a){const l=Vh(o);!l||l.points.length<12||(l.id=`import-${Date.now().toString(36)}-${r.length}`,l.name=l.name||"Imported Circuit",l.width=l.width||this.settings.width,l.kerb=l.kerb||this.settings.kerb,l.updated=Date.now(),r.push(l))}if(!r.length){this.ui.toast("No valid circuits found");return}this.savedTracks=[...r,...this.savedTracks],va(this.savedTracks),this.ui.toast(`Imported ${r.length} circuit(s)`),this.showTracks(e)}catch{this.ui.toast("Invalid JSON file")}},n.readAsText(t)}openChampionship(){if(!this.champ){this.showSeasonBuilder();return}this.showChampionship()}showSeasonBuilder(){this.disposeRace(),this.ui.seasonBuilder({presets:Ti,customs:this.customDefs(),initial:this.champ?.season??Go(this.customDefs()),onConfirm:t=>{this.champ=_a(Mv(this.customDefs(),this.livery,t),this.livery),ya(this.champ),this.showChampionship()},onCancel:()=>{this.champ?this.showChampionship():this.showHome()}})}showChampionship(){this.disposeRace();const t=this.champ;if(!t){this.showHome();return}this.garage.setLivery(this.livery);const e=t.complete?null:t.season[t.round]??null;this.ui.championship({state:t,drivers:Dc(t),constructors:bv(t),nextTrack:e,complete:t.complete,onStart:()=>{e&&this.showSetup(e,"championship")},onReset:()=>{window.confirm("Start a brand new season? Current standings will be erased.")&&this.showSeasonBuilder()},onBack:()=>this.showHome()})}}new $x;
